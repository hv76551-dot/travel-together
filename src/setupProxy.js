const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // Only proxy API requests, not static files
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:8000',
      changeOrigin: true,
      logLevel: 'debug',
      onError: (err, req, res) => {
        console.error('Proxy error:', err.message);
      }
    })
  );
  
  // Don't proxy static files - they should be served from public folder
  // Files in /home/, /images/, /videos/, etc. are served directly by React dev server
};

