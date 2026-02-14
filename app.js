// ================================
// APPLICATION SAINT-VALENTIN
// ================================

console.log('🚀 App.js chargé - VERSION FINALE 2026-02-14');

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
        // Générer le lien de partage initial
        const shareLink = generateCardLink(cardData.id);
        console.log('� Lien généré pour partage initial:', shareLink);
        
        // Afficher le lien de partage au lieu de rediriger directement
        showShareLink(shareLink, cardData);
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

// Affichage du lien de partage
function showShareLink(shareLink, cardData) {
    // Masquer le formulaire
    const form = document.getElementById('valentine-form');
    const card = form.closest('.card');
    
    form.style.display = 'none';
    
    // Créer l'interface de partage
    const shareInterface = document.createElement('div');
    shareInterface.className = 'share-interface';
    shareInterface.innerHTML = `
        <div class="celebration">
            <h2 style="color: #d63384; margin-bottom: 1rem;">🎉 Votre carte est prête !</h2>
            <p>Carte créée pour <strong>${cardData.recipient}</strong> par <strong>${cardData.sender}</strong></p>
        </div>
        
        <div style="background: #ffe6f2; padding: 1.5rem; border-radius: 12px; margin: 1.5rem 0; border: 2px solid #ff69b4;">
            <h3 style="color: #d63384; margin-bottom: 1rem;">📤 Partagez votre carte :</h3>
            <div style="background: #fff; padding: 1rem; border-radius: 8px; margin: 1rem 0; word-break: break-all; font-family: monospace; font-size: 0.9rem; border: 1px solid #ddd;">
                ${shareLink}
            </div>
            <div style="margin-bottom: 1rem;">
                <button onclick="copyShareLink('${shareLink}')" class="btn btn-primary" style="margin-right: 1rem;">📋 Copier le lien</button>
                <button onclick="previewCard('${shareLink}')" class="btn btn-secondary">👁️ Prévisualiser</button>
            </div>
            
            <div style="background: #d1ecf1; padding: 1rem; border-radius: 8px; border: 1px solid #bee5eb; margin-top: 1rem;">
                <strong>💡 Comment ça marche :</strong><br>
                1. Envoyez ce lien à votre Valentine<br>
                2. Elle répondra à votre question et choisira une activité<br>
                3. Elle vous renverra le lien avec sa réponse ! 💕
            </div>
        </div>
        
        <div class="buttons-container">
            <button onclick="createNewCard()" class="btn btn-outline">🆕 Créer une nouvelle carte</button>
        </div>
    `;
    
    card.appendChild(shareInterface);
}

function copyShareLink(link) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(link).then(() => {
            alert('✅ Lien copié ! Vous pouvez maintenant le partager 📤');
        });
    } else {
        const textArea = document.createElement('textarea');
        textArea.value = link;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('✅ Lien copié ! Vous pouvez maintenant le partager 📤');
    }
}

function previewCard(link) {
    window.open(link, '_blank');
}

function createNewCard() {
    location.reload();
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
window.showShareLink = showShareLink;
window.copyShareLink = copyShareLink;
window.previewCard = previewCard;
window.createNewCard = createNewCard;
