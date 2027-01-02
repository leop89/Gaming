# plays the built game in WebKit, the engine family behind Safari and every iPhone browser: webkit.py OUT.png [touch]
import gi, sys, json, functools, threading, http.server
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import Gtk, WebKit2, GLib
OUT = sys.argv[1]; T = 'touch' in sys.argv; W, H = (844, 390) if T else (1100, 620)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8799), functools.partial(Q, directory='/home/claude/build3d/dist3')); threading.Thread(target=srv.serve_forever, daemon=True).start()
win = Gtk.OffscreenWindow() if False else Gtk.Window(); win.set_default_size(W, H); ucm = WebKit2.UserContentManager(); v = WebKit2.WebView.new_with_user_content_manager(ucm)
st = v.get_settings(); st.set_enable_webgl(True); st.set_enable_write_console_messages_to_stdout(True); st.set_hardware_acceleration_policy(WebKit2.HardwareAccelerationPolicy.ALWAYS); st.set_media_playback_requires_user_gesture(False)
ucm.add_script(WebKit2.UserScript.new("window.__noLoop=true;window.__noAutoQuality=true;window.__noHD=true;window.__err=[];addEventListener('error',e=>__err.push(e.message));addEventListener('unhandledrejection',e=>__err.push('promise '+e.reason))", WebKit2.UserContentInjectedFrames.ALL_FRAMES, WebKit2.UserScriptInjectionTime.START, None, None))
win.add(v); win.show_all(); v.load_uri('http://127.0.0.1:8799/index.html' + ('?touch' if T else '')); n = [0]
def js(code, then): v.evaluate_javascript(code, -1, None, None, None, lambda o, r: then(o.evaluate_javascript_finish(r)) if True else None)
def done(x): print('RESULT', x.to_string()); import subprocess; subprocess.run(['import', '-window', 'root', OUT]); Gtk.main_quit()
def poll():
    n[0] += 1
    def got(x):
        s = x.to_string()
        if s == 'ready' or n[0] > 90:
            js("""(()=>{try{document.getElementById('settingsBtn').click();document.querySelectorAll('#setQual button')[%d].click();document.getElementById('settingsBack').click();document.getElementById('startBtn').click();for(let i=0;i<200;i++){__g.player.hp=100;__g.sim(.05)}__g.hud(.05);__g.frame();const c=document.createElement('canvas').getContext('webgl2');return JSON.stringify({state:__g.state,wave:__g.dbg.wave,people:__g.allies.length,sounds:__g.audioState&&__g.audioState.sounds,audio:__g.audioState&&__g.audioState.state,ua:navigator.userAgent.slice(0,90),err:__err})}catch(e){return 'FAIL '+e.message+' '+(e.stack||'').slice(0,300)+JSON.stringify(__err)}})()""" % (0 if T else 1), lambda x: (GLib.timeout_add(1500, lambda: (done(x), False)[1])))
        else: GLib.timeout_add(1000, poll)
    js("(()=>{const b=document.getElementById('startBtn');return !b?'no page':b.disabled?document.getElementById('loadText').textContent+JSON.stringify(window.__err||[]):'ready'})()", got); return False
GLib.timeout_add(3000, poll); GLib.timeout_add(170000, Gtk.main_quit); Gtk.main()
