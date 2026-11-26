// Prefix site paths with the configured base, so the template works both at
// a domain root and inside a sub-folder (e.g. a demo under /templates/fence/).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path = '/') => (/^(https?:|mailto:|tel:|#)/.test(path) ? path : base + path);
