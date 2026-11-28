import { useId, useState } from 'react';
import { Button, IconButton, Link, Sheet } from '@mui/joy';
import { Link as RouterLink, NavLink } from 'react-router-dom';
import { useAppSelector } from '../redux/hooks';
import { authWithGoogle, signOutGoogle } from '../redux/firebase/firebase';
import navLogo from '../assets/mznm_logo.webp';
import { PersonIcon } from './icons/person';
import { DropdownProfile } from './buttons/DropdownProfile';
import { HomeIcon } from './icons/home';

const navLinks = [
  { to: '/', label: 'Главная', icon: <HomeIcon /> },
  { to: '/movies', label: 'Фильмы' },
  { to: '/shows', label: 'Сериалы' },
];

export function MyNavbar() {
  const user = useAppSelector((state) => state.auth.user);
  const [expanded, setExpanded] = useState(false);
  const navigationId = useId();

  return (
    <Sheet
      component="nav"
      aria-label="Основная навигация"
      color="neutral"
      variant="solid"
      invertedColors
      className="tw:fixed tw:inset-x-0 tw:top-0 tw:z-40 tw:flex tw:flex-wrap tw:items-center tw:gap-x-3 tw:px-3 tw:py-1"
    >
      <div className="tw:min-[992px]:hidden">
        <IconButton
          aria-label="Открыть меню"
          aria-controls={navigationId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <span aria-hidden="true" className="tw:text-xl">
            ☰
          </span>
        </IconButton>
      </div>

      <Link
        component={RouterLink}
        to="/"
        color="neutral"
        underline="none"
        onClick={() => setExpanded(false)}
        sx={{ gap: 1, fontSize: 'lg', fontWeight: 'lg' }}
      >
        <img width={35} height={30} src={navLogo} alt="" />
        MZNM Studio
      </Link>

      <div
        id={navigationId}
        className={`tw:order-last tw:w-full tw:flex-col tw:gap-1 tw:pt-1 tw:min-[992px]:order-0 tw:min-[992px]:flex tw:min-[992px]:w-auto tw:min-[992px]:flex-row tw:min-[992px]:pt-0 ${expanded ? 'tw:flex' : 'tw:hidden'}`}
      >
        {navLinks.map(({ to, label, icon }) => (
          <Button
            key={to}
            component={NavLink}
            to={to}
            end
            variant="plain"
            color="neutral"
            aria-label={label}
            onClick={() => setExpanded(false)}
            sx={{
              '&[aria-current="page"]': { bgcolor: 'neutral.softActiveBg' },
            }}
          >
            {icon ?? label}
          </Button>
        ))}
      </div>

      <div className="tw:ml-auto">
        {user.name ? (
          <DropdownProfile
            userPic={user.pic ?? undefined}
            userName={user.name}
            signOut={signOutGoogle}
          />
        ) : (
          <IconButton
            color="neutral"
            aria-label="Войти через Google"
            onClick={authWithGoogle}
          >
            <PersonIcon />
          </IconButton>
        )}
      </div>
    </Sheet>
  );
}
