# Implementation Plan — AI Media Gallery

- [x] 1. Set up project structure and tooling


  - Initialize frontend with Vite + React + TypeScript + Tailwind CSS
  - Initialize backend with Node.js + Express + TypeScript
  - Install core dependencies: framer-motion, axios, react-router-dom, multer, mongoose, googleapis, fast-check, vitest, jest
  - Create `src/types/media.ts` with the `MediaItem` TypeScript interface
  - _Requirements: 7.4_

- [ ] 2. Implement backend data model and database connection
  - [x] 2.1 Create Mongoose `MediaItem` schema and model in `server/models/MediaItem.ts`

    - Fields: name, mimeType, fileId, category, uploadedAt, thumbnailUrl, previewUrl
    - Add enum validation for category field
    - _Requirements: 7.3_
  - [x] 2.2 Write property test for metadata serialization round-trip

    - **Property 8: Metadata serialization round-trip**
    - **Validates: Requirements 7.3**
    - Use fast-check to generate random MediaItem objects and assert JSON.parse(JSON.stringify(item)) deep-equals original
    - `// Feature: ai-media-gallery, Property 8: Metadata serialization round-trip`

- [ ] 3. Implement category derivation utility
  - [x] 3.1 Create `server/utils/deriveCategory.ts` with `deriveCategory(mimeType: string)` function

    - Map `image/*` → `"photo"`, `video/*` → `"video"`, all others → `"document"`
    - _Requirements: 4.2, 7.3_
  - [x] 3.2 Write property test for category derivation consistency

    - **Property 2: Category derivation is consistent**
    - **Validates: Requirements 4.2, 7.3**
    - Use fast-check to generate MIME type strings and assert category never contradicts MIME family
    - `// Feature: ai-media-gallery, Property 2: Category derivation is consistent`

- [ ] 4. Implement Google Drive service
  - [x] 4.1 Create `server/services/driveService.ts` with `uploadFile` and `setPublicPermission` functions

    - Authenticate using service account credentials from environment variables
    - Upload file to designated Drive folder, set sharing to public, return fileId
    - _Requirements: 7.1, 7.2_
  - [x] 4.2 Write unit test for Drive service error handling

    - Mock Drive API to return errors and assert the service throws with a descriptive message
    - _Requirements: 7.5_

- [ ] 5. Implement backend REST API routes
  - [x] 5.1 Create `server/controllers/mediaController.ts` with upload, getAll, and delete handlers

    - POST /api/upload: validate MIME type, call driveService, save to MongoDB, return item
    - GET /api/media: return all items from MongoDB sorted by uploadedAt desc
    - DELETE /api/media/:id: remove item from MongoDB
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_
  - [x] 5.2 Wire routes in `server/routes/media.ts` and register in `server/index.ts`

    - Add multer middleware for file upload parsing
    - Add CORS headers for frontend origin
    - _Requirements: 7.4_
  - [x] 5.3 Write property test for invalid file type rejection

    - **Property 7: Invalid file type rejection**
    - **Validates: Requirements 1.4**
    - Use fast-check to generate MIME types outside image/*, video/*, application/* and assert 400 response
    - `// Feature: ai-media-gallery, Property 7: Invalid file type rejection`

- [x] 6. Checkpoint — Ensure all tests pass, ask the user if questions arise.



- [ ] 7. Implement frontend API client and theme context
  - [x] 7.1 Create `src/api/mediaApi.ts` with `uploadMedia`, `fetchMedia`, and `deleteMedia` functions using axios

    - _Requirements: 1.2, 1.3, 7.4_
  - [x] 7.2 Create `src/context/ThemeContext.tsx` and `src/hooks/useTheme.ts`

    - Default to dark mode; persist to localStorage; expose toggle function
    - _Requirements: 5.1, 5.2, 5.3_
  - [x] 7.3 Write property test for theme persistence round-trip

    - **Property 6: Theme persistence round-trip**
    - **Validates: Requirements 5.3**
    - Use fast-check to generate theme values ("dark" | "light"), set in localStorage, read back, assert equality
    - `// Feature: ai-media-gallery, Property 6: Theme persistence round-trip`

- [ ] 8. Implement filter and search utility functions
  - [x] 8.1 Create `src/utils/filterMedia.ts` with `filterBySearch`, `filterByCategory`, and `combineFilters` functions

    - _Requirements: 4.1, 4.2, 4.3, 4.4_
  - [x] 8.2 Write property test for search filter subset correctness

    - **Property 3: Search filter is a subset**
    - **Validates: Requirements 4.1, 4.3, 4.4**
    - Use fast-check to generate item lists and query strings; assert result is correct subset
    - `// Feature: ai-media-gallery, Property 3: Search filter is a subset`
  - [x] 8.3 Write property test for category filter subset correctness

    - **Property 4: Category filter is a subset**
    - **Validates: Requirements 4.2, 4.3**
    - Use fast-check to generate item lists and categories; assert result is correct subset
    - `// Feature: ai-media-gallery, Property 4: Category filter is a subset`
  - [x] 8.4 Write property test for combined filter intersection

    - **Property 5: Combined filter intersection**
    - **Validates: Requirements 4.3**
    - Use fast-check to generate item lists, queries, and categories; assert result equals intersection
    - `// Feature: ai-media-gallery, Property 5: Combined filter intersection`

- [ ] 9. Build core UI components
  - [x] 9.1 Create `src/components/Navbar.tsx`

    - Logo, navigation links, SearchBar, ThemeToggle
    - Glassmorphism style, responsive hamburger menu on mobile
    - _Requirements: 6.2_
  - [x] 9.2 Create `src/components/ThemeToggle.tsx`

    - Sun/moon icon button that calls theme context toggle
    - _Requirements: 5.2_
  - [x] 9.3 Create `src/components/SearchBar.tsx`

    - Controlled input that calls onSearch callback on change
    - _Requirements: 4.1_
  - [x] 9.4 Create `src/components/CategoryFilter.tsx`

    - Tabs: All, Photos, Videos, Documents with animated active indicator using Framer Motion
    - _Requirements: 4.2, 6.5_
  - [x] 9.5 Create `src/components/SkeletonCard.tsx`

    - Animated pulse placeholder matching MediaCard dimensions
    - _Requirements: 2.2, 8.3_

- [ ] 10. Build UploadZone component
  - [x] 10.1 Create `src/components/UploadZone.tsx`

    - Drag-and-drop handlers (onDragOver, onDrop), file input fallback
    - Animated highlight on drag-over using Framer Motion
    - Per-file progress indicators, loading state on button
    - Validate MIME type client-side before sending; show inline error for invalid types
    - _Requirements: 1.1, 1.2, 1.4, 1.5_

- [ ] 11. Build MediaCard and Gallery components
  - [x] 11.1 Create `src/components/MediaCard.tsx`

    - Render thumbnail image with `loading="lazy"` attribute and thumbnailUrl
    - Hover overlay with title and view icon using Framer Motion
    - Rounded corners, soft shadow, consistent spacing
    - _Requirements: 2.4, 2.5, 8.1, 8.2_
  - [x] 11.2 Create `src/components/Gallery.tsx`

    - Masonry CSS grid layout using CSS columns or a masonry library
    - Render SkeletonCard array while loading, MediaCard array when loaded
    - Empty-state message when filtered results are empty
    - _Requirements: 2.1, 2.2, 4.5_
  - [ ] 11.3 Write property test for lazy loading and thumbnail URL usage
    - **Property 1 (partial — rendering): Upload produces retrievable media item / lazy loading**
    - **Validates: Requirements 8.1, 8.2**
    - Use fast-check to generate MediaItem arrays; render Gallery; assert all img elements have loading="lazy" and src=thumbnailUrl
    - `// Feature: ai-media-gallery, Property 1: Upload produces a retrievable media item`

- [ ] 12. Build FullscreenModal component
  - [x] 12.1 Create `src/components/FullscreenModal.tsx`

    - Blurred backdrop overlay, smooth zoom-in open animation via Framer Motion
    - Render img (using previewUrl) for photos, iframe for videos, download link for documents
    - Display name, uploadedAt, mimeType metadata below media
    - Close on Escape key press and outside click; fade-out animation on close
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  - [ ] 12.2 Write property test for modal rendering correct element per media type
    - **Property 3 (modal): For any media item, modal renders correct element type**
    - **Validates: Requirements 3.2, 3.3, 3.5**
    - Use fast-check to generate MediaItem objects; render FullscreenModal; assert img for photo, iframe for video, correct metadata displayed
    - `// Feature: ai-media-gallery, Property 3: Search filter is a subset` *(note: tag with modal rendering property)*

- [x] 13. Build pages and wire routing

  - [ ] 13.1 Create `src/pages/HeroSection.tsx` and `src/pages/HomePage.tsx`
    - Hero: gradient background, headline, subtitle, CTA button linking to /gallery

    - _Requirements: 6.1_
  - [ ] 13.2 Create `src/pages/GalleryPage.tsx`
    - Fetch media on mount using `useMedia` hook

    - Wire SearchBar, CategoryFilter, Gallery, UploadZone together
    - _Requirements: 2.3, 4.1, 4.2, 4.3_
  - [x] 13.3 Create `src/hooks/useMedia.ts`

    - Fetch all media from GET /api/media on mount
    - Expose items, isLoading, error, refetch, uploadFile, deleteItem


    - _Requirements: 1.3, 2.2_
  - [ ] 13.4 Wire `src/App.tsx` with React Router, ThemeContext provider, and Framer Motion `AnimatePresence` for page transitions
    - _Requirements: 6.3_

- [ ] 14. Apply global styles and dark/light theme
  - Apply Tailwind dark mode class strategy (`class` mode)
  - Define CSS variables for gradient backgrounds, glassmorphism blur, shadow tokens
  - Apply smooth CSS transitions to all theme-sensitive elements
  - Ensure full responsiveness across mobile, tablet, desktop breakpoints
  - _Requirements: 5.4, 5.5, 6.4_

- [ ] 15. Final Checkpoint — Ensure all tests pass, ask the user if questions arise.
