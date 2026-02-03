// script.js (Version Complète, 24 GP, Design Dynamique, Tarifs Uniformisés, Drapeaux & Images de GP)

// --- Base de données complète des 24 Grands Prix (Saison 2026 Fictif) ---

// Fonction pour générer un jeu d'options de base (pour uniformiser)
const generateBaseOptions = (basePrice, gpName) => {
    // Les prix sont ajustés en fonction de la popularité/prix moyen du GP
    let weekendPrice = basePrice;
    let fridayPrice = Math.round(basePrice * 0.25);
    let saturdayPrice = Math.round(basePrice * 0.5);
    let sundayPrice = Math.round(basePrice * 0.78);
    
    // Ajustements pour les GP très chers
    if (['Monaco', 'Las Vegas'].includes(gpName)) {
        fridayPrice = Math.round(basePrice * 0.20); // 20%
        saturdayPrice = Math.round(basePrice * 0.40); // 40%
        sundayPrice = Math.round(basePrice * 0.9); // 90%
    }
    
    return [
        { day: "Weekend", days: "3 jours", price: weekendPrice, description: "Pass Week-end Complet" },
        { day: "Vendredi", days: "1 jour", price: fridayPrice, description: "Essais Libres" },
        { day: "Samedi", days: "1 jour", price: saturdayPrice, description: "Qualifications" },
        { day: "Dimanche", days: "1 jour", price: sundayPrice, description: "Jour de Course" }
    ];
};

// Fonction pour générer un jeu d'options détaillées (uniforme mais adaptable)
const generateDetailedOptions = (basePrice, gpName) => {
    const detailedBase = basePrice * 2;
    
    // Prix spécifiques pour les packages de luxe
    let paddockPrice = 4200;
    let allInclusivePrice = 1400;

    if (gpName === 'Monaco') {
        paddockPrice = 8500;
        allInclusivePrice = 3500;
    } else if (gpName === 'Las Vegas') {
        paddockPrice = 6000;
        allInclusivePrice = 2800;
    }
    
    return [
        { name: "Paddock Club", price: paddockPrice, days: "3 Jours", features: ["VIP", "Paddocks", "Restauration incluse"] },
        { name: "Weekend All-Inclusive", price: allInclusivePrice, days: "3 Jours", features: ["Tribune Couverte", "Restauration incluse"] },
        // Tribunes génériques (ajustées)
        { name: "Tribune V2 / Principale", price: detailedBase + 150, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "v2" },
        { name: "Tribune D / H", price: detailedBase, days: "S-D", features: ["Écran Géant"], area: "d" }
    ];
};

const GRAND_PRIX_DATA = {
    // Structure: { basePrice, detailedOptions... }
    
    Bahrain: { 
        title: "FORMULA 1 BAHRAIN GRAND PRIX 2026", date: "27 Fév - 1 Mar", flag: "🇧🇭", flagImage: "https://flagcdn.com/w40/bh.png", month: "Février/Mars", round: 1, abr: "BH",
        // Utilisation des chemins d'images d'exemple pour simuler un dossier local
        image: "https://source.unsplash.com/1200x500/?formula1,bahrain,night-race", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,bahrain,night-race",
        circuitMap: "images/maps/bahrain.png", // Chemin d'image du plan de circuit
        basePrice: 320, 
        customDetailed: [
            { name: "Tribune Main (V-D)", price: 580, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Tribune Victory (Dim.)", price: 350, days: "Dimanche", features: ["Écran Géant"], area: "victory" }
        ]
    },
    "Arabie Saoudite": { title: "FORMULA 1 SAUDI ARABIAN GRAND PRIX 2026", date: "13 - 15 Mar", flag: "🇸🇦", flagImage: "https://flagcdn.com/w40/sa.png", month: "Mars", round: 2, abr: "SA",
        image: "https://source.unsplash.com/1200x500/?formula1,jeddah", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,jeddah",
        circuitMap: "images/maps/jeddah.png", 
        basePrice: 400, 
        customDetailed: [
            { name: "Tribune Principale", price: 800, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Tribune Corniche", price: 550, days: "Dimanche", features: ["Écran Géant"], area: "corniche" }
        ]
    },
    Australie: { title: "FORMULA 1 AUSTRALIAN GRAND PRIX 2026", date: "27 - 29 Mar", flag: "🇦🇺", flagImage: "https://flagcdn.com/w40/au.png", month: "Mars", round: 3, abr: "AU",
        image: "https://source.unsplash.com/1200x500/?formula1,albert-park,melbourne", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,albert-park,melbourne",
        circuitMap: "images/maps/albertpark.png", 
        basePrice: 450, 
        customDetailed: [
            { name: "Tribune Fangio", price: 750, days: "J-D", features: ["Tribune Couverte", "Écran Géant"], area: "fangio" }, 
            { name: "Accès Général", price: 250, days: "J-D", features: ["Accès Général"], area: "general" }
        ]
    },
    Japon: { title: "FORMULA 1 JAPANESE GRAND PRIX 2026", date: "10 - 12 Avr", flag: "🇯🇵", flagImage: "https://flagcdn.com/w40/jp.png", month: "Avril", round: 4, abr: "JP",
        image: "https://source.unsplash.com/1200x500/?formula1,suzuka", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,suzuka",
        circuitMap: "images/maps/suzuka.png", 
        basePrice: 320, 
        customDetailed: [
            { name: "Tribune V2", price: 550, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "v2" }, 
            { name: "Tribune D", price: 400, days: "Dimanche", features: ["Écran Géant"], area: "d" }
        ]
    },
    Chine: { title: "FORMULA 1 CHINESE GRAND PRIX 2026", date: "17 - 19 Avr", flag: "🇨🇳", flagImage: "https://flagcdn.com/w40/cn.png", month: "Avril", round: 5, abr: "CN",
        image: "https://source.unsplash.com/1200x500/?formula1,shanghai", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,shanghai",
        circuitMap: "images/maps/shanghai.png", 
        basePrice: 380, 
        customDetailed: [
            { name: "Tribune A", price: 700, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "a" }, 
            { name: "Tribune H", price: 320, days: "Dimanche", features: ["Écran Géant"], area: "h" }
        ]
    },
    Miami: { title: "FORMULA 1 MIAMI GRAND PRIX 2026", date: "01 - 03 Mai", flag: "🇺🇸", flagImage: "https://flagcdn.com/w40/us.png", month: "Mai", round: 6, abr: "US",
        image: "https://source.unsplash.com/1200x500/?formula1,miami,stadium", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,miami,stadium",
        circuitMap: "images/maps/miami.png", 
        basePrice: 600, 
        customDetailed: [
            { name: "Tribune Start/Finish", price: 1200, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Tribune Beach", price: 750, days: "Dimanche", features: ["Ambiance Festival"], area: "beach" }
        ]
    },
    "Emilie Romagne": { title: "FORMULA 1 EMILIA ROMAGNA GRAND PRIX 2026", date: "15 - 17 Mai", flag: "🇮🇹", flagImage: "https://flagcdn.com/w40/it.png", month: "Mai", round: 7, abr: "IT",
        image: "https://source.unsplash.com/1200x500/?formula1,imola", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,imola",
        circuitMap: "images/maps/imola.png", 
        basePrice: 290, 
        customDetailed: [
            { name: "Tribune Centrale", price: 650, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Accès Général Tosa", price: 180, days: "Dimanche", features: ["Accès Général"], area: "tosa" }
        ]
    },
    Monaco: { title: "FORMULA 1 MONACO GRAND PRIX 2026", date: "22 - 24 Mai", flag: "🇲🇨", flagImage: "https://flagcdn.com/w40/mc.png", month: "Mai", round: 8, abr: "MC",
        image: "https://source.unsplash.com/1200x500/?formula1,monaco,street-circuit", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,monaco,street-circuit",
        basePrice: 1800, // Prix de base élevé
        circuitMap: "images/maps/monaco.png", 
        customDetailed: [
            { name: "Terrasse VIP", price: 4900, days: "V-D", features: ["VIP", "Vue Piscine"], area: "vip" }, 
            { name: "Tribune K", price: 2800, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "k" }
        ]
    },
    Espagne: { title: "FORMULA 1 SPANISH GRAND PRIX 2026", date: "05 - 07 Juin", flag: "🇪🇸", flagImage: "https://flagcdn.com/w40/es.png", month: "Juin", round: 9, abr: "ES",
        image: "https://source.unsplash.com/1200x500/?formula1,barcelona", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,barcelona",
        circuitMap: "images/maps/barcelona.png", 
        basePrice: 250, 
        customDetailed: [
            { name: "Tribune Principale", price: 590, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Pelouse J", price: 150, days: "Dimanche", features: ["Accès Général"], area: "j" }
        ]
    },
    Canada: { title: "FORMULA 1 GRAND PRIX DU CANADA 2026", date: "12 - 14 Juin", flag: "🇨🇦", flagImage: "https://flagcdn.com/w40/ca.png", month: "Juin", round: 10, abr: "CA",
        image: "https://source.unsplash.com/1200x500/?formula1,montreal", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,montreal",
        circuitMap: "images/maps/montreal.png", 
        basePrice: 340, 
        customDetailed: [
            { name: "Tribune 12", price: 680, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "t12" }, 
            { name: "Tribune Senna", price: 450, days: "Dimanche", features: ["Écran Géant"], area: "senna" }
        ]
    },
    Autriche: { title: "FORMULA 1 AUSTRIAN GRAND PRIX 2026", date: "26 - 28 Juin", flag: "🇦🇹", flagImage: "https://flagcdn.com/w40/at.png", month: "Juin", round: 11, abr: "AT",
        image: "https://source.unsplash.com/1200x500/?formula1,spielberg", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,spielberg",
        circuitMap: "images/maps/spielberg.png", 
        basePrice: 220, 
        customDetailed: [
            { name: "Tribune Red Bull", price: 550, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "redbull" }, 
            { name: "General Admission", price: 190, days: "Dimanche", features: ["Accès Général"], area: "general" }
        ]
    },
    GrandeBretagne: { title: "FORMULA 1 BRITISH GRAND PRIX 2026", date: "03 - 05 Juil", flag: "🇬🇧", flagImage: "https://flagcdn.com/w40/gb.png", month: "Juillet", round: 12, abr: "GB",
        image: "https://source.unsplash.com/1200x500/?formula1,silverstone", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,silverstone",
        circuitMap: "images/maps/silverstone.png", 
        basePrice: 390, 
        customDetailed: [
            { name: "Tribune Hamilton", price: 850, days: "J-D", features: ["Tribune Couverte", "Écran Géant"], area: "hamilton" }, 
            { name: "Tribune Luffield", price: 580, days: "Dimanche", features: ["Écran Géant"], area: "luffield" }
        ]
    },
    Hongrie: { title: "FORMULA 1 HUNGARIAN GRAND PRIX 2026", date: "17 - 19 Juil", flag: "🇭🇺", flagImage: "https://flagcdn.com/w40/hu.png", month: "Juillet", round: 13, abr: "HU",
        image: "https://source.unsplash.com/1200x500/?formula1,hungaroring", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,hungaroring",
        circuitMap: "images/maps/hungaroring.png", 
        basePrice: 240, 
        customDetailed: [
            { name: "Tribune Gold", price: 450, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "gold" }, 
            { name: "Accès Général", price: 170, days: "Dimanche", features: ["Accès Général"], area: "general" }
        ]
    },
    Belgique: { title: "FORMULA 1 BELGIAN GRAND PRIX 2026", date: "28 - 30 Août", flag: "🇧🇪", flagImage: "https://flagcdn.com/w40/be.png", month: "Août", round: 14, abr: "BE",
        image: "https://source.unsplash.com/1200x500/?formula1,spa-francorchamps", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,spa-francorchamps",
        circuitMap: "images/maps/spa.png", 
        basePrice: 280, 
        customDetailed: [
            { name: "Gold 4: Eau Rouge", price: 1075, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "gold4" }, 
            { name: "Accès Général", price: 265, days: "V-D", features: ["Accès Général"], area: "general" }
        ]
    },
    PaysBas: { title: "FORMULA 1 DUTCH GRAND PRIX 2026", date: "04 - 06 Sep", flag: "🇳🇱", flagImage: "https://flagcdn.com/w40/nl.png", month: "Septembre", round: 15, abr: "NL",
        image: "https://source.unsplash.com/1200x500/?formula1,zandvoort", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,zandvoort",
        circuitMap: "images/maps/zandvoort.png", 
        basePrice: 350, 
        customDetailed: [
            { name: "Tribune Main", price: 780, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Tribune T1", price: 550, days: "Dimanche", features: ["Écran Géant"], area: "t1" }
        ]
    },
    Italie: { title: "FORMULA 1 ITALIAN GRAND PRIX 2026", date: "11 - 13 Sep", flag: "🇮🇹", flagImage: "https://flagcdn.com/w40/it.png", month: "Septembre", round: 16, abr: "IT",
        image: "https://source.unsplash.com/1200x500/?formula1,monza", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,monza",
        circuitMap: "images/maps/monza.png", 
        basePrice: 280, 
        customDetailed: [
            { name: "Tribune Centrale", price: 620, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Pelouse", price: 160, days: "Dimanche", features: ["Accès Général"], area: "pelouse" }
        ]
    },
    Azerbaïdjan: { title: "FORMULA 1 AZERBAIJAN GRAND PRIX 2026", date: "25 - 27 Sep", flag: "🇦🇿", flagImage: "https://flagcdn.com/w40/az.png", month: "Septembre", round: 17, abr: "AZ",
        image: "https://source.unsplash.com/1200x500/?formula1,baku,street-circuit", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,baku,street-circuit",
        circuitMap: "images/maps/baku.png", 
        basePrice: 310, 
        customDetailed: [
            { name: "Tribune Absheron", price: 580, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "absheron" }, 
            { name: "Tribune Icheri Sheher", price: 420, days: "Dimanche", features: ["Écran Géant"], area: "icheri" }
        ]
    },
    Singapour: { title: "FORMULA 1 SINGAPORE GRAND PRIX 2026", date: "02 - 04 Oct", flag: "🇸🇬", flagImage: "https://flagcdn.com/w40/sg.png", month: "Octobre", round: 18, abr: "SG",
        image: "https://source.unsplash.com/1200x500/?formula1,singapore,night-race", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,singapore,night-race",
        circuitMap: "images/maps/singapore.png", 
        basePrice: 700, 
        customDetailed: [
            { name: "Tribune Padang", price: 1400, days: "V-D", features: ["Concerts", "Écran Géant"], area: "padang" }, 
            { name: "Zone 4 Walkabout", price: 700, days: "V-D", features: ["Accès Général"], area: "walkabout" }
        ]
    },
    ÉtatsUnis: { title: "FORMULA 1 UNITED STATES GRAND PRIX 2026", date: "23 - 25 Oct", flag: "🇺🇸", flagImage: "https://flagcdn.com/w40/us.png", month: "Octobre", round: 19, abr: "US",
        image: "https://source.unsplash.com/1200x500/?formula1,cota,austin", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,cota,austin",
        circuitMap: "images/maps/cota.png", 
        basePrice: 550, 
        customDetailed: [
            { name: "Tribune Principale", price: 1100, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Accès Général", price: 450, days: "Dimanche", features: ["Accès Général"], area: "general" }
        ]
    },
    Mexique: { title: "FORMULA 1 MEXICO CITY GRAND PRIX 2026", date: "30 Oct - 01 Nov", flag: "🇲🇽", flagImage: "https://flagcdn.com/w40/mx.png", month: "Octobre/Novembre", round: 20, abr: "MX",
        image: "https://source.unsplash.com/1200x500/?formula1,mexico,stadium", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,mexico,stadium",
        circuitMap: "images/maps/mexico.png", 
        basePrice: 450, 
        customDetailed: [
            { name: "Tribune Foro Sol", price: 900, days: "V-D", features: ["Ambiance Stadium", "Écran Géant"], area: "forosol" }, 
            { name: "Tribune Principale", price: 1300, days: "Dimanche", features: ["Tribune Couverte", "Écran Géant"], area: "main" }
        ]
    },
    Brésil: { title: "FORMULA 1 SAO PAULO GRAND PRIX 2026", date: "06 - 08 Nov", flag: "🇧🇷", flagImage: "https://flagcdn.com/w40/br.png", month: "Novembre", round: 21, abr: "BR",
        image: "https://source.unsplash.com/1200x500/?formula1,interlagos", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,interlagos",
        circuitMap: "images/maps/interlagos.png", 
        basePrice: 300, 
        customDetailed: [
            { name: "Tribune M", price: 650, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "m" }, 
            { name: "Accès Général", price: 220, days: "Dimanche", features: ["Accès Général"], area: "general" }
        ]
    },
    "Las Vegas": { title: "FORMULA 1 LAS VEGAS GRAND PRIX 2026", date: "20 - 22 Nov", flag: "🇺🇸", flagImage: "https://flagcdn.com/w40/us.png", month: "Novembre", round: 22, abr: "LV",
        image: "https://source.unsplash.com/1200x500/?formula1,las-vegas,night-race,strip", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,las-vegas,night-race,strip",
        circuitMap: "images/maps/vegas.png", 
        basePrice: 1200, 
        customDetailed: [
            { name: "Tribune Bellagio", price: 2500, days: "V-D", features: ["Tribune Couverte", "Vues Strip"], area: "bellagio" }, 
            { name: "Pass Général", price: 900, days: "V-D", features: ["Accès Général"], area: "general" }
        ]
    },
    Qatar: { title: "FORMULA 1 QATAR GRAND PRIX 2026", date: "27 - 29 Nov", flag: "🇶🇦", flagImage: "https://flagcdn.com/w40/qa.png", month: "Novembre", round: 23, abr: "QA",
        image: "https://source.unsplash.com/1200x500/?formula1,qatar,lusail,night-race", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,qatar,lusail,night-race",
        circuitMap: "images/maps/lusail.png", 
        basePrice: 320, 
        customDetailed: [
            { name: "Tribune Principale", price: 650, days: "V-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Tribune Nord", price: 400, days: "Dimanche", features: ["Écran Géant"], area: "nord" }
        ]
    },
    "Abu Dhabi": { title: "FORMULA 1 ABU DHABI GRAND PRIX 2026", date: "11 - 13 Déc", flag: "🇦🇪", flagImage: "https://flagcdn.com/w40/ae.png", month: "Décembre", round: 24, abr: "AD",
        image: "https://source.unsplash.com/1200x500/?formula1,yas-marina,night-race", 
        imageCard: "https://source.unsplash.com/400x250/?formula1,yas-marina,night-race",
        circuitMap: "images/maps/yasmarina.png", 
        basePrice: 650, 
        customDetailed: [
            { name: "Tribune Principale", price: 1500, days: "J-D", features: ["Tribune Couverte", "Écran Géant"], area: "main" }, 
            { name: "Tribune Marina", price: 950, days: "Dimanche", features: ["Écran Géant", "Vues Yacht"], area: "marina" }
        ]
    }
};

// --- Initialisation des données après génération des options ---
for (const [gpId, data] of Object.entries(GRAND_PRIX_DATA)) {
    // 1. Génère les options simples (Weekend, V, S, D)
    data.options = generateBaseOptions(data.basePrice, gpId);
    
    // 2. Génère les options détaillées (VIP, All-Inclusive)
    let generatedDetailed = generateDetailedOptions(data.basePrice, gpId);

    // 3. Combine avec les options détaillées personnalisées
    data.detailedOptions = generatedDetailed.concat(data.customDetailed);
    
    // Supprime les champs temporaires
    delete data.basePrice;
    delete data.customDetailed;
}
// FIN DE LA BASE DE DONNÉES DYNAMIQUE


document.addEventListener('DOMContentLoaded', () => {
    
    // --- SÉLECTEURS DU DOM ---
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const pageSections = document.querySelectorAll('.page-section');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Conteneurs
    const billetterieContainer = document.getElementById('billetterie-detail-container');
    const calendrierContainer = document.getElementById('calendrier-list-container');
    
    // SÉLECTEURS DU MODAL TRIBUNE
    const tribuneModal = document.getElementById('tribune-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const closeModalBtnBottom = document.getElementById('close-modal-btn-bottom');
    const modalGpTitle = document.getElementById('modal-gp-title');
    const modalTicketSummary = document.getElementById('modal-ticket-summary');
    const circuitMapContainer = document.getElementById('circuit-map-container');
    const tribuneListOptions = document.getElementById('tribune-list-options');

    // SÉLECTEURS DU MODAL CHECKOUT
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutModalContent = document.getElementById('checkout-modal-content');
    const closeCheckoutBtn = document.getElementById('close-checkout-btn');
    const checkoutSummaryTitle = document.getElementById('checkout-summary-title');
    const checkoutSummaryDetails = document.getElementById('checkout-summary-details');
    const checkoutTotalPrice = document.getElementById('checkout-total-price');
    const checkoutQuantity = document.getElementById('checkout-quantity');
    const checkoutForm = document.getElementById('checkout-form');

    // Variable pour stocker le prix de base du billet pour le calcul
    let currentTicketBasePrice = 0; 
    
    // --- LOGIQUE MOBILE MENU ---
    const toggleMobileMenu = () => {
        const isOpen = mobileMenu.classList.contains('translate-y-0');
        if (isOpen) {
            mobileMenu.classList.remove('translate-y-0', 'opacity-100');
            mobileMenu.classList.add('-translate-y-full', 'opacity-0');
            menuToggle.textContent = '☰';
        } else {
            mobileMenu.classList.remove('-translate-y-full', 'opacity-0');
            mobileMenu.classList.add('translate-y-0', 'opacity-100');
            menuToggle.textContent = '✕';
        }
    };
    menuToggle.addEventListener('click', toggleMobileMenu);

    // --- LOGIQUE DE CHANGEMENT DE PAGE DYNAMIQUE ---
    const showPage = (targetId) => {
        pageSections.forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Logique de rendu spécifique à la page
            if (targetId === 'calendrier') { 
                renderCalendrierList();
            } 
            if (targetId === 'billeterie') {
                if (!window.location.hash.startsWith('#billeterie-')) {
                    renderCalendrierGrid(); // Si on est sur #billeterie, on affiche la grille
                }
            }
        }

        // Mise à jour de l'état "actif" dans la navigation
        navLinks.forEach(link => {
            link.classList.remove('active', 'text-red-500');
            if (link.dataset.target === targetId) {
                link.classList.add('active', 'text-red-500');
            }
        });
        
        if (mobileMenu.classList.contains('translate-y-0')) {
             toggleMobileMenu();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    const handleNavClick = (e) => {
        e.preventDefault(); 
        const targetId = e.currentTarget.dataset.target;
        
        history.pushState(null, '', `#${targetId}`); 
        showPage(targetId);
    };
    navLinks.forEach(link => link.addEventListener('click', handleNavClick));
    mobileNavLinks.forEach(link => link.addEventListener('click', handleNavClick));

    
    // --- FONCTIONS DE RENDU HELPER (Icônes pour les détails) ---
    const featuresIcon = (feature) => {
         // Utilisez une expression régulière pour vérifier si le mot 'VIP' est présent
         const isVIP = /VIP|Paddock|Restauration incluse/i.test(feature);
         
         if (feature.includes("Tribune Couverte")) return `<div class="flex items-center text-xs text-gray-400 mr-3"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0h6m-6 0h-1M9 21h6"/></svg> Couvert</div>`;
         if (feature.includes("Écran Géant")) return `<div class="flex items-center text-xs text-gray-400 mr-3"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1l-.75-3M3 17h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> Écran</div>`;
         if (isVIP) return `<div class="flex items-center text-xs text-yellow-500 font-bold mr-3"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.222l-3.328 6.945-7.662.913 5.567 5.253-1.319 7.636L12 18l6.095 3.069-1.319-7.636 5.567-5.253-7.662-.913z"/></svg> VIP</div>`;
         if (feature.includes("Accès Général")) return `<div class="flex items-center text-xs text-green-500 mr-3"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-green-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Général</div>`;
         return ''; 
    };

    
    // --- 1. LOGIQUE DE GRILLE CALENDRIER (POUR LA PAGE BILLETTERIE) ---
    const renderCalendrierGrid = () => {
        let gridHtml = '';
        const container = billetterieContainer;
        
        container.innerHTML = ''; // Nettoyer l'ancien contenu (détail)

        // Crée la grille et insère le HTML
        container.innerHTML = '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8" id="gp-grid"></div>';
        const gpGrid = document.getElementById('gp-grid');

        for (const [gpId, data] of Object.entries(GRAND_PRIX_DATA)) {
            // Utilise le prix du Pass Weekend (le premier dans le tableau options) pour la carte.
            const minPrice = data.options[0].price.toLocaleString('fr-FR'); 
            const gpAbr = data.abr || gpId.substring(0, 2).toUpperCase(); // Utilise l'abréviation ou les 2 premières lettres

            gridHtml += `
                <div class="bg-[#111] rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.03] cursor-pointer view-gp-btn gp-card-hover border-2 border-transparent" data-gp-id="${gpId}">
                    
                    <div class="h-36 relative" 
                         style="background-image: url('${data.imageCard}'); background-size: cover; background-position: center; filter: brightness(0.8);">
                        
                        <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        
                        <img src="${data.flagImage}" alt="Drapeau ${gpId}" class="absolute top-2 right-2 w-10 h-auto rounded shadow-lg">
                        
                        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-7xl font-black text-white f1-font opacity-90">
                            ${gpAbr}
                        </div>

                        <div class="absolute bottom-2 left-2 text-sm text-red-500 font-bold f1-font">${data.date}</div>
                        
                    </div>
                    
                    <div class="p-4 text-center">
                        <h3 class="text-xl font-bold text-white mt-1 leading-snug f1-font">${gpId.toUpperCase()}</h3>
                        <p class="text-sm text-gray-400 mt-2">À partir de <span class="text-red-500 font-bold">${minPrice} €</span></p>
                    </div>
                </div>
            `;
        }
        gpGrid.innerHTML = gridHtml;
        document.querySelector('#billeterie h2').textContent = "Achetez vos billets par Grand Prix (24 GP)";
    };
    

    
    // --- 2. LOGIQUE DE CONSTRUCTION DE LA BILLETTERIE DYNAMIQUE (DÉTAIL) ---
    const renderTicketPanel = (gpId) => {
        const data = GRAND_PRIX_DATA[gpId];
        
        if (!data) {
             showPage('billeterie');
             return;
        }

        billetterieContainer.className = ''; 
        
        // Titre dynamique avec bouton de retour
        document.querySelector('#billeterie h2').innerHTML = `
            <a href="#billeterie" data-target="billeterie" class="text-red-600 hover:text-red-500 transition-colors mr-3 text-2xl nav-link">
                &larr;
            </a> 
            ${data.title}
        `;


        // HTML pour les cartes d'options rapides (Options par jour/weekend)
        const optionsHtml = data.options.map(opt => `
            <div class="bg-[#181818] p-6 rounded-xl shadow-xl text-center transition-transform hover:scale-[1.05] border-t-4 border-red-600/80 ticket-option">
                <p class="text-lg font-semibold text-gray-300 f1-font">${opt.day.toUpperCase()}</p>
                <p class="text-4xl font-extrabold text-white my-1 f1-font">${opt.days}</p>
                <p class="text-xl font-bold text-red-500">${opt.price.toLocaleString('fr-FR')} €</p>
                <p class="text-sm text-gray-400 mt-2">${opt.description}</p>
                <button class="select-ticket-btn mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg w-full transition-colors f1-font" 
                        data-ticket="${opt.day} Pass" data-gp="${gpId}" data-price="${opt.price}" data-is-basic="true">
                    RÉSERVER
                </button>
            </div>
        `).join('');
        
        
        // HTML de la liste détaillée des billets (Tribunes / VIP)
        const detailedListHtml = data.detailedOptions.length > 0 ? data.detailedOptions.map(opt => {
            const isVip = /VIP|Paddock|All-Inclusive/i.test(opt.name);
            const priceColor = isVip ? 'text-yellow-500' : 'text-gray-200';
            const rowClass = isVip ? 'bg-[#251515] border-red-800/50 hover:bg-[#301c1c]' : 'hover:bg-[#111] border-gray-800';
            
            // Les billets détaillés ouvrent le modal de tribune, pas le checkout directement, sauf les VIP
            const isBasic = !isVip && !opt.area; // Billet "générique"

            return `
                <div class="flex items-center justify-between p-4 border-b ${rowClass} detailed-ticket-row transition-colors">
                    <div class="w-3/5">
                        <h4 class="text-lg font-bold ${isVip ? 'text-yellow-500 f1-font' : 'text-white f1-font'}">${opt.name.toUpperCase()}</h4>
                        <p class="text-red-500 text-sm">${opt.days}</p>
                        <div class="flex flex-wrap mt-2">
                            ${opt.features.map(f => featuresIcon(f)).join('')}
                        </div>
                    </div>
                    <div class="w-2/5 text-right">
                        <p class="text-xl font-bold ${priceColor} f1-font">${opt.price.toLocaleString('fr-FR')} €</p>
                        <button class="select-ticket-btn mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full text-xs transition-colors f1-font" 
                                data-ticket="${opt.name}" data-gp="${gpId}" data-price="${opt.price}" data-is-basic="${isBasic}" data-is-vip="${isVip}">
                            ACHETER
                        </button>
                    </div>
                </div>
            `;
        }).join('') : '<p class="text-center text-gray-500 p-8">Aucun billet détaillé n\'est disponible actuellement pour ce Grand Prix.</p>';

        // --- Le HTML complet de la page de détail ---
        const panelHtml = `
            <div class="mb-10 relative overflow-hidden rounded-2xl shadow-2xl border-4 border-red-800/50">
                <img src="${data.image}" alt="Image du circuit" class="w-full h-96 object-cover opacity-60">
                <div class="absolute inset-0 flex flex-col justify-center items-center bg-black/50">
                    <p class="text-2xl text-red-500 f1-font mb-2">${data.date}</p>
                    <h1 class="text-6xl font-black uppercase text-white f1-font">${gpId}</h1>
                    <img src="${data.flagImage}" alt="Drapeau ${gpId}" class="mt-4 w-20 h-auto rounded shadow-xl">
                </div>
            </div>
            
            <h3 class="text-3xl font-extrabold text-white mb-6 border-l-4 border-red-600 pl-3 f1-font">PACKAGES JOURNÉE & WEEKEND</h3>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                ${optionsHtml}
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                <div class="lg:col-span-2 bg-[#181818] rounded-2xl shadow-2xl overflow-hidden">
                    <div class="p-4 bg-[#111] border-b border-gray-800 flex justify-between items-center">
                        <h4 class="text-xl font-bold text-red-600 f1-font">TRIBUNES, LOGES & PACKAGES VIP</h4>
                        <p class="text-sm text-gray-400">${data.detailedOptions.length} Options Disponibles</p>
                    </div>
                    <div class="overflow-y-auto max-h-[500px]">
                        ${detailedListHtml}
                    </div>
                </div>
                
                <div class="lg:col-span-1 bg-white p-6 rounded-2xl shadow-2xl flex flex-col items-center justify-start border-4 border-gray-800">
                    <h4 class="text-lg font-bold text-gray-900 mb-4 f1-font">${gpId} | Plan du Circuit</h4>
                    <img src="${data.circuitMap || 'https://via.placeholder.com/400x400?text=Circuit+Map'}" alt="Circuit Map" class="w-full h-auto object-contain">
                </div>
            </div>
        `;
        
        billetterieContainer.innerHTML = panelHtml;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    
    // --- 3. LOGIQUE DE RENDU DU CALENDRIER COMPLET (LISTE SEGMENTÉE) ---
    const renderCalendrierList = () => {
        let listHtml = '';
        calendrierContainer.innerHTML = '';
        
        // Grouper les GP par mois
        const months = {};
        Object.entries(GRAND_PRIX_DATA).forEach(([gpId, data]) => {
            const monthKey = data.month;
            if (!months[monthKey]) {
                months[monthKey] = [];
            }
            months[monthKey].push({ gpId, data });
        });

        // Générer le HTML par mois
        for (const [month, gps] of Object.entries(months)) {
            let monthGpHtml = '';
            
            // Titre du mois
            monthGpHtml += `<h3 class="text-3xl font-black text-red-600 f1-font mb-4 border-l-4 border-white pl-3">${month.toUpperCase()}</h3>`;
            
            // Liste des événements
            gps.sort((a, b) => a.data.round - b.data.round).forEach(({ gpId, data }) => {
                // Utilise le prix du Pass Weekend pour la liste du calendrier
                const weekendPrice = data.options.find(opt => opt.day === 'Weekend').price; 

                monthGpHtml += `
                    <div class="bg-[#181818] p-5 rounded-lg shadow-lg flex justify-between items-center mb-3 transition-all duration-300 hover:bg-[#202020] border-l-4 border-transparent hover:border-red-600">
                        <div class="flex items-center space-x-4">
                            <div class="w-20 h-20 rounded-md shadow-md" style="background-image: url('${data.imageCard.replace('400x250', '80x80')}'); background-size: cover; background-position: center; filter: brightness(0.8);"></div>
                            <div class="flex items-center space-x-3">
                                <img src="${data.flagImage}" alt="Drapeau ${gpId}" class="w-8 h-auto rounded shadow-md">
                                <div>
                                    <p class="text-sm text-gray-400 f1-font">Round ${data.round}</p>
                                    <h4 class="text-xl font-bold text-white f1-font">${data.title}</h4>
                                    <p class="text-red-500 text-sm">${data.date}</p>
                                </div>
                            </div>
                        </div>
                        <a href="#billeterie-${gpId}" data-gp-id="${gpId}" class="view-gp-btn bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full transition-colors text-sm f1-font">
                            Billets dès ${weekendPrice.toLocaleString('fr-FR')} €
                        </a>
                    </div>
                `;
            });
            listHtml += `<div class="mb-10">${monthGpHtml}</div>`;
        }
        
        calendrierContainer.innerHTML = listHtml;
    };
    
    
    // --- 4. LOGIQUE DE SÉLECTION DE TRIBUNE (Modal) ---

    const showTribuneSelection = (gpId, ticketType, price) => {
        const data = GRAND_PRIX_DATA[gpId];
        
        modalGpTitle.textContent = data.title.replace('FORMULA 1 ', '');
        modalTicketSummary.innerHTML = `Billet : <span class="font-bold text-white">${ticketType}</span> | Prix de base : <span class="font-bold text-red-500">${price.toLocaleString('fr-FR')} €</span>`;

        tribuneModal.classList.remove('hidden');
        setTimeout(() => {
            tribuneModal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95'); // Animation d'entrée
        }, 10);
        
        renderInteractiveMap(gpId, data);
    };

    const closeTribuneModal = () => {
        modalContent.classList.add('scale-95');
        tribuneModal.classList.add('opacity-0');
        setTimeout(() => {
            tribuneModal.classList.add('hidden');
        }, 300); 
    };

    // Fermeture du modal depuis les deux boutons
    closeModalBtn.addEventListener('click', closeTribuneModal);
    closeModalBtnBottom.addEventListener('click', closeTribuneModal);
    

    const renderInteractiveMap = (gpId, data) => {
        circuitMapContainer.innerHTML = '';
        tribuneListOptions.innerHTML = '';
        
        // 1. Image de la carte
        const mapHtml = `
            <img src="${data.circuitMap || 'https://via.placeholder.com/400x400?text=Plan+du+Circuit'}" alt="Plan du Circuit ${gpId}" class="w-full h-auto object-contain circuit-map-img">
        `;
        circuitMapContainer.innerHTML = mapHtml;
        
        // 2. Options de la liste des tribunes
        let listHtml = '';
        // Filtre les options VIP/Packages pour ne garder que les tribunes simples pour la sélection sur la carte
        const tribunes = data.detailedOptions.filter(opt => !/VIP|Paddock|All-Inclusive/i.test(opt.name));
        
        if (tribunes.length === 0) {
            listHtml = `<p class="text-gray-400 p-4">Aucune tribune spécifique n'est listée. Veuillez revenir aux options générales.</p>`;
        } else {
            listHtml = tribunes.map((opt, index) => {
                // Ajout d'une petite marge pour simuler la commission
                const finalPrice = opt.price + Math.round(opt.price * 0.05); 
                
                return `
                    <div class="p-3 bg-[#111] border border-gray-800 rounded-lg cursor-pointer transition-all duration-200 hover:bg-red-900/40 tribune-select-item" 
                         data-tribune-name="${opt.name}" data-gp="${gpId}" data-price="${opt.price}" data-index="${index}">
                        <h5 class="text-lg font-bold text-white f1-font">${opt.name}</h5>
                        <p class="text-sm text-red-500">${opt.days} - <span class="font-bold">${finalPrice.toLocaleString('fr-FR')} €</span></p>
                    </div>
                `;
            }).join('');
        }
        
        tribuneListOptions.innerHTML = listHtml;
        
        // 3. Gestion de l'interactivité (Sélection + Passage au Checkout)
        document.querySelectorAll('.tribune-select-item').forEach(item => {
            item.addEventListener('click', () => {
                const tribuneName = item.dataset.tribuneName;
                const price = parseInt(item.dataset.price);

                document.querySelectorAll('.tribune-select-item').forEach(i => i.classList.remove('border-red-600', 'border-2'));
                item.classList.add('border-red-600', 'border-2');
                
                closeTribuneModal(); // Ferme le modal de tribune
                showCheckout(gpId, tribuneName, price); // Ouvre le modal de paiement
            });
        });
    };
    
    // --- 5. LOGIQUE DU MODAL DE PAIEMENT/CHECKOUT ---

    const showCheckout = (gpId, ticketType, price) => {
        const data = GRAND_PRIX_DATA[gpId];
        currentTicketBasePrice = price; // Stocke le prix de base

        // Mise à jour du résumé
        checkoutSummaryTitle.textContent = `${data.title.replace('FORMULA 1 ', '')} - ${ticketType.toUpperCase()}`;
        checkoutSummaryDetails.innerHTML = `Billet : <span class="font-bold text-white">${ticketType}</span> | Date : <span class="font-bold text-white">${data.date}</span>`;
        
        // Initialisation du prix total avec 1 personne
        updateTotalPrice(1); 
        checkoutQuantity.value = 1;

        // Affichage du modal
        checkoutModal.classList.remove('hidden');
        setTimeout(() => {
            checkoutModal.classList.remove('opacity-0');
            checkoutModalContent.classList.remove('scale-95');
        }, 10);
    };

    const closeCheckoutModal = () => {
        checkoutModalContent.classList.add('scale-95');
        checkoutModal.classList.add('opacity-0');
        setTimeout(() => {
            checkoutModal.classList.add('hidden');
        }, 300); 
    };
    
    // Gestion du calcul du prix total
    const updateTotalPrice = (quantity) => {
        const total = currentTicketBasePrice * quantity;
        const fees = Math.round(total * 0.03); // Frais de service de 3%
        const finalPrice = total + fees;
        
        checkoutTotalPrice.textContent = `${finalPrice.toLocaleString('fr-FR')} €`;
    };

    // Écouteur sur la quantité
    checkoutQuantity.addEventListener('input', (e) => {
        let quantity = parseInt(e.target.value);
        if (isNaN(quantity) || quantity < 1) {
            quantity = 1;
        }
        e.target.value = quantity;
        updateTotalPrice(quantity);
    });

    // Clic sur le bouton de fermeture
    closeCheckoutBtn.addEventListener('click', closeCheckoutModal);

    // Soumission du formulaire (Simulation)
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulation de l'étape 3 : Confirmation
        const quantity = checkoutQuantity.value;
        const total = checkoutTotalPrice.textContent;
        
        alert(`Félicitations ! Votre réservation pour ${quantity} billet(s) a été confirmée. Montant payé : ${total}. Un e-mail de confirmation a été envoyé !`);
        closeCheckoutModal();
        
        // On pourrait réinitialiser le formulaire ici si besoin
        checkoutForm.reset();
    });

    
    // --- 6. CONNEXION DE TOUTES LES ACTIONS CLICS (Écouteur global) ---
    
    document.body.addEventListener('click', (e) => {
        
        // 1. Gérer le clic pour voir les détails du GP (depuis la GRILLE ou le CALENDRIER)
        let gpBtn = e.target.closest('.view-gp-btn');

        if (gpBtn) {
            e.preventDefault();
            const gpId = gpBtn.dataset.gpId;
            history.pushState(null, '', `#billeterie-${gpId}`);
            showPage('billeterie');
            renderTicketPanel(gpId); // <-- Charge la page de détail
            return;
        }
        
        // 2. Gérer le clic sur le bouton de sélection de billet (depuis la page DÉTAIL)
        if (e.target.classList.contains('select-ticket-btn')) {
             e.preventDefault();
             const type = e.target.dataset.ticket;
             const gp = e.target.dataset.gp;
             const price = parseInt(e.target.dataset.price);
             const isBasic = e.target.dataset.isBasic === 'true'; // Pass weekend/journée
             const isVip = e.target.dataset.isVip === 'true'; // Packages VIP
             
             // Les billets Pass Week-end/Journée ou les packages VIP ouvrent directement le Checkout
             if (isBasic || isVip) {
                 showCheckout(gp, type, price);
                 return;
             }
             
             // Les billets "Tribune" ouvrent le modal de sélection de tribune/plan
             showTribuneSelection(gp, type, price);
        }
    });

    // --- LOGIQUE FAQ ACCORDÉON ---
    const faqToggles = document.querySelectorAll('.faq-toggle');
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            const icon = toggle.querySelector('span:last-child');
            const isOpen = content.classList.contains('open');
            
            // Ferme les autres FAQ ouvertes
            faqToggles.forEach(otherToggle => {
                const otherContent = otherToggle.nextElementSibling;
                const otherIcon = otherToggle.querySelector('span:last-child');
                if (otherToggle !== toggle && otherContent.classList.contains('open')) {
                    otherContent.classList.remove('open');
                    otherContent.style.maxHeight = '0';
                    otherIcon.textContent = '+';
                }
            });

            // Ouvre ou ferme l'élément actuel
            if (isOpen) {
                content.classList.remove('open');
                content.style.maxHeight = '0';
                icon.textContent = '+'; 
            } else {
                content.classList.add('open');
                content.style.maxHeight = content.scrollHeight + 50 + 'px'; 
                icon.textContent = '−';
            }
        });
    });

    // --- CHARGEMENT INITIAL & Gestion du Hash ---
    const loadInitialState = () => {
        const hash = window.location.hash.substring(1);
        let initialPage = 'accueil';
    
        if (hash.startsWith('billeterie-')) {
            const gpId = hash.replace('billeterie-', '');
            showPage('billeterie');
            renderTicketPanel(gpId);
        } else if (hash === 'billeterie') {
             showPage('billeterie');
             renderCalendrierGrid();
        } else if (hash) {
            initialPage = hash;
            showPage(initialPage);
        } else {
            showPage(initialPage);
        }
    };
    
    loadInitialState();
    window.addEventListener('hashchange', loadInitialState);
// Données simulées pour les Grands Prix
const grandsPrix = [
    { id: 'Monaco', name: 'Grand Prix de Monaco', date: '24 Mai 2026', price: 450, color: 'bg-yellow-500' },
    { id: 'France', name: 'Grand Prix de France', date: '28 Juin 2026', price: 180, color: 'bg-blue-600' },
    { id: 'Belgium', name: 'GP de Belgique - Spa', date: '30 Août 2026', price: 220, color: 'bg-green-600' }
];

let currentGP = null;

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderGPList();
    initCheckoutLogic();
});

// 1. GESTION DE LA NAVIGATION (SPA)
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const sections = document.querySelectorAll('.page-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            
            // Update UI
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(target).classList.add('active');
            
            // Update Active Link Style
            navLinks.forEach(l => l.classList.remove('text-red-500'));
            link.classList.add('text-red-500');

            // Fermer menu mobile si ouvert
            document.getElementById('mobile-menu').classList.add('-translate-y-full', 'opacity-0');
        });
    });

    // Menu Mobile Toggle
    document.getElementById('menu-toggle').addEventListener('click', () => {
        const menu = document.getElementById('mobile-menu');
        menu.classList.toggle('-translate-y-full');
        menu.classList.toggle('opacity-0');
    });
}

// 2. AFFICHAGE DES BILLETS
function renderGPList() {
    const container = document.getElementById('billetterie-detail-container');
    container.className = "grid grid-cols-1 md:grid-cols-3 gap-6";

    grandsPrix.forEach(gp => {
        const card = document.createElement('div');
        card.className = "gp-card p-6 rounded-2xl flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start mb-4">
                    <span class="text-xs font-bold px-2 py-1 bg-red-600 rounded">2026</span>
                    <span class="text-gray-400 text-sm">${gp.date}</span>
                </div>
                <h3 class="text-2xl font-black f1-font mb-2">${gp.id.toUpperCase()}</h3>
                <p class="text-gray-400 mb-4">Circuit de légende</p>
            </div>
            <div class="mt-4 border-t border-gray-800 pt-4">
                <p class="text-sm text-gray-500">À partir de</p>
                <p class="text-2xl font-bold text-white">${gp.price} €</p>
                <button onclick="openCheckout('${gp.id}')" class="w-full mt-4 bg-white text-black hover:bg-red-600 hover:text-white font-bold py-2 rounded-lg transition-all f1-font led-red">
                    RÉSERVER
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// 3. LOGIQUE DE PAIEMENT (L'étape qui te manquait)
function openCheckout(gpId) {
    currentGP = grandsPrix.find(g => g.id === gpId);
    const modal = document.getElementById('checkout-modal');
    
    // Remplir le résumé
    document.getElementById('checkout-summary-title').innerText = currentGP.name;
    document.getElementById('checkout-summary-details').innerText = `Date: ${currentGP.date} | Emplacement: Tribune Standard`;
    
    // Reset form steps
    showStep(1);
    
    modal.classList.remove('hidden');
    setTimeout(() => modal.classList.add('opacity-100'), 10);
}

function showStep(stepNumber) {
    // Masquer toutes les étapes
    document.querySelectorAll('.checkout-step').forEach(step => step.classList.add('hidden'));
    // Afficher l'étape active
    document.getElementById(`checkout-step-${stepNumber}`).classList.remove('hidden');
    
    // Update Progress Bar (Cercles LED)
    document.querySelectorAll('.step-circle').forEach((circle, index) => {
        if (index + 1 <= stepNumber) {
            circle.classList.add('active');
        } else {
            circle.classList.remove('active');
        }
    });

    // Calcul du prix total à l'étape 2
    if (stepNumber === 2) {
        const qty = document.getElementById('checkout-quantity').value;
        const total = qty * currentGP.price;
        document.getElementById('checkout-total-price').innerText = `${total} €`;
    }
}

function initCheckoutLogic() {
    const nextBtn = document.getElementById('next-step-btn');
    const modal = document.getElementById('checkout-modal');
    const form = document.getElementById('checkout-form');

    // Bouton Étape Suivante
    nextBtn.addEventListener('click', () => {
        // Validation basique avant de passer à l'étape 2
        const email = document.getElementById('checkout-email').value;
        if(email.includes('@')) {
            showStep(2);
        } else {
            alert('Veuillez entrer un email valide');
        }
    });

    // Fermeture Modal
    document.getElementById('close-checkout-btn').addEventListener('click', () => {
        modal.classList.remove('opacity-100');
        setTimeout(() => modal.classList.add('hidden'), 300);
    });

    // Soumission finale (Paiement)
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        btn.innerText = "TRAITEMENT EN COURS...";
        btn.disabled = true;

        // Simulation de succès
        setTimeout(() => {
            alert('🏁 Paiement Confirmé ! Vos billets pour ' + currentGP.name + ' ont été envoyés par email.');
            location.reload(); 
        }, 2000);
    });
}
});