// script-secure.js - Main Script for SidraFort Wallet (Auto Token Detection)

// Global variables
let currentAccount = null;
let isWalletLocked = true;
let userTokens = [];
let secureWallet = null;
let appPassword = null;
let isAppUnlocked = false;
let tokenUpdateInterval = null;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', async function() {
    console.log('SidraFort Wallet Initializing...');
    
    // Check if app is already unlocked
    await checkAppStatus();
    
    if (!isAppUnlocked) {
        showLoginModal();
        return;
    }
    
    // Initialize wallet
    await initializeWallet();
});

// Check app status
async function checkAppStatus() {
    try {
        const storedPassword = localStorage.getItem('sidrafort_app_password');
        if (storedPassword) {
            appPassword = storedPassword;
            isAppUnlocked = true;
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error checking app status:', error);
        return false;
    }
}

// Show login modal
function showLoginModal() {
    openModal('loginModal');
    document.getElementById('loginModal').style.display = 'block';
}

// Login function - Auto unlock wallet after login
async function login() {
    const password = document.getElementById('loginPassword').value;
    
    if (!password) {
        document.getElementById('loginError').textContent = 'Please enter password';
        document.getElementById('loginError').style.display = 'block';
        return;
    }
    
    const storedPassword = localStorage.getItem('sidrafort_app_password');
    
    if (!storedPassword) {
        // First time login - set password
        if (password.length < 6) {
            document.getElementById('loginError').textContent = 'Password must be at least 6 characters';
            document.getElementById('loginError').style.display = 'block';
            return;
        }
        
        localStorage.setItem('sidrafort_app_password', password);
        appPassword = password;
        isAppUnlocked = true;
        closeModal('loginModal');
        document.querySelector('.container').style.display = 'block';
        await initializeWallet();
    } else {
        // Verify password
        if (password === storedPassword) {
            appPassword = password;
            isAppUnlocked = true;
            closeModal('loginModal');
            document.querySelector('.container').style.display = 'block';
            
            // Initialize wallet first, then unlock it
            await initializeWallet();
            
            // Auto-unlock wallet if exists
            await autoUnlockWallet(password);
        } else {
            document.getElementById('loginError').textContent = 'Wrong password';
            document.getElementById('loginError').style.display = 'block';
        }
    }
}

// Auto unlock wallet after login
async function autoUnlockWallet(password) {
    try {
        if (!secureWallet) {
            console.error('Wallet not initialized');
            return;
        }
        
        const encryptedKey = localStorage.getItem('sidraEncryptedPrivateKey');
        const storedAccount = localStorage.getItem('sidraAccount');
        
        if (encryptedKey && storedAccount) {
            showLoading('Unlocking wallet...');
            
            try {
                // Try to unlock with the login password
                const success = await secureWallet.unlockWallet(password);
                
                if (success) {
                    currentAccount = secureWallet.account;
                    isWalletLocked = false;
                    
                    showSuccess('Wallet unlocked successfully!');
                    updateWalletUI();
                    
                    // Update summary bar
                    await updateSummaryBar();
                    
                    // Initialize token management with auto-detection
                    await initializeTokenManagementWithAutoDetection();
                    
                    // Start auto-update for tokens
                    startTokenAutoUpdate();
                }
            } catch (unlockError) {
                console.log('No existing wallet to unlock, or wrong password for wallet');
                isWalletLocked = true;
                updateWalletUI();
            }
        } else {
            // No wallet exists yet
            console.log('No existing wallet found');
            isWalletLocked = true;
            updateWalletUI();
        }
    } catch (error) {
        console.error('Error in autoUnlockWallet:', error);
    }
}

// Initialize wallet after login
async function initializeWallet() {
    console.log('SidraFort Wallet Starting...');
    
    // Initialize Web3
    if (!window.sidraWallet?.sidraWeb3) {
        secureWallet = new SecureSidraWeb3();
        window.sidraWallet = { sidraWeb3: secureWallet };
    } else {
        secureWallet = window.sidraWallet.sidraWeb3;
    }
    
    // Wait for wallet to initialize
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check wallet status
    await checkWalletStatus();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update network status
    updateNetworkStatus();
    
    // Update USD balance
    updateUSDBalance();
    
    // Update summary bar
    updateSummaryBar();
    
    console.log('Wallet initialized successfully');
}

// Check wallet status
async function checkWalletStatus() {
    try {
        const encryptedKey = localStorage.getItem('sidraEncryptedPrivateKey');
        const storedAccount = localStorage.getItem('sidraAccount');
        
        if (encryptedKey && storedAccount) {
            // Wallet exists but is locked
            isWalletLocked = true;
            currentAccount = storedAccount;
            
            // Check if secureWallet is initialized and has account
            if (secureWallet && secureWallet.account) {
                currentAccount = secureWallet.account;
                isWalletLocked = secureWallet.isLocked;
            }
            
            updateWalletUI();
            
            if (isWalletLocked) {
                showToast('Wallet is locked. Balance not visible.', 'info');
            }
        } else {
            // No wallet created yet
            isWalletLocked = true;
            currentAccount = null;
            updateWalletUI();
        }
    } catch (error) {
        console.error('Error checking wallet status:', error);
        isWalletLocked = true;
    }
}

// Create new wallet from login
function createNewWallet() {
    closeModal('loginModal');
    openModal('passwordModal');
    document.getElementById('passwordModalTitle').textContent = 'Create New Wallet';
    document.getElementById('confirmPasswordBtn').onclick = createWalletWithPassword;
}

// Update summary bar
async function updateSummaryBar() {
    try {
        // Update network
        const networkElement = document.getElementById('networkSummary');
        if (networkElement && secureWallet?.network) {
            networkElement.textContent = secureWallet.network.name;
        }
        
        // Update balance
        const balanceElement = document.getElementById('balanceSummary');
        if (balanceElement) {
            if (!isWalletLocked && secureWallet) {
                try {
                    const balance = await secureWallet.getBalance();
                    balanceElement.textContent = `${balance.toFixed(4)} SDA`;
                } catch (error) {
                    balanceElement.textContent = '0 SDA';
                }
            } else {
                balanceElement.textContent = 'Locked';
            }
        }
        
        // Update total value
        await updateUSDBalance();
        
    } catch (error) {
        console.error('Error updating summary bar:', error);
    }
}

// Update USD balance
async function updateUSDBalance() {
    try {
        if (!secureWallet || isWalletLocked) {
            // Set zero balance if wallet is locked
            const usdBalanceElement = document.getElementById('usdBalance');
            const totalValueElement = document.getElementById('totalValueSummary');
            
            if (usdBalanceElement) usdBalanceElement.textContent = '$0.00';
            if (totalValueElement) totalValueElement.textContent = '$0.00';
            return 0;
        }
        
        let totalUSD = 0;
        
        // Add native balance
        const balance = await secureWallet.getBalance();
        totalUSD += balance * 1.00; // Assuming 1 SDA = $1
        
        // Add token balances
        if (userTokens && userTokens.length > 0) {
            userTokens.forEach(token => {
                if (token.balance > 0) {
                    const price = window.TokenConfig?.getTokenPrice(token.symbol) || 0;
                    totalUSD += token.balance * price;
                }
            });
        }
        
        // Update display in header
        const usdBalanceElement = document.getElementById('usdBalance');
        if (usdBalanceElement) {
            usdBalanceElement.textContent = `$${totalUSD.toFixed(2)}`;
        }
        
        // Update in summary bar
        const totalValueElement = document.getElementById('totalValueSummary');
        if (totalValueElement) {
            totalValueElement.textContent = `$${totalUSD.toFixed(2)}`;
        }
        
        return totalUSD;
    } catch (error) {
        console.error('Error updating USD balance:', error);
        return 0;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            openTab(this.getAttribute('onclick').match(/'(\w+)'/)[1]);
        });
    });
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.closest('.modal').id;
            closeModal(modalId);
        });
    });
    
    // Click outside modal to close
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeModal(event.target.id);
        }
    });
    
    // Network status auto-update
    setInterval(updateNetworkStatus, 30000);
    
    // USD balance auto-update
    setInterval(updateUSDBalance, 60000);
    
    // Setup token tab refresh
    const tokensTabBtn = document.querySelector('.tab-btn[onclick*="tokens"]');
    if (tokensTabBtn) {
        tokensTabBtn.addEventListener('click', function() {
            if (!isWalletLocked) {
                updateTokenBalancesUI();
            }
        });
    }
}

// ===== TOKEN MANAGEMENT FUNCTIONS (AUTO DETECTION) =====

// Initialize token management with auto-detection
async function initializeTokenManagementWithAutoDetection() {
    if (!secureWallet || isWalletLocked) return;
    
    try {
        showLoading('Scanning for tokens with balance...');
        
        // Get all tokens from TokenConfig
        const allTokens = window.TokenConfig.getNetworkTokens(secureWallet.network.chainId);
        
        // Check balance for each token
        const tokensWithBalance = [];
        
        for (const token of allTokens) {
            try {
                const balanceResult = await secureWallet.getTokenBalance(token.address);
                
                if (balanceResult.success && balanceResult.formatted > 0) {
                    // Token has balance, add to list
                    tokensWithBalance.push({
                        ...token,
                        balance: balanceResult.formatted,
                        address: token.address,
                        symbol: token.symbol,
                        name: token.name,
                        decimals: token.decimals,
                        logo: token.logo,
                        verified: token.verified || false,
                        isCustom: token.isCustom || false,
                        addedAt: Date.now()
                    });
                    
                    console.log(`Found ${token.symbol} with balance: ${balanceResult.formatted}`);
                }
            } catch (error) {
                console.log(`Error checking balance for ${token.symbol}:`, error.message);
            }
        }
        
        // Update userTokens array
        userTokens = tokensWithBalance;
        
        // Update UI
        await updateTokenBalancesUI();
        await updateMainTokenList();
        
        // Show results
        if (tokensWithBalance.length > 0) {
            showSuccess(`Found ${tokensWithBalance.length} tokens with balance!`);
        } else {
            showInfo('No tokens with balance found. When you receive tokens, they will appear automatically.');
        }
        
    } catch (error) {
        console.error('Error initializing token management:', error);
        showError('Failed to scan for tokens');
    }
}

// Auto load token info from contract address (for custom tokens)
async function autoLoadTokenInfo() {
    try {
        const contractAddress = document.getElementById('tokenContractAddress').value.trim();
        
        if (!contractAddress) {
            showError('Please enter a contract address');
            return;
        }
        
        // Validate address format
        if (!/^0x[a-fA-F0-9]{40}$/.test(contractAddress)) {
            showError('Invalid contract address format');
            return;
        }
        
        showLoading('Loading token info from blockchain...');
        
        // Get token info using Web3
        const tokenInfo = await secureWallet.getTokenInfo(contractAddress);
        
        if (!tokenInfo.success) {
            throw new Error(tokenInfo.error || 'Failed to fetch token info');
        }
        
        // Auto-fill the form
        document.getElementById('tokenSymbol').value = tokenInfo.symbol || '';
        document.getElementById('tokenName').value = tokenInfo.name || '';
        document.getElementById('tokenDecimals').value = tokenInfo.decimals || 18;
        
        // Check if token is verified
        const isVerified = window.TokenConfig?.isTokenVerified(contractAddress);
        
        if (isVerified) {
            showSuccess(`✅ Verified token: ${tokenInfo.symbol}`);
        } else {
            showWarning(`⚠️ Unverified token: ${tokenInfo.symbol}. Proceed with caution.`);
        }
        
    } catch (error) {
        console.error('Error loading token info:', error);
        showError(`Failed to load token: ${error.message}`);
    }
}

// Add custom token from form (optional feature for custom tokens)
async function addCustomToken(event) {
    event.preventDefault();
    
    if (isWalletLocked) {
        showError('Please unlock your wallet first');
        return;
    }
    
    try {
        const contractAddress = document.getElementById('tokenContractAddress').value.trim();
        const symbol = document.getElementById('tokenSymbol').value.trim();
        const name = document.getElementById('tokenName').value.trim();
        const decimals = parseInt(document.getElementById('tokenDecimals').value);
        
        // Validation
        if (!contractAddress) {
            showError('Contract address is required');
            return;
        }
        
        if (!/^0x[a-fA-F0-9]{40}$/.test(contractAddress)) {
            showError('Invalid contract address format');
            return;
        }
        
        if (!symbol) {
            showError('Token symbol is required');
            return;
        }
        
        if (!name) {
            showError('Token name is required');
            return;
        }
        
        if (isNaN(decimals) || decimals < 0 || decimals > 18) {
            showError('Decimals must be between 0 and 18');
            return;
        }
        
        showLoading('Adding token...');
        
        // Check balance first
        const balanceResult = await secureWallet.getTokenBalance(contractAddress);
        
        if (!balanceResult.success) {
            throw new Error('Cannot connect to token contract');
        }
        
        const customToken = {
            address: contractAddress,
            symbol: symbol,
            name: name,
            decimals: decimals,
            balance: balanceResult.formatted || 0,
            logo: window.TokenConfig.getTokenLogo(symbol, contractAddress),
            isCustom: true,
            verified: false,
            addedAt: Date.now()
        };
        
        // Add to user tokens if it has balance
        if (balanceResult.formatted > 0) {
            userTokens.push(customToken);
            
            showSuccess(`✅ Token ${symbol} added successfully! Balance: ${balanceResult.formatted} ${symbol}`);
            
            // Clear form
            document.getElementById('tokenContractAddress').value = '';
            document.getElementById('tokenSymbol').value = '';
            document.getElementById('tokenName').value = '';
            document.getElementById('tokenDecimals').value = '18';
            
            // Update UI
            await updateTokenBalancesUI();
            await updateMainTokenList();
            
        } else {
            showWarning(`Token ${symbol} added but has zero balance. It will appear when you receive tokens.`);
            // Still add to watchlist
            userTokens.push(customToken);
        }
        
    } catch (error) {
        console.error('Error adding token:', error);
        showError(`Failed to add token: ${error.message}`);
    }
}

// Show token details
async function showTokenDetails(tokenAddress) {
    try {
        const token = userTokens.find(t => t.address.toLowerCase() === tokenAddress.toLowerCase());
        
        if (!token) {
            showError('Token not found');
            return;
        }
        
        // Get latest info from blockchain
        const tokenInfo = await secureWallet.getTokenInfo(tokenAddress);
        const balanceInfo = await secureWallet.getTokenBalance(tokenAddress);
        
        const modalContent = document.getElementById('tokenDetailsContent');
        modalContent.innerHTML = `
            <div class="token-details-header">
                <div class="token-icon-large">
                    <img src="${token.logo}" alt="${token.symbol}" 
                         onerror="this.src='https://via.placeholder.com/64/cccccc/000000?text=${token.symbol.substring(0, 3)}'">
                </div>
                <div class="token-header-info">
                    <h3>${token.symbol} <span class="token-badge ${token.verified ? 'verified' : 'custom'}">
                        ${token.verified ? 'Verified' : 'Custom'}
                    </span></h3>
                    <p>${token.name}</p>
                </div>
            </div>
            
            <div class="token-details-grid">
                <div class="detail-item">
                    <span class="detail-label">Balance:</span>
                    <span class="detail-value">${balanceInfo.success ? balanceInfo.formatted.toFixed(6) : 'N/A'} ${token.symbol}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">Contract Address:</span>
                    <span class="detail-value address-value">${token.address}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">Decimals:</span>
                    <span class="detail-value">${token.decimals}</span>
                </div>
                
                ${token.addedAt ? `
                <div class="detail-item">
                    <span class="detail-label">Detected On:</span>
                    <span class="detail-value">${new Date(token.addedAt).toLocaleDateString()}</span>
                </div>
                ` : ''}
                
                ${tokenInfo.success ? `
                    <div class="detail-item">
                        <span class="detail-label">On-chain Symbol:</span>
                        <span class="detail-value">${tokenInfo.symbol}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">On-chain Name:</span>
                        <span class="detail-value">${tokenInfo.name}</span>
                    </div>
                ` : ''}
            </div>
            
            <div class="token-actions-footer">
                <button onclick="sendTokenFromList('${token.address}')" class="btn-primary" ${balanceInfo.formatted > 0 ? '' : 'disabled'}>Send ${token.symbol}</button>
                <button onclick="viewTokenOnExplorer('${token.address}')" class="btn-secondary">View on Explorer</button>
            </div>
        `;
        
        // Store current token address for actions
        modalContent.dataset.tokenAddress = tokenAddress;
        
        openModal('tokenDetailsModal');
        
    } catch (error) {
        console.error('Error showing token details:', error);
        showError('Failed to load token details');
    }
}

// Send token from list
function sendTokenFromList(tokenAddress) {
    openTab('send');
    
    // Find token
    const token = userTokens.find(t => t.address.toLowerCase() === tokenAddress.toLowerCase());
    if (!token) return;
    
    // Update send form for this token
    setTimeout(() => {
        const assetSelect = document.getElementById('sendAsset');
        if (assetSelect) {
            // Check if token option exists
            let tokenOption = Array.from(assetSelect.options).find(
                opt => opt.value === tokenAddress
            );
            
            if (!tokenOption) {
                tokenOption = new Option(`${token.symbol} (Token)`, tokenAddress);
                assetSelect.add(tokenOption);
            }
            
            // Select the token
            assetSelect.value = tokenAddress;
            updateSendAsset();
        }
    }, 100);
    
    closeModal('tokenDetailsModal');
}

// View token on explorer
function viewTokenOnExplorer(tokenAddress) {
    const network = secureWallet?.network;
    if (network && network.explorer) {
        window.open(`${network.explorer}/token/${tokenAddress}`, '_blank');
    }
}

// Refresh all token balances
async function refreshTokenBalances() {
    if (isWalletLocked) {
        showError('Please unlock your wallet first');
        return;
    }
    
    try {
        showLoading('Refreshing token balances...');
        
        // Get all tokens from TokenConfig
        const allTokens = window.TokenConfig.getNetworkTokens(secureWallet.network.chainId);
        
        // Check balance for each token
        const updatedTokens = [];
        
        for (const token of allTokens) {
            try {
                const balanceResult = await secureWallet.getTokenBalance(token.address);
                
                if (balanceResult.success && balanceResult.formatted > 0) {
                    // Token has balance
                    updatedTokens.push({
                        ...token,
                        balance: balanceResult.formatted,
                        address: token.address,
                        symbol: token.symbol,
                        name: token.name,
                        decimals: token.decimals,
                        logo: token.logo,
                        verified: token.verified || false,
                        isCustom: token.isCustom || false,
                        addedAt: token.addedAt || Date.now()
                    });
                }
            } catch (error) {
                console.log(`Error checking balance for ${token.symbol}:`, error.message);
            }
        }
        
        // Also check existing userTokens (custom tokens)
        const existingCustomTokens = userTokens.filter(t => t.isCustom);
        for (const token of existingCustomTokens) {
            try {
                const balanceResult = await secureWallet.getTokenBalance(token.address);
                
                if (balanceResult.success) {
                    token.balance = balanceResult.formatted;
                    // Only add if not already in list
                    const exists = updatedTokens.some(t => t.address.toLowerCase() === token.address.toLowerCase());
                    if (!exists && balanceResult.formatted > 0) {
                        updatedTokens.push(token);
                    }
                }
            } catch (error) {
                console.log(`Error checking balance for custom token ${token.symbol}:`, error.message);
            }
        }
        
        // Update userTokens array
        userTokens = updatedTokens;
        
        // Update UI
        await updateTokenBalancesUI();
        await updateMainTokenList();
        
        // Update USD balance
        await updateUSDBalance();
        
        if (updatedTokens.length > 0) {
            showSuccess(`Found ${updatedTokens.length} tokens with balance!`);
        } else {
            showInfo('No tokens with balance found.');
        }
        
    } catch (error) {
        console.error('Error refreshing token balances:', error);
        showError('Failed to refresh balances');
    }
}

// Search tokens
function searchTokens() {
    const searchTerm = document.getElementById('tokenSearch').value.toLowerCase();
    const tokenItems = document.querySelectorAll('.token-item');
    
    tokenItems.forEach(item => {
        const symbol = item.querySelector('.token-symbol')?.textContent.toLowerCase();
        const name = item.querySelector('.token-name')?.textContent.toLowerCase();
        
        if ((symbol && symbol.includes(searchTerm)) || (name && name.includes(searchTerm))) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Load available tokens (for reference)
function loadAvailableTokensUI() {
    if (!secureWallet) return;
    
    const defaultTokensElement = document.getElementById('defaultTokens');
    if (!defaultTokensElement) return;
    
    const availableTokens = window.TokenConfig.getNetworkTokens(secureWallet.network.chainId);
    
    if (!availableTokens || availableTokens.length === 0) {
        defaultTokensElement.innerHTML = '<p class="empty-state">No tokens available for this network</p>';
        return;
    }
    
    let html = '';
    availableTokens.forEach(token => {
        const hasBalance = userTokens.some(
            t => t.address.toLowerCase() === token.address.toLowerCase() && t.balance > 0
        );
        
        html += `
            <div class="default-token-item ${hasBalance ? 'has-balance' : ''}" 
                 data-address="${token.address}">
                <div class="default-token-icon">
                    <img src="${token.logo}" alt="${token.symbol}"
                         onerror="this.src='https://via.placeholder.com/32/cccccc/000000?text=${token.symbol.substring(0, 3)}'">
                </div>
                <div class="default-token-symbol">${token.symbol}</div>
                <div class="default-token-name">${token.name}</div>
                <div class="default-token-status">
                    ${hasBalance ? '🟢 Has Balance' : '⚪ No Balance'}
                </div>
            </div>
        `;
    });
    
    defaultTokensElement.innerHTML = html;
}

// Update token balances UI with horizontal layout
async function updateTokenBalancesUI() {
    if (!secureWallet || isWalletLocked) {
        const tokenListElement = document.getElementById('tokenList');
        if (tokenListElement) {
            tokenListElement.innerHTML = '<p class="empty-state">Please unlock wallet to view tokens</p>';
        }
        return;
    }
    
    const tokenListElement = document.getElementById('tokenList');
    const tokenCountElement = document.getElementById('tokenCount');
    const totalValueElement = document.getElementById('totalTokenValue');
    
    if (!tokenListElement) return;
    
    try {
        // Change to horizontal layout
        tokenListElement.className = 'token-list horizontal';
        
        // Update token count
        if (tokenCountElement) {
            tokenCountElement.textContent = userTokens.length;
        }
        
        // Update total value
        if (totalValueElement && userTokens.length > 0) {
            let totalUSD = 0;
            
            userTokens.forEach(token => {
                if (token.balance > 0) {
                    const price = window.TokenConfig?.getTokenPrice(token.symbol) || 0;
                    totalUSD += token.balance * price;
                }
            });
            
            totalValueElement.textContent = `$${totalUSD.toFixed(2)}`;
        }
        
        // Update USD balance in header
        await updateUSDBalance();
        
        // Update token list with horizontal layout
        if (userTokens.length === 0) {
            tokenListElement.innerHTML = `
                <div class="no-tokens-found">
                    <div class="no-tokens-icon">🪙</div>
                    <p class="empty-state">No tokens with balance found</p>
                    <p style="font-size: 0.9rem; color: #7f8c8d;">When you receive tokens, they will appear here automatically</p>
                </div>
            `;
            return;
        }
        
        let html = '';
        
        // Sort tokens by balance (highest first)
        const sortedTokens = userTokens.sort((a, b) => b.balance - a.balance);
        
        sortedTokens.forEach(token => {
            const hasBalance = token.balance > 0;
            
            const balanceClass = hasBalance ? 'has-balance' : 'no-balance';
            const balanceText = hasBalance ? 
                `${token.balance.toFixed(token.decimals > 6 ? 6 : token.decimals)} ${token.symbol}` : 
                `0 ${token.symbol}`;
            
            // Generate appropriate logo URL
            let logoUrl = token.logo;
            if (!logoUrl || logoUrl.includes('placeholder.com')) {
                logoUrl = `https://ui-avatars.com/api/?name=${token.symbol.substring(0, 2)}&background=${
                    hasBalance ? '27ae60' : 'cccccc'
                }&color=fff&size=128`;
            }
            
            html += `
                <div class="token-item ${balanceClass}" 
                     data-address="${token.address}" 
                     data-balance="${token.balance}"
                     title="${token.name} (${token.symbol})">
                    <div class="token-icon">
                        <img src="${logoUrl}" alt="${token.symbol}" 
                             onerror="this.src='https://ui-avatars.com/api/?name=${token.symbol.substring(0, 2)}&background=${hasBalance ? '27ae60' : 'cccccc'}&color=fff&size=128'">
                        ${!hasBalance ? '<div class="zero-balance-indicator">0</div>' : ''}
                        ${token.verified ? '<div class="verified-badge">✓</div>' : '<div class="custom-badge">C</div>'}
                    </div>
                    <div class="token-info">
                        <div class="token-symbol">
                            ${token.symbol}
                        </div>
                        <div class="token-name">${token.name.length > 15 ? token.name.substring(0, 15) + '...' : token.name}</div>
                        <div class="token-address-small">
                            ${token.address.substring(0, 6)}...${token.address.substring(38)}
                        </div>
                    </div>
                    <div class="token-balance-display ${hasBalance ? 'positive' : 'zero'}">
                        ${balanceText}
                    </div>
                    <div class="token-actions">
                        <button class="btn-small btn-send" 
                                onclick="sendTokenFromList('${token.address}')"
                                ${!hasBalance ? 'disabled title="No balance to send"' : ''}>
                            Send
                        </button>
                        <button class="btn-small btn-details" onclick="showTokenDetails('${token.address}')">
                            Details
                        </button>
                        <button class="btn-small btn-refresh-token" onclick="refreshSingleTokenBalance('${token.address}')" title="Refresh Balance">
                            ↻
                        </button>
                    </div>
                </div>
            `;
        });
        
        tokenListElement.innerHTML = html;
        
        // Update main token list on homepage
        await updateMainTokenList();
        
        // Load available tokens for reference
        loadAvailableTokensUI();
        
    } catch (error) {
        console.error('Error updating token balances UI:', error);
        tokenListElement.innerHTML = '<p class="empty-state error">Error loading tokens. Please try again.</p>';
    }
}

// Update main token list on homepage
async function updateMainTokenList() {
    if (!secureWallet || isWalletLocked) {
        const mainTokenList = document.getElementById('mainTokenList');
        if (mainTokenList) {
            mainTokenList.innerHTML = '<div class="empty-state">Please unlock wallet to view tokens</div>';
        }
        
        const mainTotalTokens = document.getElementById('mainTotalTokens');
        const mainTokensWithBalance = document.getElementById('mainTokensWithBalance');
        const mainTokensValue = document.getElementById('mainTokensValue');
        
        if (mainTotalTokens) mainTotalTokens.textContent = '0';
        if (mainTokensWithBalance) mainTokensWithBalance.textContent = '0';
        if (mainTokensValue) mainTokensValue.textContent = '$0.00';
        
        return;
    }
    
    const mainTokenList = document.getElementById('mainTokenList');
    const mainTotalTokens = document.getElementById('mainTotalTokens');
    const mainTokensWithBalance = document.getElementById('mainTokensWithBalance');
    const mainTokensValue = document.getElementById('mainTokensValue');
    
    if (!mainTokenList) return;
    
    try {
        // Update counters
        if (mainTotalTokens) {
            mainTotalTokens.textContent = userTokens.length;
        }
        
        if (mainTokensWithBalance) {
            const withBalance = userTokens.filter(token => token.balance > 0).length;
            mainTokensWithBalance.textContent = withBalance;
        }
        
        // Calculate total token value
        if (mainTokensValue && userTokens.length > 0) {
            let totalTokenValue = 0;
            
            userTokens.forEach(token => {
                if (token.balance > 0) {
                    const price = window.TokenConfig?.getTokenPrice(token.symbol) || 0;
                    totalTokenValue += token.balance * price;
                }
            });
            
            mainTokensValue.textContent = `$${totalTokenValue.toFixed(2)}`;
        }
        
        // Update main token list
        if (userTokens.length === 0) {
            mainTokenList.innerHTML = '<div class="empty-state">No tokens with balance. When you receive tokens, they will appear here automatically.</div>';
            return;
        }
        
        let html = '';
        // Sort tokens by balance (highest first) and show only tokens with balance
        const tokensWithBalance = userTokens
            .filter(token => token.balance > 0)
            .sort((a, b) => b.balance - a.balance)
            .slice(0, 5); // Show first 5 tokens with balance
        
        tokensWithBalance.forEach(token => {
            const balanceText = `${token.balance.toFixed(token.decimals > 4 ? 4 : token.decimals)} ${token.symbol}`;
            
            html += `
                <div class="main-token-item has-balance">
                    <div class="main-token-icon">
                        <img src="${token.logo}" alt="${token.symbol}"
                             onerror="this.src='https://ui-avatars.com/api/?name=${token.symbol.substring(0, 2)}&background=27ae60&color=fff&size=128'">
                    </div>
                    <div class="main-token-info">
                        <div class="main-token-symbol">${token.symbol}</div>
                        <div class="main-token-name">${token.name.length > 20 ? token.name.substring(0, 20) + '...' : token.name}</div>
                    </div>
                    <div class="main-token-balance positive">
                        ${balanceText}
                    </div>
                </div>
            `;
        });
        
        // اگر هیچ توکنی موجودی ندارد، پیام نمایش بده
        if (tokensWithBalance.length === 0) {
            html += `
                <div class="empty-state" style="padding: 10px; font-size: 0.9rem;">
                    No tokens with balance. When you receive tokens, they will appear here.
                </div>
            `;
        }
        
        // Add view all link if more tokens
        if (userTokens.length > 5) {
            html += `
                <div class="view-all-tokens">
                    <a href="#" onclick="openTab('tokens')">View all ${userTokens.length} tokens →</a>
                </div>
            `;
        }
        
        mainTokenList.innerHTML = html;
        
    } catch (error) {
        console.error('Error updating main token list:', error);
        mainTokenList.innerHTML = '<div class="empty-state error">Error loading tokens</div>';
    }
}

// تابع جدید برای رفرش موجودی یک توکن خاص
async function refreshSingleTokenBalance(tokenAddress) {
    if (isWalletLocked) {
        showError('Please unlock your wallet first');
        return;
    }
    
    try {
        const result = await secureWallet.getTokenBalance(tokenAddress);
        
        if (result.success) {
            // Find and update the specific token in UI
            const tokenIndex = userTokens.findIndex(t => t.address === tokenAddress);
            
            if (tokenIndex !== -1) {
                const token = userTokens[tokenIndex];
                const newBalance = result.formatted;
                token.balance = newBalance;
                
                // If balance becomes zero, keep token but mark as zero
                if (newBalance === 0) {
                    showInfo(`${token.symbol} balance is now zero`);
                } else {
                    showSuccess(`${token.symbol} balance updated: ${newBalance}`);
                }
                
                // Update UI
                await updateTokenBalancesUI();
                await updateMainTokenList();
                await updateUSDBalance();
            }
        } else {
            throw new Error(result.error || 'Failed to get balance');
        }
    } catch (error) {
        console.error('Error refreshing token balance:', error);
        showError('Failed to refresh token balance');
    }
}

// تابع جدید برای نمایش فقط توکن‌های دارای موجودی
function showOnlyTokensWithBalance() {
    const tokenItems = document.querySelectorAll('.token-item');
    let visibleCount = 0;
    
    tokenItems.forEach(item => {
        const balance = parseFloat(item.getAttribute('data-balance') || '0');
        if (balance > 0) {
            item.style.display = 'flex';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    showToast(`Showing ${visibleCount} tokens with balance`, 'info');
}

// تابع جدید برای نمایش همه توکن‌ها
function showAllTokens() {
    const tokenItems = document.querySelectorAll('.token-item');
    tokenItems.forEach(item => {
        item.style.display = 'flex';
    });
    
    showToast('Showing all tokens', 'info');
}

// Start token auto-update
function startTokenAutoUpdate() {
    // Clear existing interval
    if (tokenUpdateInterval) {
        clearInterval(tokenUpdateInterval);
    }
    
    // Update every 30 seconds if wallet is unlocked
    tokenUpdateInterval = setInterval(async () => {
        if (!isWalletLocked && document.getElementById('tokens').classList.contains('active')) {
            await updateTokenBalancesUI();
        }
    }, 30000);
}

// Scan for new tokens (manual scan)
async function scanForTokens() {
    if (isWalletLocked) {
        showError('Please unlock your wallet first');
        return;
    }
    
    showLoading('Scanning for new tokens with balance...');
    
    try {
        // Get all tokens from TokenConfig
        const allTokens = window.TokenConfig.getNetworkTokens(secureWallet.network.chainId);
        
        let newTokensFound = 0;
        
        for (const token of allTokens) {
            // Check if token already exists
            const exists = userTokens.some(t => t.address.toLowerCase() === token.address.toLowerCase());
            
            if (!exists) {
                try {
                    const balanceResult = await secureWallet.getTokenBalance(token.address);
                    
                    if (balanceResult.success && balanceResult.formatted > 0) {
                        // New token with balance found
                        userTokens.push({
                            ...token,
                            balance: balanceResult.formatted,
                            address: token.address,
                            symbol: token.symbol,
                            name: token.name,
                            decimals: token.decimals,
                            logo: token.logo,
                            verified: token.verified || false,
                            isCustom: token.isCustom || false,
                            addedAt: Date.now()
                        });
                        
                        newTokensFound++;
                        console.log(`Found new token: ${token.symbol} with balance: ${balanceResult.formatted}`);
                    }
                } catch (error) {
                    console.log(`Error checking balance for ${token.symbol}:`, error.message);
                }
            }
        }
        
        if (newTokensFound > 0) {
            showSuccess(`Found ${newTokensFound} new tokens with balance!`);
            
            // Update UI
            await updateTokenBalancesUI();
            await updateMainTokenList();
        } else {
            showInfo('No new tokens with balance found.');
        }
        
    } catch (error) {
        console.error('Error scanning tokens:', error);
        showError('Failed to scan for tokens');
    }
}

// Export token list
function exportTokenList() {
    if (userTokens.length === 0) {
        showError('No tokens to export');
        return;
    }
    
    try {
        const exportData = {
            version: "1.0",
            timestamp: new Date().toISOString(),
            chainId: secureWallet?.network?.chainId || 97453,
            tokens: userTokens.map(token => ({
                address: token.address,
                symbol: token.symbol,
                name: token.name,
                decimals: token.decimals,
                balance: token.balance,
                verified: token.verified,
                addedAt: token.addedAt
            }))
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `sidrafort-tokens-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showSuccess('Token list exported successfully!');
        
    } catch (error) {
        console.error('Error exporting token list:', error);
        showError('Failed to export token list');
    }
}

// ===== WALLET FUNCTIONS =====

// Create new wallet
async function createWallet() {
    openModal('passwordModal');
    document.getElementById('passwordModalTitle').textContent = 'Create New Wallet';
    document.getElementById('confirmPasswordBtn').onclick = createWalletWithPassword;
}

// Create wallet with password
async function createWalletWithPassword() {
    const password = document.getElementById('walletPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (password.length < 8) {
        showError('Password must be at least 8 characters');
        return;
    }
    
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }
    
    try {
        showLoading('Creating wallet...');
        
        const result = await secureWallet.createWallet(password);
        
        if (result.address) {
            currentAccount = result.address;
            isWalletLocked = false;
            
            // Show private key warning (one time only)
            showPrivateKeyWarning(result.privateKey);
            
            showSuccess('Wallet created successfully!');
            updateWalletUI();
            
            // Update summary bar
            await updateSummaryBar();
            
            // Initialize token management with auto-detection
            await initializeTokenManagementWithAutoDetection();
            
            // Start token auto-update
            startTokenAutoUpdate();
            
            closeModal('passwordModal');
        }
        
    } catch (error) {
        console.error('Error creating wallet:', error);
        showError(`Failed to create wallet: ${error.message}`);
    }
}

// Import wallet
function importWallet() {
    openModal('importModal');
}

// Import private key
async function importPrivateKey() {
    const privateKey = document.getElementById('importPrivateKey').value.trim();
    
    if (!privateKey) {
        showError('Please enter a private key');
        return;
    }
    
    openModal('passwordModal');
    document.getElementById('passwordModalTitle').textContent = 'Set Wallet Password';
    document.getElementById('confirmPasswordBtn').onclick = () => importWalletWithPassword(privateKey);
}

// Import wallet with password
async function importWalletWithPassword(privateKey) {
    const password = document.getElementById('walletPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password.length < 8) {
        showError('Password must be at least 8 characters');
        return;
    }
    
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }
    
    try {
        showLoading('Importing wallet...');
        
        const address = await secureWallet.importWallet(privateKey, password);
        
        currentAccount = address;
        isWalletLocked = false;
        
        showSuccess('Wallet imported successfully!');
        updateWalletUI();
        
        // Update summary bar
        await updateSummaryBar();
        
        // Initialize token management with auto-detection
        await initializeTokenManagementWithAutoDetection();
        
        // Start token auto-update
        startTokenAutoUpdate();
        
        closeModal('passwordModal');
        closeModal('importModal');
        
    } catch (error) {
        console.error('Error importing wallet:', error);
        showError(`Failed to import wallet: ${error.message}`);
    }
}

// Unlock wallet
async function unlockWallet() {
    if (!secureWallet) {
        showError('Wallet not initialized');
        return;
    }
    
    openModal('unlockModal');
}

// تابع اصلی برای باز کردن کیف پول
async function performUnlock() {
    const password = document.getElementById('unlockPassword').value;
    
    if (!password) {
        showError('Please enter your password');
        return;
    }
    
    try {
        showLoading('Unlocking wallet...');
        
        const success = await secureWallet.unlockWallet(password);
        
        if (success) {
            currentAccount = secureWallet.account;
            isWalletLocked = false;
            
            showSuccess('Wallet unlocked successfully!');
            updateWalletUI();
            
            // Update summary bar
            await updateSummaryBar();
            
            // Initialize token management with auto-detection
            await initializeTokenManagementWithAutoDetection();
            
            // Start token auto-update
            startTokenAutoUpdate();
            
            closeModal('unlockModal');
        }
        
    } catch (error) {
        console.error('Error unlocking wallet:', error);
        showError(`Wrong password. ${secureWallet?.securityManager?.failedAttempts || 0} failed attempts.`);
    }
}

// Lock wallet
function lockWallet() {
    if (confirm('Are you sure you want to lock your wallet?')) {
        // Stop token auto-update
        if (tokenUpdateInterval) {
            clearInterval(tokenUpdateInterval);
            tokenUpdateInterval = null;
        }
        
        secureWallet.lock();
        isWalletLocked = true;
        currentAccount = null;
        updateWalletUI();
        showToast('Wallet locked', 'info');
    }
}

// Show private key
async function showPrivateKey() {
    if (isWalletLocked) {
        showError('Please unlock your wallet first');
        return;
    }
    
    // In a real implementation, this would require password re-confirmation
    showToast('Private key access requires additional security confirmation', 'warning');
    
    // For security, we don't actually show the private key
    const display = document.getElementById('privateKeyDisplay');
    if (display) {
        display.textContent = '⚠️ Private key access requires wallet unlock';
    }
    openModal('privateKeyModal');
}

// Show private key warning after creation
function showPrivateKeyWarning(privateKey) {
    const display = document.getElementById('privateKeyDisplay');
    if (display) {
        display.textContent = privateKey;
    }
    openModal('privateKeyModal');
}

// Copy private key
function copyPrivateKey() {
    const display = document.getElementById('privateKeyDisplay');
    if (display && display.textContent && !display.textContent.includes('requires')) {
        navigator.clipboard.writeText(display.textContent)
            .then(() => showToast('Private key copied to clipboard', 'success'))
            .catch(() => showError('Failed to copy private key'));
    }
}

// ===== TRANSACTION FUNCTIONS =====

// Send transaction
async function sendTransaction(event) {
    event.preventDefault();
    
    if (isWalletLocked) {
        showError('Please unlock your wallet first');
        return;
    }
    
    try {
        const toAddress = document.getElementById('receiverAddress').value.trim();
        const amount = parseFloat(document.getElementById('sendAmount').value);
        const memo = document.getElementById('sendMemo').value.trim();
        const assetSelect = document.getElementById('sendAsset');
        const selectedAsset = assetSelect ? assetSelect.value : 'native';
        
        // Validation
        if (!toAddress || !/^0x[a-fA-F0-9]{40}$/.test(toAddress)) {
            showError('Invalid recipient address');
            return;
        }
        
        if (!amount || amount <= 0) {
            showError('Invalid amount');
            return;
        }
        
        // درخواست پسورد برای تایید تراکنش
        const password = await requestPassword('Confirm Transaction');
        if (!password) return;
        
        showLoading('Processing transaction...');
        
        if (selectedAsset === 'native') {
            // Send native SDA
            const receipt = await secureWallet.sendTransaction(toAddress, amount, memo, password);
            
            if (receipt && receipt.transactionHash) {
                showSuccess(`Transaction sent! Hash: ${receipt.transactionHash.substring(0, 20)}...`);
                
                // Update balance
                await secureWallet.updateBalance();
                
                // Update summary bar
                await updateSummaryBar();
                
                // Refresh token balances (in case token was received)
                await refreshTokenBalances();
                
                // Clear form
                event.target.reset();
            }
            
        } else {
            // Send token
            const tokenAddress = selectedAsset;
            const result = await secureWallet.sendToken(tokenAddress, toAddress, amount, password);
            
            if (result.success) {
                showSuccess(`${result.token} sent successfully!`);
                
                // Update token balances
                await refreshTokenBalances();
                
                // Clear form
                event.target.reset();
            } else {
                throw new Error(result.error || 'Token transfer failed');
            }
        }
        
    } catch (error) {
        console.error('Error sending transaction:', error);
        showError(`Transaction failed: ${error.message}`);
    }
}

// درخواست پسورد برای عملیات خاص
async function requestPassword(action) {
    return new Promise((resolve) => {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; align-items: center;
            justify-content: center; z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div style="background: white; padding: 20px; border-radius: 10px; width: 300px; text-align: center;">
                <h3 style="color: #2c3e50;">Security Confirmation</h3>
                <p style="color: #7f8c8d;">Enter password to ${action}:</p>
                <input type="password" id="actionPassword" 
                       style="width: 100%; padding: 10px; margin: 10px 0; border: 2px solid #bdc3c7; border-radius: 5px;">
                <div style="display: flex; gap: 10px;">
                    <button id="confirmAction" 
                            style="flex: 1; padding: 10px; background: #27ae60; color: white; border: none; border-radius: 5px;">
                        Confirm
                    </button>
                    <button id="cancelAction" 
                            style="flex: 1; padding: 10px; background: #e74c3c; color: white; border: none; border-radius: 5px;">
                        Cancel
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        const confirmBtn = document.getElementById('confirmAction');
        const cancelBtn = document.getElementById('cancelAction');
        const passwordInput = document.getElementById('actionPassword');
        
        const cleanup = () => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        };
        
        confirmBtn.onclick = () => {
            const password = passwordInput.value;
            cleanup();
            resolve(password);
        };
        
        cancelBtn.onclick = () => {
            cleanup();
            resolve(null);
        };
        
        passwordInput.focus();
    });
}

// Update send asset selection
async function updateSendAsset() {
    const assetSelect = document.getElementById('sendAsset');
    const selectedAsset = assetSelect ? assetSelect.value : 'native';
    const balanceSpan = document.getElementById('availableBalance');
    const symbolSpan = document.getElementById('assetSymbol');
    
    if (!balanceSpan || !symbolSpan) return;
    
    try {
        // Clear existing options except native
        while (assetSelect.options.length > 1) {
            assetSelect.remove(1);
        }
        
        // Add tokens with balance to dropdown
        userTokens.forEach(token => {
            if (token.balance > 0) {
                const option = new Option(`${token.symbol} (${token.balance.toFixed(4)})`, token.address);
                assetSelect.add(option);
            }
        });
        
        if (selectedAsset === 'native') {
            // Native SDA balance
            const balance = await secureWallet.getBalance();
            balanceSpan.textContent = parseFloat(balance).toFixed(6);
            symbolSpan.textContent = 'SDA';
            
        } else {
            // Token balance
            const token = userTokens.find(t => t.address === selectedAsset);
            if (token) {
                const balanceResult = await secureWallet.getTokenBalance(selectedAsset);
                if (balanceResult.success) {
                    balanceSpan.textContent = balanceResult.formatted.toFixed(6);
                    symbolSpan.textContent = token.symbol;
                }
            }
        }
        
        // Update gas estimation
        updateGasEstimation();
        
    } catch (error) {
        console.error('Error updating asset:', error);
        balanceSpan.textContent = '0';
        symbolSpan.textContent = selectedAsset === 'native' ? 'SDA' : 'Token';
    }
}

// Update gas estimation
async function updateGasEstimation() {
    try {
        const gasPrice = await secureWallet.getGasPrice();
        const gasPriceElement = document.getElementById('gasPrice');
        const estimatedFeeElement = document.getElementById('estimatedFee');
        
        if (gasPriceElement) {
            gasPriceElement.textContent = parseFloat(gasPrice).toFixed(2);
        }
        
        // Simple fee estimation (0.001 SDA for now)
        if (estimatedFeeElement) {
            estimatedFeeElement.textContent = '0.001';
        }
        
    } catch (error) {
        console.error('Error updating gas estimation:', error);
    }
}

// ===== NETWORK FUNCTIONS =====

// Update network status
async function updateNetworkStatus() {
    if (!secureWallet) return;
    
    try {
        await secureWallet.updateNetworkStatus();
        
        // Update network info
        const networkName = document.getElementById('networkName');
        const chainId = document.getElementById('chainId');
        const connectionStatus = document.getElementById('connectionStatus');
        
        if (networkName && secureWallet.network) {
            networkName.textContent = secureWallet.network.name;
        }
        
        if (chainId && secureWallet.network) {
            chainId.textContent = secureWallet.network.chainId;
        }
        
        if (connectionStatus) {
            connectionStatus.textContent = 'Connected';
        }
        
    } catch (error) {
        console.error('Error updating network status:', error);
        
        const connectionStatus = document.getElementById('connectionStatus');
        if (connectionStatus) {
            connectionStatus.textContent = 'Disconnected';
        }
    }
}

// Test connection
async function testConnection() {
    try {
        showLoading('Testing connection...');
        
        const blockNumber = await secureWallet.web3.eth.getBlockNumber();
        
        showSuccess(`Connected! Current block: ${blockNumber}`);
        
    } catch (error) {
        console.error('Connection test failed:', error);
        showError('Connection failed: ' + error.message);
    }
}

// View on explorer
function viewOnExplorer() {
    if (secureWallet && secureWallet.network && secureWallet.account) {
        window.open(`${secureWallet.network.explorer}/address/${secureWallet.account}`, '_blank');
    } else {
        showError('No wallet connected');
    }
}

// Switch network
async function switchNetwork() {
    showToast('Network switching feature coming soon!', 'info');
}

// ===== UI UTILITIES =====

// Open tab
function openTab(tabName) {
    // Hide all tab content
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab content
    const tabContent = document.getElementById(tabName);
    if (tabContent) {
        tabContent.classList.add('active');
    }
    
    // Activate clicked tab button
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        if (btn.getAttribute('onclick')?.includes(tabName)) {
            btn.classList.add('active');
        }
    });
    
    // Special handling for tokens tab
    if (tabName === 'tokens' && !isWalletLocked) {
        updateTokenBalancesUI();
    }
}

// Open modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Clear password fields
    if (modalId.includes('password') || modalId.includes('unlock') || modalId.includes('login')) {
        document.querySelectorAll('#unlockPassword, #walletPassword, #confirmPassword, #loginPassword').forEach(input => {
            if (input) input.value = '';
        });
    }
}

// Update wallet UI
function updateWalletUI() {
    // Update address display
    const addressElements = document.querySelectorAll('#walletAddress, #receiveAddress, #qrAddress');
    addressElements.forEach(el => {
        if (el) el.textContent = currentAccount || '--';
    });
    
    // Update status and buttons
    const walletStatus = document.getElementById('walletStatus');
    const lockBtn = document.getElementById('lockWalletBtn');
    const unlockBtn = document.getElementById('unlockWalletBtn');
    
    if (isWalletLocked) {
        if (walletStatus) {
            walletStatus.textContent = '🔒 Locked';
            walletStatus.className = 'status-locked';
        }
        if (lockBtn) lockBtn.style.display = 'none';
        if (unlockBtn) {
            unlockBtn.style.display = 'block';
            unlockBtn.textContent = '🔓 Unlock Wallet';
        }
    } else {
        if (walletStatus) {
            walletStatus.textContent = '🟢 Unlocked';
            walletStatus.className = 'status-unlocked';
        }
        if (lockBtn) lockBtn.style.display = 'block';
        if (unlockBtn) unlockBtn.style.display = 'none';
    }
    
    // Update balance if unlocked
    if (!isWalletLocked) {
        secureWallet.updateBalance();
        updateSummaryBar();
    }
}

// Copy address
function copyAddress() {
    if (!currentAccount) {
        showError('No wallet address available');
        return;
    }
    
    navigator.clipboard.writeText(currentAccount)
        .then(() => showToast('Address copied to clipboard', 'success'))
        .catch(() => showError('Failed to copy address'));
}

// Refresh balance
async function refreshBalance() {
    if (isWalletLocked) {
        showError('Please unlock your wallet first');
        return;
    }
    
    try {
        showLoading('Refreshing balance...');
        await secureWallet.updateBalance();
        await updateSummaryBar();
        await refreshTokenBalances(); // Also refresh token balances
        showSuccess('Balance updated!');
    } catch (error) {
        console.error('Error refreshing balance:', error);
        showError('Failed to refresh balance');
    }
}

// Share address
function shareAddress() {
    if (!currentAccount) {
        showError('No wallet address available');
        return;
    }
    
    if (navigator.share) {
        navigator.share({
            title: 'My SidraFort Wallet Address',
            text: currentAccount,
            url: window.location.href
        });
    } else {
        copyAddress();
    }
}

// Refresh history
function refreshHistory() {
    if (secureWallet) {
        secureWallet.updateTransactionHistoryUI();
        showToast('Transaction history refreshed', 'success');
    }
}

// Update auto-lock time
function updateAutoLock() {
    const minutes = parseInt(document.getElementById('autoLockTime').value);
    
    if (minutes < 1 || minutes > 1440) {
        showError('Auto-lock time must be between 1 and 1440 minutes');
        return;
    }
    
    localStorage.setItem('autoLockTime', minutes.toString());
    
    if (secureWallet?.securityManager) {
        secureWallet.securityManager.SESSION_TIMEOUT = minutes * 60 * 1000;
    }
    
    showSuccess(`Auto-lock time updated to ${minutes} minutes`);
}

// Clear all data
function clearAllData() {
    if (confirm('⚠️ WARNING: This will delete ALL wallet data including tokens and history. This action cannot be undone!')) {
        // Stop token auto-update
        if (tokenUpdateInterval) {
            clearInterval(tokenUpdateInterval);
            tokenUpdateInterval = null;
        }
        
        secureWallet.clearSecureStorage();
        currentAccount = null;
        isWalletLocked = true;
        userTokens = [];
        updateWalletUI();
        showSuccess('All data cleared. Wallet reset to initial state.');
    }
}

// ===== NOTIFICATION FUNCTIONS =====

// Show toast notification
function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 5000);
}

// Show error message
function showError(message) {
    showToast(`❌ ${message}`, 'error');
}

// Show success message
function showSuccess(message) {
    showToast(`✅ ${message}`, 'success');
}

// Show warning message
function showWarning(message) {
    showToast(`⚠️ ${message}`, 'warning');
}

// Show info message
function showInfo(message) {
    showToast(`ℹ️ ${message}`, 'info');
}

// Show loading message
function showLoading(message) {
    showToast(`⏳ ${message}`, 'info');
}

// Confirm password (for password modal)
function confirmPassword() {
    // This is a placeholder, actual implementation depends on context
    const confirmBtn = document.getElementById('confirmPasswordBtn');
    if (confirmBtn && confirmBtn.onclick) {
        confirmBtn.onclick();
    }
}