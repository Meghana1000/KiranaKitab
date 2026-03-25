/* ============================================
   HisaabAI Voice Entry
   Speech-to-transaction using Web Speech API + Gemini AI
   Supports: English, Hindi, Kannada, Hinglish, Kanglish
   ============================================ */

const VoiceEntry = (() => {
    let recognition = null;
    let isListening = false;

    // Language mapping for Web Speech API
    const langMap = {
        'en': 'en-IN',
        'hi': 'hi-IN',
        'kn': 'kn-IN'
    };

    function isSupported() {
        return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    }

    function hasGeminiKey() {
        const key = localStorage.getItem('hisaabai_gemini_key') || CONFIG.GEMINI_API_KEY;
        return key && key.length > 10;
    }

    function getGeminiKey() {
        return localStorage.getItem('hisaabai_gemini_key') || CONFIG.GEMINI_API_KEY;
    }

    // ─── Start Listening ───
    function startListening() {
        if (!isSupported()) {
            App.showToast(I18n.t('voice.noSupport'), 'error');
            return;
        }

        if (!hasGeminiKey()) {
            App.showToast(I18n.t('voice.needKey'), 'error');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();

        const lang = I18n.getLang();
        recognition.lang = langMap[lang] || 'en-IN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.continuous = false;

        recognition.onstart = () => {
            isListening = true;
            updateFabState('listening');
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            isListening = false;
            updateFabState('processing');
            parseWithGemini(transcript);
        };

        recognition.onerror = (event) => {
            isListening = false;
            updateFabState('idle');
            if (event.error !== 'aborted') {
                App.showToast(I18n.t('voice.tryAgain'), 'error');
            }
        };

        recognition.onend = () => {
            if (isListening) {
                isListening = false;
                updateFabState('idle');
            }
        };

        recognition.start();
    }

    function stopListening() {
        if (recognition) {
            recognition.abort();
        }
        isListening = false;
        updateFabState('idle');
    }

    function toggleListening() {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    }

    // ─── Update FAB Visual State ───
    function updateFabState(state) {
        const fab = document.getElementById('voice-fab');
        if (!fab) return;

        fab.classList.remove('listening', 'processing');
        if (state === 'listening') {
            fab.classList.add('listening');
            fab.innerHTML = Icons.get('microphone', 26);
        } else if (state === 'processing') {
            fab.classList.add('processing');
            fab.innerHTML = `<div class="voice-spinner"></div>`;
        } else {
            fab.innerHTML = Icons.get('microphone', 26);
        }
    }

    // ─── Parse with Gemini ───
    async function parseWithGemini(transcript) {
        const apiKey = getGeminiKey();
        const settings = Store.getSettings();
        const lang = I18n.getLang();

        const langInstruction = {
            'en': 'The user speaks in English.',
            'hi': 'The user speaks in Hindi or Hinglish (mix of Hindi+English).',
            'kn': 'The user speaks in Kannada or Kanglish (mix of Kannada+English).'
        };

        const prompt = `You are a transaction parser for an Indian small store bookkeeping app.
${langInstruction[lang] || langInstruction['en']}
The store type is: ${settings.storeType || 'kirana'}

Parse this spoken text into a transaction:
"${transcript}"

Return ONLY valid JSON (no markdown, no explanation):
{
  "type": "sale" or "purchase" or "expense" or "credit" or "payment",
  "amount": number,
  "description": "brief description in English",
  "customerName": "customer name if mentioned, else null",
  "paymentMode": "cash" or "upi" or "credit",
  "category": "best matching category"
}

Rules:
- "becha/sold/sale" → type: "sale"
- "kharida/bought/purchase" → type: "purchase"  
- "kharcha/spent" → type: "expense"
- "udhar diya/credit" → type: "credit"
- "paisa mila/payment received" → type: "payment"
- If payment mode not mentioned, default to "cash"
- Amount must be a positive number
- If amount uses words like "hazaar"=1000, "lakh"=100000, "sau"=100, "pachas"=50, "do"=2, "teen"=3, "char"=4, "panch"=5, "das"=10, "bees"=20, "pachis"=25, "tees"=30, "chalis"=40, convert them
`;

        try {
            const url = `${CONFIG.GEMINI_URL}${CONFIG.GEMINI_MODEL}:generateContent?key=${apiKey}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { temperature: 0.1, maxOutputTokens: 200 }
                })
            });

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            
            // Extract JSON from response
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('No JSON in response');
            }

            const parsed = JSON.parse(jsonMatch[0]);
            updateFabState('idle');
            showConfirmation(transcript, parsed);

        } catch (error) {
            console.error('Voice parse error:', error);
            updateFabState('idle');
            App.showToast(I18n.t('voice.tryAgain'), 'error');
        }
    }

    // ─── Confirmation Modal ───
    function showConfirmation(transcript, parsed) {
        const typeLabels = {
            sale: I18n.t('type.sale'),
            purchase: I18n.t('type.purchase'),
            expense: I18n.t('type.expense'),
            credit: I18n.t('type.credit'),
            payment: I18n.t('type.payment')
        };

        const modal = document.getElementById('modal-content');
        modal.innerHTML = `
            <div class="modal-header">
                <h3>${Icons.get('microphone', 20)} ${I18n.t('voice.confirmEntry')}</h3>
                <button class="modal-close" onclick="App.closeModal()">${Icons.get('close', 20)}</button>
            </div>
            <div class="modal-body">
                <p style="color:var(--text-muted); font-size:0.82rem; margin-bottom:12px;">
                    ${I18n.t('voice.heardThis')} <em>"${transcript}"</em>
                </p>
                <div class="voice-confirm-grid">
                    <div class="voice-confirm-row">
                        <span class="voice-confirm-label">${I18n.t('txn.category')}</span>
                        <span class="voice-confirm-value">${typeLabels[parsed.type] || parsed.type}</span>
                    </div>
                    <div class="voice-confirm-row">
                        <span class="voice-confirm-label">${I18n.t('txn.salesAmount').split(' ')[0]}</span>
                        <span class="voice-confirm-value income" style="font-size:1.2rem; font-weight:700;">
                            ${Store.formatRupee(parsed.amount)}
                        </span>
                    </div>
                    ${parsed.description ? `
                    <div class="voice-confirm-row">
                        <span class="voice-confirm-label">${I18n.t('txn.description')}</span>
                        <span class="voice-confirm-value">${parsed.description}</span>
                    </div>` : ''}
                    ${parsed.customerName ? `
                    <div class="voice-confirm-row">
                        <span class="voice-confirm-label">${I18n.t('txn.customer')}</span>
                        <span class="voice-confirm-value">${parsed.customerName}</span>
                    </div>` : ''}
                    <div class="voice-confirm-row">
                        <span class="voice-confirm-label">${I18n.t('txn.paymentMode')}</span>
                        <span class="voice-confirm-value">${parsed.paymentMode || 'cash'}</span>
                    </div>
                </div>
                <div style="display:flex; gap:10px; margin-top:20px;">
                    <button class="btn btn-outline btn-block" onclick="App.closeModal()">
                        ${I18n.t('common.cancel')}
                    </button>
                    <button class="btn btn-success btn-block" onclick="VoiceEntry.confirmSave()">
                        ${Icons.get('check', 18)} ${I18n.t('common.save')}
                    </button>
                </div>
            </div>
        `;

        // Store parsed data temporarily
        VoiceEntry._pendingTxn = parsed;
        App.showModal();
    }

    // ─── Confirm & Save ───
    function confirmSave() {
        const parsed = VoiceEntry._pendingTxn;
        if (!parsed) return;

        const txn = {
            type: parsed.type || 'sale',
            amount: parsed.amount || 0,
            description: parsed.description || '',
            category: parsed.category || 'General',
            paymentMode: parsed.paymentMode || 'cash',
            customerName: parsed.customerName || ''
        };

        // If customer name mentioned, try to find or create customer
        if (parsed.customerName && (parsed.type === 'credit' || parsed.type === 'payment')) {
            const customers = Store.getCustomers();
            const match = customers.find(c => 
                c.name.toLowerCase().includes(parsed.customerName.toLowerCase())
            );
            if (match) {
                txn.customerId = match.id;
                txn.customerName = match.name;
            }
        }

        Store.addTransaction(txn);
        VoiceEntry._pendingTxn = null;
        App.closeModal();
        App.showToast(I18n.t('txn.saved'), 'success');
        
        // Refresh dashboard if we're on it
        if (window.location.hash === '#dashboard' || window.location.hash === '') {
            Dashboard.render();
        }
    }

    return {
        startListening, stopListening, toggleListening,
        isSupported, hasGeminiKey,
        showConfirmation, confirmSave,
        _pendingTxn: null
    };
})();
