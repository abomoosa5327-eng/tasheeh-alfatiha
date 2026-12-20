const BLOCKED = new Set([
  '/readme.md',
  '/.gitignore',
  '/.gitattributes',
  '/_redirects',
  '/_headers',
  '/package.json',
  '/package-lock.json'
]);

export async function onRequest(context) {
  const path = new URL(context.request.url).pathname.toLowerCase();
  if (BLOCKED.has(path) || path.startsWith('/functions/') || path.startsWith('/.git/')) {
    return new Response('404 Not Found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    });
  }
  return context.next();
}
