// sidra-web3-secure.js - Secure Web3 Library for SidraChain (Modified)

class SecureSidraWeb3 {
    constructor() {
        this.web3 = null;
        this.account = null;
        this.encryptedPrivateKey = null;
        this.isConnected = false;
        this.isLocked = true;
        this.securityManager = new SecurityManager();
        this.network = {
            name: 'SidraChain Mainnet',
            chainId: 97453,
            rpcUrl: 'https://node.sidrachain.com',
            explorer: 'https://explorer.sidrachain.com'
        };
        this.transactionHistory = JSON.parse(localStorage.getItem('sidraTransactionHistory') || '[]');
        
        // Token management
        this.userTokens = [];
        this.tokenContracts = {};
        this.tokenBalances = {};
        this.initTokenManagement();
        
        this.init();
    }

    // Initialize with security checks
    async init() {
        try {
            if (typeof window.ethereum !== 'undefined') {
                this.web3 = new Web3(window.ethereum);
                await this.checkMetaMaskConnection();
            } else {
                this.web3 = new Web3(new Web3.providers.HttpProvider(this.network.rpcUrl));
            }
            
            await this.loadStoredWallet();
            await this.updateNetworkStatus();
            this.securityManager.initSecuritySettings();
            
            console.log('SecureSidraWeb3 initialized successfully');
            return true;
        } catch (error) {
            console.error('Initialization error:', error);
            this.updateUIStatus('🔴 Disconnected');
            return false;
        }
    }

    // Initialize token management
    initTokenManagement() {
        try {
            // Load tokens from TokenConfig
            const networkTokens = window.TokenConfig.getNetworkTokens(this.network.chainId);
            this.userTokens = networkTokens.filter(token => token.isCustom !== false);
            
            console.log(`Loaded ${this.userTokens.length} tokens for network ${this.network.chainId}`);
        } catch (error) {
            console.error('Error loading tokens:', error);
            this.userTokens = [];
        }
    }

    // Save tokens to storage
    saveTokensToStorage() {
        try {
            // Save custom tokens to TokenConfig
            const customTokens = this.userTokens.filter(token => token.isCustom);
            customTokens.forEach(token => {
                try {
                    window.TokenConfig.addCustomToken(this.network.chainId, {
                        address: token.address,
                        symbol: token.symbol,
                        name: token.name,
                        decimals: token.decimals,
                        logo: token.logo,
                        isStablecoin: token.isStablecoin,
                        category: token.category
                    });
                } catch (error) {
                    // Token might already exist, ignore
                }
            });
            return true;
        } catch (error) {
            console.error('Error saving tokens:', error);
            return false;
        }
    }

    // Check MetaMask connection
    async checkMetaMaskConnection() {
        if (window.ethereum) {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_accounts' });
                if (accounts.length > 0) {
                    this.account = accounts[0];
                    this.isConnected = true;
                    this.updateUIStatus('🟢 Connected');
                }
            } catch (error) {
                console.error('MetaMask connection failed:', error);
            }
        }
    }

    // Create new wallet with password
    async createWallet(password) {
        try {
            if (!password || password.length < 8) {
                throw new Error('Password must be at least 8 characters');
            }

            // Generate new account
            const account = this.web3.eth.accounts.create();
            
            // Encrypt and store securely
            this.encryptedPrivateKey = await this.securityManager.encryptPrivateKey(
                account.privateKey, 
                password
            );
            
            this.account = account.address;
            this.isLocked = false;
            
            this.saveWalletToStorage();
            await this.updateBalance();
            this.updateUI();
            this.securityManager.resetFailedAttempts();
            
            // Clear private key from memory
            this.securityManager.secureClear(account.privateKey);
            
            return {
                address: account.address,
                privateKey: account.privateKey // Only for one-time display
            };
        } catch (error) {
            console.error('Wallet creation failed:', error);
            throw error;
        }
    }

    // Unlock wallet with password (برای ورود اولیه)
    async unlockWallet(password) {
        try {
            const encryptedKey = localStorage.getItem('sidraEncryptedPrivateKey');
            if (!encryptedKey) {
                throw new Error('No wallet found');
            }

            const privateKey = await this.securityManager.decryptPrivateKey(encryptedKey, password);
            
            if (!this.securityManager.isValidPrivateKey(privateKey)) {
                this.securityManager.incrementFailedAttempts();
                throw new Error('Wrong password');
            }

            // Restore account
            const account = this.web3.eth.accounts.privateKeyToAccount(privateKey);
            this.account = account.address;
            this.encryptedPrivateKey = encryptedKey;
            this.isLocked = false;
            this.securityManager.resetFailedAttempts();

            // Clear private key from memory
            this.securityManager.secureClear(privateKey);
            
            await this.updateBalance();
            this.updateUI();
            
            return true;
        } catch (error) {
            this.securityManager.incrementFailedAttempts();
            console.error('Unlock failed:', error);
            throw error;
        }
    }

    // Lock wallet (بدون درخواست پسورد)
    lock() {
        this.account = null;
        this.isLocked = true;
        
        // Clear sensitive data from memory
        if (this.web3 && this.web3.eth.accounts.wallet) {
            this.web3.eth.accounts.wallet.clear();
        }
        
        this.updateUI();
        this.securityManager.showToast('Wallet locked', 'info');
    }

    // Import wallet with security checks
    async importWallet(privateKey, password) {
        try {
            // Validate private key
            if (!this.securityManager.isValidPrivateKey(privateKey)) {
                throw new Error('Invalid private key format');
            }

            if (!password || password.length < 8) {
                throw new Error('Password must be at least 8 characters');
            }

            // Verify private key validity
            const account = this.web3.eth.accounts.privateKeyToAccount(privateKey);
            
            // Encrypt and store
            this.encryptedPrivateKey = await this.securityManager.encryptPrivateKey(privateKey, password);
            this.account = account.address;
            this.isLocked = false;
            
            this.saveWalletToStorage();
            await this.updateBalance();
            this.updateUI();
            
            // Clear private key from memory
            this.securityManager.secureClear(privateKey);
            
            return account.address;
        } catch (error) {
            console.error('Wallet import failed:', error);
            throw error;
        }
    }

    // Get wallet balance
    async getBalance(address = null) {
        try {
            const targetAddress = address || this.account;
            if (!targetAddress) throw new Error('No address provided');

            const balance = await this.web3.eth.getBalance(targetAddress);
            const balanceInSDA = this.web3.utils.fromWei(balance, 'ether');
            
            return parseFloat(balanceInSDA);
        } catch (error) {
            console.error('Balance check failed:', error);
            return 0;
        }
    }

    // Send transaction with security checks - تغییر برای دریافت پسورد به عنوان پارامتر
    async sendTransaction(to, amount, memo = '', password = null) {
        try {
            if (this.isLocked) {
                throw new Error('Wallet is locked');
            }

            // Validate recipient address
            if (!this.securityManager.isValidAddress(to)) {
                throw new Error('Invalid recipient address');
            }

            // Validate amount
            if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
                throw new Error('Invalid amount');
            }

            // Check balance
            const balance = await this.getBalance();
            const amountInWei = this.web3.utils.toWei(amount.toString(), 'ether');

            if (parseFloat(balance) < parseFloat(amount)) {
                throw new Error('Insufficient balance');
            }

            // Get gas information
            const gasPrice = await this.web3.eth.getGasPrice();
            const gasEstimate = await this.estimateGas(this.account, to, amountInWei);

            // Create transaction
            const txObject = {
                from: this.account,
                to: to,
                value: amountInWei,
                gas: gasEstimate,
                gasPrice: gasPrice,
                data: memo ? this.web3.utils.asciiToHex(this.securityManager.sanitizeInput(memo)) : '0x',
                nonce: await this.web3.eth.getTransactionCount(this.account, 'pending')
            };

            // Sign transaction (requires password)
            if (!password) {
                throw new Error('Password required for transaction');
            }
            
            const privateKey = await this.securityManager.decryptPrivateKey(this.encryptedPrivateKey, password);
            const signedTx = await this.web3.eth.accounts.signTransaction(txObject, privateKey);
            
            // Send transaction
            const receipt = await this.web3.eth.sendSignedTransaction(signedTx.rawTransaction);
            
            // Add to history
            this.addToTransactionHistory({
                hash: receipt.transactionHash,
                from: this.account,
                to: to,
                amount: amount,
                timestamp: Date.now(),
                status: 'confirmed',
                memo: memo,
                type: 'native'
            });

            // Clear sensitive data
            this.securityManager.secureClear(privateKey);
            
            return receipt;
        } catch (error) {
            console.error('Transaction failed:', error);
            throw error;
        }
    }

    // Estimate gas for transaction
    async estimateGas(from, to, value) {
        try {
            const gas = await this.web3.eth.estimateGas({
                from: from,
                to: to,
                value: value
            });
            return Math.floor(gas * 1.2); // Add 20% buffer
        } catch (error) {
            return 21000; // Default gas limit
        }
    }

    // Get gas price
    async getGasPrice() {
        try {
            const gasPrice = await this.web3.eth.getGasPrice();
            return this.web3.utils.fromWei(gasPrice, 'gwei');
        } catch (error) {
            return '20'; // Default gas price
        }
    }

    // درخواست پسورد برای تراکنش (برای backward compatibility)
    async getPasswordForTransaction() {
        return new Promise((resolve, reject) => {
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.5); display: flex; align-items: center;
                justify-content: center; z-index: 10000;
            `;
            
            modal.innerHTML = `
                <div style="background: white; padding: 20px; border-radius: 10px; width: 300px; text-align: center;">
                    <h3 style="color: #2c3e50;">Security Confirmation</h3>
                    <p style="color: #7f8c8d;">Please enter your password to confirm the transaction:</p>
                    <input type="password" id="txPassword" 
                           style="width: 100%; padding: 10px; margin: 10px 0; border: 2px solid #bdc3c7; border-radius: 5px;">
                    <div style="display: flex; gap: 10px;">
                        <button id="confirmTx" 
                                style="flex: 1; padding: 10px; background: #27ae60; color: white; border: none; border-radius: 5px;">
                            Confirm
                        </button>
                        <button id="cancelTx" 
                                style="flex: 1; padding: 10px; background: #e74c3c; color: white; border: none; border-radius: 5px;">
                            Cancel
                        </button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            const confirmBtn = document.getElementById('confirmTx');
            const cancelBtn = document.getElementById('cancelTx');
            const passwordInput = document.getElementById('txPassword');
            
            const cleanup = () => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            };
            
            confirmBtn.onclick = () => {
                const password = passwordInput.value;
                cleanup();
                if (password) {
                    resolve(password);
                } else {
                    reject(new Error('No password entered'));
                }
            };
            
            cancelBtn.onclick = () => {
                cleanup();
                reject(new Error('Transaction cancelled'));
            };
            
            passwordInput.focus();
        });
    }

    // Add transaction to history
    addToTransactionHistory(transaction) {
        this.transactionHistory.push(transaction);
        
        // Keep only last 100 transactions
        if (this.transactionHistory.length > 100) {
            this.transactionHistory = this.transactionHistory.slice(-100);
        }
        
        localStorage.setItem('sidraTransactionHistory', JSON.stringify(this.transactionHistory));
    }

    // Get transaction history
    getTransactionHistory() {
        return this.transactionHistory.sort((a, b) => b.timestamp - a.timestamp);
    }

    // Update network status
    async updateNetworkStatus() {
        try {
            const blockNumber = await this.web3.eth.getBlockNumber();
            const gasPrice = await this.getGasPrice();
            
            // Update UI elements
            const blockNumberElement = document.getElementById('blockNumber');
            const gasPriceElement = document.getElementById('currentGasPrice');
            const connectionStatusElement = document.getElementById('connectionStatus');
            
            if (blockNumberElement) blockNumberElement.textContent = blockNumber;
            if (gasPriceElement) gasPriceElement.textContent = `${gasPrice} Gwei`;
            if (connectionStatusElement) connectionStatusElement.textContent = 'Connected';
            
            this.updateUIStatus('🟢 Connected');
        } catch (error) {
            console.error('Network status update failed:', error);
            this.updateUIStatus('🔴 Disconnected');
        }
    }

    // Update UI status
    updateUIStatus(status) {
        const statusElement = document.getElementById('networkStatus');
        if (statusElement) {
            statusElement.textContent = status;
        }
    }

    // Update balance and UI
    async updateBalance() {
        try {
            const balance = await this.getBalance();
            const balanceElement = document.getElementById('walletBalance');
            const availableBalanceElement = document.getElementById('availableBalance');
            
            if (balanceElement) {
                balanceElement.textContent = `${balance.toFixed(6)} SDA`;
            }
            if (availableBalanceElement && document.getElementById('sendAsset').value === 'native') {
                availableBalanceElement.textContent = balance.toFixed(6);
            }
            return balance;
        } catch (error) {
            console.error('Error updating balance:', error);
            return 0;
        }
    }

    // Update entire UI
    updateUI() {
        // Update wallet address
        const addressElements = [
            document.getElementById('walletAddress'),
            document.getElementById('receiveAddress'),
            document.getElementById('qrAddress')
        ];
        
        addressElements.forEach(element => {
            if (element) {
                element.textContent = this.account || '--';
            }
        });

        // Update wallet status
        const walletStatus = document.getElementById('walletStatus');
        const lockBtn = document.getElementById('lockWalletBtn');
        
        if (this.isLocked) {
            if (walletStatus) {
                walletStatus.textContent = '🔒 Locked';
                walletStatus.className = 'status-locked';
            }
            if (lockBtn) lockBtn.style.display = 'none';
        } else {
            if (walletStatus) {
                walletStatus.textContent = '🟢 Unlocked';
                walletStatus.className = 'status-unlocked';
            }
            if (lockBtn) lockBtn.style.display = 'block';
        }

        // Update balance
        this.updateBalance();

        // Update transaction history
        this.updateTransactionHistoryUI();
    }

    // Update transaction history UI
    updateTransactionHistoryUI() {
        const historyContainer = document.getElementById('transactionHistory');
        if (!historyContainer) return;
        
        const transactions = this.getTransactionHistory();
        
        if (transactions.length === 0) {
            historyContainer.innerHTML = '<p class="empty-state">No transactions found</p>';
            return;
        }

        historyContainer.innerHTML = transactions.map(tx => {
            const date = new Date(tx.timestamp);
            const formattedDate = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
            
            return `
                <div class="transaction-item">
                    <div class="transaction-header">
                        <strong>${tx.type === 'native' ? 'SDA' : tx.tokenSymbol || 'Token'}</strong>
                        <span class="transaction-amount">-${tx.amount} ${tx.type === 'native' ? 'SDA' : tx.tokenSymbol || ''}</span>
                    </div>
                    <div class="transaction-details">
                        <div>To: ${tx.to.substring(0, 10)}...${tx.to.substring(tx.to.length - 8)}</div>
                        <div>Date: ${formattedDate}</div>
                        ${tx.memo ? `<div>Memo: ${tx.memo}</div>` : ''}
                        <div class="transaction-hash">
                            TX: <a href="${this.network.explorer}/tx/${tx.hash}" target="_blank">${tx.hash.substring(0, 20)}...</a>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Secure storage in localStorage
    saveWalletToStorage() {
        try {
            if (this.encryptedPrivateKey) {
                localStorage.setItem('sidraEncryptedPrivateKey', this.encryptedPrivateKey);
            }
            if (this.account) {
                localStorage.setItem('sidraAccount', this.account);
            }
        } catch (error) {
            console.error('Storage save failed:', error);
        }
    }

    // Secure load from localStorage
    async loadStoredWallet() {
        try {
            const encryptedKey = localStorage.getItem('sidraEncryptedPrivateKey');
            const storedAccount = localStorage.getItem('sidraAccount');
            
            if (encryptedKey && storedAccount) {
                this.encryptedPrivateKey = encryptedKey;
                this.account = storedAccount;
                this.isLocked = true; // Wallet remains locked until password entered
            }
        } catch (error) {
            console.error('Storage load failed:', error);
        }
    }

    // Clear all secure data
    clearSecureStorage() {
        const items = [
            'sidraEncryptedPrivateKey',
            'sidraAccount', 
            'sidraTransactionHistory',
            'sidrachain_custom_tokens',
            'failedAttempts',
            'autoLockTime',
            'clipboardClearTime'
        ];
        
        items.forEach(item => {
            localStorage.removeItem(item);
        });
        
        this.account = null;
        this.encryptedPrivateKey = null;
        this.isLocked = true;
        this.transactionHistory = [];
        this.userTokens = [];
        this.tokenContracts = {};
        this.tokenBalances = {};
        
        if (this.securityManager) {
            this.securityManager.resetFailedAttempts();
        }
        
        // Clear cache
        if (this.web3 && this.web3.eth.accounts.wallet) {
            this.web3.eth.accounts.wallet.clear();
        }
        
        this.updateUI();
        
        if (this.securityManager) {
            this.securityManager.showToast('All wallet data cleared', 'success');
        }
    }

    // ===== TOKEN MANAGEMENT FUNCTIONS =====

    // Get token balance
    async getTokenBalance(tokenAddress, walletAddress = null) {
        try {
            const address = walletAddress || this.account;
            if (!address) {
                throw new Error('No wallet address available');
            }

            // Validate address
            if (!this.securityManager.isValidAddress(tokenAddress)) {
                throw new Error('Invalid token address');
            }

            // Check cache
            const cacheKey = `${tokenAddress}_${address}`;
            if (this.tokenBalances[cacheKey] && 
                Date.now() - this.tokenBalances[cacheKey].timestamp < 30000) {
                return this.tokenBalances[cacheKey].data;
            }

            // Create contract if not exists
            if (!this.tokenContracts[tokenAddress]) {
                this.tokenContracts[tokenAddress] = new this.web3.eth.Contract(
                    window.TokenConfig.ERC20_ABI,
                    tokenAddress
                );
            }

            const contract = this.tokenContracts[tokenAddress];
            
            // Get balance and decimals
            const [balance, decimals] = await Promise.all([
                contract.methods.balanceOf(address).call(),
                contract.methods.decimals().call()
            ]);

            const formattedBalance = balance / Math.pow(10, decimals);
            
            const result = {
                success: true,
                address: tokenAddress,
                balance: balance,
                formatted: formattedBalance,
                decimals: parseInt(decimals)
            };

            // Update cache
            this.tokenBalances[cacheKey] = {
                data: result,
                timestamp: Date.now()
            };

            return result;
        } catch (error) {
            console.error(`Error getting token balance for ${tokenAddress}:`, error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Get token information
    async getTokenInfo(tokenAddress) {
        try {
            if (!this.securityManager.isValidAddress(tokenAddress)) {
                throw new Error('Invalid token address');
            }

            const contract = new this.web3.eth.Contract(window.TokenConfig.ERC20_ABI, tokenAddress);
            
            const [name, symbol, decimals] = await Promise.all([
                contract.methods.name().call(),
                contract.methods.symbol().call(),
                contract.methods.decimals().call()
            ]);

            return {
                success: true,
                address: tokenAddress,
                name: name,
                symbol: symbol,
                decimals: parseInt(decimals),
                logo: window.TokenConfig.getTokenLogo(symbol, tokenAddress)
            };
        } catch (error) {
            console.error(`Error getting token info for ${tokenAddress}:`, error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Add custom token (بدون درخواست پسورد)
    async addCustomToken(tokenAddress, symbol = null, name = null, decimals = null) {
        try {
            if (this.isLocked) {
                throw new Error('Wallet is locked');
            }

            // Validate address
            if (!this.securityManager.isValidAddress(tokenAddress)) {
                throw new Error('Invalid token address');
            }

            // Check if token already exists
            const existingToken = this.userTokens.find(
                token => token.address.toLowerCase() === tokenAddress.toLowerCase()
            );
            
            if (existingToken) {
                throw new Error('Token already added');
            }

            // Get token info from blockchain
            const tokenInfo = await this.getTokenInfo(tokenAddress);
            if (!tokenInfo.success) {
                // If we can't get info from blockchain, use provided info
                if (!symbol || !name || decimals === null) {
                    throw new Error('Cannot fetch token info from blockchain and no info provided');
                }
            }

            // Create token object
            const token = {
                address: tokenAddress,
                symbol: symbol || tokenInfo.symbol,
                name: name || tokenInfo.name,
                decimals: decimals || tokenInfo.decimals || 18,
                balance: 0,
                logo: tokenInfo.logo || window.TokenConfig.getTokenLogo(symbol, tokenAddress),
                isCustom: true,
                addedAt: Date.now(),
                verified: tokenInfo.success // Verified if we could get info from blockchain
            };

            // Add to user tokens
            this.userTokens.push(token);
            this.saveTokensToStorage();

            // Get initial balance
            const balanceResult = await this.getTokenBalance(tokenAddress);
            if (balanceResult.success) {
                token.balance = balanceResult.formatted;
            }

            // Show success message
            this.securityManager.showToast(`Token ${token.symbol} added successfully`, 'success');
            
            return {
                success: true,
                token: token
            };
        } catch (error) {
            console.error('Error adding token:', error);
            this.securityManager.showToast(`Failed to add token: ${error.message}`, 'error');
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Remove token (بدون درخواست پسورد)
    removeToken(tokenAddress) {
        try {
            const initialLength = this.userTokens.length;
            this.userTokens = this.userTokens.filter(
                token => token.address.toLowerCase() !== tokenAddress.toLowerCase()
            );
            
            if (this.userTokens.length < initialLength) {
                this.saveTokensToStorage();
                
                // Clear cache
                Object.keys(this.tokenBalances).forEach(key => {
                    if (key.startsWith(tokenAddress.toLowerCase())) {
                        delete this.tokenBalances[key];
                    }
                });
                
                delete this.tokenContracts[tokenAddress];
                
                // Also remove from TokenConfig
                window.TokenConfig.removeCustomToken(this.network.chainId, tokenAddress);
                
                this.securityManager.showToast('Token removed successfully', 'success');
                return { success: true };
            } else {
                return { success: false, error: 'Token not found' };
            }
        } catch (error) {
            console.error('Error removing token:', error);
            return { success: false, error: error.message };
        }
    }

    // Get all token balances
    async getAllTokenBalances() {
        if (!this.account || this.isLocked) {
            return [];
        }

        const balances = [];
        
        for (const token of this.userTokens) {
            try {
                const result = await this.getTokenBalance(token.address);
                if (result.success) {
                    token.balance = result.formatted;
                    balances.push({
                        ...token,
                        balance: result.formatted
                    });
                }
            } catch (error) {
                console.error(`Error getting balance for ${token.symbol}:`, error);
            }
        }

        // Save updated balances
        this.userTokens = balances.map(t => ({...t}));
        this.saveTokensToStorage();

        return balances;
    }

    // Send token - تغییر برای دریافت پسورد به عنوان پارامتر
    async sendToken(tokenAddress, to, amount, password = null) {
        try {
            if (this.isLocked) {
                throw new Error('Wallet is locked');
            }

            // Validate inputs
            if (!this.securityManager.isValidAddress(to)) {
                throw new Error('Invalid recipient address');
            }

            if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
                throw new Error('Invalid amount');
            }

            // Get token info
            const token = this.userTokens.find(
                t => t.address.toLowerCase() === tokenAddress.toLowerCase()
            );
            
            if (!token) {
                throw new Error('Token not found in your wallet');
            }

            // Check token balance
            const balanceResult = await this.getTokenBalance(tokenAddress);
            if (!balanceResult.success) {
                throw new Error('Cannot fetch token balance');
            }

            if (parseFloat(amount) > balanceResult.formatted) {
                throw new Error('Insufficient token balance');
            }

            // Calculate raw amount
            const rawAmount = this.web3.utils.toBN(
                Math.floor(amount * Math.pow(10, token.decimals))
            );

            // Get contract instance
            if (!this.tokenContracts[tokenAddress]) {
                this.tokenContracts[tokenAddress] = new this.web3.eth.Contract(
                    window.TokenConfig.ERC20_ABI,
                    tokenAddress
                );
            }

            const contract = this.tokenContracts[tokenAddress];
            
            // Get gas price
            const gasPrice = await this.web3.eth.getGasPrice();
            
            // Estimate gas
            const data = contract.methods.transfer(to, rawAmount).encodeABI();
            const gasEstimate = await this.web3.eth.estimateGas({
                from: this.account,
                to: tokenAddress,
                data: data
            });

            // Create transaction
            const txObject = {
                from: this.account,
                to: tokenAddress,
                data: data,
                gas: Math.floor(gasEstimate * 1.2), // 20% buffer
                gasPrice: gasPrice,
                nonce: await this.web3.eth.getTransactionCount(this.account, 'pending')
            };

            // Sign transaction (requires password)
            if (!password) {
                throw new Error('Password required for transaction');
            }
            
            const encryptedKey = localStorage.getItem('sidraEncryptedPrivateKey');
            const privateKey = await this.securityManager.decryptPrivateKey(encryptedKey, password);
            
            const signedTx = await this.web3.eth.accounts.signTransaction(txObject, privateKey);
            
            // Send transaction
            const receipt = await this.web3.eth.sendSignedTransaction(signedTx.rawTransaction);
            
            // Add to transaction history
            this.addToTransactionHistory({
                hash: receipt.transactionHash,
                from: this.account,
                to: to,
                amount: amount,
                tokenSymbol: token.symbol,
                tokenAddress: tokenAddress,
                timestamp: Date.now(),
                status: 'confirmed',
                type: 'token_transfer'
            });

            // Clear sensitive data
            this.securityManager.secureClear(privateKey);
            
            // Update token balance cache
            const cacheKey = `${tokenAddress}_${this.account}`;
            delete this.tokenBalances[cacheKey];
            
            return {
                success: true,
                receipt: receipt,
                token: token.symbol
            };
        } catch (error) {
            console.error('Token transfer failed:', error);
            throw error;
        }
    }

    // Get default tokens for current network
    getDefaultTokens() {
        return window.TokenConfig.getNetworkTokens(this.network.chainId)
            .filter(token => !token.isCustom)
            .slice(0, 10); // Limit to 10 tokens
    }

    // Update token balances UI
    async updateTokenBalancesUI() {
        if (!this.account || this.isLocked) {
            return;
        }

        const tokenListElement = document.getElementById('tokenList');
        const tokenCountElement = document.getElementById('tokenCount');
        const totalValueElement = document.getElementById('totalTokenValue');
        
        if (!tokenListElement) return;

        try {
            // Get updated balances
            const balances = await this.getAllTokenBalances();
            
            // Update token count
            if (tokenCountElement) {
                tokenCountElement.textContent = balances.length;
            }

            // Update total value
            if (totalValueElement && balances.length > 0) {
                let totalUSD = 0;
                balances.forEach(token => {
                    const price = window.TokenConfig.getTokenPrice(token.symbol) || 0;
                    totalUSD += token.balance * price;
                });
                totalValueElement.textContent = `$${totalUSD.toFixed(2)}`;
            }

            // Update token list
            if (balances.length === 0) {
                tokenListElement.innerHTML = '<p class="empty-state">No tokens added. Add some tokens below!</p>';
                return;
            }

            let html = '';
            balances.forEach(token => {
                html += `
                    <div class="token-item ${token.verified ? 'verified' : 'unverified'}" data-address="${token.address}">
                        <div class="token-icon">
                            <img src="${token.logo}" alt="${token.symbol}" 
                                 onerror="this.src='https://via.placeholder.com/32/cccccc/000000?text=${token.symbol.substring(0, 3)}'">
                        </div>
                        <div class="token-info">
                            <div class="token-symbol">${token.symbol}</div>
                            <div class="token-name">${token.name}</div>
                        </div>
                        <div class="token-balance">
                            ${token.balance.toFixed(6)} ${token.symbol}
                            ${token.verified ? '<small class="token-badge verified">Verified</small>' : 
                                              '<small class="token-badge custom">Custom</small>'}
                        </div>
                        <div class="token-actions">
                            <button class="btn-small btn-send" onclick="sendTokenFromList('${token.address}')">
                                Send
                            </button>
                            <button class="btn-small btn-details" onclick="showTokenDetails('${token.address}')">
                                Details
                            </button>
                            <button class="btn-small btn-remove" onclick="removeTokenFromList('${token.address}')">
                                Remove
                            </button>
                        </div>
                    </div>
                `;
            });
            
            tokenListElement.innerHTML = html;
            
        } catch (error) {
            console.error('Error updating token balances UI:', error);
            tokenListElement.innerHTML = '<p class="empty-state error">Error loading tokens</p>';
        }
    }

    // Load default tokens UI
    loadDefaultTokensUI() {
        const defaultTokensElement = document.getElementById('defaultTokens');
        if (!defaultTokensElement) return;

        const defaultTokens = this.getDefaultTokens();
        
        if (defaultTokens.length === 0) {
            defaultTokensElement.innerHTML = '<p class="empty-state">No default tokens available for this network</p>';
            return;
        }

        let html = '';
        defaultTokens.forEach(token => {
            const isAdded = this.userTokens.some(
                t => t.address.toLowerCase() === token.address.toLowerCase()
            );
            
            html += `
                <div class="default-token-item ${isAdded ? 'added' : ''}" data-address="${token.address}">
                    <div class="default-token-icon">
                        <img src="${token.logo}" alt="${token.symbol}"
                             onerror="this.src='https://via.placeholder.com/32/cccccc/000000?text=${token.symbol.substring(0, 3)}'">
                    </div>
                    <div class="default-token-symbol">${token.symbol}</div>
                    <div class="default-token-name">${token.name}</div>
                    <button class="btn-add-token ${isAdded ? 'added' : ''}" 
                            onclick="addDefaultToken('${token.address}', '${token.symbol}', '${token.name}', ${token.decimals})"
                            ${isAdded ? 'disabled' : ''}>
                        ${isAdded ? 'Added' : 'Add'}
                    </button>
                </div>
            `;
        });
        
        defaultTokensElement.innerHTML = html;
    }

    // Get private key with password (برای نمایش)
    async getPrivateKey(password) {
        try {
            if (!password) {
                throw new Error('Password required');
            }
            
            const privateKey = await this.securityManager.decryptPrivateKey(this.encryptedPrivateKey, password);
            
            if (!this.securityManager.isValidPrivateKey(privateKey)) {
                throw new Error('Wrong password');
            }
            
            return privateKey;
        } catch (error) {
            throw new Error('Failed to get private key: ' + error.message);
        }
    }
}

// Create global instance
window.sidraWallet = window.sidraWallet || {};
window.sidraWallet.sidraWeb3 = new SecureSidraWeb3();