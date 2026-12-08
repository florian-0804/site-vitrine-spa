/**
 * Pages par service (référencement local) : une page par service qui possède un bloc `page`,
 * seulement si `servicePages.enabled` est vrai (activé par le preset artisan).
 * Pour revenir à un site d'une seule page : overrides: { servicePages: { enabled: false } }
 */
export function servicePages(config) {
  if (!config.servicePages?.enabled) return [];
  const base = (config.servicePages.basePath ?? "/services").replace(/\/+$/, "");
  return (config.services?.items ?? [])
    .filter((service) => service.page?.slug)
    .map((service) => ({ ...service, path: `${base}/${service.page.slug}` }));
}

/** Page de service correspondant à une URL, ou undefined. */
export const findServicePage = (config, url) => servicePages(config).find((service) => service.path === url);
