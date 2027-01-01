// Birdwatch streaming: starts the page server, the web link and the game, and stops all three together.
const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const here = __dirname, root = path.dirname(here), f = (n) => path.join(here, n);
const PORT = 8081, GAMEPORT = 8887;
const game = path.join(root, 'Game', 'Windows', 'Birdwatch.exe');
const words = 'amber anchor apple bamboo banana basket beacon bridge bronze candle canyon cedar cherry cloud cobalt copper coral cotton desert ember falcon feather forest garden ginger granite harbor hazel island ivory jacket jungle kettle ladder lantern lemon maple marble meadow mango nickel ocean olive orchid pepper pillow planet pocket prairie pumpkin quartz ribbon river saddle silver spruce summit sunset thunder timber tunnel velvet walnut willow'.split(' ');
const pw = f('password.txt');
if (!fs.existsSync(pw)) fs.writeFileSync(pw, [0, 0, 0, 0].map(() => words[crypto.randomInt(words.length)]).join('-') + '-' + crypto.randomInt(100, 1000));
if (fs.readFileSync(pw, 'utf8').trim().split('-').length < 6) fs.writeFileSync(pw, [0, 0, 0, 0, 0].map(() => words[crypto.randomInt(words.length)]).join('-') + '-' + crypto.randomInt(100, 1000));
const password = fs.readFileSync(pw, 'utf8').trim();
const link = 'https://leop89.github.io/Gaming/birdwatch-live/', token = crypto.randomBytes(24).toString('hex'); fs.writeFileSync(f('token.txt'), token);
let stopping = false, gameState = 'starting', kids = {}, quick = 0;
const log = (t) => fs.appendFileSync(f('stream.log'), `${new Date().toISOString()} ${t}\n`);
fs.writeFileSync(f('stream.log'), '');
function show() {
  const t = `BIRDWATCH - STREAM TO A FRIEND\r\n\r\nSend your friend both of these:\r\n\r\nLink:      ${link}\r\nPassword:  ${password}\r\nGame:      ${gameState}\r\nOnline:    ${up ? 'yes' : 'connecting...'}\r\n\r\nYour friend plays in a web browser. Only the game hears their keys and mouse;\r\nthey cannot see or touch anything else on this PC. Their saves are kept apart from yours.\r\n\r\nPress Q (or close this window) to stop everything.\r\n`;
  fs.writeFileSync(f('status.txt'), t); console.clear(); console.log(t);
}
function run(name, exe, args, opt = {}) {
  const k = kids[name] = spawn(exe, args, { cwd: here, windowsHide: true, ...opt });
  const out = fs.createWriteStream(f(name + '.log'));
  for (const s of [k.stdout, k.stderr]) if (s) s.on('data', (d) => { out.write(d); if (opt.onText) opt.onText(String(d)); });
  k.on('error', (e) => log(`${name} could not start: ${e.message}`));
  k.on('exit', (c) => { log(`${name} ended (${c})`); if (!stopping && opt.onEnd) opt.onEnd(); });
  return k;
}
const kill = (k) => { if (k && k.pid && k.exitCode === null) try { execFileSync('taskkill', ['/PID', String(k.pid), '/T', '/F'], { stdio: 'ignore' }); } catch { /* already gone */ } };
function stop() { if (stopping) return; stopping = true; if (door) door.close(); for (const n of ['game', 'server']) kill(kids[n]); fs.writeFileSync(f('status.txt'), 'STOPPED\r\n'); process.exit(0); }
// A minute after a player leaves, the game starts again so the next one gets the main menu.
const players = new Map(); let played = false, fresh = null;
function watchPlayers(t) {
  for (const m of t.matchAll(/(Registered new|Unregistered) player: (\w+)/g)) {
    if (m[1] === 'Unregistered') { if (Date.now() - (players.get(m[2]) || Date.now()) > 15000) played = true; players.delete(m[2]); }
    else players.set(m[2], Date.now());
  }
  clearTimeout(fresh);
  if (played && !players.size) fresh = setTimeout(() => { played = false; log('player left; fresh game'); kill(kids.game); }, 60000);
}
function startServer() {
  run('server', process.execPath, ['-r', f('local.js'), f('server.js'), '--no_config', '--serve', '--http_root', f('www'), '--player_port', String(PORT), '--streamer_port', String(GAMEPORT), '--streamer_host', '127.0.0.1',
    '--sfu_host', '127.0.0.1', '--sfu_port', '8886', '--max_players', '1', '--player_token_file', f('token.txt'), '--peer_options_file', f('peer.json'), '--log_folder', f('logs'), '--log_max_files', '3'], { onText: watchPlayers, onEnd: () => { players.clear(); setTimeout(startServer, 2000); } });
}
// Friends open a fixed page on GitHub. This PC only reaches outward to the meeting points; nothing can connect in.
const meet = require('./meet.cjs'); let door = null, up = 0;
async function openDoor() {
  door = await meet.host(password, `ws://127.0.0.1:${PORT}/?token=${token}`, { log: (t) => { log(t); if (door) { up = door.ready(); show(); } } });
}
// Tuned for quick response over the internet; your own game on this PC keeps its own settings.
const FAST = {"width": 1280, "height": 720, "fps": 60, "kbps": 6000, "cvars": {"PixelStreaming2.WebRTC.VideoPacing.Factor": 10, "PixelStreaming2.WebRTC.VideoPacing.MaxDelay": 5}, "args": []};
function startGame() {
  const t0 = Date.now(); gameState = 'running'; show();
  let fast = FAST; try { fast = { ...FAST, ...JSON.parse(fs.readFileSync(f('tune.json'), 'utf8')) }; } catch { /* built-in values */ }
  const cv = { 'PixelStreaming2.WebRTC.Fps': fast.fps, 'PixelStreaming2.WebRTC.MaxBitrate': fast.kbps * 1000, 'PixelStreaming2.WebRTC.StartBitrate': Math.min(3000, fast.kbps) * 1000, 'r.VSync': 0, ...fast.cvars };
  run('game', game, ['-BWStream', '-RenderOffscreen', `-ResX=${fast.width}`, `-ResY=${fast.height}`, '-ForceRes', '-Unattended', `-PixelStreamingConnectionURL=ws://127.0.0.1:${GAMEPORT}`, '-PixelStreamingID=Birdwatch',
    `-PixelStreamingWebRTCMaxBitrate=${fast.kbps * 1000}`, `-PixelStreamingWebRTCFps=${fast.fps}`, '-dpcvars=' + Object.entries(cv).map((x) => x.join('=')).join(','),
    '-windowed', ...(fast.args || [])],
    { stdio: 'ignore', cwd: path.dirname(game), onEnd: () => {
      quick = Date.now() - t0 < 30000 ? quick + 1 : 0;
      if (quick >= 3) { gameState = 'keeps closing by itself; stopped trying'; return show(); }
      gameState = 'restarting'; show(); setTimeout(startGame, 3000); } });
}
if (!fs.existsSync(game)) { console.log('The packaged game is missing: ' + game); process.exit(1); }
process.on('SIGHUP', stop); process.on('SIGINT', stop); process.on('SIGBREAK', stop); process.on('uncaughtException', (e) => { log(e.stack); stop(); });
if (process.stdin.isTTY) { process.stdin.setRawMode(true); process.stdin.on('data', (d) => { if (/^(q|\x03)$/i.test(String(d))) stop(); }); }
setInterval(() => { if (fs.existsSync(f('again.flag'))) { fs.unlinkSync(f('again.flag')); kill(kids.game); } if (fs.existsSync(f('stop.flag'))) { fs.unlinkSync(f('stop.flag')); stop(); } }, 1000);
if (fs.existsSync(f('stop.flag'))) fs.unlinkSync(f('stop.flag'));
show(); startServer(); openDoor(); setTimeout(startGame, 1500);
