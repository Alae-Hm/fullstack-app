# FullStack App – React + Express + MongoDB

Application full-stack déployée en production.

## 🏗️ Structure

```
fullstack-app/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── users.js
│   ├── models/
│   │   └── User.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Dashboard.js
    │   └── index.js
    └── package.json
```

## ⚙️ Installation

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Remplir les variables dans .env
```

### 2. Frontend
```bash
cd frontend
npm install
```

## 🔧 Variables d'environnement

Créer `backend/.env` :
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/fullstack-app
JWT_SECRET=monsecretjwt
```

## 🚀 Lancement local

### Build React
```bash
cd frontend
npm run build
```

### Démarrer le serveur
```bash
cd backend
node server.js
```

Ouvrir : http://localhost:5000

## 📡 Routes API

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | /api/auth/register | Inscription |
| POST | /api/auth/login | Connexion |
| GET | /api/users | Liste des utilisateurs (auth) |
| GET | /api/users/me | Profil connecté (auth) |
| DELETE | /api/users/:id | Supprimer un utilisateur (auth) |

## ☁️ Déploiement sur Render

1. Pousser le code sur GitHub
2. Créer un Web Service sur [render.com](https://render.com)
3. Build command : `cd frontend && npm install && npm run build && cd ../backend && npm install`
4. Start command : `node backend/server.js`
5. Ajouter les variables d'environnement dans Render
