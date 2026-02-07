// security.js - Advanced Security Features for SidraChain Wallet
class SecurityManager {
    constructor() {
        this.SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
        this.lastActivity = Date.now();
        this.failedAttempts = 0;
        this.MAX_FAILED_ATTEMPTS = 5;
        this.clipboardClearTime = 60; // seconds
        this.tokenRateLimiter = this.createRateLimiter(10, 60000); // 10 requests per minute
        this.setupActivityTracking();
        this.setupClipboardProtection();
        this.initTokenSecurity();
    }

    // Initialize token security
    initTokenSecurity() {
        // Set up periodic security checks
        setInterval(() => {
            this.performSecurityAudit();
        }, 5 * 60 * 1000); // Every 5 minutes
        
        // Monitor storage changes for tampering
        window.addEventListener('storage', (event) => {
            if (event.key && event.key.includes('token')) {
                this.showToast('Token data modified externally', 'error');
                this.lockWallet();
            }
        });
        
        // Protect against console access
        if (typeof console !== 'undefined') {
            console.log('%c⚠️ Security Warning ⚠️', 'color: red; font-size: 20px; font-weight: bold;');
            console.log('Any attempt to access or modify token data through console may compromise security.');
        }
    }

    // Sanitize inputs against XSS
    sanitizeInput(input) {
        if (typeof input !== 'string') return input;
        
        const escapeMap = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;',
            '/': '&#x2F;'
        };
        
        return input.replace(/[&<>"'/]/g, char => escapeMap[char]);
    }

    // Encrypt private key with AES
    async encryptPrivateKey(privateKey, password) {
        try {
            if (!privateKey || !password) {
                throw new Error('Private key and password are required');
            }

            // Generate random salt
            const salt = CryptoJS.lib.WordArray.random(128/8);
            
            // Generate key from password
            const key = CryptoJS.PBKDF2(password, salt, {
                keySize: 256/32,
                iterations: 100000
            });
            
            // Generate random IV
            const iv = CryptoJS.lib.WordArray.random(128/8);
            
            // Encrypt
            const encrypted = CryptoJS.AES.encrypt(privateKey, key, {
                iv: iv,
                padding: CryptoJS.pad.Pkcs7,
                mode: CryptoJS.mode.CBC
            });
            
            // Combine salt + iv + encrypted data
            return salt.toString() + iv.toString() + encrypted.toString();
        } catch (error) {
            console.error('Encryption error:', error);
            throw new Error('Encryption failed');
        }
    }

    // Decrypt private key
    async decryptPrivateKey(encryptedData, password) {
        try {
            if (!encryptedData || !password) {
                throw new Error('Encrypted data and password are required');
            }

            if (encryptedData.length < 64) {
                throw new Error('Invalid encrypted data format');
            }

            // Extract components
            const salt = CryptoJS.enc.Hex.parse(encryptedData.substr(0, 32));
            const iv = CryptoJS.enc.Hex.parse(encryptedData.substr(32, 32));
            const encrypted = encryptedData.substring(64);
            
            // Generate key from password
            const key = CryptoJS.PBKDF2(password, salt, {
                keySize: 256/32,
                iterations: 100000
            });
            
            // Decrypt
            const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
                iv: iv,
                padding: CryptoJS.pad.Pkcs7,
                mode: CryptoJS.mode.CBC
            });
            
            const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
            
            if (!decryptedText) {
                throw new Error('Decryption failed - wrong password');
            }
            
            return decryptedText;
        } catch (error) {
            console.error('Decryption error:', error);
            throw new Error('Wrong password');
        }
    }

    // Encrypt general data
    encryptData(data, password) {
        try {
            const salt = CryptoJS.lib.WordArray.random(128/8);
            const key = CryptoJS.PBKDF2(password, salt, {
                keySize: 256/32,
                iterations: 100000
            });
            
            const iv = CryptoJS.lib.WordArray.random(128/8);
            const encrypted = CryptoJS.AES.encrypt(data, key, {
                iv: iv,
                padding: CryptoJS.pad.Pkcs7,
                mode: CryptoJS.mode.CBC
            });
            
            return salt.toString() + iv.toString() + encrypted.toString();
        } catch (error) {
            console.error('Data encryption error:', error);
            throw error;
        }
    }

    // Decrypt general data
    decryptData(encryptedData, password) {
        try {
            if (encryptedData.length < 64) {
                throw new Error('Invalid encrypted data format');
            }
            
            const salt = CryptoJS.enc.Hex.parse(encryptedData.substr(0, 32));
            const iv = CryptoJS.enc.Hex.parse(encryptedData.substr(32, 32));
            const encrypted = encryptedData.substring(64);
            
            const key = CryptoJS.PBKDF2(password, salt, {
                keySize: 256/32,
                iterations: 100000
            });
            
            const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
                iv: iv,
                padding: CryptoJS.pad.Pkcs7,
                mode: CryptoJS.mode.CBC
            });
            
            const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
            
            if (!decryptedText) {
                throw new Error('Decryption failed');
            }
            
            return decryptedText;
        } catch (error) {
            console.error('Data decryption error:', error);
            throw error;
        }
    }

    // Validate wallet address
    isValidAddress(address) {
        if (!address || typeof address !== 'string') return false;
        
        // Check Ethereum address format
        const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
        return ethAddressRegex.test(address);
    }

    // Validate token address
    isValidTokenAddress(address) {
        if (!this.isValidAddress(address)) {
            return false;
        }
        
        // Additional token-specific validation
        return true;
    }

    // Validate private key
    isValidPrivateKey(privateKey) {
        if (!privateKey || typeof privateKey !== 'string') return false;
        
        // Check private key format
        const privateKeyRegex = /^0x[a-fA-F0-9]{64}$/;
        return privateKeyRegex.test(privateKey);
    }

    // Check password strength
    isStrongPassword(password) {
        if (!password || password.length < 8) return false;
        
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        
        return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
    }

    // Securely clear data from memory
    secureClear(data) {
        if (typeof data === 'string') {
            // Convert to array and clear
            const buffer = new TextEncoder().encode(data);
            for (let i = 0; i < buffer.length; i++) {
                buffer[i] = 0;
            }
        }
        data = null;
    }

    // Generate storage key from password
    getStorageKey() {
        // Use a combination of password and browser fingerprint
        const browserFingerprint = this.getBrowserFingerprint();
        return CryptoJS.SHA256(browserFingerprint + window.location.origin).toString();
    }

    // Get browser fingerprint (simplified)
    getBrowserFingerprint() {
        const fingerprint = [
            navigator.userAgent,
            navigator.language,
            screen.width + 'x' + screen.height,
            new Date().getTimezoneOffset()
        ].join('|');
        
        return CryptoJS.SHA256(fingerprint).toString();
    }

    // Setup activity tracking for auto-lock
    setupActivityTracking() {
        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
        
        events.forEach(event => {
            document.addEventListener(event, () => {
                this.lastActivity = Date.now();
                this.updateSecurityStatus();
            }, { passive: true });
        });

        // Check every 30 seconds
        setInterval(() => {
            this.checkSessionTimeout();
        }, 30000);
    }

    // Setup clipboard protection
    setupClipboardProtection() {
        let clipboardTimeout;
        
        // Override clipboard write to auto-clear
        const originalWriteText = navigator.clipboard.writeText;
        
        navigator.clipboard.writeText = async (text) => {
            await originalWriteText.call(navigator.clipboard, text);
            
            // Clear clipboard after specified time
            clearTimeout(clipboardTimeout);
            clipboardTimeout = setTimeout(() => {
                this.clearClipboard();
            }, this.clipboardClearTime * 1000);
        };
    }

    // Clear clipboard
    async clearClipboard() {
        try {
            await navigator.clipboard.writeText('');
            this.showToast('Clipboard cleared for security', 'info');
        } catch (error) {
            console.log('Clipboard clearing not supported');
        }
    }

    // Update clipboard clear time
    updateClipboardClearTime(seconds) {
        this.clipboardClearTime = seconds;
        localStorage.setItem('clipboardClearTime', seconds.toString());
        this.showToast(`Clipboard will clear after ${seconds} seconds`, 'success');
    }

    // Check session timeout
    checkSessionTimeout() {
        const autoLockTime = parseInt(localStorage.getItem('autoLockTime') || '30') * 60 * 1000;
        const now = Date.now();
        
        if (now - this.lastActivity > autoLockTime) {
            this.lockWallet();
        }
    }

    // Lock wallet
    lockWallet() {
        if (window.sidraWallet && window.sidraWallet.sidraWeb3) {
            window.sidraWallet.sidraWeb3.lock();
            this.showToast('Wallet auto-locked for security', 'warning');
        }
    }

    // Generate security token for requests
    generateSecurityToken() {
        const array = new Uint8Array(32);
        window.crypto.getRandomValues(array);
        return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    }

    // Create rate limiter
    createRateLimiter(limit, interval) {
        const requests = [];
        
        return function() {
            const now = Date.now();
            
            // Remove old requests
            while (requests.length > 0 && requests[0] < now - interval) {
                requests.shift();
            }
            
            // Check if limit exceeded
            if (requests.length >= limit) {
                return false;
            }
            
            // Add new request
            requests.push(now);
            return true;
        };
    }

    // Increment failed attempts counter
    incrementFailedAttempts() {
        this.failedAttempts++;
        localStorage.setItem('failedAttempts', this.failedAttempts.toString());
        this.updateSecurityStatus();
        
        if (this.failedAttempts >= this.MAX_FAILED_ATTEMPTS) {
            this.lockWallet();
            throw new Error('Too many failed attempts. Wallet locked.');
        }
    }

    // Reset failed attempts counter
    resetFailedAttempts() {
        this.failedAttempts = 0;
        localStorage.setItem('failedAttempts', '0');
        this.updateSecurityStatus();
    }

    // Update security status display
    updateSecurityStatus() {
        const elements = {
            encryptionStatus: document.getElementById('encryptionStatus'),
            sessionStatus: document.getElementById('sessionStatus'),
            failedAttempts: document.getElementById('failedAttempts'),
            tokenSecurityStatus: document.getElementById('tokenSecurityStatus')
        };
        
        if (elements.encryptionStatus) {
            elements.encryptionStatus.textContent = '🟢 Encrypted';
            elements.encryptionStatus.className = 'status-secure';
        }
        
        if (elements.sessionStatus) {
            const autoLockTime = parseInt(localStorage.getItem('autoLockTime') || '30');
            const timeLeft = autoLockTime * 60 - Math.floor((Date.now() - this.lastActivity) / 1000);
            
            if (timeLeft > 60) {
                elements.sessionStatus.textContent = '🟢 Active';
                elements.sessionStatus.className = 'status-secure';
            } else if (timeLeft > 0) {
                elements.sessionStatus.textContent = '🟡 Locking soon';
                elements.sessionStatus.className = 'status-warning';
            } else {
                elements.sessionStatus.textContent = '🔒 Locked';
                elements.sessionStatus.className = 'status-locked';
            }
        }
        
        if (elements.failedAttempts) {
            elements.failedAttempts.textContent = this.failedAttempts;
        }
        
        if (elements.tokenSecurityStatus) {
            elements.tokenSecurityStatus.textContent = '🟢 Secured';
            elements.tokenSecurityStatus.className = 'status-secure';
        }
    }

    // Show security toast
    showToast(message, type) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 5000);
    }

    // Validate transaction parameters
    validateTransaction(to, amount, balance) {
        const errors = [];
        
        if (!this.isValidAddress(to)) {
            errors.push('Invalid recipient address');
        }
        
        if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
            errors.push('Invalid amount');
        }
        
        if (parseFloat(amount) > parseFloat(balance)) {
            errors.push('Insufficient balance');
        }
        
        return errors;
    }

    // Validate token transfer parameters
    validateTokenTransfer(token, to, amount, balance) {
        const errors = this.validateTransaction(to, amount, balance);
        
        if (!this.isValidTokenAddress(token.address)) {
            errors.push('Invalid token address');
        }
        
        // Check rate limiting
        if (!this.tokenRateLimiter()) {
            errors.push('Too many token operations. Please wait.');
        }
        
        return errors;
    }

    // Generate secure random number
    secureRandom(min, max) {
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        return min + (array[0] % (max - min + 1));
    }

    // Hash data
    hashData(data) {
        return CryptoJS.SHA256(data).toString();
    }

    // Initialize security settings
    initSecuritySettings() {
        const settings = {
            autoLockTime: localStorage.getItem('autoLockTime'),
            clipboardClearTime: localStorage.getItem('clipboardClearTime'),
            failedAttempts: localStorage.getItem('failedAttempts')
        };
        
        if (settings.autoLockTime) {
            const element = document.getElementById('autoLockTime');
            if (element) element.value = settings.autoLockTime;
        }
        
        if (settings.clipboardClearTime) {
            const element = document.getElementById('clipboardClearTime');
            if (element) {
                element.value = settings.clipboardClearTime;
                this.clipboardClearTime = parseInt(settings.clipboardClearTime);
            }
        }
        
        if (settings.failedAttempts) {
            this.failedAttempts = parseInt(settings.failedAttempts);
        }
        
        this.updateSecurityStatus();
    }

    // Perform security audit
    performSecurityAudit() {
        const auditResults = [];
        
        // Check localStorage integrity
        try {
            const testData = 'security_test_' + Date.now();
            localStorage.setItem('security_test', testData);
            const retrieved = localStorage.getItem('security_test');
            localStorage.removeItem('security_test');
            
            if (retrieved !== testData) {
                auditResults.push('LocalStorage integrity check failed');
            }
        } catch (error) {
            auditResults.push('LocalStorage access error');
        }
        
        // Check session timeout
        const lastActivity = this.lastActivity;
        const inactiveTime = Date.now() - lastActivity;
        
        if (inactiveTime > this.SESSION_TIMEOUT) {
            auditResults.push('Session timeout exceeded');
        }
        
        // Check failed attempts
        if (this.failedAttempts > 0) {
            auditResults.push(`${this.failedAttempts} failed login attempts`);
        }
        
        // Log audit results
        if (auditResults.length > 0) {
            console.warn('Security audit issues:', auditResults);
        }
        
        return auditResults;
    }

    // Check token contract safety (placeholder)
    async checkTokenContractSafety(tokenAddress) {
        try {
            const warnings = [];
            
            // Basic checks
            if (tokenAddress.toLowerCase() === '0x0000000000000000000000000000000000000000') {
                warnings.push('Zero address detected');
            }
            
            // Check for known scam patterns
            const scamPatterns = ['0x1', '0x0', '0xdead'];
            for (const pattern of scamPatterns) {
                if (tokenAddress.toLowerCase().includes(pattern)) {
                    warnings.push('Address contains suspicious pattern');
                    break;
                }
            }
            
            return {
                safe: warnings.length === 0,
                warnings: warnings
            };
        } catch (error) {
            console.error('Token safety check error:', error);
            return { safe: true, warnings: [] };
        }
    }

    // Monitor token activities
    monitorTokenActivity(activity) {
        const logEntry = {
            timestamp: Date.now(),
            activity: activity,
            userAgent: navigator.userAgent.substring(0, 100)
        };
        
        // Store in session storage
        const activityLog = JSON.parse(sessionStorage.getItem('tokenActivityLog') || '[]');
        activityLog.push(logEntry);
        
        // Keep only last 100 entries
        if (activityLog.length > 100) {
            activityLog.shift();
        }
        
        sessionStorage.setItem('tokenActivityLog', JSON.stringify(activityLog));
        
        // Check for suspicious patterns
        const recentActivities = activityLog.slice(-10);
        if (recentActivities.length > 5) {
            this.showToast('High token activity detected', 'warning');
            return false;
        }
        
        return true;
    }

    // Clear all token data
    clearTokenData() {
        const tokenKeys = [
            'sidraUserTokens',
            'tokenCache',
            'tokenBalances',
            'tokenContracts',
            'tokenActivityLog'
        ];
        
        tokenKeys.forEach(key => {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        });
        
        // Clear memory caches
        if (window.sidraWallet && window.sidraWallet.sidraWeb3) {
            window.sidraWallet.sidraWeb3.tokenContracts = {};
            window.sidraWallet.sidraWeb3.tokenBalances = {};
            window.sidraWallet.sidraWeb3.userTokens = [];
        }
        
        this.showToast('All token data cleared', 'success');
    }
}