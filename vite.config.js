import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL = 'https://redroostermobile.com/chuchu/' } = loadEnv(mode, process.cwd());
  const site = new URL(VITE_SITE_URL.endsWith('/') ? VITE_SITE_URL : VITE_SITE_URL + '/');

  return {
    base: './',
    plugins: [{
      name: 'open-graph-urls',
      transformIndexHtml(html) {
        const image = new URL('squeak-launch-share.jpg', site);
        return {
          html: html.replace('content="./squeak-launch-share.jpg"', `content="${image.href}"`),
          tags: [{ tag: 'meta', attrs: { property: 'og:url', content: site.href } }],
        };
      },
    }],
    build: {
      chunkSizeWarningLimit: 2000, // Phaser is a single large chunk
    },
  };
});
