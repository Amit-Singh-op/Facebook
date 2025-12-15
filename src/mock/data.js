// Mock data for the social media application

export const mockUsers = {
  1: {
    id: 1,
    name: "Sarah Johnson",
    username: "sarahj",
    email: "sarah@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Product Designer | Coffee enthusiast | Travel lover",
    location: "San Francisco, CA",
    website: "https://sarahjohnson.com",
    joinDate: "2020-03-15",
    birthday: "1995-07-22",
    friends: [2, 3, 4, 5, 6],
    sentRequests: [7],
    receivedRequests: [8],
    photos: [
      "https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1495684518750-30d4d73af313?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "public",
      notifications: {
        likes: true,
        comments: true,
        friendRequests: true,
        messages: true
      },
      twoFactor: false
    }
  },
  2: {
    id: 2,
    name: "Michael Chen",
    username: "mchen",
    email: "michael@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Software Engineer | Open source contributor",
    location: "Seattle, WA",
    website: "https://michaelchen.dev",
    joinDate: "2019-01-10",
    birthday: "1992-11-03",
    friends: [1, 3, 4, 5],
    sentRequests: [],
    receivedRequests: [],
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "public",
      notifications: {
        likes: true,
        comments: false,
        friendRequests: true,
        messages: true
      },
      twoFactor: true
    }
  },
  3: {
    id: 3,
    name: "Emily Rodriguez",
    username: "emily_r",
    email: "emily@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Marketing Manager | Podcast host",
    location: "Los Angeles, CA",
    website: "https://emilyrodriguez.com",
    joinDate: "2021-06-20",
    birthday: "1993-04-15",
    friends: [1, 2, 4, 5, 6],
    sentRequests: [],
    receivedRequests: [9],
    photos: [
      "https://images.unsplash.com/photo-1495684518750-30d4d73af313?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "friends",
      notifications: {
        likes: true,
        comments: true,
        friendRequests: true,
        messages: true
      },
      twoFactor: false
    }
  },
  4: {
    id: 4,
    name: "David Thompson",
    username: "dthompson",
    email: "david@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Photographer | Adventure seeker",
    location: "Denver, CO",
    website: "https://davidthompsonphoto.com",
    joinDate: "2020-09-05",
    birthday: "1988-12-28",
    friends: [1, 2, 3, 5],
    sentRequests: [],
    receivedRequests: [],
    photos: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1495684518750-30d4d73af313?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "public",
      notifications: {
        likes: true,
        comments: true,
        friendRequests: false,
        messages: true
      },
      twoFactor: false
    }
  },
  5: {
    id: 5,
    name: "Jessica Martinez",
    username: "jmartinez",
    email: "jessica@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Fitness coach | Wellness advocate",
    location: "Miami, FL",
    website: "https://jessicamartinez.fit",
    joinDate: "2021-02-14",
    birthday: "1996-08-10",
    friends: [1, 2, 3, 4, 6],
    sentRequests: [],
    receivedRequests: [],
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1495684518750-30d4d73af313?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "public",
      notifications: {
        likes: true,
        comments: true,
        friendRequests: true,
        messages: true
      },
      twoFactor: false
    }
  },
  6: {
    id: 6,
    name: "Alex Park",
    username: "apark",
    email: "alex@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Data Scientist | AI enthusiast",
    location: "Boston, MA",
    website: "https://alexpark.ai",
    joinDate: "2019-07-22",
    birthday: "1994-05-18",
    friends: [1, 3, 5],
    sentRequests: [2],
    receivedRequests: [],
    photos: [
      "https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "public",
      notifications: {
        likes: false,
        comments: false,
        friendRequests: true,
        messages: true
      },
      twoFactor: true
    }
  },
  7: {
    id: 7,
    name: "Sophie Bernard",
    username: "sbernard",
    email: "sophie@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Graphic Designer | Creative thinker",
    location: "NYC, NY",
    website: "https://sophiebernard.design",
    joinDate: "2021-11-30",
    birthday: "1997-03-05",
    friends: [8, 9],
    sentRequests: [],
    receivedRequests: [1],
    photos: [],
    settings: {
      privacy: "friends",
      notifications: {
        likes: true,
        comments: true,
        friendRequests: true,
        messages: true
      },
      twoFactor: false
    }
  },
  8: {
    id: 8,
    name: "James Wilson",
    username: "jwilson",
    email: "james@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Entrepreneur | Startup advisor",
    location: "Austin, TX",
    website: "https://jameswilson.ventures",
    joinDate: "2018-04-12",
    birthday: "1990-09-14",
    friends: [7, 9],
    sentRequests: [],
    receivedRequests: [1],
    photos: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "public",
      notifications: {
        likes: true,
        comments: true,
        friendRequests: true,
        messages: true
      },
      twoFactor: false
    }
  },
  9: {
    id: 9,
    name: "Nina Kapoor",
    username: "nkapoor",
    email: "nina@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nina",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop",
    bio: "Travel Blogger | Wanderlust",
    location: "Vancouver, BC",
    website: "https://ninakapoor.travel",
    joinDate: "2020-05-08",
    birthday: "1998-01-25",
    friends: [7, 8],
    sentRequests: [],
    receivedRequests: [3],
    photos: [
      "https://images.unsplash.com/photo-1495684518750-30d4d73af313?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    ],
    settings: {
      privacy: "public",
      notifications: {
        likes: true,
        comments: true,
        friendRequests: true,
        messages: true
      },
      twoFactor: false
    }
  }
};

export const mockPosts = [
  {
    id: 1,
    userId: 1,
    content: "Just launched a new design system! Really excited about this project.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: [2, 3, 4],
    comments: [
      { id: 1, userId: 2, text: "Looks amazing! Great work!", timestamp: new Date(Date.now() - 90 * 60 * 1000) },
      { id: 2, userId: 3, text: "Love the attention to detail", timestamp: new Date(Date.now() - 30 * 60 * 1000) }
    ]
  },
  {
    id: 2,
    userId: 2,
    content: "Working on an exciting new feature for the platform. Can't wait to share more details soon!",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: [1, 3, 4, 5],
    comments: [
      { id: 3, userId: 1, text: "Can't wait to see it!", timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) }
    ]
  },
  {
    id: 3,
    userId: 3,
    content: "Podcast episode drops tomorrow! Join me as I talk about marketing trends in 2025",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: [1, 2, 4, 5, 6],
    comments: []
  },
  {
    id: 4,
    userId: 4,
    content: "Captured some beautiful sunset shots today at the hiking trail",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    likes: [1, 2, 3, 5],
    comments: [
      { id: 4, userId: 5, text: "These are stunning!", timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) }
    ]
  },
  {
    id: 5,
    userId: 5,
    content: "New workout program launching next week! Sign up for early access",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    likes: [1, 2, 3, 4, 6],
    comments: [
      { id: 5, userId: 1, text: "I'm in! Let's do this!", timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) },
      { id: 6, userId: 4, text: "When does it start?", timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) }
    ]
  },
  {
    id: 6,
    userId: 1,
    content: "Morning coffee and coding. Best way to start the day ☕",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    likes: [2, 4, 5],
    comments: []
  }
];

export const mockNotifications = [
  {
    id: 1,
    type: "friend_request",
    fromUserId: 7,
    toUserId: 1,
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: false
  },
  {
    id: 2,
    type: "friend_request",
    fromUserId: 8,
    toUserId: 1,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false
  },
  {
    id: 3,
    type: "like",
    fromUserId: 2,
    toUserId: 1,
    postId: 1,
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: true
  },
  {
    id: 4,
    type: "comment",
    fromUserId: 2,
    toUserId: 1,
    postId: 1,
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: true
  }
];

// Helper functions to calculate mutual friends
export const getMutualFriends = (userId1, userId2) => {
  const user1Friends = new Set(mockUsers[userId1]?.friends || []);
  const user2Friends = mockUsers[userId2]?.friends || [];
  return user2Friends.filter(id => user1Friends.has(id));
};

// Get all users for search/discovery
export const getAllUsers = () => {
  return Object.values(mockUsers);
};

// Get user by ID
export const getUserById = (userId) => {
  return mockUsers[userId];
};

// Get posts by user ID
export const getPostsByUserId = (userId) => {
  return mockPosts.filter(post => post.userId === userId);
};
