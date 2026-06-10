# 🍽️ MealApp – React Native + Expo

Mini application mobile de recettes utilisant l'API [TheMealDB](https://www.themealdb.com).

## Fonctionnalités

- 📋 **Écran principal** : Liste des catégories en scroll horizontal + grille de plats
- 🔍 **Recherche** : Recherche de plat par nom en temps réel
- 📄 **Détail recette** : Vidéo YouTube (cliquable), ingrédients, instructions numérotées

## APIs utilisées

| Fonctionnalité | Endpoint |
|---|---|
| Liste des catégories | `GET /categories.php` |
| Filtrer par catégorie | `GET /filter.php?c={category}` |
| Recherche par nom | `GET /search.php?s={name}` |
| Détail d'un plat | `GET /lookup.php?i={id}` |

## Installation

### Prérequis
- Node.js >= 16
- Expo CLI : `npm install -g expo-cli`
- Application **Expo Go** sur votre téléphone (iOS / Android)

### Lancer le projet

```bash
# 1. Cloner le repo
git clone https://github.com/votre-username/meal-app.git
cd meal-app

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur Expo
npx expo start
```

Scannez le QR code avec **Expo Go** sur votre téléphone.

## Structure du projet

```
MealApp/
├── App.js                    # Navigation principale (Stack Navigator)
├── screens/
│   ├── HomeScreen.js         # Catégories + liste de plats + recherche
│   └── MealDetailScreen.js   # Détail d'un plat (vidéo, ingrédients, étapes)
├── app.json                  # Configuration Expo
└── package.json
```

## Screenshots

L'application comporte 3 écrans :
1. Catégories scrollables horizontalement, sélection auto du premier
2. Grille 2 colonnes des plats de la catégorie sélectionnée
3. Page détail avec thumbnail YouTube cliquable, liste d'ingrédients et instructions pas à pas
