# 🎬 Cinematic Birthday Website - Safira Thalita Putri

A romantic, interactive birthday website experience designed like a short cinematic film.

## 🎯 Features Implemented

### ✅ Core Features
- **Opening Cinematic** - Particle effects with fade-in text
- **Landing Scene** - Animated gradient with floating hearts
- **Heart Interaction System** - Click/tap to spawn emoji hearts (❤️ 💖 💘 💝 💞)
- **Multi-Scene Messages** - Typing effects with emotional content
- **Polaroid Gallery** - 10 memories with captions and modal view
- **Music System** - "You're Still The One" background music
- **Final Cinematic** - Heart explosion, confetti, and emotional climax
- **Smooth Transitions** - All scenes connected with cinematic transitions

### 🎮 Interactions
- **Click/Tap** - Spawns floating hearts (3-6 hearts per click)
- **Keyboard Navigation** - Arrow keys for scenes, Space for music
- **Touch/Swipe Support** - Optimized for iPad
- **Modal Gallery** - Click photos for fullscreen view
- **Interactive Notes** - Click hearts to reveal messages

## 🚀 Quick Start

1. **Open the website**
   ```bash
   # Open index.html in your browser
   open index.html
   ```

2. **Add Music (Optional)**
   - Add `youre-still-the-one.mp3` to the `music/` directory
   - The website works without music but is enhanced with it

3. **Customize Photos**
   - Replace the placeholder images in `script.js` (memories array)
   - Use personal photos for maximum emotional impact

## 🎨 Scene Flow

1. **Opening Cinematic** (8 seconds auto-advance)
   - "A Special Day..." → "For Someone Special" → "24 April 2026"
   - Particle star effects

2. **Landing Scene**
   - "Happy Birthday Safira Thalita Putri"
   - Floating hearts background
   - Enter button to continue

3. **Message Scene** (4 emotional messages)
   - Natural typing effects
   - Highlight keywords in gold
   - Navigate with arrows or buttons

4. **Memory Gallery** (10 polaroid photos)
   - Random rotation for natural look
   - Click for fullscreen modal
   - Hover effects

5. **Interactive Moments** (6 clickable hearts)
   - Reveals personal messages
   - Heart animations on click

6. **Final Cinematic** (Emotional climax)
   - Staggered text reveals
   - Confetti and heart explosion
   - "I Love You, Always" finale

## 📱 Device Support

- **iPad (Primary)** - Touch/swipe optimized
- **Laptop (Secondary)** - Mouse/keyboard support
- **Responsive Design** - Adapts to all screen sizes

## 🎵 Music Controls

- **Auto-play** - Attempts to start automatically
- **Manual Control** - Click 🎵 button to toggle
- **Volume** - Set to 30% for background ambiance

## 🖼️ Customization

### Replace Photos
Edit the `memories` array in `script.js`:
```javascript
const memories = [
    {
        image: "path/to/your/photo1.jpg",
        caption: "Your personal memory"
    },
    // ... more photos
];
```

### Customize Messages
Edit the `messages` array in `script.js`:
```javascript
const messages = [
    {
        text: "Your <span class='highlight'>emotional</span> message",
        delay: 50
    },
    // ... more messages
];
```

### Interactive Notes
Edit the `heartNotes` array in `script.js`:
```javascript
const heartNotes = [
    "Your personal message 1",
    "Your personal message 2",
    // ... more messages
];
```

## 🎯 Design Principles

- **Cinematic Feel** - Smooth transitions, particle effects
- **Emotional Journey** - Gradual build-up to climax
- **Personal Connection** - Customizable content
- **Romantic + Cute** - Heart emojis, soft animations
- **Performance** - Optimized for smooth playback

## 🚨 Important Notes

- **Heart Emojis Only** - Uses ❤️ 💖 💘 💝 💞 (no text symbols)
- **Smooth Animations** - All transitions are cinematic
- **Touch Friendly** - Works perfectly on iPad
- **No External Dependencies** - Pure HTML/CSS/JavaScript

## 🎬 Experience Goal

The website should feel like:
> "A cinematic love story experience, not just a webpage."

Focus on emotion, timing, and creating a memorable birthday experience that will make Safira feel special, emotional, and cherished.

---

**Made with ❤️ for Safira Thalita Putri**
*Happy Birthday 24 April 2026*
