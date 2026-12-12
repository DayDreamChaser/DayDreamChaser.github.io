import type {Config, Plugin} from '@docusaurus/types';
import type {BlogContent} from '@docusaurus/plugin-content-blog';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {postEntry} from './src/data/catalog';

// Reuse Docusaurus' published posts, order and resolved tag URLs on the homepage.
function catalog(): Plugin {
  return {
    name: 'catalog',
    allContentLoaded({allContent, actions}) {
      const blog = allContent['docusaurus-plugin-content-blog'].default as BlogContent;
      actions.setGlobalData(blog.blogPosts
        .filter(({metadata}) => !metadata.unlisted)
        .map(({metadata}) => postEntry(metadata)));
    },
  };
}

const config: Config = {
  title: 'DayDreamChaser',
  tagline: '技术文章、研究笔记与开源项目',
  favicon: 'img/favicon.svg',
  url: 'https://daydreamchaser.github.io',
  baseUrl: '/',
  organizationName: 'DayDreamChaser',
  projectName: 'DayDreamChaser.github.io',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'zh-Hans', locales: ['zh-Hans']},
  markdown: {mermaid: true},
  plugins: [catalog],
  themes: ['@docusaurus/theme-mermaid', ['@easyops-cn/docusaurus-search-local', {
    hashed: true, language: ['en', 'zh'], docsRouteBasePath: '/knowledge',
    indexBlog: true, indexPages: true, ignoreFiles: ['blog/archive'],
    ignoreCssSelectors: ['.katex-mathml', '.post-toc'],
  }]],
  presets: [['classic', {
    docs: {
      routeBasePath: 'knowledge',
      sidebarPath: './sidebars.ts',
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    },
    blog: {
      blogTitle: '文章',
      blogDescription: '技术文章、思考与项目展示',
      blogSidebarCount: 0,
      showReadingTime: true,
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    },
    theme: {customCss: ['./src/css/custom.css', require.resolve('katex/dist/katex.min.css')]},
  } satisfies Options]],
  themeConfig: {
    image: 'img/favicon.svg',
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'DayDreamChaser',
      items: [
        {to: '/blog/', label: 'Posts', position: 'right', activeBaseRegex: '^/blog/(?!archive|tags)'},
        {to: '/blog/archive/', label: 'Archive', position: 'right'},
        {to: '/blog/tags/', label: 'Tags', position: 'right'},
        {to: '/about/', label: 'About', position: 'right'},
        {to: '/knowledge/', label: '知识库', position: 'right', className: 'mobile-index'},
        {to: '/research/', label: '研究计划', position: 'right', className: 'mobile-index'},
        {to: '/projects/', label: '项目索引', position: 'right', className: 'mobile-index'},
        {type: 'search', position: 'right', className: 'site-search'},
      ],
    },
    footer: {
      links: [
        {label: '知识库', to: '/knowledge/'},
        {label: '研究', to: '/research/'},
        {label: '项目', to: '/projects/'},
        {label: '历史博客', href: 'pathname:///legacy/'},
        {label: 'GitHub', href: 'https://github.com/DayDreamChaser'},
        {label: 'RSS', href: 'pathname:///blog/rss.xml'},
      ],
      copyright: `© ${new Date().getFullYear()} DayDreamChaser`,
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula, additionalLanguages: ['python','cpp','bash','json']},
  } satisfies ThemeConfig,
};
export default config;
