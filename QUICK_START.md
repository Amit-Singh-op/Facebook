# Quick Start Guide

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Server runs on http://localhost:3000

# Build for production
npm run build

# Preview production build
npm run preview
```

## Application Overview

### Main Views

**Header** (Fixed top)
- Facebook logo/brand
- Search bar
- Notifications and messages
- User menu

**Left Sidebar** (Desktop only)
- User profile
- Navigation menu
- Suggested groups
- Suggested friends

**Main Feed** (Center)
- Post composer
- Feed of posts (newest first)
- Loading state

**Right Sidebar** (Desktop only)
- Stories carousel
- Quick shortcuts
- Sponsored content
- Footer links

## Core Features - Quick Reference

### Creating a Post

1. Click "What's on your mind?" input
2. Modal opens
3. Type post content (max 5000 chars)
4. Optionally add image via "Photo/Video"
5. Set privacy level
6. Click "Post"

**Example**:
```
Input: "Just finished an amazing project! 🎉"
Result: Post appears at top of feed with timestamp
```

### Liking Posts

**Quick Like**:
- Click thumbs up button → count increases, button highlights blue

**Choose Reaction**:
- Hover over like button → emoji picker appears
- Click emoji → updates reaction type in pill

### Adding Comments

1. Click "Comment" on any post
2. Comments section expands
3. Type in comment input field
4. Click send button or press Enter
5. Comment appears instantly

### Replying to Comments

1. In comments section, click "Reply" on any comment
2. Inline reply input appears
3. Type reply
4. Send

### Sharing Posts

1. Click "Share" button
2. Modal opens
3. Type optional message
4. Click "Share"
5. Modal closes, share count increases

### Viewing Stories

1. Look at right sidebar
2. Click any story card to view
3. Blue border = unviewed, gray border = viewed

## Keyboard Navigation

| Key | Action |
|-----|--------|
| `Tab` | Navigate to next element |
| `Shift+Tab` | Navigate to previous element |
| `Enter` | Submit form / Click button |
| `Space` | Toggle button |
| `Escape` | Close modal |

## Component Deep Dive

### PostCard
**File**: `src/components/PostCard.tsx`

Shows individual posts with:
- Author info (avatar, name, time)
- Content (text, image, link preview)
- Reactions (pills with counts)
- Stats (total reactions/comments/shares)
- Action buttons (Like, Comment, Share)
- Comments section (collapsible)

### CommentThread
**File**: `src/components/CommentThread.tsx`

Recursive component for comments:
- Each comment shows author, text, timestamp
- Like button for comments
- Reply button expands inline composer
- Replies indent under parent comment
- Infinite nesting depth

### ReactionBar
**File**: `src/components/ReactionBar.tsx`

Emoji picker appears on hover:
- 6 reaction types
- Quick keyboard access
- Smooth animations

## State Management Cheat Sheet

### Store Location
`src/store/feedStore.ts`

### Key Actions

```typescript
import { useFeedStore } from '@/store/feedStore'

const store = useFeedStore()

// Load initial posts
store.getPosts()

// Add new post
store.addPost(post)

// Toggle like on post
store.toggleReaction(postId, 'like')

// Add comment
store.addComment(postId, comment)

// Add reply to comment
store.addReply(postId, commentId, reply)

// Toggle reaction on comment
store.toggleCommentReaction(postId, commentId, 'like')

// Increment share count
store.sharePost(postId)
```

### State Structure

```typescript
{
  posts: [
    {
      id, authorId, authorName, authorAvatar,
      timestamp, content, image, link,
      reactions: [{ type, count, currentUserReacted }],
      comments: [
        {
          id, authorId, authorName, authorAvatar,
          text, timestamp, reactions,
          replies: [ /* nested comments */ ],
          isLikedByCurrentUser
        }
      ],
      shares, isLikedByCurrentUser
    }
  ],
  loading: boolean,
  error: null | string
}
```

## Mock Data Reference

### Posts
- Post 1: "Just finished an amazing project!" (with image, has comments)
- Post 2: "Morning coffee and meditation..." (with link preview)
- Post 3: "Just launched my new website!" (no comments)
- Post 4: "Who else loves weekends?" (with image, has comments)

### Users (5 + Current)
- John Doe
- Sarah Smith
- Mike Johnson
- Emily Brown
- David Wilson
- Current User (You)

### Stories (3)
- Sarah Smith (unviewed)
- Mike Johnson (viewed)
- Emily Brown (unviewed)

## Common Tasks

### Add Reaction to Post
```typescript
const { toggleReaction } = useFeedStore()
toggleReaction(postId, 'love') // Changes like to love
toggleReaction(postId, 'like')  // Toggle off if already liked
```

### Add New Comment
```typescript
const { addComment } = useFeedStore()

const newComment: Comment = {
  id: `comment-${Date.now()}`,
  authorId: 'current',
  authorName: 'You',
  authorAvatar: userAvatar,
  text: 'Great post!',
  timestamp: new Date(),
  reactions: {},
  replies: [],
  isLikedByCurrentUser: false,
}

addComment(postId, newComment)
```

### Create New Post
```typescript
const { addPost } = useFeedStore()

const newPost: Post = {
  id: `post-${Date.now()}`,
  authorId: 'current',
  authorName: 'You',
  authorAvatar: userAvatar,
  timestamp: new Date(),
  content: 'My post text',
  image: undefined,
  reactions: [],
  reactionCounts: {},
  comments: [],
  shares: 0,
  isLikedByCurrentUser: false,
}

addPost(newPost)
```

## Styling Guide

### Colors
```css
Primary Blue: #0a66c2
Light Gray: #f0f2f5
Border: #ccc
Text: #50545b
```

### Tailwind Usage
```tsx
// Primary button
className="bg-facebook-primary text-white"

// Light background
className="bg-facebook-light"

// Borders
className="border-facebook-border"

// Text color
className="text-facebook-text"
```

### Responsive Classes
```tsx
// Desktop only
className="hidden lg:block"

// Mobile + Tablet
className="lg:hidden"

// All sizes
className="block"
```

## Accessibility Checklist

When adding new features:
- [ ] Use semantic HTML (`<button>`, `<form>`, `<article>`)
- [ ] Add `aria-label` to icon buttons
- [ ] Add `title` attribute for tooltips
- [ ] Ensure focus visible (blue outline)
- [ ] Test with keyboard (Tab, Enter, Escape)
- [ ] Sufficient color contrast
- [ ] Form labels associated with inputs
- [ ] Proper heading hierarchy

## Debugging Tips

### Check Console
- Should be zero errors
- Should be zero warnings

### React DevTools
- Inspect component tree
- Check store state with Zustand extension
- Performance profiler

### Network
- No API calls (all mock data)
- Check localStorage if persisting state

### Common Issues

**Comments not showing**
- Check if comments section is expanded
- Verify post has comments in mock data
- Check store has comments array

**Reactions not updating**
- Verify toggleReaction is being called
- Check store action implementation
- Ensure postId matches post in state

**Modal not opening**
- Check modal state variable
- Verify button onClick handler
- Check modal is not behind overlay

## Next Steps

1. **Explore the code** - Start with `src/components/PostCard.tsx`
2. **Try interactions** - Create posts, comments, reactions
3. **Understand the flow** - How state updates trigger re-renders
4. **Modify mock data** - Edit `src/data/mockPosts.ts`
5. **Add features** - Extend functionality in components

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [Vite Documentation](https://vitejs.dev)

## Support

Refer to:
- `README.md` - Full feature list
- `FEATURES.md` - Testing checklist
- `IMPLEMENTATION.md` - Architecture details
- Code comments - Inline documentation
