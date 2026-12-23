// Paths that carry no site chrome and are left out of analytics.
export const OAS_PLAYBOOK_PATH = '/oas-playbook';

export function isPrivatePath(pathname: string): boolean {
  return (pathname.replace(/\/+$/, '') || '/') === OAS_PLAYBOOK_PATH;
}
