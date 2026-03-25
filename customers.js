/* ============================================
   HisaabAI Customer Management Page
   ============================================ */

const Customers = (() => {
    let searchQuery = '';

    function render() {
        const container = document.getElementById('page-customers');
        const allCustomers = Store.getCustomers();

        const filtered = searchQuery
            ? allCustomers.filter(c =>
                c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.phone.includes(searchQuery)
            )
            : allCustomers;

        container.innerHTML = `
            <!-- Header -->
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                <div>
                    <div class="section-title">${I18n.t('nav.customers')}</div>
                    <div class="section-subtitle">${allCustomers.length} ${I18n.t('customers.totalPlayers')}</div>
                </div>
                <button class="btn btn-primary" onclick="Customers.showAddForm()" style="font-size: 0.82rem;">
                    + New
                </button>
            </div>

            <!-- Search -->
            <div class="search-bar">
                <span class="search-bar-icon">🔍</span>
                <input type="text" id="customer-search" 
                    placeholder="${I18n.t('khata.search')}"
                    value="${searchQuery}"
                    oninput="Customers.onSearch(this.value)">
            </div>

            <!-- Customer List -->
            ${filtered.length > 0 ? `
                <div class="customer-list stagger-in">
                    ${filtered.map(c => renderCustomerItem(c)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <div class="empty-state-title">${searchQuery ? I18n.t('khata.noCustomerFound') : I18n.t('customers.noCustomersYet')}</div>
                    <div class="empty-state-text">${searchQuery ? '' : I18n.t('customers.tapNew')}</div>
                    ${!searchQuery ? '<button class="btn btn-primary" onclick="Customers.showAddForm()">+ ' + I18n.t('customers.addCustomer') + '</button>' : ''}
                </div>
            `}
        `;
    }

    function renderCustomerItem(customer) {
        const initials = customer.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
        const balanceClass = customer.balance > 0 ? '' : 'clear';

        return `
            <div class="customer-item" onclick="Customers.showDetail('${customer.id}')">
                <div class="customer-avatar">${initials}</div>
                <div class="customer-info">
                    <div class="customer-name">${customer.name}</div>
                    <div class="customer-phone">${customer.phone || I18n.t('khata.noPhone')}</div>
                </div>
                <div class="customer-balance ${balanceClass}">
                    ${customer.balance > 0 ? Store.formatRupee(customer.balance) : '✅ ' + I18n.t('khata.clear')}
                </div>
            </div>
        `;
    }

    function onSearch(query) {
        searchQuery = query;
        render();
    }

    function showAddForm() {
        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title">👤 ${I18n.t('customers.addNew')}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div class="form-group">
                <label class="form-label">${I18n.t('settings.name')} *</label>
                <input type="text" id="new-customer-name" class="form-input" 
                    placeholder="${I18n.t('customers.fullName')}" autofocus>
            </div>

            <div class="form-group">
                <label class="form-label">${I18n.t('customers.phoneNum')}</label>
                <input type="tel" id="new-customer-phone" class="form-input" 
                    placeholder="e.g. 9876543210" inputmode="numeric" maxlength="10">
            </div>

            <button class="btn btn-primary btn-block btn-lg" onclick="Customers.saveNew()">
                ✅ ${I18n.t('customers.saveCustomer')}
            </button>
        `;

        App.showModal(modalHtml);
    }

    function saveNew() {
        const name = document.getElementById('new-customer-name').value.trim();
        const phone = document.getElementById('new-customer-phone').value.trim();

        if (!name) {
            App.showToast('Enter customer name!', 'error');
            return;
        }

        Store.addCustomer({ name, phone });
        App.closeModal();
        App.showToast(`${name} added successfully! ✅`, 'success');
        render();
    }

    function showDetail(customerId) {
        const customer = Store.getCustomerById(customerId);
        if (!customer) return;

        const txns = Store.getCustomerTransactions(customerId);
        const initials = customer.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

        const credits = txns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);
        const payments = txns.filter(t => t.type === 'payment').reduce((s, t) => s + t.amount, 0);

        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title">${I18n.t('khata.customerDetail')}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div style="text-align: center; margin-bottom: 20px;">
                <div class="customer-avatar" style="width: 64px; height: 64px; font-size: 1.4rem; margin: 0 auto 12px;">
                    ${initials}
                </div>
                <div style="font-size: 1.2rem; font-weight: 700; font-family: 'Poppins', sans-serif;">
                    ${customer.name}
                </div>
                <div class="text-muted" style="font-size: 0.82rem;">${customer.phone || I18n.t('khata.noPhone')}</div>
            </div>

            <!-- Balance Summary -->
            <div class="glass-card glass-card-sm mb-lg">
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('customers.totalCreditGiven')}</span>
                    <span class="stat-value" style="color: var(--color-credit)">${Store.formatRupee(credits)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('customers.totalPayments')}</span>
                    <span class="stat-value" style="color: var(--color-payment)">${Store.formatRupee(payments)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label" style="font-weight: 700;">${I18n.t('khata.totalPending')}</span>
                    <span class="stat-value" style="color: ${customer.balance > 0 ? 'var(--color-credit)' : 'var(--color-income)'}; font-size: 1.1rem;">
                        ${customer.balance > 0 ? Store.formatRupee(customer.balance) : '✅ ' + I18n.t('khata.clear')}
                    </span>
                </div>
            </div>

            <!-- Actions -->
            <div style="display: flex; gap: 8px; margin-bottom: 20px;">
                ${customer.balance > 0 ? `
                    <button class="btn btn-success" style="flex: 1;" onclick="App.closeModal(); setTimeout(() => Khata.recordPayment('${customer.id}'), 350);">
                        💳 ${I18n.t('khata.paymentReceived')}
                    </button>
                ` : ''}
                <button class="btn btn-primary" style="flex: 1;" onclick="App.navigateAndSetCustomer('${customer.id}', '${customer.name}')">
                    📝 ${I18n.t('khata.addNewCredit')}
                </button>
            </div>

            <button class="btn btn-outline btn-block mb-lg" style="color: var(--color-expense); border-color: rgba(255,107,107,0.3);" 
                onclick="Customers.confirmDelete('${customer.id}', '${customer.name}')">
                🗑️ ${I18n.t('customers.deleteCustomer')}
            </button>

            <!-- Transaction History -->
            <div class="section-header">
                <div class="section-title">${I18n.t('khata.accountHistory')}</div>
            </div>

            ${txns.length > 0 ? `
                <div class="transaction-list">
                    ${txns.map(t => Dashboard.renderTransactionItem(t)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">📄</div>
                    <div class="empty-state-title">${I18n.t('history.noTxn')}</div>
                </div>
            `}
        `;

        App.showModal(modalHtml);
    }

    function confirmDelete(customerId, customerName) {
        if (confirm(`Are you sure you want to delete "${customerName}"? This cannot be undone!`)) {
            Store.deleteCustomer(customerId);
            App.closeModal();
            App.showToast(`${customerName} deleted`, 'info');
            render();
        }
    }

    return { render, onSearch, showAddForm, saveNew, showDetail, confirmDelete };
})();
