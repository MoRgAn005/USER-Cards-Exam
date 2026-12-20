import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { Button, Input, Form, Pagination } from '@/shared/ui';
import { UserCard, UserDetails } from '@/entities/user';

const API_URL = 'https://randomuser.me/api/?results=100';
const PAGE_SIZE = 10;

export default function UsersPage() {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('');
  const [country, setCountry] = useState('');
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('API error');
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.results)) throw new Error('Invalid response');
        if (!controller.signal.aborted) setUsers(data.results);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const countries = [...new Set(users.map((user) => user.location.country))].sort();

  const filtered = users.filter((user) => {
    const fullName = user.name.first + ' ' + user.name.last;
    const matchesSearch = (fullName + ' ' + user.email)
      .toLowerCase().includes(search.toLowerCase());
    const matchesGender = !gender || user.gender === gender;
    const matchesCountry = !country || user.location.country === country;

    return matchesSearch && matchesGender && matchesCountry;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSearch() {
    setSearch(input.trim());
    setPage(1);
  }

  function resetFilters() {
    setInput('');
    setSearch('');
    setGender('');
    setCountry('');
    setPage(1);
  }

  if (loading) return <p role="status">{t('loading')}</p>;
  if (error) return <p role="alert">{t('users.error')}</p>;

  return (
    <>
      <h1>{t('users.title')}</h1>

      <Form onSubmit={handleSearch}>
        <Input
          id="user-search"
          label={t('users.search')}
          icon={Search}
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />

        <div className="ui-field">
          <label htmlFor="gender">{t('users.gender')}</label>
          <select
            id="gender"
            className="ui-input"
            value={gender}
            onChange={(event) => {
              setGender(event.target.value);
              setPage(1);
            }}
          >
            <option value="">{t('users.any')}</option>
            <option value="male">{t('users.male')}</option>
            <option value="female">{t('users.female')}</option>
          </select>
        </div>

        <div className="ui-field">
          <label htmlFor="country">{t('users.country')}</label>
          <select
            id="country"
            className="ui-input"
            value={country}
            onChange={(event) => {
              setCountry(event.target.value);
              setPage(1);
            }}
          >
            <option value="">{t('users.any')}</option>
            {countries.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>

        <Button type="submit">{t('find')}</Button>
        <Button variant="secondary" onClick={resetFilters}>{t('reset')}</Button>
      </Form>

      <p>{t('users.total', { count: filtered.length })}</p>

      <div className="user-grid">
        {visible.map((user) => (
          <UserCard key={user.login.uuid} user={user} onDetails={setSelectedUser} />
        ))}
      </div>

      {filtered.length === 0 && <p>{t('users.empty')}</p>}

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={setPage}
        previousLabel={t('previous')}
        nextLabel={t('next')}
      />

      {selectedUser && (
        <UserDetails user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </>
  );
}