import React from 'react';
import clsx from 'clsx';
import {useWindowSize} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import ContentVisibility from '@theme/ContentVisibility';

function useDocTOC() {
  const {frontMatter, toc} = useDoc();
  const windowSize = useWindowSize();
  const hidden = frontMatter.hide_table_of_contents;
  const canRender = !hidden && toc.length > 0;
  const mobile = canRender ? <DocItemTOCMobile /> : undefined;
  const desktop =
    canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? (
      <DocItemTOCDesktop />
    ) : undefined;
  return { hidden, mobile, desktop };
}

export default function DocItemLayout({children}: {children: React.ReactNode}): JSX.Element {
  const docTOC = useDocTOC();
  const {metadata} = useDoc();
  const isHomePage = metadata.slug === '/';

  return (
    <div className="row">
      <div className={clsx('col', !docTOC.hidden && 'docItemCol')}>
        <ContentVisibility metadata={metadata} />
        <DocVersionBanner />
        <div className="docItemContainer">
          <article>
            <DocBreadcrumbs />
            <DocVersionBadge />
            {docTOC.mobile}
            <DocItemContent>{children}</DocItemContent>
            {!isHomePage && <DocItemFooter />}
          </article>
          <DocItemPaginator />
          {!isHomePage && (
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
          )}
        </div>
      </div>
      {docTOC.desktop && <div className="col col--3">{docTOC.desktop}</div>}
    </div>
  );
}
