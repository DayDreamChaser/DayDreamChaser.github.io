import React from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import Header from '@theme-original/BlogPostItem/Header';
import TOCInline from '@theme/TOCInline';

export default function PostHeader() {
  const {metadata: {frontMatter}, toc} = useBlogPost();
  return (
    <>
      <Header />
      {!frontMatter.hide_table_of_contents && toc.length > 0 && (
        <details className="post-toc">
          <summary>文章目录</summary>
          <TOCInline toc={toc} minHeadingLevel={frontMatter.toc_min_heading_level}
            maxHeadingLevel={frontMatter.toc_max_heading_level}/>
        </details>
      )}
    </>
  );
}
