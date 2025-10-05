import { useEffect } from 'react';
import { useNotifications } from '../contexts/NotificationContext';
import { notificationApi } from '../api';

// This service handles push notifications
export const useNotificationService = () => {
  const { addNotification } = useNotifications();

  // Initialize push notifications
  useEffect(() => {
    const initializePush = async () => {
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        console.log('Push notifications not supported');
        return;
      }

      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          const registration = await navigator.serviceWorker.ready;
          const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: process.env.VITE_VAPID_PUBLIC_KEY
          });
          
          // Send subscription to server
          await notificationApi.subscribe(subscription);
          
          // Listen for push events
          navigator.serviceWorker.addEventListener('message', event => {
            if (event.data && event.data.type === 'NOTIFICATION') {
              addNotification(event.data.notification);
            }
          });
        }
      } catch (error) {
        console.error('Push notification setup failed:', error);
      }
    };

    initializePush();
  }, [addNotification]);

  return null;
};