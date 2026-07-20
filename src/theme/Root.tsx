import type { ReactNode } from 'react';

export default function Root({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{`
        /* ── Announcement bar (kb-announcement from Home-Page.flmsp + Styles.css) ── */
        .kb-announcement {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          width: 100% !important;
          background: #011B4A !important;
          z-index: 100000 !important;
          height: 38px !important;
          box-sizing: border-box;
        }
        .kb-announcement__inner {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 8px;
          padding: 0 24px;
        }
        .kb-announcement__dot {
          color: #4CAF50;
          font-size: 18px;
          line-height: 1;
        }
        .kb-announcement__text {
          color: #FFFFFF;
          font-size: 15px;
          font-family: Lato, Inter, Arial, sans-serif;
        }
        .kb-announcement__text strong {
          font-weight: 600;
        }
        .kb-announcement__link {
          color: #FFFFFF;
          font-size: 15px;
          font-family: Lato, Inter, Arial, sans-serif;
          text-decoration: underline;
          white-space: nowrap;
        }
        .kb-announcement__link:hover {
          color: #A8D4FF;
        }

        /* ── White corporate nav (sa-navigation from Home-Page.flmsp + Styles.css) ── */
        .sa-corp-nav {
          position: fixed !important;
          top: 38px !important;
          left: 0 !important;
          right: 0 !important;
          width: 100% !important;
          background: #ffffff !important;
          height: 60px !important;
          z-index: 99999 !important;
          display: flex !important;
          align-items: center !important;
          border-bottom: 1px solid #E4E7EC !important;
          box-sizing: border-box !important;
        }
        .sa-corp-nav__inner {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .sa-corp-nav__logo img {
          height: 29px;
          width: auto;
          display: block;
        }
        .sa-corp-nav__links {
          display: flex;
          align-items: center;
          flex: 1;
          justify-content: center;
          gap: 28px;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .sa-corp-nav__links a {
          font-size: 16px;
          font-family: Lato, Inter, Arial, sans-serif;
          color: #101828 !important;
          text-decoration: none !important;
          white-space: nowrap;
        }
        .sa-corp-nav__links a:hover {
          color: #0B5CBF !important;
        }
        .sa-corp-nav__actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .sa-corp-nav__btn-outline {
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 14px;
          font-family: Lato, Inter, Arial, sans-serif;
          text-decoration: none !important;
          white-space: nowrap;
          color: #0B5CBF !important;
          background: #FFF;
          border: 1px solid #0B5CBF;
          line-height: 20px;
        }
        .sa-corp-nav__btn-fill {
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 14px;
          font-family: Lato, Inter, Arial, sans-serif;
          text-decoration: none !important;
          white-space: nowrap;
          color: #FFF !important;
          background: linear-gradient(to right, #2BC5EA, #0B5CBF);
          border: 1px solid #0B5CBF;
          line-height: 20px;
        }

        /* ── Offset Docusaurus content: 38px (announcement) + 60px (white nav) = 98px ── */
        #__docusaurus {
          padding-top: 98px !important;
        }

        /* ── Mobile: hide both custom bars, remove offset ── */
        @media (max-width: 996px) {
          .kb-announcement {
            display: none !important;
          }
          .sa-corp-nav {
            display: none !important;
          }
          #__docusaurus {
            padding-top: 0 !important;
          }
        }
      `}</style>

      {/* Announcement bar */}
      <div className="kb-announcement">
        <div className="kb-announcement__inner">
          <span className="kb-announcement__dot">•</span>
          <span className="kb-announcement__text">
            <strong>Welcome:</strong>&#160;Everything you need to manage phishing simulations and email security with PhishAway.
          </span>
        </div>
      </div>

      {/* White corporate nav */}
      <div className="sa-corp-nav">
        <div className="sa-corp-nav__inner">
          <a href="https://www.secureage.com/" target="_blank" rel="noreferrer" className="sa-corp-nav__logo">
            <img src="/img/SecureAge_Logo_Horizontal_RGB_182x29.png" alt="SecureAge" />
          </a>
          <ul className="sa-corp-nav__links">
            <li><a href="https://www.secureage.com/company" target="_blank" rel="noreferrer">Company</a></li>
            <li><a href="https://www.secureage.com/product-overview" target="_blank" rel="noreferrer">Products</a></li>
            <li><a href="https://www.secureage.com/resource-library" target="_blank" rel="noreferrer">Resources</a></li>
            <li><a href="https://www.secureage.com/partners-global" target="_blank" rel="noreferrer">Partners</a></li>
          </ul>
          <ul className="sa-corp-nav__actions">
            <li><a href="https://www.secureage.com/contact-us" target="_blank" rel="noreferrer" className="sa-corp-nav__btn-fill">Contact Us</a></li>
          </ul>
        </div>
      </div>

      {children}
    </>
  );
}
