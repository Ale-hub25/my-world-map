const translations = {
    it: {
        searchPlaceholder: "🔍 Cerca città o luogo...",
        filterTitle: "🏷️ Filtra Categoria ▾",
        catAll: "Tutti i Pin", catFav: "⭐ Preferiti", catHome: "🏠 Casa", catWork: "💼 Lavoro / Ufficio",
        catAirports: "✈️ Aeroporti / Viaggi", catFood: "🍽️ Ristoranti & Cibo", catCoffee: "☕ Bar & Caffè",
        catNature: "🌲 Natura & Parchi", catBeach: "🏖️ Spiaggia & Mare", catCulture: "🏛️ Cultura & Monumenti",
        
        titleGps: "La mia Posizione", titleStyle: "Stile Mappa", titleAddPin: "Aggiungi Pin", titleSettings: "Impostazioni", titleProfile: "Profilo Utente",

        pickerText: "Sposta la mappa per posizionare il pin", confirm: "Conferma Posizione", cancel: "Annulla",
        newPinTitle: "Nuovo Pin", editPinTitle: "Modifica Pin", lblPlaceName: "Nome Luogo",
        lblSelectCategory: "Seleziona Categoria / Emoji", lblCustomEmoji: "Oppure Emoji Personalizzata",
        lblTags: "Tag (separati da virgola)", lblUploadPhoto: "Carica Foto", dropPhotoText: "Trascina qui un'immagine o sfoglia",
        lblNotes: "Note / Ricordi", btnSavePin: "Salva Pin", btnClose: "Chiudi", 
        lblPinDate: "Data / Anno (opzionale)",
        phPinDate: "Es. 2000 o 05/2000",
        
        lblFlyAirport: "✈️ Vola verso un altro Aeroporto conosciuto:",
        selectDestination: "Seleziona destinazione...", btnFly: "Vola ✈️", 
        noNotes: "Nessuna nota presente.", btnEdit: "✏️ Modifica", btnMove: "📍 Sposta", btnDelete: "🗑️ Elimina", 
        
        settingsTitle: "⚙️ Impostazioni",
        helpTitle: "📖 Guida e Istruzioni d'Uso",
        helpSec1Title: "🔍 Ricerca e Filtri",
        helpSec1Text: "Usa la barra di ricerca per trovare qualsiasi città o indirizzo globale con suggerimenti automatici. Il pulsante Filtra Categoria consente di mostrare sulla mappa solo i pin appartenenti a una specifica categoria.",
        helpSec2Title: "📍 Aggiunta e Gestione Pin",
        helpSec2Text: "Per aggiungere un pin è necessario prima assicurarsi che il luogo/città nella quale si desidera posizionarlo, sia salvato/a nel profilo. Fatto questo, premi il tasto per attivare il mirino centrale sulla mappa, sposta la mappa fino al punto esatto, conferma e compila la scheda aggiungendo un nome, un'emoji, foto, tag e ricordi personali.",
        safetyBlockMsg: "⚠️ Non puoi posizionare pin fuori dai confini delle tue città o luoghi conosciuti.",
        helpSec3Title: "✈️ Voli Animati tra Aeroporti",
        helpSec3Text: "Quando selezioni la categoria Aeroporto per un pin, apri la sua scheda per scegliere un altro aeroporto memorizzato e spiccare il volo.",
        btnSaveSettings: "Salva e Chiudi", 

        styleModalTitle: "Personalizza Mappa", lblIconStyle: "Stile Icona Marker (Fisso)",
        lblMarkerColor: "Colore Personalizzato Marker", lblMapColors: "Colori Mappa Dettagliati", 
        colLand: "🌍 Terra / Sfondo", colWater: "💧 Acqua", colParks: "🌲 Parchi & Boschi", colBeaches: "🏖️ Spiagge & Sabbia",
        colBuilding: "🏢 Edifici", colRoad: "🛣️ Strade", colRailway: "🚆 Ferrovie", 
        btnApplyStyle: "Applica Stile",

        profileTitle: "Profilo Utente", lblUserName: "Nome Utente", lblLanguage: "Lingua Applicazione / Language",
        lblAvatarUpload: "Carica Foto Profilo", avatarUploadText: "Clicca qui per caricare l'immagine", 
        lblKnownPlaces: "Luoghi Conosciuti", lblMainCities: "🏠 Città Principali (Max 2)", lblKnownSection: "📌 Luoghi Conosciuti",
        lblVisitedCities: "✈️ Città Visitate & Diario", btnSaveProfile: "Salva Profilo", openDiary: "📖 Apri Diario di Viaggio",

        statsExploredCities: "🏙️ Città esplorate:", statsExploredCountries: "🌍 Paesi esplorati:",
        statsMarkedPlaces: "📍 Luoghi segnati:", statsMainCities: "🏠 Città principali:",
        statsAirportsUsed: "✈️ Aeroporti usati:", statMostActiveYear: "Anno più attivo",

        diaryTitle: "📖 Diario di Viaggio",
        diarySubtitle: "Seleziona una città visitata per esplorare tutti i pin e i ricordi georeferenziati associati.",
        diarySelectCityLabel: "Città registrate nel diario:",
        diaryDefaultSelect: "-- Seleziona una città visitata --",
        diaryNoCities: "Nessuna città visitata aggiunta.",
        diaryNoPins: "Seleziona una città per visualizzare i pin correlati.",
        diaryBtnGoToPin: "Vai al Pin 📍",
        diaryBtnRemove: "🗑️ Rimuovi",
        backupSectionTitle: "💾 Gestione Dati e Backup",
        btnExportJson: "📥 Esporta (JSON)",
        btnImportJson: "📤 Importa (JSON)",
        closeDiary: "Chiudi Diario",
        
        phMainCity: "Aggiungi città principale...",
        phKnownCity: "Aggiungi luogo conosciuto...",
        phVisitedCity: "Aggiungi città visitata...",
        phProfileName: "Il tuo nome",

        phPlaceInput: "Es. Bar Preferito",
        phCustomEmoji: "Es. 🍕 o 🚀",
        phTagsInput: "relax, cibo, estate",
        phNoteInput: "Scrivi un bel ricordo di questo posto...",
        dropZoneInnerHtml: 'Trascina qui un\'immagine o <span class="highlight">sfoglia</span>',

        optFav: "⭐ Preferito",
        optHome: "🏠 Casa",
        optWork: "💼 Lavoro / Ufficio",
        optAirport: "✈️ Aeroporto",
        optRestaurant: "🍽️ Ristorante / Cibo",
        optCoffeeBar: "☕ Bar / Caffè",
        optCocktail: "🍸 Cocktail Bar / Pub",
        optBarber: "💈 Barbiere / Parrucchiere",
        optBeer: "🍺 Pub / Birreria",
        optNature: "🌲 Natura / Parco",
        optBeach: "🏖️ Spiaggia / Mare",
        optMountain: "⛰️ Montagna / Trekking",
        optHotel: "🧳 Viaggio / Hotel",
        optCulture: "🏛️ Cultura / Monumento",
        optShopping: "🛍️ Shopping / Negozio",
        optSport: "🏋️ Sport / Palestra",
        optRelax: "🎭 Svago / Cinema / Teatro",

        welcomeTitle: "👋 Benvenuto su My World Map!",
        welcomeStep1: "<b>1. Per iniziare aggiungi una città nel Profilo 👤:</b> registra prima una città tra <i>Città Principali</i>, <i>Luoghi Conosciuti</i> o <i>Città Visitate</i> per sbloccare l'area.",
        welcomeStep2: "<b>2. Inserisci i tuoi PIN:</b> usa il pulsante del mirino/aggiunta sulla mappa per posizionare i pin 📍",
        welcomeBtnGotIt: "Ho capito"
    },
    en: {
        searchPlaceholder: "🔍 Search city or location...",
        filterTitle: "🏷️ Filter Category ▾",
        catAll: "All Pins", catFav: "⭐ Favorites", catHome: "🏠 Home", catWork: "💼 Work / Office",
        catAirports: "✈️ Airports / Travel", catFood: "🍽️ Restaurants & Food", catCoffee: "☕ Bar & Coffee",
        catNature: "🌲 Nature & Parks", catBeach: "🏖️ Beach & Sea", catCulture: "🏛️ Culture & Monuments",
        
        titleGps: "My Location", titleStyle: "Map Style", titleAddPin: "Add Pin", titleSettings: "Settings", titleProfile: "User Profile",

        pickerText: "Move map to position the pin", confirm: "Confirm Position", cancel: "Cancel",
        newPinTitle: "New Pin", editPinTitle: "Edit Pin", lblPlaceName: "Place Name",
        lblSelectCategory: "Select Category / Emoji", lblCustomEmoji: "Or Custom Emoji",
        lblTags: "Tags (comma separated)", lblUploadPhoto: "Upload Photo", dropPhotoText: "Drag image here or browse",
        lblNotes: "Notes / Memories", btnSavePin: "Save Pin", btnClose: "Close", 
        lblPinDate: "Date / Year (optional)",
        phPinDate: "E.g. 2000 or 05/2000",
        
        lblFlyAirport: "✈️ Fly to another known Airport:",
        selectDestination: "Select destination...", btnFly: "Fly ✈️", 
        noNotes: "No notes available.", btnEdit: "✏️ Edit", btnMove: "📍 Move", btnDelete: "🗑️ Delete", 
        
        settingsTitle: "⚙️ Settings",
        helpTitle: "📖 User Guide",
        helpSec1Title: "🔍 Search and Filters",
        helpSec1Text: "Use the search bar to find any city or global address with automatic suggestions. The Filter Category button allows you to display only pins belonging to a specific category.",
        helpSec2Title: "📍 Adding and Managing Pins",
        helpSec2Text: "To add a pin, make sure the place or city where you want to place it is saved in your profile. Once you've done that, tap the button to activate the center crosshair on the map, move the map to the exact location, confirm, and fill out the form by adding a name, an emoji, a photo, tags, and personal memories.",
        safetyBlockMsg: "⚠️ You cannot place pins outside the boundaries of your cities or known places.",
        helpSec3Title: "✈️ Animated Flights Between Airports",
        helpSec3Text: "When you select the Airport category for a pin, open its sheet to choose another stored airport and take flight.",
        btnSaveSettings: "Save and Close", 

        styleModalTitle: "Customize Map", lblIconStyle: "Marker Icon Style (Fixed)",
        lblMarkerColor: "Custom Marker Color", lblMapColors: "Detailed Map Colors", 
        colLand: "🌍 Land / Background", colWater: "💧 Water", colParks: "🌲 Parks & Forests", colBeaches: "🏖️ Beaches & Sand",
        colBuilding: "🏢 Buildings", colRoad: "Roads", colRailway: "Railways", 
        btnApplyStyle: "Apply Style",

        profileTitle: "User Profile", lblUserName: "User Name", lblLanguage: "App Language",
        lblAvatarUpload: "Upload Profile Picture", avatarUploadText: "Click here to upload image", 
        lblKnownPlaces: "Known Places", lblMainCities: "🏠 Main Cities (Max 2)", lblKnownSection: "📌 Known Places",
        lblVisitedCities: "✈️ Visited Cities & Diary", btnSaveProfile: "Save Profile", openDiary: "📖 Open Travel Diary",

        statsExploredCities: "🏙️ Explored cities:", statsExploredCountries: "🌍 Explored countries:",
        statsMarkedPlaces: "📍 Marked places:", statsMainCities: "🏠 Main cities:",
        statsAirportsUsed: "✈️ Airports used:", statMostActiveYear: "Most active year",

        diaryTitle: "📖 Travel Diary",
        diarySubtitle: "Select a visited city to explore all associated pins and geo-referenced memories.",
        diarySelectCityLabel: "Cities registered in diary:",
        diaryDefaultSelect: "-- Select a visited city --",
        diaryNoCities: "No visited cities added yet.",
        diaryNoPins: "Select a city to view related pins.",
        diaryBtnGoToPin: "Go to Pin 📍",
        diaryBtnRemove: "🗑️ Remove",
        backupSectionTitle: "💾 Data Management & Backup",
        btnExportJson: "📥 Export (JSON)",
        btnImportJson: "📤 Import (JSON)",
        closeDiary: "Close Diary",
        
        phMainCity: "Add main city...",
        phKnownCity: "Add known place...",
        phVisitedCity: "Add visited city...",
        phProfileName: "Your name",

        phPlaceInput: "E.g. Favorite Bar",
        phCustomEmoji: "E.g. 🍕 or 🚀",
        phTagsInput: "relax, food, summer",
        phNoteInput: "Write a nice memory of this place...",
        dropZoneInnerHtml: 'Drag an image here or <span class="highlight">browse</span>',

        optFav: "⭐ Favorite",
        optHome: "🏠 Home",
        optWork: "💼 Work / Office",
        optAirport: "✈️ Airport",
        optRestaurant: "🍽️ Restaurant / Food",
        optCoffeeBar: "☕ Bar / Coffee",
        optCocktail: "🍸 Cocktail Bar / Pub",
        optBarber: "💈 Barber / Hairdresser",
        optBeer: "🍺 Pub / Brewery",
        optNature: "🌲 Nature / Park",
        optBeach: "🏖️ Beach / Sea",
        optMountain: "⛰️ Mountain / Trekking",
        optHotel: "🧳 Travel / Hotel",
        optCulture: "🏛️ Culture / Monument",
        optShopping: "🛍️ Shopping / Store",
        optSport: "🏋️ Sport / Gym",
        optRelax: "🎭 Leisure / Cinema / Theater",

        welcomeTitle: "👋 Welcome to My World Map!",
        welcomeStep1: "<b>1. First, add a city in Profile 👤:</b> first add a city under <i>Main Cities</i>, <i>Known Places</i>, or <i>Visited Cities</i> to unlock the area.",
        welcomeStep2: "<b>2. Place your PINs:</b> use the add/picker button on the map to place pins 📍",
        welcomeBtnGotIt: "Got it"
    }
};

let userMapStyle = JSON.parse(localStorage.getItem('My World Map_mapStyle')) || { 
    isDarkMode: true,
    iconStyle: 'classico', 
    markerColor: '#3b82f6',
    colors: {
        land: '#0f172a',
        water: '#1e3a8a',
        parks: '#14532d',
        beaches: '#d97706',
        building: '#1e293b',
        road: '#334155',
        railway: '#64748b'
    }
};

let uniqueUserId = localStorage.getItem('My World Map_userId');
if (!uniqueUserId) {
    uniqueUserId = 'MAP-USER-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    localStorage.setItem('My World Map_userId', uniqueUserId);
}

const hasSavedUserProfile = Boolean(localStorage.getItem('My World Map_user'));
const detectedDefaultLang = (typeof navigator !== 'undefined' && navigator.language && navigator.language.toLowerCase().startsWith('it')) ? 'it' : 'en';

let userProfile = JSON.parse(localStorage.getItem('My World Map_user')) || { 
    name: "Utente", 
    userId: uniqueUserId,
    avatar: "",
    language: detectedDefaultLang,
    privacy: "all",
    mainCities: [],     
    knownPlaces: [],    
    visitedCities: [],
    friends: []
};

if (!hasSavedUserProfile && typeof localStorage !== 'undefined') {
    localStorage.setItem('My World Map_user', JSON.stringify(userProfile));
}
let savedMapState = null;
try {
    savedMapState = JSON.parse(localStorage.getItem('My World Map_lastView'));
} catch (e) {
    localStorage.removeItem('My World Map_lastView');
}

const hasValidCenter = savedMapState && 
    Array.isArray(savedMapState.center) && 
    savedMapState.center.length === 2 && 
    !isNaN(savedMapState.center[0]) && 
    !isNaN(savedMapState.center[1]);

const initialCenter = hasValidCenter ? savedMapState.center : [12.4964, 41.9028];
const initialZoom = hasValidCenter ? (savedMapState.zoom || 14) : 14;
const initialPitch = hasValidCenter ? (savedMapState.pitch || 0) : 0;
const initialBearing = hasValidCenter ? (savedMapState.bearing || 0) : 0;

const mapStyleUrl = userMapStyle.isDarkMode ? 'https://tiles.openfreemap.org/styles/dark' : 'https://tiles.openfreemap.org/styles/liberty';

const map = new maplibregl.Map({
    container: 'map',
    style: mapStyleUrl,
    center: initialCenter,
    zoom: initialZoom,
    pitch: initialPitch,
    bearing: initialBearing,
    preserveDrawingBuffer: true
});
map.addControl(new maplibregl.ScaleControl({
    maxWidth: 100,
    unit: 'metric'
}), 'bottom-left');

let currentBase64Photo = "";
let gpsMarker = null;
let tempSearchMarker = null;
let searchDebounceTimeout = null;
let macroCityMarkers = [];
let activeFilterCategory = "ALL";
let isMovingExistingPlace = false;

let isSpectating = false;
let originalMyData = null;

function applyLanguageTranslations() {
    const lang = userProfile.language || 'it';
    const dict = translations[lang] || translations.it;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerHTML = dict[key];
    });

    const categorySelect = document.getElementById('iconCategorySelect');
    if (categorySelect) {
        const options = categorySelect.options;
        const keys = ['optFav', 'optHome', 'optWork', 'optAirport', 'optRestaurant', 'optCoffeeBar', 'optCocktail', 'optBarber', 'optBeer', 'optNature', 'optBeach', 'optMountain', 'optHotel', 'optCulture', 'optShopping', 'optSport', 'optRelax'];
        for (let i = 0; i < options.length; i++) {
            if (keys[i] && dict[keys[i]]) {
                options[i].text = dict[keys[i]];
            }
        }
    }

    const searchInp = document.getElementById('searchInput');
    if (searchInp) searchInp.placeholder = dict.searchPlaceholder;

    const mainCityInp = document.getElementById('mainCitySearchInput');
    if (mainCityInp) mainCityInp.placeholder = dict.phMainCity;

    const knownCityInp = document.getElementById('knownCitySearchInput');
    if (knownCityInp) knownCityInp.placeholder = dict.phKnownCity;

    const visitedCityInp = document.getElementById('visitedCitySearchInput');
    if (visitedCityInp) visitedCityInp.placeholder = dict.phVisitedCity;

    const placeInp = document.getElementById('placeInput');
    if (placeInp) placeInp.placeholder = dict.phPlaceInput;

    const emojiInp = document.getElementById('customEmojiInput');
    if (emojiInp) emojiInp.placeholder = dict.phCustomEmoji;

    const tagsInp = document.getElementById('tagsInput');
    if (tagsInp) tagsInp.placeholder = dict.phTagsInput;

    const noteInp = document.getElementById('noteInput');
    if (noteInp) noteInp.placeholder = dict.phNoteInput;
    const pinDateInp = document.getElementById('pinDateInput');
    if (pinDateInp) pinDateInp.placeholder = dict.phPinDate;
    const lblPinDate = document.getElementById('lblPinDate');
    if (lblPinDate) lblPinDate.textContent = dict.lblPinDate;

    const profNameInp = document.getElementById('profileNameInput');
    if (profNameInp) profNameInp.placeholder = dict.phProfileName;

    const dropZoneText = document.getElementById('dropZoneText');
    if (dropZoneText) dropZoneText.innerHTML = dict.dropZoneInnerHtml;

    const filterBtn = document.getElementById('filterDropdownBtn');
    if (filterBtn && activeFilterCategory === "ALL") {
        filterBtn.innerHTML = dict.filterTitle;
    }

    const gpsBtn = document.getElementById('gpsButton');
    const styleBtn = document.getElementById('styleButton');
    const addBtn = document.getElementById('addOptionButton');
    const settingsBtn = document.getElementById('settingsButton');
    const profBtn = document.getElementById('profileNavBtn');

    if (gpsBtn) gpsBtn.title = dict.titleGps;
    if (styleBtn) styleBtn.title = dict.titleStyle;
    if (addBtn) addBtn.title = dict.titleAddPin;
    if (settingsBtn) settingsBtn.title = dict.titleSettings;
    if (profBtn) profBtn.title = dict.titleProfile;
    if (typeof setupAntarcticaEasterEgg === 'function') {
    setupAntarcticaEasterEgg();
}
    updateProfileStats();
}

let audioCtx = null;
let windGain = null;
let waveGain = null;

let easterEggMarkers = [];

// Lista degli Easter Egg sparsi nel mondo
const secretEasterEggs = [
    {
        lngLat: [0, -72], // Antartide
        textIt: "🐧 Che ci fai qui? Tanto non verrai mai in Antartide...",
        textEn: "🐧 What are you doing here? You're never coming to Antarctica anyway...",
        minZoom: 4.5
    },
    {
        lngLat: [86.9250, 27.9881], // Monte Everest
        textIt: "🏔️ Che ci fai qui? Tanto non vorrei mai quassù...",
        textEn: "🏔️ What are you doing here? You'll never come up here...",
        minZoom: 10
    }
];

function setupAntarcticaEasterEgg() {
    easterEggMarkers.forEach(item => {
        if (item && item.marker) item.marker.remove();
    });
    easterEggMarkers = [];

    const lang = userProfile.language || 'it';

    secretEasterEggs.forEach(egg => {
        const text = lang === 'en' ? egg.textEn : egg.textIt;

        const el = document.createElement('div');
        el.className = 'custom-easter-egg';
        el.style.cssText = 'display: none; background: rgba(15, 23, 42, 0.85); color: #38bdf8; padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(56, 189, 248, 0.3); font-size: 11px; font-style: italic; text-align: center; max-width: 220px; pointer-events: none; box-shadow: 0 4px 12px rgba(0,0,0,0.5); user-select: none; line-height: 1.3;';
        el.textContent = text;

        const marker = new maplibregl.Marker({ element: el })
            .setLngLat(egg.lngLat)
            .addTo(map);

        easterEggMarkers.push({ marker, minZoom: egg.minZoom });
    });

    if (!window._easterEggZoomListenerAdded) {
        map.on('zoom', updateEasterEggsVisibility);
        window._easterEggZoomListenerAdded = true;
    }

    updateEasterEggsVisibility();
}

function updateEasterEggsVisibility() {
    const currentZoom = map.getZoom();
    easterEggMarkers.forEach(item => {
        const el = item.marker.getElement();
        if (el) {
            if (currentZoom > item.minZoom) {
                el.style.display = 'block';
            } else {
                el.style.display = 'none';
            }
        }
    });
}

function initSoundscapes() {
    if (audioCtx) return;
    try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const bufferSize = audioCtx.sampleRate * 2;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) { output[i] = Math.random() * 2 - 1; }

        const whiteNoise = audioCtx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 320;
        filter.Q.value = 3.0;

        windGain = audioCtx.createGain();
        windGain.gain.value = 0.0;

        whiteNoise.connect(filter);
        filter.connect(windGain);
        windGain.connect(audioCtx.destination);
        whiteNoise.start();

        const waveSource = audioCtx.createBufferSource();
        waveSource.buffer = noiseBuffer;
        waveSource.loop = true;

        const waveFilter = audioCtx.createBiquadFilter();
        waveFilter.type = 'lowpass';
        waveFilter.frequency.value = 220;

        waveGain = audioCtx.createGain();
        waveGain.gain.value = 0.0;

        waveSource.connect(waveFilter);
        waveFilter.connect(waveGain);
        waveGain.connect(audioCtx.destination);
        waveSource.start();
    } catch(e) {}
}

function updateSoundscapes() {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const zoom = map.getZoom();
    if (windGain) {
        if (zoom < 8) {
            let intensity = (8 - zoom) * 0.012;
            windGain.gain.setTargetAtTime(Math.min(intensity, 0.08), audioCtx.currentTime, 0.5);
        } else {
            windGain.gain.setTargetAtTime(0.0, audioCtx.currentTime, 0.5);
        }
    }
    checkWaterSound(map.getCenter());
}

function checkWaterSound(lngLat) {
    if (!waveGain || !audioCtx) return;
    try {
        const point = map.project(lngLat);
        const features = map.queryRenderedFeatures(point);
        let isOverWater = features.some(f => 
            (f.layer && f.layer.id && f.layer.id.includes('water')) ||
            (f.properties && f.properties.natural === 'water')
        );
        if (isOverWater) {
            waveGain.gain.setTargetAtTime(0.09, audioCtx.currentTime, 0.8);
        } else {
            waveGain.gain.setTargetAtTime(0.0, audioCtx.currentTime, 1.2);
        }
    } catch(e) {}
}

function playSound(type) {
    if (!audioCtx) initSoundscapes();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    if (type === 'pop') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
    } else if (type === 'flight') {
        const duration = 2.2;
        const bufferSize = audioCtx.sampleRate * duration;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) { output[i] = Math.random() * 2 - 1; }

        const noise = audioCtx.createBufferSource();
        noise.buffer = noiseBuffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.value = 1.5;
        filter.frequency.setValueAtTime(100, now);
        filter.frequency.exponentialRampToValueAtTime(600, now + (duration / 2));
        filter.frequency.exponentialRampToValueAtTime(120, now + duration);

        const noiseGain = audioCtx.createGain();
        noiseGain.gain.setValueAtTime(0.01, now);
        noiseGain.gain.linearRampToValueAtTime(0.25, now + 0.8);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(audioCtx.destination);

        const osc = audioCtx.createOscillator();
        const oscGain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(60, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + (duration / 2));
        osc.frequency.exponentialRampToValueAtTime(50, now + duration);
        oscGain.gain.setValueAtTime(0.01, now);
        oscGain.gain.linearRampToValueAtTime(0.18, now + 0.9);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(oscGain);
        oscGain.connect(audioCtx.destination);

        noise.start(now);
        osc.start(now);
        noise.stop(now + duration);
        osc.stop(now + duration);
    }
}

['click', 'touchstart', 'mousemove'].forEach(evtType => {
    document.addEventListener(evtType, () => initSoundscapes(), { once: true });
});

map.on('load', () => {
    applyLanguageTranslations();
    enable3DBuildings();
    applyMapColors();
    setupUnexploredAndBoundariesLayer();
    setupClusteredSourceAndLayers();
    renderMarkers();
    updateMacroCityMarkers();
    updateBoundariesAndUnexploredLayer();
    setupAntarcticaEasterEgg();
    showFirstLaunchWelcomeIfNeeded();
});

map.on('styledata', () => {
    applyMapColors();
});

map.on('moveend', () => {
    try {
        const center = map.getCenter();
        const mapState = {
            center: [center.lng, center.lat],
            zoom: map.getZoom(),
            pitch: map.getPitch(),
            bearing: map.getBearing()
        };
        localStorage.setItem('My World Map_lastView', JSON.stringify(mapState));
    } catch (e) {
        console.error("Errore salvataggio vista:", e);
    }
    
    updateSoundscapes();
    renderMarkers();
});

map.on('zoom', updateSoundscapes);

function enable3DBuildings() {
    try {
        const layers = [...map.getStyle().layers];
        const buildingLayers = layers.filter(layer =>
            layer.type === 'fill' &&
            layer.id.toLowerCase().includes('building') &&
            layer.source &&
            layer['source-layer']
        );

        const firstSymbolLayer = layers.find(layer =>
            layer.type === 'symbol' &&
            layer.layout &&
            layer.layout['text-field']
        );

        const labelLayerId = firstSymbolLayer ? firstSymbolLayer.id : undefined;

        buildingLayers.forEach(layer => {
            map.setLayerZoomRange(layer.id, 10, 24);
            const extrusionId = layer.id + '-3d';

            if (!map.getLayer(extrusionId)) {
                const extrusionLayer = {
                    id: extrusionId,
                    type: 'fill-extrusion',
                    source: layer.source,
                    'source-layer': layer['source-layer'],
                    minzoom: 14.5,
                    maxzoom: 24,
                    ...(layer.filter ? { filter: layer.filter } : {}),
                    paint: {
                        'fill-extrusion-color': userMapStyle.colors.building,
                        'fill-extrusion-height': [
                            'max', 3,
                            ['coalesce', ['to-number', ['get', 'render_height']], ['to-number', ['get', 'height']], 8]
                        ],
                        'fill-extrusion-base': [
                            'coalesce', ['to-number', ['get', 'render_min_height']], ['to-number', ['get', 'min_height']], 0
                        ],
                        'fill-extrusion-opacity': 0.95,
                        'fill-extrusion-vertical-gradient': true
                    }
                };
                map.addLayer(extrusionLayer, labelLayerId);
            } else {
                map.setLayerZoomRange(extrusionId, 14.5, 24);
            }
        });
    } catch (err) {
        console.error('Errore edifici 3D:', err);
    }
}

function applyMapColors() {
    if (!map || !map.getStyle()) return;
    const c = userMapStyle.colors;

    const landcoverExpression = [
        'case',
        ['==', ['get', 'subclass'], 'beach'], c.beaches,
        ['in', ['get', 'subclass'], ['literal', ['park', 'garden', 'forest', 'grassland', 'wood']]], c.parks,
        ['==', ['get', 'class'], 'sand'], c.beaches,
        ['in', ['get', 'class'], ['literal', ['wood', 'grass']]], c.parks,
        c.land
    ];

    function setPaintIfChanged(layerId, property, value) {
        try {
            const current = map.getPaintProperty(layerId, property);
            if (JSON.stringify(current) !== JSON.stringify(value)) {
                map.setPaintProperty(layerId, property, value);
            }
        } catch (e) {}
    }

    map.getStyle().layers.forEach(layer => {
        const id = layer.id.toLowerCase();
        const sourceLayer = (layer['source-layer'] || '').toLowerCase();

        try {
            if (layer.type === 'background') {
                setPaintIfChanged(layer.id, 'background-color', c.land);
            }
            if (layer.type === 'fill') {
                if (sourceLayer === 'landcover') {
                    setPaintIfChanged(layer.id, 'fill-color', landcoverExpression);
                } else if (/water/.test(id)) {
                    setPaintIfChanged(layer.id, 'fill-color', c.water);
                } else if (/beach|sand/.test(id)) {
                    setPaintIfChanged(layer.id, 'fill-color', c.beaches);
                } else if (/park|wood|forest|garden|grass/.test(id)) {
                    setPaintIfChanged(layer.id, 'fill-color', c.parks);
                } else if (/building/.test(id)) {
                    setPaintIfChanged(layer.id, 'fill-color', c.building);
                }
            }
            if (layer.type === 'fill-extrusion') {
                setPaintIfChanged(layer.id, 'fill-extrusion-color', c.building);
            }
            if (layer.type === 'line') {
                if (/(rail|train|transit)/.test(id)) {
                    setPaintIfChanged(layer.id, 'line-color', c.railway);
                } else if (/(road|highway|street)/.test(id)) {
                    setPaintIfChanged(layer.id, 'line-color', c.road);
                }
            }
        } catch (err) {
            console.warn('Errore colore layer:', layer.id, err);
        }
    });
}
 
function removeTempSearchMarker() {
    if (tempSearchMarker) { tempSearchMarker.remove(); tempSearchMarker = null; }
}

function toSexagesimal(dec, isLongitude) {
    const absDec = Math.abs(dec);
    const deg = Math.floor(absDec);
    const minFull = (absDec - deg) * 60;
    const min = Math.floor(minFull);
    const sec = ((minFull - min) * 60).toFixed(1);
    let direction = isLongitude ? (dec >= 0 ? "E" : "O") : (dec >= 0 ? "N" : "S");
    return `${deg}° ${min}′ ${sec}″ ${direction}`;
}

function setupUnexploredAndBoundariesLayer() {
    if (!map.getSource('known-boundaries-src')) {
        map.addSource('known-boundaries-src', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
        map.addLayer({ 
            'id': 'known-boundaries-layer', 
            'type': 'line', 
            'source': 'known-boundaries-src', 
            'paint': { 'line-color': '#00f0ff', 'line-width': 2.5 } 
        });
    }

    if (!map.getSource('unexplored-src')) {
        map.addSource('unexplored-src', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
        const firstFillLayer = map.getStyle().layers.find(layer => layer.type === 'fill');
        map.addLayer({
            id: 'unexplored-layer',
            type: 'fill',
            source: 'unexplored-src',
            paint: { 'fill-color': '#020617', 'fill-opacity': 0.55 }
        }, firstFillLayer ? firstFillLayer.id : undefined);
    }
}

function setupClusteredSourceAndLayers() {
    if (map.getSource('places-clustered-source')) return;

    map.addSource('places-clustered-source', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
        cluster: true,
        clusterMaxZoom: 10,
        clusterRadius: 80
    });

    map.addLayer({
        id: 'clusters-layer',
        type: 'circle',
        source: 'places-clustered-source',
        filter: ['has', 'point_count'],
        paint: {
            'circle-color': ['step', ['get', 'point_count'], '#3b82f6', 10, '#2563eb', 50, '#1d4ed8'],
            'circle-radius': ['step', ['get', 'point_count'], 20, 10, 25, 50, 30],
            'circle-stroke-width': 2,
            'circle-stroke-color': '#ffffff'
        }
    });

    map.addLayer({
        id: 'cluster-count-layer',
        type: 'symbol',
        source: 'places-clustered-source',
        filter: ['has', 'point_count'],
        layout: {
            'text-field': '{point_count_abbreviated}',
            'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
            'text-size': 13
        },
        paint: { 'text-color': '#ffffff' }
    });

    map.on('click', 'clusters-layer', (e) => {
        const features = map.queryRenderedFeatures(e.point, { layers: ['clusters-layer'] });
        const clusterId = features[0].properties.cluster_id;
        map.getSource('places-clustered-source').getClusterExpansionZoom(clusterId, (err, zoom) => {
            if (err) return;
            map.easeTo({ center: features[0].geometry.coordinates, zoom: zoom });
        });
    });

    map.on('mouseenter', 'clusters-layer', () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'clusters-layer', () => { map.getCanvas().style.cursor = ''; });
}

function ensureClockwise(ring) {
    let area = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        area += (ring[j][0] - ring[i][0]) * (ring[j][1] + ring[i][1]);
    }
    if (area > 0) {
        return ring.slice().reverse();
    }
    return ring;
}

function updateBoundariesAndUnexploredLayer() {
    if (typeof map === 'undefined' || !map.getSource || !map.getSource('unexplored-src')) {
        setTimeout(updateBoundariesAndUnexploredLayer, 100);
        return;
    }

    const allKnown = [
        ...(userProfile.mainCities || []),
        ...(userProfile.knownPlaces || []),
        ...(userProfile.visitedCities || [])
    ];

    const boundaryFeatures = [];
    const validRings = [];

    allKnown.forEach(city => {
        const poly = city.geojson;

        if (!poly || !['Polygon', 'MultiPolygon'].includes(poly.type)) {
            return;
        }

        boundaryFeatures.push({
            type: 'Feature',
            geometry: poly,
            properties: {
                name: city.name || 'Luogo'
            }
        });

        if (poly.type === 'Polygon' && poly.coordinates && poly.coordinates[0]) {
            validRings.push(poly.coordinates[0]);
        } else if (poly.type === 'MultiPolygon' && poly.coordinates) {
            poly.coordinates.forEach(polygon => {
                if (polygon && polygon[0]) {
                    validRings.push(polygon[0]);
                }
            });
        }
    });

    try {
        const boundariesSource = map.getSource('known-boundaries-src');

        if (boundariesSource) {
            boundariesSource.setData({
                type: 'FeatureCollection',
                features: boundaryFeatures
            });
        }

        const unexploredSource = map.getSource('unexplored-src');

        if (unexploredSource) {
            if (validRings.length > 0) {
                const worldPolygon = [
                    [
                        [-180, -90],
                        [180, -90],
                        [180, 90],
                        [-180, 90],
                        [-180, -90]
                    ],
                    ...validRings
                ];

                unexploredSource.setData({
                    type: 'FeatureCollection',
                    features: [{
                        type: 'Feature',
                        geometry: {
                            type: 'Polygon',
                            coordinates: worldPolygon
                        },
                        properties: {}
                    }]
                });
            } else {
                unexploredSource.setData({
                    type: 'FeatureCollection',
                    features: []
                });
            }
        }

        map.triggerRepaint();

    } catch (e) {
        console.error("Errore aggiornamento layer mappa:", e);
    }
}

function updateMacroCityMarkers() {
    macroCityMarkers.forEach(m => m.remove());
    macroCityMarkers = [];
    if (map.getZoom() < 10) {
        (userProfile.mainCities || []).forEach(c => {
            const el = document.createElement('div'); el.className = 'macro-city-marker main'; el.innerHTML = `🏠 ${c.name}`;
            macroCityMarkers.push(new maplibregl.Marker({ element: el }).setLngLat([c.lng, c.lat]).addTo(map));
        });
        (userProfile.knownPlaces || []).forEach(c => {
            const el = document.createElement('div'); el.className = 'macro-city-marker known'; el.innerHTML = `📌 ${c.name}`;
            macroCityMarkers.push(new maplibregl.Marker({ element: el }).setLngLat([c.lng, c.lat]).addTo(map));
        });
        (userProfile.visitedCities || []).forEach(c => {
            const el = document.createElement('div'); el.className = 'macro-city-marker visited'; el.innerHTML = `✈️ ${c.name}`;
            macroCityMarkers.push(new maplibregl.Marker({ element: el }).setLngLat([c.lng, c.lat]).addTo(map));
        });
    }
}

const filterDropdownBtn = document.getElementById('filterDropdownBtn');
const filterDropdownMenu = document.getElementById('filterDropdownMenu');

if (filterDropdownBtn && filterDropdownMenu) {
    filterDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        filterDropdownMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.filter-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.filter-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            activeFilterCategory = option.getAttribute('data-category');
            filterDropdownBtn.innerHTML = `🏷️ ${option.textContent.trim()} ▾`;
            filterDropdownMenu.classList.add('hidden');
            renderMarkers();
        });
    });

    document.addEventListener('click', () => { filterDropdownMenu.classList.add('hidden'); });
}

const photoFileInput = document.getElementById('photoFileInput');
const imageDropZone = document.getElementById('imageDropZone');
const dropZoneContent = document.getElementById('dropZoneContent');
const imagePreviewWrapper = document.getElementById('imagePreviewWrapper');
const modalPhotoPreview = document.getElementById('modalPhotoPreview');
const removePhotoBtn = document.getElementById('removePhotoBtn');

if (imageDropZone && photoFileInput) {
    ['dragenter', 'dragover'].forEach(eventName => imageDropZone.addEventListener(eventName, (e) => { e.preventDefault(); imageDropZone.classList.add('dragover'); }, false));
    ['dragleave', 'drop'].forEach(eventName => imageDropZone.addEventListener(eventName, (e) => { e.preventDefault(); imageDropZone.classList.remove('dragover'); }, false));
    imageDropZone.addEventListener('drop', (e) => { if (e.dataTransfer.files.length > 0) handleImageFile(e.dataTransfer.files[0]); });
    photoFileInput.addEventListener('change', (e) => { if (e.target.files.length > 0) handleImageFile(e.target.files[0]); });
}

function compressImageToBase64(file, maxSize, quality, callback) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            let width = img.width;
            let height = img.height;
            if (width > height) {
                if (width > maxSize) { height *= maxSize / width; width = maxSize; }
            } else {
                if (height > maxSize) { width *= maxSize / height; height = maxSize; }
            }
            canvas.width = Math.round(width);
            canvas.height = Math.round(height);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            callback(canvas.toDataURL('image/jpeg', quality));
        };
    };
    reader.readAsDataURL(file);
}

function handleImageFile(file) {
    if (!file.type.startsWith('image/')) return alert('Seleziona un file immagine valido.');
    compressImageToBase64(file, 600, 0.65, (compressedBase64) => {
        currentBase64Photo = compressedBase64;
        modalPhotoPreview.src = currentBase64Photo;
        dropZoneContent.classList.add('hidden');
        imagePreviewWrapper.classList.remove('hidden');
    });
}
if (removePhotoBtn) {
    removePhotoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentBase64Photo = "";
        photoFileInput.value = "";
        modalPhotoPreview.src = "";
        dropZoneContent.classList.remove('hidden');
        imagePreviewWrapper.classList.add('hidden');
    });
}

const searchInput = document.getElementById("searchInput");
const searchSuggestions = document.getElementById("searchSuggestions");
if (searchInput) {
    searchInput.addEventListener("input", function () {
        const query = this.value.trim();
        clearTimeout(searchDebounceTimeout);
        if (query.length < 3) return searchSuggestions.classList.add("hidden");

        searchDebounceTimeout = setTimeout(() => {
            const bounds = map.getBounds();
            const center = map.getCenter();
            const lang = userProfile.language || 'it';
            const viewbox = `${bounds.getWest()},${bounds.getSouth()},${bounds.getEast()},${bounds.getNorth()}`;
            const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&accept-language=${encodeURIComponent(lang)}&viewbox=${encodeURIComponent(viewbox)}&bounded=0&q=${encodeURIComponent(query)}&limit=8`;

            fetch(url)
                .then(res => res.json())
                .then(data => {
                    searchSuggestions.innerHTML = "";
                    if (data && data.length > 0) {
                        const sorted = data.slice().sort((a, b) => {
                            const distA = Math.hypot(parseFloat(a.lat) - center.lat, parseFloat(a.lon) - center.lng);
                            const distB = Math.hypot(parseFloat(b.lat) - center.lat, parseFloat(b.lon) - center.lng);
                            return distA - distB;
                        }).slice(0, 5);

                        sorted.forEach(item => {
                            const div = document.createElement("div");
                            div.className = "suggestion-item";
                            div.textContent = item.display_name;
                            div.addEventListener("click", () => selectSearchResult(item));
                            searchSuggestions.appendChild(div);
                        });
                        searchSuggestions.classList.remove("hidden");
                    } else searchSuggestions.classList.add("hidden");
                }).catch(() => searchSuggestions.classList.add("hidden"));
        }, 300);
    });
}

function selectSearchResult(item) {
    const lat = parseFloat(item.lat), lon = parseFloat(item.lon);
    searchSuggestions.classList.add("hidden");
    searchInput.value = item.display_name.split(",")[0];
    
    if (tempSearchMarker) { tempSearchMarker.remove(); tempSearchMarker = null; }
    map.flyTo({ center: [lon, lat], zoom: 17, pitch: 0 });

    const el = document.createElement('div');
    el.style.width = '40px';
    el.style.height = '40px';
    el.style.backgroundColor = '#ef4444';
    el.style.border = '3px solid #ffffff';
    el.style.borderRadius = '50%';
    el.style.boxShadow = '0 6px 16px rgba(0,0,0,0.6)';
    el.style.display = 'flex';
    el.style.alignItems = 'center';
    el.style.justifyContent = 'center';
    el.style.fontSize = '20px';
    el.style.zIndex = '5';
    el.innerHTML = '🎯';

    tempSearchMarker = new maplibregl.Marker({ element: el })
        .setLngLat([lon, lat])
        .addTo(map);
}

document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-container")) searchSuggestions.classList.add("hidden");
    if (!e.target.closest(".city-search-box")) {
        const mainSugg = document.getElementById("mainCitySuggestions");
        const knownSugg = document.getElementById("knownCitySuggestions");
        const visitedSugg = document.getElementById("visitedCitySuggestions");
        if (mainSugg) mainSugg.classList.add("hidden");
        if (knownSugg) knownSugg.classList.add("hidden");
        if (visitedSugg) visitedSugg.classList.add("hidden");
    }
});

function setupCityAutocomplete(inputId, suggestionsId, type) {
    const inp = document.getElementById(inputId), sug = document.getElementById(suggestionsId);
    if (!inp || !sug) return;
    let timeout = null;

    inp.addEventListener("input", function() {
        const query = this.value.trim();
        clearTimeout(timeout);
        if (query.length < 2) return sug.classList.add("hidden");

        timeout = setTimeout(() => {
            fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`)
                .then(res => res.json())
                .then(data => {
                    sug.innerHTML = "";
                    if (data && data.length > 0) {
                        data.forEach(item => {
                            const div = document.createElement("div"); div.className = "suggestion-item"; div.textContent = item.display_name;
                            div.addEventListener("click", () => {
                                addCityToProfileWithPolygon(item, type);
                                inp.value = ""; sug.classList.add("hidden");
                            });
                            sug.appendChild(div);
                        });
                        sug.classList.remove("hidden");
                    } else sug.classList.add("hidden");
                });
        }, 300);
    });
}

function addCityToProfileWithPolygon(item, type) {
    if (isSpectating) return alert("Non puoi modificare il profilo in modalità spettatore!");
    fetch(`https://nominatim.openstreetmap.org/search?format=json&polygon_geojson=1&q=${encodeURIComponent(item.display_name)}&limit=1`)
        .then(res => res.json())
        .then(data => {
            let geojson = null;
            let boundingbox = item.boundingbox;
            if (data && data.length > 0 && data[0].geojson) {
                geojson = data[0].geojson;
                boundingbox = data[0].boundingbox;
            }
            const cityObj = { 
                name: item.display_name.split(",")[0], 
                fullName: item.display_name,
                lat: parseFloat(item.lat), 
                lng: parseFloat(item.lon), 
                geojson: geojson, 
                boundingbox: boundingbox 
            };
            if (type === 'main') {
                if (!userProfile.mainCities) userProfile.mainCities = [];
                if (userProfile.mainCities.length >= 2) return alert("Puoi impostare al massimo 2 città principali!");
                userProfile.mainCities.push(cityObj);
            } else if (type === 'known') {
                if (!userProfile.knownPlaces) userProfile.knownPlaces = [];
                userProfile.knownPlaces.push(cityObj);
            } else if (type === 'visited') {
                if (!userProfile.visitedCities) userProfile.visitedCities = [];
                userProfile.visitedCities.push(cityObj);
            }
            saveState(); 
            renderProfileCityChips(); 
            updateMacroCityMarkers(); 
            updateBoundariesAndUnexploredLayer();
        }).catch(() => {});
}

function renderProfileCityChips() {
    const mainList = document.getElementById("mainCitiesList");
    const knownList = document.getElementById("knownCitiesList");
    const visitedList = document.getElementById("visitedCitiesList");

    if (mainList) {
        mainList.innerHTML = "";
        (userProfile.mainCities || []).forEach((c, idx) => {
            const chip = document.createElement("div"); 
            chip.className = "city-chip main-chip"; 
            chip.innerHTML = `🏠 ${c.name} <span class="btn-remove-chip">✕</span>`;
            chip.querySelector(".btn-remove-chip").addEventListener("click", () => {
                if (isSpectating) return;
                userProfile.mainCities.splice(idx, 1); 
                saveState(); 
                renderProfileCityChips(); 
                updateMacroCityMarkers(); 
                updateBoundariesAndUnexploredLayer(); 
            });
            mainList.appendChild(chip);
        });
    }

    if (knownList) {
        knownList.innerHTML = "";
        (userProfile.knownPlaces || []).forEach((c, idx) => {
            const chip = document.createElement("div"); 
            chip.className = "city-chip known-chip"; 
            chip.innerHTML = `📌 ${c.name} <span class="btn-remove-chip">✕</span>`;
            chip.querySelector(".btn-remove-chip").addEventListener("click", () => {
                if (isSpectating) return;
                userProfile.knownPlaces.splice(idx, 1); 
                saveState(); 
                renderProfileCityChips(); 
                updateMacroCityMarkers(); 
                updateBoundariesAndUnexploredLayer(); 
            });
            knownList.appendChild(chip);
        });
    }

    if (visitedList) {
        visitedList.innerHTML = "";
        (userProfile.visitedCities || []).forEach((c, idx) => {
            const chip = document.createElement("div"); 
            chip.className = "city-chip visited-chip"; 
            chip.innerHTML = `✈️ ${c.name} <span class="btn-remove-chip">✕</span>`;
            chip.querySelector(".btn-remove-chip").addEventListener("click", () => {
                if (isSpectating) return;
                userProfile.visitedCities.splice(idx, 1); 
                saveState(); 
                renderProfileCityChips(); 
                updateMacroCityMarkers(); 
                updateBoundariesAndUnexploredLayer(); 
            });
            visitedList.appendChild(chip);
        });
    }
}

setupCityAutocomplete("mainCitySearchInput", "mainCitySuggestions", 'main');
setupCityAutocomplete("knownCitySearchInput", "knownCitySuggestions", 'known');
setupCityAutocomplete("visitedCitySearchInput", "visitedCitySuggestions", 'visited');

function loadStyleUI() {
    const cLnd = document.getElementById('colorLand');
    const cWat = document.getElementById('colorWater');
    const cPrk = document.getElementById('colorParks');
    const cBch = document.getElementById('colorBeaches');
    const cBui = document.getElementById('colorBuilding');
    const cRoa = document.getElementById('colorRoad');
    const cRai = document.getElementById('colorRailway');
    const iSel = document.getElementById('iconStyleSelect');
    const mCol = document.getElementById('markerCustomColor');

    if (cLnd) cLnd.value = userMapStyle.colors.land || '#0f172a';
    if (cWat) cWat.value = userMapStyle.colors.water || '#1e3a8a';
    if (cPrk) cPrk.value = userMapStyle.colors.parks || '#14532d';
    if (cBch) cBch.value = userMapStyle.colors.beaches || '#d97706';
    if (cBui) cBui.value = userMapStyle.colors.building || '#1e293b';
    if (cRoa) cRoa.value = userMapStyle.colors.road || '#334155';
    if (cRai) cRai.value = userMapStyle.colors.railway || '#64748b';
    if (iSel) iSel.value = userMapStyle.iconStyle;
    if (mCol) mCol.value = userMapStyle.markerColor || '#3b82f6';
}

const applyStyleBtn = document.getElementById('applyStyle');
if (applyStyleBtn) {
    applyStyleBtn.addEventListener('click', () => {
        userMapStyle.colors.land = document.getElementById('colorLand').value;
        userMapStyle.colors.water = document.getElementById('colorWater').value;
        userMapStyle.colors.building = document.getElementById('colorBuilding').value;
        userMapStyle.colors.road = document.getElementById('colorRoad').value;
        userMapStyle.colors.railway = document.getElementById('colorRailway').value;
        userMapStyle.iconStyle = document.getElementById('iconStyleSelect').value;
        userMapStyle.markerColor = document.getElementById('markerCustomColor').value;
        
        localStorage.setItem('My World Map_mapStyle', JSON.stringify(userMapStyle));
        applyMapColors(); 
        renderMarkers(); 
        document.getElementById('styleModal').classList.remove('open');
    });
}

let places = JSON.parse(localStorage.getItem('My World Map_places')) || { "p1": { name: "Casa Mia", icon: "🏠", category: "Casa", tags: ["casa"], note: "Abitazione principale.", photo: "", lat: 41.9028, lng: 12.4964, isPrivate: false } };
let activeMarkers = [], currentSelectedPlaceId = null, pendingCoords = null, isEditingPlace = false;

function saveState() {
    if (isSpectating) return;
    localStorage.setItem('My World Map_places', JSON.stringify(places));
    localStorage.setItem('My World Map_user', JSON.stringify(userProfile));
    updateProfileStats();
}

function getNeonSvgIcon(iconChar, category) {
    const catLower = (category || '').toLowerCase();
    const svgMap = {
        barber: '<svg viewBox="0 0 24 24"><path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm10-13.5l-3 3-1.41-1.41 3-3L16 2.5z"/></svg>',
        cocktail: '<svg viewBox="0 0 24 24"><path d="M7.5 7L5.5 5h13l-2 2M11 9h2v6h-2zM12 17c-2.76 0-5 2.24-5 5h10c0-2.76-2.24-5-5-5z M19 3H5l7 8z"/></svg>',
        gamepad: '<svg viewBox="0 0 24 24"><path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H9v2H7v-2H5v-2h2V9h2v2h2v2zm4.5 1c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5-1.5zm3-3c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>',
        home: '<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',
        star: '<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
        work: '<svg viewBox="0 0 24 24"><path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0-2-.9-2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 15H4V8h16v11z"/></svg>',
        plane: '<svg viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>',
        food: '<svg viewBox="0 0 24 24"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.21 1.79 4 4 4v9h2v-9c2.21 0 4-1.79 4-4V2h-2v7zm12-3v2h-2v3c0 1.1-.9 2-2 2h-1v7h-2v-7h-1c-1.1 0-2-.9-2-2V6h6z"/></svg>',
        coffee: '<svg viewBox="0 0 24 24"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z"/></svg>',
        beer: '<svg viewBox="0 0 24 24"><path d="M4 5v14c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-2h2c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2h-2V5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2zm12 2h2v6h-2V7z"/></svg>',
        gym: '<svg viewBox="0 0 24 24"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 4.86 4.86 6.29 6.29 4.86 7.71 2 10.57l1.43 1.43L4.86 13.43 7 11.29 15.57 20 12 23.57 13.43 25l1.43-1.43 1.43 1.43 2.86-2.86-1.43-1.43 1.43-1.43z"/></svg>',
        nature: '<svg viewBox="0 0 24 24"><path d="M17 12h2L12 2 5 12h2l-5 7h7v4h2v-4h7l-5-7z"/></svg>',
        beach: '<svg viewBox="0 0 24 24"><path d="M12 2a9 9 0 0 0-9 9c0 .7.1 1.3.2 2h17.6c.1-.7.2-1.3.2-2a9 9 0 0 0-9-9zm-1 11.5V21h2v-7.5h-2zM4.9 9h14.2c-.7-2.9-3.3-5-6.6-5s-5.9 2.1-6.6 5z"/></svg>',
        culture: '<svg viewBox="0 0 24 24"><path d="M12 2L2 7h20L12 2zm-7 7h2v9H5V9zm5 0h2v9h-2V9zm5 0h2v9h-2V9zm5 0h2v9h-2V9zM2 20h20v2H2v-2z"/></svg>',
        shopping: '<svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6zm0 2h12l1.5 2h-15L6 4zm-1 4h14v12H5V8zm4 2a3 3 0 0 0 6 0h2a5 5 0 0 1-10 0h2z"/></svg>',
        hotel: '<svg viewBox="0 0 24 24"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>',
        defaultPin: '<svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>'
    };

    if (catLower.includes('barbiere') || catLower.includes('parrucchiere') || iconChar === '💈') return svgMap.barber;
    if (catLower.includes('cocktail') || iconChar === '🍸') return svgMap.cocktail;
    if (catLower.includes('svago') || catLower.includes('cinema') || catLower.includes('teatro') || iconChar === '🎭') return svgMap.gamepad;
    if (catLower.includes('pub') || catLower.includes('birreria') || iconChar === '🍺') return svgMap.beer;
    if (catLower.includes('natura') || catLower.includes('parco') || iconChar === '🌲') return svgMap.nature;
    if (catLower.includes('spiaggia') || catLower.includes('mare') || iconChar === '🏖️') return svgMap.beach;
    if (catLower.includes('cultura') || catLower.includes('monument') || iconChar === '🏛️') return svgMap.culture;
    if (catLower.includes('shopping') || catLower.includes('negozi') || iconChar === '🛍️') return svgMap.shopping;
    if (catLower.includes('hotel') || catLower.includes('viaggio') || iconChar === '🧳') return svgMap.hotel;
    if (catLower.includes('casa') || iconChar === '🏠') return svgMap.home;
    if (catLower.includes('lavoro') || iconChar === '💼') return svgMap.work;
    if (catLower.includes('aeroporto') || iconChar === '✈️') return svgMap.plane;
    if (catLower.includes('ristorante') || catLower.includes('cibo') || iconChar === '🍽️') return svgMap.food;
    if (catLower.includes('caffè') || catLower.includes('bar') || iconChar === '☕') return svgMap.coffee;
    if (catLower.includes('sport') || catLower.includes('palestra') || iconChar === '🏋️') return svgMap.gym;
    if (iconChar === '⭐') return svgMap.star;
    
    return svgMap.defaultPin;
}

function createMarkerElement(item) {
    const el = document.createElement('div');
    el.className = 'custom-pin-wrapper';
    el.style.setProperty('--marker-color', userMapStyle.markerColor || '#3b82f6');
    if (userMapStyle.iconStyle === 'neon') {
        const svgCode = getNeonSvgIcon(item.icon, item.category);
        el.innerHTML = `<div class="pin-neon"><div class="svg-icon">${svgCode}</div></div>`;
    } else if (userMapStyle.iconStyle === 'vintage') {
        el.innerHTML = `<div class="pin-vintage"><span>${item.icon}</span></div>`;
    } else if (userMapStyle.iconStyle === 'arcade') {
        el.innerHTML = `<div class="pin-arcade"><span>${item.icon}</span></div>`;
    } else {
        el.innerHTML = `<div class="pin-classico"><span>${item.icon}</span></div>`;
    }
    return el;
}

function renderMarkers() {
    activeMarkers.forEach(m => m.remove()); 
    activeMarkers = [];
    const geojsonFeatures = [];

    Object.keys(places).forEach(id => {
        const item = places[id];
        if (activeFilterCategory !== "ALL") {
            if (activeFilterCategory === "✈️") {
                if (item.icon !== "✈️" && !item.category.toLowerCase().includes("aeroporto") && !item.category.toLowerCase().includes("viaggio")) return;
            } else if (!item.category.includes(activeFilterCategory) && item.icon !== activeFilterCategory) {
                return;
            }
        }
        geojsonFeatures.push({
            type: 'Feature',
            properties: { id: id, ...item },
            geometry: { type: 'Point', coordinates: [item.lng, item.lat] }
        });
    });

    const source = map.getSource('places-clustered-source');
    if (source) {
        source.setData({ type: 'FeatureCollection', features: geojsonFeatures });
        const unclusteredFeatures = map.querySourceFeatures('places-clustered-source', { filter: ['!', ['has', 'point_count']] });
        const seenIds = new Set();
        unclusteredFeatures.forEach(feature => {
            const item = feature.properties;
            const id = item.id;
            if (!seenIds.has(id) && places[id]) {
                seenIds.add(id);
                const el = createMarkerElement(places[id]);
                el.addEventListener('click', (e) => { e.stopPropagation(); removeTempSearchMarker(); openPlace(id); });
                activeMarkers.push(new maplibregl.Marker({ element: el, anchor: 'bottom' }).setLngLat([places[id].lng, places[id].lat]).addTo(map));
            }
        });
    }
}

function loadProfileUI() {
    const nameInput = document.getElementById('profileNameInput');
    if (nameInput) nameInput.value = userProfile.name || "";

    const imgEl = document.getElementById("profileAvatarImg");
    const placeholderEl = document.getElementById("avatarPlaceholder");
    if (userProfile.avatar && imgEl && placeholderEl) { 
        imgEl.src = userProfile.avatar; 
        imgEl.classList.remove("hidden"); 
        placeholderEl.classList.add("hidden"); 
    } else if(imgEl && placeholderEl) { 
        imgEl.classList.add("hidden"); 
        placeholderEl.classList.remove("hidden"); 
    }
    renderProfileCityChips(); 
    updateProfileStats();
}

function loadSettingsUI() {
    const settingsLangSel = document.getElementById('settingsLanguageSelect');
    if (settingsLangSel) settingsLangSel.value = userProfile.language || "it";
}

function updateProfileStats() { 
    const lang = userProfile.language || 'it';
    const dict = translations[lang] || translations.it;

    const totalPins = Object.keys(places).length;
    const allCities = [...(userProfile.mainCities || []), ...(userProfile.knownPlaces || []), ...(userProfile.visitedCities || [])];
    const uniqueCitiesCount = allCities.length;

    const countriesSet = new Set();
    allCities.forEach(c => {
        if (c.fullName) {
            const parts = c.fullName.split(',');
            countriesSet.add(parts[parts.length - 1].trim());
        }
    });
    const uniqueCountriesCount = countriesSet.size;

    let airportsCount = 0;
    Object.values(places).forEach(p => {
        if (p.icon === "✈️" || (p.category && p.category.toLowerCase().includes("aeroporto"))) {
            airportsCount++;
        }
    });

    const mainCitiesCount = (userProfile.mainCities || []).length;
    let polygonCount = allCities.filter(c => c.geojson).length;
    let explorationPercent = Math.min(100, (polygonCount * 2.5 + uniqueCitiesCount * 1.5)).toFixed(1);

const yearCounts = {};
Object.values(places || {}).forEach(p => {
    if (!p || !p.date) return;
    const match = String(p.date).match(/\b(19|20)\d{2}\b/);
    if (match) {
        const yr = match[0];
        yearCounts[yr] = (yearCounts[yr] || 0) + 1;
    }
});

let mostActiveYear = "—";
let maxYearCount = 0;
Object.entries(yearCounts).forEach(([yr, count]) => {
    if (count > maxYearCount) {
        maxYearCount = count;
        mostActiveYear = `${yr} (${count})`;
    }
});
    const statsContainer = document.getElementById("advancedStatsContainer");
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.85rem; margin-top: 12px; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px;">
                <div>${dict.statsExploredCities} <b>${uniqueCitiesCount}</b></div>
                <div>${dict.statsExploredCountries} <b>${uniqueCountriesCount}</b></div>
                <div>${dict.statsMarkedPlaces} <b>${totalPins}</b></div>
                <div>${dict.statsMainCities} <b>${mainCitiesCount}</b></div>
                <div>${dict.statsAirportsUsed} <b>${airportsCount}</b></div>
                <div>${dict.statMostActiveYear} <b>${mostActiveYear}</b></div>
            </div>
        `;
    }
}

const profileAvatarFileInput = document.getElementById('profileAvatarFileInput');
if (profileAvatarFileInput) {
    profileAvatarFileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            if (!file.type.startsWith('image/')) return alert('Seleziona un file immagine.');
            compressImageToBase64(file, 300, 0.7, (compressedAvatar) => {
                userProfile.avatar = compressedAvatar;
                const img = document.getElementById("profileAvatarImg");
                const place = document.getElementById("avatarPlaceholder");
                if (img) { img.src = userProfile.avatar; img.classList.remove("hidden"); }
                if (place) place.classList.add("hidden");
            });
        }
    });
}

const saveProfileAvatarBtn = document.getElementById("saveProfileAvatar");
if (saveProfileAvatarBtn) {
    saveProfileAvatarBtn.addEventListener("click", () => {
        const nameInput = document.getElementById("profileNameInput");
        userProfile.name = nameInput ? (nameInput.value.trim() || "Utente") : "Utente";
        saveState(); 
        loadProfileUI(); 
        document.getElementById("profileModal").classList.remove("open");
    });
}
const saveSettingsBtn = document.getElementById("saveSettingsBtn");
if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener("click", () => {
        const settingsLangSel = document.getElementById("settingsLanguageSelect");
        if (settingsLangSel) {
            userProfile.language = settingsLangSel.value;
        }
        saveState();
        applyLanguageTranslations();
        document.getElementById("settingsModal").classList.remove("open");
         });
}

const placeSheet = document.getElementById("placeSheet");

function openPlace(id) {
    currentSelectedPlaceId = id; 
    const place = places[id]; 
    if (!place) return;
    
    const lang = userProfile.language || 'it';
    const dict = translations[lang] || translations.it;

    document.getElementById("placeIcon").textContent = place.icon;
    document.getElementById("placeName").textContent = place.name;
    document.getElementById("placeCategory").textContent = `${place.icon} ${place.category}`;
    document.getElementById("placeNote").textContent = place.note || dict.noNotes;

let dateEl = document.getElementById("placeDate");
if (!dateEl) {
    dateEl = document.createElement("div");
    dateEl.id = "placeDate";
    dateEl.style.fontSize = "0.85rem";
    dateEl.style.opacity = "0.85";
    dateEl.style.marginTop = "4px";
    dateEl.style.color = "#38bdf8";
    document.getElementById("placeCategory").insertAdjacentElement("afterend", dateEl);
}
dateEl.textContent = place.date ? `📅 ${place.date}` : "";
dateEl.style.display = place.date ? "block" : "none";
    let coordsEl = document.getElementById("placeCoords");
    if (!coordsEl) {
        coordsEl = document.createElement("div"); 
        coordsEl.id = "placeCoords";
        coordsEl.style.fontSize = "0.85rem"; 
        coordsEl.style.opacity = "0.75"; 
        coordsEl.style.marginTop = "6px"; 
        coordsEl.style.color = "#38bdf8";
        document.getElementById("placeCategory").insertAdjacentElement("afterend", coordsEl);
    }
    coordsEl.innerHTML = `📍 ${toSexagesimal(place.lat, false)}, ${toSexagesimal(place.lng, true)}`;

    const airportFlyContainer = document.getElementById("airportFlyContainer");
    const airportSelect = document.getElementById("airportDestinationSelect");
    if (place.icon === "✈️" || place.category.toLowerCase().includes("aeroporto")) {
        airportSelect.innerHTML = `<option value="">${dict.selectDestination}</option>`;
        let otherAirportsFound = false;
        Object.keys(places).forEach(otherId => {
            if (otherId !== id) {
                const otherPlace = places[otherId];
                if (otherPlace.icon === "✈️" || otherPlace.category.toLowerCase().includes("aeroporto")) {
                    otherAirportsFound = true;
                    const opt = document.createElement("option"); opt.value = otherId; opt.textContent = `✈️ ${otherPlace.name}`;
                    airportSelect.appendChild(opt);
                }
            }
        });
        if (otherAirportsFound) airportFlyContainer.classList.remove("hidden");
        else airportFlyContainer.classList.add("hidden");
    } else airportFlyContainer.classList.add("hidden");

    const imgContainer = document.getElementById("placeImageContainer");
    if (place.photo) { 
        document.getElementById("placeImage").src = place.photo; 
        imgContainer.classList.remove("hidden"); 
    } else {
        imgContainer.classList.add("hidden");
    }

    const tagsContainer = document.getElementById("placeTags"); 
    tagsContainer.innerHTML = "";
    (place.tags || []).forEach(t => { 
        if(t && t.trim()) { 
            const span = document.createElement("span"); 
            span.textContent = `#${t.trim()} `; 
            tagsContainer.appendChild(span); 
        } 
    });
    
    if (placeSheet) {
        placeSheet.classList.add("open");
    }
}

let flightOverlayEl = null;
let flightAnimFrameId = null;

function clearFlightTrail() {
    if (flightAnimFrameId) {
        cancelAnimationFrame(flightAnimFrameId);
        flightAnimFrameId = null;
    }
    if (flightOverlayEl) {
        flightOverlayEl.remove();
        flightOverlayEl = null;
    }
}

function animateFlightWithTrail(startLngLat, endLngLat, durationMs = 3500, onComplete) {
    clearFlightTrail();

    const mapContainer = map.getContainer();
    const width = mapContainer.clientWidth || window.innerWidth;
    const height = mapContainer.clientHeight || window.innerHeight;

    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 50;
        overflow: hidden;
    `;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';

    const glowPath = document.createElementNS(svgNS, 'path');
    glowPath.setAttribute('fill', 'none');
    glowPath.setAttribute('stroke', '#38bdf8');
    glowPath.setAttribute('stroke-width', '8');
    glowPath.setAttribute('stroke-linecap', 'round');
    glowPath.setAttribute('stroke-linejoin', 'round');
    glowPath.setAttribute('opacity', '0.55');

    const corePath = document.createElementNS(svgNS, 'path');
    corePath.setAttribute('fill', 'none');
    corePath.setAttribute('stroke', '#ffffff');
    corePath.setAttribute('stroke-width', '3.5');
    corePath.setAttribute('stroke-linecap', 'round');
    corePath.setAttribute('stroke-linejoin', 'round');
    corePath.setAttribute('opacity', '0.95');

    svg.appendChild(glowPath);
    svg.appendChild(corePath);

    const planeEl = document.createElement('div');
    planeEl.style.cssText = `
        position: absolute;
        left: 0;
        top: 0;
        font-size: 30px;
        line-height: 1;
        transform: translate(-50%, -50%);
        filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.75));
        will-change: transform;
    `;
    planeEl.innerHTML = '<span style="display:inline-block;">✈️</span>';
    const planeIcon = planeEl.firstElementChild;

    overlay.appendChild(svg);
    overlay.appendChild(planeEl);
    mapContainer.appendChild(overlay);
    flightOverlayEl = overlay;

    map.flyTo({
        center: endLngLat,
        zoom: 15,
        pitch: 30,
        speed: 1.1,
        curve: 1.4,
        duration: durationMs,
        essential: true
    });

    const startTime = performance.now();
    const totalSamples = 80;

    function frame(now) {
        if (!flightOverlayEl) return;

        const elapsed = now - startTime;
        const rawT = Math.min(elapsed / durationMs, 1);
        const easedT = rawT < 0.5
            ? 2 * rawT * rawT
            : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

        const pStart = map.project(startLngLat);
        const pEnd = map.project(endLngLat);

        const midX = (pStart.x + pEnd.x) / 2;
        const midY = (pStart.y + pEnd.y) / 2;
        const dx = pEnd.x - pStart.x;
        const dy = pEnd.y - pStart.y;
        const dist = Math.hypot(dx, dy);

        const lift = Math.min(dist * 0.28, 140);
        const ctrlX = midX - (dy / (dist || 1)) * (lift * 0.2);
        const ctrlY = midY + (dx / (dist || 1)) * (lift * 0.2) - lift;

        // Genera tutti i punti della curva completa
        const curvePoints = [];
        for (let i = 0; i <= totalSamples; i++) {
            const u = i / totalSamples;
            const inv = 1 - u;
            const x = inv * inv * pStart.x + 2 * inv * u * ctrlX + u * u * pEnd.x;
            const y = inv * inv * pStart.y + 2 * inv * u * ctrlY + u * u * pEnd.y;
            curvePoints.push({ x, y });
        }

        // Posizione esatta dell'aereo lungo la curva in base a easedT
        const exactIdx = easedT * totalSamples;
        const baseIdx = Math.min(Math.floor(exactIdx), totalSamples - 1);
        const frac = exactIdx - baseIdx;

        const ptA = curvePoints[baseIdx];
        const ptB = curvePoints[baseIdx + 1];
        const planeX = ptA.x + (ptB.x - ptA.x) * frac;
        const planeY = ptA.y + (ptB.y - ptA.y) * frac;

        // Costruisce la scia dall'inizio fino esattamente a (planeX, planeY)
        const drawnPoints = curvePoints.slice(0, baseIdx + 1);
        drawnPoints.push({ x: planeX, y: planeY });

        const d = drawnPoints
            .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
            .join(' ');

        glowPath.setAttribute('d', d);
        corePath.setAttribute('d', d);

        // Allinea centro dell'aereo e angolo di volo alla tangente del segmento
        planeEl.style.transform = `translate(${planeX.toFixed(1)}px, ${planeY.toFixed(1)}px)`;
        const angleDeg = (Math.atan2(ptB.y - ptA.y, ptB.x - ptA.x) * 180 / Math.PI) + 45;
        planeIcon.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;

        if (rawT < 1) {
            flightAnimFrameId = requestAnimationFrame(frame);
        } else {
            if (typeof onComplete === 'function') onComplete();
            setTimeout(() => {
                clearFlightTrail();
            }, 1200);
        }
    }

    flightAnimFrameId = requestAnimationFrame(frame);
}

const flyToAirportBtn = document.getElementById("flyToAirportBtn");
if (flyToAirportBtn) {
    flyToAirportBtn.addEventListener("click", () => {
        const destId = document.getElementById("airportDestinationSelect").value;
        if (!destId) return alert("Seleziona un aeroporto di destinazione!");
        const destPlace = places[destId];
        const originPlace = places[currentSelectedPlaceId];
        if (destPlace) {
            playSound('flight');
            if (placeSheet) placeSheet.classList.remove("open");

            if (originPlace) {
                animateFlightWithTrail(
                    [originPlace.lng, originPlace.lat],
                    [destPlace.lng, destPlace.lat],
                    3500,
                    () => openPlace(destId)
                );
            } else {
                map.flyTo({ center: [destPlace.lng, destPlace.lat], zoom: 15, pitch: 30, duration: 2500 });
                setTimeout(() => openPlace(destId), 2500);
            }
        }
    });
}

const deletePlaceBtn = document.getElementById("deletePlaceBtn");
if (deletePlaceBtn) {
    deletePlaceBtn.addEventListener("click", () => {
        if (currentSelectedPlaceId && confirm("Eliminare questo pin?")) { 
            delete places[currentSelectedPlaceId]; 
            saveState(); 
            if (placeSheet) placeSheet.classList.remove("open"); 
            renderMarkers(); 
        }
    });
}

const movePlaceBtn = document.getElementById("movePlaceBtn");
if (movePlaceBtn) {
    movePlaceBtn.addEventListener("click", () => {
        if (!currentSelectedPlaceId) return;
        isMovingExistingPlace = true;
        if (placeSheet) placeSheet.classList.remove("open");
        document.getElementById("mapPicker").classList.remove("hidden");
        const place = places[currentSelectedPlaceId];
        if (place) { map.flyTo({ center: [place.lng, place.lat], zoom: 16 }); }
    });
}

const editPlaceBtn = document.getElementById("editPlaceBtn");
if (editPlaceBtn) {
    editPlaceBtn.addEventListener("click", () => {
        const place = places[currentSelectedPlaceId]; 
        if (!place) return;
        const lang = userProfile.language || 'it';
        const dict = translations[lang] || translations.it;
        isEditingPlace = true;
        document.getElementById("modalTitle").textContent = dict.editPinTitle;
        document.getElementById("placeInput").value = place.name;
        document.getElementById("customEmojiInput").value = place.icon;
        document.getElementById("tagsInput").value = (place.tags || []).join(",");
        document.getElementById("noteInput").value = place.note || "";
        if (document.getElementById("pinDateInput")) document.getElementById("pinDateInput").value = place.date || "";
        
        if (place.photo) {
            currentBase64Photo = place.photo; 
            modalPhotoPreview.src = place.photo;
            dropZoneContent.classList.add('hidden'); 
            imagePreviewWrapper.classList.remove('hidden');
        } else if (removePhotoBtn) {
            removePhotoBtn.click();
        }

        if (placeSheet) placeSheet.classList.remove("open"); 
        document.getElementById("addModal").classList.add("open");
        ;
    });
}

const gpsButton = document.getElementById("gpsButton");
if (gpsButton) {
    gpsButton.addEventListener("click", () => {
        if (!navigator.geolocation) return alert("Geolocalizzazione non supportata.");
        navigator.geolocation.getCurrentPosition(pos => {
            const lng = pos.coords.longitude, lat = pos.coords.latitude;
            removeTempSearchMarker();
            map.flyTo({ center: [lng, lat], zoom: 16, pitch: 0 });
            if (gpsMarker) gpsMarker.remove();
            const el = document.createElement('div'); el.className = 'gps-marker-dot';
            gpsMarker = new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(map);
        }, err => alert(`Errore GPS: ${err.message}`), { enableHighAccuracy: true, timeout: 10000 });
    });
}

const addOptionButton = document.getElementById("addOptionButton");
if (addOptionButton) {
    addOptionButton.addEventListener("click", () => {
        document.getElementById("mapPicker").classList.remove("hidden");
    });
}

const cancelPick = document.getElementById("cancelPick");
if (cancelPick) {
    cancelPick.addEventListener("click", () => { 
        isMovingExistingPlace = false;
        document.getElementById("mapPicker").classList.add("hidden"); 
        removeTempSearchMarker(); 
    });
}

const confirmPick = document.getElementById("confirmPick");
if (confirmPick) {
    confirmPick.addEventListener("click", () => {
        const center = map.getCenter(); 
        const lat = center.lat;
        const lng = center.lng;

        if (isMovingExistingPlace && currentSelectedPlaceId) {
            if (places[currentSelectedPlaceId]) {
                places[currentSelectedPlaceId].lat = lat;
                places[currentSelectedPlaceId].lng = lng;
                saveState();
                renderMarkers();
                playSound('pop');
                alert("✅ Posizione del pin aggiornata con successo!");
            }
            isMovingExistingPlace = false;
            document.getElementById("mapPicker").classList.add("hidden");
            openPlace(currentSelectedPlaceId);
            return;
        }

        const allAllowedAreas = [
            ...(userProfile.mainCities || []),
            ...(userProfile.knownPlaces || []),
            ...(userProfile.visitedCities || [])
        ];

        if (allAllowedAreas.length === 0) {
            alert("⚠️ Prima di aggiungere un pin, devi aggiungere almeno una città principale, un luogo conosciuto o una città visitata nel tuo Profilo!");
            return;
        }

        let isInsideAllowedArea = false;
        allAllowedAreas.forEach(city => {
            if (city.geojson && isPointInsideGeojson({ lat, lng }, city.geojson)) isInsideAllowedArea = true;
            if (!isInsideAllowedArea && city.boundingbox && city.boundingbox.length === 4) {
                const [latMin, latMax, lonMin, lonMax] = city.boundingbox.map(Number);
                if (lat >= latMin && lat <= latMax && lng >= lonMin && lng <= lonMax) isInsideAllowedArea = true;
            }
            if (Math.hypot(lat - city.lat, lng - city.lng) < 0.15) isInsideAllowedArea = true;
        });

        if (!isInsideAllowedArea) {
            const lang = userProfile.language || 'it';
            const dict = translations[lang] || translations.it;
            alert(dict.safetyBlockMsg);
            return;
        }

        pendingCoords = { lat: lat, lng: lng }; 
        isEditingPlace = false;
        const lang = userProfile.language || 'it';
        const dict = translations[lang] || translations.it;
        document.getElementById("modalTitle").textContent = dict.newPinTitle;
        document.getElementById("placeInput").value = ""; 
        document.getElementById("customEmojiInput").value = "";
        document.getElementById("tagsInput").value = ""; 
        document.getElementById("noteInput").value = ""; 
        if (document.getElementById("pinDateInput")) document.getElementById("pinDateInput").value = "";
        if(removePhotoBtn) removePhotoBtn.click();
        removeTempSearchMarker();
        document.getElementById("mapPicker").classList.add("hidden"); 
        document.getElementById("addModal").classList.add("open");        
    });
}

const savePlace = document.getElementById("savePlace");
if (savePlace) {
    savePlace.addEventListener("click", () => {
        const name = document.getElementById("placeInput").value.trim(); 
        if (!name) return alert("Inserisci un nome!");
        const customEmoji = document.getElementById("customEmojiInput").value.trim();
        const [catName, defaultIcon] = document.getElementById("iconCategorySelect").value.split("|");
        const icon = customEmoji || defaultIcon;
        removeTempSearchMarker();

        const lang = userProfile.language || 'it';
        const dict = translations[lang] || translations.it;

        if (isEditingPlace && currentSelectedPlaceId) {
            places[currentSelectedPlaceId].name = name; 
            places[currentSelectedPlaceId].icon = icon;
            places[currentSelectedPlaceId].category = catName; 
            places[currentSelectedPlaceId].tags = document.getElementById("tagsInput").value.split(",");
            places[currentSelectedPlaceId].photo = currentBase64Photo; 
            places[currentSelectedPlaceId].note = document.getElementById("noteInput").value || dict.noNotes;
            places[currentSelectedPlaceId].date = document.getElementById("pinDateInput") ? document.getElementById("pinDateInput").value.trim() : "";
            renderMarkers(); 
            saveState(); 
            document.getElementById("addModal").classList.remove("open"); 
            openPlace(currentSelectedPlaceId);
        } else {
            const id = `place-${Date.now()}`;
            places[id] = { 
                name: name, 
                icon: icon, 
                category: catName, 
                tags: document.getElementById("tagsInput").value.split(","), 
                photo: currentBase64Photo, 
                note: document.getElementById("noteInput").value || dict.noNotes, 
                date: document.getElementById("pinDateInput") ? document.getElementById("pinDateInput").value.trim() : "",
                lat: pendingCoords.lat, 
                lng: pendingCoords.lng
            };
            playSound('pop');
            renderMarkers(); 
            saveState(); 
            document.getElementById("addModal").classList.remove("open"); 
            ;
            openPlace(id);
        }
    });
}

const closeModal = document.getElementById("closeModal");
if (closeModal) {
    closeModal.addEventListener("click", () => { 
        document.getElementById("addModal").classList.remove("open"); 
        ;
        removeTempSearchMarker(); 
    });
}

// ==========================================
// 📐 FUNZIONE DI SEMPLIFICAZIONE GEOMETRICA
// ==========================================
function simplifyRing(ring, maxPoints = 80) {
    if (!Array.isArray(ring) || ring.length <= maxPoints) return ring;
    const step = Math.ceil(ring.length / maxPoints);
    const simplified = [];
    for (let i = 0; i < ring.length; i += step) {
        simplified.push(ring[i]);
    }
    if (simplified.length > 0) {
        const first = simplified[0];
        const last = simplified[simplified.length - 1];
        if (first[0] !== last[0] || first[1] !== last[1]) {
            simplified.push([first[0], first[1]]);
        }
    }
    return simplified;
}

// ==========================================
// 📥 FUNZIONE DI ESPORTAZIONE (Con confini reali alleggeriti)
// ==========================================
const exportJsonBtn = document.getElementById("exportJsonBtn");

if (exportJsonBtn) {
    exportJsonBtn.addEventListener("click", async () => {
        const exportPlaces = JSON.parse(JSON.stringify(places || {}));
        Object.keys(exportPlaces).forEach(id => {
            if (exportPlaces[id]) exportPlaces[id].photo = "";
        });

        const exportProfile = JSON.parse(JSON.stringify(userProfile || {}));
        exportProfile.avatar = "";

        // Semplifichiamo i GeoJSON per mantenere le forme reali ma pesare pochi KB
        ["mainCities", "knownPlaces", "visitedCities"].forEach(key => {
            if (Array.isArray(exportProfile[key])) {
                exportProfile[key].forEach(city => {
                    if (city.geojson && city.geojson.coordinates) {
                        if (city.geojson.type === 'Polygon') {
                            city.geojson.coordinates = city.geojson.coordinates.map(ring => simplifyRing(ring, 80));
                        } else if (city.geojson.type === 'MultiPolygon') {
                            city.geojson.coordinates = city.geojson.coordinates.map(poly => poly.map(ring => simplifyRing(ring, 60)));
                        }
                    }
                });
            } else {
                exportProfile[key] = [];
            }
        });

        const backupData = {
            backupVersion: 3,
            places: exportPlaces,
            userProfile: exportProfile
        };

        const dataStr = JSON.stringify(backupData);

        // 📱 Sulle app mobile usiamo la condivisione nativa o il modale sicuro,
        // bypassando il blocco della cartella Download di Android
        const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        
        if (isMobile && navigator.share) {
            try {
                await navigator.share({
                    title: 'Backup My World Map',
                    text: dataStr
                });
                return;
            } catch (e) {
                // Se l'utente chiude il pannello di condivisione, apre comunque il modale
            }
        }

        // Apre la schermata pulita con il testo e il tasto "Copia Codice"
        showJsonExportModal(dataStr);
    });
}
function showJsonExportModal(jsonData) {
    const oldModal = document.getElementById('jsonExportModal');
    if (oldModal) oldModal.remove();

    const sizeKb = (new Blob([jsonData]).size / 1024).toFixed(1);
    const modal = document.createElement('div');
    modal.id = 'jsonExportModal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:1000000;display:flex;align-items:center;justify-content:center;padding:16px;';

    modal.innerHTML = `
        <div style="background:#1e293b;color:#f8fafc;padding:20px;border-radius:14px;width:100%;max-width:480px;box-shadow:0 10px 30px rgba(0,0,0,0.6);display:flex;flex-direction:column;gap:12px;border:1px solid #334155;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <h3 style="margin:0;font-size:17px;color:#38bdf8;">💾 Esporta Backup (${sizeKb} KB)</h3>
                <button id="closeJsonModalX" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;">✕</button>
            </div>
            <p style="margin:0;font-size:13px;color:#cbd5e1;line-height:1.4;">
                Copia il codice qui sotto e salvalo nelle Note, oppure invialo a te stesso su WhatsApp/Email.
            </p>
            <textarea id="jsonTextarea" readonly style="width:100%;height:130px;background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:10px;font-family:monospace;font-size:11px;resize:none;box-sizing:border-box;">${jsonData}</textarea>
            <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;">
                ${navigator.share ? `<button id="shareTextJsonBtn" style="background:#10b981;color:white;border:none;padding:10px 14px;border-radius:8px;cursor:pointer;font-weight:600;font-size:13px;flex:1;">📤 Condividi Testo</button>` : ''}
                <button id="copyJsonBtn" style="background:#0284c7;color:white;border:none;padding:10px 14px;border-radius:8px;cursor:pointer;font-weight:600;font-size:13px;flex:1;">📋 Copia Codice</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const textarea = document.getElementById('jsonTextarea');
    textarea.addEventListener('click', () => textarea.select());

    document.getElementById('copyJsonBtn').addEventListener('click', () => {
        textarea.focus();
        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);
        let copied = false;
        try { copied = document.execCommand('copy'); } catch (err) {}

        if (copied) {
            alert("✅ Backup copiato negli appunti! Ora puoi incollarlo dove vuoi.");
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(textarea.value)
                .then(() => alert("✅ Backup copiato negli appunti!"))
                .catch(() => alert("⚠️ Copia automatica bloccata: tieni premuto sul testo azzurro e seleziona 'Copia'."));
        } else {
            alert("⚠️ Tieni premuto sul testo azzurro e seleziona 'Copia'.");
        }
    });

    const shareTextBtn = document.getElementById('shareTextJsonBtn');
    if (shareTextBtn) {
        shareTextBtn.addEventListener('click', () => {
            navigator.share({ title: 'Backup My World Map', text: jsonData }).catch(() => {});
        });
    }

    document.getElementById('closeJsonModalX').addEventListener('click', () => modal.remove());
}

function rebuildCityGeojson(profile) {
    ['mainCities', 'knownPlaces', 'visitedCities'].forEach(key => {
        if (profile[key]) {
            profile[key].forEach(city => {
                if (!city.geojson && city.boundingbox && city.boundingbox.length === 4) {
                    const [latMin, latMax, lonMin, lonMax] = city.boundingbox.map(Number);
                    city.geojson = {
                        type: "Polygon",
                        coordinates: [[
                            [lonMin, latMin],
                            [lonMax, latMin],
                            [lonMax, latMax],
                            [lonMin, latMax],
                            [lonMin, latMin]
                        ]]
                    };
                }
            });
        }
    });
}

async function processImportedJsonString(rawString) {
    try {
        const importedData = JSON.parse(rawString.trim());
        if (!importedData || !importedData.places || !importedData.userProfile) {
            alert("❌ Dati di backup non validi o incompleti.");
            return false;
        }

        if (!confirm("⚠️ Importando questo backup i dati attuali verranno sovrascritti. Vuoi procedere?")) {
            return false;
        }

        const settingsModal = document.getElementById("settingsModal");
        if (settingsModal) settingsModal.classList.remove("open");

        userProfile.name = importedData.userProfile.name || "Utente";
        userProfile.avatar = importedData.userProfile.avatar || "";
        userProfile.language = importedData.userProfile.language || "it";
        
        userProfile.mainCities = importedData.userProfile.mainCities || [];
        userProfile.knownPlaces = importedData.userProfile.knownPlaces || [];
        userProfile.visitedCities = importedData.userProfile.visitedCities || [];
        
        places = importedData.places || {};

        ['mainCities', 'knownPlaces', 'visitedCities'].forEach(key => {
            if (Array.isArray(userProfile[key])) {
                userProfile[key].forEach(city => {
                    if (!city.geojson && city.boundingbox && city.boundingbox.length === 4) {
                        const [latMin, latMax, lonMin, lonMax] = city.boundingbox.map(Number);
                        city.geojson = {
                            type: "Polygon",
                            coordinates: [[
                                [lonMin, latMin],
                                [lonMin, latMax],
                                [lonMax, latMax],
                                [lonMax, latMin],
                                [lonMin, latMin]
                            ]]
                        };
                    }
                });
            }
        });

        saveState();

        renderMarkers();
        updateMacroCityMarkers();
        updateBoundariesAndUnexploredLayer();
        applyLanguageTranslations();
        loadProfileUI();
        loadSettingsUI();

        if (typeof map !== 'undefined' && map.triggerRepaint) {
            map.triggerRepaint();
        }

        alert("✅ Backup importato con successo! Confini reali e PIN ripristinati all'istante.");
        return true;

    } catch (err) {
        console.error("Errore importazione:", err);
        alert("❌ Formato JSON non valido o errore durante l'importazione.");
        return false;
    }
}

const importJsonBtn = document.getElementById("importJsonBtn");
const importJsonFileInput = document.getElementById("importJsonFileInput");

if (importJsonBtn && importJsonFileInput) {
    importJsonFileInput.setAttribute("accept", ".json,.txt,application/json,text/plain");
    importJsonBtn.addEventListener("click", () => {
        const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (!isMobile) {
            importJsonFileInput.click();
            return;
        }
        showJsonImportModal();
    });

    importJsonFileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async (event) => {
            await processImportedJsonString(event.target.result);
            importJsonFileInput.value = "";
        };
        reader.readAsText(file);
    });
}

function showJsonImportModal() {
    const oldModal = document.getElementById('jsonImportModal');
    if (oldModal) oldModal.remove();

    const modal = document.createElement('div');
    modal.id = 'jsonImportModal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:1000000;display:flex;align-items:center;justify-content:center;padding:16px;';

    modal.innerHTML = `
        <div style="background:#1e293b;color:#f8fafc;padding:20px;border-radius:14px;width:100%;max-width:480px;box-shadow:0 10px 30px rgba(0,0,0,0.6);display:flex;flex-direction:column;gap:12px;border:1px solid #334155;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <h3 style="margin:0;font-size:17px;color:#38bdf8;">📤 Importa Backup</h3>
                <button id="closeImportModalX" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;">✕</button>
            </div>
            <button id="chooseFileImportBtn" style="background:#334155;color:white;border:1px solid #475569;padding:10px;border-radius:8px;cursor:pointer;font-weight:600;font-size:13px;">📁 Scegli file .json dal telefono</button>
            <div style="text-align:center;font-size:12px;color:#94a3b8;">— OPPURE INCOLLA IL CODICE QUI SOTTO —</div>
            <textarea id="pasteJsonTextarea" placeholder='Incolla qui il codice che inizia con {"places":...' style="width:100%;height:120px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:10px;font-family:monospace;font-size:11px;resize:none;box-sizing:border-box;"></textarea>
            <button id="confirmPasteImportBtn" style="background:#0284c7;color:white;border:none;padding:10px 14px;border-radius:8px;cursor:pointer;font-weight:600;font-size:13px;">✅ Ripristina da Codice Incollato</button>
        </div>
    `;

    document.body.appendChild(modal);

    document.getElementById('chooseFileImportBtn').addEventListener('click', () => {
        modal.remove();
        importJsonFileInput.click();
    });

    document.getElementById('confirmPasteImportBtn').addEventListener('click', async () => {
        const pasted = document.getElementById('pasteJsonTextarea').value;
        if (!pasted.trim()) {
            return alert("Incolla prima il codice JSON!");
        }
        const success = await processImportedJsonString(pasted);
        if (success) {
            modal.remove();
        }
    });

    document.getElementById('closeImportModalX').addEventListener('click', () => modal.remove());
}

const settingsButton = document.getElementById("settingsButton");
if (settingsButton) {
    settingsButton.addEventListener("click", () => {
        loadSettingsUI();
        document.getElementById("settingsModal").classList.add("open");
        ;
    });
}

const closeSheet = document.getElementById("closeSheet");
if (closeSheet) closeSheet.addEventListener("click", () => {
    placeSheet.classList.remove("open");
});

const styleButton = document.getElementById("styleButton");
const closeStyle = document.getElementById("closeStyle");
if (styleButton) styleButton.addEventListener("click", () => { loadStyleUI(); document.getElementById("styleModal").classList.add("open"); ; });
if (closeStyle) closeStyle.addEventListener("click", () => { document.getElementById("styleModal").classList.remove("open"); ; });

const profileNavBtn = document.getElementById("profileNavBtn");
const closeProfile = document.getElementById("closeProfile");
if (profileNavBtn) {
    profileNavBtn.addEventListener("click", (e) => { 
        e.stopPropagation(); 
        loadProfileUI(); 
        document.getElementById("profileModal").classList.add("open"); 
        ;
    });
}
if (closeProfile) {
    closeProfile.addEventListener("click", () => {
        document.getElementById("profileModal").classList.remove("open");
        ;
    });
}

const openDiaryBtn = document.getElementById("openDiaryBtn");
const diaryModal = document.getElementById("diaryModal");
const closeDiaryBtn = document.getElementById("closeDiaryBtn");
const diaryPinsContainer = document.getElementById("diaryPinsContainer");

if (openDiaryBtn && diaryModal) {
    openDiaryBtn.addEventListener("click", () => {
        renderDiaryCityOptions();
        const lang = userProfile.language || 'it';
        const dict = translations[lang] || translations.it;
        if (diaryPinsContainer) {
            diaryPinsContainer.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 0.85rem; padding: 20px;">${dict.diaryNoPins}</p>`;
        }
        diaryModal.classList.add("open");
    });
}

if (closeDiaryBtn && diaryModal) {
    closeDiaryBtn.addEventListener("click", () => {
        diaryModal.classList.remove("open");
    });
}

if (diaryModal) {
    diaryModal.addEventListener("click", (e) => {
        if (e.target === diaryModal) {
            diaryModal.classList.remove("open");
        }
    });
}

function renderDiaryCityOptions() {
    const diaryHeaderBox = document.getElementById("diaryCitySelectorContainer");
    if (!diaryHeaderBox) return;

    const lang = userProfile.language || 'it';
    const dict = translations[lang] || translations.it;

    diaryHeaderBox.innerHTML = `
        <label style="display: block; font-size: 0.8rem; color: #94a3b8; margin-bottom: 6px;">${dict.diarySelectCityLabel}</label>
        <div id="diaryCitiesManageList" style="display: flex; flex-direction: column; gap: 6px; max-height: 150px; overflow-y: auto; margin-bottom: 12px; background: rgba(0,0,0,0.2); padding: 8px; border-radius: 8px;"></div>
    `;
    
    const manageList = document.getElementById("diaryCitiesManageList");
    const visited = userProfile.visitedCities || [];

    if (visited.length === 0) {
        manageList.innerHTML = `<span style="font-size: 0.8rem; color: #64748b;">${dict.diaryNoCities}</span>`;
        return;
    }

    visited.forEach((c, idx) => {
        const item = document.createElement("div");
        item.style.display = "flex";
        item.style.justifyContent = "space-between";
        item.style.alignItems = "center";
        item.style.padding = "6px 10px";
        item.style.background = "rgba(255, 255, 255, 0.05)";
        item.style.borderRadius = "6px";
        item.style.fontSize = "0.85rem";
        
        item.innerHTML = `
            <span style="color: #38bdf8; cursor: pointer; font-weight: 500;">✈️ ${c.name}</span>
            <button class="btn-remove-visited-city" style="background: rgba(239, 68, 68, 0.2); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.4); border-radius: 4px; padding: 2px 8px; font-size: 0.72rem; cursor: pointer;">${dict.diaryBtnRemove}</button>
        `;

        item.querySelector("span").addEventListener("click", () => {
            loadDiaryPinsForCity(c);
        });

        item.querySelector(".btn-remove-visited-city").addEventListener("click", (e) => {
            e.stopPropagation();
            if (confirm(`Rimuovere "${c.name}"?`)) {
                userProfile.visitedCities.splice(idx, 1);
                saveState();
                updateMacroCityMarkers();
                updateBoundariesAndUnexploredLayer();
                renderDiaryCityOptions();
                if (diaryPinsContainer) {
                    diaryPinsContainer.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 0.85rem; padding: 20px;">${dict.diaryNoPins}</p>`;
                }
            }
        });

        manageList.appendChild(item);
    });
}

function loadDiaryPinsForCity(city) {
    if (!city || !diaryPinsContainer) return;
    diaryPinsContainer.innerHTML = "";
    let matchedPins = [];
    const lang = userProfile.language || 'it';
    const dict = translations[lang] || translations.it;

    Object.keys(places).forEach(id => {
        const p = places[id];
        let isInside = false;
        if (city.boundingbox && city.boundingbox.length === 4) {
            const [latMin, latMax, lonMin, lonMax] = city.boundingbox.map(Number);
            if (p.lat >= latMin && p.lat <= latMax && p.lng >= lonMin && p.lng <= lonMax) isInside = true;
        }
        const dist = Math.hypot(p.lat - city.lat, p.lng - city.lng);
        if (isInside || dist < 0.35) matchedPins.push({ id, ...p });
    });

    if (matchedPins.length === 0) {
        diaryPinsContainer.innerHTML = `<p style="text-align: center; color: #94a3b8; font-size: 0.85rem; padding: 20px;">${dict.diaryNoPins}</p>`;
    } else {
        matchedPins.forEach(pin => {
            const card = document.createElement("div");
            card.style.background = "rgba(255,255,255,0.04)";
            card.style.border = "1px solid rgba(255,255,255,0.08)";
            card.style.borderRadius = "8px";
            card.style.padding = "10px";
            card.style.display = "flex";
            card.style.alignItems = "center";
            card.style.justifyContent = "space-between";
            card.style.gap = "10px";
            card.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: 1.4rem;">${pin.icon}</span>
                    <div>
                        <div style="font-weight: 600; font-size: 0.9rem; color: #fff;">${pin.name}</div>
                        <div style="font-size: 0.75rem; color: #94a3b8;">${pin.category}</div>
                    </div>
                </div>
                <button class="btn-primary" style="padding: 6px 12px; font-size: 0.75rem; flex: unset;">${dict.diaryBtnGoToPin}</button>
            `;
            card.querySelector("button").addEventListener("click", () => {
                diaryModal.classList.remove("open");
                const profModal = document.getElementById("profileModal");
                if (profModal) profModal.classList.remove("open");
                map.flyTo({ center: [pin.lng, pin.lat], zoom: 16, speed: 1.2 });
                setTimeout(() => openPlace(pin.id), 1000);
            });
            diaryPinsContainer.appendChild(card);
        });
    }
}

function isPointInsideGeojson(point, geojson) {
    const x = point.lng, y = point.lat;
    function rayCast(polygonCoords) {
        let inside = false;
        for (let i = 0, j = polygonCoords.length - 1; i < polygonCoords.length; j = i++) {
            const xi = polygonCoords[i][0], yi = polygonCoords[i][1];
            const xj = polygonCoords[j][0], yj = polygonCoords[j][1];
            const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
            if (intersect) inside = !inside;
        }
        return inside;
    }
    if (geojson.type === "Polygon") return rayCast(geojson.coordinates[0]);
    else if (geojson.type === "MultiPolygon") {
        for (let poly of geojson.coordinates) { if (rayCast(poly[0])) return true; }
    }
    return false;
}

// ==========================================
// 👋 AVVISO DI BENVENUTO AL PRIMO AVVIO
// ==========================================
const WELCOME_SEEN_STORAGE_KEY = 'My World Map_seenWelcome_v1';

function showFirstLaunchWelcomeIfNeeded() {
    try {
        if (localStorage.getItem(WELCOME_SEEN_STORAGE_KEY) === 'true') {
            return;
        }
    } catch (e) {
        // Se localStorage non è accessibile, prosegue comunque senza bloccare l'app
    }

    if (document.getElementById('firstLaunchWelcomeModal')) {
        return;
    }

    const lang = userProfile.language || 'it';
    const dict = translations[lang] || translations.it;

    const overlay = document.createElement('div');
    overlay.id = 'firstLaunchWelcomeModal';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.78);z-index:1000000;display:flex;align-items:center;justify-content:center;padding:16px;';

    overlay.innerHTML = `
        <div style="background:#1e293b;color:#f8fafc;padding:22px;border-radius:16px;width:100%;max-width:420px;box-shadow:0 14px 34px rgba(0,0,0,0.65);display:flex;flex-direction:column;gap:14px;border:1px solid #334155;line-height:1.45;">
            <h3 style="margin:0;font-size:18px;color:#38bdf8;">${dict.welcomeTitle}</h3>
            <p style="margin:0;font-size:13.5px;color:#e2e8f0;">${dict.welcomeStep1}</p>
            <p style="margin:0;font-size:13.5px;color:#cbd5e1;">${dict.welcomeStep2}</p>
            <div style="display:flex;justify-content:flex-end;margin-top:4px;">
                <button id="dismissFirstLaunchWelcomeBtn" style="background:#0284c7;color:#ffffff;border:none;padding:10px 18px;border-radius:10px;cursor:pointer;font-weight:600;font-size:14px;">${dict.welcomeBtnGotIt}</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const dismissBtn = document.getElementById('dismissFirstLaunchWelcomeBtn');
    if (dismissBtn) {
        dismissBtn.addEventListener('click', () => {
            try {
                localStorage.setItem(WELCOME_SEEN_STORAGE_KEY, 'true');
            } catch (e) {}
            overlay.remove();
        });
    }
}

// ==========================================
// 📢 PUBBLICITÀ ADMOB DISATTIVATA PER REVISIONE
// ==========================================
async function avviaAdMob() {}
async function mostraBanner() {}
async function nascondiBanner() {}
