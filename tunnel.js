const localtunnel = require('localtunnel');

(async () => {
  const tunnel = await localtunnel({ port: 3000 });
  console.log('\n\n=================================');
  console.log('🎉 YOUR APP IS AVAILABLE AT:');
  console.log(tunnel.url);
  console.log('=================================\n\n');

  tunnel.on('close', () => {
    console.log('Tunnel closed');
  });
})();
