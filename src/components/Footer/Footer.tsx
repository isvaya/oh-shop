import './Footer.css';
import type { FC } from 'react';

export const FooterComponent: FC = () => {
  return (
    <>
      <footer>
        <div className="name-container">
          <h2>Tatyana Pavlyuchecko</h2>
          <h4>Frontend Developer</h4>
        </div>
        <div className="links-container">
          <a
            href="https://github.com/isvaya"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/public/git.png"
              alt="gitlogo"
              className="footer-logo"
            ></img>
          </a>
          <a
            href="https://t.me/isvaya"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/public/tg1.png"
              alt="tglogo"
              className="footer-logo"
            ></img>
          </a>
          <a
            href="https://discord.com/users/1179673823742787621"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/public/ds.png"
              alt="dslogo"
              className="footer-logo"
            ></img>
          </a>
        </div>
      </footer>
    </>
  );
};
