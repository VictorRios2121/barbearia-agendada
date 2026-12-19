import { APP_CONFIG } from './app';
export function pageHead(label: string, area: string) {
  const title = `${label} · ${area} · ${APP_CONFIG.name}`;
  const description = `Estrutura reservada para ${label.toLowerCase()} na ${area.toLowerCase()}. Etapa 00.`;
  return { meta: [
    { title }, { name: 'description', content: description },
    { property: 'og:title', content: title }, { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex, nofollow' },
  ] };
}
