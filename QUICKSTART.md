# Cerulean Player - Quick Start Guide

Get Cerulean Player running in 5 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create `.env.local`:

```env
# Database - use PostgreSQL or PostgreSQL-compatible service
DATABASE_URL="postgresql://postgres:password@localhost:5432/cerulean_player"

# JWT Secret - generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET="your-random-secret-here-min-32-chars"

# API URL
NEXT_PUBLIC_API_URL="http://localhost:3000"

# Optional: Music APIs
JAMENDO_API_KEY="your-jamendo-key-here"

# Optional: AWS S3 for uploads
AWS_ACCESS_KEY_ID="your-key"
AWS_SECRET_ACCESS_KEY="your-secret"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="your-bucket-name"
```

### 3. Set Up Database

```bash
# Run migrations
npm run prisma:migrate

# View database
npm run prisma:studio
```

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## 🔐 First Time Users

### Create an Account

1. Click "Sign Up" on the login page
2. Enter email and password
3. Choose a username
4. Submit

### Login

1. Enter your email
2. Enter your password
3. Click "Sign In"

### Or Try Demo

Click "Try Demo" button (if demo account exists)

## 🎵 Add Music

### From Internet Archive

1. Go to Search
2. Search for any artist/song
3. Results from Internet Archive appear automatically
4. Click play to stream

### From Jamendo (With API Key)

1. Set `JAMENDO_API_KEY` in `.env.local`
2. Restart dev server
3. Jamendo results appear in search

### Upload Your Own

Create a feature to upload to S3:
1. Get AWS credentials
2. Configure AWS variables in .env
3. Build upload UI (future feature)

## 🎨 Customize Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  cerulean: {
    primary: '#007BA7',     // Change primary color
    accent: '#48CAE4',      // Change accent
    dark: '#0B1E2D',        // Change background
    // ... other colors
  }
}
```

## 📱 Test on Mobile

```bash
# Find your local IP
ipconfig getifaddr en0  # macOS
hostname -I            # Linux
ipconfig               # Windows

# Visit http://YOUR_IP:3000 on phone
```

## 🐛 Troubleshooting

### Database Connection Error

**Error**: `Can't reach database server`

**Solution**:
```bash
# Check PostgreSQL is running
psql postgres -c "SELECT 1"

# Update DATABASE_URL in .env
# Format: postgresql://user:password@host:port/database
```

### Port Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Use different port
PORT=3001 npm run dev

# Or kill process on 3000
lsof -i :3000 | grep LISTEN
kill -9 <PID>
```

### Module Not Found

**Error**: `Module not found: can't resolve '@/app/...'`

**Solution**:
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
npm run prisma:generate
```

### Styles Not Loading

**Error**: Tailwind classes not appearing

**Solution**:
1. Ensure TailwindCSS is installed: `npm install tailwindcss`
2. Restart dev server: `Ctrl+C` then `npm run dev`
3. Clear Next.js cache: `rm -rf .next`

## 📚 Next Steps

1. **Customize**: Edit colors in `tailwind.config.ts`
2. **Add Pages**: Create new routes in `app/`
3. **Add Features**: Create API routes in `app/api/`
4. **Deploy**: Follow [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🚀 Deployment Checklist

Before deploying:

- [ ] Set up PostgreSQL database
- [ ] Generate and save JWT_SECRET
- [ ] Configure NEXT_PUBLIC_API_URL
- [ ] Test all features locally
- [ ] Run `npm run build` successfully
- [ ] Check `.env.example` matches production needs

## 📖 Documentation

- [README.md](./README.md) - Full documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
- [API.md](./API.md) - API reference

## ✨ Features to Try

1. **Search** - Find music from Internet Archive
2. **Create Playlist** - Organize your music
3. **Like Songs** - Mark favorites
4. **Share Music** - (Future feature)
5. **Follow Artists** - (Future feature)

## 🆘 Getting Help

- GitHub Issues: Report bugs
- Discussions: Ask questions
- Email: Support contact
- Docs: Check README and API reference

---

**Happy streaming! 🎵**
