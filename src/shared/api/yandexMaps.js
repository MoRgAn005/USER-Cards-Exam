const requests = new Map();

export function loadYandexMaps(apiKey, language) {
  const lang = language === 'ru' ? 'ru_RU' : 'en_RU';
  const namespace = 'uiKitYmaps' + (language === 'ru' ? 'Ru' : 'En');

  if (requests.has(lang)) return requests.get(lang);

  const promise = new Promise((resolve, reject) => {
    const params = new URLSearchParams({ apikey: apiKey, lang, ns: namespace });
    const script = document.createElement('script');
    script.src = 'https://api-maps.yandex.ru/2.1/?' + params;
    script.async = true;

    const timeout = setTimeout(() => fail(new Error('Map loading timeout')), 15000);

    function fail(error) {
      clearTimeout(timeout);
      script.remove();
      reject(error);
    }

    script.onerror = () => fail(new Error('Yandex Maps script error'));
    script.onload = () => {
      const maps = window[namespace];
      if (!maps) {
        fail(new Error('Yandex Maps API unavailable'));
        return;
      }

      maps.ready(() => {
        clearTimeout(timeout);
        resolve(maps);
      }, fail);
    };

    document.head.appendChild(script);
  });

  requests.set(lang, promise);
  promise.catch(() => requests.delete(lang));
  return promise;
}
