import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {usePluginData} from '@docusaurus/useGlobalData';
import DirectionArt from '../components/DirectionArt';
import EntryList from '../components/EntryList';
import {domains} from '../data/domains';
import {kinds, repositories, type Entry} from '../data/catalog';
import styles from './index.module.css';

const [math, ...directions] = domains;
const areas = [{slug: 'all', title: '全部方向'} as const, ...directions, math];
const shortNames = {all: '全部方向', ai: '人工智能', computing: '计算机', physical: '物理工程', mathematics: '数学基础'};
const types = {all: '全部内容', ...kinds};
const shortTypes = {all: '全部内容', article: '文章', insight: '洞察', code: '代码', demo: '展示'};
const icons = {
  all: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  article: 'M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM13 2v6h6M9 12h6M9 16h5',
  insight: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM9 20h6m-5 2h4',
  code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  demo: 'M4 4h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zM12 18v3m-4 0h8',
  book: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  research: 'M8 2h8m-6 0v7l-7 11q-1 2 2 2h14q3 0 2-2L14 9V2M7 14h10',
  folder: 'M2 6q0-2 2-2h6l2 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z',
};

function Icon({name}: {name: keyof typeof icons}) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]}/>
    </svg>
  );
}

function filterLink(area: string, kind: string) {
  const params = new URLSearchParams();
  if (area !== 'all') params.set('domain', area);
  if (kind !== 'all') params.set('type', kind);
  return params.size ? `/?${params}` : '/';
}

export default function Home() {
  const posts = usePluginData('catalog') as Entry[];
  const {search} = useLocation();
  const params = new URLSearchParams(useIsBrowser() ? search : '');
  const area = areas.find(d => d.slug === params.get('domain')) ?? areas[0];
  const typeKeys = Object.keys(types) as (keyof typeof types)[];
  const type = typeKeys.find(key => key === params.get('type')) ?? 'all';
  const entries = [...posts, ...repositories].filter(item =>
    area.slug === 'all' || item.domains.includes(area.slug));
  const matches = type === 'all' ? entries : entries.filter(item => item.kind === type);
  const knowledge = area.slug === 'all' ? '/knowledge/' : `/knowledge/${area.slug}/`;

  return (
    <Layout title="技术笔记与项目" description="DayDreamChaser 的技术博客，记录人工智能、计算机系统、物理世界工程与数学的研究和实践。">
      <main className={styles.page}>
        <h1 className="sr-only">技术笔记与项目</h1>
        <nav className={styles.areas} aria-label="研究方向">
          {areas.map(({slug, title}) => (
            <Link key={slug} to={filterLink(slug, type)} aria-current={slug === area.slug ? 'true' : undefined}
              aria-label={title}>
              <DirectionArt slug={slug}/>
              <span className={styles.full}>{title}</span>
              <span className={styles.short}>{shortNames[slug]}</span>
            </Link>
          ))}
        </nav>
        <div className={styles.body}>
          <aside>
            <nav className={styles.types} aria-label="内容类型">
              {typeKeys.map(key => (
                <Link key={key} to={filterLink(area.slug, key)} aria-current={key === type ? 'true' : undefined}>
                  <Icon name={key}/>
                  <span className={styles.full}>{types[key]}</span>
                  <span className={styles.short}>{shortTypes[key]}</span>
                  <span className={styles.count}>{key === 'all' ? entries.length : entries.filter(e => e.kind === key).length}</span>
                </Link>
              ))}
            </nav>
            <nav className={styles.more} aria-label="专题索引">
              <Link to={knowledge}><Icon name="book"/>知识库</Link>
              <Link to="/research/"><Icon name="research"/>研究计划</Link>
              <Link to="/projects/"><Icon name="folder"/>项目索引</Link>
            </nav>
          </aside>
          <section aria-label={`${area.title} · ${types[type]}`} aria-live="polite">
            {matches.length > 0 ? <EntryList entries={matches}/> : (
              <div className={styles.empty}>
                <h2>{area.title}暂无{types[type]}</h2>
                <Link to={filterLink(area.slug, 'all')}>查看该方向的全部内容 →</Link>
                <Link to={knowledge}>浏览专题知识库 →</Link>
              </div>
            )}
          </section>
        </div>
      </main>
    </Layout>
  );
}
