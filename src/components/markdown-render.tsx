import 'highlight.js/styles/github.css';
import 'katex/dist/katex.min.css';
import React from 'react';
import rehypeHighlight from 'rehype-highlight';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

async function buildHtml(markdown: string) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkDirective)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true }) // <--- allow HTML
    .use(rehypeRaw) // <--- parse raw HTML
    .use(rehypeKatex)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(markdown);

  return String(file);
}

export function MarkdownRenderer({ markdown }: { markdown: string }) {
  const [html, setHtml] = React.useState('');

  React.useEffect(() => {
    buildHtml(markdown).then(setHtml);
  }, [markdown]);

  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
