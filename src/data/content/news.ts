/**
 * Novità sugli strumenti AI, verificate su fonti ufficiali o testate affidabili.
 * Aggiornate dal controllo settimanale automatico: aggiungere in cima, testo in parole
 * proprie (niente citazioni lunghe), sempre con data e fonte.
 */
import type { NewsItem } from '@/features/news/types';

/** Data dell'ultimo controllo dei contenuti (schede strumenti e novità). */
export const CONTENT_VERIFIED_AT = '2026-11-30';

export const newsItems: NewsItem[] = [
  {
    id: '2026-11-24-claude-app-artifacts',
    date: '2026-11-24',
    kind: 'change',
    title: 'Claude: artifact installabili come app e file dalle app collegate',
    summary:
      'Le creazioni di Claude (artifact) si possono installare come app su Mac e Windows, in versione di prova. Sempre in prova, Claude può inviare e prendere file dalle app collegate: subito per Pro, Max e Ultra; per Team ed Enterprise solo se l’amministratore lo attiva. Il riepilogo mensile non è più in prova.',
    toolIds: ['claude'],
    source: {
      name: 'Anthropic – note di rilascio di Claude',
      url: 'https://support.claude.com/en/articles/12138966-release-notes',
    },
  },
  {
    id: '2026-11-20-claude-computer-use-teams',
    date: '2026-11-20',
    kind: 'change',
    title: 'Claude può usare il computer anche nei piani aziendali',
    summary:
      'La funzione con cui Claude usa il computer al posto tuo (aprire app, cliccare, compilare) arriva in prova anche per i piani Team ed Enterprise, con un rilascio graduale. Nello stesso giorno è partita una nuova grafica dell’app per telefono, a cominciare da iPhone.',
    toolIds: ['claude'],
    source: {
      name: 'Anthropic – note di rilascio di Claude',
      url: 'https://support.claude.com/en/articles/12138966-release-notes',
    },
  },
  {
    id: '2026-11-19-gemini-mac-computer-use',
    date: '2026-11-19',
    kind: 'change',
    title: 'Gemini sul Mac può usare le app al posto tuo',
    summary:
      'Nell’app Gemini per Mac arriva l’uso del computer: Gemini svolge compiti nelle app che scegli tu, in una finestra separata che puoi seguire, e chiede conferma per le azioni importanti. Per ora solo negli Stati Uniti, in inglese, con i piani AI Plus, Pro e Ultra e un Mac con chip Apple.',
    toolIds: ['gemini'],
    source: {
      name: 'Google – blog ufficiale',
      url: 'https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/',
    },
  },
  {
    id: '2026-11-18-gemini-4-neon',
    date: '2026-11-18',
    kind: 'launch',
    title: 'Google presenta Gemini 4 Neon',
    summary:
      'È un nuovo modello di Google, disponibile da subito nell’app Gemini per gli abbonati AI Pro e Ultra (si sceglie dal menu dei modelli), per le aziende e per gli sviluppatori. Può lavorare su testi molto lunghi, fino a circa un milione di token.',
    toolIds: ['gemini'],
    source: {
      name: 'Google – blog ufficiale',
      url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/',
    },
  },
  {
    id: '2026-11-17-gpt-6-2',
    date: '2026-11-17',
    kind: 'launch',
    title: 'OpenAI presenta GPT-6.2 Astra e GPT-6.2 Sol',
    summary:
      'Due nuovi modelli: Astra è il più potente, per progetti complessi; Sol è più veloce ed economico, per il lavoro di tutti i giorni. Secondo OpenAI danno risultati migliori con risposte più brevi, soprattutto su codice e documenti. Disponibili per gli abbonati Plus, Pro, Enterprise ed Edu.',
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
    title: 'Gemini: i Gem diventano skill',
    summary:
      'Per gli account Google personali i Gem (gli assistenti su misura) sono stati trasformati in automatico in skill e ora sono solo in lettura. Il 17 dicembre 2026 i Gem verranno rimossi. Per gli account di lavoro e scuola il passaggio è previsto nel 2027.',
    toolIds: ['gemini'],
    source: {
      name: 'Google – Centro assistenza Gemini',
      url: 'https://support.google.com/gemini/answer/18560919?hl=en',
    },
  },
  {
    id: '2026-11-17-office-in-copilot',
    date: '2026-11-17',
    kind: 'change',
    title: 'Word, Excel e PowerPoint dentro Copilot',
    summary:
      'Alla conferenza Ignite Microsoft ha reso disponibile a tutti i clienti business “Office in Copilot”: si possono creare e modificare file Word, Excel e PowerPoint direttamente nell’app Copilot. Disponibile anche la nuova schermata Home, che riunisce chat e attività.',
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
    title: 'ChatGPT si collega a Mail e Calendario di iCloud',
    summary:
      'ChatGPT può ora collegarsi alla posta e al calendario di iCloud tramite plugin, per cercare email e appuntamenti direttamente in chat. Disponibile per tutti i piani su web, app desktop e iPhone.',
    toolIds: ['chatgpt'],
    source: {
      name: 'OpenAI – note di rilascio',
      url: 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes',
    },
  },
  {
    id: '2026-10-21-claude-duet',
    date: '2026-10-21',
    kind: 'launch',
    title: 'Anthropic presenta Claude Duet',
    summary:
      'È un’app con un agente che lavora in autonomia in sottofondo, ti aggiorna sui compiti e chiede il permesso prima di inviare, pagare, firmare o cancellare qualcosa. È in anteprima, solo negli Stati Uniti, per gli abbonati Pro, Max e Ultra tramite lista d’attesa.',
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
    title: 'Google presenta Gemini 4 Argon',
    summary:
      'È il nuovo modello di punta di Google, pensato per lavori lunghi di programmazione, analisi e sicurezza informatica. All’inizio è riservato a un gruppo di partner della sicurezza, con un’apertura graduale agli abbonati e agli sviluppatori.',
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
    title: 'Sora chiude definitivamente',
    summary:
      'Dopo la chiusura di app e sito il 26 aprile 2026, OpenAI ha spento anche l’accesso per gli sviluppatori: con Sora non si possono più creare video. Le alternative nel catalogo sono Runway e Veo.',
    toolIds: ['sora', 'runway', 'veo'],
    source: {
      name: 'OpenAI – Centro assistenza',
      url: 'https://help.openai.com/en/articles/20001152',
    },
  },
  {
    id: '2026-09-22-claude-opus-5-5',
    date: '2026-09-22',
    kind: 'launch',
    title: 'Anthropic lancia Claude Opus 5.5',
    summary:
      'Primo modello della famiglia Claude 5.5: secondo Anthropic offre prestazioni simili al suo modello più potente con costi di utilizzo circa il 40% più bassi rispetto a Opus 5. Disponibile anche in Claude Code.',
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
    title: 'ChatGPT ritira i GPT personalizzati',
    summary:
      'OpenAI ha annunciato che i GPT personalizzati smetteranno di funzionare l’11 dicembre 2026. Al loro posto arrivano i plugin: le istruzioni del GPT diventano una skill e le app collegate restano disponibili. Le azioni personalizzate vanno ricreate.',
    toolIds: ['chatgpt'],
    source: {
      name: 'OpenAI – Centro assistenza',
      url: 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq',
    },
  },
  {
    id: '2026-08-18-copilot-deep-research',
    date: '2026-08-18',
    kind: 'change',
    title: 'Copilot: la ricerca approfondita gratuita va in pensione',
    summary:
      'Microsoft ha iniziato a ritirare la funzione gratuita Deep Research di Copilot. Per i report di ricerca approfonditi serve ora l’abbonamento Microsoft 365 Premium con il nuovo strumento Researcher.',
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
    title: 'NotebookLM cambia nome: ora è Gemini Notebook',
    summary:
      'Google ha rinominato NotebookLM in Gemini Notebook. Resta un prodotto a sé per studiare e fare ricerca sulle proprie fonti, ma i quaderni ora si sincronizzano anche con l’app Gemini.',
    toolIds: ['notebooklm', 'gemini'],
    source: {
      name: 'Google Blog',
      url: 'https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/',
    },
  },
];
