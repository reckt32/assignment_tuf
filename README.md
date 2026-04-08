# PayU Finance Manager

A React Native (Expo) Finance Manager app with a dark-themed fintech aesthetic.

## Features

- **Sign In / Sign Up** with inline form validation and persistent sessions
- **Home** -- greeting, gradient card display, monthly expense stats, weekly/monthly expense toggle, swipe-to-delete transactions
- **Balances** -- animated SVG credit score gauge, available currencies, weekly spending bar chart
- **Profile** -- preview/edit tabs, update name/email/password, sign out
- **Add Transaction** -- expense amount validation, category picker with custom category support, date and note fields
- **Dark/Light mode** toggle, persisted across restarts
- **Micro-animations** -- button press spring feedback, staggered list item entry, animated gauge arc, animated bar chart
- **Service layer** -- all AsyncStorage calls abstracted behind `services/` so swapping to a REST API requires changing only service files

## Tech Stack

| Technology | Purpose |
|---|---|
| Expo SDK 54 (managed) | Build and dev tooling |
| React Navigation v7 | Bottom tabs + stack navigation |
| Zustand | State management |
| AsyncStorage | Local data persistence (via service layer) |
| React Native Reanimated 4 | Animations |
| react-native-svg | Hand-rolled charts and gauge |
| expo-linear-gradient | Gradient cards |
| react-native-gesture-handler | Swipe gestures |

## Folder Structure

```
src/
  constants/     # colors, categories, typography tokens
  types/         # TypeScript interfaces
  services/      # AsyncStorage abstraction layer
  store/         # Zustand stores (auth, transactions, categories, theme)
  hooks/         # Derived data hooks (monthly stats)
  utils/         # Validation and formatting helpers
  components/    # Reusable UI components
  screens/       # App screens
  navigation/    # Navigator setup and route types
```

## Setup

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run on web
npx expo start --web
```

## Screenshots

![Home](qa/reference/Screenshot%20from%202026-04-08%2020-40-48.png)
![Balances](qa/reference/Screenshot%20from%202026-04-08%2020-40-41.png)
![Profile](qa/reference/Screenshot%20from%202026-04-08%2020-40-55.png)
![Sign In](qa/reference/Screenshot%20from%202026-04-08%2020-40-09.png)
![Sign Up](qa/reference/Screenshot%20from%202026-04-08%2020-40-35.png)

## Known Limitations

- No backend -- all data is local via AsyncStorage
- Credit score and card details are mock/static data
- Date input is a plain text field (no date picker component)
- "Forgot password" link is visual only (no password recovery flow)
- Currency enable controls on Balances screen are visual only
