export const mockUsers = {
    '1': {
        id: '1',
        name: 'John Doe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        isFollowing: false,
    },
    '2': {
        id: '2',
        name: 'Sarah Smith',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        isFollowing: false,
    },
    '3': {
        id: '3',
        name: 'Mike Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
        isFollowing: true,
    },
    '4': {
        id: '4',
        name: 'Emily Brown',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        isFollowing: true,
    },
    '5': {
        id: '5',
        name: 'David Wilson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
        isFollowing: false,
    },
    'current': {
        id: 'current',
        name: 'You',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser',
    },
};
export const mockStories = [
    {
        id: 'story-1',
        userId: '2',
        userName: 'Sarah Smith',
        avatar: mockUsers['2'].avatar,
        image: 'https://images.unsplash.com/photo-1611339555312-e607c04352fa?w=500&h=700&fit=crop',
        hasViewed: false,
    },
    {
        id: 'story-2',
        userId: '3',
        userName: 'Mike Johnson',
        avatar: mockUsers['3'].avatar,
        image: 'https://images.unsplash.com/photo-1499209974033-9e9ef3cbaf62?w=500&h=700&fit=crop',
        hasViewed: true,
    },
    {
        id: 'story-3',
        userId: '4',
        userName: 'Emily Brown',
        avatar: mockUsers['4'].avatar,
        image: 'https://images.unsplash.com/photo-1501959915551-4e8d30928e4f?w=500&h=700&fit=crop',
        hasViewed: false,
    },
];
export const mockShortcuts = [
    { id: 'shortcut-1', title: 'Friends', icon: 'Users' },
    { id: 'shortcut-2', title: 'Groups', icon: 'Users2' },
    { id: 'shortcut-3', title: 'Pages', icon: 'Flag' },
    { id: 'shortcut-4', title: 'Events', icon: 'Calendar' },
    { id: 'shortcut-5', title: 'Saved', icon: 'Bookmark' },
];
