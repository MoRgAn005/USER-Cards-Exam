import { useTranslation } from 'react-i18next';
import { Info } from 'lucide-react';
import { Button } from '@/shared/ui';
import './UserCard.css';

export default function UserCard({ user, onDetails }) {
  const { t } = useTranslation();

  return (
    <article className="user-card">
      <img src={user.picture.large} alt={user.name.first} />
      <h3>{user.name.first} {user.name.last}</h3>
      <p>{t('users.age')}: {user.dob.age}</p>
      <p>{t('users.gender')}: {t('users.' + user.gender)}</p>
      <p>{t('users.country')}: {user.location.country}</p>
      <p>{t('users.city')}: {user.location.city}</p>
      <p>{user.email}</p>
      <Button variant="secondary" icon={Info} onClick={() => onDetails(user)}>
        {t('details')}
      </Button>
    </article>
  );
}
