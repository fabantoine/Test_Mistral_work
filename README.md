# Simulation d'Induction Électromagnétique 🧲

Une application web interactive pour comprendre la **Loi de Faraday**, la **Loi de Lenz** et le **rendement des alternateurs** grâce à des simulations, des calculs et des quiz.

## 📌 À propos

Cette application a été créée pour aider les étudiants et les passionnés de physique à visualiser et comprendre les concepts fondamentaux de l'induction électromagnétique. Elle comprend :

- **Simulation interactive** : Visualisation en temps réel de l'induction électromagnétique
- **Théorie complète** : Explications détaillées des lois et concepts
- **Calculateur** : Outil pour effectuer des calculs précis
- **Quiz** : Testez vos connaissances avec des questions interactives

## 🚀 Comment utiliser

### 1. Accéder à l'application

L'application est hébergée sur **GitHub Pages** :

👉 [Accéder à la simulation](https://fabantoine.github.io/Test_Mistral_work/)

### 2. Utilisation locale

Si vous souhaitez exécuter l'application localement :

```bash
# Cloner le dépôt
git clone https://github.com/fabantoine/Test_Mistral_work.git

# Ouvrir le fichier index.html dans un navigateur
cd Test_Mistral_work
open index.html  # Sur Mac
start index.html  # Sur Windows
```

## 🎯 Fonctionnalités

### 🔬 Simulation

- **Paramètres ajustables** :
  - Champ magnétique (0.1 - 2 Tesla)
  - Surface de la bobine (0.01 - 0.5 m²)
  - Nombre de spires (1 - 100)
  - Vitesse de rotation (1 - 100 rad/s)
  - Résistance du circuit (0.1 - 10 Ω)
  - Angle initial (0 - 360°)

- **Visualisation en temps réel** :
  - Animation de la bobine en rotation
  - Affichage du flux magnétique
  - Calcul de la tension induite
  - Direction du courant (Loi de Lenz)
  - Calcul du rendement

### 📚 Théorie

- **Loi de Faraday** : ε = -N × (dΦ/dt)
- **Loi de Lenz** : Le courant induit s'oppose à la variation du flux
- **Flux magnétique** : Φ = B × A × cos(θ)
- **Alternateur** : Conversion d'énergie mécanique en énergie électrique
- **Applications pratiques** : Centrales électriques, dynamos, chargeurs sans fil

### 🧮 Calculateur

- **Calcul de la tension induite** : Entrez les paramètres et obtenez le résultat
- **Calcul du rendement** : Comparez puissance de sortie et puissance d'entrée

### 🎯 Quiz

- 7 questions sur l'induction électromagnétique
- Score en temps réel
- Explications pour chaque réponse

## 📊 Concepts Physiques

### Loi de Faraday

La tension induite dans un circuit est proportionnelle à la vitesse de variation du flux magnétique à travers le circuit :

```
ε = -N × (dΦ/dt)
```

Où :
- ε : Tension induite (V)
- N : Nombre de spires
- Φ : Flux magnétique (Wb)
- t : Temps (s)

### Loi de Lenz

Le courant induit circule dans un sens tel qu'il **s'oppose** à la cause qui l'a produit. C'est le signe négatif dans la loi de Faraday.

### Flux Magnétique

Le flux magnétique à travers une surface est donné par :

```
Φ = B × A × cos(θ)
```

Où :
- B : Champ magnétique (T)
- A : Surface (m²)
- θ : Angle entre B et la normale à la surface

### Alternateur

Un alternateur convertit l'énergie mécanique en énergie électrique grâce à l'induction électromagnétique. La tension maximale est :

```
ε_max = N × B × A × ω
```

Où ω est la vitesse angulaire (rad/s).

### Rendement

Le rendement d'un alternateur est le rapport entre la puissance électrique de sortie et la puissance mécanique d'entrée :

```
η = (P_électrique / P_mécanique) × 100%
```

## 🛠 Technologies Utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles et animations
- **JavaScript (ES6+)** : Logique de l'application
- **Canvas API** : Visualisation de la simulation
- **GitHub Pages** : Hébergement

## 📁 Structure du Projet

```
Test_Mistral_work/
├── index.html          # Page principale
├── style.css           # Styles CSS
├── script.js           # Logique principale
├── physics.js          # Calculs physiques
└── README.md           # Documentation
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forker le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/nouvelle-fonctionnalité`)
3. Commiter vos changements (`git commit -m 'Ajout de nouvelle fonctionnalité'`)
4. Pousser vers la branche (`git push origin feature/nouvelle-fonctionnalité`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence **MIT**. Vous êtes libre de l'utiliser, le modifier et le distribuer.

## 🙏 Remerciements

- Merci à tous ceux qui contribuent à l'apprentissage de la physique
- Inspiration : Cours de physique électromagnétique
- Outils : Visual Studio Code, GitHub

## 📞 Contact

Pour toute question ou suggestion, n'hésitez pas à ouvrir une **Issue** ou à me contacter via GitHub.

---

**Créé avec ❤️ pour l'apprentissage de la physique**
