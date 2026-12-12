import React from 'react';
import {useLocation} from '@docusaurus/router';
import type {Props} from '@theme/BlogLayout';
import Layout from '@theme/Layout';

export default function BlogLayout({children}: Props) {
  const {pathname} = useLocation();
  return (
    <Layout>
      <main className="reading-column">
        {pathname === '/blog/' && <h1 className="sr-only">文章</h1>}
        {children}
      </main>
    </Layout>
  );
}
