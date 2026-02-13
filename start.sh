#!/bin/bash

# 🚀 Script de démarrage rapide - Carte Saint-Valentin

echo "🎯 Démarrage de l'application Carte Saint-Valentin"
echo "=============================================="

# Vérification du serveur web
if ! command -v php &> /dev/null; then
    echo "⚠️  PHP non détecté. Installation du serveur Python simple..."
    python3 -m http.server 8080 &
    SERVER_PID=$!
    echo "✅ Serveur Python démarré sur le port 8080"
    echo "🌐 Ouvrez: http://localhost:8080"
else
    echo "✅ PHP détecté. Démarrage du serveur PHP..."
    php -S localhost:8080 &
    SERVER_PID=$!
    echo "🌐 Ouvrez: http://localhost:8080"
fi

echo ""
echo "📋 ÉTAPES DE CONFIGURATION :"
echo "1. 🔧 Configurez EmailJS : http://localhost:8080/configuration-emailjs.html"
echo "2. 🎨 Créez votre carte : http://localhost:8080/index.html"
echo "3. 💌 Testez l'envoi d'emails"
echo ""
echo "📸 Images ajoutées :"
ls -1 images/*.jpg 2>/dev/null | sed 's/images\///g' | sed 's/\.jpg//g' | sed 's/^/   - /'
echo ""
echo "⏹️  Pour arrêter : Ctrl+C"
echo "=============================================="

# Attendre l'arrêt
trap "echo '🛑 Arrêt du serveur...' && kill $SERVER_PID 2>/dev/null && exit" INT
wait
