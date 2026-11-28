import { useState } from 'react';
import './header.css';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { selectUser } from '@/entities/session';
import { DropdownProfile, SignInButton } from '@/features/auth';
import { SearchDialog } from '@/features/catalog-search';
import { paths } from '@/shared/config';
import { Brand, Icon } from '@/shared/ui';

const navigation = [
  { to: paths.home, label: 'Главная' },
  { to: paths.movies, label: 'Фильмы' },
  { to: paths.shows, label: 'Сериалы' },
];

export function SiteHeader() {
  const user = useSelector(selectUser);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Brand />

        <nav className="site-nav" aria-label="Основная навигация">
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === paths.home}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            className="header-search"
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Поиск"
          >
            <Icon name="search" size={20} />
            <span>Поиск</span>
          </button>
          {user.name ? (
            <DropdownProfile
              userName={user.name}
              userPic={user.pic ?? undefined}
            />
          ) : (
            <SignInButton header />
          )}
        </div>
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
