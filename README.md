# SocialNet - Facebook-like Social Media Application

A modern, responsive React-based social media application with comprehensive profile and social graph features.

## Features

### 👤 User Profiles
- **Profile Pages**: Full user profiles with cover photo, bio, location, and website
- **Cover Photo Editing**: Upload or choose from preset cover photos
- **About Section**: Display user information with edit capability
- **Photo Gallery**: Lightbox viewer for user photos with navigation and thumbnail preview
- **Friends Grid**: Visual grid display of user's friends with mutual friend counts
- **Activity Timeline**: Filtered posts from the user with comments and engagement stats

### 👥 Friend Discovery & Social Graph
- **Friend Search**: Typeahead search with filtering by users, friends, or suggestions
- **Friend Suggestions**: Discover new friends with mutual friend preview
- **Friend Requests**: Send, accept, and manage friend requests with notifications
- **Mutual Friends**: Display count and list of mutual friends between users
- **Relationship Management**: Visual badges and status indicators for friend relationships

### 🔐 Settings & Preferences
- **Account Settings**: Edit name, email, bio, location, and website
- **Privacy Settings**: Control profile visibility (public, friends only, private)
- **Notification Preferences**: Customize notifications for likes, comments, friend requests, and messages
- **Security Settings**: Enable/disable two-factor authentication
- **Local Storage Persistence**: All settings are saved to browser local storage

### 🏠 Home Timeline
- **News Feed**: Stream of posts from friends with engagement metrics
- **Post Interactions**: Like, comment, and share functionality
- **Comment Display**: Show recent comments with user avatars
- **Optimistic UI**: Immediate visual feedback for user actions

### 🔔 Notifications
- **Notification Center**: Central hub for all notifications
- **Unread Counter**: Display badge with unread notification count
- **Notification Types**: Friend requests, likes, comments, and messages
- **Read Status**: Track and mark notifications as read

## Tech Stack

- **React 18**: UI framework with hooks for state management
- **React Router v6**: Client-side routing
- **CSS Modules**: Scoped styling with custom properties
- **Mock Data**: Static JSON-based data with no backend dependency

## Project Structure

```
src/
├── components/
│   ├── Header.js                 # Navigation header
│   ├── UserProfile.js            # Profile page component
│   ├── FriendDiscovery.js        # Friend discovery and search
│   ├── Settings.js               # Settings and preferences
│   ├── Timeline.js               # Home feed timeline
│   ├── PhotoGallery.js           # Lightbox photo viewer
│   ├── CoverPhotoEdit.js         # Cover photo editor modal
│   ├── FriendsList.js            # Friends grid display
│   ├── ActivityTimeline.js       # User's activity posts
│   └── [Component].css           # Component styles
├── hooks/
│   └── useUserState.js           # Custom hook for user state management
├── mock/
│   └── data.js                   # Mock data for users, posts, notifications
├── App.js                        # Main app component with routing
├── App.css                       # Global styles
└── index.js                      # React entry point
```

## Mock Data Structure

### Users
- 9 pre-populated users with profiles, photos, and relationships
- Friend connections and pending requests
- Settings and preferences

### Posts
- 6 sample posts from various users
- Comments with timestamps
- Like counts and user engagement

### Notifications
- Friend request notifications
- Like and comment notifications
- Read/unread status tracking

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build
```

## Usage

### Navigating the App

1. **Home**: Click the home icon to view the timeline feed
2. **Friends**: Browse and discover new friends, view friend requests
3. **Profile**: View and edit your own profile or visit other user profiles
4. **Settings**: Manage account, privacy, notifications, and security preferences

### Profile Navigation

- Click on any user avatar or name to navigate to their profile
- View their about information, photos, and activity timeline
- Send/accept friend requests directly from profile pages
- View mutual friends count and list

### Friend Discovery

- Search for users by name, username, or interests
- Filter by friends, suggestions, or pending requests
- See mutual friend connections
- Add or manage friend requests

### Settings Management

- **Account**: Update personal information
- **Privacy**: Control who can see your profile
- **Notifications**: Customize notification preferences
- **Security**: Enable two-factor authentication

## State Management

The app uses React hooks for state management:

- `useState`: Local component state
- `useCallback`: Memoized function callbacks
- `useUserState`: Custom hook for global user state
- `localStorage`: Browser storage for persistence

## Styling

- CSS custom properties (variables) for theming
- Mobile-first responsive design
- Flexbox and CSS Grid layouts
- Smooth transitions and animations
- Accessible color schemes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Design

- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px, 1200px
- Touch-friendly interface
- Optimized layouts for all screen sizes

## Performance Features

- Component memoization
- Efficient state updates
- Optimistic UI updates
- Lazy loading ready
- Minimal re-renders

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus management

## Future Enhancements

- Real-time messaging
- Post creation and editing
- Media uploads
- Advanced search filters
- Activity feed pagination
- User recommendations algorithm
- Dark mode
- Internationalization (i18n)

## Mock Data Sources

All data in the application is sourced from `/src/mock/data.js`. To modify mock data:

```javascript
// In mock/data.js
export const mockUsers = { ... }
export const mockPosts = [ ... ]
export const mockNotifications = [ ... ]
```

## Local Storage

The application stores user state changes in browser localStorage under the key `user_state`. This allows settings and profile changes to persist across browser sessions.

```javascript
// To clear all saved data:
localStorage.removeItem('user_state');
```

## License

MIT

## Contributing

This is a demo application for educational purposes.
