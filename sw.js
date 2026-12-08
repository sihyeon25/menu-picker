// 서비스 워커: 홈 화면에서 앱처럼 열리게 하고, 인터넷이 약해도 마지막으로 본 화면을 보여 준다.
// 항상 인터넷에서 새 파일을 먼저 받고(그래서 업데이트가 바로 보인다), 못 받을 때만 저장해 둔 파일을 쓴다.
// 서버(Firebase)와 지도(Kakao) 같은 다른 사이트 요청은 건드리지 않는다.
const CACHE = "menu-picker-v1";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./")))
  );
});
