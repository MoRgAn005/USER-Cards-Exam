import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, YandexMap } from '@/shared/ui';

const MAP_KEY = import.meta.env.VITE_YANDEX_MAPS_KEY || '';

export default function UserDetails({ user, onClose }) {
  const { t, i18n } = useTranslation();
  const coordinates = useMemo(() => [
    Number(user.location.coordinates.latitude),
    Number(user.location.coordinates.longitude),
  ], [user]);

  function formatDate(date) {
    return new Date(date).toLocaleDateString(i18n.language);
  }

  return (
    <Modal
      title={user.name.first + ' ' + user.name.last}
      closeLabel={t('close')}
      onClose={onClose}
    >
      <div className="user-details">
        <img src={user.picture.large} alt={user.name.first} />
        <p>{t('users.gender')}: {t('users.' + user.gender)}</p>
        <p>{t('users.age')}: {user.dob.age}</p>
        <p>{t('users.birthDate')}: {formatDate(user.dob.date)}</p>
        <p>Email: {user.email}</p>
        <p>{t('users.phone')}: {user.phone}</p>
        <p>{t('users.country')}: {user.location.country}</p>
        <p>{t('users.city')}: {user.location.city}</p>
        <p>{t('address')}: {user.location.street.name} {user.location.street.number}</p>
        <p>{t('users.registered')}: {formatDate(user.registered.date)}</p>
        <p>{t('users.coordinates')}: {coordinates.join(', ')}</p>

        <YandexMap
          apiKey={MAP_KEY}
          language={i18n.language}
          center={coordinates}
          messages={{
            noKey: t('mapKey'),
            loading: t('loading'),
            error: t('mapError'),
            label: t('mapLabel'),
          }}
        />
      </div>
    </Modal>
  );
}
