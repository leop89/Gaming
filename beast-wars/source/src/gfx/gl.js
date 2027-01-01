// Thin WebGL2 wrapper: programs, meshes, render targets.
export class GL {
  constructor(canvas) {
    const g = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!g) throw new Error('no-webgl2');
    this.g = g; this.hdr = !!g.getExtension('EXT_color_buffer_float') || !!g.getExtension('EXT_color_buffer_half_float'); g.getExtension('OES_texture_float_linear'); this.empty = g.createVertexArray(); this.calls = 0;
  }
  program(vs, fs) {
    const g = this.g, p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h); }
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS) && !g.isContextLost()) throw new Error(g.getProgramInfoLog(p)); const u = {}; const n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i), k = a.name.replace('[0]', ''); u[k] = g.getUniformLocation(p, a.name); } return { p, u };
  }
  mesh(m) {
    const g = this.g, d = m.data(), vao = g.createVertexArray(); g.bindVertexArray(vao); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, d.v, g.STATIC_DRAW);
    for (const [i, n, o] of [[0, 3, 0], [1, 3, 3], [2, 4, 6], [3, 3, 10]]) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, g.FLOAT, false, 52, o * 4); } g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, d.i, g.STATIC_DRAW); g.bindVertexArray(null); return { vao, n: d.i.length };
  }
  // A sculpted beast: packed points, four bones each, and two pictures
  async sculpt(d) {
    const g = this.g, t = atob(d.bin), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); const A = Object.fromEntries(d.arrays.map(([k, o, n, ty]) => [k, [b.subarray(o, o + n * { uint8: 1, int8: 1, uint16: 2, uint32: 4 }[ty]), ty]])), vao = g.createVertexArray(); g.bindVertexArray(vao);
    for (const [i, k, n, ty, norm] of [[0, 'pos', 3, g.UNSIGNED_SHORT, true], [1, 'nor', 3, g.BYTE, true], [2, 'uv', 2, g.UNSIGNED_SHORT, true], [3, 'ji', 4, g.UNSIGNED_BYTE, false], [4, 'jw', 4, g.UNSIGNED_BYTE, true], [5, 'fx', 1, g.UNSIGNED_BYTE, true]]) { g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, A[k][0], g.STATIC_DRAW); g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, ty, norm, 0, 0); }
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, A.ix[0], g.STATIC_DRAW); g.bindVertexArray(null); const aniso = g.getExtension('EXT_texture_filter_anisotropic');
    const pic = async (s) => { const img = await createImageBitmap(await (await fetch('data:image/webp;base64,' + s)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none', imageOrientation: 'flipY' }), x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, img); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); if (aniso) g.texParameterf(g.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); return x; };
    return { vao, rig: d.rig, n: d.tris * 3, type: A.ix[1] === 'uint32' ? g.UNSIGNED_INT : g.UNSIGNED_SHORT, lo: d.lo, size: d.hi.map((v, i) => v - d.lo[i]), col: await pic(d.col), ilm: await pic(d.ilm) };
  }
  draw(m) { const g = this.g; g.bindVertexArray(m.vao); g.drawElements(g.TRIANGLES, m.n, m.type || g.UNSIGNED_INT, 0); this.calls++; }
  full() { const g = this.g; g.bindVertexArray(this.empty); g.drawArrays(g.TRIANGLES, 0, 3); this.calls++; }
  tex(w, h, hdr = true) { const g = this.g, t = g.createTexture(), f = hdr && this.hdr; g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, f ? g.RGBA16F : g.RGBA8, w, h, 0, g.RGBA, f ? g.HALF_FLOAT : g.UNSIGNED_BYTE, null); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); return t; }
  target(w, h, samples = 0, depth = false) {
    const g = this.g, t = { w, h, tex: this.tex(w, h), fb: g.createFramebuffer(), rb: [] }; g.bindFramebuffer(g.FRAMEBUFFER, t.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t.tex, 0);
    const buf = (f, at, s) => { const b = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, b); s ? g.renderbufferStorageMultisample(g.RENDERBUFFER, s, f, w, h) : g.renderbufferStorage(g.RENDERBUFFER, f, w, h); g.framebufferRenderbuffer(g.FRAMEBUFFER, at, g.RENDERBUFFER, b); t.rb.push(b); };
    if (samples) { const f = this.hdr ? g.RGBA16F : g.RGBA8, max = g.getInternalformatParameter(g.RENDERBUFFER, f, g.SAMPLES)?.[0] || 0; samples = Math.min(samples, max); }
    if (samples) { t.ms = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, t.ms); buf(this.hdr ? g.RGBA16F : g.RGBA8, g.COLOR_ATTACHMENT0, samples); buf(g.DEPTH_COMPONENT24, g.DEPTH_ATTACHMENT, samples); } else if (depth) buf(g.DEPTH_COMPONENT24, g.DEPTH_ATTACHMENT, 0);
    g.bindFramebuffer(g.FRAMEBUFFER, null); return t;
  }
  resolve(t) { if (!t.ms) return; const g = this.g; g.bindFramebuffer(g.READ_FRAMEBUFFER, t.ms); g.bindFramebuffer(g.DRAW_FRAMEBUFFER, t.fb); g.blitFramebuffer(0, 0, t.w, t.h, 0, 0, t.w, t.h, g.COLOR_BUFFER_BIT, g.NEAREST); }
  free(t) { if (!t) return; const g = this.g; g.deleteTexture(t.tex); g.deleteFramebuffer(t.fb); if (t.ms) g.deleteFramebuffer(t.ms); t.rb.forEach((b) => g.deleteRenderbuffer(b)); }
  shadow(size) { const g = this.g, t = g.createTexture(), fb = g.createFramebuffer(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT24, size, size, 0, g.DEPTH_COMPONENT, g.UNSIGNED_INT, null); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL]]) g.texParameteri(g.TEXTURE_2D, k, v);
    g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, t, 0); g.drawBuffers([g.NONE]); g.readBuffer(g.NONE); g.bindFramebuffer(g.FRAMEBUFFER, null); return { tex: t, fb, w: size, h: size, rb: [] }; }
}
