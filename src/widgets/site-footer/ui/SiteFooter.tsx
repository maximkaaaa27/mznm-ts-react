import './footer.css';
import { Brand, VkLogo } from '@/shared/ui';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <Brand compact />
        <p>© {new Date().getFullYear()} MZNM Studio</p>
        <a
          className="social-link"
          href="https://vk.com/mznm.studio"
          aria-label="MZNM Studio во ВКонтакте"
        >
          <VkLogo />
        </a>
      </div>
    </footer>
  );
}
