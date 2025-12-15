export interface Reaction {
  type: 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';
  count: number;
  currentUserReacted: boolean;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  timestamp: Date;
  reactions: Record<string, number>;
  replies: Comment[];
  isLikedByCurrentUser: boolean;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  timestamp: Date;
  content: string;
  image?: string;
  link?: {
    title: string;
    description: string;
    image: string;
    url: string;
  };
  reactions: Reaction[];
  reactionCounts: Record<string, number>;
  comments: Comment[];
  shares: number;
  isLikedByCurrentUser: boolean;
}

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    authorId: '1',
    authorName: 'John Doe',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
    content: 'Just finished an amazing project! Feeling accomplished 🎉',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
    reactions: [
      { type: 'like', count: 12, currentUserReacted: true },
      { type: 'love', count: 5, currentUserReacted: false },
      { type: 'wow', count: 2, currentUserReacted: false },
    ],
    reactionCounts: { like: 12, love: 5, wow: 2 },
    comments: [
      {
        id: 'comment-1-1',
        authorId: '2',
        authorName: 'Sarah Smith',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        text: 'That looks amazing! Congrats! 🎊',
        timestamp: new Date(Date.now() - 1000 * 60 * 20),
        reactions: { like: 1 },
        replies: [
          {
            id: 'reply-1-1-1',
            authorId: '1',
            authorName: 'John Doe',
            authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
            text: 'Thanks Sarah! Means a lot 😊',
            timestamp: new Date(Date.now() - 1000 * 60 * 15),
            reactions: { like: 2 },
            replies: [],
            isLikedByCurrentUser: false,
          },
        ],
        isLikedByCurrentUser: false,
      },
      {
        id: 'comment-1-2',
        authorId: '3',
        authorName: 'Mike Johnson',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
        text: 'Awesome work my friend!',
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        reactions: {},
        replies: [],
        isLikedByCurrentUser: false,
      },
    ],
    shares: 3,
    isLikedByCurrentUser: true,
  },
  {
    id: 'post-2',
    authorId: '4',
    authorName: 'Emily Brown',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    content: 'Morning coffee and meditation with a beautiful sunrise! 🌅☕',
    link: {
      title: 'Best Coffee Shops in Town',
      description: 'Discover the finest local coffee shops with amazing atmosphere and great baristas.',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=400&h=300&fit=crop',
      url: 'https://example.com/coffee-shops',
    },
    reactions: [
      { type: 'like', count: 24, currentUserReacted: false },
      { type: 'love', count: 8, currentUserReacted: false },
    ],
    reactionCounts: { like: 24, love: 8 },
    comments: [
      {
        id: 'comment-2-1',
        authorId: '5',
        authorName: 'David Wilson',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
        text: 'That sunrise looks incredible! 😍',
        timestamp: new Date(Date.now() - 1000 * 60 * 110),
        reactions: { like: 3 },
        replies: [],
        isLikedByCurrentUser: false,
      },
    ],
    shares: 5,
    isLikedByCurrentUser: false,
  },
  {
    id: 'post-3',
    authorId: '2',
    authorName: 'Sarah Smith',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    timestamp: new Date(Date.now() - 1000 * 60 * 240), // 4 hours ago
    content: 'Just launched my new website! Check it out and let me know what you think. Your feedback is valuable! 🚀',
    reactions: [
      { type: 'like', count: 18, currentUserReacted: false },
      { type: 'wow', count: 6, currentUserReacted: true },
    ],
    reactionCounts: { like: 18, wow: 6 },
    comments: [],
    shares: 2,
    isLikedByCurrentUser: false,
  },
  {
    id: 'post-4',
    authorId: '3',
    authorName: 'Mike Johnson',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    timestamp: new Date(Date.now() - 1000 * 60 * 360), // 6 hours ago
    content: 'Who else loves weekends? Time for adventure! 🏔️🎒',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop',
    reactions: [
      { type: 'like', count: 32, currentUserReacted: false },
      { type: 'love', count: 15, currentUserReacted: false },
      { type: 'haha', count: 4, currentUserReacted: false },
    ],
    reactionCounts: { like: 32, love: 15, haha: 4 },
    comments: [
      {
        id: 'comment-4-1',
        authorId: '4',
        authorName: 'Emily Brown',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        text: 'The mountains are calling! 🏔️',
        timestamp: new Date(Date.now() - 1000 * 60 * 350),
        reactions: { like: 2 },
        replies: [],
        isLikedByCurrentUser: false,
      },
    ],
    shares: 7,
    isLikedByCurrentUser: false,
  },
];
