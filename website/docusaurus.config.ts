import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkGithubHandbook from './src/plugins/remark-github-handbook.mjs';

const config: Config = {
  title: 'Beyond Vibe Coding',
  tagline: 'From prompting AI to building real products.',
  favicon: 'img/logo.svg',

  url: 'https://syedanasquadri.github.io',
  baseUrl: '/Beyond-Vibe-Coding/',

  organizationName: 'syedanasquadri',
  projectName: 'Beyond-Vibe-Coding',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap',
      type: 'text/css',
    },
  ],

  markdown: {
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  staticDirectories: ['static'],

  presets: [
    [
      'classic',
      {
        docs: {
          path: '..',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          beforeDefaultRemarkPlugins: [remarkGithubHandbook],
          breadcrumbs: true,
          showLastUpdateTime: false,
          exclude: [
            'README.md',
            'website/**',
            'assets/**',
            '.git/**',
            '.github/**',
          ],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-2XBQJPY0MF',
          anonymizeIP: true,
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/docs',
        docsDir: '..',
        indexBlog: false,
        indexPages: true,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/hero-banner.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'Beyond Vibe Coding',
      hideOnScroll: false,
      logo: {
        alt: 'Beyond Vibe Coding Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/docs/START-HERE',
          label: 'Start Here',
          position: 'left',
        },
        {
          to: '/docs/curriculum',
          label: 'Curriculum',
          position: 'left',
        },
        {
          to: '/docs/practical-projects',
          label: 'Projects',
          position: 'left',
        },
        {
          to: '/docs/prompts',
          label: 'Prompts',
          position: 'left',
        },
        {
          to: '/docs/templates',
          label: 'Templates',
          position: 'left',
        },
        {
          to: '/docs/GLOSSARY',
          label: 'Glossary',
          position: 'left',
        },
        {
          href: 'https://github.com/syedanasquadri/Beyond-Vibe-Coding',
          label: '★ Star on GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learning Path',
          items: [
            {label: 'Start Here', to: '/docs/START-HERE'},
            {label: '9-Phase Curriculum', to: '/docs/curriculum'},
            {label: 'Choosing AI Agents', to: '/docs/AI-CODING-AGENTS'},
            {label: 'Progress Checklist', to: '/docs/PROGRESS-CHECKLIST'},
          ],
        },
        {
          title: 'Builder Toolkit',
          items: [
            {label: 'Contextual Prompt Library', to: '/docs/prompts'},
            {label: 'Engineering Templates', to: '/docs/templates'},
            {label: 'Practical Projects', to: '/docs/practical-projects'},
          ],
        },
        {
          title: 'Reference',
          items: [
            {label: 'Technical Glossary', to: '/docs/GLOSSARY'},
            {label: 'External Resources', to: '/docs/resources'},
            {
              label: 'GitHub Repository',
              href: 'https://github.com/syedanasquadri/Beyond-Vibe-Coding',
            },
          ],
        },
      ],
      copyright: `Beyond Vibe Coding · From prompting AI to building real products.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['bash', 'json', 'sql', 'python', 'typescript'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
