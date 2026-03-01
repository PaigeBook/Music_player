# Cerulean Player - Production-Ready Music Streaming Web App

A modern, fully-functional Spotify-style music streaming application built with Next.js 13+, React, TypeScript, TailwindCSS, and Prisma.

## 🎨 Features

### Audio Streaming
- **High-Quality Playback**: Stream MP3 audio with adaptive buffering
- **Playback Controls**: Play, pause, skip, previous, seek, volume control
- **Queue Management**: Queue system with shuffle and repeat modes (none, one, all)
- **Progress Tracking**: Real-time progress bar with seek support
- **Background Playback**: Continues playing in background

### Music Discovery
- **Track Search**: Search by title, artist, or album
- **Debounced Search**: Optimized search experience
- **Popular Tracks**: Curated and trending music
- **Categories**: Browse music by genre

### User Features
- **Authentication**: Secure email/password signup and login with JWT tokens
- **User Profiles**: Customize username, avatar, and bio
- **Playlists**: Create, edit, and delete custom playlists
- **Liked Songs**: Mark tracks as favorites for quick access
- **Recently Played**: Auto-track of recently played songs

### Music Sources
- **Internet Archive**: Access to millions of public domain recordings
- **Jamendo**: Creative Commons licensed music (with API key)
- **Local Storage**: Support for user uploads to S3-compatible storage

### UI/UX
- **Responsive Design**: Mobile-first, works on all devices
- **Dark Theme**: Beautiful dark mode with Cerulean blue color scheme
- **Glassmorphism**: Modern glass effect components
- **Smooth Animations**: Subtle transitions and hover effects
- **Sticky Player**: Always-visible music player at bottom

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- Next.js 14+ (App Router, SSR)
- React 18+ (with hooks)
- TypeScript 5+
- TailwindCSS 3.4
- Howler.js (audio playback)
- Zustand (state management)
- Axios (HTTP client)
- Lucide React (icons)

**Backend:**
- Next.js API Routes (Node.js runtime)
- Express-compatible middleware
- JWT Authentication
- bcryptjs (password hashing)

**Database:**
- PostgreSQL 14+
- Prisma ORM 5+
- Automatic migrations

**Deployment:**
- Vercel (frontend)
- Railway/Render (backend + db)
- AWS S3 (optional, for user uploads)

## 📁 Project Structure

```
cerulean-player/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── me/
│   │   ├── tracks/            # Tracks endpoints
│   │   ├── playlists/         # Playlist management
│   │   ├── users/             # User profiles & likes
│   │   └── sources/           # Music source integrations
│   ├── components/            # React components
│   │   ├── AudioPlayer.tsx
│   │   ├── Sidebar.tsx
│   │   ├── TrackCard.tsx
│   │   ├── PlaylistCard.tsx
│   │   ├── SearchBar.tsx
│   │   └── TrackList.tsx
│   ├── hooks/                 # Custom React hooks
│   │   ├── useAudioPlayer.ts
│   │   └── usePlaylistActions.ts
│   ├── lib/                   # Utilities
│   │   ├── prisma.ts          # Prisma client
│   │   ├── api-client.ts      # API client
│   │   ├── jwt.ts             # JWT utilities
│   │   ├── middleware.ts      # Auth middleware
│   │   └── api.ts             # Response helpers
│   ├── store/                 # Zustand stores
│   │   └── index.ts           # Player & UI state
│   ├── types/                 # TypeScript types
│   │   └── index.ts
│   ├── utils/                 # Utility functions
│   │   ├── jwt.ts
│   │   └── password.ts
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   ├── globals.css            # Global styles
│   ├── login/page.tsx         # Login page
│   ├── signup/page.tsx        # Signup page
│   ├── search/page.tsx        # Search page
│   └── liked/page.tsx         # Liked songs page
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
└── .env.example

```

## 🗄️ Database Schema

### Users
- id (Primary Key)
- email (Unique)
- passwordHash
- username
- avatar
- bio
- createdAt
- updatedAt

### Tracks
- id (Primary Key)
- title
- artist
- album
- coverImage
- audioUrl
- duration
- source (INTERNET_ARCHIVE, JAMENDO, LOCAL, UPLOAD)
- sourceId
- createdAt
- updatedAt

### Playlists
- id (Primary Key)
- name
- description
- coverImage
- userId (Foreign Key)
- createdAt
- updatedAt

### PlaylistTracks (Junction)
- id (Primary Key)
- playlistId (Foreign Key)
- trackId (Foreign Key)
- order
- addedAt

### RecentlyPlayed
- id (Primary Key)
- userId (Foreign Key)
- trackId (Foreign Key)
- playedAt

### Sessions
- id (Primary Key)
- sessionToken
- userId
- expires
- createdAt

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm
- PostgreSQL 14+ database
- (Optional) Jamendo API key
- (Optional) AWS S3 credentials

### Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd cerulean-player
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/cerulean_player"

# JWT
JWT_SECRET="your-super-secret-jwt-key-min-32-chars-long"
NEXT_PUBLIC_API_URL="http://localhost:3000"

# External APIs (optional)
JAMENDO_API_KEY="your-jamendo-api-key"
INTERNET_ARCHIVE_API="https://archive.org/advancedsearch.php"

# AWS S3 (optional)
AWS_ACCESS_KEY_ID="your-key"
AWS_SECRET_ACCESS_KEY="your-secret"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="cerulean-player-uploads"
```

4. **Set up the database:**
```bash
npm run prisma:migrate
```

This will run all migrations and set up your PostgreSQL database.

5. **Generate Prisma client:**
```bash
npm run prisma:generate
```

6. **Seed the database (optional):**
Create `prisma/seed.ts` with sample data, then:
```bash
npm run prisma:seed
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## 🔐 Authentication

The app uses JWT-based authentication:

1. **Signup**: User creates account with email and password
2. **Password Hashing**: Passwords are hashed with bcryptjs
3. **JWT Token**: On login, server generates JWT token with 7-day expiry
4. **Token Storage**: Token stored in localStorage
5. **Protected Routes**: Requests include `Authorization: Bearer <token>` header
6. **Token Validation**: Server validates token on protected endpoints

### Login Flow

```
User enters credentials
↓
POST /api/auth/login
↓
Server validates credentials
↓
Server generates JWT token
↓
Client stores token in localStorage
↓
Client adds token to all future API requests
↓
User redirected to home page
```

## 🎵 Music API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Tracks
- `GET /api/tracks` - Get tracks (supports search via `?q=query`)
- `GET /api/tracks/:id` - Get track details
- `POST /api/tracks/:id` - Record track play (for recently played)

### Playlists
- `GET /api/playlists` - Get user's playlists
- `POST /api/playlists` - Create new playlist
- `GET /api/playlists/:id` - Get playlist details
- `PUT /api/playlists/:id` - Update playlist
- `DELETE /api/playlists/:id` - Delete playlist
- `POST /api/playlists/:id/tracks` - Add track to playlist
- `DELETE /api/playlists/:id/tracks/:trackId` - Remove track

### User
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/likes` - Get liked tracks
- `POST /api/users/likes/:trackId` - Like track
- `DELETE /api/users/likes/:trackId` - Unlike track
- `GET /api/users/recently-played` - Get recently played

### Music Sources
- `GET /api/sources/archive?q=query` - Search Internet Archive
- `GET /api/sources/jamendo?q=query` - Search Jamendo

## 🎨 Design System

### Color Palette
- **Primary**: #007BA7 (Cerulean Blue)
- **Secondary**: #0096C7 (Bright Cerulean)
- **Accent**: #48CAE4 (Light Cyan)
- **Highlight**: #90E0EF (Very Light Cyan)
- **Dark BG**: #0B1E2D (Almost Black)

### Typography
- **Font**: Inter (system-ui fallback)
- **Weights**: 400, 500, 600, 700, 800, 900
- **Sizing**: Responsive

### Components

**AudioPlayer**
- Sticky bottom bar
- Playback controls
- Progress bar with seek
- Volume control
- Track info display

**Sidebar**
- Navigation menu
- Playlist list
- Collapsible on mobile
- User section

**TrackCard**
- Album art
- Play button on hover
- Like button
- Track with artist/album info

**SearchBar**
- Debounced input
- Clear button
- Result count

## 📱 Responsive Design

The app is fully responsive:

- **Mobile** (< 640px): Single column, collapsed sidebar, bottom nav
- **Tablet** (640px - 1024px): Two columns, sidebar visible
- **Desktop** (> 1024px): Three+ columns, full sidebar

## 🧪 Testing

### Manual Testing Checklist

```
Authentication
- [ ] Signup with new email
- [ ] Login with credentials
- [ ] Invalid login fails
- [ ] Token persists on refresh
- [ ] Logout clears token and redirects

Music Playback
- [ ] Play/pause toggle works
- [ ] Skip next/previous works
- [ ] Seek bar updates progress
- [ ] Volume slider works
- [ ] Shuffle mode toggles
- [ ] Repeat cycles through modes

Search
- [ ] Search returns results
- [ ] Debounce works (no lag)
- [ ] Clear button empties search

Playlists
- [ ] Create new playlist
- [ ] Add track to playlist
- [ ] Remove track from playlist
- [ ] Delete playlist
- [ ] Playlist tracks persist

User Features
- [ ] Like/unlike tracks
- [ ] Recently played updates
- [ ] User profile persists
```

## 🚀 Deployment

### Vercel (Frontend)

1. **Push code to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Vercel**
   - Go to vercel.com and import repository
   - Set environment variables
   - Deploy

3. **Environment Variables**
```
DATABASE_URL=<your-railway-postgres-url>
JWT_SECRET=<your-secret-key>
NEXT_PUBLIC_API_URL=https://your-domain.com
JAMENDO_API_KEY=<your-api-key>
AWS_ACCESS_KEY_ID=<your-key>
AWS_SECRET_ACCESS_KEY=<your-secret>
```

### Railway (PostgreSQL)

1. **Create new project** on railway.app
2. **Add PostgreSQL** database
3. **Copy connection string** to `DATABASE_URL`
4. **Run migrations**:
   ```bash
   DATABASE_URL=<connection-string> npx prisma migrate deploy
   ```

### Alternative: Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Deploy to Docker hub, AWS ECS, or GCP Cloud Run.

## 📊 Performance Optimization

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based splitting
- **Minification**: Built-in CSS/JS minification
- **Caching**: Browser and server-side caching
- **Debouncing**: Search input debounced
- **Pagination**: Tracks paginated for efficiency
- **Skeleton Loading**: Placeholder states

## 🔄 State Management

Uses **Zustand** for lightweight state management:

```typescript
// Player state
usePlayerStore: {
  currentTrack
  isPlaying
  queue
  volume
  shuffle
  repeat
}

// UI state  
useUIStore: {
  sidebarOpen
  currentView
  searchQuery
}
```

## 🎵 Music Source Integration

### Internet Archive
- Public domain recordings
- No API key required
- Millions of tracks available

### Jamendo
- Creative Commons music
- Requires free API key
- Higher quality audio

### Local/S3 Upload
- User-uploaded tracks
- Stored in S3 bucket
- Private to user

## 🛡️ Security

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: 7-day expiration
- **HTTPS**: Required in production
- **CORS**: Configured for frontend domain
- **SQL Injection Prevention**: Prisma parameterized queries
- **XSS Protection**: React's built-in escaping
- **Environment Variables**: Secrets in env files

## 📝 License

MIT License - feel free to use for commercial projects

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📧 Support

For issues and questions, please open a GitHub issue or contact support.

## 🚦 Future Enhancements

- [ ] Podcast support
- [ ] Social features (follow, share)
- [ ] Collaborative playlists
- [ ] Lyrics display
- [ ] Spotify/Apple Music sync
- [ ] Offline mode (PWA)
- [ ] Mobile app (React Native)
- [ ] AI-powered recommendations
- [ ] Live DJ streaming
- [ ] Podcast integration

---

**Cerulean Player** - Stream your music, your way. 🎵
