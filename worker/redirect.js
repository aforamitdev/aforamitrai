// Runs in front of the static files for amitrai.fyi and blogs.amitrai.fyi.
// Sends http:// to https:// and www. to the bare host with a permanent
// redirect, so search engines see one address per page. Everything else is
// served from the built files (which still apply _headers and _redirects).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let redirect = false;

    if (url.protocol === 'http:' && !isLocal(url.hostname)) {
      url.protocol = 'https:';
      redirect = true;
    }
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      redirect = true;
    }
    if (redirect) return Response.redirect(url.toString(), 301);

    return env.ASSETS.fetch(request);
  },
};

const isLocal = (host) => host === 'localhost' || host === '127.0.0.1' || host.endsWith('.localhost');
