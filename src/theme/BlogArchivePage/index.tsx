import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import type {Props, ArchiveBlogPost} from '@theme/BlogArchivePage';
import styles from './styles.module.css';

export default function Archive({archive}: Props) {
  // Docusaurus supplies posts newest first. Maps preserve that order.
  const years = new Map<string, Map<string, ArchiveBlogPost[]>>();
  for (const post of archive.blogPosts) {
    const [year, month] = post.metadata.date.split('-');
    if (!years.has(year)) years.set(year, new Map());
    const months = years.get(year)!;
    if (!months.has(month)) months.set(month, []);
    months.get(month)!.push(post);
  }
  return (
    <Layout title="历史博文">
      <main className="reading-column">
        <h1 className={styles.title}>历史博文</h1>
        {Array.from(years, ([year, months]) => (
          <section key={year} className={styles.year}>
            <h2 id={year}>{year}</h2>
            {Array.from(months, ([month, posts]) => (
              <section key={month} className={styles.month}>
                <h3>{Number(month)} 月</h3>
                <div>
                  {posts.map(({metadata: post}) => (
                    <Link className={styles.post} to={post.permalink} key={post.permalink}>
                      <time dateTime={post.date}>{post.date.slice(8, 10)} 日</time>
                      {post.title}
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </section>
        ))}
        <a className={styles.legacy} href="/archives/">旧站归档 →</a>
      </main>
    </Layout>
  );
}
