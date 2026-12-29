// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeMermaid from 'rehype-mermaid';
import remarkBlogHide from './src/plugins/remark-blog-hide.js';

// https://astro.build/config
export default defineConfig({
  site: 'https://sungd.uk',
  redirects: {
    '/resume': '/cv',
    // 2026-12-29 에 /tools 를 /apps 로 옮겼다. 공유된 주소와 검색 결과가 끊기지 않게 넘긴다
    '/tools': '/apps/',
    '/tools/[slug]': '/apps/[slug]',
    '/tools/[slug]/log': '/apps/[slug]/log',
    // 옛 프로젝트 쪽
    '/projects': '/apps/',
    ...Object.fromEntries(
      ['blog-operation', 'book-analysis', 'career-radar', 'claude-code-tracking', 'claude-dashboard-patches', 'claude-warmup', 'claude-watch', 'election', 'switch2-buying', 'travel', 'whooing-tools']
        .map((s) => [`/projects/${s}`, `/apps/${s}/`]),
    ),
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['localhost', '127.0.0.1', '.ts.net'],
    },
  },
  integrations: [
    mdx(),
    sitemap({
      // public/ 아래 정적 페이지라 Astro 라우트로 안 잡힌다
      customPages: ['https://sungd.uk/kagong/', 'https://sungd.uk/kagong/en/'],
    }),
  ],
  markdown: {
    remarkPlugins: [remarkBlogHide],
    rehypePlugins: [rehypeMermaid],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
    },
  },
});