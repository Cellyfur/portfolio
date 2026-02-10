# 🧪 Guide de Test - Fonctionnalités Interactives

## Checklist rapide pour tester toutes les fonctionnalités

### ✅ Test Desktop (ordinateur)

#### 1. Curseur Personnalisé ☕
- [ ] Ouvrir le site sur desktop
- [ ] Bouger la souris → Le curseur ☕ doit suivre
- [ ] Un cercle rose doit suivre derrière avec délai
- [ ] Hover sur un bouton → Le curseur doit grossir
- [ ] Le curseur natif doit être invisible

**Résultat attendu** : Curseur café + trail visible et réactif

---

#### 2. Particules au Clic ✨
- [ ] Cliquer n'importe où sur la page
- [ ] 6 particules emoji doivent exploser
- [ ] Elles doivent partir dans toutes les directions
- [ ] Elles doivent disparaître après 1 seconde
- [ ] Chaque clic doit donner des emojis différents

**Emojis possibles** : ✨ ⭐ 💫 🌟 ☕ 🎨 💝

**Résultat attendu** : Explosion de 6 particules à chaque clic

---

#### 3. Compteur de Visites 👁️
- [ ] Regarder en **bas à gauche**
- [ ] Vérifier qu'un compteur est visible
- [ ] Il doit afficher un nombre
- [ ] L'œil doit clignoter toutes les 2 secondes
- [ ] Rafraîchir la page (F5)
- [ ] Le compteur doit augmenter de +1

**Test supplémentaire** :
```js
// Console (F12)
localStorage.getItem('portfolio-visits')
// Doit retourner un nombre
```

**Résultat attendu** : Compteur visible, qui s'incrémente, et persiste

---

#### 4. Effets Sonores 🔊
- [ ] Regarder en **haut à droite**
- [ ] Un bouton 🔇 doit être visible
- [ ] Cliquer dessus → Doit changer en 🔊
- [ ] Cliquer n'importe où → Petit "bip" audible
- [ ] Hover sur bouton → Autre "bip" subtil
- [ ] Re-cliquer le bouton → Sons désactivés (🔇)

**Test volume** :
- Sons doivent être **très subtils** (volume ~10%)
- Pas assourdissants

**Résultat attendu** : Toggle fonctionnel, sons subtils et agréables

---

#### 5. Easter Egg - Compteur Café ☕
- [ ] Regarder au **milieu droit** de l'écran
- [ ] Une grosse tasse de café doit être visible
- [ ] Cliquer dessus 
- [ ] La tasse doit "rebondir"
- [ ] Un badge avec le nombre doit apparaître
- [ ] À 10 clics → Message "🎉 Caféiné débutant !"
- [ ] À 50 clics → Message "☕ Amateur de café !"
- [ ] À 100 clics → Message "🏆 Maître du café !"

**Test persistence** :
```js
// Console
localStorage.getItem('coffee-count')
// Doit retourner le nombre de clics
```

**Résultat attendu** : Mini-jeu fonctionnel avec achievements

---

#### 6. Easter Egg - Code Konami 🎮
- [ ] Regarder en **bas de l'écran**
- [ ] Un petit indice doit être visible (opacité 50%)
- [ ] Taper la séquence : ↑↑↓↓←→←→BA
- [ ] Un alert doit s'afficher : "🎮 Code Konami activé !"

**Séquence exacte** :
1. Flèche Haut × 2
2. Flèche Bas × 2
3. Flèche Gauche
4. Flèche Droite
5. Flèche Gauche
6. Flèche Droite
7. Touche B
8. Touche A

**Résultat attendu** : Message secret après séquence complète

---

### 📱 Test Mobile (téléphone/tablette)

#### Différences sur mobile :
- ❌ **Curseur** : Désactivé (curseur natif)
- ✅ **Particules** : Fonctionnent au touch
- ✅ **Compteur visites** : Plus petit mais visible
- ✅ **Sons** : Fonctionnent
- ✅ **Easter eggs** : Fonctionnent

#### Test mobile rapide :
- [ ] Ouvrir sur mobile (< 768px)
- [ ] Vérifier que le curseur custom n'apparaît pas
- [ ] Toucher l'écran → Particules doivent exploser
- [ ] Compteurs en bas à gauche (plus petit)
- [ ] Bouton son en haut à droite (plus petit)
- [ ] Café au milieu droit (plus petit)
- [ ] Tout doit être accessible et cliquable

**Résultat attendu** : Tout fonctionne sauf le curseur custom

---

## 🐛 Tests de Debug

### Si rien ne fonctionne :

1. **Ouvrir la console** (F12)
2. Regarder s'il y a des erreurs rouges
3. Vérifier que les composants sont bien importés

### Tests localStorage :

```js
// Console du navigateur (F12)

// Voir toutes les données
console.log(localStorage);

// Voir les visites
localStorage.getItem('portfolio-visits');

// Voir le compteur café
localStorage.getItem('coffee-count');

// Voir préférence son
localStorage.getItem('sound-enabled');

// Reset tout
localStorage.clear();
// Puis rafraîchir (F5)
```

---

## 🎯 Tests d'Intégration

### Scénario complet utilisateur :

```
1. Arrivée sur le site
   ✓ Loading screen apparaît
   ✓ Compteur visites : 1
   ✓ Curseur café apparaît (desktop)

2. Navigation
   ✓ Bouger souris → Curseur suit
   ✓ Cliquer → Particules explosent
   ✓ Cliquer sur navigation → Smooth scroll
   ✓ Breadcrumbs se met à jour

3. Activation son
   ✓ Cliquer bouton son (haut droite)
   ✓ Icône change 🔇 → 🔊
   ✓ Sons audibles sur clics

4. Découverte easter egg
   ✓ Voir la tasse café (milieu droite)
   ✓ Cliquer 10 fois
   ✓ Achievement "Caféiné débutant !"
   ✓ Badge affiche "10"

5. Code secret
   ✓ Voir indice en bas
   ✓ Taper ↑↑↓↓←→←→BA
   ✓ Message Konami apparaît

6. Scroll
   ✓ Descendre la page
   ✓ Bouton "retour haut" apparaît
   ✓ Progress bar se remplit
   ✓ Cliquer bouton → Retour smooth en haut

7. Rafraîchir
   ✓ F5 pour recharger
   ✓ Compteur visites : 2
   ✓ Compteur café conservé
   ✓ Préférence son conservée
```

---

## 📊 Tests de Performance

### Lighthouse Score attendu :

```bash
# Lancer Lighthouse (Chrome DevTools)
# Onglet Lighthouse → Generate Report

Performance: 90-100  ✅
Accessibility: 90-100  ✅
Best Practices: 95-100  ✅
SEO: 95-100  ✅
```

### Points à vérifier :
- [ ] Pas de layout shift
- [ ] Animations fluides (60fps)
- [ ] Pas de memory leaks
- [ ] LocalStorage utilisé correctement
- [ ] Event listeners cleaned up

---

## 🎨 Tests Visuels

### Animations à vérifier :

1. **Curseur** 
   - Suit souris fluidement
   - Pas de lag
   - Trail suit avec délai

2. **Particules**
   - Explosent dans toutes directions
   - Disparaissent après 1s
   - Pas de "ghost particles"

3. **Compteurs**
   - Animation de nombre fluide
   - Clignotement de l'œil régulier
   - Bounce du café au clic

4. **Popups**
   - Achievement apparaît au centre
   - Animation scale smooth
   - Disparaît après 3s

---

## ✅ Checklist finale

### Avant de déployer :

- [ ] Tous les tests desktop passés
- [ ] Tous les tests mobile passés
- [ ] Aucune erreur dans console
- [ ] LocalStorage fonctionne
- [ ] Sons subtils et agréables
- [ ] Easter eggs découvrables
- [ ] Performance > 90
- [ ] Responsive sur tous écrans
- [ ] Compatible tous navigateurs modernes

---

## 🚀 Tests Navigateurs

### Desktop :
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile :
- [ ] Safari iOS
- [ ] Chrome Android
- [ ] Samsung Internet

### API Support :
- Web Audio API (sons)
- LocalStorage (compteurs)
- MouseEvent (curseur)
- TouchEvent (mobile)

---

## 📞 Support Debug

### Problèmes courants :

**"Le curseur ne s'affiche pas"**
→ Vérifiez largeur écran > 768px

**"Les sons ne marchent pas"**
→ Activez avec le bouton 🔊
→ Vérifiez que navigateur supporte Web Audio

**"Les compteurs ne s'incrémentent pas"**
→ Vérifiez localStorage activé
→ Pas en navigation privée

**"Les particules ne fonctionnent pas"**
→ Vérifiez console pour erreurs
→ Cliquez bien (pas juste hover)

**"Code Konami ne marche pas"**
→ Tapez la séquence exacte
→ Utilisez les touches fléchées du clavier

---

**Tests réussis ? Félicitations ! 🎉**

Votre portfolio est maintenant **ultra-interactif** et prêt à impressionner ! ☕✨
