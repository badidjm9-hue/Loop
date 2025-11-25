// ===== VIBE APP SERVICE WORKER =====
// Version 1.0.0
const CACHE_NAME = 'vibe-app-v1.0.0';
const RUNTIME_CACHE = 'vibe-runtime-v1.0.0';

// ===== RESOURCES TO CACHE =====
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/styles/main.css',
  '/scripts/app.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap'
];

// ===== INSTALL EVENT =====
self.addEventListener('install', (event) => {
  console.log('[ServiceWorker] Install');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[ServiceWorker] Pre-caching offline page');
        return cache.addAll(PRECACHE_URLS);
      })
      .then(() => {
        console.log('[ServiceWorker] Install completed');
        // Force activation of new service worker
        return self.skipWaiting();
      })
  );
});

// ===== ACTIVATE EVENT =====
self.addEventListener('activate', (event) => {
  console.log('[ServiceWorker] Activate');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            console.log('[ServiceWorker] Removing old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('[ServiceWorker] Activate completed');
      // Take control of all pages immediately
      return self.clients.claim();
    })
  );
});

// ===== FETCH EVENT =====
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip cross-origin requests and chrome-extension requests
  if (!url.origin.includes(self.location.origin) || url.protocol === 'chrome-extension:') {
    return;
  }
  
  // Handle different types of requests
  if (request.method === 'GET') {
    event.respondWith(
      caches.match(request)
        .then((cachedResponse) => {
          // Return cached version if available
          if (cachedResponse) {
            console.log('[ServiceWorker] Serving from cache:', request.url);
            return cachedResponse;
          }
          
          // Otherwise, fetch from network
          return fetch(request).then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // Clone the response
            const responseToCache = response.clone();
            
            // Cache the response for future use
            caches.open(RUNTIME_CACHE)
              .then((cache) => {
                cache.put(request, responseToCache);
              });
            
            return response;
          }).catch((error) => {
            console.log('[ServiceWorker] Fetch failed:', error);
            
            // Return offline fallback for navigation requests
            if (request.mode === 'navigate') {
              return caches.match('/index.html');
            }
            
            // Return offline fallback for other requests
            return new Response('المحتوى غير متاح حالياً', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: new Headers({
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'no-cache'
              })
            });
          });
        })
    );
  }
});

// ===== PUSH NOTIFICATIONS =====
self.addEventListener('push', (event) => {
  console.log('[ServiceWorker] Push received');
  
  const options = {
    body: event.data ? event.data.text() : 'لديك إشعار جديد!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'view',
        title: 'عرض',
        icon: '/icons/view-action.png'
      },
      {
        action: 'close',
        title: 'إغلاق',
        icon: '/icons/close-action.png'
      }
    ],
    requireInteraction: false,
    silent: false,
    tag: 'vibe-notification'
  };
  
  event.waitUntil(
    self.registration.showNotification('هاوليك', options)
  );
});

// ===== NOTIFICATION CLICK =====
self.addEventListener('notificationclick', (event) => {
  console.log('[ServiceWorker] Notification click received');
  
  event.notification.close();
  
  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow('/')
    );
  } else if (event.action === 'close') {
    // Just close the notification
    return;
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// ===== BACKGROUND SYNC =====
self.addEventListener('sync', (event) => {
  console.log('[ServiceWorker] Background sync:', event.tag);
  
  if (event.tag === 'background-upload') {
    event.waitUntil(
      // Handle background upload of videos
      handleBackgroundUpload()
    );
  }
});

async function handleBackgroundUpload() {
  try {
    // Get pending uploads from IndexedDB
    const pendingUploads = await getPendingUploads();
    
    for (const upload of pendingUploads) {
      try {
        // Upload video to server
        const formData = new FormData();
        formData.append('video', upload.file);
        formData.append('description', upload.description);
        formData.append('hashtags', JSON.stringify(upload.hashtags));
        
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        });
        
        if (response.ok) {
          // Remove from pending uploads
          await removePendingUpload(upload.id);
          console.log('[ServiceWorker] Upload completed:', upload.id);
        }
      } catch (error) {
        console.error('[ServiceWorker] Upload failed:', error);
      }
    }
  } catch (error) {
    console.error('[ServiceWorker] Background sync failed:', error);
  }
}

// ===== CACHE MANAGEMENT =====
async function getPendingUploads() {
  // This would typically use IndexedDB
  // For now, return empty array
  return [];
}

async function removePendingUpload(id) {
  // This would typically remove from IndexedDB
  console.log('[ServiceWorker] Removing pending upload:', id);
}

// ===== MESSAGE HANDLING =====
self.addEventListener('message', (event) => {
  console.log('[ServiceWorker] Message received:', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
  
  if (event.data && event.data.type === 'CACHE_VIDEO') {
    event.waitUntil(
      cacheVideo(event.data.videoUrl)
    );
  }
});

async function cacheVideo(videoUrl) {
  try {
    const cache = await caches.open(RUNTIME_CACHE);
    const response = await fetch(videoUrl);
    await cache.put(videoUrl, response);
    console.log('[ServiceWorker] Video cached:', videoUrl);
  } catch (error) {
    console.error('[ServiceWorker] Failed to cache video:', error);
  }
}

// ===== ERROR HANDLING =====
self.addEventListener('error', (event) => {
  console.error('[ServiceWorker] Error:', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
  console.error('[ServiceWorker] Unhandled promise rejection:', event.reason);
});

// ===== PERFORMANCE MONITORING =====
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'MEASURE_PERFORMANCE') {
    const start = performance.now();
    
    event.waitUntil(
      new Promise((resolve) => {
        setTimeout(() => {
          const end = performance.now();
          const duration = end - start;
          event.ports[0].postMessage({ 
            duration,
            timestamp: Date.now()
          });
          resolve();
        }, 100);
      })
    );
  }
});

console.log('[ServiceWorker] هاوليك App Service Worker loaded successfully');