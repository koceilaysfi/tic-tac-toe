# Tic Tac Toe

Application web de Tic Tac Toe développée en React. Jouez seul contre l'ordinateur ou affrontez un ami en mode deux joueurs, avec un suivi du score en temps réel.

---

## Fonctionnalités

- Mode solo — jouez contre l'ordinateur
- Mode deux joueurs — affrontez un ami sur le même appareil
- Deux niveaux de difficulté en solo : facile et difficile
- Suivi du score (victoires X, victoires O, matchs nuls)
- Restart de la partie en cours ou nouvelle série de parties
- Retour au menu principal à tout moment

---

## Stack technique

| Élément | Détail |
|--------|--------|
| Framework | React 19 |
| Build | Vite 7 |
| Icônes | react-icons |
| Linting | ESLint 9 |

---

## Structure du projet

```
src/
├── App.jsx                     # Composant racine — gestion du mode et du niveau
├── App.css
├── index.css
├── array.js                    # Fonctions utilitaires pour la logique du jeu
├── main.jsx
└── components/
    ├── Board.jsx               # Plateau de jeu — logique principale
    ├── Box.jsx                 # Case individuelle du plateau
    ├── ScoreBox.jsx            # Affichage du score
    ├── Btn.jsx                 # Bouton réutilisable
    ├── ModeConfiguration.jsx   # Sélection du mode de jeu
    └── LevelConfiguration.jsx  # Sélection du niveau de difficulté
```

---

## Installation

### Prérequis

- Node.js >= 18
- npm >= 9

### Étapes

1. Cloner le dépôt :

```bash
git clone https://github.com/koceilaysfi/tic-tac-toe.git
cd tic-tac-toe
```

2. Installer les dépendances :

```bash
npm install
```

3. Lancer le serveur de développement :

```bash
npm run dev
```

4. Ouvrir [http://localhost:5173](http://localhost:5173) dans votre navigateur.

---

## Scripts disponibles

| Commande | Description |
|--------|--------|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Compile le projet pour la production |
| `npm run preview` | Prévisualise le build de production |
| `npm run lint` | Vérifie le code avec ESLint |

---

## Logique de l'ordinateur

En mode solo, l'ordinateur joue automatiquement après chaque coup du joueur en utilisant des fonctions utilitaires pour analyser les combinaisons disponibles.

- **Facile** — l'ordinateur choisit une case disponible aléatoirement.
- **Difficile** — l'ordinateur analyse les combinaisons gagnantes et priorise les coups défensifs pour bloquer le joueur.
