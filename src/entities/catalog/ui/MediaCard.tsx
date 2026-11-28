import { useState, type ReactNode } from 'react';
import './media.css';
import { Link } from 'react-router-dom';
import { Icon } from '@/shared/ui';

export function MediaCard({
  title,
  image,
  fallbackImage,
  to,
  label,
  detail,
  actions,
}: {
  title: string;
  image?: string;
  fallbackImage?: string;
  to: string;
  label?: string;
  detail?: string;
  actions?: ReactNode;
}) {
  const [failedImage, setFailedImage] = useState<string>();
  const [failedFallback, setFailedFallback] = useState<string>();
  const src =
    image && image !== failedImage
      ? image
      : fallbackImage !== failedFallback
        ? fallbackImage
        : undefined;

  return (
    <article className="media-card">
      <Link className="media-card__link" to={to} aria-label={title}>
        <div className="media-card__art">
          <Icon name="film" size={28} />
          {src && (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => {
                if (src === image) setFailedImage(src);
                if (src === fallbackImage) setFailedFallback(src);
              }}
            />
          )}
          {label && <span className="media-card__tag">{label}</span>}
        </div>
        <div className="media-card__body">
          <div>
            <h3>{title}</h3>
            {detail && <p>{detail}</p>}
          </div>
          <span className="media-card__arrow">
            <Icon name="external" size={19} />
          </span>
        </div>
      </Link>
      {actions && <div className="media-card__actions">{actions}</div>}
    </article>
  );
}
