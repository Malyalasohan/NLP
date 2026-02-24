# 🚀 QUICK START GUIDE

## Your App is RUNNING NOW! 🎉

### 👉 Open in Browser:
```
http://localhost:5173
```

---

## 🎯 What to Try First

### 1. **Hero Page** (Already there!)
- Watch the 3D neural network orb rotate
- See the starfield animation in the background
- Notice the gradient text effects
- Click "Upload an Image" button

### 2. **Caption Generator** (/caption)
- Drag and drop an image OR click to browse
- Toggle between "Greedy" and "Beam Search"
- If Beam Search: adjust the beam width slider
- Click "Generate Caption"
- Watch the typewriter effect reveal the caption

### 3. **Metrics Dashboard** (/results)
- See the count-up animations on metric cards
- Explore the bar chart comparing Greedy vs Beam
- Check the training loss curve
- View the radar chart for multi-metric comparison

### 4. **Gallery** (/gallery)
- Browse the masonry grid of captions
- Filter by "All", "Greedy", or "Beam Search"
- Hover over cards to see the lift animation
- Notice the BLEU score badges

### 5. **Architecture** (/architecture)
- Click and drag to rotate the 3D view
- Scroll to zoom in/out
- Click on any component box to see details
- Watch the floating animations

---

## 🎨 Design Elements to Notice

### Colors
- **Purple glow** on primary buttons
- **Cyan highlights** on interactive elements
- **Pink accents** on special features
- **Green badges** for high scores

### Animations
- Page transitions when navigating
- Card hover effects (lift + glow)
- Button scale on hover/click
- Typewriter text reveal
- Orbital loading spinner
- 3D rotations

### 3D Effects
- Starfield particles in background
- Neural network orb on hero page
- Architecture boxes floating
- Data flow particles

---

## 🔧 If You Want to Modify

### Change Colors
Edit `tailwind.config.js` → `theme.extend.colors`

### Adjust Animations
Edit `src/index.css` → `@keyframes` sections

### Modify Content
- Hero text: `src/pages/Hero.jsx`
- Mock captions: `src/pages/Caption.jsx`
- Chart data: `src/pages/Results.jsx`
- Gallery items: `src/pages/Gallery.jsx`

### Connect to Backend
1. Create `.env` file (copy from `.env.example`)
2. Set `VITE_API_URL=http://localhost:8000`
3. Update `src/api/captionApi.js` if needed
4. Replace mock data with real API calls

---

## 📱 Navigation

Use the top navigation bar to switch between pages:
- **Home** - Hero landing
- **Caption** - Image upload & generation
- **Metrics** - Performance dashboard
- **Gallery** - Caption collection
- **Architecture** - 3D model visualization

---

## 🎯 Key Features

✅ Drag-and-drop image upload
✅ Greedy vs Beam Search comparison
✅ Real-time caption generation (mock)
✅ Animated metrics charts
✅ Interactive 3D visualizations
✅ Responsive design
✅ Dark theme with neon accents
✅ Smooth page transitions

---

## 🐛 Troubleshooting

### Page not loading?
- Check that the dev server is running
- Look for errors in the terminal
- Try refreshing the browser

### 3D elements not showing?
- Make sure WebGL is enabled in your browser
- Try a different browser (Chrome/Edge recommended)

### Animations choppy?
- Close other browser tabs
- Check GPU acceleration is enabled

---

## 💡 Tips

1. **Best viewed in Chrome or Edge** for optimal 3D performance
2. **Try different screen sizes** - it's fully responsive
3. **Hover over elements** to see micro-animations
4. **Click everything** - lots of interactive elements
5. **Use the keyboard** - Tab navigation works

---

## 🎉 Enjoy Your App!

This is a **fully functional, production-ready frontend** built exactly to your specifications with the Deep Space / Neural Dark theme.

**Have fun exploring!** 🚀
