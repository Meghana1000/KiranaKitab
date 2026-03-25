/* ============================================
   HisaabAI Internationalization (i18n)
   Supports: English (en), Hindi (hi), Kannada (kn)
   ============================================ */

const I18n = (() => {
    let currentLang = 'en';

    const translations = {
        // ─── Navigation ───
        'nav.home':        { en: 'Home',       hi: 'होम',        kn: 'ಹೋಮ್' },
        'nav.history':     { en: 'History',    hi: 'इतिहास',     kn: 'ಇತಿಹಾಸ' },
        'nav.aiCa':        { en: 'My Advisor', hi: 'मेरा सलाहकार', kn: 'ನನ್ನ ಸಲಹೆಗಾರ' },
        'nav.more':        { en: 'Profile',       hi: 'प्रोफ़ाइल',         kn: 'ಪ್ರೊಫೈಲ್' },
        'nav.khata':       { en: 'Credit Ledger', hi: 'उधार खाता', kn: 'ಸಾಲ ಖಾತೆ' },
        'nav.customers':   { en: 'Customers',  hi: 'ग्राहक',     kn: 'ಗ್ರಾಹಕರು' },
        'nav.reports':     { en: 'Reports',    hi: 'रिपोर्ट',    kn: 'ವರದಿಗಳು' },
        'nav.settings':    { en: 'Profile & Settings',   hi: 'सेटिंग्स',   kn: 'ಸೆಟ್ಟಿಂಗ್ಸ್' },

        // ─── Greetings ───
        'greeting.morning':   { en: 'Good Morning',   hi: 'सुप्रभात',       kn: 'ಶುಭೋದಯ' },
        'greeting.afternoon': { en: 'Good Afternoon',  hi: 'नमस्कार',        kn: 'ಶುಭ ಮಧ್ಯಾಹ್ನ' },
        'greeting.evening':   { en: 'Good Evening',    hi: 'शुभ संध्या',     kn: 'ಶುಭ ಸಂಜೆ' },
        'greeting.night':     { en: 'Good Night',      hi: 'शुभ रात्रि',     kn: 'ಶುಭ ರಾತ್ರಿ' },

        // ─── Dashboard ───
        'dash.salesRevenue':    { en: 'Sales Revenue',        hi: 'बिक्री राजस्व',     kn: 'ಮಾರಾಟ ಆದಾಯ' },
        'dash.purchases':       { en: 'Purchases (Stock)',    hi: 'खरीद (स्टॉक)',       kn: 'ಖರೀದಿ (ಸ್ಟಾಕ್)' },
        'dash.grossProfit':     { en: 'Gross Profit',         hi: 'कुल लाभ',            kn: 'ಒಟ್ಟು ಲಾಭ' },
        'dash.netProfit':       { en: 'Net Profit',           hi: 'शुद्ध लाभ',          kn: 'ನಿವ್ವಳ ಲಾಭ' },
        'dash.quickActions':    { en: 'Quick Actions',        hi: 'त्वरित कार्य',       kn: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು' },
        'dash.addEntry':        { en: 'Add a new entry',      hi: 'नई एंट्री डालें',    kn: 'ಹೊಸ ನಮೂದು ಸೇರಿಸಿ' },
        'dash.latestEntry':     { en: 'Latest Entry',         hi: 'नवीनतम एंट्री',      kn: 'ಇತ್ತೀಚಿನ ನಮೂದು' },
        'dash.mostRecent':      { en: 'Most recent transaction', hi: 'सबसे हालिया लेनदेन', kn: 'ಇತ್ತೀಚಿನ ವಹಿವಾಟು' },
        'dash.viewHistory':     { en: 'View Full History →',  hi: 'पूरा इतिहास देखें →', kn: 'ಸಂಪೂರ್ಣ ಇತಿಹಾಸ →' },
        'dash.noEntries':       { en: 'No entries yet',       hi: 'अभी कोई एंट्री नहीं', kn: 'ಇನ್ನೂ ನಮೂದುಗಳಿಲ್ಲ' },
        'dash.tapToAdd':        { en: 'Tap the + button to add your first entry', hi: '+ बटन दबाकर पहली एंट्री डालें', kn: '+ ಬಟನ್ ಒತ್ತಿ ಮೊದಲ ನಮೂದು ಸೇರಿಸಿ' },
        'dash.runningExpenses': { en: 'Running Expenses Today', hi: 'आज का खर्चा',       kn: 'ಇಂದಿನ ಖರ್ಚು' },
        'dash.grossMargin':     { en: 'Gross Margin',         hi: 'कुल मार्जिन',        kn: 'ಒಟ್ಟು ಮಾರ್ಜಿನ್' },
        'dash.netMargin':       { en: 'Net Margin',           hi: 'शुद्ध मार्जिन',      kn: 'ನಿವ್ವಳ ಮಾರ್ಜಿನ್' },

        // ─── Briefing (Dhandha Doctor) ───
        'briefing.title':       { en: "Yesterday's Summary",  hi: 'कल का सारांश',       kn: 'ನಿನ್ನೆಯ ಸಾರಾಂಶ' },
        'briefing.sales':       { en: 'Sales',                hi: 'बिक्री',             kn: 'ಮಾರಾಟ' },
        'briefing.expenses':    { en: 'Expenses',             hi: 'खर्चा',              kn: 'ಖರ್ಚು' },
        'briefing.profit':      { en: 'Profit',               hi: 'लाभ',                kn: 'ಲಾಭ' },
        'briefing.loss':        { en: 'Loss',                 hi: 'हानि',               kn: 'ನಷ್ಟ' },
        'briefing.noData':      { en: 'No transactions yesterday', hi: 'कल कोई लेनदेन नहीं', kn: 'ನಿನ್ನೆ ಯಾವುದೇ ವಹಿವಾಟು ಇಲ್ಲ' },

        // ─── Transaction Types ───
        'type.sale':     { en: 'Sales',            hi: 'बिक्री',      kn: 'ಮಾರಾಟ' },
        'type.purchase': { en: 'Purchase',         hi: 'खरीद',        kn: 'ಖರೀದಿ' },
        'type.expense':  { en: 'Expense',          hi: 'खर्चा',       kn: 'ಖರ್ಚು' },
        'type.credit':   { en: 'Credit',           hi: 'उधार',        kn: 'ಸಾಲ' },
        'type.payment':  { en: 'Payment Received', hi: 'भुगतान प्राप्त', kn: 'ಪಾವತಿ ಸ್ವೀಕೃತ' },

        // ─── Transaction Form ───
        'txn.date':           { en: 'Date',              hi: 'तारीख',          kn: 'ದಿನಾಂಕ' },
        'txn.salesAmount':    { en: 'Sales Amount',      hi: 'बिक्री राशि',    kn: 'ಮಾರಾಟ ಮೊತ್ತ' },
        'txn.purchaseAmount': { en: 'Purchase Amount',   hi: 'खरीद राशि',      kn: 'ಖರೀದಿ ಮೊತ್ತ' },
        'txn.expenseAmount':  { en: 'Expense Amount',    hi: 'खर्चा राशि',     kn: 'ಖರ್ಚು ಮೊತ್ತ' },
        'txn.creditAmount':   { en: 'Credit Amount',     hi: 'उधार राशि',      kn: 'ಸಾಲ ಮೊತ್ತ' },
        'txn.paymentMode':    { en: 'Payment Mode',      hi: 'भुगतान का तरीका', kn: 'ಪಾವತಿ ವಿಧಾನ' },
        'txn.cash':           { en: 'Cash',              hi: 'नकद',            kn: 'ನಗದು' },
        'txn.upi':            { en: 'UPI',               hi: 'UPI',            kn: 'UPI' },
        'txn.notPaidYet':     { en: 'Not Paid Yet',      hi: 'अभी भुगतान नहीं', kn: 'ಇನ್ನೂ ಪಾವತಿಯಾಗಿಲ್ಲ' },
        'txn.onCredit':       { en: 'On Credit',         hi: 'उधार पर',        kn: 'ಸಾಲದ ಮೇಲೆ' },
        'txn.category':       { en: 'Category',          hi: 'श्रेणी',          kn: 'ವರ್ಗ' },
        'txn.description':    { en: 'Description',       hi: 'विवरण',          kn: 'ವಿವರಣೆ' },
        'txn.descPlaceholder':{ en: 'What was sold/bought?', hi: 'क्या बेचा/खरीदा?', kn: 'ಏನು ಮಾರಿದ್ದು/ಕೊಂಡಿದ್ದು?' },
        'txn.customer':       { en: 'Customer',          hi: 'ग्राहक',          kn: 'ಗ್ರಾಹಕ' },
        'txn.selectCustomer': { en: 'Select customer',   hi: 'ग्राहक चुनें',    kn: 'ಗ್ರಾಹಕ ಆಯ್ಕೆ ಮಾಡಿ' },
        'txn.addNew':         { en: '+ Add New',         hi: '+ नया जोड़ें',    kn: '+ ಹೊಸದನ್ನು ಸೇರಿಸಿ' },
        'txn.save':           { en: 'Save Entry',        hi: 'एंट्री सेव करें', kn: 'ನಮೂದು ಉಳಿಸಿ' },
        'txn.moreDetails':    { en: 'More Details',      hi: 'अधिक विवरण',     kn: 'ಹೆಚ್ಚಿನ ವಿವರ' },
        'txn.lessDetails':    { en: 'Less Details',      hi: 'कम विवरण',       kn: 'ಕಡಿಮೆ ವಿವರ' },
        'txn.quantity':       { en: 'Quantity',           hi: 'मात्रा',          kn: 'ಪ್ರಮಾಣ' },
        'txn.unit':           { en: 'Unit',               hi: 'इकाई',           kn: 'ಘಟಕ' },
        'txn.supplier':       { en: 'Supplier',           hi: 'सप्लायर',        kn: 'ಸರಬರಾಜುದಾರ' },
        'txn.saved':          { en: 'Entry saved!',       hi: 'एंट्री सेव हो गई!', kn: 'ನಮೂದು ಉಳಿಸಲಾಗಿದೆ!' },
        'txn.enterAmount':    { en: 'Enter amount',       hi: 'राशि डालें',     kn: 'ಮೊತ್ತ ನಮೂದಿಸಿ' },
        'txn.quickTip':       { en: 'Quick tip: Enter amount and tap Save. Add details later if needed.', hi: 'टिप: राशि डालें और सेव करें। बाद में विवरण जोड़ सकते हैं।', kn: 'ಟಿಪ್: ಮೊತ್ತ ನಮೂದಿಸಿ ಮತ್ತು ಉಳಿಸಿ. ನಂತರ ವಿವರ ಸೇರಿಸಬಹುದು.' },

        // ─── History Page ───
        'history.all':         { en: 'All',           hi: 'सभी',           kn: 'ಎಲ್ಲಾ' },
        'history.search':      { en: 'Search transactions...', hi: 'लेनदेन खोजें...', kn: 'ವಹಿವಾಟು ಹುಡುಕಿ...' },
        'history.noTxn':       { en: 'No transactions found', hi: 'कोई लेनदेन नहीं मिला', kn: 'ಯಾವುದೇ ವಹಿವಾಟು ಕಂಡುಬಂದಿಲ್ಲ' },
        'history.addFirst':    { en: 'Add your first entry to see it here', hi: 'यहाँ देखने के लिए पहली एंट्री डालें', kn: 'ಇಲ್ಲಿ ನೋಡಲು ಮೊದಲ ನಮೂದು ಸೇರಿಸಿ' },

        // ─── Khata / Credit Ledger ───
        'khata.totalDues':     { en: 'Total Pending Dues',    hi: 'कुल बकाया',          kn: 'ಒಟ್ಟು ಬಾಕಿ' },
        'khata.customersDue':  { en: 'customers have pending dues', hi: 'ग्राहकों का बकाया है', kn: 'ಗ್ರಾಹಕರ ಬಾಕಿ ಇದೆ' },
        'khata.searchCustomer':{ en: 'Search customer...',     hi: 'ग्राहक खोजें...',    kn: 'ಗ್ರಾಹಕ ಹುಡುಕಿ...' },
        'khata.pendingDues':   { en: 'Pending Dues',           hi: 'बकाया',              kn: 'ಬಾಕಿ' },
        'khata.allCustomers':  { en: 'All Customers',          hi: 'सभी ग्राहक',         kn: 'ಎಲ್ಲಾ ಗ್ರಾಹಕರು' },
        'khata.noDues':        { en: 'No pending dues!',       hi: 'कोई बकाया नहीं!',    kn: 'ಯಾವುದೇ ಬಾಕಿ ಇಲ್ಲ!' },
        'khata.allCleared':    { en: 'Great! All dues are cleared', hi: 'बहुत अच्छा! सभी बकाया चुकता', kn: 'ಅದ್ಭುತ! ಎಲ್ಲಾ ಬಾಕಿ ತೀರಿಸಿದೆ' },
        'khata.clear':         { en: 'Clear',                  hi: 'चुकता',              kn: 'ಕ್ಲಿಯರ್' },
        'khata.pending':       { en: 'pending',                hi: 'बकाया',              kn: 'ಬಾಕಿ' },
        'khata.paymentReceived':{ en: 'Payment Received',      hi: 'भुगतान प्राप्त',     kn: 'ಪಾವತಿ ಸ್ವೀಕೃತ' },
        'khata.addNewCredit':  { en: 'Add New Credit',         hi: 'नया उधार दें',       kn: 'ಹೊಸ ಸಾಲ ಸೇರಿಸಿ' },
        'khata.accountHistory':{ en: 'Account History',        hi: 'खाता इतिहास',        kn: 'ಖಾತೆ ಇತಿಹಾಸ' },
        'khata.noTransactions': { en: 'No transactions',       hi: 'कोई लेनदेन नहीं',    kn: 'ಯಾವುದೇ ವಹಿವಾಟಿಲ್ಲ' },
        'khata.receivingFrom': { en: 'Receiving payment from', hi: 'भुगतान प्राप्त कर रहे हैं', kn: 'ಪಾವತಿ ಸ್ವೀಕರಿಸುತ್ತಿದ್ದಾರೆ' },
        'khata.enterAmount':   { en: 'Enter amount received',  hi: 'प्राप्त राशि डालें', kn: 'ಸ್ವೀಕರಿಸಿದ ಮೊತ್ತ ನಮೂದಿಸಿ' },
        'khata.half':          { en: 'Half',                   hi: 'आधा',               kn: 'ಅರ್ಧ' },
        'khata.full':          { en: 'Full',                   hi: 'पूरा',               kn: 'ಪೂರ್ಣ' },
        'khata.confirmPayment':{ en: 'Confirm Payment',        hi: 'भुगतान पक्का करें',  kn: 'ಪಾವತಿ ದೃಢೀಕರಿಸಿ' },
        'khata.noCustomers':   { en: 'No customers',           hi: 'कोई ग्राहक नहीं',    kn: 'ಯಾವುದೇ ಗ್ರಾಹಕರಿಲ್ಲ' },
        'khata.customerDetail':{ en: 'Customer Detail',        hi: 'ग्राहक विवरण',       kn: 'ಗ್ರಾಹಕ ವಿವರ' },
        'khata.noPhone':       { en: 'No phone',               hi: 'फ़ोन नहीं',          kn: 'ಫೋನ್ ಇಲ್ಲ' },

        // ─── Reports ───
        'report.today':        { en: 'Today',          hi: 'आज',           kn: 'ಇಂದು' },
        'report.thisWeek':     { en: 'This Week',      hi: 'इस हफ्ते',     kn: 'ಈ ವಾರ' },
        'report.thisMonth':    { en: 'This Month',     hi: 'इस महीने',     kn: 'ಈ ತಿಂಗಳು' },
        'report.allTime':      { en: 'All Time',       hi: 'सभी समय',      kn: 'ಎಲ್ಲಾ ಸಮಯ' },
        'report.pnl':          { en: 'Profit & Loss Statement', hi: 'लाभ और हानि विवरण', kn: 'ಲಾಭ ಮತ್ತು ನಷ್ಟ ಹೇಳಿಕೆ' },
        'report.salesRevenue': { en: 'Sales Revenue',  hi: 'बिक्री राजस्व', kn: 'ಮಾರಾಟ ಆದಾಯ' },
        'report.cogs':         { en: 'Cost of Goods Sold', hi: 'बिकी वस्तुओं की लागत', kn: 'ಮಾರಾಟ ಸರಕಿನ ವೆಚ್ಚ' },
        'report.operatingExp': { en: 'Operating Expenses', hi: 'परिचालन खर्च', kn: 'ನಿರ್ವಹಣಾ ವೆಚ್ಚ' },
        'report.keyRatios':    { en: 'Key Business Ratios', hi: 'व्यापार अनुपात', kn: 'ವ್ಯಾಪಾರ ಅನುಪಾತ' },
        'report.creditSummary':{ en: 'Credit Summary',  hi: 'उधार सारांश',   kn: 'ಸಾಲ ಸಾರಾಂಶ' },
        'report.purchaseBreak':{ en: 'Purchase Breakdown', hi: 'खरीद विवरण', kn: 'ಖರೀದಿ ವಿಶ್ಲೇಷಣೆ' },
        'report.expenseBreak': { en: 'Expense Breakdown', hi: 'खर्चा विवरण', kn: 'ಖರ್ಚು ವಿಶ್ಲೇಷಣೆ' },
        'report.topCustomers': { en: 'Top Credit Customers', hi: 'शीर्ष उधार ग्राहक', kn: 'ಪ್ರಮುಖ ಸಾಲ ಗ್ರಾಹಕರು' },
        'report.latestEntry':  { en: 'Latest Entry',    hi: 'नवीनतम एंट्री', kn: 'ಇತ್ತೀಚಿನ ನಮೂದು' },
        'report.noEntries':    { en: 'No entries in this period', hi: 'इस अवधि में कोई एंट्री नहीं', kn: 'ಈ ಅವಧಿಯಲ್ಲಿ ನಮೂದುಗಳಿಲ್ಲ' },
        'report.selectPeriod': { en: 'Select another period or add a new entry', hi: 'दूसरी अवधि चुनें या नई एंट्री जोड़ें', kn: 'ಇನ್ನೊಂದು ಅವಧಿ ಆಯ್ಕೆ ಮಾಡಿ ಅಥವಾ ಹೊಸ ನಮೂದು ಸೇರಿಸಿ' },

        // ─── Settings ───
        'settings.aiSettings':      { en: 'AI Settings',        hi: 'AI सेटिंग्स',        kn: 'AI ಸೆಟ್ಟಿಂಗ್ಸ್' },
        'settings.geminiKey':       { en: 'Gemini AI Key',       hi: 'Gemini AI Key',       kn: 'Gemini AI Key' },
        'settings.geminiDesc':      { en: 'Free key from',      hi: 'मुफ़्त key यहाँ से',   kn: 'ಉಚಿತ key ಇಲ್ಲಿಂದ' },
        'settings.saveKey':         { en: 'Save Key',            hi: 'Key सेव करें',        kn: 'Key ಉಳಿಸಿ' },
        'settings.clearKey':        { en: 'Clear Key',           hi: 'Key हटाएं',           kn: 'Key ತೆಗೆದುಹಾಕಿ' },
        'settings.storeSettings':   { en: 'Store Settings',      hi: 'दुकान सेटिंग्स',      kn: 'ಅಂಗಡಿ ಸೆಟ್ಟಿಂಗ್ಸ್' },
        'settings.changeStoreName': { en: 'Change store name',   hi: 'दुकान का नाम बदलें',  kn: 'ಅಂಗಡಿ ಹೆಸರು ಬದಲಿಸಿ' },
        'settings.changeType':      { en: 'Change business type', hi: 'व्यापार का प्रकार बदलें', kn: 'ವ್ಯಾಪಾರ ಪ್ರಕಾರ ಬದಲಿಸಿ' },
        'settings.businessData':    { en: 'Business & Data',     hi: 'व्यापार और डेटा',     kn: 'ವ್ಯಾಪಾರ ಮತ್ತು ಡೇಟಾ' },
        'settings.fullReports':     { en: 'Full Reports',        hi: 'पूर्ण रिपोर्ट',       kn: 'ಸಂಪೂರ್ಣ ವರದಿ' },
        'settings.reportsDesc':     { en: 'P&L statement, margins & ratios', hi: 'P&L विवरण, मार्जिन', kn: 'P&L ಹೇಳಿಕೆ, ಮಾರ್ಜಿನ್' },
        'settings.exportData':      { en: 'Export Data',         hi: 'डेटा निर्यात',        kn: 'ಡೇಟಾ ರಫ್ತು' },
        'settings.exportDesc':      { en: 'Download backup as JSON', hi: 'JSON में बैकअप डाउनलोड करें', kn: 'JSON ಬ್ಯಾಕ್ಅಪ್ ಡೌನ್ಲೋಡ್' },
        'settings.clearData':       { en: 'Clear All Data',      hi: 'सारा डेटा मिटाएं',    kn: 'ಎಲ್ಲಾ ಡೇಟಾ ಅಳಿಸಿ' },
        'settings.clearDesc':       { en: 'Delete all records (cannot be undone)', hi: 'सभी रिकॉर्ड हटाएं (वापस नहीं होगा)', kn: 'ಎಲ್ಲಾ ದಾಖಲೆ ಅಳಿಸಿ (ಹಿಂತಿರುಗಿಸಲಾಗದು)' },
        'settings.about':           { en: 'About',              hi: 'के बारे में',         kn: 'ಕುರಿತು' },
        'settings.madeFor':         { en: 'Made for Indian Small Businesses', hi: 'भारतीय छोटे व्यापार के लिए', kn: 'ಭಾರತೀಯ ಸಣ್ಣ ವ್ಯಾಪಾರಕ್ಕಾಗಿ' },
        'settings.simpleFree':      { en: 'Simple, fast, and always free', hi: 'सरल, तेज़, और हमेशा मुफ़्त', kn: 'ಸರಳ, ವೇಗ, ಮತ್ತು ಯಾವಾಗಲೂ ಉಚಿತ' },
        'settings.installApp':      { en: 'Install App',        hi: 'ऐप इंस्टॉल करें',     kn: 'ಆ್ಯಪ್ ಇನ್ಸ್ಟಾಲ್ ಮಾಡಿ' },
        'settings.installDesc':     { en: 'Add to home screen for quick access', hi: 'होम स्क्रीन पर जोड़ें', kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ' },
        'settings.language':        { en: 'Language',            hi: 'भाषा',               kn: 'ಭಾಷೆ' },
        'settings.languageDesc':    { en: 'Change app language', hi: 'ऐप की भाषा बदलें',   kn: 'ಆ್ಯಪ್ ಭಾಷೆ ಬದಲಿಸಿ' },

        // ─── Common / Shared ───
        'common.save':          { en: 'Save',          hi: 'सेव करें',      kn: 'ಉಳಿಸಿ' },
        'common.cancel':        { en: 'Cancel',        hi: 'रद्द करें',     kn: 'ರದ್ದುಮಾಡಿ' },
        'common.done':          { en: 'Done',          hi: 'हो गया',       kn: 'ಮುಗಿಯಿತು' },
        'common.delete':        { en: 'Delete',        hi: 'हटाएं',        kn: 'ಅಳಿಸಿ' },
        'common.confirm':       { en: 'Confirm',       hi: 'पक्का करें',    kn: 'ದೃಢೀಕರಿಸಿ' },
        'common.error':         { en: 'Error',         hi: 'त्रुटि',        kn: 'ದೋಷ' },
        'common.success':       { en: 'Success',       hi: 'सफल',          kn: 'ಯಶಸ್ಸು' },
        'common.refresh':       { en: 'Refresh',       hi: 'रिफ्रेश',       kn: 'ರಿಫ್ರೆಶ್' },
        'common.storeName':     { en: 'Store Name',    hi: 'दुकान का नाम',  kn: 'ಅಂಗಡಿ ಹೆಸರು' },
        'common.storeType':     { en: 'Store Type',    hi: 'दुकान का प्रकार', kn: 'ಅಂಗಡಿ ಪ್ರಕಾರ' },
        'common.txnDetail':     { en: 'Transaction Detail', hi: 'लेनदेन विवरण', kn: 'ವಹಿವಾಟು ವಿವರ' },
        'common.deleteTxn':     { en: 'Delete Transaction', hi: 'लेनदेन हटाएं', kn: 'ವಹಿವಾಟು ಅಳಿಸಿ' },
        'common.deleteAll':     { en: 'Delete ALL Data?', hi: 'सारा डेटा मिटाएं?', kn: 'ಎಲ್ಲಾ ಡೇಟಾ ಅಳಿಸುವುದೇ?' },
        'common.yesDelete':     { en: 'Yes, Delete All', hi: 'हाँ, सब मिटाएं', kn: 'ಹೌದು, ಎಲ್ಲಾ ಅಳಿಸಿ' },

        // ─── Toast Messages ───
        'toast.storeUpdated':   { en: 'Store name updated!',    hi: 'दुकान का नाम अपडेट हुआ!', kn: 'ಅಂಗಡಿ ಹೆಸರು ನವೀಕರಿಸಲಾಗಿದೆ!' },
        'toast.keySaved':       { en: 'Gemini AI key saved!',   hi: 'Gemini AI key सेव हुई!', kn: 'Gemini AI key ಉಳಿಸಲಾಗಿದೆ!' },
        'toast.keyRemoved':     { en: 'Gemini AI key removed',  hi: 'Gemini AI key हटाई',   kn: 'Gemini AI key ತೆಗೆದುಹಾಕಲಾಗಿದೆ' },
        'toast.dataExported':   { en: 'Data exported successfully!', hi: 'डेटा सफलतापूर्वक निर्यात!', kn: 'ಡೇಟಾ ಯಶಸ್ವಿಯಾಗಿ ರಫ್ತು!' },
        'toast.dataCleared':    { en: 'All data has been cleared', hi: 'सारा डेटा मिट गया', kn: 'ಎಲ್ಲಾ ಡೇಟಾ ಅಳಿಸಲಾಗಿದೆ' },
        'toast.enterValidAmount':{ en: 'Enter valid amount',    hi: 'सही राशि डालें',     kn: 'ಸರಿಯಾದ ಮೊತ್ತ ನಮೂದಿಸಿ' },
        'toast.pasteKey':       { en: 'Please paste your Gemini API key first', hi: 'पहले Gemini API key पेस्ट करें', kn: 'ಮೊದಲು Gemini API key ಅಂಟಿಸಿ' },
        'toast.paymentReceived':{ en: 'payment received!',      hi: 'भुगतान प्राप्त!',     kn: 'ಪಾವತಿ ಸ್ವೀಕೃತ!' },
        'toast.exceedsDues':    { en: 'Amount exceeds pending dues', hi: 'राशि बकाया से अधिक है', kn: 'ಮೊತ್ತ ಬಾಕಿ ಮೀರಿದೆ' },

        // ─── Cash Drawer ───
        'galla.openGalla':     { en: 'Open Cash',       hi: 'गल्ला खोलें',      kn: 'ನಗದು ತೆರೆಯಿರಿ' },
        'galla.closeGalla':    { en: 'Close Cash',      hi: 'गल्ला बंद करें',   kn: 'ನಗದು ಮುಚ್ಚಿ' },
        'galla.gallaClosed':   { en: 'Cash Closed',     hi: 'गल्ला बंद',        kn: 'ನಗದು ಮುಚ್ಚಿದೆ' },
        'galla.openingBalance':{ en: 'Opening Cash Balance', hi: 'शुरुआती नकद शेष', kn: 'ಆರಂಭಿಕ ನಗದು ಬಾಕಿ' },
        'galla.howMuchCash':   { en: 'How much cash is in your drawer right now?', hi: 'अभी गल्ले में कितना पैसा है?', kn: 'ಈಗ ಡ್ರಾಯರ್‌ನಲ್ಲಿ ಎಷ್ಟು ಹಣವಿದೆ?' },
        'galla.closingCount':  { en: 'Closing Cash Count', hi: 'बंद करते समय नकद गिनती', kn: 'ಮುಚ್ಚುವಾಗ ನಗದು ಎಣಿಕೆ' },
        'galla.countCash':     { en: 'Count the cash in your drawer and enter here', hi: 'गल्ले का पैसा गिनें और यहाँ डालें', kn: 'ಡ್ರಾಯರ್‌ನ ಹಣ ಎಣಿಸಿ ಇಲ್ಲಿ ನಮೂದಿಸಿ' },
        'galla.expected':      { en: 'Expected Cash',   hi: 'अपेक्षित नकद',     kn: 'ನಿರೀಕ್ಷಿತ ನಗದು' },
        'galla.actual':        { en: 'Actual Cash',     hi: 'वास्तविक नकद',     kn: 'ನಿಜ ನಗದು' },
        'galla.difference':    { en: 'Difference',      hi: 'अंतर',             kn: 'ವ್ಯತ್ಯಾಸ' },
        'galla.matchOk':       { en: 'Cash matches! Great job.', hi: 'पैसा मिल गया! बहुत अच्छा।', kn: 'ನಗದು ಹೊಂದಾಣಿಕೆಯಾಗಿದೆ! ಒಳ್ಳೆಯದು.' },
        'galla.mismatch':      { en: 'cash mismatch — check for missed entries', hi: 'पैसे का हिसाब नहीं मिला — एंट्री चेक करें', kn: 'ನಗದು ಹೊಂದಾಣಿಕೆಯಾಗಿಲ್ಲ — ನಮೂದುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ' },

        // ─── Voice Entry ───
        'voice.tapToSpeak':    { en: 'Tap to speak',         hi: 'बोलने के लिए दबाएं',   kn: 'ಮಾತನಾಡಲು ಒತ್ತಿ' },
        'voice.listening':     { en: 'Listening...',         hi: 'सुन रहा हूँ...',       kn: 'ಕೇಳುತ್ತಿದೆ...' },
        'voice.processing':   { en: 'Processing...',        hi: 'प्रोसेस हो रहा है...', kn: 'ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿದೆ...' },
        'voice.confirmEntry':  { en: 'Confirm Entry',        hi: 'एंट्री पक्की करें',    kn: 'ನಮೂದು ದೃಢೀಕರಿಸಿ' },
        'voice.heardThis':     { en: 'I heard:',             hi: 'मैंने सुना:',          kn: 'ನಾನು ಕೇಳಿದೆ:' },
        'voice.needKey':       { en: 'Voice entry needs a Gemini API key. Add it in Settings.', hi: 'आवाज़ से एंट्री के लिए Gemini API key चाहिए। Settings में जोड़ें।', kn: 'ಧ್ವನಿ ನಮೂದಿಗೆ Gemini API key ಬೇಕು. Settings ನಲ್ಲಿ ಸೇರಿಸಿ.' },
        'voice.noSupport':     { en: 'Voice entry is not supported in this browser. Please use Chrome.', hi: 'इस ब्राउज़र में आवाज़ एंट्री नहीं है। Chrome इस्तेमाल करें।', kn: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ನಮೂದು ಬೆಂಬಲಿತವಲ್ಲ. Chrome ಬಳಸಿ.' },
        'voice.tryAgain':      { en: 'Could not understand. Try again.', hi: 'समझ नहीं आया। फिर से बोलें।', kn: 'ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },

        // ─── Smart Alerts ───
        'alert.dailyLoss':     { en: 'You spent more than you earned yesterday', hi: 'कल कमाई से ज़्यादा खर्चा हुआ', kn: 'ನಿನ್ನೆ ಆದಾಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಖರ್ಚಾಯಿತು' },
        'alert.overdueCredit': { en: 'has pending dues for 30+ days', hi: 'का बकाया 30+ दिन से है', kn: 'ಬಾಕಿ 30+ ದಿನ ಆಗಿದೆ' },
        'alert.expenseSpike':  { en: 'expense increased over 30% this month', hi: 'खर्चा इस महीने 30% से ज़्यादा बढ़ा', kn: 'ಈ ತಿಂಗಳು ಖರ್ಚು 30%ಕ್ಕಿಂತ ಹೆಚ್ಚು ಏರಿದೆ' },
        'alert.gstWarning':    { en: 'Your annual sales are approaching ₹40 lakh — GST registration may be required', hi: 'आपकी वार्षिक बिक्री ₹40 लाख के करीब है — GST रजिस्ट्रेशन ज़रूरी हो सकता है', kn: 'ನಿಮ್ಮ ವಾರ್ಷಿಕ ಮಾರಾಟ ₹40 ಲಕ್ಷ ಸಮೀಪಿಸುತ್ತಿದೆ — GST ನೋಂದಣಿ ಅಗತ್ಯವಾಗಬಹುದು' },
        'alert.title':         { en: 'HisaabAI Alert',     hi: 'HisaabAI अलर्ट',      kn: 'HisaabAI ಅಲರ್ಟ್' },

        // ─── Onboarding ───
        'onboard.welcome':     { en: 'Welcome to',          hi: 'में आपका स्वागत है',   kn: 'ಗೆ ಸ್ವಾಗತ' },
        'onboard.tagline':     { en: 'Friendly Smart Bookkeeping for Indian Stores', hi: 'भारतीय दुकानों के लिए आपकी स्मार्ट डायरी', kn: 'ಭಾರತೀಯ ಅಂಗಡಿಗಳಿಗಾಗಿ ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಡೈರಿ' },
        'onboard.chooseLanguage':{ en: 'Choose Language',    hi: 'भाषा चुनें',           kn: 'ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ' },
        'onboard.next':        { en: 'Next',                 hi: 'आगे',                 kn: 'ಮುಂದೆ' },
        'onboard.back':        { en: 'Back',                 hi: 'पीछे',                kn: 'ಹಿಂದೆ' },
        'onboard.getStarted':  { en: 'Get Started',          hi: 'शुरू करें',            kn: 'ಪ್ರಾರಂಭಿಸಿ' },
        'onboard.shopName':    { en: 'Your Shop Name',       hi: 'आपकी दुकान का नाम',   kn: 'ನಿಮ್ಮ ಅಂಗಡಿ ಹೆಸರು' },
        'onboard.enterShop':   { en: 'Enter your shop name', hi: 'दुकान का नाम लिखें',  kn: 'ಅಂಗಡಿ ಹೆಸರು ನಮೂದಿಸಿ' },
        'onboard.ownerName':   { en: 'Your Name',            hi: 'आपका नाम',            kn: 'ನಿಮ್ಮ ಹೆಸರು' },
        'onboard.enterOwner':  { en: 'Enter your name',      hi: 'अपना नाम लिखें',     kn: 'ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ' },
        'onboard.shopType':    { en: 'What type of shop?',   hi: 'दुकान का प्रकार?',    kn: 'ಅಂಗಡಿ ಪ್ರಕಾರ?' },
        'onboard.gst':         { en: 'GST Registered?',      hi: 'GST रजिस्टर्ड?',      kn: 'GST ನೋಂದಣಿ?' },
        'onboard.yes':         { en: 'Yes',                  hi: 'हाँ',                 kn: 'ಹೌದು' },
        'onboard.no':          { en: 'No',                   hi: 'नहीं',                kn: 'ಇಲ್ಲ' },
        'onboard.credit':      { en: 'Do you give udhar/credit?', hi: 'क्या आप उधार देते हैं?', kn: 'ನೀವು ಸಾಲ ಕೊಡುತ್ತೀರಾ?' },
        'onboard.allSet':      { en: "You're all set!",      hi: 'आप तैयार हैं!',       kn: 'ನೀವು ಸಿದ್ಧರಾಗಿದ್ದೀರಿ!' },

        // ─── Insights Page (Renamed from AI Insights) ───
        'ai.title':            { en: 'Your Business Advisor', hi: 'आपका बिज़नेस सलाहकार', kn: 'ನಿಮ್ಮ ವ್ಯಾಪಾರ ಸಲಹೆಗಾರ' },
        'ai.subtitle':         { en: 'Friendly, smart, and accurate advice for your business', hi: 'आपके व्यापार के लिए समझदार और सटीक सलाह', kn: 'ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕಾಗಿ ಬುದ್ಧಿವಂತ ಮತ್ತು ನಿಖರ ಸಲಹೆ' },
        'ai.connected':        { en: 'Smart Brain Connected', hi: 'स्मार्ट ब्रेन जुड़ा', kn: 'ಸ್ಮಾರ್ಟ್ ಅಡ್ವೈಸರ್ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ' },
        'ai.addKey':           { en: 'Add a free Gemini key in Profile for smart advice', hi: 'सुझाव के लिए Profile में Gemini key जोड़ें', kn: 'ಸಲಹೆಗಾಗಿ Profile ನಲ್ಲಿ Gemini key ಸೇರಿಸಿ' },
        'ai.getAdvice':        { en: 'Get Smart Advice', hi: 'चतुर सलाह लें', kn: 'ಬುದ್ಧಿವಂತ ಸಲಹೆ ಪಡೆಯಿರಿ' },
        'ai.wantAdvice':       { en: 'Want personalized advice?', hi: 'निजी सलाह चाहिए?', kn: 'ವೈಯಕ್ತಿಕ ಸಲಹೆ ಬೇಕೇ?' },
        'ai.goToSettings':     { en: 'Go to Profile',       hi: 'प्रोफ़ाइल में जाएं',   kn: 'ಪ್ರೊಫೈಲ್ ಗೆ ಹೋಗಿ' },
        'ai.geminiAdvice':     { en: 'Smart Advisor Tips',  hi: 'सलाहकार के सुझाव',      kn: 'ಸಲಹೆಗಾರರ ಸಲಹೆಗಳು' },
        'ai.tryAgain':         { en: 'Try Again',            hi: 'फिर से कोशिश करें',   kn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' },
        'ai.somethingWrong':   { en: 'Something went wrong', hi: 'कुछ गलत हो गया',     kn: 'ಏನೋ ತಪ್ಪಾಗಿದೆ' },
        'ai.healthScore':      { en: 'Business Health Score', hi: 'व्यापार स्वास्थ्य स्कोर', kn: 'ವ್ಯಾಪಾರ ಆರೋಗ್ಯ ಸ್ಕೋರ್' },
        'ai.businessAnalysis': { en: 'Business Analysis', hi: 'व्यापार विश्लेषण', kn: 'ವ್ಯಾಪಾರ ವಿಶ್ಲೇಷಣೆ' },
        'ai.tapAny':           { en: 'Tap any card to get insights', hi: 'जानकारी के लिए कोई भी कार्ड दबाएं', kn: 'ಒಳನೋಟಗಳಿಗಾಗಿ ಯಾವುದೇ ಕಾರ್ಡ್ ಒತ್ತಿ' },
        'ai.footerNote':       { en: 'Local analysis is instant & private • personalized advice requires Gemini key', hi: 'स्थानीय विश्लेषण तुरंत और निजी है • सलाह के लिए Gemini key चाहिए', kn: 'ಸ್ಥಳೀಯ ವಿಶ್ಲೇಷಣೆ ತ್ವರಿತ ಮತ್ತು ಖಾಸಗಿಯಾಗಿದೆ • ಸಲಹೆಗೆ Gemini key ಬೇಕು' },
        'ai.geminiConnected':  { en: 'Smart Assistant Connected', hi: 'स्मार्ट सहायक जुड़ा', kn: 'ಸ್ಮಾರ್ಟ್ ಸಹಾಯಕ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ' },
        
        // Modules
        'ai.pnl':            { en: 'Profit and Loss', hi: 'लाभ और हानि', kn: 'ಲಾಭ ಮತ್ತು ನಷ್ಟ' },
        'ai.pnlSub':         { en: 'Your earnings summary', hi: 'आपकी कमाई का सारांश', kn: 'ನಿಮ್ಮ ಗಳಿಕೆಯ ಸಾರಾಂಶ' },
        'ai.pnlDesc':        { en: 'Clear view of what you made vs spent.', hi: 'कितना कमाया और कितना खर्च किया।', kn: 'ಗಳಿಕೆ ಮತ್ತು ಖರ್ಚಿನ ಸ್ಪಷ್ಟ ನೋಟ.' },
        
        'ai.gst':            { en: 'GST Insights', hi: 'GST विवरण', kn: 'GST ಬಗ್ಗೆ ಮಾಹಿತಿ' },
        'ai.gstSub':         { en: 'Tax tracking made easy', hi: 'टैक्स की जानकारी', kn: 'ತೆರಿಗೆಯ ಮಾಹಿತಿ' },
        'ai.gstDesc':        { en: 'Know when to register and keep records clean.', hi: 'जानें कब रजिस्टर करना है।', kn: 'ನೋಂದಣಿ ಯಾವಾಗ ಮಾಡಬೇಕೆಂದು ತಿಳಿಯಿರಿ.' },
        
        'ai.growth':         { en: 'Growth Opportunities', hi: 'विकास के अवसर', kn: 'ಬೆಳವಣಿಗೆಯ ಅವಕಾಶಗಳು' },
        'ai.growthSub':      { en: 'Ways to expand', hi: 'आगे बढ़ने के तरीके', kn: 'ಬೆಳೆಯಲು ದಾರಿಗಳು' },
        'ai.growthDesc':     { en: 'Ideas on how to increase your overall sales.', hi: 'बिक्री बढ़ाने के उपाय।', kn: 'ಮಾರಾಟ ಹೆಚ್ಚಿಸುವ ಉಪಾಯಗಳು.' },
        
        'ai.forecast':       { en: 'Future Forecast', hi: 'भविष्य का अनुमान', kn: 'ಭವಿಷ್ಯದ ಮುನ್ಸೂಚನೆ' },
        'ai.forecastSub':    { en: 'What to expect next', hi: 'आगे क्या होगा', kn: 'ಮುಂದೆ ಏನಾಗಬಹುದು' },
        'ai.forecastDesc':   { en: 'Predict future sales based on trends.', hi: 'ट्रेंड के आधार पर बिक्री का अनुमान।', kn: 'ಟ್ರೆಂಡ್ ಆಧಾರದ ಮೇಲೆ ಮಾರಾಟದ ಅಂದಾಜು.' },
        
        'ai.margins':        { en: 'Product Margins', hi: 'मार्जिन', kn: 'ಮಾರ್ಜಿನ್' },
        'ai.marginsSub':     { en: 'Are your prices right?', hi: 'क्या आपके दाम सही हैं?', kn: 'ನಿಮ್ಮ ಬೆಲೆ ಸರಿಯಾಗಿದೆಯೇ?' },
        'ai.marginsDesc':    { en: 'Make sure you are pricing items profitably.', hi: 'सही दाम पर सामान बेचें।', kn: 'ಸರಿಯಾದ ಬೆಲೆಗೆ ಮಾರಿ ಲಾಭ ಪಡೆಯಿರಿ.' },
        
        'ai.leaks':          { en: 'Money Leaks', hi: 'पैसे की बर्बादी', kn: 'ಹಣದ ಸೋರಿಕೆ' },
        'ai.leaksSub':       { en: 'Stop the bleeding', hi: 'नुकसान रोकें', kn: 'ನಷ್ಟ ತಡೆಯಿರಿ' },
        'ai.leaksDesc':      { en: 'Find out where you might be losing money.', hi: 'जानें कहाँ पैसा बर्बाद हो रहा है।', kn: 'ಎಲ್ಲಿ ಹಣ ಪೋಲಾಗುತ್ತಿದೆ ಎಂದು ತಿಳಿಯಿರಿ.' },
        
        'ai.cashflow':       { en: 'Cash Flow Monitor', hi: 'नकद प्रवाह', kn: 'ಹಣದ ಹರಿವು' },
        'ai.cashflowSub':    { en: 'Money simply moving', hi: 'पैसों का आना-जाना', kn: 'ಹಣದ ಓಡಾಟ' },
        'ai.cashflowDesc':   { en: 'Ensure you have enough cash for daily needs.', hi: 'रोजाना के लिए नकद सुनिश्चित करें।', kn: 'ದೈನಂದಿನ ಖರ್ಚಿಗೆ ನಗದು ಇಟ್ಟುಕೊಳ್ಳಿ.' },
        
        'ai.customerRisk':   { en: 'Udhar Risk', hi: 'उधार जोखिम', kn: 'ಸಾಲದ ಅಪಾಯ' },
        'ai.customerRiskSub':{ en: 'Credit safety check', hi: 'उधार की सुरक्षा', kn: 'ಸಾಲದ ಸುರಕ್ಷತೆ' },
        'ai.customerRiskDesc':{ en: 'Evaluate if any customers are holding too much unpaid credit.', hi: 'जांचें कि किस पर ज़्यादा उधार है।', kn: 'ಯಾವ ಗ್ರಾಹಕರ ಮೇಲೆ ಹೆಚ್ಚಿನ ಸಾಲವಿದೆ ಎಂದು ಪರಿಶೀಲಿಸಿ.' },

        'ai.tips':           { en: 'Quick Tips', hi: 'उपयोगी सुझाव', kn: 'ಉಪಯುಕ್ತ ಸಲಹೆಗಳು' },
        'ai.tipsSub':        { en: 'Daily business hacks', hi: 'रोजमर्रा के उपाय', kn: 'ದೈನಂದಿನ ಉಪಾಯಗಳು' },
        'ai.tipsDesc':       { en: 'Small tweaks to run your shop better today.', hi: 'दुकान बेहतर चलाने के छोटे उपाय।', kn: 'ಅಂಗಡಿಯನ್ನು ಉತ್ತಮವಾಗಿ ನಡೆಸಲು ಉಪಾಯಗಳು.' },
    };

    function init() {
        const settings = Store.getSettings();
        currentLang = settings.language || 'en';
    }

    function t(key) {
        const entry = translations[key];
        if (!entry) return key;
        return entry[currentLang] || entry['en'] || key;
    }

    function setLanguage(lang) {
        currentLang = lang;
    }

    function getLang() {
        return currentLang;
    }

    return { init, t, setLanguage, getLang };
})();
