var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var meet_exports = {};
__export(meet_exports, {
  MeetSocket: () => MeetSocket,
  SERVICES: () => SERVICES,
  host: () => host,
  keysFrom: () => keysFrom
});
module.exports = __toCommonJS(meet_exports);
const SERVICES = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt", "wss://test.mosquitto.org:8081/mqtt", "wss://mqtt.eclipseprojects.io:443/mqtt"];
const enc = new TextEncoder(), dec = new TextDecoder(), hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const rand = (n) => crypto.getRandomValues(new Uint8Array(n));
async function keysFrom(password) {
  const base = await crypto.subtle.importKey("raw", enc.encode(password.trim().toLowerCase()), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode("rampage-stream-v2"), iterations: 6e5 }, base, 384);
  return { key: await crypto.subtle.importKey("raw", bits.slice(0, 32), "AES-GCM", false, ["encrypt", "decrypt"]), topic: "rmpg/" + hex(bits.slice(32)) };
}
async function seal(key, way, obj) {
  const iv = rand(12), body = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(way) }, key, enc.encode(JSON.stringify(obj))));
  const out = new Uint8Array(12 + body.length);
  out.set(iv);
  out.set(body, 12);
  return out;
}
async function open(key, way, buf) {
  try {
    return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12), additionalData: enc.encode(way) }, key, buf.slice(12))));
  } catch {
    return null;
  }
}
class Service {
  constructor(url, sub, onData, onState, WS) {
    Object.assign(this, { url, sub, onData, onState, WS, up: false, wait: 1e3, dead: false, rest: new Uint8Array(0) });
    this.go();
  }
  pack(type, ...parts) {
    const n = parts.reduce((a, p) => a + p.length, 0), len = [];
    let x = n;
    do {
      let b = x % 128;
      x = x >> 7;
      if (x) b |= 128;
      len.push(b);
    } while (x);
    const o = new Uint8Array(1 + len.length + n);
    o[0] = type;
    o.set(len, 1);
    let i = 1 + len.length;
    for (const p of parts) {
      o.set(p, i);
      i += p.length;
    }
    return o;
  }
  str(s) {
    const b = enc.encode(s), o = new Uint8Array(b.length + 2);
    o[0] = b.length >> 8;
    o[1] = b.length & 255;
    o.set(b, 2);
    return o;
  }
  go() {
    if (this.dead) return;
    let ws;
    this.rest = new Uint8Array(0);
    try {
      ws = this.ws = new this.WS(this.url, ["mqtt"]);
    } catch {
      return this.again();
    }
    ws.binaryType = "arraybuffer";
    const slow = setTimeout(() => {
      try {
        ws.close();
      } catch {
      }
      this.lost(ws);
    }, 9e3);
    ws.onopen = () => ws.send(this.pack(16, this.str("MQTT"), new Uint8Array([4, 2, 0, 30]), this.str("r" + hex(rand(10)))));
    ws.onmessage = (e) => {
      const d = new Uint8Array(e.data), a = new Uint8Array(this.rest.length + d.length);
      a.set(this.rest);
      a.set(d, this.rest.length);
      this.rest = a;
      this.read(() => clearTimeout(slow));
    };
    ws.onerror = () => {
    };
    ws.onclose = () => {
      clearTimeout(slow);
      this.lost(ws);
    };
  }
  read(ready) {
    for (; ; ) {
      const a = this.rest;
      let i = 1, len = 0, m = 1, b;
      if (a.length < 2) return;
      do {
        if (i >= a.length) return;
        b = a[i++];
        len += (b & 127) * m;
        m *= 128;
      } while (b & 128);
      if (a.length < i + len) return;
      const type = a[0] >> 4, p = a.slice(i, i + len);
      this.rest = a.slice(i + len);
      if (type === 2) {
        if (p[1]) {
          this.ws.close();
          return;
        }
        this.ws.send(this.pack(130, new Uint8Array([0, 1]), this.str(this.sub), new Uint8Array([0])));
      } else if (type === 9) {
        ready();
        this.up = true;
        this.wait = 1e3;
        clearInterval(this.beat);
        this.beat = setInterval(() => {
          try {
            this.ws.send(new Uint8Array([192, 0]));
          } catch {
          }
        }, 2e4);
        this.onState(this);
      } else if (type === 3) {
        const n = p[0] << 8 | p[1];
        this.onData(p.slice(2 + n + (a[0] >> 1 & 3 ? 2 : 0)), dec.decode(p.slice(2, 2 + n)));
      }
    }
  }
  lost(ws) {
    if (ws !== this.ws || !this.ws) return;
    this.ws = null;
    const was = this.up;
    this.up = false;
    clearInterval(this.beat);
    if (was) this.met = true;
    if (was || !this.told) {
      this.told = true;
      this.onState(this);
    }
    this.again();
  }
  // a meeting point that has never answered is asked less and less often; one we have used is tried again quickly
  again() {
    if (this.dead) return;
    setTimeout(() => this.go(), this.wait);
    this.wait = Math.min(this.wait * 2, !this.met && (this.tries = (this.tries || 0) + 1) > 12 ? 9e5 : 3e4);
  }
  send(topic, body) {
    if (this.up) try {
      this.ws.send(this.pack(48, this.str(topic), body));
    } catch {
    }
  }
  close() {
    this.dead = true;
    clearInterval(this.beat);
    try {
      this.ws && this.ws.close();
    } catch {
    }
  }
}
class Line {
  constructor(sid, send, deliver, gone) {
    Object.assign(this, { sid, sendRaw: send, deliver, gone, out: [], next: 1, want: 1, held: /* @__PURE__ */ new Map(), heard: Date.now() });
    this.t = setInterval(() => {
      if (Date.now() - this.heard > 4e4) return this.end();
      const now = Date.now();
      for (const m of this.out) if (now - m.at > 1500) {
        m.at = now;
        this.push(m);
      }
      if (now - (this.said || 0) > 8e3) this.raw({ a: this.want - 1 });
    }, 500);
  }
  raw(o) {
    this.said = Date.now();
    this.sendRaw({ s: this.sid, ...o });
  }
  push(m) {
    this.raw({ n: m.n, d: m.d, a: this.want - 1 });
  }
  send(d) {
    const m = { n: this.next++, d, at: Date.now() };
    this.out.push(m);
    this.push(m);
  }
  take(o) {
    this.heard = Date.now();
    if (typeof o.a === "number") this.out = this.out.filter((m) => m.n > o.a);
    if (o.x) return this.end();
    if (!o.n) return;
    if (o.n >= this.want && o.n < this.want + 500) this.held.set(o.n, o.d);
    while (this.held.has(this.want)) {
      const d = this.held.get(this.want);
      this.held.delete(this.want++);
      this.deliver(d);
    }
    clearTimeout(this.ackT);
    this.ackT = setTimeout(() => this.raw({ a: this.want - 1 }), 60);
  }
  end(tell) {
    if (this.over) return;
    this.over = true;
    if (tell) this.raw({ x: 1 });
    clearInterval(this.t);
    clearTimeout(this.ackT);
    this.gone();
  }
}
async function host(password, localUrl, { services = SERVICES, WS = WebSocket, log = () => {
} } = {}) {
  const { key, topic } = await keysFrom(password), lines = /* @__PURE__ */ new Map(), used = /* @__PURE__ */ new Set();
  let list = [];
  const say = async (o) => {
    const b = await seal(key, "down", o);
    for (const s of list) s.send(topic + "/d/" + o.s, b);
  };
  const got = async (buf) => {
    if (buf.length > 2e5) return;
    const o = await open(key, "up", buf);
    if (!o || !/^[0-9a-f]{32}$/.test(o.s)) return;
    let l = lines.get(o.s);
    if (!l) {
      if (used.has(o.s) || o.n !== 1 || lines.size >= 4) return;
      used.add(o.s);
      log("player line opened");
      for (const x of [...lines.values()]) if (Date.now() - x.heard > 13e3) x.end(true);
      const ws = new WS(localUrl), wait = [];
      l = new Line(o.s, say, (d) => {
        if (d === "hello") return;
        if (d.startsWith("#note ")) return log("player says " + d.slice(6, 500).replace(/[^\x20-\x7e]/g, ""));
        ws.readyState === 1 ? ws.send(d) : wait.push(d);
      }, () => {
        lines.delete(o.s);
        try {
          ws.close();
        } catch {
        }
        log("player line closed");
      });
      lines.set(o.s, l);
      ws.onopen = () => {
        for (const d of wait) ws.send(d);
      };
      ws.onmessage = (e) => l.send(String(e.data));
      ws.onerror = () => {
      };
      ws.onclose = () => l.end(true);
    }
    l.take(o);
  };
  list = services.map((u) => new Service(u, topic + "/u", got, (s) => log(`${s.up ? "joined" : "lost"} ${new URL(u).hostname}`), WS));
  return { ready: () => list.filter((s) => s.up).length, close: () => {
    for (const l of [...lines.values()]) l.end(true);
    setTimeout(() => list.forEach((s) => s.close()), 300);
  } };
}
class MeetSocket {
  constructor(password, { services = SERVICES, WS = WebSocket } = {}) {
    this.readyState = 0;
    const sid = hex(rand(16));
    keysFrom(password).then(({ key, topic }) => {
      const say = async (o) => {
        const b = await seal(key, "up", o);
        for (const s of this.list) s.send(topic + "/u", b);
      };
      this.line = new Line(sid, say, (d) => {
        if (this.readyState === 0) {
          this.readyState = 1;
          this.onopen && this.onopen({});
        }
        this.onmessage && this.onmessage({ data: d });
      }, () => this.done());
      this.list = services.map((u) => new Service(u, topic + "/d/" + sid, async (b) => {
        const o = await open(key, "down", b);
        if (o && o.s === sid && this.line) this.line.take(o);
      }, () => {
      }, WS));
      seal(key, "up", { s: sid, x: 1 }).then((b) => {
        this.bye = () => {
          for (const s of this.list) s.send(topic + "/u", b);
        };
      });
      if (this.readyState === 3) return this.close();
      this.line.send("hello");
    });
  }
  leave() {
    if (this.bye && this.readyState === 1) this.bye();
  }
  get online() {
    return (this.list || []).filter((s) => s.up).length;
  }
  send(d) {
    if (this.line && this.readyState === 1) this.line.send(d);
  }
  done() {
    if (this.readyState === 3) return;
    this.readyState = 3;
    setTimeout(() => (this.list || []).forEach((s) => s.close()), 400);
    this.onclose && this.onclose({ code: 1e3, reason: "" });
  }
  close() {
    if (this.line) this.line.end(true);
    this.done();
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MeetSocket,
  SERVICES,
  host,
  keysFrom
});
