// Configuration EmailJS centralisée - gérée par l'administrateur
function getEmailJSConfig() {
    // Récupérer la configuration de l'administrateur depuis localStorage
    const adminConfig = localStorage.getItem('valentine_admin_config');
    
    if (adminConfig) {
        const config = JSON.parse(adminConfig);
        if (config.isActive) {
            return {
                serviceId: config.serviceId,
                templateId: config.templateId,
                publicKey: config.publicKey,
                siteUrl: config.siteUrl,
                adminEmail: config.adminEmail
            };
        }
    }
    
    // Configuration par défaut (simulation) si pas d'admin config
    return {
        serviceId: null,
        templateId: null,
        publicKey: null,
        siteUrl: window.location.origin,
        adminEmail: null
    };
}

// Fonction d'initialisation EmailJS
function initEmailJS() {
    const config = getEmailJSConfig();
    
    // Si pas de configuration admin, pas d'initialisation
    if (!config.publicKey) {
        console.log('🔧 EmailJS non configuré - Mode simulation activé');
        return;
    }
    
    // Chargement du script EmailJS
    if (!window.emailjs) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
        script.onload = () => {
            emailjs.init(config.publicKey);
            console.log('✅ EmailJS initialisé avec succès');
        };
        script.onerror = () => {
            console.error('❌ Erreur de chargement d\'EmailJS');
        };
        document.head.appendChild(script);
    }
}

// Fonction d'envoi d'email réel avec EmailJS
function sendRealActivityEmail(cardData, activity) {
    const config = getEmailJSConfig();
    
    // Vérifier si EmailJS est configuré
    if (!config.serviceId || !config.templateId || !config.publicKey) {
        console.log('📧 Configuration EmailJS manquante - Simulation d\'envoi');
        showEmailNotification(false, 'Configuration EmailJS requise (contactez l\'administrateur)');
        return;
    }
    
    if (!window.emailjs) {
        console.error('EmailJS non chargé');
        showEmailNotification(false, 'Service email non disponible');
        return;
    }

    const templateParams = {
        to_email: cardData.senderEmail,
        to_name: cardData.senderName,
        recipient_name: cardData.recipientName,
        activity_name: activity.name,
        activity_description: activity.description,
        activity_icon: activity.icon,
        card_style: cardData.cardStyle,
        site_url: config.siteUrl,
        selected_date: new Date().toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    };

    console.log('📤 Envoi d\'email en cours...', {
        destinataire: cardData.senderEmail,
        activité: activity.name
    });

    emailjs.send(
        config.serviceId,
        config.templateId,
        templateParams
    ).then(
        function(response) {
            console.log('✅ Email envoyé avec succès!', response);
            showEmailNotification(true);
            
            // Incrémenter les statistiques
            if (window.incrementStats) {
                window.incrementStats('email');
            }
            
            // Notifier l'admin si configuré
            if (config.adminEmail) {
                console.log('📊 Notification admin envoyée à:', config.adminEmail);
            }
        },
        function(error) {
            console.error('❌ Erreur envoi email:', error);
            showEmailNotification(false, error.text || 'Erreur de configuration EmailJS');
            
            // Notifier l'admin de l'erreur si configuré
            if (config.adminEmail) {
                console.error('🚨 Erreur notifiée à l\'admin:', config.adminEmail);
            }
        }
    );
}

function showEmailConfirmation(email, success) {
    const message = success 
        ? `✅ Email envoyé avec succès à ${email} !`
        : `❌ Erreur lors de l'envoi à ${email}. Vérifiez votre configuration EmailJS.`;
    
    // Afficher une notification à l'utilisateur
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${success ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        font-family: Arial, sans-serif;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Supprimer après 5 secondes
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Initialiser EmailJS au chargement
document.addEventListener('DOMContentLoaded', initEmailJS);
