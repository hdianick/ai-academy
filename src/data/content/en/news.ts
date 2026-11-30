/**
 * AI tool news (English). Same items, dates and sources as the Italian file
 * (`src/data/content/news.ts`): a test checks that the two stay aligned.
 */
import type { NewsItem } from '@/features/news/types';

/** Date of the last content check (tool cards and news). */
export const CONTENT_VERIFIED_AT = '2026-11-30';

export const newsItems: NewsItem[] = [
  {
    id: '2026-11-24-claude-app-artifacts',
    date: '2026-11-24',
    kind: 'change',
    title: 'Claude: install artifacts as apps and use files from connected apps',
    summary:
      'Things Claude creates (artifacts) can now be installed as apps on Mac and Windows, as a beta. Also in beta, Claude can send files to and save files from connected apps: available now for Pro, Max and Ultra; for Team and Enterprise only if an admin turns it on. The monthly recap is now out of beta.',
    toolIds: ['claude'],
    source: {
      name: 'Anthropic – Claude release notes',
      url: 'https://support.claude.com/en/articles/12138966-release-notes',
    },
  },
  {
    id: '2026-11-20-claude-computer-use-teams',
    date: '2026-11-20',
    kind: 'change',
    title: 'Claude can use the computer on business plans too',
    summary:
      'The feature that lets Claude use the computer for you (opening apps, clicking, filling in forms) is coming as a beta to Team and Enterprise plans, rolling out gradually. On the same day a new look for the phone app started rolling out, beginning with iPhone.',
    toolIds: ['claude'],
    source: {
      name: 'Anthropic – Claude release notes',
      url: 'https://support.claude.com/en/articles/12138966-release-notes',
    },
  },
  {
    id: '2026-11-19-gemini-mac-computer-use',
    date: '2026-11-19',
    kind: 'change',
    title: 'Gemini on Mac can use apps for you',
    summary:
      'The Gemini app for Mac gets computer use: Gemini carries out tasks in the apps you choose, in a separate window you can watch, and asks for approval before important actions. For now only in the US, in English, on AI Plus, Pro and Ultra plans and a Mac with Apple silicon.',
    toolIds: ['gemini'],
    source: {
      name: 'Google – official blog',
      url: 'https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/',
    },
  },
  {
    id: '2026-11-18-gemini-4-neon',
    date: '2026-11-18',
    kind: 'launch',
    title: 'Google unveils Gemini 4 Neon',
    summary:
      'A new Google model, available right away in the Gemini app for AI Pro and Ultra subscribers (pick it from the model menu), for businesses and for developers. It can work on very long texts, up to about one million tokens.',
    toolIds: ['gemini'],
    source: {
      name: 'Google – official blog',
      url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/',
    },
  },
  {
    id: '2026-11-17-gpt-6-2',
    date: '2026-11-17',
    kind: 'launch',
    title: 'OpenAI unveils GPT-6.2 Astra and GPT-6.2 Sol',
    summary:
      'Two new models: Astra is the most powerful, for complex projects; Sol is faster and cheaper, for everyday work. According to OpenAI they give better results with shorter answers, especially for code and documents. Available to Plus, Pro, Enterprise and Edu subscribers.',
    toolIds: ['chatgpt'],
    source: {
      name: 'OpenAI',
      url: 'https://openai.com/index/introducing-gpt-6-2-astra-sol/',
    },
  },
  {
    id: '2026-11-17-gemini-gems-skills',
    date: '2026-11-17',
    kind: 'change',
    title: 'Gemini: Gems become skills',
    summary:
      'For personal Google accounts, Gems (custom assistants) were automatically turned into skills and are now read-only. Gems will be removed on 17 December 2026. For work and school accounts the switch is planned for 2027.',
    toolIds: ['gemini'],
    source: {
      name: 'Google – Gemini Help Center',
      url: 'https://support.google.com/gemini/answer/18560919?hl=en',
    },
  },
  {
    id: '2026-11-17-office-in-copilot',
    date: '2026-11-17',
    kind: 'change',
    title: 'Word, Excel and PowerPoint inside Copilot',
    summary:
      'At its Ignite conference Microsoft made “Office in Copilot” available to all business customers: you can create and edit Word, Excel and PowerPoint files directly in the Copilot app. The new Home screen, which brings chat and tasks together, is also available.',
    toolIds: ['copilot'],
    source: {
      name: 'Microsoft Copilot Blog',
      url: 'https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/',
    },
  },
  {
    id: '2026-10-27-chatgpt-icloud',
    date: '2026-10-27',
    kind: 'change',
    title: 'ChatGPT connects to iCloud Mail and Calendar',
    summary:
      'ChatGPT can now connect to iCloud mail and calendar through plugins, to look up emails and appointments right in the chat. Available on all plans on the web, the desktop app and iPhone.',
    toolIds: ['chatgpt'],
    source: {
      name: 'OpenAI – release notes',
      url: 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes',
    },
  },
  {
    id: '2026-10-21-claude-duet',
    date: '2026-10-21',
    kind: 'launch',
    title: 'Anthropic unveils Claude Duet',
    summary:
      'An app with an agent that works on its own in the background, keeps you updated on tasks and asks for permission before sending, paying, signing or deleting anything. It is in preview, US only, for Pro, Max and Ultra subscribers via a waitlist.',
    toolIds: ['claude'],
    source: {
      name: 'Anthropic – Claude',
      url: 'https://claude.com/resources/articles/claude-duet',
    },
  },
  {
    id: '2026-09-30-gemini-4-argon',
    date: '2026-09-30',
    kind: 'launch',
    title: 'Google unveils Gemini 4 Argon',
    summary:
      'It is Google’s new flagship model, designed for long programming, analysis and cybersecurity jobs. At first it is reserved for a group of security partners, with a gradual rollout to subscribers and developers.',
    toolIds: ['gemini'],
    source: {
      name: 'Google Blog',
      url: 'https://blog.google/intl/en-mena/company-news/technology/gemini-4-argon-our-next-era-of-frontier-intelligence/',
    },
  },
  {
    id: '2026-09-24-sora-api',
    date: '2026-09-24',
    kind: 'closure',
    title: 'Sora shuts down for good',
    summary:
      'After closing the app and website on 26 April 2026, OpenAI has also switched off developer access: Sora can no longer be used to create videos. The alternatives in the catalog are Runway and Veo.',
    toolIds: ['sora', 'runway', 'veo'],
    source: {
      name: 'OpenAI – Help Center',
      url: 'https://help.openai.com/en/articles/20001152',
    },
  },
  {
    id: '2026-09-22-claude-opus-5-5',
    date: '2026-09-22',
    kind: 'launch',
    title: 'Anthropic launches Claude Opus 5.5',
    summary:
      'The first model in the Claude 5.5 family: according to Anthropic it performs close to its most powerful model while costing about 40% less to run than Opus 5. Also available in Claude Code.',
    toolIds: ['claude', 'claude-code'],
    source: {
      name: 'TechCrunch',
      url: 'https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/',
    },
  },
  {
    id: '2026-09-11-custom-gpt-retirement',
    date: '2026-09-11',
    kind: 'closure',
    title: 'ChatGPT retires custom GPTs',
    summary:
      'OpenAI announced that custom GPTs will stop working on 11 December 2026. Plugins take their place: the GPT instructions become a skill and connected apps remain available. Custom actions have to be rebuilt.',
    toolIds: ['chatgpt'],
    source: {
      name: 'OpenAI – Help Center',
      url: 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq',
    },
  },
  {
    id: '2026-08-18-copilot-deep-research',
    date: '2026-08-18',
    kind: 'change',
    title: 'Copilot: free deep research is being retired',
    summary:
      'Microsoft has started retiring Copilot’s free Deep Research feature. In-depth research reports now require a Microsoft 365 Premium subscription with the new Researcher tool.',
    toolIds: ['copilot', 'perplexity'],
    source: {
      name: 'Tom’s Guide',
      url: 'https://www.tomsguide.com/ai/microsoft-copilots-free-deep-research-ai-tool-is-going-away-these-are-the-7-best-free-alternatives',
    },
  },
  {
    id: '2026-07-16-gemini-notebook',
    date: '2026-07-16',
    kind: 'change',
    title: 'NotebookLM gets a new name: Gemini Notebook',
    summary:
      'Google has renamed NotebookLM to Gemini Notebook. It remains a standalone product for studying and researching your own sources, but notebooks now also sync with the Gemini app.',
    toolIds: ['notebooklm', 'gemini'],
    source: {
      name: 'Google Blog',
      url: 'https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/',
    },
  },
];
