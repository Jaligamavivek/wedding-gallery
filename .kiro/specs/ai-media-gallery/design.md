# Design Document — AI Media Gallery

## Overview

AI Media Gallery is a full-stack web application with a React frontend and a Node.js/Express backend. Users upload media files (images, videos, documents) through a drag-and-drop interface. Files are stored on Google Drive via a service account, and metadata is persisted in MongoDB. The frontend prioritizes visual excellence: masonry grid, glassmorphism cards, Framer Motion animations, dark/light mode, fullscreen modal previews, and real-time search/filter.

---

## Architecture

```mermaid
graph TD
  Browser["React Frontend (Vite + Tailwind + Framer Motion)"]
  API["Express Backend (Node.js)"]
  Drive["Google Drive API"]
  DB["MongoDB (Atlas or local)"]

  Browser -- "POST /api/upload (multipart)" --> API
  Browser -- "GET /api/media" --> API
  Browser -- "DELETE /api/media/:id" --> API
  API -- "Upload file + set permissions" --> Drive
  API -- "Store/retrieve metadata" --> DB
  Drive -- "Public file URL" --> Browser
```

The frontend is a single-page application (SPA) served separately (Vite dev server or static build). The backend is a REST API. In production both can be served from the same Express server (static build served from `/`).

---

## Components and Interfaces

### Frontend Components

```
src/
├── main.tsx                  # App entry point
├── App.tsx                   # Router + theme provider + page transitions
├── components/
│   ├── Navbar.tsx            # Top nav: logo, links, search, theme toggle
│   ├── HeroSection.tsx       # Homepage hero with gradient + CTA
│   ├── UploadZone.tsx        # Drag-and-drop upload area
│   ├── Gallery.tsx           # Masonry grid container
│   ├── MediaCard.tsx         # Individual media card with hover overlay
│   ├── FullscreenModal.tsx   # Fullscreen preview modal
│   ├── CategoryFilter.tsx    # Filter tabs: All / Photos / Videos / Documents
│   ├── SearchBar.tsx         # Live search input
│   ├── SkeletonCard.tsx      # Loading placeholder card
│   └── ThemeToggle.tsx       # Dark/light mode button
├── hooks/
│   ├── useMedia.ts           # Fetch + filter media items
│   └── useTheme.ts           # Theme state + localStorage persistence
├── context/
│   └── ThemeContext.tsx      # React context for theme
├── pages/
│   ├── HomePage.tsx          # Hero + upload zone
│   └── GalleryPage.tsx       # Gallery + search + filter
├── api/
│   └── mediaApi.ts           # Axios calls to backend REST API
└── types/
    └── media.ts              # TypeScript interfaces
```

### Backend Structure

```
server/
├── index.ts                  # Express app entry
├── routes/
│   └── media.ts              # /api/upload, /api/media, /api/media/:id
├── controllers/
│   └── mediaController.ts    # Business logic
├── services/
│   └── driveService.ts       # Google Drive API wrapper
├── models/
│   └── MediaItem.ts          # Mongoose schema
└── middleware/
    └── upload.ts             # Multer config (memory storage)
```

### REST API Interface

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload file to Drive, save metadata to MongoDB |
| GET | `/api/media` | Return all media items from MongoDB |
| DELETE | `/api/media/:id` | Delete from MongoDB (and optionally Drive) |

---

## Data Models

### MongoDB — MediaItem Schema

```typescript
interface MediaItem {
  _id: ObjectId;           // MongoDB auto-generated ID
  name: string;            // Original file name
  mimeType: string;        // e.g. "image/jpeg", "video/mp4"
  fileId: string;          // Google Drive file ID
  category: "photo" | "video" | "document";
  uploadedAt: Date;        // Upload timestamp
  thumbnailUrl: string;    // https://drive.google.com/uc?id=FILE_ID (images)
  previewUrl: string;      // Full Drive URL or iframe embed URL
}
```

### Frontend TypeScript Interface

```typescript
// src/types/media.ts
export interface MediaItem {
  _id: string;
  name: string;
  mimeType: string;
  fileId: string;
  category: "photo" | "video" | "document";
  uploadedAt: string;
  thumbnailUrl: string;
  previewUrl: string;
}
```

### Theme State

```typescript
type Theme = "dark" | "light";
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Upload produces a retrievable media item

*For any* valid file upload (image, video, or document), after the upload completes, a subsequent GET /api/media request SHALL return a media item whose `fileId` matches the one returned by the upload response.

**Validates: Requirements 1.3, 7.2, 7.3**

---

### Property 2: Category derivation is consistent

*For any* media item stored in MongoDB, the `category` field SHALL be deterministically derived from the `mimeType` — specifically: `image/*` → `"photo"`, `video/*` → `"video"`, all others → `"document"`. No media item SHALL have a category that contradicts its MIME type.

**Validates: Requirements 4.2, 7.3**

---

### Property 3: Search filter is a subset

*For any* search query string and any full list of media items, the filtered result set SHALL be a subset of the full list — every item in the filtered result SHALL have a `name` that contains the query string (case-insensitive), and no item outside the result set SHALL satisfy that condition.

**Validates: Requirements 4.1, 4.3, 4.4**

---

### Property 4: Category filter is a subset

*For any* selected category and any full list of media items, the filtered result set SHALL contain only items whose `category` matches the selected category, and SHALL contain all such items from the full list.

**Validates: Requirements 4.2, 4.3**

---

### Property 5: Combined filter intersection

*For any* search query and category filter applied simultaneously, the result set SHALL equal the intersection of the search-filtered set and the category-filtered set — no item SHALL appear in the combined result unless it satisfies both conditions independently.

**Validates: Requirements 4.3**

---

### Property 6: Theme persistence round-trip

*For any* theme value ("dark" or "light"), after the user sets the theme and the page is reloaded, the theme read from localStorage SHALL equal the theme that was set.

**Validates: Requirements 5.3**

---

### Property 7: Invalid file type rejection

*For any* file whose MIME type is not `image/*`, `video/*`, or `application/*` (document), THE System SHALL reject the upload and the media item count in MongoDB SHALL remain unchanged.

**Validates: Requirements 1.4**

---

### Property 8: Metadata serialization round-trip

*For any* valid MediaItem object, serializing it to JSON and deserializing it back SHALL produce an object that is deeply equal to the original (all fields preserved with correct types).

**Validates: Requirements 7.3**

---

## Error Handling

| Scenario | Frontend Behavior | Backend Behavior |
|----------|-------------------|------------------|
| Invalid file type | Inline error message, file rejected | 400 Bad Request |
| Google Drive API failure | Toast error notification | 502 Bad Gateway with message |
| MongoDB write failure | Toast error notification | 500 Internal Server Error |
| Network timeout | Retry prompt shown | — |
| Empty gallery | Friendly empty-state illustration | — |
| No search results | Empty-state message with suggestion | — |
| Modal close (Escape / outside click) | Smooth fade-out, modal unmounts | — |

---

## Testing Strategy

### Unit Testing

Framework: **Vitest** (frontend) + **Jest** (backend)

Unit tests cover:
- `deriveCategory(mimeType)` — correct mapping for all MIME type families
- `filterBySearch(items, query)` — correct subset behavior, case-insensitivity
- `filterByCategory(items, category)` — correct subset behavior
- `combineFilters(items, query, category)` — intersection correctness
- `MediaItem` Mongoose model validation — required fields, enum constraints
- Drive service error handling — mocked Drive API returning errors

### Property-Based Testing

Framework: **fast-check** (both frontend logic and backend logic)

Each property-based test runs a minimum of **100 iterations**.

Every property-based test MUST be tagged with the following comment format:
`// Feature: ai-media-gallery, Property {N}: {property_text}`

Properties to implement as PBTs:

| Property | Test Description |
|----------|-----------------|
| Property 3 | Generate random item lists + query strings; assert filtered result is correct subset |
| Property 4 | Generate random item lists + category; assert filtered result is correct subset |
| Property 5 | Generate random item lists + query + category; assert result equals intersection |
| Property 6 | Generate random theme values; assert localStorage round-trip preserves value |
| Property 8 | Generate random MediaItem objects; assert JSON round-trip preserves all fields |

Properties 1, 2, and 7 are validated through integration tests (upload flow) rather than pure PBTs, since they require live API/DB interaction.

### Integration Testing

- Upload flow: POST /api/upload → verify Drive mock called → verify MongoDB document created → verify GET /api/media returns item
- Delete flow: DELETE /api/media/:id → verify item removed from MongoDB

### Dual Testing Approach

Unit tests and property tests are complementary:
- Unit tests catch specific bugs in known edge cases (empty string search, unknown MIME type, etc.)
- Property tests verify universal correctness across the entire input space
