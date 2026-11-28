import { Link } from 'react-router-dom';
import { paths } from '@/shared/config';
import { Icon } from './Icon';

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to={paths.home} className="brand" aria-label="MZNM Studio, главная">
      <span className="brand__mark">
        <Icon name="play" size={compact ? 20 : 23} />
      </span>
      <span>
        MZNM<span className="brand__suffix"> STUDIO</span>
      </span>
    </Link>
  );
}
