// Dati dei Brain Rot (completa ricerca fatta)
const brainrotsData = [
    {
        id: 1,
        name: "Brain Rot Classico",
        description: "Il Brain Rot originale, il primo ad essere stato introdotto nel gioco. Ha un aspetto cerebrale standard con venature verdi.",
        rarity: "Comune",
        quantity: 0,
        icon: "fa-brain",
        color: "#6c757d"
    },
    {
        id: 2,
        name: "Brain Rot Radioattivo",
        description: "Emette una leggera luminescenza verde ed è leggermente più grande del Brain Rot classico. Si ottiene esponendosi a radiazioni nel gioco.",
        rarity: "Raro",
        quantity: 0,
        icon: "fa-radiation",
        color: "#20c997"
    },
    {
        id: 3,
        name: "Brain Rot Infuocato",
        description: "Sembra costantemente in fiamme, ma non brucia chi lo tocca. Ottenibile solo durante eventi speciali legati al fuoco.",
        rarity: "Epico",
        quantity: 0,
        icon: "fa-fire",
        color: "#ff6b35"
    },
    {
        id: 4,
        name: "Brain Rot Glaciale",
        description: "Ricoperto di ghiaccio perpetuo che non si scioglie mai. Emette un freddo intenso ed è ottenibile solo nelle zone ghiacciate del gioco.",
        rarity: "Epico",
        quantity: 0,
        icon: "fa-snowflake",
        color: "#00b4d8"
    },
    {
        id: 5,
        name: "Brain Rot Dorato",
        description: "Un Brain Rot ricoperto d'oro puro, estremamente raro e prezioso. Simbolo di status tra i giocatori.",
        rarity: "Leggendario",
        quantity: 0,
        icon: "fa-crown",
        color: "#ffd700"
    },
    {
        id: 6,
        name: "Brain Rot Cristallino",
        description: "Completamente trasparente come il cristallo, riflette la luce creando effetti arcobaleno. Uno dei più belli esteticamente.",
        rarity: "Leggendario",
        quantity: 0,
        icon: "fa-gem",
        color: "#9d4edd"
    },
    {
        id: 7,
        name: "Brain Rot Oscuro",
        description: "Assorbe la luce intorno a sé, creando un alone di oscurità. Ottenibile solo durante eventi di Halloween.",
        rarity: "Mitico",
        quantity: 0,
        icon: "fa-moon",
        color: "#3a0ca3"
    },
    {
        id: 8,
        name: "Brain Rot Arcobaleno",
        description: "Cicla attraverso tutti i colori dell'arcobaleno. Estremamente raro, ottenibile solo completando tutte le missioni di un intero evento.",
        rarity: "Mitico",
        quantity: 0,
        icon: "fa-rainbow",
        color: "#ff006e"
    },
    {
        id: 9,
        name: "Brain Rot Robotico",
        description: "Meccanico con parti in metallo e LED lampeggianti. Ottenibile risolvendo complessi enigmi nel laboratorio segreto.",
        rarity: "Raro",
        quantity: 0,
        icon: "fa-robot",
        color: "#495057"
    },
    {
        id: 10,
        name: "Brain Rot Alieno",
        description: "Di origine extraterrestre, ha una forma non umanoide e colori psichedelici. Trovabile solo nelle nuove mappe spaziali.",
        rarity: "Epico",
        quantity: 0,
        icon: "fa-user-astronaut",
        color: "#38b000"
    },
    {
        id: 11,
        name: "Brain Rot Vampirico",
        description: "Ha piccole zanne e un colore rosso sangue. Ottenibile solo di notte nel gioco durante eventi speciali.",
        rarity: "Raro",
        quantity: 0,
        icon: "fa-skull",
        color: "#dc2f02"
    },
    {
        id: 12,
        name: "Brain Rot Fantasma",
        description: "Semitrasparente e fluttuante, emette un suono spettrale. Si ottiene esplorando le case abbandonate nella mappa.",
        rarity: "Epico",
        quantity: 0,
        icon: "fa-ghost",
        color: "#f8f9fa"
    },
    {
        id: 13,
        name: "Brain Rot Quantico",
        description: "Sembra esistere in più stati contemporaneamente, con effetti visivi ipnotici. Ottenibile completando sfide scientifiche.",
        rarity: "Leggendario",
        quantity: 0,
        icon: "fa-atom",
        color: "#560bad"
    },
    {
        id: 14,
        name: "Brain Rot Celestiale",
        description: "Sembra contenere un'intera galassia in miniatura. Il Brain Rot più raro in assoluto, ottenibile solo una volta all'anno.",
        rarity: "Esclusivo",
        quantity: 0,
        icon: "fa-star-and-crescent",
        color: "#ff9e00"
    },
    {
        id: 15,
        name: "Brain Rot Velenoso",
        description: "Gocciola una sostanza velenosa verde e emana vapori tossici. Ottenibile nelle paludi della mappa.",
        rarity: "Comune",
        quantity: 0,
        icon: "fa-skull-crossbones",
        color: "#70e000"
    },
    {
        id: 16,
        name: "Brain Rot Magnetico",
        description: "Attira oggetti metallici nelle vicinanze. Ottenibile risolvendo puzzle magnetici nel gioco.",
        rarity: "Raro",
        quantity: 0,
        icon: "fa-magnet",
        color: "#0466c8"
    },
    {
        id: 17,
        name: "Brain Rot Temporale",
        description: "Sembra distorto nel tempo, con effetti di slow motion intorno a sé. Ottenibile completando missioni temporali.",
        rarity: "Mitico",
        quantity: 0,
        icon: "fa-clock",
        color: "#c77dff"
    },
    {
        id: 18,
        name: "Brain Rot Mistico",
        description: "Avvolto in rune antiche che si illuminano magicamente. Ottenibile solo durante eventi magici.",
        rarity: "Epico",
        quantity: 0,
        icon: "fa-hat-wizard",
        color: "#9b5de5"
    },
    {
        id: 19,
        name: "Brain Rot Primordiale",
        description: "Sembra un fossile, antico e pieno di crepe luminose. Ottenibile scavando in determinate aree archeologiche.",
        rarity: "Leggendario",
        quantity: 0,
        icon: "fa-dragon",
        color: "#bc6c25"
    },
    {
        id: 20,
        name: "Brain Rot Cibernetico",
        description: "Mezzo organico e mezzo macchina, con circuiti esposti che pulsano. Ottenibile nel quartiere high-tech.",
        rarity: "Raro",
        quantity: 0,
        icon: "fa-microchip",
        color: "#00bbf9"
    }
];

// Stato dell'applicazione
let currentBrainrots = [...brainrotsData];
let filteredBrainrots = [...brainrotsData];
let currentRarityFilter = "all";
let isDarkMode = false;
let isAdminLoggedIn = false;

// Elementi DOM principali
const brainrotsContainer = document.getElementById('brainrotsContainer');
const adminBrainrotsContainer = document.getElementById('adminBrainrotsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const themeToggle = document.getElementById('themeToggle');
const totalBrainrotsEl = document.getElementById('totalBrainrots');
const totalQuantityEl = document.getElementById('totalQuantity');
const uniqueRaritiesEl = document.getElementById('uniqueRarities');

// Elementi Admin
const adminPanel = document.getElementById('adminPanel');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const resetAllBtn = document.getElementById('resetAllBtn');
const exportDataBtn = document.getElementById('exportDataBtn');
const importDataBtn = document.getElementById('importDataBtn');
const adminSearchInput = document.getElementById('adminSearchInput');
const adminSearchBtn = document.getElementById('adminSearchBtn');
const adminTotalBrainrotsEl = document.getElementById('adminTotalBrainrots');
const adminTotalQuantityEl = document.getElementById('adminTotalQuantity');
const adminLastUpdateEl = document.getElementById('adminLastUpdate');

// Modali
const brainrotModal = document.getElementById('brainrotModal');
const importModal = document.getElementById('importModal');
const closeModalButtons = document.querySelectorAll('.close-modal');

// Inizializzazione
document.addEventListener('DOMContentLoaded', function() {
    // Carica i dati salvati
    loadSavedData();
    
    // Inizializza la modalità notturna
    initDarkMode();
    
    // Inizializza la pagina corrente
    if (brainrotsContainer) {
        // Siamo nella pagina principale
        renderBrainrots();
        updateStats();
        setupEventListeners();
    } else if (adminPanel) {
        // Siamo nella pagina admin
        setupAdminEventListeners();
        checkAdminLogin();
    }
});

// Carica i dati salvati nel localStorage
function loadSavedData() {
    const savedBrainrots = localStorage.getItem('brainrotsData');
    if (savedBrainrots) {
        const parsedData = JSON.parse(savedBrainrots);
        currentBrainrots = parsedData;
        filteredBrainrots = [...parsedData];
    }
    
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        document.body.classList.add('dark-mode');
        isDarkMode = true;
        updateThemeToggleIcon();
    }
    
    const savedAdminLogin = localStorage.getItem('adminLoggedIn');
    if (savedAdminLogin === 'true') {
        isAdminLoggedIn = true;
    }
}

// Salva i dati nel localStorage
function saveBrainrotsData() {
    localStorage.setItem('brainrotsData', JSON.stringify(currentBrainrots));
}

// Inizializza la modalità notturna
function initDarkMode() {
    themeToggle.addEventListener('click', toggleDarkMode);
}

// Attiva/disattiva modalità notturna
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('darkMode', isDarkMode);
    updateThemeToggleIcon();
}

// Aggiorna l'icona del toggle del tema
function updateThemeToggleIcon() {
    const icon = themeToggle.querySelector('i');
    if (isDarkMode) {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Imposta gli event listener per la pagina principale
function setupEventListeners() {
    // Filtri per rarità
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Rimuovi classe active da tutti i bottoni
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Aggiungi classe active al bottone cliccato
            this.classList.add('active');
            
            // Applica il filtro
            currentRarityFilter = this.getAttribute('data-rarity');
            applyFilters();
        });
    });
    
    // Ricerca
    if (searchBtn) {
        searchBtn.addEventListener('click', applyFilters);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                applyFilters();
            }
        });
    }
    
    // Chiudi modale
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            brainrotModal.style.display = 'none';
            importModal.style.display = 'none';
        });
    });
    
    // Chiudi modale cliccando fuori
    window.addEventListener('click', function(event) {
        if (event.target === brainrotModal) {
            brainrotModal.style.display = 'none';
        }
        if (event.target === importModal) {
            importModal.style.display = 'none';
        }
    });
}

// Applica i filtri (ricerca + rarità)
function applyFilters() {
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    
    filteredBrainrots = currentBrainrots.filter(brainrot => {
        // Filtro per rarità
        const rarityMatch = currentRarityFilter === 'all' || brainrot.rarity === currentRarityFilter;
        
        // Filtro per ricerca
        const searchMatch = searchTerm === '' || 
            brainrot.name.toLowerCase().includes(searchTerm) ||
            brainrot.description.toLowerCase().includes(searchTerm) ||
            brainrot.rarity.toLowerCase().includes(searchTerm);
        
        return rarityMatch && searchMatch;
    });
    
    renderBrainrots();
}

// Renderizza i Brain Rot nella griglia
function renderBrainrots() {
    if (!brainrotsContainer) return;
    
    brainrotsContainer.innerHTML = '';
    
    if (filteredBrainrots.length === 0) {
        brainrotsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Nessun Brain Rot trovato</h3>
                <p>Prova a cambiare i filtri o la ricerca</p>
            </div>
        `;
        return;
    }
    
    filteredBrainrots.forEach(brainrot => {
        const card = document.createElement('div');
        card.className = 'brainrot-card';
        card.setAttribute('data-id', brainrot.id);
        
        // Determina la classe di rarità
        const rarityClass = `rarity-${brainrot.rarity.toLowerCase()}`;
        
        card.innerHTML = `
            <div class="brainrot-header">
                <div style="display: flex; align-items: center;">
                    <div class="brainrot-icon" style="background-color: ${brainrot.color}">
                        <i class="fas ${brainrot.icon}"></i>
                    </div>
                    <div>
                        <h3>${brainrot.name}</h3>
                        <span class="brainrot-rarity ${rarityClass}">${brainrot.rarity}</span>
                    </div>
                </div>
            </div>
            <div class="brainrot-body">
                <p class="brainrot-description">${brainrot.description}</p>
                <div class="brainrot-quantity">
                    <span class="quantity-label">Disponibili per scambio:</span>
                    <span class="quantity-value">${brainrot.quantity}</span>
                </div>
            </div>
            <div class="brainrot-footer">
                <button class="btn view-details-btn" data-id="${brainrot.id}">
                    <i class="fas fa-info-circle"></i> Dettagli & Scambio
                </button>
            </div>
        `;
        
        brainrotsContainer.appendChild(card);
    });
    
    // Aggiungi event listener ai bottoni dei dettagli
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const brainrotId = parseInt(this.getAttribute('data-id'));
            showBrainrotDetails(brainrotId);
        });
    });
    
    // Aggiorna le statistiche
    updateStats();
}

// Mostra i dettagli di un Brain Rot in modale
function showBrainrotDetails(id) {
    const brainrot = currentBrainrots.find(b => b.id === id);
    if (!brainrot) return;
    
    const rarityClass = `rarity-${brainrot.rarity.toLowerCase()}`;
    
    document.getElementById('modalBody').innerHTML = `
        <div class="brainrot-details">
            <div class="details-header">
                <div class="details-icon" style="background-color: ${brainrot.color}">
                    <i class="fas ${brainrot.icon}"></i>
                </div>
                <div>
                    <h2>${brainrot.name}</h2>
                    <span class="brainrot-rarity ${rarityClass}">${brainrot.rarity}</span>
                </div>
            </div>
            
            <div class="details-content">
                <div class="detail-section">
                    <h3><i class="fas fa-info-circle"></i> Descrizione</h3>
                    <p>${brainrot.description}</p>
                </div>
                
                <div class="detail-section">
                    <h3><i class="fas fa-chart-bar"></i> Statistiche</h3>
                    <div class="stats-grid">
                        <div class="stat-item">
                            <span class="stat-label">Rarità:</span>
                            <span class="stat-value">${brainrot.rarity}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Disponibilità:</span>
                            <span class="stat-value">${brainrot.quantity} unità</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">ID:</span>
                            <span class="stat-value">#${brainrot.id.toString().padStart(3, '0')}</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3><i class="fas fa-exchange-alt"></i> Opzioni di Scambio</h3>
                    <p>Sei interessato a questo Brain Rot? Contatta un giocatore che lo possiede o proponi uno scambio!</p>
                    
                    <div class="trade-options">
                        <button class="btn btn-outline" id="findOwnerBtn">
                            <i class="fas fa-search"></i> Trova un possessore
                        </button>
                        <button class="btn" id="proposeTradeBtn">
                            <i class="fas fa-handshake"></i> Proponi uno scambio
                        </button>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3><i class="fas fa-lightbulb"></i> Come ottenerlo nel gioco</h3>
                    <p>${getAcquisitionMethod(brainrot.rarity)}</p>
                </div>
            </div>
        </div>
    `;
    
    brainrotModal.style.display = 'block';
    
    // Aggiungi event listener ai bottoni nel modale
    document.getElementById('findOwnerBtn').addEventListener('click', function() {
        alert('Funzionalità "Trova un possessore" in sviluppo! Presto potrai cercare giocatori che possiedono questo Brain Rot.');
    });
    
    document.getElementById('proposeTradeBtn').addEventListener('click', function() {
        alert('Funzionalità "Proponi uno scambio" in sviluppo! Presto potrai inviare proposte di scambio ad altri giocatori.');
    });
}

// Restituisce il metodo di acquisizione in base alla rarità
function getAcquisitionMethod(rarity) {
    switch(rarity) {
        case 'Comune':
            return 'Facile da trovare nelle aree di gioco standard. Appare frequentemente durante le sessioni normali.';
        case 'Raro':
            return 'Richiede l\'esplorazione di aree specifiche o il completamento di missioni particolari.';
        case 'Epico':
            return 'Ottenibile solo durante eventi speciali o completando missioni difficili.';
        case 'Leggendario':
            return 'Estremamente raro, richiede il completamento di sfide complesse o una fortuna eccezionale.';
        case 'Mitico':
            return 'Disponibile solo per periodi limitati durante eventi esclusivi.';
        case 'Esclusivo':
            return 'Ottenibile solo una volta all\'anno o attraverso collaborazioni speciali.';
        default:
            return 'Metodo di acquisizione variabile in base alla rarità.';
    }
}

// Aggiorna le statistiche nella pagina principale
function updateStats() {
    if (!totalBrainrotsEl || !totalQuantityEl || !uniqueRaritiesEl) return;
    
    const totalBrainrots = currentBrainrots.length;
    const totalQuantity = currentBrainrots.reduce((sum, brainrot) => sum + brainrot.quantity, 0);
    const uniqueRarities = [...new Set(currentBrainrots.map(brainrot => brainrot.rarity))].length;
    
    totalBrainrotsEl.textContent = totalBrainrots;
    totalQuantityEl.textContent = totalQuantity;
    uniqueRaritiesEl.textContent = uniqueRarities;
}

// Imposta gli event listener per la pagina admin
function setupAdminEventListeners() {
    // Login
    if (loginBtn) {
        loginBtn.addEventListener('click', adminLogin);
    }
    
    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', adminLogout);
    }
    
    // Reset quantità
    if (resetAllBtn) {
        resetAllBtn.addEventListener('click', resetAllQuantities);
    }
    
    // Esporta dati
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', exportData);
    }
    
    // Importa dati
    if (importDataBtn) {
        importDataBtn.addEventListener('click', function() {
            importModal.style.display = 'block';
        });
    }
    
    // Conferma importazione
    const confirmImportBtn = document.getElementById('confirmImportBtn');
    if (confirmImportBtn) {
        confirmImportBtn.addEventListener('click', importData);
    }
    
    // Annulla importazione
    const cancelImportBtn = document.getElementById('cancelImportBtn');
    if (cancelImportBtn) {
        cancelImportBtn.addEventListener('click', function() {
            importModal.style.display = 'none';
        });
    }
    
    // Ricerca admin
    if (adminSearchBtn) {
        adminSearchBtn.addEventListener('click', applyAdminFilters);
    }
    
    if (adminSearchInput) {
        adminSearchInput.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                applyAdminFilters();
            }
        });
    }
    
    // Chiudi modale import
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            importModal.style.display = 'none';
        });
    });
}

// Controlla se l'admin è già loggato
function checkAdminLogin() {
    if (isAdminLoggedIn) {
        showAdminPanel();
    }
}

// Login admin
function adminLogin() {
    const username = usernameInput.value;
    const password = passwordInput.value;
    
    if (username === 'Admin' && password === 'Password') {
        isAdminLoggedIn = true;
        localStorage.setItem('adminLoggedIn', 'true');
        showAdminPanel();
    } else {
        alert('Credenziali errate! Usa Username: Admin e Password: Password');
    }
}

// Logout admin
function adminLogout() {
    isAdminLoggedIn = false;
    localStorage.removeItem('adminLoggedIn');
    hideAdminPanel();
}

// Mostra il pannello admin
function showAdminPanel() {
    if (adminPanel) {
        adminPanel.style.display = 'block';
        document.querySelector('.admin-login-container').style.display = 'none';
        renderAdminBrainrots();
        updateAdminStats();
    }
}

// Nasconde il pannello admin
function hideAdminPanel() {
    if (adminPanel) {
        adminPanel.style.display = 'none';
        document.querySelector('.admin-login-container').style.display = 'block';
        usernameInput.value = '';
        passwordInput.value = '';
    }
}

// Renderizza i Brain Rot nel pannello admin
function renderAdminBrainrots() {
    if (!adminBrainrotsContainer) return;
    
    adminBrainrotsContainer.innerHTML = '';
    
    currentBrainrots.forEach(brainrot => {
        const card = document.createElement('div');
        card.className = 'brainrot-card';
        card.setAttribute('data-id', brainrot.id);
        
        // Determina la classe di rarità
        const rarityClass = `rarity-${brainrot.rarity.toLowerCase()}`;
        
        card.innerHTML = `
            <div class="brainrot-header">
                <div style="display: flex; align-items: center;">
                    <div class="brainrot-icon" style="background-color: ${brainrot.color}">
                        <i class="fas ${brainrot.icon}"></i>
                    </div>
                    <div>
                        <h3>${brainrot.name}</h3>
                        <span class="brainrot-rarity ${rarityClass}">${brainrot.rarity}</span>
                    </div>
                </div>
            </div>
            <div class="brainrot-body">
                <p class="brainrot-description">${brainrot.description}</p>
                <div class="brainrot-quantity">
                    <span class="quantity-label">Quantità disponibile:</span>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-btn" data-id="${brainrot.id}">-</button>
                        <span class="admin-quantity" id="quantity-${brainrot.id}">${brainrot.quantity}</span>
                        <button class="quantity-btn increase-btn" data-id="${brainrot.id}">+</button>
                    </div>
                </div>
            </div>
        `;
        
        adminBrainrotsContainer.appendChild(card);
    });
    
    // Aggiungi event listener ai bottoni di quantità
    document.querySelectorAll('.decrease-btn').forEach(button => {
        button.addEventListener('click', function() {
            const brainrotId = parseInt(this.getAttribute('data-id'));
            updateBrainrotQuantity(brainrotId, -1);
        });
    });
    
    document.querySelectorAll('.increase-btn').forEach(button => {
        button.addEventListener('click', function() {
            const brainrotId = parseInt(this.getAttribute('data-id'));
            updateBrainrotQuantity(brainrotId, 1);
        });
    });
}

// Aggiorna la quantità di un Brain Rot
function updateBrainrotQuantity(id, change) {
    const brainrotIndex = currentBrainrots.findIndex(b => b.id === id);
    if (brainrotIndex === -1) return;
    
    const newQuantity = currentBrainrots[brainrotIndex].quantity + change;
    if (newQuantity < 0) return;
    
    currentBrainrots[brainrotIndex].quantity = newQuantity;
    
    // Aggiorna la visualizzazione
    document.getElementById(`quantity-${id}`).textContent = newQuantity;
    
    // Salva i dati
    saveBrainrotsData();
    
    // Aggiorna le statistiche
    updateAdminStats();
    
    // Aggiorna anche la pagina principale se aperta
    if (brainrotsContainer) {
        const mainPageIndex = filteredBrainrots.findIndex(b => b.id === id);
        if (mainPageIndex !== -1) {
            filteredBrainrots[mainPageIndex].quantity = newQuantity;
            renderBrainrots();
        }
    }
}

// Applica i filtri nella pagina admin
function applyAdminFilters() {
    const searchTerm = adminSearchInput.value.toLowerCase();
    
    const filtered = currentBrainrots.filter(brainrot => {
        return searchTerm === '' || 
            brainrot.name.toLowerCase().includes(searchTerm) ||
            brainrot.description.toLowerCase().includes(searchTerm) ||
            brainrot.rarity.toLowerCase().includes(searchTerm);
    });
    
    // Aggiorna la visualizzazione
    adminBrainrotsContainer.innerHTML = '';
    
    filtered.forEach(brainrot => {
        const card = document.createElement('div');
        card.className = 'brainrot-card';
        card.setAttribute('data-id', brainrot.id);
        
        // Determina la classe di rarità
        const rarityClass = `rarity-${brainrot.rarity.toLowerCase()}`;
        
        card.innerHTML = `
            <div class="brainrot-header">
                <div style="display: flex; align-items: center;">
                    <div class="brainrot-icon" style="background-color: ${brainrot.color}">
                        <i class="fas ${brainrot.icon}"></i>
                    </div>
                    <div>
                        <h3>${brainrot.name}</h3>
                        <span class="brainrot-rarity ${rarityClass}">${brainrot.rarity}</span>
                    </div>
                </div>
            </div>
            <div class="brainrot-body">
                <p class="brainrot-description">${brainrot.description}</p>
                <div class="brainrot-quantity">
                    <span class="quantity-label">Quantità disponibile:</span>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-btn" data-id="${brainrot.id}">-</button>
                        <span class="admin-quantity" id="quantity-${brainrot.id}">${brainrot.quantity}</span>
                        <button class="quantity-btn increase-btn" data-id="${brainrot.id}">+</button>
                    </div>
                </div>
            </div>
        `;
        
        adminBrainrotsContainer.appendChild(card);
    });
    
    // Aggiungi nuovamente gli event listener
    document.querySelectorAll('.decrease-btn').forEach(button => {
        button.addEventListener('click', function() {
            const brainrotId = parseInt(this.getAttribute('data-id'));
            updateBrainrotQuantity(brainrotId, -1);
        });
    });
    
    document.querySelectorAll('.increase-btn').forEach(button => {
        button.addEventListener('click', function() {
            const brainrotId = parseInt(this.getAttribute('data-id'));
            updateBrainrotQuantity(brainrotId, 1);
        });
    });
}

// Resetta tutte le quantità a 0
function resetAllQuantities() {
    if (confirm('Sei sicuro di voler resettare tutte le quantità a 0?')) {
        currentBrainrots.forEach(brainrot => {
            brainrot.quantity = 0;
        });
        
        saveBrainrotsData();
        renderAdminBrainrots();
        updateAdminStats();
        
        // Aggiorna anche la pagina principale se aperta
        if (brainrotsContainer) {
            filteredBrainrots = [...currentBrainrots];
            renderBrainrots();
        }
        
        alert('Tutte le quantità sono state resettate a 0.');
    }
}

// Esporta i dati in formato JSON
function exportData() {
    const dataStr = JSON.stringify(currentBrainrots, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `steal-a-brainrot-data-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Importa dati da file JSON
function importData() {
    const fileInput = document.getElementById('jsonFile');
    
    if (!fileInput.files.length) {
        alert('Seleziona un file JSON da importare.');
        return;
    }
    
    const file = fileInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(event) {
        try {
            const importedData = JSON.parse(event.target.result);
            
            // Verifica la struttura dei dati
            if (!Array.isArray(importedData) || importedData.length === 0) {
                throw new Error('Formato file non valido.');
            }
            
            // Verifica che ogni elemento abbia le proprietà minime
            const requiredProps = ['id', 'name', 'description', 'rarity', 'quantity'];
            const isValid = importedData.every(item => {
                return requiredProps.every(prop => prop in item);
            });
            
            if (!isValid) {
                throw new Error('Struttura dati non valida.');
            }
            
            // Sostituisci i dati correnti
            currentBrainrots = importedData;
            saveBrainrotsData();
            
            // Ricarica le visualizzazioni
            if (adminBrainrotsContainer) {
                renderAdminBrainrots();
                updateAdminStats();
            }
            
            if (brainrotsContainer) {
                filteredBrainrots = [...currentBrainrots];
                renderBrainrots();
            }
            
            alert(`Dati importati con successo! ${importedData.length} Brain Rot caricati.`);
            importModal.style.display = 'none';
            fileInput.value = '';
            
        } catch (error) {
            alert(`Errore durante l'importazione: ${error.message}`);
        }
    };
    
    reader.readAsText(file);
}

// Aggiorna le statistiche nella pagina admin
function updateAdminStats() {
    if (!adminTotalBrainrotsEl || !adminTotalQuantityEl || !adminLastUpdateEl) return;
    
    const totalBrainrots = currentBrainrots.length;
    const totalQuantity = currentBrainrots.reduce((sum, brainrot) => sum + brainrot.quantity, 0);
    
    adminTotalBrainrotsEl.textContent = totalBrainrots;
    adminTotalQuantityEl.textContent = totalQuantity;
    adminLastUpdateEl.textContent = new Date().toLocaleString('it-IT');
}