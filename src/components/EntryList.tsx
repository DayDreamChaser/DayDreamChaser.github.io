import React from 'react';
import Link from '@docusaurus/Link';
import {kinds, type Entry} from '../data/catalog';
import {domains} from '../data/domains';

export default function EntryList({entries}: {entries: Entry[]}) {
  return (
    <div className="entry-list">
      {entries.map(entry => (
        <article className="entry" key={entry.permalink}>
          <header>
            <h2><Link to={entry.permalink}>{entry.title}</Link></h2>
            {entry.kind === 'code' && (
              <Link to={entry.permalink} aria-label={`在 GitHub 上查看 ${entry.title}`}>GitHub ↗</Link>
            )}
          </header>
          {entry.description && <p>{entry.description}</p>}
          <div className="entry-meta">
            {entry.date && <time dateTime={entry.date}>{entry.date}</time>}
            {entry.readingTime !== undefined && <span>阅读 {Math.ceil(entry.readingTime)} 分钟</span>}
            <span>{kinds[entry.kind]}</span>
            {entry.tags?.map(tag => <Link key={tag.permalink} to={tag.permalink} rel="tag">#{tag.label}</Link>)}
            {entry.kind === 'code' && entry.domains.map(slug => (
              <Link key={slug} to={`/?domain=${slug}&type=code`}>{domains.find(d => d.slug === slug)?.title}</Link>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
