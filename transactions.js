/* ============================================
   HisaabAI Add Transaction Page (Redesigned)
   Optimized for speed — record in seconds
   ============================================ */

const Transactions = (() => {
    let currentType = 'sale';
    let presetCustomerId = null;
    let presetCustomerName = '';
    let showDetails = false; // toggle for optional detail fields

    function setType(type) {
        currentType = type;
    }

    function setCustomer(id, name) {
        presetCustomerId = id;
        presetCustomerName = name;
        currentType = 'credit';
    }

    function render() {
        const container = document.getElementById('page-add');
        const customers = Store.getCustomers();
        const settings = Store.getSettings();
        const today = new Date().toISOString().split('T')[0];
        const categories = Store.getCategories(settings.storeType);
        const creditEnabled = settings.creditFacility !== false;

        const typeConfig = {
            sale:     { icon: 'sale',     label: I18n.t('type.sale'),    color: 'var(--color-income)',  btnClass: 'btn-success', amountLabel: I18n.t('txn.salesAmount') },
            purchase: { icon: 'purchase', label: I18n.t('type.purchase'), color: 'var(--color-credit)',  btnClass: 'btn-primary', amountLabel: I18n.t('txn.purchaseAmount') },
            expense:  { icon: 'expense',  label: I18n.t('type.expense'),  color: 'var(--color-expense)', btnClass: 'btn-danger',  amountLabel: I18n.t('txn.expenseAmount') },
            credit:   { icon: 'credit',   label: I18n.t('type.credit'),   color: 'var(--color-credit)',  btnClass: 'btn-primary', amountLabel: I18n.t('txn.creditAmount') }
        };
        const info = typeConfig[currentType] || typeConfig.sale;
        const catList = categories[currentType] || categories.sale || [];

        container.innerHTML = `
            <!-- Type Toggle -->
            <div class="toggle-tabs" style="flex-wrap: wrap; gap: 6px;">
                <button class="toggle-tab ${currentType === 'sale' ? 'active' : ''}"
                    onclick="Transactions.switchType('sale')" style="display:inline-flex;align-items:center;gap:5px;">${Icons.get('sale', 16)} ${I18n.t('type.sale')}</button>
                <button class="toggle-tab ${currentType === 'purchase' ? 'active' : ''}"
                    onclick="Transactions.switchType('purchase')" style="display:inline-flex;align-items:center;gap:5px;">${Icons.get('purchase', 16)} ${I18n.t('type.purchase')}</button>
                <button class="toggle-tab ${currentType === 'expense' ? 'active' : ''}"
                    onclick="Transactions.switchType('expense')" style="display:inline-flex;align-items:center;gap:5px;">${Icons.get('expense', 16)} ${I18n.t('type.expense')}</button>
                ${creditEnabled ? `
                <button class="toggle-tab ${currentType === 'credit' ? 'active' : ''}"
                    onclick="Transactions.switchType('credit')" style="display:inline-flex;align-items:center;gap:5px;">${Icons.get('credit', 16)} ${I18n.t('type.credit')}</button>
                ` : ''}
            </div>

            <!-- Date (TOP — most important context) -->
            <div class="form-group">
                <label class="form-label">${I18n.t('txn.date')}</label>
                <input type="date" id="txn-date" class="form-input" value="${today}">
            </div>

            <!-- Amount (MAIN field — autofocus for speed) -->
            <div class="form-group">
                <label class="form-label">${info.amountLabel} (₹)</label>
                <div style="position: relative;">
                    <input type="number" id="txn-amount" class="form-input form-input-amount"
                        placeholder="0"
                        style="color: ${info.color};"
                        inputmode="numeric"
                        autofocus>
                </div>
            </div>

            <!-- Payment Mode (Cash / UPI / Credit) -->
            <div class="form-group">
                <label class="form-label" style="display:flex;align-items:center;gap:5px;">${Icons.get('payment', 16)} ${I18n.t('txn.paymentMode')}</label>
                <div class="payment-mode-chips" id="payment-mode-chips">
                    <button class="chip-btn active" data-mode="cash" onclick="Transactions.selectPaymentMode('cash')">
                        ${I18n.t('txn.cash')}
                    </button>
                    <button class="chip-btn" data-mode="upi" onclick="Transactions.selectPaymentMode('upi')">
                        ${I18n.t('txn.upi')}
                    </button>
                    ${currentType === 'purchase' ? `
                    <button class="chip-btn" data-mode="pending" onclick="Transactions.selectPaymentMode('pending')">
                        ${I18n.t('txn.notPaidYet')}
                    </button>
                    ` : ''}
                    ${currentType === 'credit' || (currentType === 'sale' && creditEnabled) ? `
                    <button class="chip-btn" data-mode="credit" onclick="Transactions.selectPaymentMode('credit')">
                        ${I18n.t('txn.onCredit')}
                    </button>
                    ` : ''}
                </div>
            </div>

            <!-- Category Dropdown (populated per store type) -->
            <div class="form-group">
                <label class="form-label">${I18n.t('txn.category')}</label>
                <select id="txn-category" class="form-input">
                    ${catList.map((cat, i) =>
                        `<option value="${cat}" ${i === 0 ? 'selected' : ''}>${cat}</option>`
                    ).join('')}
                </select>
            </div>

            <!-- Customer (for Credit type) -->
            ${currentType === 'credit' && creditEnabled ? `
                <div class="form-group">
                    <label class="form-label">${I18n.t('txn.customer')}</label>
                    <select id="txn-customer" class="form-input">
                        <option value="">-- ${I18n.t('txn.selectCustomer')} --</option>
                        ${customers.map(c => `
                            <option value="${c.id}" ${c.id === presetCustomerId ? 'selected' : ''}>
                                ${c.name} ${c.balance > 0 ? '(' + I18n.t('khata.pending') + ': ' + Store.formatRupee(c.balance) + ')' : ''}
                            </option>
                        `).join('')}
                    </select>
                    <button class="btn btn-outline mt-sm" style="font-size: 0.78rem;" onclick="Transactions.quickAddCustomer()">
                        ${I18n.t('txn.addNew')}
                    </button>
                </div>
            ` : ''}

            <!-- Optional Details Toggle -->
            <div style="text-align: center; margin: 4px 0 8px;">
                <button class="btn btn-outline" style="font-size: 0.78rem; padding: 6px 16px;" 
                    onclick="Transactions.toggleDetails()" id="btn-toggle-details">
                    ${showDetails ? '▲ ' + I18n.t('txn.lessDetails') : '▼ ' + I18n.t('txn.moreDetails')}
                </button>
            </div>

            <!-- Optional Detail Fields (collapsed by default) -->
            <div id="txn-details-section" style="display: ${showDetails ? 'block' : 'none'};">
                <!-- Description / Notes -->
                <div class="form-group">
                    <label class="form-label">${I18n.t('txn.description')}</label>
                    <input type="text" id="txn-description" class="form-input"
                        placeholder="${I18n.t('txn.descPlaceholder')}">
                </div>

                <!-- Quantity (optional) -->
                <div class="form-group">
                    <label class="form-label">${I18n.t('txn.quantity')} (${I18n.t('txn.moreDetails')})</label>
                    <div style="display: flex; gap: 8px;">
                        <input type="number" id="txn-quantity" class="form-input" placeholder="e.g. 5" 
                            inputmode="decimal" style="flex: 1;">
                        <select id="txn-unit" class="form-input" style="flex: 1;">
                            <option value="">${I18n.t('txn.unit')}</option>
                            <option value="pieces">Pieces</option>
                            <option value="packets">Packets</option>
                            <option value="kg">Kg</option>
                            <option value="grams">Grams</option>
                            <option value="litres">Litres</option>
                            <option value="ml">ml</option>
                            <option value="boxes">Boxes</option>
                            <option value="bags">Bags</option>
                            <option value="bottles">Bottles</option>
                            <option value="dozen">Dozen</option>
                            <option value="meters">Meters</option>
                        </select>
                    </div>
                </div>

                ${currentType === 'purchase' ? `
                <!-- Supplier Details (Purchase only) -->
                <div class="form-group">
                    <label class="form-label">${I18n.t('txn.supplier')}</label>
                    <input type="text" id="txn-supplier" class="form-input" placeholder="Supplier Name">
                </div>
                ` : ''}

                ${currentType === 'expense' ? `
                <!-- Recurring Expense checkbox -->
                <div class="form-group" style="display: flex; align-items: center; gap: 10px;">
                    <input type="checkbox" id="txn-recurring" style="width: 20px; height: 20px; accent-color: var(--accent-primary);">
                    <label for="txn-recurring" class="form-label" style="margin: 0;">${I18n.t('txn.recurring') || 'This is a monthly recurring expense'}</label>
                </div>
                ` : ''}
            </div>

            <!-- Submit Button -->
            <button class="btn ${info.btnClass} btn-block btn-lg"
                onclick="Transactions.save()" id="btn-save-txn"
                style="margin-top: 8px;">
                ${I18n.t('common.save')}
            </button>

            <!-- Quick tip -->
            <div style="text-align: center; font-size: 0.72rem; color: var(--text-muted); margin-top: 8px; padding-bottom: 80px;">
                ${Icons.get('lightbulb', 14)} ${I18n.t('txn.quickTip')}
            </div>
        `;

        presetCustomerId = null;
        presetCustomerName = '';
    }

    function switchType(type) {
        currentType = type;
        showDetails = false;
        render();
    }

    function selectPaymentMode(mode) {
        const chips = document.querySelectorAll('.chip-btn');
        chips.forEach(c => c.classList.remove('active'));
        const selected = document.querySelector(`.chip-btn[data-mode="${mode}"]`);
        if (selected) selected.classList.add('active');
    }

    function toggleDetails() {
        showDetails = !showDetails;
        const section = document.getElementById('txn-details-section');
        const btn = document.getElementById('btn-toggle-details');
        if (section) section.style.display = showDetails ? 'block' : 'none';
        if (btn) btn.textContent = showDetails ? '▲ ' + I18n.t('txn.lessDetails') : '▼ ' + I18n.t('txn.moreDetails');
    }

    function save() {
        const amount = Number(document.getElementById('txn-amount').value);
        const date = document.getElementById('txn-date').value;
        const category = document.getElementById('txn-category').value;

        // Get payment mode from active chip
        const activeChip = document.querySelector('.chip-btn.active');
        const paymentMode = activeChip ? activeChip.dataset.mode : 'cash';

        // Optional fields
        const descEl = document.getElementById('txn-description');
        const description = descEl ? descEl.value.trim() : '';
        const qtyEl = document.getElementById('txn-quantity');
        const unitEl = document.getElementById('txn-unit');
        const quantity = qtyEl ? Number(qtyEl.value) || null : null;
        const unit = unitEl ? unitEl.value : '';
        const supplierEl = document.getElementById('txn-supplier');
        const supplier = supplierEl ? supplierEl.value.trim() : '';
        const recurringEl = document.getElementById('txn-recurring');
        const recurring = recurringEl ? recurringEl.checked : false;

        if (!amount || amount <= 0) {
            App.showToast(I18n.t('toast.enterValidAmount'), 'error');
            return;
        }

        let customerId = null;
        let customerName = '';

        if (currentType === 'credit') {
            const customerSelect = document.getElementById('txn-customer');
            customerId = customerSelect ? customerSelect.value : null;
            if (!customerId) {
                App.showToast(I18n.t('khata.addCustomer') + '!', 'error');
                return;
            }
            const customer = Store.getCustomerById(customerId);
            customerName = customer ? customer.name : '';
        }

        Store.addTransaction({
            type: currentType,
            amount,
            description,
            category,
            customerId,
            customerName,
            date,
            paymentMode,
            quantity,
            unit,
            supplier,
            recurring
        });

        const typeLabels = { sale: I18n.t('type.sale'), purchase: I18n.t('type.purchase'), expense: I18n.t('type.expense'), credit: I18n.t('type.credit') };
        App.showToast(`${typeLabels[currentType]} - ${Store.formatRupee(amount)} ${I18n.t('common.saved') || 'saved'}!`, 'success');

        const btn = document.getElementById('btn-save-txn');
        if (btn) {
            btn.textContent = I18n.t('common.saved') || 'Saved!';
            btn.style.pointerEvents = 'none';
            setTimeout(() => {
                showDetails = false;
                render();
                Dashboard.render();
            }, 800);
        }
    }

    function quickAddCustomer() {
        const modalHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title">${I18n.t('khata.addCustomer')}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <div class="form-group">
                <label class="form-label">${I18n.t('khata.name')}</label>
                <input type="text" id="quick-customer-name" class="form-input" placeholder="${I18n.t('khata.name')}" autofocus>
            </div>

            <div class="form-group">
                <label class="form-label">${I18n.t('khata.phone') || 'Phone Number'}</label>
                <input type="tel" id="quick-customer-phone" class="form-input" placeholder="e.g. 9876543210" inputmode="numeric">
            </div>

            <button class="btn btn-primary btn-block btn-lg" onclick="Transactions.saveQuickCustomer()">
                ${I18n.t('khata.addCustomer')}
            </button>
        `;
        App.showModal(modalHtml);
    }

    function saveQuickCustomer() {
        const name = document.getElementById('quick-customer-name').value.trim();
        const phone = document.getElementById('quick-customer-phone').value.trim();

        if (!name) {
            App.showToast(I18n.t('toast.enterName') || 'Enter customer name!', 'error');
            return;
        }

        const newCustomer = Store.addCustomer({ name, phone });
        presetCustomerId = newCustomer.id;
        presetCustomerName = newCustomer.name;

        App.closeModal();
        App.showToast(`${name} ${I18n.t('common.saved') || 'added'}!`, 'success');
        render();
    }

    return { render, switchType, save, setType, setCustomer, quickAddCustomer, saveQuickCustomer, selectPaymentMode, toggleDetails };
})();
