import type {BlogPostMetadata} from '@docusaurus/plugin-content-blog';
import {domains} from './domains';

export const kinds = {
  article: '技术文章',
  insight: '思考与洞察',
  code: '项目代码',
  demo: '项目展示',
};

export type Domain = typeof domains[number]['slug'];
export type Entry = {
  title: string;
  description: string;
  permalink: string;
  domains: Domain[];
  kind: keyof typeof kinds;
  date?: string;
  readingTime?: number;
  tags?: BlogPostMetadata['tags'];
};

export function postEntry(post: Omit<BlogPostMetadata, 'date'> & {date: Date | string}): Entry {
  const {title, description, permalink, tags, date, readingTime, frontMatter} = post;
  const {domains: areas = [], kind = 'article'} = frontMatter;
  if (!Array.isArray(areas) || areas.some(slug => !domains.some(d => d.slug === slug))) {
    throw new Error(`${post.source} 的 domains 应为已有研究方向的数组`);
  }
  if (kind !== 'article' && kind !== 'insight' && kind !== 'demo') {
    throw new Error(`${post.source} 的 kind 应为 article、insight 或 demo`);
  }
  return {title, description, permalink, tags, kind, domains: areas, readingTime,
    date: new Date(date).toISOString().slice(0, 10)};
}

export const repositories: Entry[] = [
  {
    title: 'numpyDL', kind: 'code', domains: ['ai', 'mathematics'],
    description: '用 NumPy 实现前馈网络和卷积网络，探索矩阵谱半径与梯度消失、爆炸的关系。',
    permalink: 'https://github.com/DayDreamChaser/numpyDL',
  },
  {
    title: 'torch-action', kind: 'code', domains: ['ai', 'computing'],
    description: '在 Kaggle 双卡环境中使用 PyTorch 和 Accelerate 进行数据并行训练。',
    permalink: 'https://github.com/DayDreamChaser/torch-action',
  },
  {
    title: 'llm-code', kind: 'code', domains: ['ai', 'computing'],
    description: '大语言模型与计算机系统学习笔记，涵盖预训练、SFT、DPO 和强化学习。',
    permalink: 'https://github.com/DayDreamChaser/llm-code',
  },
];
