/**
 * SortSaathi — Internationalization (i18n) Module
 * Supports English and Hindi with localStorage persistence.
 */

const I18n = {
  currentLang: 'en',
  supportedLangs: ['en', 'hi'],

  translations: {
    en: {
      langName: 'English',
      langCode: 'EN',

      nav: {
        home: 'Home', prices: 'Prices', disposal: 'Disposal', safety: 'Safety',
        booths: 'Booths', pickup: 'Pickup', learn: 'Learn', more: 'More',
        eWastePrices: 'E-Waste Prices', howToDispose: 'How to Dispose',
        safetyGuidelines: 'Safety Guidelines', recyclableMaterials: 'Recyclable Materials',
        findABooth: 'Find a Booth', requestPickup: 'Request Pickup',
        learnAboutEWaste: 'Learn About E-Waste'
      },

      hero: {
        titleHtml: 'Your old electronics<br>still have <span class="accent-text">value</span>.',
        subtitle: 'Discover what your e-waste is worth and how to dispose of it responsibly.',
        cta1: 'Explore E-Waste Prices',
        cta2: 'How It Works',
        trust: 'Know the value. Dispose responsibly. Keep resources in use.'
      },

      home: {
        whatToRecycle: 'What would you like to recycle?',
        howItWorks: 'How It Works',
        step1Title: 'Identify & Check',
        step1Desc: 'Find your item category and check its indicative value.',
        step2Title: 'Prepare Safely',
        step2Desc: 'Follow our safety and preparation guidelines.',
        step3Title: 'Hand Over',
        step3Desc: 'Give to a SortSaathi cart, booth, or schedule a pickup.',
        learnMore: 'Learn More →',
        categories: 'E-Waste Categories',
        collectionBooths: 'Collection Booths',
        transparentPricing: 'Transparent Pricing',
      },

      prices: {
        heading: 'What is your e-waste worth?',
        subtitle: 'Explore indicative collection prices for common electronic waste.',
        searchPlaceholder: 'Search your electronic item...',
        allItems: 'All Items', phones: 'Phones', computers: 'Computers',
        accessories: 'Accessories', batteries: 'Batteries', components: 'Components',
        appliances: 'Appliances', viewDetails: 'View Details',
        noResults: 'No items found',
        noResultsText: 'Try a different search term or adjust your filters.',
        calculatorTitle: 'Quick Price Estimate',
        calculatorSubtitle: 'Select a category and enter quantity to get an estimated value.',
        category: 'Category', quantity: 'Quantity / Weight',
        enterAmount: 'Enter amount', estimatedValue: 'Estimated Value Range',
        to: 'to',
        calculatorDisclaimer: 'This is an estimate based on demo prices, not a guaranteed offer. Final value confirmed by collector.',
        pricesLastUpdated: 'Prices last updated',
        selectCategory: 'Select a category'
      },

      detail: {
        indicativePrice: 'Indicative Price Range',
        priceNote: 'Final price confirmed by collector after inspection.',
        whatAffects: 'What Affects the Price?',
        commonExamples: 'Common Examples',
        acceptedAt: 'Accepted at',
        sortSaathiCart: 'SortSaathi Cart',
        sortSaathiBooth: 'SortSaathi Booth',
        yes: '✓ Yes', no: '✗ No',
        howToPrepare: 'How to Prepare',
        completed: 'completed', of: 'of',
        safetyPrecautions: 'Safety Precautions',
        disposalInstructions: 'Disposal Instructions',
        relatedCategories: 'Related Categories',
        backToAll: 'Back to all prices'
      },

      dispose: {
        heading: 'Give your electronics a responsible next step.',
        subtitle: 'Follow these simple steps to dispose of your e-waste safely and get fair value.',
        chooseMethod: 'Choose Your Collection Method',
        cartTitle: 'SortSaathi Cart',
        cartDesc: 'Mobile collection vehicles visit your neighbourhood. Hand over small and medium electronics directly.',
        cartTag: 'Most Convenient',
        boothTitle: 'SortSaathi Booth',
        boothDesc: 'Fixed neighbourhood collection points. Accept a wider range including bulky electronics and printers.',
        findBooth: 'Find a Booth →',
        pickupTitle: 'Request a Pickup',
        pickupDesc: 'For bulky items or large quantities. Schedule a collection from your home or office.',
        requestPickup: 'Request Pickup →',
        steps: [
          { number: 1, title: 'Identify', description: 'Find out which category your electronic item belongs to. Use our Price Explorer to check.', icon: 'search' },
          { number: 2, title: 'Check & Prepare', description: 'Read the preparation requirements and safety instructions for your item category.', icon: 'checkCircle' },
          { number: 3, title: 'Choose Collection', description: 'Hand your item to a visiting SortSaathi cart, visit a nearby SortSaathi booth, or request a pickup for bulky items.', icon: 'truck' },
          { number: 4, title: 'Handover', description: "Hand over the item to the collector or follow the booth's collection instructions. The collector inspects and confirms the value.", icon: 'recycle' },
          { number: 5, title: 'Responsible Transfer', description: 'Items are recorded and channelled through appropriate collection and authorised recycling arrangements.', icon: 'shieldCheck' }
        ]
      },

      safety: {
        heading: 'Dispose smartly. Stay safe.',
        subtitle: 'Follow these guidelines to handle e-waste safely before handing it over for collection.',
        alertTitle: 'Not sure if your item is safe to handle?',
        alertText: "Don't place it in a regular collection compartment. Ask the collector or contact an appropriate authorised handler.",
        groups: [
          { title: 'Before Disposal', icon: 'checkCircle', items: [
            'Remove personal information from devices where possible',
            'Sign out of personal accounts',
            'Keep electronic products intact',
            'Check the item for visible damage'
          ]},
          { title: 'Batteries', icon: 'battery', items: [
            'Do not crush, puncture, open, or dismantle batteries',
            'Do not place damaged or swollen batteries in ordinary collection bins',
            'Keep batteries separate according to the designated collection instructions',
            'Refer damaged or uncertain batteries to trained handlers'
          ]},
          { title: 'Cables & Chargers', icon: 'cable', items: [
            'Keep cables together where practical',
            'Do not cut wires or expose internal components',
            'Avoid mixing loose components with unrelated waste'
          ]},
          { title: 'General Electronics', icon: 'monitor', items: [
            'Do not dismantle devices yourself',
            'Do not burn, break, or throw electronics into ordinary household waste',
            "Follow the booth or collector's instructions"
          ]}
        ]
      },

      booths: {
        heading: 'Find your nearest collection point.',
        subtitle: 'Locate a SortSaathi booth near you and check what materials they accept.',
        searchPlaceholder: 'Search by area or booth name...',
        filterBy: 'Filter by:',
        eWasteCollection: 'E-waste collection',
        batteryCollection: 'Battery collection',
        bulkyElectronics: 'Bulky electronics',
        demoNotice: 'Booth locations shown are demo data. Verified locations will be added.',
        openInMaps: 'Open in Google Maps',
        openInMapsArrow: 'Open in Google Maps ↗',
        googleMapsIndex: 'Google Maps Index',
        googleMapsIndexSubtitle: 'Tap a pin to view real-life location',
        liveGoogleMaps: 'Google Maps (Live)',
        allPinsMap: 'All Booths Pin Map',
        focusOnMap: 'View on Map',
        directions: 'Directions',
        viewOnGoogleMaps: 'Google Maps'
      },

      pickup: {
        heading: 'Request a Pickup',
        subtitle: 'Schedule a collection for bulky or multiple electronic items from your location.',
        prototypeNotice: 'This is a prototype form. Submissions are simulated for demonstration.',
        name: 'Name', contactNumber: 'Contact Number',
        locality: 'Locality / PIN Code', itemCategory: 'Item Category',
        approxQuantity: 'Approx. Quantity', preferredDate: 'Preferred Pickup Date',
        itemPhoto: 'Item Photo (Optional)',
        uploadText: 'Tap to upload or drag a photo here',
        additionalInfo: 'Additional Information',
        submitBtn: 'Request Pickup', submitting: 'Submitting...',
        confirmationTitle: 'Pickup Request Submitted!',
        confirmationNote: 'This is a prototype demonstration. In a live system, your request would be sent to a SortSaathi coordinator.',
        requestSummary: 'Request Summary',
        newRequest: 'Submit Another Request',
        backToHome: 'Back to Home',
        namePlaceholder: 'Your full name',
        phonePlaceholder: '10-digit mobile number',
        localityPlaceholder: 'Area name or PIN code',
        quantityPlaceholder: 'e.g. 2 items, 5 kg',
        notesPlaceholder: 'Any details about the items, access instructions, etc.',
        selectCategory: 'Select item category'
      },

      learn: {
        heading: 'Learn About E-Waste',
        subtitle: 'Understanding why responsible e-waste disposal matters — for your health, the environment, and the economy.',
        whatIsEwaste: 'What is E-Waste?',
        whyNotRegular: 'Why Not Regular Waste?',
        valuableMaterials: 'Valuable Materials in Electronics',
        whyCollection: 'Why is Responsible Collection Important?',
        afterCollection: 'What Happens After Collection?',
        reduceTips: 'How to Reduce E-Waste',
        foundIn: 'Found in',
      },

      recyclables: {
        heading: 'Other recyclable materials',
        subtitle: 'SortSaathi booths also accept common recyclable materials. E-waste remains our primary focus.',
        disclaimer: 'Recyclable material prices are indicative demo values. Final prices depend on material quality, weight, and local market rates.',
        backToPrices: '← Back to E-Waste Prices'
      },

      speech: { readAloud: 'Read aloud', stopReading: 'Stop reading' },

      drawer: {
        title: 'SortSaathi Quick Hub',
        subtitle: 'Eco tools, themes & shortcuts',
        searchLabel: 'Quick Item Search',
        searchPlaceholder: 'e.g. phone, battery, cable...',
        themeLabel: 'Eco Theme Colour',
        toolsLabel: 'Quick Features',
        calcText: 'Price Calculator',
        qrCartText: 'Simulate Cart QR',
        qrBoothText: 'Simulate Booth QR',
        speechText: 'Read Page Aloud',
        navLabel: 'Explore Sections',
        ecoPalette: 'Eco Palette:'
      },

      footer: {
        tagline: 'Know the value. Dispose responsibly.',
        copyright: '© 2026 SortSaathi. Prices are indicative.'
      },

      common: {
        demoData: 'DEMO DATA',
        demoLocation: 'Demo Location',
        boothOnly: 'Booth Only',
        updated: 'Updated',
        perKg: 'per kg',
        perItem: 'per item',
        open: 'Open',
        closed: 'Closed',
        more: 'more',
        batteryCollection: 'Battery Collection',
        bulkyItems: 'Bulky Items',
        faqHeading: 'Frequently Asked Questions',
      },

      categories: {
        'mobile-phones': { name: 'Mobile Phones', shortName: 'Phones', description: 'Smartphones, feature phones, and basic mobile devices of any brand or condition.' },
        'laptops': { name: 'Laptops', shortName: 'Laptops', description: 'Notebook computers, ultrabooks, netbooks, and their components.' },
        'tablets': { name: 'Tablets', shortName: 'Tablets', description: 'Tablet computers, e-readers, and similar touchscreen devices.' },
        'desktop-computers': { name: 'Desktop Computers', shortName: 'Desktops', description: 'Desktop towers, all-in-one PCs, and their internal parts.' },
        'keyboards-mice': { name: 'Computer Keyboards & Mice', shortName: 'Keyboards', description: 'Wired and wireless keyboards, mice, trackpads, and similar input devices.' },
        'chargers-adapters': { name: 'Chargers & Adapters', shortName: 'Chargers', description: 'Power adapters, wall chargers, car chargers, and power banks.' },
        'wires-cables': { name: 'Wires & Cables', shortName: 'Cables', description: 'USB cables, power cords, HDMI cables, Ethernet cables, and other wiring.' },
        'circuit-boards': { name: 'Circuit Boards', shortName: 'PCBs', description: 'Printed circuit boards from electronics, often containing recoverable metals.' },
        'printers': { name: 'Printers', shortName: 'Printers', description: 'Inkjet and laser printers, scanners, multifunction devices, and cartridges.' },
        'small-appliances': { name: 'Small Electronic Appliances', shortName: 'Appliances', description: 'Toasters, irons, fans, mixers, and other household electronic devices.' },
        'speakers-headphones': { name: 'Speakers & Headphones', shortName: 'Audio', description: 'Bluetooth speakers, wired speakers, headphones, earbuds, and home audio equipment.' },
        'batteries': { name: 'Batteries', shortName: 'Batteries', description: 'Lithium-ion, alkaline, and other battery types from devices or standalone.' }
      }
    },

    hi: {
      langName: 'हिन्दी',
      langCode: 'हि',

      nav: {
        home: 'होम', prices: 'कीमतें', disposal: 'निपटान', safety: 'सुरक्षा',
        booths: 'बूथ', pickup: 'पिकअप', learn: 'जानकारी', more: 'और',
        eWastePrices: 'ई-कचरा कीमतें', howToDispose: 'कैसे निपटाएं',
        safetyGuidelines: 'सुरक्षा दिशानिर्देश', recyclableMaterials: 'पुनर्चक्रण योग्य सामग्री',
        findABooth: 'बूथ खोजें', requestPickup: 'पिकअप अनुरोध',
        learnAboutEWaste: 'ई-कचरे के बारे में जानें'
      },

      hero: {
        titleHtml: 'आपके पुराने इलेक्ट्रॉनिक्स में<br>अभी भी <span class="accent-text">कीमत</span> है।',
        subtitle: 'जानें आपके ई-कचरे की कीमत क्या है और इसे ज़िम्मेदारी से कैसे निपटाएं।',
        cta1: 'ई-कचरा कीमतें देखें',
        cta2: 'यह कैसे काम करता है',
        trust: 'कीमत जानें। ज़िम्मेदारी से निपटाएं। संसाधनों को उपयोग में रखें।'
      },

      home: {
        whatToRecycle: 'आप क्या रीसाइकल करना चाहेंगे?',
        howItWorks: 'यह कैसे काम करता है',
        step1Title: 'पहचानें और जांचें',
        step1Desc: 'अपने सामान की श्रेणी खोजें और उसकी अनुमानित कीमत देखें।',
        step2Title: 'सुरक्षित तैयारी करें',
        step2Desc: 'हमारे सुरक्षा और तैयारी दिशानिर्देश पढ़ें।',
        step3Title: 'सौंप दें',
        step3Desc: 'SortSaathi कार्ट, बूथ को दें, या पिकअप शेड्यूल करें।',
        learnMore: 'और जानें →',
        categories: 'ई-कचरा श्रेणियां',
        collectionBooths: 'संग्रहण बूथ',
        transparentPricing: 'पारदर्शी मूल्य',
      },

      prices: {
        heading: 'आपके ई-कचरे की कीमत क्या है?',
        subtitle: 'सामान्य इलेक्ट्रॉनिक कचरे के संकेतक संग्रहण मूल्य देखें।',
        searchPlaceholder: 'अपना इलेक्ट्रॉनिक सामान खोजें...',
        allItems: 'सभी सामान', phones: 'फ़ोन', computers: 'कंप्यूटर',
        accessories: 'एक्सेसरीज़', batteries: 'बैटरी', components: 'कंपोनेंट्स',
        appliances: 'उपकरण', viewDetails: 'विवरण देखें',
        noResults: 'कोई सामान नहीं मिला',
        noResultsText: 'कोई अलग शब्द खोजें या फ़िल्टर बदलें।',
        calculatorTitle: 'त्वरित मूल्य अनुमान',
        calculatorSubtitle: 'अनुमानित मूल्य जानने के लिए श्रेणी चुनें और मात्रा दर्ज करें।',
        category: 'श्रेणी', quantity: 'मात्रा / वज़न',
        enterAmount: 'मात्रा दर्ज करें', estimatedValue: 'अनुमानित मूल्य सीमा',
        to: 'से',
        calculatorDisclaimer: 'यह डेमो कीमतों पर आधारित अनुमान है, गारंटीड ऑफ़र नहीं। अंतिम मूल्य संग्रहकर्ता द्वारा पुष्टि किया जाएगा।',
        pricesLastUpdated: 'कीमतें अंतिम बार अपडेट',
        selectCategory: 'श्रेणी चुनें'
      },

      detail: {
        indicativePrice: 'संकेतक मूल्य सीमा',
        priceNote: 'अंतिम मूल्य निरीक्षण के बाद संग्रहकर्ता द्वारा पुष्टि किया जाएगा।',
        whatAffects: 'मूल्य को क्या प्रभावित करता है?',
        commonExamples: 'सामान्य उदाहरण',
        acceptedAt: 'स्वीकार किए जाते हैं',
        sortSaathiCart: 'SortSaathi कार्ट',
        sortSaathiBooth: 'SortSaathi बूथ',
        yes: '✓ हाँ', no: '✗ नहीं',
        howToPrepare: 'तैयारी कैसे करें',
        completed: 'पूर्ण', of: 'में से',
        safetyPrecautions: 'सुरक्षा सावधानियां',
        disposalInstructions: 'निपटान निर्देश',
        relatedCategories: 'संबंधित श्रेणियां',
        backToAll: 'सभी कीमतों पर वापस'
      },

      dispose: {
        heading: 'अपने इलेक्ट्रॉनिक्स को एक ज़िम्मेदार अगला कदम दें।',
        subtitle: 'अपने ई-कचरे को सुरक्षित रूप से निपटाने और उचित मूल्य पाने के लिए इन सरल चरणों का पालन करें।',
        chooseMethod: 'अपना संग्रहण तरीका चुनें',
        cartTitle: 'SortSaathi कार्ट',
        cartDesc: 'मोबाइल संग्रहण वाहन आपके मोहल्ले में आते हैं। छोटे और मध्यम इलेक्ट्रॉनिक्स सीधे दें।',
        cartTag: 'सबसे सुविधाजनक',
        boothTitle: 'SortSaathi बूथ',
        boothDesc: 'मोहल्ले के स्थायी संग्रहण केंद्र। भारी इलेक्ट्रॉनिक्स और प्रिंटर सहित अधिक सामान स्वीकार करते हैं।',
        findBooth: 'बूथ खोजें →',
        pickupTitle: 'पिकअप का अनुरोध करें',
        pickupDesc: 'भारी या बड़ी मात्रा के सामान के लिए। अपने घर या कार्यालय से संग्रहण शेड्यूल करें।',
        requestPickup: 'पिकअप अनुरोध →',
        steps: [
          { number: 1, title: 'पहचानें', description: 'पता करें कि आपका इलेक्ट्रॉनिक सामान किस श्रेणी में आता है। जांचने के लिए हमारा मूल्य एक्सप्लोरर उपयोग करें।', icon: 'search' },
          { number: 2, title: 'जांचें और तैयार करें', description: 'अपनी सामान श्रेणी के लिए तैयारी आवश्यकताएं और सुरक्षा निर्देश पढ़ें।', icon: 'checkCircle' },
          { number: 3, title: 'संग्रहण चुनें', description: 'अपना सामान SortSaathi कार्ट को दें, नज़दीकी SortSaathi बूथ पर जाएं, या भारी सामान के लिए पिकअप का अनुरोध करें।', icon: 'truck' },
          { number: 4, title: 'सौंपें', description: 'संग्रहकर्ता को सामान सौंपें या बूथ के संग्रहण निर्देशों का पालन करें। संग्रहकर्ता निरीक्षण करके मूल्य की पुष्टि करता है।', icon: 'recycle' },
          { number: 5, title: 'ज़िम्मेदार हस्तांतरण', description: 'सामान दर्ज किया जाता है और उचित संग्रहण एवं अधिकृत पुनर्चक्रण व्यवस्थाओं के माध्यम से भेजा जाता है।', icon: 'shieldCheck' }
        ]
      },

      safety: {
        heading: 'समझदारी से निपटाएं। सुरक्षित रहें।',
        subtitle: 'संग्रहण के लिए सौंपने से पहले ई-कचरे को सुरक्षित रूप से संभालने के लिए इन दिशानिर्देशों का पालन करें।',
        alertTitle: 'क्या आप सुनिश्चित नहीं हैं कि आपका सामान सुरक्षित है?',
        alertText: 'इसे सामान्य संग्रहण डिब्बे में न रखें। संग्रहकर्ता से पूछें या किसी अधिकृत हैंडलर से संपर्क करें।',
        groups: [
          { title: 'निपटान से पहले', icon: 'checkCircle', items: [
            'जहां संभव हो, डिवाइस से व्यक्तिगत जानकारी हटाएं',
            'व्यक्तिगत खातों से साइन आउट करें',
            'इलेक्ट्रॉनिक उत्पादों को बरकरार रखें',
            'सामान में दिखाई देने वाली क्षति की जांच करें'
          ]},
          { title: 'बैटरी', icon: 'battery', items: [
            'बैटरी को कुचलें, छेदें, खोलें या खोलें नहीं',
            'क्षतिग्रस्त या सूजी हुई बैटरी को सामान्य संग्रहण डिब्बों में न रखें',
            'निर्दिष्ट संग्रहण निर्देशों के अनुसार बैटरी को अलग रखें',
            'क्षतिग्रस्त या अनिश्चित बैटरी को प्रशिक्षित हैंडलर को सौंपें'
          ]},
          { title: 'केबल और चार्जर', icon: 'cable', items: [
            'जहां व्यावहारिक हो, केबल को एक साथ रखें',
            'तारों को न काटें या आंतरिक घटकों को उजागर न करें',
            'ढीले घटकों को असंबंधित कचरे के साथ न मिलाएं'
          ]},
          { title: 'सामान्य इलेक्ट्रॉनिक्स', icon: 'monitor', items: [
            'स्वयं डिवाइस को खोलें नहीं',
            'इलेक्ट्रॉनिक्स को जलाएं, तोड़ें या सामान्य घरेलू कचरे में न फेंकें',
            'बूथ या संग्रहकर्ता के निर्देशों का पालन करें'
          ]}
        ]
      },

      booths: {
        heading: 'अपना निकटतम संग्रहण केंद्र खोजें।',
        subtitle: 'अपने पास SortSaathi बूथ खोजें और देखें कि वे कौन सी सामग्री स्वीकार करते हैं।',
        searchPlaceholder: 'क्षेत्र या बूथ नाम से खोजें...',
        filterBy: 'फ़िल्टर:',
        eWasteCollection: 'ई-कचरा संग्रहण',
        batteryCollection: 'बैटरी संग्रहण',
        bulkyElectronics: 'भारी इलेक्ट्रॉनिक्स',
        demoNotice: 'दिखाए गए बूथ स्थान डेमो डेटा हैं। सत्यापित स्थान जोड़े जाएंगे।',
        openInMaps: 'Google Maps में खोलें',
        openInMapsArrow: 'Google Maps में खोलें ↗',
        googleMapsIndex: 'Google Maps इंडेक्स',
        googleMapsIndexSubtitle: 'असली लोकेशन देखने के लिए पिन चुनें',
        liveGoogleMaps: 'Google Maps (लाइव)',
        allPinsMap: 'सभी बूथ पिन मैप',
        focusOnMap: 'मैप पर देखें',
        directions: 'दिशा-निर्देश',
        viewOnGoogleMaps: 'Google Maps'
      },

      pickup: {
        heading: 'पिकअप का अनुरोध करें',
        subtitle: 'अपने स्थान से भारी या एकाधिक इलेक्ट्रॉनिक सामान के संग्रहण का शेड्यूल करें।',
        prototypeNotice: 'यह एक प्रोटोटाइप फ़ॉर्म है। सबमिशन प्रदर्शन के लिए अनुकरण किए गए हैं।',
        name: 'नाम', contactNumber: 'संपर्क नंबर',
        locality: 'इलाका / पिन कोड', itemCategory: 'सामान की श्रेणी',
        approxQuantity: 'अनुमानित मात्रा', preferredDate: 'पसंदीदा पिकअप तारीख',
        itemPhoto: 'सामान की फ़ोटो (वैकल्पिक)',
        uploadText: 'फ़ोटो अपलोड करने के लिए टैप करें या यहां खींचें',
        additionalInfo: 'अतिरिक्त जानकारी',
        submitBtn: 'पिकअप अनुरोध करें', submitting: 'सबमिट हो रहा है...',
        confirmationTitle: 'पिकअप अनुरोध सबमिट हो गया!',
        confirmationNote: 'यह एक प्रोटोटाइप प्रदर्शन है। लाइव सिस्टम में, आपका अनुरोध SortSaathi समन्वयक को भेजा जाएगा।',
        requestSummary: 'अनुरोध सारांश',
        newRequest: 'एक और अनुरोध सबमिट करें',
        backToHome: 'होम पर वापस जाएं',
        namePlaceholder: 'आपका पूरा नाम',
        phonePlaceholder: '10 अंकों का मोबाइल नंबर',
        localityPlaceholder: 'क्षेत्र का नाम या पिन कोड',
        quantityPlaceholder: 'जैसे 2 सामान, 5 किलो',
        notesPlaceholder: 'सामान के बारे में कोई विवरण, पहुंच निर्देश आदि।',
        selectCategory: 'सामान की श्रेणी चुनें'
      },

      learn: {
        heading: 'ई-कचरे के बारे में जानें',
        subtitle: 'समझें कि ज़िम्मेदार ई-कचरा निपटान क्यों मायने रखता है — आपके स्वास्थ्य, पर्यावरण और अर्थव्यवस्था के लिए।',
        whatIsEwaste: 'ई-कचरा क्या है?',
        whyNotRegular: 'सामान्य कचरे में क्यों नहीं?',
        valuableMaterials: 'इलेक्ट्रॉनिक्स में मूल्यवान सामग्री',
        whyCollection: 'ज़िम्मेदार संग्रहण क्यों ज़रूरी है?',
        afterCollection: 'संग्रहण के बाद क्या होता है?',
        reduceTips: 'ई-कचरा कैसे कम करें',
        foundIn: 'पाया जाता है',
      },

      recyclables: {
        heading: 'अन्य पुनर्चक्रण योग्य सामग्री',
        subtitle: 'SortSaathi बूथ सामान्य पुनर्चक्रण योग्य सामग्री भी स्वीकार करते हैं। ई-कचरा हमारा प्राथमिक फोकस है।',
        disclaimer: 'पुनर्चक्रण योग्य सामग्री की कीमतें संकेतक डेमो मूल्य हैं। अंतिम कीमत सामग्री की गुणवत्ता, वज़न और स्थानीय बाज़ार दरों पर निर्भर करती है।',
        backToPrices: '← ई-कचरा कीमतों पर वापस'
      },

      speech: { readAloud: 'सुनें', stopReading: 'रोकें' },

      drawer: {
        title: 'SortSaathi क्विक हब',
        subtitle: 'इको टूल्स, थीम और शॉर्टकट',
        searchLabel: 'त्वरित सामान खोजें',
        searchPlaceholder: 'जैसे फ़ोन, बैटरी, केबल...',
        themeLabel: 'इको थीम रंग',
        toolsLabel: 'त्वरित सुविधाएं',
        calcText: 'कीमत कैलकुलेटर',
        qrCartText: 'कार्ट QR आज़माएं',
        qrBoothText: 'बूथ QR आज़माएं',
        speechText: 'पेज सुनें',
        navLabel: 'सभी अनुभाग',
        ecoPalette: 'इको रंग:'
      },

      footer: {
        tagline: 'कीमत जानें। ज़िम्मेदारी से निपटाएं।',
        copyright: '© 2026 SortSaathi। कीमतें संकेतक हैं।'
      },

      common: {
        demoData: 'डेमो डेटा',
        demoLocation: 'डेमो स्थान',
        boothOnly: 'केवल बूथ',
        updated: 'अपडेट',
        perKg: 'प्रति किलो',
        perItem: 'प्रति आइटम',
        open: 'खुला',
        closed: 'बंद',
        more: 'और',
        batteryCollection: 'बैटरी संग्रहण',
        bulkyItems: 'भारी सामान',
        faqHeading: 'अक्सर पूछे जाने वाले सवाल',
      },

      categories: {
        'mobile-phones': { name: 'मोबाइल फ़ोन', shortName: 'फ़ोन', description: 'किसी भी ब्रांड या स्थिति के स्मार्टफोन, फ़ीचर फोन और बेसिक मोबाइल डिवाइस।' },
        'laptops': { name: 'लैपटॉप', shortName: 'लैपटॉप', description: 'नोटबुक कंप्यूटर, अल्ट्राबुक, नेटबुक और उनके कंपोनेंट्स।' },
        'tablets': { name: 'टैबलेट', shortName: 'टैबलेट', description: 'टैबलेट कंप्यूटर, ई-रीडर, और इसी तरह के टचस्क्रीन डिवाइस।' },
        'desktop-computers': { name: 'डेस्कटॉप कंप्यूटर', shortName: 'डेस्कटॉप', description: 'डेस्कटॉप टावर, ऑल-इन-वन PC और उनके आंतरिक पुर्ज़े।' },
        'keyboards-mice': { name: 'कीबोर्ड और माउस', shortName: 'कीबोर्ड', description: 'वायर्ड और वायरलेस कीबोर्ड, माउस, ट्रैकपैड और इसी तरह के इनपुट डिवाइस।' },
        'chargers-adapters': { name: 'चार्जर और एडाप्टर', shortName: 'चार्जर', description: 'पावर एडाप्टर, वॉल चार्जर, कार चार्जर और पावर बैंक।' },
        'wires-cables': { name: 'तार और केबल', shortName: 'केबल', description: 'USB केबल, पावर कॉर्ड, HDMI केबल, ईथरनेट केबल और अन्य वायरिंग।' },
        'circuit-boards': { name: 'सर्किट बोर्ड', shortName: 'PCB', description: 'इलेक्ट्रॉनिक्स के प्रिंटेड सर्किट बोर्ड, जिनमें अक्सर पुनर्प्राप्ति योग्य धातुएं होती हैं।' },
        'printers': { name: 'प्रिंटर', shortName: 'प्रिंटर', description: 'इंकजेट और लेज़र प्रिंटर, स्कैनर, मल्टीफंक्शन डिवाइस और कार्ट्रिज।' },
        'small-appliances': { name: 'छोटे इलेक्ट्रॉनिक उपकरण', shortName: 'उपकरण', description: 'टोस्टर, आयरन, पंखे, मिक्सर और अन्य घरेलू इलेक्ट्रॉनिक डिवाइस।' },
        'speakers-headphones': { name: 'स्पीकर और हेडफ़ोन', shortName: 'ऑडियो', description: 'ब्लूटूथ स्पीकर, वायर्ड स्पीकर, हेडफ़ोन, ईयरबड और होम ऑडियो उपकरण।' },
        'batteries': { name: 'बैटरी', shortName: 'बैटरी', description: 'डिवाइस से या स्टैंडअलोन लिथियम-आयन, एल्कलाइन और अन्य बैटरी प्रकार।' }
      }
    }
  },

  // ── Core API ────────────────────────────────────────

  /** Get translation by dot-path key */
  t(key) {
    const keys = key.split('.');
    let val = this.translations[this.currentLang];
    for (const k of keys) {
      if (val == null) return this._fallback(key);
      val = val[k];
    }
    return val != null ? val : this._fallback(key);
  },

  _fallback(key) {
    const keys = key.split('.');
    let val = this.translations.en;
    for (const k of keys) {
      if (val == null) return key;
      val = val[k];
    }
    return val != null ? val : key;
  },

  /** Return a category with translated name/shortName/description */
  translateCategory(cat) {
    if (!cat) return cat;
    if (this.currentLang === 'en') return cat;
    const tr = this.translations[this.currentLang]?.categories?.[cat.id];
    if (!tr) return cat;
    return { ...cat, name: tr.name || cat.name, shortName: tr.shortName || cat.shortName, description: tr.description || cat.description };
  },

  /** Safety data in current language */
  getSafetyData() { return this.t('safety.groups'); },

  /** Disposal steps in current language */
  getDisposalSteps() { return this.t('dispose.steps'); },

  /** Education data — stays from SORTSAATHI.education for now */
  getEducation() { return SORTSAATHI.education; },

  // ── Language switching ──────────────────────────────

  setLang(lang) {
    if (!this.supportedLangs.includes(lang)) return;
    this.currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('sortsaathi-lang', lang);
    this.updateLangToggle();
    if (typeof App !== 'undefined' && App.onLanguageChange) App.onLanguageChange();
  },

  toggleLang() {
    this.setLang(this.currentLang === 'en' ? 'hi' : 'en');
  },

  updateLangToggle() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    const label = btn.querySelector('.lang-label');
    if (label) label.textContent = this.currentLang === 'en' ? 'हि' : 'EN';
    btn.setAttribute('aria-label', this.currentLang === 'en' ? 'हिन्दी में बदलें' : 'Switch to English');
    btn.setAttribute('title', this.currentLang === 'en' ? 'हिन्दी में बदलें' : 'Switch to English');
  },

  // ── Initialization ─────────────────────────────────

  init() {
    const saved = localStorage.getItem('sortsaathi-lang');
    if (saved && this.supportedLangs.includes(saved)) {
      this.currentLang = saved;
      document.documentElement.lang = saved;
    }
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.addEventListener('click', () => this.toggleLang());
    this.updateLangToggle();
  }
};
