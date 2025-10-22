#!/bin/bash

echo "🚀 Démarrage de l'application de gestion des candidats d'élection"
echo "================================================================"

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js d'abord."
    exit 1
fi

# Vérifier si npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Veuillez installer npm d'abord."
    exit 1
fi

echo "✅ Node.js et npm sont installés"

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Erreur lors de l'installation des dépendances"
        exit 1
    fi
    echo "✅ Dépendances installées"
else
    echo "✅ Dépendances déjà installées"
fi

# Vérifier si le fichier .env existe
if [ ! -f ".env" ]; then
    echo "📝 Création du fichier .env..."
    echo "REACT_APP_API_URL=http://localhost:8000/api" > .env
    echo "✅ Fichier .env créé"
fi

echo ""
echo "🎯 Configuration de l'application :"
echo "   - Mode développement avec données de démonstration"
echo "   - API Laravel : http://localhost:8000/api (si disponible)"
echo "   - Port de l'application : 3000"
echo ""

# Démarrer l'application
echo "🚀 Démarrage de l'application React..."
echo "   L'application sera accessible sur http://localhost:3000"
echo "   Appuyez sur Ctrl+C pour arrêter l'application"
echo ""

npm start