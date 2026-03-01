# API Documentation

Complete API reference for Cerulean Player.

Base URL: `https://your-domain.com/api`

## Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

Tokens expire after 7 days.

## Endpoints

### Authentication

#### POST /auth/signup

Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "username": "john_doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "cuid123",
      "email": "user@example.com",
      "username": "john_doe"
    },
    "token": "eyJhbGc..."
  },
  "message": "User registered successfully"
}
```

**Errors:**
- 400: Email already registered
- 422: Validation error

---

#### POST /auth/login

Authenticate user and get JWT token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "cuid123",
      "email": "user@example.com",
      "username": "john_doe",
      "avatar": null
    },
    "token": "eyJhbGc..."
  },
  "message": "Logged in successfully"
}
```

**Errors:**
- 401: Invalid email or password

---

#### GET /auth/me

Get current authenticated user.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "cuid123",
    "email": "user@example.com",
    "username": "john_doe",
    "avatar": "https://...",
    "bio": "Music lover",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

**Errors:**
- 401: Unauthorized, no token

---

### Tracks

#### GET /tracks

Get all tracks with optional search.

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| q | string | - | Search query |
| limit | number | 20 | Items per page |
| offset | number | 0 | Pagination offset |

**Example:**
```
GET /tracks?q=jazz&limit=10&offset=0
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "tracks": [
      {
        "id": "track123",
        "title": "My Song",
        "artist": "Artist Name",
        "album": "Album Name",
        "coverImage": "https://...",
        "audioUrl": "https://...",
        "duration": 180,
        "source": "JAMENDO",
        "sourceId": "jamendo123",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "total": 150,
    "limit": 10,
    "offset": 0,
    "hasMore": true
  }
}
```

---

#### GET /tracks/:id

Get track details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "track123",
    "title": "My Song",
    "artist": "Artist Name",
    "album": "Album Name",
    "duration": 180
  }
}
```

**Errors:**
- 404: Track not found

---

#### POST /tracks/:id

Record track play (updates recently played).

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN (optional)
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "success": true
  }
}
```

---

### Playlists

#### GET /playlists

Get all user playlists.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "playlist123",
      "name": "My Favorites",
      "description": "Songs I love",
      "coverImage": null,
      "userId": "user123",
      "createdAt": "2024-01-01T00:00:00Z",
      "tracks": [
        {
          "id": "pt123",
          "playlistId": "playlist123",
          "trackId": "track123",
          "order": 1,
          "track": { /* track data */ }
        }
      ]
    }
  ]
}
```

**Errors:**
- 401: Unauthorized

---

#### POST /playlists

Create new playlist.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Request:**
```json
{
  "name": "My New Playlist",
  "description": "Description here",
  "coverImage": null
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "playlist456",
    "name": "My New Playlist",
    "userId": "user123",
    "createdAt": "2024-01-01T00:00:00Z"
  },
  "message": "Playlist created successfully"
}
```

---

#### GET /playlists/:id

Get playlist details with tracks.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "playlist123",
    "name": "My Favorites",
    "tracks": [
      {
        "id": "pt123",
        "order": 1,
        "track": { /* track data */ }
      }
    ]
  }
}
```

---

#### PUT /playlists/:id

Update playlist.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Request:**
```json
{
  "name": "Updated Name",
  "description": "Updated description"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "playlist123",
    "name": "Updated Name"
  }
}
```

**Errors:**
- 403: Not authorized (not owner)

---

#### DELETE /playlists/:id

Delete playlist.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "success": true
  },
  "message": "Playlist deleted successfully"
}
```

---

#### POST /playlists/:id/tracks

Add track to playlist.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Request:**
```json
{
  "trackId": "track123"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "pt123",
    "playlistId": "playlist123",
    "trackId": "track123",
    "order": 5,
    "track": { /* track data */ }
  },
  "message": "Track added to playlist"
}
```

---

#### DELETE /playlists/:id/tracks/:trackId

Remove track from playlist.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "success": true
  },
  "message": "Track removed from playlist"
}
```

---

### User

#### GET /users/profile

Get user profile.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user123",
    "email": "user@example.com",
    "username": "john_doe",
    "avatar": "https://...",
    "bio": "Music enthusiast"
  }
}
```

---

#### PUT /users/profile

Update user profile.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Request:**
```json
{
  "username": "new_username",
  "avatar": "https://example.com/avatar.jpg",
  "bio": "Updated bio"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user123",
    "username": "new_username",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "Updated bio"
  },
  "message": "Profile updated successfully"
}
```

---

#### GET /users/likes

Get all liked tracks.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "track123",
      "title": "My Song",
      "artist": "Artist Name",
      "duration": 180
    }
  ]
}
```

---

#### POST /users/likes/:trackId

Like a track.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "success": true
  },
  "message": "Track liked"
}
```

---

#### DELETE /users/likes/:trackId

Unlike a track.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "success": true
  },
  "message": "Track unliked"
}
```

---

#### GET /users/recently-played

Get recently played tracks.

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| limit | number | 20 | Number of tracks |

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "track123",
      "title": "My Song",
      "artist": "Artist Name",
      "duration": 180
    }
  ]
}
```

---

### Music Sources

#### GET /sources/archive

Search Internet Archive.

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| q | string | required | Search query |
| limit | number | 20 | Results per page |

**Example:**
```
GET /sources/archive?q=jazz&limit=10
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "archive123",
      "title": "Song Title",
      "artist": "Artist Name",
      "album": "Internet Archive",
      "coverImage": "https://archive.org/.../cover.jpg",
      "audioUrl": "https://archive.org/.../audio.m3u",
      "duration": 0,
      "source": "INTERNET_ARCHIVE",
      "sourceId": "archive123"
    }
  ]
}
```

---

#### GET /sources/jamendo

Search Jamendo (requires API key).

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| q | string | required | Search query |
| limit | number | 20 | Results per page |

**Example:**
```
GET /sources/jamendo?q=electronic&limit=10
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "jamendo-12345",
      "title": "Song Title",
      "artist": "Artist Name",
      "album": "Album Name",
      "coverImage": "https://jamendo.com/.../cover.jpg",
      "audioUrl": "https://jamendo.com/.../download.mp3",
      "duration": 240,
      "source": "JAMENDO",
      "sourceId": 12345
    }
  ]
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Additional error details"
}
```

### Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - No permission |
| 404 | Not Found - Resource doesn't exist |
| 422 | Validation Error - Invalid data |
| 500 | Server Error - Internal error |

---

## Rate Limiting

API routes have basic rate limiting:
- 100 requests per minute per IP

Exceeding limits returns `429 Too Many Requests`.

---

## Webhooks (Future)

Future versions may support webhooks for:
- New track uploads
- Playlist changes
- User activity
- Playback events

---

## SDK

JavaScript SDK (coming soon):

```javascript
import { CeruleanClient } from '@cerulean/sdk';

const client = new CeruleanClient({
  apiUrl: 'https://your-domain.com/api',
  token: 'your-jwt-token'
});

// Get tracks
const tracks = await client.tracks.search('jazz', { limit: 20 });

// Create playlist
const playlist = await client.playlists.create('My Playlist');

// Add track
await client.playlists.addTrack(playlist.id, track.id);
```

---

## Changelog

### v1.0.0 (2024-01-01)
- Initial API release
- Basic CRUD for tracks, playlists, users
- JWT authentication
- Internet Archive + Jamendo integration

---

Need help? Open an issue or check the [README](./README.md).
