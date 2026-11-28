import { Link } from 'react-router-dom';
import './hero.css';
import { CatalogBrowser } from '@/widgets/catalog-browser';
import { heroArtwork } from '@/shared/assets';
import { paths } from '@/shared/config';
import { Icon } from '@/shared/ui';

export function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <img
          className="hero__art"
          src={heroArtwork}
          alt=""
          fetchPriority="high"
        />
        <div className="hero__shade" />
        <div className="hero__content">
          <span className="hero__eyebrow">
            <span /> Независимая озвучка
          </span>
          <p>Фильмы и сериалы в авторском переводе и озвучке MZNM Studio.</p>
          <div className="hero__actions">
            <a className="action action--lime" href="#catalog">
              <Icon name="play" size={19} /> Смотреть каталог
            </a>
            <Link className="action action--glass" to={paths.shows}>
              Сериалы <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
        <span className="hero__caption">На игле · 1996</span>
      </section>
      <CatalogBrowser />
    </>
  );
}
