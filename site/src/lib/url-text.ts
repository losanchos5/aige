// Link text for a URL: the address without its scheme. Lighthouse's link-text audit fails a link whose
// visible text is a full http(s) URL; the href keeps the scheme.
export const urlText = (url: string): string => url.replace(/^https?:\/\//i, '');
