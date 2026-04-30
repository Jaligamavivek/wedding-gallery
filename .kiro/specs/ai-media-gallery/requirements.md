# Requirements Document

## Introduction

AI Media Gallery is a full-stack web application that provides a visually stunning, modern interface for uploading, organizing, and viewing media files (images, videos, documents). Files are stored on Google Drive via API integration, with metadata persisted in MongoDB. The application prioritizes beautiful UI/UX with dark/light mode, smooth animations, masonry grid layout, and responsive design across all devices.

## Glossary

- **Media Item**: A file (image, video, or document) uploaded by the user and stored on Google Drive
- **File ID**: The unique identifier assigned by Google Drive to each uploaded file
- **Masonry Layout**: A grid layout where items have varying heights, filling vertical space efficiently
- **Glassmorphism**: A UI style using frosted-glass effect via backdrop blur and semi-transparent backgrounds
- **Skeleton Loading**: Placeholder UI shown while content is loading, mimicking the shape of the final content
- **Fullscreen Modal**: An overlay that displays a media item at maximum size with a blurred background
- **Gallery**: The main view displaying all uploaded media items in a masonry grid
- **Category**: A classification of media items — Photos, Videos, or Documents
- **Thumbnail**: A reduced-size preview of a media item used in the gallery grid
- **Drive Public URL**: A Google Drive URL of the form `https://drive.google.com/uc?id=FILE_ID` that allows public access to a file
- **Backend**: The Node.js/Express server handling uploads and Google Drive API communication
- **Frontend**: The React application providing the user interface
- **MongoDB**: The database used to store media item metadata

---

## Requirements

### Requirement 1

**User Story:** As a user, I want to upload media files through a drag-and-drop interface, so that I can add photos, videos, and documents to my gallery easily.

#### Acceptance Criteria

1. WHEN a user drags a file over the upload area, THE System SHALL display a visual highlight animation indicating the drop zone is active.
2. WHEN a user drops one or more files onto the upload area, THE System SHALL begin uploading each file to Google Drive and display an animated progress indicator per file.
3. WHEN a file upload completes successfully, THE System SHALL store the file metadata (name, type, fileId, date) in MongoDB and add the item to the gallery without a full page reload.
4. IF a user attempts to upload a file type that is not an image, video, or document, THEN THE System SHALL display an inline error message and reject the file.
5. WHEN an upload is in progress, THE System SHALL disable re-submission of the same file and show a loading state on the upload button.

---

### Requirement 2

**User Story:** As a user, I want to browse my media in a masonry grid layout, so that I can visually scan all my files in an aesthetically pleasing and space-efficient view.

#### Acceptance Criteria

1. THE System SHALL render all media items in a responsive masonry grid layout with varying item heights.
2. WHEN the gallery is loading media items, THE System SHALL display skeleton loading placeholders that match the shape of media cards.
3. WHEN a user scrolls near the bottom of the gallery, THE System SHALL lazy-load additional media items without a full page reload.
4. WHEN a user hovers over a media item, THE System SHALL display an animated overlay showing the file title and a view icon with a smooth zoom-in transition.
5. THE System SHALL apply rounded corners (border-radius between 12px and 20px), soft drop shadows, and consistent spacing to all media cards.

---

### Requirement 3

**User Story:** As a user, I want to open a fullscreen preview of any media item, so that I can view images and videos in detail without leaving the gallery.

#### Acceptance Criteria

1. WHEN a user clicks a media item in the gallery, THE System SHALL open a fullscreen modal with a blurred background overlay.
2. WHEN the fullscreen modal opens for an image, THE System SHALL display the image using the Drive Public URL with a smooth zoom-in animation.
3. WHEN the fullscreen modal opens for a video, THE System SHALL embed an iframe player with modern playback controls.
4. WHEN a user clicks outside the modal or presses the Escape key, THE System SHALL close the modal with a smooth fade-out animation.
5. WHEN the fullscreen modal is open, THE System SHALL display the file name, upload date, and file type as metadata below the media.

---

### Requirement 4

**User Story:** As a user, I want to search and filter my media, so that I can quickly find specific files by name or category.

#### Acceptance Criteria

1. WHEN a user types in the search bar, THE System SHALL filter the displayed gallery items in real time to show only items whose names match the input string.
2. WHEN a user selects a category filter (Photos, Videos, or Documents), THE System SHALL display only media items belonging to that category.
3. WHEN both a search query and a category filter are active, THE System SHALL apply both filters simultaneously and display only items matching both criteria.
4. WHEN the search input is cleared, THE System SHALL restore the full gallery view with all items visible.
5. WHEN no items match the active filters, THE System SHALL display a friendly empty-state message with an illustration.

---

### Requirement 5

**User Story:** As a user, I want to toggle between dark mode and light mode, so that I can use the application comfortably in different lighting conditions.

#### Acceptance Criteria

1. THE System SHALL default to dark mode on first load.
2. WHEN a user clicks the theme toggle button, THE System SHALL switch between dark mode and light mode with a smooth CSS transition applied to all UI elements.
3. THE System SHALL persist the user's theme preference in localStorage so that the selected theme is restored on subsequent visits.
4. WHILE in dark mode, THE System SHALL use dark background colors, light text, and glassmorphism card styles.
5. WHILE in light mode, THE System SHALL use light background colors, dark text, and appropriately adjusted card and shadow styles.

---

### Requirement 6

**User Story:** As a user, I want a polished navigation experience with a hero section and smooth page transitions, so that the application feels professional and engaging.

#### Acceptance Criteria

1. THE System SHALL display a hero section on the homepage with a gradient background, headline text, and a call-to-action button linking to the gallery.
2. THE System SHALL include a top navigation bar with the application logo, navigation links, a search bar, and the theme toggle icon.
3. WHEN a user navigates between pages, THE System SHALL apply smooth animated page transitions using Framer Motion.
4. THE System SHALL be fully responsive, adapting layout and typography for mobile (< 768px), tablet (768px–1024px), and desktop (> 1024px) viewports.
5. THE System SHALL display category filter tabs (Photos, Videos, Documents, All) in the gallery view with an animated active-tab indicator.

---

### Requirement 7

**User Story:** As a developer, I want a Node.js/Express backend with Google Drive API integration, so that file uploads are handled securely and files are publicly accessible.

#### Acceptance Criteria

1. WHEN the backend receives a file upload request, THE System SHALL authenticate with the Google Drive API using a service account and upload the file to a designated Drive folder.
2. WHEN a file is successfully uploaded to Google Drive, THE System SHALL set the file's sharing permissions to publicly readable and return the file ID to the frontend.
3. WHEN the backend stores file metadata, THE System SHALL save the name, MIME type, Google Drive file ID, and upload timestamp to MongoDB.
4. THE System SHALL expose a REST API with endpoints for uploading files (POST /api/upload), retrieving all media items (GET /api/media), and deleting a media item (DELETE /api/media/:id).
5. IF the Google Drive API returns an error during upload, THEN THE System SHALL return an appropriate HTTP error response with a descriptive message to the frontend.

---

### Requirement 8

**User Story:** As a user, I want media files to load efficiently, so that the gallery remains fast and responsive even with many items.

#### Acceptance Criteria

1. THE System SHALL use lazy loading for all images in the gallery, deferring off-screen image requests until the image enters the viewport.
2. THE System SHALL display thumbnail-sized images in the gallery grid and load full-resolution images only when the fullscreen modal is opened.
3. WHEN images are loading in the gallery, THE System SHALL display a skeleton placeholder until the image has fully loaded.
4. THE System SHALL implement smooth scrolling behavior across all scrollable containers.
