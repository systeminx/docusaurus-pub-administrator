import React from 'react';
import Link from '@docusaurus/Link';

export default function NotFoundContent(): JSX.Element {
  return (
    <div style={{
      fontFamily: 'Lato, Arial, sans-serif',
      maxWidth: '680px',
      margin: '0 auto',
      padding: '64px 24px 80px',
    }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: 700,
        color: '#011B4A',
        marginBottom: '12px',
      }}>
        Page Not Found
      </h1>

      <p style={{
        fontSize: '16px',
        color: '#475467',
        marginBottom: '48px',
        lineHeight: 1.6,
      }}>
        We could not find what you were looking for.
      </p>

      <h3 style={{fontSize: '20px', fontWeight: 700, color: '#011B4A', marginBottom: '8px'}}>
        We're Here to Help
      </h3>
      <p style={{fontSize: '15px', color: '#475467', marginBottom: '20px', lineHeight: 1.6}}>
        Have a question or need assistance? Our support team is ready to help you.
      </p>
      <a
        href="https://www.secureage.com/contact-us"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          backgroundColor: '#011B4A',
          color: '#ffffff',
          padding: '10px 24px',
          borderRadius: '6px',
          fontWeight: 600,
          fontSize: '15px',
          textDecoration: 'none',
          marginBottom: '32px',
        }}
      >
        Open a Service Request
      </a>
      <p style={{fontSize: '13px', color: '#667085'}}>
        To report inaccurate or missing content, email{' '}
        <a href="mailto:docs@secureage.com" style={{color: '#1a5fa8'}}>docs@secureage.com</a>
      </p>
    </div>
  );
}
