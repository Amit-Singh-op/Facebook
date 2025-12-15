import { User, Post, Comment, Like } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com',
    avatar: '/mock-data/avatars/user-1.jpg',
    bio: 'Software Engineer passionate about building great products',
    location: 'San Francisco, CA',
    website: 'https://johndoe.dev',
    joinedDate: '2020-01-15',
    isVerified: true,
    followerCount: 1250,
    followingCount: 300,
  },
  {
    id: '2',
    name: 'Jane Smith',
    username: 'janesmith',
    email: 'jane@example.com',
    avatar: '/mock-data/avatars/user-2.jpg',
    bio: 'Product Designer | Coffee enthusiast ☕',
    location: 'New York, NY',
    website: 'https://janesmith.design',
    joinedDate: '2019-08-22',
    isVerified: true,
    followerCount: 2100,
    followingCount: 450,
  },
  {
    id: '3',
    name: 'Mike Johnson',
    username: 'mikej',
    email: 'mike@example.com',
    avatar: '/mock-data/avatars/user-3.jpg',
    bio: 'Full-stack developer & tech enthusiast',
    location: 'Austin, TX',
    joinedDate: '2021-03-10',
    isVerified: false,
    followerCount: 800,
    followingCount: 200,
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    username: 'sarahw',
    email: 'sarah@example.com',
    avatar: '/mock-data/avatars/user-4.jpg',
    bio: 'Marketing Manager | Traveler ✈️',
    location: 'Los Angeles, CA',
    joinedDate: '2020-06-18',
    isVerified: false,
    followerCount: 1500,
    followingCount: 600,
  },
  {
    id: '5',
    name: 'David Brown',
    username: 'davidb',
    email: 'david@example.com',
    avatar: '/mock-data/avatars/user-5.jpg',
    bio: 'Data Scientist | AI enthusiast 🤖',
    location: 'Seattle, WA',
    website: 'https://davidbrown.ai',
    joinedDate: '2019-11-05',
    isVerified: true,
    followerCount: 3200,
    followingCount: 350,
  },
];

// Mock Session User
export const mockSessionUser: SessionUser = {
  id: '1',
  name: 'John Doe',
  username: 'johndoe',
  email: 'john@example.com',
  avatar: '/mock-data/avatars/user-1.jpg',
};

// Mock Comments
export const mockComments: Comment[] = [
  {
    id: '1',
    postId: '1',
    userId: '2',
    content: 'This looks amazing! Great work!',
    timestamp: '2024-12-15T10:30:00Z',
    likesCount: 15,
    isLiked: false,
    user: mockUsers[1],
  },
  {
    id: '2',
    postId: '1',
    userId: '3',
    content: 'Love the design and functionality',
    timestamp: '2024-12-15T11:15:00Z',
    likesCount: 8,
    isLiked: true,
    user: mockUsers[2],
  },
  {
    id: '3',
    postId: '2',
    userId: '1',
    content: 'This is so helpful! Thanks for sharing',
    timestamp: '2024-12-15T12:00:00Z',
    likesCount: 12,
    isLiked: true,
    user: mockUsers[0],
  },
  {
    id: '4',
    postId: '2',
    userId: '4',
    content: 'Could you share more details about this?',
    timestamp: '2024-12-15T12:30:00Z',
    likesCount: 5,
    isLiked: false,
    user: mockUsers[3],
  },
  {
    id: '5',
    postId: '3',
    userId: '5',
    content: 'Incredible shot! Where was this taken?',
    timestamp: '2024-12-15T13:00:00Z',
    likesCount: 25,
    isLiked: false,
    user: mockUsers[4],
  },
];

// Mock Posts
export const mockPosts: Post[] = [
  {
    id: '1',
    userId: '2',
    content: 'Just finished working on a new design system for our product. The attention to detail and consistency is what makes great products stand out. What design principles do you follow in your work?',
    image: '/mock-data/images/post-1.jpg',
    timestamp: '2024-12-15T09:00:00Z',
    likesCount: 45,
    commentsCount: 12,
    sharesCount: 8,
    isLiked: false,
    isSaved: false,
    user: mockUsers[1],
  },
  {
    id: '2',
    userId: '3',
    content: 'Deployment complete! 🚀 Just launched our new feature that improves load times by 40%. Performance optimization is always rewarding when you see the results.',
    timestamp: '2024-12-15T10:00:00Z',
    likesCount: 78,
    commentsCount: 23,
    sharesCount: 15,
    isLiked: true,
    isSaved: true,
    user: mockUsers[2],
  },
  {
    id: '3',
    userId: '4',
    content: 'Sunset in Malibu was absolutely breathtaking tonight 🌅 Sometimes you need to step away from the screen and enjoy the simple things in life.',
    image: '/mock-data/images/post-3.jpg',
    timestamp: '2024-12-15T11:30:00Z',
    likesCount: 156,
    commentsCount: 34,
    sharesCount: 28,
    isLiked: false,
    isSaved: false,
    user: mockUsers[3],
  },
  {
    id: '4',
    userId: '5',
    content: 'Interesting insights from the latest AI conference. The future of machine learning is moving faster than ever. Here are my key takeaways...',
    timestamp: '2024-12-15T12:00:00Z',
    likesCount: 203,
    commentsCount: 67,
    sharesCount: 89,
    isLiked: true,
    isSaved: true,
    user: mockUsers[4],
  },
  {
    id: '5',
    userId: '1',
    content: 'Coffee and code ☕️ Perfect combination for a productive morning. What\'s your go-to setup for deep work?',
    timestamp: '2024-12-15T13:30:00Z',
    likesCount: 92,
    commentsCount: 28,
    sharesCount: 12,
    isLiked: false,
    isSaved: false,
    user: mockUsers[0],
  },
];

// Mock Likes
export const mockLikes: Like[] = [
  {
    id: '1',
    userId: '1',
    postId: '2',
    timestamp: '2024-12-15T10:15:00Z',
    user: mockUsers[0],
  },
  {
    id: '2',
    userId: '1',
    postId: '4',
    timestamp: '2024-12-15T12:30:00Z',
    user: mockUsers[0],
  },
  {
    id: '3',
    userId: '2',
    postId: '1',
    timestamp: '2024-12-15T09:30:00Z',
    user: mockUsers[1],
  },
  {
    id: '4',
    userId: '3',
    postId: '4',
    timestamp: '2024-12-15T13:00:00Z',
    user: mockUsers[2],
  },
];

// Export the SessionUser type that's referenced in mockSessionUser
export interface SessionUser {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
}