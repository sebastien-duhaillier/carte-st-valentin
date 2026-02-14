// ================================
// GESTION DES CARTES - CARD.JS
// ================================

console.log('🎴 Card.js chargé - VERSION FINALE 2026-02-14');

// Configuration des activités (sans images locales)
const ACTIVITIES = [
    { id: 'diner', icon: '🕯️', name: 'Dîner aux chandelles', description: 'Un repas romantique dans un cadre intime', image: 'https://picsum.photos/400/300?random=1' },
    { id: 'balade', icon: '🚶‍♀️', name: 'Balade romantique', description: 'Une promenade main dans la main sous les étoiles', image: 'https://picsum.photos/400/300?random=2' },
    { id: 'cuisine', icon: '👨‍🍳', name: 'Cuisiner ensemble', description: 'Préparer un délicieux repas à quatre mains', image: 'https://picsum.photos/400/300?random=3' },
    { id: 'pique_nique', icon: '🧺', name: 'Pique-nique', description: 'Un déjeuner en plein air dans un cadre naturel', image: 'https://picsum.photos/400/300?random=4' },
    { id: 'bain', icon: '🛁', name: 'Bain relaxant', description: 'Un moment de détente à deux dans un bain parfumé', image: 'https://picsum.photos/400/300?random=5' },
    { id: 'cinema', icon: '🎬', name: 'Cinéma', description: 'Regarder un film romantique ensemble', image: 'https://picsum.photos/400/300?random=6' },
    { id: 'theatre', icon: '🎭', name: 'Théâtre', description: 'Une soirée culturelle dans une belle salle', image: 'https://picsum.photos/400/300?random=7' },
    { id: 'musee', icon: '🏛️', name: 'Musée', description: 'Découvrir des œuvres d\'art ensemble', image: 'https://picsum.photos/400/300?random=8' },
    { id: 'concert', icon: '🎵', name: 'Concert', description: 'Écouter de la musique live dans une ambiance intimiste', image: 'https://picsum.photos/400/300?random=9' },
    { id: 'spa', icon: '💆‍♀️', name: 'Spa', description: 'Moments de bien-être et relaxation absolue', image: 'https://picsum.photos/400/300?random=10' }
];

// Variables globales
let currentCard = null;
let noClickCount = 0;

// Messages humoristiques pour le bouton "Non"
const NO_MESSAGES = [
    {
        title: "🥺 Vraiment ?",
        message: "Tu es sûr(e) ? Cette personne a passé du temps à créer cette carte...",
        animation: "shake"
    },
    {
        title: "💔 Ouch !",
        message: "D'accord, mais peut-être que tu pourrais reconsidérer ? Juste un petit \"oui\" ?",
        animation: "bounce"
    },
    {
        title: "🤔 Hmm...",
        message: "Et si on disait \"oui\" juste pour voir ce qui se passe ? C'est pour la science !",
        animation: "flip"
    },
    {
        title: "🥳 Plot twist !",
        message: "En fait, j'ai intercepté ta réponse ! Tu as dit \"OUI\" ! (Non je déconne... mais ça serait cool non ?)",
        animation: "spin"
    },
    {
        title: "🎭 Théâtre !",
        message: "JE SUIS DÉVASTÉ(E) ! COMMENT PEUX-TU FAIRE ÇA ?! (OK c'était du théâtre, on peut recommencer ?)",
        animation: "dramatic"
    },
    {
        title: "🕵️ Enquête",
        message: "J'ai mené une enquête... 99% des gens qui cliquent sur \"Non\" finissent par dire \"Oui\". Coïncidence ?",
        animation: "wiggle"
    },
    {
        title: "🎲 Dernière chance !",
        message: "OK, dernière tentative : Si tu cliques encore sur \"Non\", je promets d'arrêter... (peut-être)",
        animation: "pulse"
    },
    {
        title: "😅 J'abandonne !",
        message: "Tu es têtu(e) ! Bon, va pour un \"Non\"... Mais sache que quelqu'un sera très triste ! 😢",
        animation: "fadeOut"
    }
];

// Utilitaires
function generateCardLink(cardId) {
    const baseUrl = window.location.protocol === 'file:' 
        ? `file://${window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/') + 1)}`
        : `${window.location.origin}${window.location.pathname.replace('card.html', '')}`;
    return `${baseUrl}card.html?card=${cardId}`;
}

function getCard(cardId) {
    try {
        const cards = JSON.parse(localStorage.getItem('valentineCards') || '{}');
        return cards[cardId] || null;
    } catch (error) {
        console.error('❌ Erreur récupération carte:', error);
        return null;
    }
}

function saveCard(cardData) {
    try {
        const cards = JSON.parse(localStorage.getItem('valentineCards') || '{}');
        cards[cardData.id] = cardData;
        localStorage.setItem('valentineCards', JSON.stringify(cards));
        return true;
    } catch (error) {
        console.error('❌ Erreur sauvegarde carte:', error);
        return false;
    }
}

// ================================
// MODE AFFICHAGE CARTE EXISTANTE
// ================================

function displayExistingCard(cardId) {
    console.log('📖 Affichage carte existante:', cardId);
    
    const cardData = getCard(cardId);
    if (!cardData) {
        showError('Carte non trouvée');
        return;
    }
    
    // Afficher le mode carte
    document.getElementById('card-display-mode').style.display = 'block';
    document.getElementById('interactive-mode').style.display = 'none';
    
    // Remplir les informations
    updateElement('.sender span', cardData.sender);
    updateElement('.recipient span', cardData.recipient);
    updateElement('.message p', `"${cardData.message}"`);
    
    // Afficher l'activité si elle existe
    if (cardData.activity) {
        const activity = ACTIVITIES.find(a => a.id === cardData.activity);
        if (activity) {
            updateElement('.activity-title', `${activity.icon} Notre activité : ${activity.name}`);
            updateElement('.activity-description', activity.description);
            
            const img = document.querySelector('.activity-image');
            if (img && activity.image) {
                img.src = activity.image;
                img.alt = activity.name;
                img.style.display = 'block';
                img.onerror = () => { img.src = createFallbackImage(activity); };
            }
        }
    }
    
    startPetalsAnimation();
}

// ================================
// MODE INTERFACE INTERACTIVE
// ================================

function startInteractiveMode() {
    console.log('🎯 Démarrage mode interactif');
    
    // Récupérer l'ID depuis l'URL d'abord, sinon depuis sessionStorage
    const urlParams = new URLSearchParams(window.location.search);
    let cardId = urlParams.get('card') || sessionStorage.getItem('currentCardId');
    
    console.log('📋 ID carte pour mode interactif:', cardId);
    
    if (!cardId) {
        showNoCardMessage();
        return;
    }
    
    currentCard = getCard(cardId);
    console.log('📄 Carte récupérée pour mode interactif:', currentCard);
    
    if (!currentCard) {
        showNoCardMessage();
        return;
    }
    
    // Si la carte a déjà une activité, afficher en mode final
    if (currentCard.activity) {
        console.log('🎯 Carte avec activité, basculement vers mode affichage');
        displayExistingCard(cardId);
        return;
    }
    
    console.log('✅ Passage en mode interactif');
    
    // Stocker l'ID pour l'interface interactive
    sessionStorage.setItem('currentCardId', cardId);
    
    // Afficher le mode interactif
    document.getElementById('card-display-mode').style.display = 'none';
    document.getElementById('interactive-mode').style.display = 'block';
    
    // Afficher la carte initiale
    showInitialCard();
}

function showInitialCard() {
    document.getElementById('loading-message').style.display = 'none';
    document.getElementById('card-display').style.display = 'block';
    
    document.getElementById('sender-name').textContent = currentCard.sender;
    document.getElementById('recipient-name').textContent = currentCard.recipient;
    document.getElementById('card-message').textContent = currentCard.message;
}

function acceptCard() {
    document.getElementById('card-display').style.display = 'none';
    document.getElementById('activity-selection').style.display = 'block';
    loadActivities();
}

function declineCard() {
    console.log('💔 Bouton Non cliqué, tentative:', noClickCount + 1);
    
    const button = document.getElementById('decline-btn');
    const cardDisplay = document.getElementById('card-display');
    const title = cardDisplay.querySelector('.title');
    const message = cardDisplay.querySelector('.message p');
    
    if (noClickCount < NO_MESSAGES.length) {
        const response = NO_MESSAGES[noClickCount];
        
        // Animation du bouton
        animateButton(button, response.animation);
        
        // Changer le contenu temporairement
        const originalTitle = title.innerHTML;
        const originalMessage = message.innerHTML;
        
        title.innerHTML = `<span class="sparkle">✨</span> ${response.title} <span class="sparkle">✨</span>`;
        message.innerHTML = response.message;
        
        // Animation du contenu
        cardDisplay.style.animation = `${response.animation} 1s ease-in-out`;
        
        // Remettre le contenu original après l'animation
        setTimeout(() => {
            title.innerHTML = originalTitle;
            message.innerHTML = originalMessage;
            cardDisplay.style.animation = '';
        }, 5000); // Augmenté de 3000 à 5000ms (5 secondes)
        
        noClickCount++;
    } else {
        // Après plusieurs refus, redirection vers l'accueil
        showFinalNoMessage();
    }
}

function animateButton(button, animationType) {
    // Supprimer les anciennes classes d'animation
    button.className = button.className.replace(/animate-\w+/g, '');
    
    // Ajouter la nouvelle animation
    button.classList.add(`animate-${animationType}`);
    
    // Supprimer l'animation après 1 seconde
    setTimeout(() => {
        button.classList.remove(`animate-${animationType}`);
    }, 1000);
}

function showFinalNoMessage() {
    const cardDisplay = document.getElementById('card-display');
    cardDisplay.innerHTML = `
        <div class="card" style="text-align: center;">
            <h1 class="title" style="color: #e74c3c;">
                <span class="sparkle">💔</span>
                Tu as vraiment dit non... 
                <span class="sparkle">💔</span>
            </h1>
            
            <div class="message">
                <p style="font-size: 1.2rem; color: #666;">
                    Bon, je respecte ton choix... Mais sache que quelqu'un sera très déçu(e) ! 😢
                </p>
                <div style="margin: 2rem 0;">
                    <img src="https://media.giphy.com/media/14aUO0Mf7dWDXW/giphy.gif" 
                         alt="Sad reaction" 
                         style="max-width: 200px; border-radius: 10px;"
                         onerror="this.src='https://picsum.photos/200/150?random=sad'">
                </div>
            </div>

            <div class="buttons-container">
                <button class="btn btn-secondary" onclick="location.reload()">
                    🔄 Recommencer (dernière chance !)
                </button>
                <button class="btn btn-primary" onclick="window.location.href='index.html'">
                    🏠 Retour à l'accueil
                </button>
            </div>
        </div>
    `;
}

function loadActivities() {
    const container = document.getElementById('activities-container');
    container.innerHTML = '';
    
    ACTIVITIES.forEach(activity => {
        const card = document.createElement('div');
        card.className = 'activity-card';
        card.onclick = () => selectActivity(activity);
        card.innerHTML = `
            <div class="activity-icon">${activity.icon}</div>
            <div class="activity-name">${activity.name}</div>
            <div class="activity-desc">${activity.description}</div>
        `;
        container.appendChild(card);
    });
}

function selectActivity(activity) {
    console.log('🎯 Activité sélectionnée:', activity.name);
    
    currentCard.activity = activity.id;
    currentCard.selectedAt = new Date().toISOString();
    
    document.getElementById('activity-selection').style.display = 'none';
    document.getElementById('confirmation').style.display = 'block';
    
    document.getElementById('selected-activity-icon').textContent = activity.icon;
    document.getElementById('selected-activity-name').textContent = activity.name;
    document.getElementById('selected-activity-description').textContent = activity.description;
}

function goBackToActivities() {
    document.getElementById('confirmation').style.display = 'none';
    document.getElementById('activity-selection').style.display = 'block';
}

function confirmActivity() {
    console.log('✅ Activité confirmée');
    
    if (saveCard(currentCard)) {
        const shareLink = generateCardLink(currentCard.id);
        console.log('🔗 Lien généré:', shareLink);
        
        document.getElementById('confirmation').style.display = 'none';
        document.getElementById('final-message').style.display = 'block';
        
        // Ajouter le lien de partage avec instructions
        const celebration = document.querySelector('#final-message .celebration');
        celebration.innerHTML += `
            <div style="background: #ffe6f2; padding: 1.5rem; border-radius: 12px; margin: 1.5rem 0; border: 2px solid #ff69b4;">
                <h4 style="color: #d63384; margin-bottom: 1rem;">🎉 Parfait ! Voici le lien avec votre réponse :</h4>
                <div style="background: #fff; padding: 1rem; border-radius: 8px; margin: 1rem 0; word-break: break-all; font-family: monospace; font-size: 0.9rem; border: 1px solid #ddd;">
                    ${shareLink}
                </div>
                <button onclick="copyLink('${shareLink}')" class="btn btn-secondary" style="margin-right: 1rem;">📋 Copier le lien</button>
                <div style="margin-top: 1rem; padding: 1rem; background: #fff3cd; border-radius: 8px; border: 1px solid #ffeaa7;">
                    <strong>📤 Instructions :</strong><br>
                    Partagez ce lien à la personne qui vous a envoyé la carte !<br>
                    Elle pourra voir votre réponse et l'activité que vous avez choisie ensemble 💕
                </div>
            </div>
        `;
        
        sessionStorage.removeItem('currentCardId');
        startPetalsAnimation();
    } else {
        alert('❌ Erreur lors de la sauvegarde');
    }
}

function copyLink(link) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(link).then(() => {
            alert('✅ Lien copié !');
        });
    } else {
        const textArea = document.createElement('textarea');
        textArea.value = link;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('✅ Lien copié !');
    }
}

// ================================
// UTILITAIRES
// ================================

function updateElement(selector, content) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = content;
    } else {
        console.warn('❌ Élément non trouvé:', selector);
    }
}

function createFallbackImage(activity) {
    const svg = `
        <svg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="300" fill="#f8f9fa"/>
            <text x="200" y="120" font-family="Arial" font-size="48" text-anchor="middle" fill="#6c757d">${activity.icon}</text>
            <text x="200" y="180" font-family="Arial" font-size="18" text-anchor="middle" fill="#6c757d">${activity.name}</text>
        </svg>
    `;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
}

function showError(message) {
    document.body.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #e74c3c;">
            <h2>❌ ${message}</h2>
            <button onclick="window.location.href='index.html'" style="
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 25px;
                cursor: pointer;
                font-size: 16px;
                margin-top: 1rem;
            ">← Retour à l'accueil</button>
        </div>
    `;
}

function showNoCardMessage() {
    document.getElementById('interactive-mode').innerHTML = `
        <div class="container">
            <div class="card">
                <h1 class="title">✨ Aucune carte en cours ✨</h1>
                <div class="message">
                    <p>Vous devez d'abord créer une carte pour utiliser cette interface.</p>
                </div>
                <div class="buttons-container">
                    <a href="index.html" class="btn btn-primary">🏠 Créer une carte</a>
                    <button onclick="createDemoCard()" class="btn btn-secondary">🧪 Carte démo</button>
                </div>
            </div>
        </div>
    `;
}

function createDemoCard() {
    const demoCard = {
        id: 'demo-' + Date.now(),
        sender: 'Quelqu\'un qui vous aime',
        recipient: 'Vous',
        message: 'Carte de démonstration pour tester l\'interface ! 💕',
        activity: null,
        createdAt: new Date().toISOString()
    };
    
    saveCard(demoCard);
    sessionStorage.setItem('currentCardId', demoCard.id);
    location.reload();
}

function startPetalsAnimation() {
    function createPetal() {
        const container = document.querySelector('.petals-container');
        if (!container) return;
        
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * window.innerWidth + 'px';
        petal.style.animationDuration = (Math.random() * 3 + 2) + 's';
        petal.innerHTML = '🌹';
        container.appendChild(petal);
        
        setTimeout(() => petal.remove(), 5000);
    }
    
    const interval = setInterval(createPetal, 2000);
    setTimeout(() => clearInterval(interval), 20000);
}

// ================================
// INITIALISATION
// ================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎴 Card.js DOM chargé');
    
    // Vérifier qu'on est sur la page card.html
    if (!window.location.pathname.includes('card.html')) {
        console.log('🚫 Pas sur la page card, pas d\'initialisation');
        return;
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const cardId = urlParams.get('card');
    
    if (cardId) {
        console.log('📋 ID carte depuis URL:', cardId);
        
        // Récupérer la carte pour déterminer le mode
        const cardData = getCard(cardId);
        
        if (!cardData) {
            console.log('❌ Carte non trouvée:', cardId);
            showError('Carte non trouvée');
            return;
        }
        
        if (cardData.activity) {
            // Mode affichage carte complète avec activité
            console.log('📖 Mode affichage carte complète');
            displayExistingCard(cardId);
        } else {
            // Mode interface interactive pour choisir l'activité
            console.log('🎯 Mode interface interactive');
            startInteractiveMode();
        }
    } else {
        // Pas d'ID dans l'URL, essayer le mode interactif
        console.log('🎯 Pas d\'ID URL, tentative mode interactif');
        startInteractiveMode();
    }
});

// Fonctions globales pour l'interface
window.acceptCard = acceptCard;
window.declineCard = declineCard;
window.selectActivity = selectActivity;
window.goBackToActivities = goBackToActivities;
window.confirmActivity = confirmActivity;
window.copyLink = copyLink;
window.createDemoCard = createDemoCard;
