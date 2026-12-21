import { useState, useEffect, useMemo } from 'react';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Select } from './components/Select';
import { Modal } from './components/Modal';
import { Pagination } from './components/Pagination';
import { Avatar } from './components/Avatar';
import { Icon } from './components/Icon';
import { Form } from './components/Form';
import { ThemeToggle } from './components/ThemeToggle';
import { Spinner } from './components/Spinner';
import { UserCard } from './components/UserCard';
import { fetchLocalUsers } from './api/usersApi';
import { formatAge } from './utils/mapUser';

export function App() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [viewMode, setViewMode] = useState('grid')

  const [draftFilters, setDraftFilters] = useState({
    search: '',
    gender: 'Все',
    country: 'Все страны',
    age: 'Любой возраст'
  })
  const [appliedFilters, setAppliedFilters] = useState(draftFilters)

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState('12')

  const [selectedUserId, setSelectedUserId] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ name: '', email: '', phone: '', city: '' })

  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchLocalUsers()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [reloadKey])

const countryOptions = useMemo(() => {
  const uniqueCountries = [...new Set(users.map((u) => u.country))].sort()
  return ['Все страны',  ...uniqueCountries]
}, [users])

const filteredUsers = useMemo(() => {
  const result = users.filter((u) => {
    const q = appliedFilters.search.toLowerCase().trim();
    const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    const matchGender = appliedFilters.gender === 'Все' || u.gender === appliedFilters.gender
    const matchCountry = appliedFilters.country === 'Все страны' || u.country === appliedFilters.country

    let matchAge = true
    if (appliedFilters.age === '18–30 лет') matchAge = u.age >= 18 && u.age <= 30
    if (appliedFilters.age === '30–45 лет') matchAge = u.age >= 31 && u.age <= 45
    if (appliedFilters.age === '45+ лет') matchAge = u.age >= 46

    return matchSearch && matchGender && matchCountry && matchAge
  })
  return result

}, [users, appliedFilters])
  
const numericPageSize = Number(pageSize)
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / numericPageSize));
  const paginatedUsers = filteredUsers.slice(
  (currentPage - 1) * numericPageSize,
  currentPage * numericPageSize
  )

const handleApplyFilters = () => {
  setAppliedFilters(draftFilters), 
  setCurrentPage(1)
}

const handleResetFilters = () => {
    const initial = { search: '', gender: 'Все', country: 'Все страны', age: 'Любой возраст' }
    setDraftFilters(initial)
    setAppliedFilters(initial)
    setCurrentPage(1)
}

const openUserModal = (user) => {
  setSelectedUserId(user.id)
    setIsEditing(false)
    setEditForm({ name: user.name, email: user.email, phone: user.phone, city: user.city })
}

const saveUserChanges = () => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === selectedUserId
          ? { ...u, name: editForm.name, email: editForm.email, phone: editForm.phone, city: editForm.city }
          : u
      )
    );
    setIsEditing(false)
  };

  const selectedUser = users.find((u) => u.id === selectedUserId) || null

  return (
 <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Icon name="Users" size={24} />
          <span>Users</span>
        </div>

        <Button variant="primary" onClick={() => setCurrentPage(1)}>
          <Icon name="Users" size={16} /> Все пользователи
        </Button>

        <div className="counter-box">
          Найдено: <strong>{filteredUsers.length}</strong> пользователей
        </div>
      </aside>

      <main className="main-content">
        <header className="page-header">
          <h1>Пользователи</h1>
          <ThemeToggle />
        </header>

        <section className="filters-bar">
          <Input
            placeholder="Поиск"
            value={draftFilters.search}
            onChange={(e) => setDraftFilters({ ...draftFilters, search: e.target.value })}
          />

          <Select
            options={['Все', 'Мужской', 'Женский']}
            value={draftFilters.gender}
            onChange={(e) => setDraftFilters({ ...draftFilters, gender: e.target.value })}
          />

          <Select
            options={countryOptions}
            value={draftFilters.country}
            onChange={(e) => setDraftFilters({ ...draftFilters, country: e.target.value })}
          />

          <Select
            options={['Любой возраст', '18-30 лет', '30-45 лет', '45+ лет']}
            value={draftFilters.age}
            onChange={(e) => setDraftFilters({ ...draftFilters, age: e.target.value })}
          />

          <Button variant="secondary" onClick={handleResetFilters}>
            Сбросить
          </Button>
          <Button variant="primary" onClick={handleApplyFilters}>
            Применить
          </Button>
        </section>

        <div className="toolbar-row">
          <div className="row">
            <Select
              label="Показывать:"
              options={['12', '24', '48']}
              value={pageSize}
              onChange={(e) => { setPageSize(e.target.value); setCurrentPage(1); }}
            />
          </div>

          <div className="view-toggles">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'secondary'}
              onClick={() => setViewMode('grid')}
              title="Карточки"
            >
              <Icon name="LayoutGrid" size={16} />
            </Button>
            <Button
              variant={viewMode === 'table' ? 'primary' : 'secondary'}
              onClick={() => setViewMode('table')}
              title="Таблица"
            >
              <Icon name="List" size={16} />
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="center-box">
            <Spinner />
          </div>
        ) : error ? (
          <div className="center-box">
            <p>{error}</p>
            <Button variant="primary" onClick={() => setReloadKey((k) => k + 1)}>Повторить</Button>
          </div>
        ) : paginatedUsers.length === 0 ? (
          <div className="center-box">
            <p>Пользователи не найдены</p>
            <Button variant="secondary" onClick={handleResetFilters}>Сбросить фильтры</Button>
          </div>
        ) : (
          <>
            {viewMode === 'grid' && (
              <div className="cards-grid">
                {paginatedUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    avatar={user.avatar}
                    name={user.name}
                    gender={user.genderShort}
                    age={formatAge(user.age)}
                    location={`${user.country}, ${user.city}`}
                    email={user.email}
                    onClick={() => openUserModal(user)}
                  />
                ))}
              </div>
            )}

            {viewMode === 'table' && (
              <div className="users-table-wrap">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>Пользователь</th>
                      <th>Пол и возраст</th>
                      <th>Локация</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user) => (
                      <tr key={user.id} onClick={() => openUserModal(user)}>
                        <td>
                          <div className="row">
                            <Avatar src={user.avatar} name={user.name} />
                            <strong>{user.name}</strong>
                          </div>
                        </td>
                        <td>{user.genderShort} {formatAge(user.age)}</td>
                        <td>{user.country}, {user.city}</td>
                        <td>{user.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}

        <Modal
          isOpen={!!selectedUser}
          onClose={() => setSelectedUserId(null)}
          title={selectedUser?.name}
        >
          {selectedUser && (
            <div>
              {isEditing ? (
                <Form onSubmit={saveUserChanges}>
                  <Input
                    label="Имя и фамилия"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    required
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  />
                  <Input
                    label="Телефон"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  />
                  <Input
                    label="Город"
                    value={editForm.city}
                    onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                  />
                  <div className="profile-modal-actions">
                    <Button variant="secondary" type="button" onClick={() => setIsEditing(false)}>
                      Отмена
                    </Button>
                    <Button variant="primary" type="submit">
                      Сохранить
                    </Button>
                  </div>
                </Form>
              ) : (
                <>
                  <div className="profile-modal-body">
                    <img
                      src={selectedUser.avatar}
                      alt={selectedUser.name}
                      className="profile-modal-photo"
                    />
                    <div className="profile-modal-details">
                      <p><strong>{selectedUser.genderShort} • {formatAge(selectedUser.age)}</strong></p>
                      <p><Icon name="Mail" size={16} /> {selectedUser.email}</p>
                      <p><Icon name="Phone" size={16} /> {selectedUser.phone}</p>
                      <p><Icon name="Smartphone" size={16} /> {selectedUser.cell}</p>
                      <p><Icon name="MapPin" size={16} /> {selectedUser.address}</p>
                      <p><Icon name="Calendar" size={16} /> Дата регистрации: {selectedUser.regDate}</p>
                    </div>
                  </div>

                  <div className="profile-modal-actions">
                    <Button variant="secondary" onClick={() => setIsEditing(true)}>
                      <Icon name="Pencil" size={16} /> Редактировать
                    </Button>
                    <Button variant="primary" onClick={() => setSelectedUserId(null)}>
                      Закрыть
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </Modal>
      </main>
    </div>
  );
}

export default App