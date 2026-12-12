import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import type {Props} from '@theme/BlogTagsListPage';

export default function Tags({tags}: Props) {
  return (
    <Layout title="标签">
      <main className="reading-column">
        <h1>标签</h1>
        <div className="tag-index">
          {[...tags].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'zh-CN'))
            .map(tag => (
              <Link key={tag.permalink} to={tag.permalink} rel="tag">
                #{tag.label} <span>{tag.count}</span>
              </Link>
            ))}
        </div>
      </main>
    </Layout>
  );
}
