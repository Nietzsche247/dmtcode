// Paths that carry no site chrome and are left out of analytics.
export const OAS_PLAYBOOK_PATH = '/oas_wildland';

// Earlier addresses of the same page. The router sends them to the one above.
export const OAS_LEGACY_PATHS = ['/oas_wildland.html', '/oas-playbook'];

export function isPrivatePath(pathname: string): boolean {
  const path = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
  return path === OAS_PLAYBOOK_PATH || OAS_LEGACY_PATHS.includes(path);
}

// The part of the page address after "#" picks a tab inside the document.
// Only letters, digits and hyphens are passed on; anything else is dropped.
export function frameHash(hash: string): string {
  return /^#[A-Za-z0-9-]+$/.test(hash) ? hash : '';
}
