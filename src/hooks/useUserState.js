import { useState, useCallback, useEffect } from 'react';
import { mockUsers, mockPosts, mockNotifications } from '../mock/data';

const STORAGE_KEY = 'user_state';

export const useUserState = (currentUserId = 1) => {
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem(STORAGE_KEY)) || mockUsers);
  const [notifications, setNotifications] = useState(mockNotifications);

  // Persist users to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // Update user profile
  const updateUserProfile = useCallback((userId, updates) => {
    setUsers(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        ...updates
      }
    }));
  }, []);

  // Update user settings
  const updateUserSettings = useCallback((userId, settings) => {
    setUsers(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        settings: {
          ...prev[userId].settings,
          ...settings
        }
      }
    }));
  }, []);

  // Send friend request
  const sendFriendRequest = useCallback((fromUserId, toUserId) => {
    setUsers(prev => {
      const updated = { ...prev };
      if (!updated[fromUserId].sentRequests.includes(toUserId)) {
        updated[fromUserId].sentRequests = [...updated[fromUserId].sentRequests, toUserId];
      }
      if (!updated[toUserId].receivedRequests.includes(fromUserId)) {
        updated[toUserId].receivedRequests = [...updated[toUserId].receivedRequests, fromUserId];
      }
      return updated;
    });

    // Add notification
    setNotifications(prev => [...prev, {
      id: Date.now(),
      type: 'friend_request',
      fromUserId,
      toUserId,
      timestamp: new Date(),
      read: false
    }]);
  }, []);

  // Accept friend request
  const acceptFriendRequest = useCallback((userId, requestFromUserId) => {
    setUsers(prev => {
      const updated = { ...prev };
      // Add to friends list
      if (!updated[userId].friends.includes(requestFromUserId)) {
        updated[userId].friends = [...updated[userId].friends, requestFromUserId];
      }
      if (!updated[requestFromUserId].friends.includes(userId)) {
        updated[requestFromUserId].friends = [...updated[requestFromUserId].friends, userId];
      }
      // Remove from requests
      updated[userId].receivedRequests = updated[userId].receivedRequests.filter(id => id !== requestFromUserId);
      updated[requestFromUserId].sentRequests = updated[requestFromUserId].sentRequests.filter(id => id !== userId);
      return updated;
    });
  }, []);

  // Reject/Cancel friend request
  const rejectFriendRequest = useCallback((userId, requestFromUserId) => {
    setUsers(prev => {
      const updated = { ...prev };
      updated[userId].receivedRequests = updated[userId].receivedRequests.filter(id => id !== requestFromUserId);
      updated[requestFromUserId].sentRequests = updated[requestFromUserId].sentRequests.filter(id => id !== userId);
      return updated;
    });
  }, []);

  // Remove friend
  const removeFriend = useCallback((userId, friendId) => {
    setUsers(prev => {
      const updated = { ...prev };
      updated[userId].friends = updated[userId].friends.filter(id => id !== friendId);
      updated[friendId].friends = updated[friendId].friends.filter(id => id !== userId);
      return updated;
    });
  }, []);

  // Get friend status between two users
  const getFriendStatus = useCallback((userId1, userId2) => {
    if (userId1 === userId2) return 'self';
    
    const user1 = users[userId1];
    const user2 = users[userId2];

    if (!user1 || !user2) return 'none';

    if (user1.friends.includes(userId2)) return 'friends';
    if (user1.sentRequests.includes(userId2)) return 'request_sent';
    if (user1.receivedRequests.includes(userId2)) return 'request_received';
    return 'none';
  }, [users]);

  // Get mutual friends
  const getMutualFriends = useCallback((userId1, userId2) => {
    const user1Friends = new Set(users[userId1]?.friends || []);
    const user2Friends = users[userId2]?.friends || [];
    return user2Friends.filter(id => user1Friends.has(id) && id !== userId1);
  }, [users]);

  // Like a post
  const likePost = useCallback((postId, userId) => {
    // This would update mock posts - for now it's handled in component level
    // In a real app, this would persist
  }, []);

  // Add comment to post
  const addComment = useCallback((postId, userId, text) => {
    // This would update mock posts
  }, []);

  // Mark notification as read
  const markNotificationAsRead = useCallback((notificationId) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  }, []);

  // Get unread notifications count
  const getUnreadCount = useCallback(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  return {
    users,
    notifications,
    updateUserProfile,
    updateUserSettings,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
    getFriendStatus,
    getMutualFriends,
    likePost,
    addComment,
    markNotificationAsRead,
    getUnreadCount
  };
};
