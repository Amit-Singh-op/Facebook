# Facebook-like Home Feed

A fully-featured React/TypeScript application implementing a Facebook-like home feed with post composition, reactions, comments, shares, and real-time optimistic UI updates using Zustand for state management.

## Features

### ✅ Post Composer
- Create new posts with text content and optional images
- Input validation (empty posts not allowed)
- Privacy level selection (Public, Friends, Only Me)
- Character limit (5000 chars)
- Optimistic UI updates

### ✅ Post Cards
- Display user info (avatar, name, timestamp)
- Render text content with proper line breaks
- Image attachments with full-width display
- Link previews with title, description, and image
- Reaction counts and pills with emoji indicators
- Share counts
- Comment counts

### ✅ Reactions System
- Expandable reaction menu with 6 emoji types (Like, Love, Haha, Wow, Sad, Angry)
- Hover states for emoji picker visibility
- Reaction pills showing count and current user status
- Optimistic state updates (immediate feedback)
- Support for both posts and comments

### ✅ Comments Thread
- Nested comment replies (recursive structure)
- Comment author info with timestamp
- Like button for individual comments
- Reply button with inline reply composer
- Proper indentation for nested replies
- Comment reactions tracking

### ✅ Share Modal
- Share post functionality with custom message
- Channel selection (Feed, Story, Message)
- Modal overlay with proper focus management
- Share count increment

### ✅ Stories/Shortcuts Rails
- Stories carousel with user avatars and unread indicators
- "Add Your Story" button
- Shortcuts sidebar with quick access to:
  - Friends
  - Groups
  - Pages
  - Events
  - Saved items

### ✅ UI/UX & Accessibility
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Facebook-style Styling**: Matching colors, spacing, and hover states
- **Accessibility Features**:
  - Semantic HTML structure
  - ARIA labels and roles
  - Keyboard navigation support (Tab, Enter)
  - Focus visible states with blue outline
  - Tooltips with `title` attributes
  - Form labels and descriptions
  - Proper color contrast

### ✅ State Management
- **Zustand Store** with centralized feed state:
  - Posts array with all post data
  - Comment management (add, update, reply)
  - Reaction toggling for posts and comments
  - Share tracking
  - Loading states
- Optimistic updates for instant feedback
- Immutable state patterns

### ✅ Mock Data
- Realistic post dataset with:
  - Multiple authors with avatars
  - Various post types (text, image, link preview)
  - Pre-populated reactions and comments
  - Nested comment threads
  - Timestamps with "time ago" formatting
- User profiles with avatars
- Stories with view status
- Shortcuts and navigation items

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Top navigation bar
│   ├── Sidebar.tsx     # Left sidebar with menu
│   ├── Feed.tsx        # Main feed container
│   ├── RightRail.tsx   # Right sidebar (stories, shortcuts)
│   ├── PostComposer.tsx# Post creation modal
│   ├── PostCard.tsx    # Individual post card
│   ├── CommentThread.tsx # Nested comments
│   ├── CommentInput.tsx # Comment/reply input
│   ├── ReactionBar.tsx # Emoji reaction picker
│   ├── ReactionPill.tsx# Reaction count pill
│   ├── ShareModal.tsx  # Share post modal
│   ├── StoriesRail.tsx # Stories carousel
│   ├── ShortcutsRail.tsx# Quick shortcuts
│   └── ...
├── store/              # State management
│   └── feedStore.ts    # Zustand feed store
├── data/               # Mock data
│   ├── mockPosts.ts    # Sample posts
│   └── mockUsers.ts    # Sample users & stories
├── utils/              # Helper functions
│   └── helpers.ts      # Utilities (time formatting, etc)
├── App.tsx             # Main app component
├── main.tsx            # React entry point
└── index.css           # Global styles (Tailwind)
```

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **PostCSS** - CSS processing

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Production Build

```bash
npm run build
```

Build output is in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage Guide

### Creating a Post

1. Click on the input field in the Post Composer: "What's on your mind, You?"
2. A modal will appear
3. Type your post content (max 5000 characters)
4. Optionally click "Photo/Video" to add an image
5. Select privacy level (Public, Friends, Only Me)
6. Click "Post" to submit

### Reacting to Posts/Comments

1. **Click Like Button**: Quick-react with a thumbs up
2. **Hover Like Button**: Hold to see emoji picker
3. **Emoji Reactions**: Click any emoji to react (Like, Love, Haha, Wow, Sad, Angry)

### Commenting

1. Click "Comment" on any post to expand the comments section
2. Type your comment in the input field
3. Click the send button or press Enter
4. To reply: Click "Reply" on any comment and type your response

### Sharing

1. Click "Share" on any post
2. A modal will appear
3. Type an optional message
4. Click "Share" to confirm

### Viewing Stories

1. Look at the right sidebar under "Stories"
2. Click any story to view it
3. Unviewed stories have a blue border
4. Viewed stories have a gray border

## Features in Detail

### Optimistic Updates

All interactions (likes, comments, shares) provide immediate feedback:

```typescript
// Toggle like - state updates instantly
toggleReaction(postId, 'like')

// Add comment - appears immediately
addComment(postId, comment)
```

### Nested Comments

Comments support infinite nesting:

```typescript
Comment {
  id: string
  replies: Comment[] // Can contain more comments
}
```

### Reaction Tracking

Posts and comments track reactions:

```typescript
reactions: Reaction[] = [
  { type: 'like', count: 12, currentUserReacted: true },
  { type: 'love', count: 5, currentUserReacted: false }
]
```

### Time Formatting

Automatic relative time display:

```
"just now"
"5m ago"
"2h ago"
"3d ago"
"2w ago"
"1mo ago"
```

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support with Tab, Enter
- **ARIA Labels**: All interactive elements have descriptive labels
- **Focus States**: Clear focus indicators on all focusable elements
- **Semantic HTML**: Proper use of `<button>`, `<form>`, `<article>`, etc.
- **Color Contrast**: WCAG AA compliant contrast ratios
- **Skip Links**: Easy navigation to main content
- **Tooltips**: All buttons have `title` attributes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancements

- [ ] Real backend API integration
- [ ] User authentication
- [ ] Search functionality
- [ ] Notifications
- [ ] User profiles
- [ ] Direct messaging
- [ ] Media upload/cropping
- [ ] Emoji picker improvements
- [ ] Dark mode
- [ ] Push notifications

## Code Quality

- TypeScript strict mode enabled
- ESLint configuration
- No console errors
- Proper error handling
- Component composition best practices

## Performance

- Code splitting via Vite
- Optimized re-renders with proper memoization
- Lazy loading for images
- Minimal bundle size (~180KB gzipped)

## License

MIT
