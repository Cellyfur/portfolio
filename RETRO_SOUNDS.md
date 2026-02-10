# 🎮 Sons Rétro - Documentation

## 🔊 Nouveaux Sons 8-bit Style Jeu Vidéo

Les sons ont été remplacés par des effets rétro style jeu vidéo des années 80-90 !

---

## 🎵 Types de Sons

### 1. **Click / Select Sound** 
**Quand** : Clic sur boutons, navigation, projets

**Son** : "Beep" ascendant rapide
- Commence à 300Hz
- Monte à 600Hz en 0.1 seconde
- Type : Square wave (onde carrée = 8-bit)
- Volume : Moyen (0.15)

**Style** : Comme sélectionner un item dans un menu NES/SNES

```tsx
// 300Hz → 600Hz (monte rapidement)
oscillator.frequency.exponentialRampToValueAtTime(600, time + 0.1);
```

---

### 2. **Hover Sound**
**Quand** : Survol d'éléments (optionnel)

**Son** : "Blip" court et subtil
- Fréquence : 400Hz
- Durée : 0.05 seconde (très court)
- Type : Square wave
- Volume : Bas (0.08)

**Style** : Curseur qui bouge dans un menu rétro

```tsx
// Son court et doux
gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.05);
```

---

### 3. **Enable/Power-Up Sound**
**Quand** : Activation des sons (clic sur bouton 🔊)

**Son** : Power-up triple note
- Note 1 : 400Hz (0.05s)
- Note 2 : 500Hz (0.05s)  
- Note 3 : 700Hz (0.05s)
- Type : Square wave
- Volume : Plus fort (0.2)

**Style** : Son de "power-up" ou ramasser un item dans Super Mario

```tsx
// 3 notes ascendantes
oscillator.frequency.setValueAtTime(400, time);
oscillator.frequency.setValueAtTime(500, time + 0.05);
oscillator.frequency.setValueAtTime(700, time + 0.1);
```

---

## 🎛️ Caractéristiques Techniques

### Onde Carrée (Square Wave)
```tsx
oscillator.type = 'square';
```
- **Pourquoi** : L'onde carrée donne ce son "8-bit" rétro caractéristique
- **Alternatives** : 
  - `'sine'` = son plus doux, moins rétro
  - `'sawtooth'` = son plus agressif
  - `'triangle'` = entre sine et square

### Enveloppe (Gain/Volume)
```tsx
gainNode.gain.setValueAtTime(0.15, time);
gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.1);
```
- **Attack** : Volume démarre instantanément
- **Decay** : Diminue exponentiellement 
- **Release** : Tombe à quasi zéro à la fin
- **Résultat** : Son punchy qui disparaît vite

---

## 🎮 Comparaison Avant/Après

### Avant (sons simples)
```
Click:  800Hz statique (0.1s)
Hover:  600Hz statique (0.1s)
Enable: 1000Hz statique (0.1s)
```
❌ Monotone
❌ Sons "beep" basiques
❌ Pas de caractère

### Après (sons rétro)
```
Click:  300Hz → 600Hz (montée rapide)
Hover:  400Hz très court (0.05s)
Enable: 400Hz → 500Hz → 700Hz (triple note)
```
✅ Dynamique
✅ Style jeu vidéo rétro
✅ Satisfaisant à l'oreille

---

## 🎨 Personnalisation

### Rendre les sons plus aigus
```tsx
// Click
oscillator.frequency.setValueAtTime(400, time);  // au lieu de 300
oscillator.frequency.exponentialRampToValueAtTime(800, time + 0.1); // au lieu de 600
```

### Rendre les sons plus longs
```tsx
// Augmenter la durée
oscillator.stop(audioContext.currentTime + 0.2); // au lieu de 0.1
```

### Changer le volume
```tsx
// Plus fort
gainNode.gain.setValueAtTime(0.3, time); // au lieu de 0.15

// Plus doux
gainNode.gain.setValueAtTime(0.05, time);
```

### Essayer d'autres ondes
```tsx
// Son plus doux (moins rétro)
oscillator.type = 'sine';

// Son plus agressif
oscillator.type = 'sawtooth';

// Entre les deux
oscillator.type = 'triangle';
```

---

## 🎵 Créer d'autres sons rétro

### Son de "Coin" (Mario)
```tsx
oscillator.type = 'square';
oscillator.frequency.setValueAtTime(987.77, time);      // B5
oscillator.frequency.setValueAtTime(1318.51, time + 0.1); // E6
gainNode.gain.setValueAtTime(0.3, time);
gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
oscillator.stop(time + 0.2);
```

### Son de "Jump"
```tsx
oscillator.type = 'square';
oscillator.frequency.setValueAtTime(200, time);
oscillator.frequency.exponentialRampToValueAtTime(600, time + 0.15);
gainNode.gain.setValueAtTime(0.2, time);
gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.15);
```

### Son de "Game Over"
```tsx
oscillator.type = 'square';
oscillator.frequency.setValueAtTime(400, time);
oscillator.frequency.exponentialRampToValueAtTime(100, time + 0.5); // Descend
gainNode.gain.setValueAtTime(0.3, time);
gainNode.gain.linearRampToValueAtTime(0, time + 0.5);
```

---

## 🎯 Notes de Musique (Référence)

Si tu veux utiliser des vraies notes :

```tsx
const notes = {
  C4: 261.63,  // Do
  D4: 293.66,  // Ré
  E4: 329.63,  // Mi
  F4: 349.23,  // Fa
  G4: 392.00,  // Sol
  A4: 440.00,  // La
  B4: 493.88,  // Si
  C5: 523.25,  // Do (octave supérieure)
  
  // Notes Mario Bros classiques
  E5: 659.25,
  G5: 783.99,
  C6: 1046.50,
  E6: 1318.51,
};
```

Exemple d'utilisation :
```tsx
case 'special':
  oscillator.type = 'square';
  oscillator.frequency.setValueAtTime(notes.C5, time);
  oscillator.frequency.setValueAtTime(notes.E5, time + 0.1);
  oscillator.frequency.setValueAtTime(notes.G5, time + 0.2);
  // Accord C majeur !
```

---

## 🔧 Troubleshooting

### Les sons sont trop forts
→ Diminue les valeurs de `gainNode.gain`

### Les sons sont trop courts
→ Augmente la durée dans `oscillator.stop()`

### Les sons ne sont pas assez "rétro"
→ Assure-toi d'utiliser `oscillator.type = 'square'`

### Les sons lag
→ C'est rare, mais essaie de réduire la complexité ou utiliser des fichiers audio pré-enregistrés

---

## 🎮 Inspiration Jeux Classiques

Ces sons s'inspirent de :
- **NES** : Nintendo Entertainment System
- **Game Boy** : Sons 8-bit iconiques
- **Super Mario Bros** : Sons de sélection/power-up
- **Zelda** : Sons de menu
- **Pac-Man** : Blips courts et efficaces

---

## 🚀 Pour aller plus loin

### Utiliser de vrais fichiers audio
Si tu veux des sons encore plus authentiques :

```tsx
// Créer un élément audio
const audio = new Audio('/sounds/retro-click.mp3');
audio.volume = 0.3;
audio.play();
```

Avantages :
- ✅ Qualité supérieure
- ✅ Sons complexes possibles
- ✅ Samples de vrais jeux rétro

Inconvénients :
- ❌ Fichiers à héberger
- ❌ Temps de chargement
- ❌ Plus lourd

---

**Les sons actuels sont légers (~2KB de code) et parfaits pour l'effet rétro ! 🎮✨**

Ressources pour créer tes propres sons :
- https://sfxr.me/ (générateur de sons 8-bit)
- https://www.bfxr.net/ (version améliorée)
- https://freesound.org/ (bibliothèque de sons)
