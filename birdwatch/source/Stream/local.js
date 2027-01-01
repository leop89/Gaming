// Makes the page server answer only this computer. The tunnel is the only way in from outside.
const net = require('net'); const listen = net.Server.prototype.listen;
net.Server.prototype.listen = function (a, ...r) {
  if (typeof a === 'number' || typeof a === 'string' && /^\d+$/.test(a)) return listen.call(this, { port: Number(a), host: '127.0.0.1' }, ...r.filter(x => typeof x === 'function'));
  if (a && typeof a === 'object' && a.port !== undefined) return listen.call(this, { ...a, host: '127.0.0.1' }, ...r);
  return listen.call(this, a, ...r);
};
