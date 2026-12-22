const cache = new Map();

/**
 * Preload and decode an image, keeping a persistent reference
 * so the browser never garbage-collects or delays painting it.
 */
export function preloadImage(src) {
  if (!src) return Promise.resolve();
  if (cache.has(src)) return cache.get(src).promise;

  const img = new Image();
  img.decoding = "sync";

  const promise = new Promise((resolve) => {
    const finish = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).finally(resolve);
      } else {
        resolve();
      }
    };

    img.onload = finish;
    img.onerror = resolve;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      finish();
    }
  });

  cache.set(src, { img, promise });
  return promise;
}

export function preloadImages(urls) {
  return Promise.all(urls.filter(Boolean).map(preloadImage));
}
