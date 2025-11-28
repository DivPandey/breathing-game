# LungFlow - Breathing Exercise Game

A gamified breathing exercise experience designed for teens. Improve focus and calmness through guided 4-1-6 breathing cycles with beautiful animations and achievements.

## Features

### Core Features
- **Animated Lung Visualization**: SVG-based lungs that expand and contract with your breathing
- **4-1-6 Breathing Cycle**: 
  - Inhale: 4 seconds
  - Hold: 1 second
  - Exhale: 6 seconds
- **Scoring System**: Get feedback on your breathing timing (Perfect, Good, Too Fast, Too Slow)
- **Achievement System**: Unlock achievements as you progress
- **Background Music**: Calm ambient music with volume control
- **Multiple Themes**: Choose from Green, Blue, Purple, or Orange color schemes
- **Customizable Timings**: Adjust breathing cycle durations in settings

### Achievements
- 🌱 **First Breath**: Complete your first breathing cycle
- 🧘 **Calm Master**: Complete 10 breathing cycles
- ✨ **Deep Focus**: Achieve 7 perfect cycles in a row

### Responsive Design
- Fully responsive for mobile (360×640 minimum) and desktop
- Touch-friendly UI
- Keyboard shortcuts (Space for pause/resume)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd lungflow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
lungflow/
├── src/
│   ├── components/
│   │   ├── BreathingGameScreen.tsx    # Main game screen
│   │   ├── HomeScreen.tsx              # Welcome screen
│   │   ├── SummaryScreen.tsx           # Results screen
│   │   ├── LungsAnimation.tsx          # Animated lung SVG
│   │   ├── MusicController.tsx         # Audio controls
│   │   └── SettingsModal.tsx           # Settings panel
│   ├── hooks/
│   │   └── useBreathingCycle.ts        # Breathing cycle logic
│   ├── utils/
│   │   └── achievements.ts             # Achievement system
│   ├── App.tsx                         # Main app component
│   └── main.tsx                        # Entry point
├── public/
│   └── audio/
│       └── ambient-loop.mp3            # Background music
└── package.json
```

## Usage

1. **Start**: Click "Start Breathing" on the home screen
2. **Follow the Guide**: Watch the lungs and follow the breathing instructions
3. **Get Feedback**: After each cycle, see your score
4. **Complete 10 Cycles**: Finish 10 cycles to see your summary
5. **Unlock Achievements**: Earn achievements as you progress
6. **Customize**: Use the settings button (⚙️) to adjust volume, theme, and breathing timings

## Customization

### Changing Breathing Timings
1. Click the settings button (⚙️) during gameplay
2. Adjust the Inhale, Hold, and Exhale durations
3. Changes apply to the next cycle

### Changing Theme
1. Open settings
2. Select from Green, Blue, Purple, or Orange themes

### Adding Custom Music
Replace `public/audio/ambient-loop.mp3` with your own audio file (MP3 format recommended).

## Technical Details

### Technologies Used
- **React 19** with TypeScript
- **Vite** for build tooling
- **Framer Motion** for animations
- **Web Audio API** for music playback

### Animation Specs
- Inhale: 4000ms with smooth easing
- Hold: 1000ms with glow pulse
- Exhale: 6000ms with color drain
- Scale: 1.00 to 1.07 during breathing

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Keyboard navigation support
- Focus indicators for screen readers
- Reduced motion support (respects `prefers-reduced-motion`)
- High contrast colors
- Adjustable text sizes

## License

This project is open source and available for personal and educational use.

## Credits

- Background music: Use royalty-free music from sources like Pixabay, YouTube Audio Library, or Mixkit
- SVG animations: Custom-built lung illustrations
- Icons: Emoji-based for universal compatibility
