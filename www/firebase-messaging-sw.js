// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/11.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
     apiKey: 'AIzaSyCM0WRq-Z8XJj3LWkIroTojQCo_zV-5Sro',
    authDomain: 'test-project-312e6.firebaseapp.com',
    projectId: 'test-project-312e6',
    storageBucket: 'test-project-312e6.firebasestorage.app',
    messagingSenderId: '885920585699',
    appId: '1:885920585699:web:2584210f6b36cbe28eb2d6',
    measurementId: 'G-251C5V69KD',
    vapidKey: 'BJ2oXnON4E-YiWWH3oTXwXO_ZX_pl7z5afcDC7cwyjlwuzbTXmsbgNlhG9FK3BddQdfO2VTBc3ePUlobcb13YOY',
});

const messaging = firebase.messaging();

// messaging.onBackgroundMessage(payload => {
//   console.log('[firebase-messaging-sw.js] Received background message', payload);
//   const notificationTitle = payload.notification.title;
//   const notificationOptions = {
//     body: payload.notification.body,
//     icon: '/assets/icons/icon-192x192.png'
//   };
//   self.registration.showNotification(notificationTitle, notificationOptions);
// });


// Get messaging instance

// Show notification when received in background
messaging.onBackgroundMessage(function(payload) {
  console.log('📩 Background message:', payload);

  self.registration.showNotification(
    payload.notification.title,
    {
      body: payload.notification.body,
      icon: '/assets/icon/favicon.png',
      data: payload.data   // 👈 pass data so click handler can use it
    }
  );
});

// Handle click event
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const url = event.notification.data?.route || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(windowClients => {
      // If already open, focus it
      for (let client of windowClients) {
        if (client.url.includes(url) && 'focus' in client) {
          return client.focus();
        }
      }
      // Else open new tab
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    })
  );
});