# SocialApp - Modern React/Next.js Foundation

A modern social platform built with Next.js 13+, TypeScript, and React. This project provides a complete foundation for building Facebook-like social applications with a clean, scalable architecture.

## 🚀 Features

### Core Stack
- **Next.js 13+** with App Router for modern React development
- **TypeScript** for full type safety and enhanced developer experience
- **Tailwind CSS** for utility-first styling with custom design system
- **ESLint + Prettier** for consistent code formatting and quality
- **Husky + lint-staged** for automated pre-commit hooks

### Testing & Development
- **Jest + React Testing Library** for comprehensive unit and integration testing
- **Storybook 8+** with Vite for component-driven development
- **Hot Module Replacement** for fast development experience

### UI Foundation
- **Theme System** with light/dark mode support via CSS variables
- **Responsive Layout** with mobile-first design approach
- **Component Library** with reusable UI primitives
- **Accessibility** focused design with proper ARIA labels

### Architecture
- **Module Aliasing** with `@/` prefix for clean imports
- **Centralized Mock Data** for development and testing
- **Context API** for state management (Auth & Theme)
- **Custom Hooks** for reusable logic

## 📦 Installation & Setup

```bash
# Clone the repository
git clone <repository-url>
cd project

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Start production server
npm start
```

## 🛠 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Run ESLint with auto-fix
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
npm run type-check   # Run TypeScript type checking

# Testing
npm test             # Run Jest tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage report

# Storybook
npm run storybook    # Start Storybook dev server
npm run build-storybook # Build Storybook static site
```

## 🎨 Design System

### Color Palette
The application uses a sophisticated color system with CSS custom properties:

```css
:root {
  --primary: 240 9% 10%;
  --primary-blue: 214 100% 59%;
  --success: 142 76% 36%;
  --warning: 38 92% 50%;
  --error: 0 84% 60%;
}
```

### Typography
Inter font family with responsive typography scale:

```css
.text-xs  /* 12px */
.text-sm  /* 14px */
.text-base /* 16px */
.text-lg  /* 18px */
.text-xl  /* 20px */
.text-2xl /* 24px */
.text-3xl /* 30px */
.text-4xl /* 36px */
```

### Component Variants
- **Primary**: Blue accent for main actions
- **Secondary**: Muted background for secondary actions
- **Outline**: Border-only styling
- **Ghost**: Transparent background
- **Destructive**: Red styling for delete/danger actions

## 🏗 Architecture

### Directory Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI primitives (Button, Input, etc.)
│   └── layout/         # Layout components (Header, Sidebar, etc.)
├── contexts/           # React Context providers
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries
├── mocks/              # Mock data and API stubs
├── styles/             # Global styles and CSS variables
├── types/              # TypeScript type definitions
└── utils/              # Helper functions
```

### State Management
- **AuthContext**: User authentication and session management
- **ThemeContext**: Dark/light theme switching
- **Local Storage**: Persistent user preferences

### API Design
Mock data structure for development:
- Users with profiles and relationships
- Posts with content, media, and interactions
- Comments and replies system
- Like and reaction system

## 🧪 Testing Strategy

### Unit Tests
- Component rendering and props
- User interactions and event handlers
- Utility functions and helpers

### Integration Tests
- Context providers and state management
- Component composition and data flow
- API integration with mock data

### Storybook Stories
- Component documentation
- Visual regression testing
- Interactive component playground

## 🎯 Key Components

### Layout Components
- **MainLayout**: Responsive container with navigation
- **TopNav**: Header with search and user actions
- **LeftRail**: Navigation menu and quick actions
- **RightRail**: Social features (online friends, suggestions)

### UI Components
- **Button**: Multi-variant button with loading states
- **ThemeToggle**: Dark/light mode switcher
- **Input**: Styled input with validation states

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### First Steps
1. **Run the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** to `http://localhost:3000`

3. **Explore the application**:
   - Toggle between light and dark themes
   - Test responsive layout on different screen sizes
   - Check out Storybook for component documentation
   - Run tests to verify everything works

### Mock Data
The application includes comprehensive mock data for:
- User profiles with avatars and bios
- Sample posts with images and interactions
- Comments and social interactions
- Online friends and suggestions

## 🔧 Configuration

### TypeScript
- Strict mode enabled for type safety
- Path mapping configured for clean imports
- Next.js type definitions included

### ESLint
- Next.js recommended rules
- TypeScript specific linting
- Prettier integration for formatting

### Jest
- Next.js optimized configuration
- Testing Library for component tests
- Coverage reporting enabled

### Storybook
- Vite-powered for fast development
- TypeScript support out of the box
- Essential addons pre-configured

## 📱 Responsive Design

The application is built mobile-first with responsive breakpoints:

- **sm**: 640px and up
- **md**: 768px and up  
- **lg**: 1024px and up
- **xl**: 1280px and up

Layout adapts gracefully across all screen sizes with collapsible navigation and optimized content areas.

## 🎨 Theme System

### CSS Variables
All colors and design tokens are defined as CSS custom properties, enabling:
- Dynamic theme switching
- Consistent design language
- Easy customization and maintenance

### Dark Mode Support
- System preference detection
- Manual toggle with persistence
- Smooth transitions between themes

## 🔒 Security & Performance

### Best Practices
- TypeScript for type safety
- ESLint for code quality
- Secure headers configuration
- Image optimization ready

### Performance
- Next.js optimizations built-in
- Lazy loading for components
- Optimized bundle splitting
- Fast refresh for development

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Jest Testing Library](https://testing-library.com/docs/)
- [Storybook Documentation](https://storybook.js.org/docs/)

## 🤝 Contributing

1. Follow the established code style
2. Write tests for new features
3. Update documentation as needed
4. Use conventional commit messages

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ using modern web technologies for a scalable, maintainable social platform foundation.