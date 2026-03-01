# Cerulean Player - Project Structure Guide

Complete guide to the Cerulean Player project structure and file organization.

## 📁 Directory Structure

```
cerulean-player/
│
├── 📂 app/                              # Next.js App Router directory
│   ├── 📂 api/                          # API Routes
│   │   ├── 📂 auth/                     # Authentication endpoints
│   │   │   ├── signup/route.ts          # User registration
│   │   │   ├── login/route.ts           # User login
│   │   │   └── me/route.ts              # Get current user
│   │   ├── 📂 tracks/                   # Track management
│   │   │   ├── route.ts                 # GET/POST tracks
│   │   │   └── [id]/route.ts            # GET track, POST play
│   │   ├── 📂 playlists/                # Playlist management
│   │   │   ├── route.ts                 # GET/POST playlists
│   │   │   ├── [id]/route.ts            # GET/PUT/DELETE playlist
│   │   │   └── [id]/tracks/route.ts     # Add/remove tracks
│   │   ├── 📂 users/                    # User endpoints
│   │   │   ├── profile/route.ts         # GET/PUT profile
│   │   │   ├── likes/route.ts           # GET liked tracks
│   │   │   ├── [trackId]/route.ts       # Like/unlike track
│   │   │   └── recently-played/route.ts # GET recently played
│   │   └── 📂 sources/                  # Music source APIs
│   │       ├── archive/route.ts         # Internet Archive search
│   │       └── jamendo/route.ts         # Jamendo search
│   │
│   ├── 📂 components/                   # React Components
│   │   ├── AudioPlayer.tsx              # Main audio player
│   │   ├── Sidebar.tsx                  # Navigation sidebar
│   │   ├── TrackCard.tsx                # Track card component
│   │   ├── PlaylistCard.tsx             # Playlist card component
│   │   ├── SearchBar.tsx                # Search input
│   │   ├── TrackList.tsx                # Track list view
│   │   └── index.ts                     # Component exports
│   │
│   ├── 📂 hooks/                        # Custom React Hooks
│   │   ├── useAudioPlayer.ts            # Audio playback control
│   │   ├── usePlaylistActions.ts        # Playlist actions
│   │   └── index.ts                     # Hook exports
│   │
│   ├── 📂 lib/                          # Utility Libraries
│   │   ├── prisma.ts                    # Prisma client instance
│   │   ├── api-client.ts                # HTTP client for API
│   │   ├── api.ts                       # Response helpers
│   │   ├── middleware.ts                # Auth middleware
│   │   ├── jwt.ts                       # JWT utilities
│   │   └── index.ts                     # Library exports
│   │
│   ├── 📂 store/                        # Zustand State Stores
│   │   └── index.ts                     # Player & UI stores
│   │       ├── usePlayerStore           # Music player state
│   │       └── useUIStore               # UI state
│   │
│   ├── 📂 types/                        # TypeScript Types
│   │   └── index.ts                     # All type definitions
│   │
│   ├── 📂 utils/                        # Utility Functions
│   │   ├── password.ts                  # Password hashing
│   │   ├── jwt.ts                       # JWT generation/validation
│   │   └── index.ts                     # Utility exports
│   │
│   ├── 📄 layout.tsx                    # Root layout component
│   ├── 📄 page.tsx                      # Home page
│   ├── 📄 globals.css                   # Global styles
│   ├── 📄 login/page.tsx                # Login page
│   ├── 📄 signup/page.tsx               # Signup page
│   ├── 📄 search/page.tsx               # Search page
│   └── 📄 liked/page.tsx                # Liked songs page
│
├── 📂 prisma/                           # Database
│   └── schema.prisma                    # Database schema (7 models)
│
├── 📂 public/                           # Static assets
│   ├── favicon.ico
│   └── ...
│
├── 📄 .env.example                      # Environment variables template
├── 📄 .env.local                        # Local environment (not tracked)
├── 📄 .gitignore                        # Git ignore file
├── 📄 .eslintrc.json                    # ESLint configuration
├── 📄 middleware.ts                     # Next.js middleware
├── 📄 next.config.js                    # Next.js configuration
├── 📄 tailwind.config.ts                # TailwindCSS configuration
├── 📄 tsconfig.json                     # TypeScript configuration
├── 📄 postcss.config.js                 # PostCSS configuration
├── 📄 package.json                      # Dependencies & scripts
│
├── 📖 README.md                         # Main documentation
├── 📖 QUICKSTART.md                     # Quick start guide
├── 📖 DEPLOYMENT.md                     # Deployment instructions
├── 📖 API.md                            # API reference
└── 📖 PROJECT_STRUCTURE.md              # This file
```

## 🎯 Key Files Explained

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies, scripts, metadata |
| `tsconfig.json` | TypeScript compiler options |
| `next.config.js` | Next.js configuration |
| `tailwind.config.ts` | TailwindCSS theme & utilities |
| `tailwind.config.ts` | PostCSS plugins |
| `middleware.ts` | Auth middleware before routes |
| `.eslintrc.json` | Code style rules |
| `.env.example` | Example environment variables |

### Main Application Files

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout with sidebar & player |
| `app/globals.css` | Global styles, animations, utilities |
| `app/page.tsx` | Home page (popular tracks) |
| `app/search/page.tsx` | Search page |
| `app/liked/page.tsx` | Liked songs page |
| `app/login/page.tsx` | Login page |
| `app/signup/page.tsx` | Signup page |

### Core Components

| Component | Purpose |
|-----------|---------|
| `AudioPlayer.tsx` | Bottom player bar with controls |
| `Sidebar.tsx` | Left navigation & playlists |
| `TrackCard.tsx` | Grid card for tracks |
| `PlaylistCard.tsx` | Grid card for playlists |
| `SearchBar.tsx` | Debounced search input |
| `TrackList.tsx` | List view for tracks |

### State Management

| Store | Purpose |
|-------|---------|
| `usePlayerStore` | Audio playback state |
| `useUIStore` | UI state (sidebar, search, etc) |

### API Routes

| Endpoint Group | Purpose |
|---|---|
| `/api/auth/` | User authentication |
| `/api/tracks/` | Track CRUD & search |
| `/api/playlists/` | Playlist management |
| `/api/users/` | User profiles & likes |
| `/api/sources/` | Music API integration |

### Database Models

| Model | Purpose |
|-------|---------|
| `User` | User accounts & profiles |
| `Track` | Music tracks metadata |
| `Playlist` | User playlists |
| `PlaylistTrack` | Tracks in playlists (many-to-many) |
| `RecentlyPlayed` | User play history |
| `Session` | Active user sessions |

## 🔄 Data Flow

### Authentication Flow
```
Signup/Login Form
    ↓
POST /api/auth/signup or /api/auth/login
    ↓
Server validates & hashes password
    ↓
Returns JWT token
    ↓
Client stores token in localStorage
    ↓
Token included in all API requests
    ↓
Server validates token with verifyToken()
```

### Music Playback Flow
```
User clicks play track
    ↓
Track stored in usePlayerStore
    ↓
useAudioPlayer hook creates Howl instance
    ↓
Howl.js loads audio URL
    ↓
User controls play/pause/seek
    ↓
Progress bar updates in real-time
    ↓
Track ends → moves to next in queue
    ↓
POST /api/tracks/:id to record play
```

### Search Flow
```
User types in SearchBar
    ↓
Debounced for 300ms (useUIStore)
    ↓
GET /api/tracks?q=query
    ↓
Backend searches Tracks table
    ↓
Results displayed in TrackCard grid
    ↓
User can play or like tracks
```

## 🎨 Styling System

### TailwindCSS Setup
- **Config**: `tailwind.config.ts`
- **Colors**: Cerulean blue theme (#007BA7 primary)
- **Utilities**: Custom glass effect, gradients
- **Responsive**: Mobile-first, sm/md/lg/xl breakpoints

### Custom Styles
- **Location**: `app/globals.css`
- **Includes**: Animations, scrollbar styles, input ranges
- **Theme**: Dark mode by default

## 🚀 Development Workflow

### Adding a New Feature

1. **Create API Route**
   ```typescript
   // app/api/feature/route.ts
   ```

2. **Create Components** (if needed)
   ```typescript
   // app/components/FeatureComponent.tsx
   ```

3. **Add Store State** (if needed)
   ```typescript
   // Extend usePlayerStore or useUIStore in app/store/index.ts
   ```

4. **Create Page** (if needed)
   ```typescript
   // app/feature/page.tsx
   ```

5. **Test Locally**
   ```bash
   npm run dev
   ```

### File Naming Conventions

- **Components**: PascalCase.tsx (e.g., `TrackCard.tsx`)
- **Pages**: lowercase/page.tsx (e.g., `app/search/page.tsx`)
- **API Routes**: `route.ts` in folder structure
- **Types**: index.ts in types folder
- **Styles**: globals.css + Tailwind classes

## 📊 Dependency Map

```
Next.js (framework)
├── React (UI)
├── TypeScript (types)
├── TailwindCSS (styling)
├── Howler.js (audio playback)
├── Zustand (state management)
├── Axios (HTTP client)
├── Prisma ORM
│   └── PostgreSQL
├── JWT (authentication)
├── bcryptjs (password hashing)
└── Lucide React (icons)
```

## 🔐 Protected vs Public Routes

### Protected Routes (require login)
- `/` (home)
- `/search`
- `/liked`
- All `/api/*` endpoints (except signup/login)

### Public Routes (no login needed)
- `/login`
- `/signup`

## 🧪 Testing Checklist

- [ ] Authentication (signup, login, logout)
- [ ] Track playback (play, pause, skip)
- [ ] Search functionality
- [ ] Playlist CRUD
- [ ] Like/unlike tracks
- [ ] Responsive design
- [ ] Mobile testing
- [ ] API error handling

## 📈 Performance Tips

1. **Use `useCallback`** for event handlers
2. **Lazy load images** with `next/image`
3. **Debounce search** input (already done)
4. **Pagination** for large result sets
5. **Code split** components with `dynamic()`

## 🔧 Debugging

### Check Database
```bash
npm run prisma:studio
```

### View API Logs
- Check browser DevTools Network tab
- Check terminal for server logs

### Enable Debug Logs
Edit `.env.local`:
```
DEBUG=true
```

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Howler.js Docs](https://howlerjs.com)

---

**This structure is scalable and follows modern React/Next.js best practices! 🚀**
