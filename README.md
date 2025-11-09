# Tinder Clone - React Native App

Aplikasi dating mirip Tinder yang dibuat dengan React Native (Expo), TypeScript, dan menggunakan Laravel backend.

## 📦 Project Overview

- **Frontend:** React Native + Expo (TypeScript)
- **Backend:** Laravel 12 (PHP)
- **Architecture:** Atomic Design Pattern
- **State Management:** React Query + Recoil

## 🚀 Tech Stack

### Frontend

- **React Native 0.81.5** dengan **Expo ~54.0.23**
- **TypeScript ~5.9.2** - Type safety
- **Atomic Design Pattern** - Struktur komponen yang scalable
- **React Query (@tanstack/react-query)** - Data fetching dan caching
- **Recoil** - State management
- **React Navigation** - Routing dan navigation
- **React Native Deck Swiper** - Swipe cards interaction
- **Axios** - HTTP client

## 📁 Structure

```
tinderclone-apps-fe/
├── TinderCloneApp/          # React Native app
│   ├── src/
│   │   ├── components/      # UI components (Atomic Design)
│   │   │   ├── atoms/       # Button, IconButton
│   │   │   ├── molecules/   # PersonCard, MatchModal
│   │   │   └── organisms/   # CardSwiper
│   │   ├── screens/         # SplashScreen, MainScreen, LikedScreen
│   │   ├── navigation/      # BottomTabNavigator
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks (React Query)
│   │   ├── store/           # State management (Recoil)
│   │   ├── types/           # TypeScript types
│   │   └── constants/       # Config & constants
│   ├── App.tsx
│   └── package.json
└── README.md (this file)
```

## ✨ Features

### 1. Splash Screen ✅

- Loading animation 2 detik
- Auto transition

### 2. Main Screen (Discover) ✅

- Swipe cards untuk like/dislike
- Multiple photos dengan tap navigation
- Photo indicators
- Auto fetch next page (infinite scroll)
- Action buttons (like/dislike)
- Match detection

### 3. Liked Screen ✅

- Grid view 2 kolom
- List semua orang yang di-like
- Menampilkan foto, nama, umur, lokasi

### 4. Bottom Tab Navigation ✅

- Tab Discover (🔥)
- Tab Liked (♥)

### 5. API Integration ✅

- Get recommended people (dengan pagination)
- Get liked people
- Like person (dengan match detection)
- Dislike person

## 🚀 Quick Start

### Prerequisites

- Node.js (v16+)
- npm atau yarn
- Expo CLI
- Android Studio (untuk emulator) atau physical device
- Laravel backend running

### Step 1: Install Dependencies

```bash
cd TinderCloneApp
npm install
```

### Step 2: Setup Backend API

**IMPORTANT:** Android emulator tidak bisa akses `localhost`. Gunakan IP address!

#### Cara cek IP address:

**Mac:**

```bash
ifconfig
# Cari en0 atau Wi-Fi adapter, lihat inet address
```

**Windows:**

```bash
ipconfig
# Lihat IPv4 Address
```

#### Update Config

Edit `TinderCloneApp/src/constants/config.ts`:

```typescript
// Ganti dengan IP address komputer Anda!
export const API_BASE_URL = "http://10.0.2.2:8000/api"; // Untuk Android emulator
// atau
export const API_BASE_URL = "http://192.168.1.100:8000/api"; // Untuk physical device

export const CURRENT_USER_ID = 1;
export const DEFAULT_PER_PAGE = 10;
```

**Note untuk Android Emulator:**

- Gunakan `10.0.2.2` untuk akses localhost Mac
- `10.0.2.2` adalah special IP yang redirect ke host machine

### Step 3: Start Laravel Backend

```bash
# Di folder Laravel backend
php artisan serve --host=0.0.0.0

# Test API:
curl http://localhost:8000/api/people/recommended?user_id=1
```

### Step 4: Run React Native App

```bash
# Dari folder TinderCloneApp
npm start
```

Kemudian:

- Press `a` untuk Android emulator
- Press `i` untuk iOS simulator (Mac only)
- Scan QR dengan Expo Go app (physical device)

## 🔌 API Endpoints

Base URL: `http://YOUR_IP:8000/api`

| Method | Endpoint              | Purpose                | Response       |
| ------ | --------------------- | ---------------------- | -------------- |
| GET    | `/people/recommended` | Get recommended people | Paginated list |
| GET    | `/people/liked`       | Get liked people       | Array          |
| POST   | `/people/:id/like`    | Like a person          | Match status   |
| POST   | `/people/:id/dislike` | Dislike a person       | Success        |

### Example Request

```bash
# Get recommended people
GET /people/recommended?user_id=1&page=1&per_page=10

# Like person
POST /people/2/like
Body: { "user_id": 1 }

# Response
{
  "success": true,
  "data": {
    "target_person": {...},
    "is_match": true
  }
}
```

## 🎯 Component Architecture

### Atomic Design Pattern

```
components/
├── atoms/           # Komponen terkecil, reusable
│   ├── Button       # Generic button
│   └── IconButton   # Circular icon button
├── molecules/       # Kombinasi atoms
│   ├── PersonCard   # Card dengan foto & info
│   └── MatchModal   # Modal saat match
└── organisms/       # Kombinasi molecules
    └── CardSwiper   # Swiper container
```

### State Management

**Recoil** - Global state:

- `matchModalState` - Match modal visibility & data
- `currentCardIndexState` - Current card position

**React Query** - Server state:

- Automatic caching
- Background refetch
- Optimistic updates
- Error handling

## 📱 Usage & Testing

### Test Swipe Feature

1. Buka app
2. Swipe right untuk like, left untuk dislike
3. Atau gunakan tombol di bawah (✕ dan ♥)

### Test Multiple Photos

1. Tap kanan foto = next photo
2. Tap kiri foto = previous photo
3. Lihat indicators di atas berubah

### Test Liked List

1. Like beberapa users di Discover
2. Tap tab "Liked" di bottom
3. Lihat grid list orang yang di-like

### Test Match Detection

1. Dari backend, user lain sudah like user_id=1
2. Like user tersebut dari app
3. Match modal akan muncul (saat ini disabled karena Recoil + React 19 issue)

## 🐛 Troubleshooting

### "Network request failed"

**Penyebab:** App tidak bisa connect ke API

**Solusi:**

1. Pastikan Laravel backend running: `php artisan serve --host=0.0.0.0`
2. Gunakan IP address yang benar (bukan localhost)
3. Untuk Android emulator, gunakan `10.0.2.2:8000`
4. Disable firewall atau allow port 8000
5. Test dari browser: `http://YOUR_IP:8000/api/people/recommended?user_id=1`

### "Cannot connect to Metro"

**Penyebab:** Metro bundler error

**Solusi:**

```bash
# Clear cache
npm start -- --clear

# atau
expo start -c
```

### "No cards showing"

**Penyebab:** Tidak ada data dari API

**Solusi:**

1. Reset database: `php artisan migrate:fresh --seed`
2. Check API response di network tab
3. Restart app

### Images tidak load

**Penyebab:** URL gambar tidak valid

**Solusi:**

1. Check URL di API response
2. Pastikan gambar accessible dari internet
3. Test buka URL gambar di browser

## 🔧 Common Commands

```bash
# Development
npm start                 # Start Metro bundler
npm start -- --clear      # Start dengan clear cache

# Platform specific
npm run android           # Run on Android emulator
npm run ios              # Run on iOS simulator (Mac only)
npm run web              # Run on web browser

# Debugging
npm start -- --reset-cache   # Reset Metro cache
```

## ⚡ Performance Optimizations

- **React Query** dengan stale time 5 menit
- **Image optimization** dengan resizeMode cover
- **Memo & Callbacks** untuk prevent unnecessary re-renders
- **Infinite scroll** dengan auto pagination
- **Query cache** untuk faster subsequent loads

## 🎨 Customization

### Colors

- Primary: `#FE3C72` (Tinder pink)
- Success: `#21e375` (green)
- Danger: `#ff4458` (red)

### Styling Modern

- Border radius 20px untuk cards
- Soft shadows dengan opacity 0.15
- Clean white background
- Centered logo dengan letter-spacing 2

## 📊 Project Stats

- **Lines of Code:** ~2000+
- **Components:** 8
- **Screens:** 3
- **Custom Hooks:** 3
- **API Endpoints:** 4
- **Development Time:** 1-2 days untuk MVP

## 🚀 Future Enhancements

### Phase 1 - Core

- [ ] User authentication (Login/Register)
- [ ] User profile editing
- [ ] Real-time chat
- [ ] Push notifications

### Phase 2 - Advanced

- [ ] Filters (age, distance)
- [ ] Super like feature
- [ ] Boost profile
- [ ] View who liked you

### Phase 3 - Social

- [ ] Instagram integration
- [ ] Spotify integration
- [ ] Interests & hobbies
- [ ] Profile verification

## 📚 Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Query Docs](https://tanstack.com/query/latest)
- [Recoil Docs](https://recoiljs.org/)
- [React Navigation Docs](https://reactnavigation.org/)

## 📝 License

MIT License
