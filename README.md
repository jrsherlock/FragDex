# FragDex

A sophisticated mobile fragrance catalog and discovery app with AI-powered features. Think PokeDex, but for your fragrance collection.

## Features

- **Smart Scanning**: Barcode and AI image recognition for fragrance identification
- **Collection Management**: Track owned fragrances and wishlist items
- **AI Tagging**: Intelligent tag suggestions based on fragrance notes and your collection
- **PokeDex View**: Track collection completion by brand and fragrance family
- **Social Features**: Share reviews, photos, and discover other collectors
- **Premium Features**: Fake fragrance detection, advanced analytics, unlimited cloud sync

## Tech Stack

### Mobile App
- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: React Navigation 7
- **State Management**: Zustand
- **Local Storage**: AsyncStorage
- **UI**: Custom design system with dark mode

### Key Dependencies
- `expo-camera` - Camera access for scanning
- `expo-barcode-scanner` - Barcode scanning
- `expo-image-picker` - Image selection
- `react-native-gesture-handler` - Gesture support
- `react-native-reanimated` - Smooth animations

### Code Quality
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier
- **Type Safety**: Strict TypeScript configuration

## Project Structure

```
FragDex/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Shared components (buttons, cards, etc.)
│   │   ├── fragrance/       # Fragrance-specific components
│   │   ├── cards/           # Card components
│   │   └── forms/           # Form components
│   ├── screens/             # Screen components
│   │   ├── Auth/            # Authentication screens
│   │   ├── Home/            # Collection screens
│   │   ├── Scanner/         # Scanning screens
│   │   ├── FragranceDetail/ # Detail view
│   │   ├── PokeDex/         # PokeDex view
│   │   ├── Social/          # Social features
│   │   └── Profile/         # User profile
│   ├── navigation/          # Navigation configuration
│   ├── stores/              # Zustand stores
│   │   ├── authStore.ts     # Authentication state
│   │   ├── collectionStore.ts # Collection state
│   │   └── uiStore.ts       # UI state (modals, toasts)
│   ├── types/               # TypeScript type definitions
│   │   ├── fragrance.ts     # Fragrance types
│   │   ├── user.ts          # User types
│   │   ├── collection.ts    # Collection types
│   │   └── api.ts           # API types
│   ├── theme/               # Design system
│   │   ├── colors.ts        # Color palette
│   │   ├── typography.ts    # Font styles
│   │   ├── spacing.ts       # Spacing, shadows, layout
│   │   └── index.ts         # Theme exports
│   ├── contexts/            # React contexts
│   │   └── ThemeContext.tsx # Theme provider
│   ├── services/            # API and services
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── api/                 # API client
│   └── constants/           # App constants
│       └── config.ts        # Environment config
├── assets/                  # Images, fonts, etc.
├── App.tsx                  # App entry point
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac only) or Android Studio
- Expo Go app on your physical device (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FragDex
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on a platform**
   - iOS: Press `i` in the terminal or run `npm run ios`
   - Android: Press `a` in the terminal or run `npm run android`
   - Web: Press `w` in the terminal or run `npm run web`
   - Physical device: Scan QR code with Expo Go app

### Available Scripts

```bash
npm start          # Start Expo development server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web

npm run lint       # Run ESLint
npm run lint:fix   # Fix ESLint errors
npm run format     # Format code with Prettier
npm run format:check # Check formatting
npm run type-check # TypeScript type checking
```

## Development Workflow

### Adding a New Screen

1. Create screen component in `src/screens/[Feature]/`
2. Add route to navigation types in `src/navigation/types.ts`
3. Add screen to appropriate navigator
4. Create any required components in `src/components/`

### State Management

Use Zustand stores for global state:

```typescript
import { useAuthStore } from '@/stores';

function MyComponent() {
  const { user, login, logout } = useAuthStore();
  // ...
}
```

### Using the Theme

Access theme via the `useTheme` hook:

```typescript
import { useTheme } from '@/contexts/ThemeContext';

function MyComponent() {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.theme.background }}>
      <Text style={theme.textVariants.h1}>Hello</Text>
    </View>
  );
}
```

## Design System

### Colors
- **Primary**: Gold accent (#D4AF37) for premium feel
- **Secondary**: Teal (#1A8F8F) for highlights
- **Neutrals**: Deep blacks and grays for modern aesthetic
- **Semantic**: Success, error, warning, info colors
- **Rarity**: PokeDex-style rarity indicators

### Typography
- **Primary Font**: System/Roboto for UI
- **Serif Font**: Georgia for fragrance names (elegant)
- **Variants**: h1-h5, body, label, caption, button

### Spacing
- Based on 4px grid system
- Sizes: xs (4px) through 6xl (64px)
- Consistent padding, margins, and gaps

## API Integration

API configuration is in `src/constants/config.ts`:

```typescript
import config, { API_ENDPOINTS } from '@/constants/config';

// Base URL: config.apiUrl
// Endpoints: API_ENDPOINTS.LOGIN, etc.
```

## Type Safety

All data models are typed in `src/types/`:

```typescript
import { Fragrance, UserFragrance, Tag } from '@/types';
```

## Features Roadmap

### Phase 1: MVP (Current)
- ✅ Project scaffolding
- ✅ Authentication flow
- ✅ Basic navigation
- ✅ Design system
- ⏳ Collection management
- ⏳ Barcode scanning
- ⏳ Basic fragrance detail view

### Phase 2: Core Features
- ⏳ Image recognition (AI)
- ⏳ Tag system with suggestions
- ⏳ PokeDex view
- ⏳ Backend API integration
- ⏳ Data enrichment (Fragrantica)

### Phase 3: Social
- ⏳ User notes and reviews
- ⏳ Photo uploads
- ⏳ Community feed
- ⏳ Following system
- ⏳ Recommendations

### Phase 4: Premium
- ⏳ Fake detection
- ⏳ Analytics dashboard
- ⏳ Export features
- ⏳ Unlimited cloud sync
- ⏳ Payment integration

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint:fix && npm run format`
4. Run `npm run type-check`
5. Submit a pull request

## Environment Variables

Create a `.env` file for API keys:

```env
APIFY_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
API_BASE_URL=http://localhost:3000/api
```

## Troubleshooting

### Metro bundler issues
```bash
npm start -- --clear
```

### iOS build issues
```bash
cd ios && pod install && cd ..
```

### Android build issues
```bash
cd android && ./gradlew clean && cd ..
```

## License

Private - All rights reserved

## Credits

Built with ❤️ for fragrance enthusiasts
