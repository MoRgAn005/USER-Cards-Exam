import { useEffect, useRef, useState } from 'react';
import { loadYandexMaps } from '../api/yandexMaps.js';

export default function YandexMap({ apiKey, language = 'ru', center, position, messages }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!apiKey) return;

    let active = true;
    setStatus('loading');

    loadYandexMaps(apiKey, language).then((maps) => {
      if (!active) return;

      mapRef.current = new maps.Map(containerRef.current, {
        center,
        zoom: 12,
        controls: ['zoomControl'],
      });

      markerRef.current = new maps.Placemark(center);
      mapRef.current.geoObjects.add(markerRef.current);
      setStatus('ready');
    }).catch(() => {
      if (active) setStatus('error');
    });

    return () => {
      active = false;
      mapRef.current?.destroy();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [apiKey, language, center]);

  useEffect(() => {
    if (status !== 'ready' || !position || !mapRef.current) return;
    markerRef.current.geometry.setCoordinates(position);
    mapRef.current.setCenter(position, 15);
  }, [status, position]);

  if (!apiKey) return <p className="ui-notice">{messages.noKey}</p>;

  return (
    <>
      {status === 'loading' && <p role="status">{messages.loading}</p>}
      {status === 'error' && <p role="alert" className="ui-error">{messages.error}</p>}
      <div className="ui-map" ref={containerRef} aria-label={messages.label} />
    </>
  );
}
