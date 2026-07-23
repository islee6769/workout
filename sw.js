/* ============================================================
   서비스워커 — 오프라인에서도 앱이 열리게 합니다.

   ★ 앱 내용을 고친 뒤에는 아래 VERSION 숫자를 반드시 올리세요.
     올리지 않으면 휴대폰이 예전 화면을 계속 보여줍니다.
   ============================================================ */
const VERSION = 'v1';
const CACHE   = 'workout-' + VERSION;

const FILES = [
  './',
  './index.html',
  './data.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

/* 설치 — 파일을 미리 받아둡니다 */
self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())
  );
});

/* 활성화 — 예전 버전 캐시를 지웁니다 */
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* 요청 처리 — 네트워크를 먼저 시도하고, 안 되면 캐시를 씁니다.
   (수정 사항이 빨리 반영되도록 network-first 로 두었습니다)      */
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(function(res){
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{});
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

/* 푸시 알림 — 2단계에서 서버를 붙이면 이 부분이 동작합니다 */
self.addEventListener('push', function(e){
  let d = { title: '운동 시간입니다', body: '오늘 운동을 시작할 시간입니다.' };
  try { if (e.data) d = Object.assign(d, e.data.json()); } catch(err){}
  e.waitUntil(self.registration.showNotification(d.title, {
    body: d.body,
    icon: './icon-192.png',
    badge: './icon-192.png',
    vibrate: [200, 100, 200, 100, 200],
    tag: 'workout-reminder',
    requireInteraction: true
  }));
});

/* 알림을 누르면 앱을 엽니다 */
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type:'window', includeUncontrolled:true }).then(function(list){
      for (const c of list) if ('focus' in c) return c.focus();
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
    })
  );
});
