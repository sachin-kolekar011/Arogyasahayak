import { useState, useEffect, useCallback } from 'react';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulate fetching notifications
  const fetchNotifications = useCallback(async () => {
    try {
      setLoading(true);
      // In a real app, this would fetch notifications from a backend API
      const response = await new Promise(resolve => setTimeout(() => {
        resolve({
          data: [
            { id: 1, message: 'New medical record added by Dr. Smith.', read: false, timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() },
            { id: 2, message: 'Your family member John Doe viewed your status.', read: false, timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
            { id: 3, message: 'Time to take your Amoxicillin dose!', read: true, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 4, message: 'Appointment reminder: Dr. Jane for 2 PM tomorrow.', read: true, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
          ],
          success: true
        });
      }, 1000));

      if (response.success) {
        setNotifications(response.data);
      } else {
        setError('Failed to load notifications.');
      }
    } catch (err) {
      console.error('Error fetching notifications:', err);
      setError('An error occurred while fetching notifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
    // Set up polling for new notifications (e.g., every 5 minutes)
    const interval = setInterval(fetchNotifications, 5 * 60 * 1000); // Poll every 5 minutes
    return () => clearInterval(interval); // Cleanup on unmount
  }, [fetchNotifications]);

  const markAsRead = useCallback(async (id) => {
    try {
      // Simulate API call to mark as read
      await new Promise(resolve => setTimeout(resolve, 300));
      setNotifications(prev =>
        prev.map(notif => (notif.id === id ? { ...notif, read: true } : notif))
      );
    } catch (err) {
      console.error('Error marking notification as read:', err);
      setError('Failed to mark notification as read.');
    }
  }, []);

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return {
    notifications,
    loading,
    error,
    unreadCount,
    markAsRead,
    fetchNotifications, // Expose for manual refetching if needed
  };
};