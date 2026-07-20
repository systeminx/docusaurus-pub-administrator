import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function NotFound(): JSX.Element {
  return (
    <Layout title="Error — Page Not Found">
      <div style={{fontFamily: 'Lato, Arial, sans-serif'}}>
        {/* Main error content */}
        <div style={{
          minHeight: '50vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 24px 32px',
        }}>
          <div style={{
            maxWidth: '560px',
            width: '100%',
            textAlign: 'center',
          }}>
            <div style={{
              fontSize: '96px',
              fontWeight: 700,
              color: '#011B4A',
              lineHeight: 1,
              marginBottom: '16px',
            }}>
              404
            </div>

            <h1 style={{
              fontSize: '28px',
              fontWeight: 700,
              color: '#011B4A',
              marginBottom: '12px',
            }}>
              Error
            </h1>

            <p style={{
              fontSize: '16px',
              color: '#475467',
              marginBottom: '32px',
              lineHeight: 1.6,
            }}>
              The page you're looking for doesn't exist or may have been moved.
              Try going back to the home page or searching for what you need.
            </p>

            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <Link
                to="/"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#011B4A',
                  color: '#ffffff',
                  padding: '10px 24px',
                  borderRadius: '6px',
                  fontWeight: 600,
                  fontSize: '15px',
                  textDecoration: 'none',
                }}
              >
                Go to Home
              </Link>
              <Link
                to="/getting-started/access-phishaway"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#ffffff',
                  color: '#011B4A',
                  padding: '10px 24px',
                  borderRadius: '6px',
                  fontWeight: 600,
                  fontSize: '15px',
                  textDecoration: 'none',
                  border: '1px solid #011B4A',
                }}
              >
                Getting Started
              </Link>
            </div>
          </div>
        </div>

        {/* Support banner */}
        <div className="support-banner">
          <span className="support-banner__pill">Support</span>
          <div className="support-banner__row">
            <div>
              <h3 className="support-banner__heading">We're Here to Help</h3>
              <p className="support-banner__subtext">
                Have a question or need assistance? Our support team is ready to help you.
              </p>
              <a
                href="https://www.secureage.com/contact-us"
                className="support-banner__btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open a Service Request
              </a>
            </div>
          </div>
          <p className="support-banner__note">
            To report inaccurate or missing content, email{' '}
            <a href="mailto:docs@secureage.com">docs@secureage.com</a>
          </p>
        </div>
      </div>
    </Layout>
  );
}
