// ================================
// APPLICATION SAINT-VALENTIN
// ================================

console.log('🚀 App.js chargé - VERSION 2026-02-13');

// Configuration
const CONFIG = {
    storageKey: 'valentineCards'
};

// Utilitaires
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function generateCardLink(cardId) {
    let baseUrl;
    
    if (window.location.protocol === 'file:') {
        const currentPath = window.location.pathname;
        const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
        baseUrl = `file://${basePath}`;
    } else {
        baseUrl = `${window.location.origin}${window.location.pathname.replace('index.html', '')}`;
    }
    
    return `${baseUrl}card.html?card=${cardId}`;
}

// Gestion du localStorage
function saveCard(cardData) {
    try {
        const cards = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '{}');
        cards[cardData.id] = cardData;
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(cards));
        console.log('✅ Carte sauvegardée:', cardData.id);
        return true;
    } catch (error) {
        console.error('❌ Erreur sauvegarde:', error);
        return false;
    }
}

function getCard(cardId) {
    try {
        const cards = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '{}');
        return cards[cardId] || null;
    } catch (error) {
        console.error('❌ Erreur récupération:', error);
        return null;
    }
}

// Fonction principale de création de carte
function createCard() {
    console.log('🎨 Création de carte...');
    
    const form = document.getElementById('valentine-form');
    if (!form) {
        console.error('❌ Formulaire non trouvé');
        alert('Erreur : formulaire non trouvé');
        return false;
    }
    
    const formData = new FormData(form);
    
    const cardData = {
        id: generateId(),
        sender: formData.get('senderName') || 'Quelqu\'un de spécial',
        recipient: formData.get('recipientName') || 'Toi',
        senderEmail: formData.get('senderEmail') || '',
        message: formData.get('message') || 'Veux-tu être ma Valentine ? 💕',
        cardStyle: formData.get('cardStyle') || 'romantic',
        createdAt: new Date().toISOString(),
        activity: null
    };
    
    console.log('📝 Données carte:', cardData);
    
    // Validation simple
    if (!cardData.sender.trim() || !cardData.recipient.trim()) {
        alert('Veuillez remplir au minimum les prénoms');
        return false;
    }
    
    // Sauvegarder
    if (saveCard(cardData)) {
        // Stocker pour l'interface interactive
        sessionStorage.setItem('currentCardId', cardData.id);
        console.log('📋 ID stocké pour interface interactive');
        
        // Rediriger vers l'interface interactive
        console.log('🔄 Redirection vers card.html...');
        window.location.href = 'card.html';
        return true;
    } else {
        alert('❌ Erreur lors de la création de la carte');
        return false;
    }
}

// Fonction de gestion de la soumission
function handleFormSubmit(event) {
    console.log('📝 handleFormSubmit appelé');
    event.preventDefault(); // Empêcher le refresh de la page
    event.stopPropagation();
    
    createCard();
    return false;
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 App DOM chargé');
    
    // Vérifier qu'on est sur la page index
    if (!window.location.pathname.includes('index.html') && !window.location.pathname.endsWith('/')) {
        console.log('🚫 Pas sur la page index, pas d\'initialisation');
        return;
    }
    
    const form = document.getElementById('valentine-form');
    if (form) {
        console.log('📝 Formulaire trouvé, ajout listener');
        
        // Méthode 1: addEventListener sur le formulaire
        form.addEventListener('submit', handleFormSubmit);
        
        // Méthode 2: addEventListener sur le bouton
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.addEventListener('click', function(e) {
                console.log('🎯 Bouton cliqué');
                e.preventDefault();
                handleFormSubmit(e);
            });
        }
        
        console.log('✅ Event listeners ajoutés');
    } else {
        console.error('❌ Formulaire valentine-form non trouvé');
    }
});

// Export global pour les tests
window.createCard = createCard;
window.handleFormSubmit = handleFormSubmit;
