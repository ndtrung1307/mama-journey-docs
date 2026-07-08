import { defineConfig } from 'vitepress';
import { withMermaid } from 'vitepress-plugin-mermaid';

export default withMermaid(
  defineConfig({
    title: 'Mama Journey',
    description: 'Tài liệu sản phẩm & QC — ứng dụng đồng hành thai kỳ',
    lang: 'vi-VN',
    base: process.env.DOCS_BASE ?? '/',
    head: [
      ['link', { rel: 'icon', href: '/favicon.svg' }],
      [
        'link',
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap',
        },
      ],
    ],
    themeConfig: {
      logo: '/favicon.svg',
      siteTitle: 'Mama Docs',
      nav: [
        { text: 'Trang chủ', link: '/' },
        { text: 'QC', link: '/qc/' },
        { text: 'Nội dung', link: '/editorial/editorial-core' },
        { text: 'Deploy', link: '/deploy/testflight' },
      ],
      sidebar: {
        '/qc/': [
          {
            text: 'Kiểm thử QC',
            items: [
              { text: 'Tổng quan', link: '/qc/' },
              { text: 'Chuẩn bị', link: '/qc/setup' },
              { text: 'Smoke test', link: '/qc/smoke-test' },
            ],
          },
          {
            text: 'Theo màn hình',
            items: [
              { text: 'Onboarding', link: '/qc/onboarding' },
              { text: 'Trang chủ', link: '/qc/home' },
              { text: 'Hành trình (VI)', link: '/qc/timeline-vi' },
              { text: 'Hành trình (EN)', link: '/qc/timeline-en' },
              { text: 'Nhắc nhở', link: '/qc/reminders' },
              { text: 'Ghi chú', link: '/qc/notes' },
              { text: 'Cài đặt', link: '/qc/settings' },
              { text: 'Thông báo', link: '/qc/notifications' },
              { text: 'iOS Widget', link: '/qc/widget' },
            ],
          },
        ],
        '/editorial/': [
          {
            text: 'Nội dung V2',
            items: [
              { text: 'Editorial Core', link: '/editorial/editorial-core' },
              { text: 'Editorial Guidelines', link: '/editorial/editorial-guidelines' },
              { text: 'Data Schema V2', link: '/editorial/data-schema-v2' },
              { text: 'Week Edit Checklist', link: '/editorial/week-edit-checklist' },
            ],
          },
        ],
        '/deploy/': [
          {
            text: 'Triển khai',
            items: [{ text: 'TestFlight', link: '/deploy/testflight' }],
          },
        ],
      },
      socialLinks: [
        { icon: 'github', link: 'https://github.com/ndtrung1307/mama-journey-docs' },
      ],
      outline: { level: [2, 3], label: 'Mục lục trang' },
      docFooter: { prev: 'Trang trước', next: 'Trang sau' },
      darkModeSwitchLabel: 'Giao diện',
      sidebarMenuLabel: 'Menu',
      returnToTopLabel: 'Lên đầu trang',
      search: {
        provider: 'local',
      },
    },
    markdown: {
      theme: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
    vite: {
      optimizeDeps: {
        include: ['mermaid'],
      },
    },
  }),
);
