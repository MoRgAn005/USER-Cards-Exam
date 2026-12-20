import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function Header() {
  const { t, i18n } = useTranslation();

  function changeLanguage(event) {
    const language = event.target.value;
    i18n.changeLanguage(language);
    localStorage.setItem('language', language);
  }

  return (
    <header className="header">
      <strong>UI Kit</strong>
      <nav className="menu">
        <NavLink to="/" end>{t('users.title')}</NavLink>
      </nav>
      <label className="language">
        <Globe size={16} aria-hidden="true" />
        <select aria-label={t('language')} value={i18n.language} onChange={changeLanguage}>
          <option value="ru">Русский</option>
          <option value="en">English</option>
        </select>
      </label>
    </header>
  );
}