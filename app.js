/* ============================================
   HisaabAI Main App - Router & Shell
   ============================================ */

const App = (() => {
    const pages = ['dashboard', 'khata', 'add', 'ai', 'history', 'customers', 'reports', 'settings'];
    let currentPage = 'dashboard';

    const pageTitles = {
        dashboard: 'HisaabAI',
        khata: I18n.t('nav.khata') || 'Credit Ledger',
        add: I18n.t('dash.addEntry') || 'Add Entry',
        ai: I18n.t('ai.title') || 'My Advisor',
        history: I18n.t('nav.history') || 'Transaction History',
        customers: I18n.t('nav.customers') || 'Customers',
        reports: I18n.t('nav.reports') || 'Reports',
        settings: I18n.t('nav.settings') || 'Profile & Settings'
    };

    function goToAI() {
        navigate('ai');
    }

    function showStoreSettingsModal() {
        const currentLang = localStorage.getItem('hisaab_lang') || 'en';
        const settings = Store.getSettings() || {};
        const modal = document.getElementById('modal-content');
        modal.innerHTML = `
            <div class="modal-header">
                <h3>${Icons.get('settings', 20)} Edit Store Setup</h3>
                <button class="modal-close" onclick="App.closeModal()">${Icons.get('close', 20)}</button>
            </div>
            <div class="modal-body" style="padding-bottom: 24px;">
                <!-- Language -->
                <div style="font-weight: 600; margin-bottom: 8px;">${I18n.t('onboard.chooseLang')}</div>
                <div style="display: flex; gap: 8px; margin-bottom: 20px;">
                    <button class="btn ${currentLang === 'en' ? 'btn-primary' : 'btn-outline'}" style="flex: 1;" onclick="App.changeLanguageAndReload('en')">English</button>
                    <button class="btn ${currentLang === 'hi' ? 'btn-primary' : 'btn-outline'}" style="flex: 1;" onclick="App.changeLanguageAndReload('hi')">हिन्दी</button>
                    <button class="btn ${currentLang === 'kn' ? 'btn-primary' : 'btn-outline'}" style="flex: 1;" onclick="App.changeLanguageAndReload('kn')">ಕನ್ನಡ</button>
                </div>
                
                <!-- Registration & Credit -->
                <div style="font-weight: 600; margin-bottom: 8px;">${I18n.t('onboard.bizOps')}</div>
                
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--bg-secondary); border-radius: 12px; margin-bottom: 12px;">
                    <div>
                        <div style="font-size: 0.9rem; font-weight: 600;">${I18n.t('onboard.gstReg')}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${I18n.t('onboard.gstDesc')}</div>
                    </div>
                    <label class="toggle-switch">
                        <input type="checkbox" id="modal-gst" ${settings.gstRegistered ? 'checked' : ''} onchange="App.saveStoreSettingsPartial({ gstRegistered: this.checked })">
                        <span class="toggle-slider"></span>
                    </label>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--bg-secondary); border-radius: 12px; margin-bottom: 20px;">
                    <div>
                        <div style="font-size: 0.9rem; font-weight: 600;">${I18n.t('onboard.offerCredit')}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${I18n.t('onboard.creditDesc')}</div>
                    </div>
                    <label class="toggle-switch">
                        <input type="checkbox" id="modal-credit" ${settings.creditFacility !== false ? 'checked' : ''} onchange="App.saveStoreSettingsPartial({ creditFacility: this.checked })">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
                
                <button class="btn btn-outline btn-block" onclick="App.closeModal()">Done</button>
            </div>
        `;
        showModal();
    }

    function changeLanguageAndReload(lang) {
        localStorage.setItem('hisaab_lang', lang);
        window.location.reload();
    }

    function saveStoreSettingsPartial(partialData) {
        const current = Store.getSettings() || {};
        Store.saveSettings({ ...current, ...partialData });
        App.showToast('Settings saved', 'success');
        // Refresh settings UI in background
        if (currentPage === 'settings') {
            Dashboard.forceRefresh();
            renderSettings();
        } else {
            Dashboard.forceRefresh();
        }
    }

    // ---------- Init ----------
    function init() {
        const settings = Store.getSettings();
        I18n.init();
        
        // Translate static navigation elements
        const tNav = (id, key) => { const el = document.querySelector(`#${id} .nav-label`); if (el) el.textContent = I18n.t(key); };
        tNav('nav-dashboard', 'nav.home');
        tNav('nav-history', 'nav.history');
        tNav('nav-ai', 'nav.aiCa');
        tNav('nav-settings', 'nav.more');
        
        // Hide splash screen initially
        setTimeout(() => {
            const splash = document.getElementById('splash-screen');
            splash.classList.add('fade-out');
            setTimeout(() => {
                splash.style.display = 'none';

                if (!settings.onboardingComplete) {
                    // Show onboarding
                    document.getElementById('onboarding-screen').classList.remove('hidden');
                    Onboarding.render();
                } else {
                    // Show app immediately
                    completeOnboardingStart();
                }
            }, 600);
        }, 1500);
    }

    function completeOnboardingStart() {
        document.getElementById('app').classList.remove('hidden');
        // App ready — no demo data seeded; all data comes from user input only

        // Register Service Worker for push notifications
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW ref failed:', err));
        }

        // Request notification permission and check alerts
        setTimeout(() => {
            SmartAlerts.requestPermission();
        }, 3000);

        // Set up navigation
        setupNavigation();

        // Render settings page (static content)
        renderSettings();

        // Hide credit-only nav items if credit is disabled
        const settings = Store.getSettings();
        const navKhata = document.getElementById('nav-khata');
        if (navKhata) {
            navKhata.style.display = settings.creditFacility !== false ? 'flex' : 'none';
        }

        // Handle initial route
        const hash = window.location.hash.replace('#', '') || 'dashboard';
        navigate(hash);
    }

    // ---------- Navigation ----------
    function setupNavigation() {
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.replace('#', '') || 'dashboard';
            navigate(hash);
        });
    }

    function navigate(page) {
        if (!pages.includes(page)) page = 'dashboard';
        currentPage = page;

        // Update pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const pageEl = document.getElementById('page-' + page);
        if (pageEl) pageEl.classList.add('active');

        // Update nav
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const navEl = document.querySelector(`[data-nav="${page}"]`);
        if (navEl) navEl.classList.add('active');

        // Update header
        document.getElementById('page-title').textContent = pageTitles[page] || 'HisaabAI';

        // Render page content
        renderPage(page);

        // Scroll to top
        document.querySelector('.page-container').scrollTop = 0;
    }

    function renderPage(page) {
        try {
            switch (page) {
                case 'dashboard': 
                    Dashboard.render(); 
                    SmartAlerts.checkAndNotify(); // Check for danger alerts when dashboard loads
                    break;
                case 'khata': Khata.render(); break;
                case 'add': Transactions.render(); break;
                case 'ai': AIInsights.render(); break;
                case 'history': History.render(); break;
                case 'customers': Customers.render(); break;
                case 'reports': Reports.render(); break;
                case 'settings': renderSettings(); break;
            }
        } catch (error) {
            console.error('RENDER ERROR on page', page, ':', error);
            App.showToast(`Error rendering ${page}: ` + error.message, 'error');
        }
    }

    // ---------- Helper Navigation ----------
    function navigateAndSetType(type) {
        Transactions.setType(type);
        window.location.hash = '#add';
    }

    function navigateAndSetCustomer(customerId, customerName) {
        closeModal();
        Transactions.setCustomer(customerId, customerName);
        setTimeout(() => {
            window.location.hash = '#add';
        }, 350);
    }

    // ---------- Modal ----------
    function showModal(html) {
        const overlay = document.getElementById('modal-overlay');
        const content = document.getElementById('modal-content');
        content.innerHTML = html;
        overlay.classList.remove('hidden');

        // Close on overlay click
        overlay.onclick = (e) => {
            if (e.target === overlay) closeModal();
        };
    }

    function closeModal() {
        document.getElementById('modal-overlay').classList.add('hidden');
    }

    // ---------- Toast ----------
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const icons = { success: Icons.get('checkCircle', 18), error: Icons.get('xCircle', 18), info: Icons.get('infoCircle', 18) };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type]}</span>
            <span class="toast-message">${message}</span>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-out');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    // ---------- Transaction Detail ----------
    function showTransactionDetail(txnId) {
        const txns = Store.getTransactions();
        const txn = txns.find(t => t.id === txnId);
        if (!txn) return;

        const iconMap = { sale: 'sale', purchase: 'purchase', expense: 'expense', credit: 'credit', payment: 'payment' };
        const labels = { sale: 'Sales', purchase: 'Purchase', expense: 'Expense', credit: 'Credit', payment: 'Payment Received' };
        const amountColors = {
            sale: 'var(--color-income)',
            expense: 'var(--color-expense)',
            credit: 'var(--color-credit)',
            payment: 'var(--color-payment)'
        };

        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title" style="display:flex;align-items:center;gap:6px;">${Icons.get(iconMap[txn.type], 20)} ${I18n.t('common.txnDetail') || 'Transaction Detail'}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div style="text-align: center; margin-bottom: 24px;">
                <div class="badge ${txn.type === 'sale' ? 'badge-success' : txn.type === 'expense' ? 'badge-danger' : txn.type === 'credit' ? 'badge-warning' : 'badge-info'}" style="margin-bottom: 12px;">
                    ${labels[txn.type]}
                </div>
                <div style="font-size: 2.2rem; font-weight: 800; font-family: 'Poppins', sans-serif; color: ${amountColors[txn.type]};">
                    ${Store.formatRupee(txn.amount)}
                </div>
            </div>

            <div class="glass-card glass-card-sm mb-lg">
                <div class="stat-row">
                    <span class="stat-label">Description</span>
                    <span class="stat-value" style="font-size: 0.85rem;">${txn.description || '-'}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Category</span>
                    <span class="stat-value" style="font-size: 0.85rem;">${txn.category}</span>
                </div>
                ${txn.customerName ? `
                    <div class="stat-row">
                        <span class="stat-label">Customer</span>
                        <span class="stat-value" style="font-size: 0.85rem;">${txn.customerName}</span>
                    </div>
                ` : ''}
                <div class="stat-row">
                    <span class="stat-label">Date</span>
                    <span class="stat-value" style="font-size: 0.85rem;">${Store.formatDate(txn.date)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Time</span>
                    <span class="stat-value" style="font-size: 0.85rem;">${Store.formatTime(txn.createdAt)}</span>
                </div>
            </div>

            <button class="btn btn-outline btn-block" style="color: var(--color-expense); border-color: rgba(255,107,107,0.3);"
                onclick="App.deleteTransaction('${txn.id}')">
                ${Icons.get('delete', 18)} ${I18n.t('common.deleteTxn') || 'Delete Transaction'}
            </button>
        `;

        showModal(modalHtml);
    }

    function deleteTransaction(txnId) {
        if (confirm(I18n.t('common.confirmDelete') || 'Are you sure you want to delete this transaction? This cannot be undone.')) {
            Store.deleteTransaction(txnId);
            closeModal();
            showToast(I18n.t('common.txnDeleted') || 'Transaction deleted', 'info');
            renderPage(currentPage);
        }
    }

    // ---------- Settings Page ----------
    function renderSettings() {
        const container = document.getElementById('page-settings');
        const settings = Store.getSettings();
        const txnCount = Store.getTransactions().length;
        const custCount = Store.getCustomers().length;

        container.innerHTML = `
            <!-- App Info / Profile -->
            <div style="text-align: center; margin-bottom: 32px;" class="animate-fade-in">
                <div style="font-size: 3rem; margin-bottom: 8px;">${Icons.get('book', 40)}</div>
                <div style="font-family: 'Poppins', sans-serif; font-size: 1.5rem; font-weight: 800; background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                    ${settings.storeName || 'HisaabAI'}
                </div>
                <div class="text-muted" style="font-size: 0.78rem;">${settings.ownerName || 'Friendly Smart Bookkeeping'}</div>
                <div class="text-muted" style="font-size: 0.72rem; margin-top: 4px;">Version ${CONFIG.VERSION}</div>
            </div>

            <!-- AI Settings (Gemini) -->
            <div class="settings-group">
                <div class="settings-group-title" style="display:flex;align-items:center;gap:6px;">${Icons.get('ai', 18)} ${I18n.t('settings.aiSettings')}</div>
                <div class="settings-item" style="flex-direction: column; align-items: stretch; cursor: default;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                        <div class="settings-item-icon">${Icons.get('key', 20)}</div>
                        <div>
                            <div class="settings-item-title">${I18n.t('settings.geminiKey')}</div>
                            <div class="settings-item-desc">${I18n.t('settings.geminiDesc')} <a href="https://aistudio.google.com/apikey" target="_blank" style="color: var(--accent-primary);">aistudio.google.com</a></div>
                        </div>
                    </div>
                    <input type="password" id="gemini-api-key-input" class="form-input" 
                        placeholder="Paste your Gemini API key here"
                        value="${localStorage.getItem('hisaabai_gemini_key') || ''}"
                        style="font-size: 0.8rem; margin-bottom: 8px;">
                    <div style="display: flex; gap: 8px;">
                        <button class="btn btn-primary" style="flex: 1; font-size: 0.8rem; display:flex;align-items:center;justify-content:center;gap:4px;" onclick="App.saveGeminiKey()">
                            ${Icons.get('save', 14)} ${I18n.t('settings.saveKey')}
                        </button>
                        <button class="btn btn-outline" style="flex: 1; font-size: 0.8rem; display:flex;align-items:center;justify-content:center;gap:4px;" onclick="App.clearGeminiKey()">
                            ${Icons.get('delete', 14)} ${I18n.t('settings.clearKey')}
                        </button>
                    </div>
                    <div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 6px; line-height: 1.5;">
                        ${Icons.get('checkCircle', 12)} Free: 15 requests/minute, 1M tokens/day<br>
                        ${Icons.get('lock', 12)} Your key is stored only on this device
                    </div>
                </div>
            </div>

            <!-- Store Settings -->
            <div class="settings-group">
                <div class="settings-group-title">${I18n.t('settings.storeSettings')}</div>
                <div class="settings-item" onclick="App.editStoreName()">
                    <div class="settings-item-icon">${Icons.get('store', 20)}</div>
                    <div class="settings-item-text">
                        <div class="settings-item-title">${settings.storeName}</div>
                        <div class="settings-item-desc">${I18n.t('settings.changeStoreName')}</div>
                    </div>
                    <div class="settings-item-arrow">›</div>
                </div>
                <div class="settings-item" onclick="App.editStoreType()">
                    <div class="settings-item-icon">${Icons.get('bag', 20)}</div>
                    <div class="settings-item-text">
                        <div class="settings-item-title" style="text-transform: capitalize;">${settings.storeType || 'kirana'}</div>
                        <div class="settings-item-desc">${I18n.t('settings.changeType')}</div>
                    </div>
                    <div class="settings-item-arrow">›</div>
                </div>
            </div>

            <!-- Preferences & Profile Details -->
            <div class="settings-group">
                <div class="settings-group-title">Store Preferences</div>
                <div class="settings-item" onclick="App.showStoreSettingsModal()">
                    <div class="settings-item-icon">${Icons.get('store', 20)}</div>
                    <div class="settings-item-text">
                        <div class="settings-item-title">Edit Store Setup</div>
                        <div class="settings-item-desc">Change Language, GST, Credit & Name</div>
                    </div>
                    <div class="settings-item-arrow">›</div>
                </div>
            </div>

            <!-- Data Management -->
            <div class="settings-group">
                <div class="settings-group-title">${I18n.t('settings.businessData')}</div>
                <div class="settings-item" onclick="App.exportData()">
                    <div class="settings-item-icon">${Icons.get('export', 20)}</div>
                    <div class="settings-item-text">
                        <div class="settings-item-title">${I18n.t('settings.exportData')}</div>
                        <div class="settings-item-desc">${I18n.t('settings.exportDesc')}</div>
                    </div>
                    <div class="settings-item-arrow">›</div>
                </div>
                <div class="settings-item" onclick="App.clearAllData()">
                    <div class="settings-item-icon">${Icons.get('delete', 20)}</div>
                    <div class="settings-item-text">
                        <div class="settings-item-title" style="color: var(--color-expense);">${I18n.t('settings.clearData')}</div>
                        <div class="settings-item-desc">${I18n.t('settings.clearDesc')}</div>
                    </div>
                    <div class="settings-item-arrow">›</div>
                </div>
            </div>

            <!-- About -->
            <div class="settings-group">
                <div class="settings-group-title">${I18n.t('settings.about')}</div>
                <div class="settings-item" onclick="App.showAbout()">
                    <div class="settings-item-icon">${Icons.get('info', 20)}</div>
                    <div class="settings-item-text">
                        <div class="settings-item-title">${I18n.t('settings.madeFor')}</div>
                        <div class="settings-item-desc">${I18n.t('settings.simpleFree')}</div>
                    </div>
                    <div class="settings-item-arrow">›</div>
                </div>
                <div class="settings-item" onclick="App.showInstallGuide()">
                    <div class="settings-item-icon">${Icons.get('phone', 20)}</div>
                    <div class="settings-item-text">
                        <div class="settings-item-title">${I18n.t('settings.installApp')}</div>
                        <div class="settings-item-desc">${I18n.t('settings.installDesc')}</div>
                    </div>
                    <div class="settings-item-arrow">›</div>
                </div>
            </div>
        `;
    }

    function editStoreName() {
        const settings = Store.getSettings();
        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title" style="display:flex;align-items:center;gap:6px;">${Icons.get('store', 20)} ${I18n.t('common.storeName') || 'Store Name'}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div class="form-group">
                <label class="form-label">${I18n.t('common.storeName') || 'Store Name'}</label>
                <input type="text" id="edit-store-name" class="form-input" 
                    value="${settings.storeName}" autofocus>
            </div>

            <button class="btn btn-primary btn-block btn-lg" onclick="App.saveStoreName()">
                ${I18n.t('common.save') || 'Save'}
            </button>
        `;
        showModal(modalHtml);
    }

    function saveStoreName() {
        const name = document.getElementById('edit-store-name').value.trim();
        if (name) {
            Store.updateSettings({ storeName: name });
            closeModal();
            showToast(I18n.t('toast.storeUpdated') || 'Store name updated!', 'success');
            renderSettings();
            Dashboard.render();
        }
    }

    function editStoreType() {
        const settings = Store.getSettings();
        const types = [
            { id: 'kirana', icon: 'store', name: 'Kirana / General' },
            { id: 'medical', icon: 'medical', name: 'Medical / Pharmacy' },
            { id: 'electronics', icon: 'electronics', name: 'Electronics / Mobile' },
            { id: 'restaurant', icon: 'restaurant', name: 'Restaurant / Cafe' },
            { id: 'bakery', icon: 'bakery', name: 'Bakery / Sweets' },
            { id: 'clothing', icon: 'clothing', name: 'Clothing / Textiles' },
            { id: 'hardware', icon: 'hardware', name: 'Hardware / Tools' },
            { id: 'other', icon: 'bag', name: 'Other' }
        ];

        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title" style="display:flex;align-items:center;gap:6px;">${Icons.get('bag', 20)} ${I18n.t('common.storeType') || 'Store Type'}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>
            
            <div class="form-group mb-lg">
                <label class="form-label mb-sm">${I18n.t('onboard.shopType') || 'What type of business do you run?'}</label>
                <div class="store-type-grid">
                    ${types.map(t => `
                        <div class="store-type-option ${settings.storeType === t.id ? 'active' : ''}" 
                             onclick="App.saveStoreType('${t.id}')">
                            <div class="store-type-icon">${Icons.get(t.icon, 28)}</div>
                            <div class="store-type-name">${t.name}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        showModal(modalHtml);
    }

    function saveStoreType(type) {
        Store.updateSettings({ storeType: type });
        closeModal();
        showToast('Store type updated! AI will tailor advice accordingly.', 'success');
        renderSettings();
    }

    // ---------- Gemini API Key ----------
    function saveGeminiKey() {
        const input = document.getElementById('gemini-api-key-input');
        if (!input) return;
        const key = input.value.trim();
        if (!key) {
            showToast(I18n.t('toast.pasteKey') || 'Please paste your Gemini API key first', 'error');
            return;
        }
        localStorage.setItem('hisaabai_gemini_key', key);
        showToast(I18n.t('toast.keySaved') || 'Gemini AI key saved!', 'success');
        renderSettings();
    }

    function clearGeminiKey() {
        localStorage.removeItem('hisaabai_gemini_key');
        const input = document.getElementById('gemini-api-key-input');
        if (input) input.value = '';
        showToast(I18n.t('toast.keyRemoved') || 'Gemini AI key removed', 'info');
        renderSettings();
    }

    function exportData() {
        const data = {
            transactions: Store.getTransactions(),
            customers: Store.getCustomers(),
            settings: Store.getSettings(),
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hisaabai-backup-${Store.getToday()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast(I18n.t('toast.dataExported') || 'Data exported successfully!', 'success');
    }

    function clearAllData() {
        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title" style="display:flex;align-items:center;gap:6px;">${Icons.get('delete', 20)} ${I18n.t('settings.clearData')}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div style="text-align: center; padding: 16px 0;">
                <div style="font-size: 3rem; margin-bottom: 12px;display:flex;justify-content:center;color:var(--color-expense);">${Icons.get('warning', 48)}</div>
                <div style="font-size: 1.1rem; font-weight: 700; color: var(--color-expense); margin-bottom: 8px;">
                    ${I18n.t('common.deleteAll')}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">
                    This will permanently delete:<br>
                    • All transactions (sales, purchases, expenses)<br>
                    • All customer records<br>
                    • All credit/payment history<br><br>
                    <strong style="color: var(--color-expense);">This action cannot be undone!</strong>
                </div>
            </div>

            <div style="display: flex; gap: 8px; margin-top: 12px;">
                <button class="btn btn-outline" style="flex: 1;" onclick="App.closeModal()">
                    ${I18n.t('common.cancel')}
                </button>
                <button class="btn" style="flex: 1; background: var(--color-expense); color: white; font-weight: 700;" 
                    onclick="App.confirmDeleteAllData()">
                    ${I18n.t('common.yesDelete')}
                </button>
            </div>
        `;
        showModal(modalHtml);
    }

    function confirmDeleteAllData() {
        localStorage.removeItem('hisaabai_transactions');
        localStorage.removeItem('hisaabai_customers');
        closeModal();
        showToast(I18n.t('toast.dataCleared') || 'All data has been cleared', 'info');
        navigate('dashboard');
    }

    // ---------- About & Install ----------
    function showAbout() {
        const txnCount = Store.getTransactions().length;
        const custCount = Store.getCustomers().length;
        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title" style="display:flex;align-items:center;gap:6px;">${Icons.get('info', 20)} ${I18n.t('settings.about')} HisaabAI</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div style="text-align: center; margin-bottom: 20px;">
                <div style="font-size: 3rem; margin-bottom: 8px;display:flex;justify-content:center;">${Icons.get('book', 40)}</div>
                <div style="font-family: 'Poppins', sans-serif; font-size: 1.3rem; font-weight: 800; background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                    HisaabAI
                </div>
                <div class="text-muted" style="font-size: 0.78rem;">AI-Powered Smart Bookkeeping</div>
                <div class="text-muted" style="font-size: 0.72rem; margin-top: 4px;">Version ${CONFIG.VERSION}</div>
            </div>

            <div class="glass-card glass-card-sm mb-md">
                <div class="stat-row">
                    <span class="stat-label">Total Transactions</span>
                    <span class="stat-value">${txnCount}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Total Customers</span>
                    <span class="stat-value">${custCount}</span>
                </div>
            </div>

            <div class="ai-insight-box" style="font-size: 0.82rem; line-height: 1.7;">
                <strong>Features:</strong><br>
                ✓ Indian GAAP-accurate P&L statement<br>
                ✓ Sales, Purchases & Expense tracking<br>
                ✓ GST guidance as per Indian law<br>
                ✓ AI-powered business insights (Gemini)<br>
                ✓ Credit management & customer tracking<br>
                ✓ Transaction history with smart filters<br>
                ✓ All data stays on your device — 100% private
            </div>

            <button class="btn btn-primary btn-block mt-lg" onclick="App.closeModal()">
                ${I18n.t('common.done')}
            </button>
        `;
        showModal(modalHtml);
    }

    function showInstallGuide() {
        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title" style="display:flex;align-items:center;gap:6px;">${Icons.get('phone', 20)} Install HisaabAI</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div class="ai-insight-box" style="font-size: 0.85rem; line-height: 1.8; margin-bottom: 16px;">
                <strong>On Android (Chrome):</strong><br>
                1. Tap the <strong>⋮ menu</strong> (3 dots) at top-right<br>
                2. Select <strong>"Add to Home Screen"</strong><br>
                3. Tap <strong>"Add"</strong> — done!<br>
                <div class="divider"></div>
                <strong>On iPhone (Safari):</strong><br>
                1. Tap the <strong>Share button</strong> (box with arrow) at bottom<br>
                2. Scroll down and tap <strong>"Add to Home Screen"</strong><br>
                3. Tap <strong>"Add"</strong> — done!<br>
                <div class="divider"></div>
                <strong>On Desktop (Chrome/Edge):</strong><br>
                1. Click the <strong>install icon</strong> in the address bar<br>
                2. Or press <strong>Ctrl + Shift + A</strong><br>
                3. Click <strong>"Install"</strong> — done!
            </div>

            <div style="font-size: 0.75rem; color: var(--text-muted); text-align: center; margin-bottom: 12px;">
                The app will open like a regular app — no browser needed!
            </div>

            <button class="btn btn-primary btn-block" onclick="App.closeModal()">
                Done
            </button>
        `;
        showModal(modalHtml);
    }

    // ---------- Inject SVG Icons Into Shell ----------
    function injectShellIcons() {
        const set = (id, icon, size) => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = Icons.get(icon, size);
        };
        set('splash-logo-placeholder', 'logo', 40);
        set('notif-icon-placeholder', 'notification', 20);
        set('nav-icon-home', 'home', 22);
        set('nav-icon-history', 'history', 22);
        set('nav-icon-add', 'add', 24);
        set('nav-icon-ai', 'ai', 22);
        set('nav-icon-settings', 'settings', 22);
    }

    // ---------- Start App ----------
    document.addEventListener('DOMContentLoaded', () => {
        injectShellIcons();
        init();
    });

    return {
        navigate,
        navigateAndSetType,
        navigateAndSetCustomer,
        showModal,
        closeModal,
        showToast,
        showTransactionDetail,
        deleteTransaction,
        editStoreName,
        saveStoreName,
        editStoreType,
        saveStoreType,
        saveGeminiKey,
        clearGeminiKey,
        exportData,
        clearAllData,
        confirmDeleteAllData,
        showAbout,
        showInstallGuide,
        init,
        completeOnboardingStart
    };
})();
