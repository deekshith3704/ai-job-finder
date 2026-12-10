"use client";

import { memo, useEffect, useRef } from "react";

/**
 * Plays /hero/crystal.mp4 and removes its light-grey studio background live,
 * with a small WebGL shader, so the crystal floats on the dark page.
 * The same keyed frame is drawn a second time, flipped and faded, as a floor reflection.
 */

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main(){ uv = p*0.5+0.5; uv.y = 1.0-uv.y; gl_Position = vec4(p,0.,1.); }`;

const FRAG = `
precision mediump float;
varying vec2 uv;
uniform sampler2D tex;
uniform vec3 bg;      // studio background colour
uniform float boost;  // brighten the glass a little on the dark page
void main(){
  vec4 c = texture2D(tex, uv);
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float sat = mx - mn;
  float dark = dot(bg - c.rgb, vec3(0.333));          // how much darker than the backdrop
  float k = dark * 1.1 + sat * 2.2;                    // purple glass is dark AND saturated
  float a = smoothstep(0.05, 0.28, k);
  // hide the generator watermark in the bottom-right corner
  a *= 1.0 - smoothstep(0.0, 0.03, 0.08 - length((uv - vec2(0.908, 0.835)) * vec2(1.78, 1.0)));
  // soft vignette so nothing hard-edged reaches the frame border
  vec2 d = abs(uv - 0.5) * 2.0;
  a *= 1.0 - smoothstep(0.82, 1.0, max(d.x, d.y));

  // --- prism dispersion: red and blue channels sampled slightly apart, outward from the centre
  vec2 dir = (uv - vec2(0.5, 0.48)) * 0.012;
  float r = texture2D(tex, uv + dir).r;
  float b = texture2D(tex, uv - dir).b;
  vec3 col = vec3(r, c.g, b);

  // --- colour grade: magenta on the left faces, cyan/electric blue on the right
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  vec3 magenta = vec3(1.0, 0.42, 0.92);
  vec3 cyan    = vec3(0.30, 0.78, 1.0);
  vec3 tint = mix(magenta, cyan, smoothstep(0.36, 0.62, uv.x + (0.5 - uv.y) * 0.25));
  col = mix(col, col * tint * 1.7, 0.55);

  // --- rainbow fringes on bright facets and edges (thin-film style spectrum)
  vec3 spectrum = 0.5 + 0.5 * cos(6.2831 * (lum * 1.8 + uv.y * 1.2 + uv.x * 0.6 + vec3(0.0, 0.33, 0.67)));
  float hi = smoothstep(0.42, 0.85, lum);
  col += spectrum * hi * 0.35;

  col *= boost;
  gl_FragColor = vec4(col * a, a);                     // premultiplied alpha
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

type Ctx = { gl: WebGLRenderingContext; prog: WebGLProgram; buf: WebGLBuffer; tex: WebGLTexture };

/** Compiles the keying shader on one canvas. Returns null if WebGL is unavailable. */
function setup(cv: HTMLCanvasElement): Ctx | null {
  const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true });
  if (!gl || gl.isContextLost()) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  const buf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform3f(gl.getUniformLocation(prog, "bg"), 0.86, 0.865, 0.87);
  gl.uniform1f(gl.getUniformLocation(prog, "boost"), 1.35);
  return { gl, prog, buf, tex };
}

/**
 * Runs once per mount, not on every parent re-render: sets up WebGL, draws each video frame,
 * rebuilds itself if the browser drops the context, and frees GPU memory on unmount.
 */
function useKeyedVideo(
  video: React.RefObject<HTMLVideoElement | null>,
  main: React.RefObject<HTMLCanvasElement | null>,
  refl: React.RefObject<HTMLCanvasElement | null>
) {
  useEffect(() => {
    const v = video.current;
    const canvases = [main.current, refl.current].filter((c): c is HTMLCanvasElement => !!c);
    if (!v || canvases.length === 0) return;

    const ctxs = new Map<HTMLCanvasElement, Ctx>();
    const init = (cv: HTMLCanvasElement) => {
      const c = setup(cv);
      if (c) ctxs.set(cv, c);
      else ctxs.delete(cv);
    };
    canvases.forEach(init);

    const onLost = (e: Event) => {
      e.preventDefault(); // lets the browser restore the context
      ctxs.delete(e.target as HTMLCanvasElement);
    };
    const onRestored = (e: Event) => init(e.target as HTMLCanvasElement);
    canvases.forEach((cv) => {
      cv.addEventListener("webglcontextlost", onLost);
      cv.addEventListener("webglcontextrestored", onRestored);
    });

    let raf = 0;
    const draw = () => {
      // the clip's first frame is black: loop from 0.1s and never draw it
      if (v.currentTime > v.duration - 0.08) v.currentTime = 0.1;
      if (v.readyState >= 2 && v.currentTime >= 0.05) {
        const w = v.videoWidth / 2;
        const h = v.videoHeight / 2;
        for (const [cv, { gl }] of ctxs) {
          if (cv.width !== w || cv.height !== h) {
            cv.width = w;
            cv.height = h;
            gl.viewport(0, 0, w, h);
          }
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const restart = () => {
      v.currentTime = 0.1;
      v.play().catch(() => {});
    };
    v.addEventListener("ended", restart);
    v.play().catch(() => {});

    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("ended", restart);
      v.pause();
      canvases.forEach((cv) => {
        cv.removeEventListener("webglcontextlost", onLost);
        cv.removeEventListener("webglcontextrestored", onRestored);
      });
      // free GPU resources. The context itself is kept: Next.js may keep this page alive in the
      // background and re-run this effect on the same canvas when the user comes back.
      for (const { gl, prog, buf, tex } of ctxs.values()) {
        gl.deleteTexture(tex);
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
      }
      ctxs.clear();
    };
  }, [video, main, refl]);
}

// memo: typing in a form next to the crystal must not re-render it
export default memo(function CrystalVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const main = useRef<HTMLCanvasElement>(null);
  const refl = useRef<HTMLCanvasElement>(null);
  useKeyedVideo(video, main, refl);
  const TIP = 91; // crystal tip height, as % of the video frame

  return (
    <div className="relative h-full w-full">
      <video ref={video} src="/hero/crystal.mp4" muted playsInline autoPlay preload="auto" className="hidden" />

      {/* Everything is laid out in the video's own 16:9 frame, so the floor always meets the tip. */}
      <div className="absolute left-[52%] top-[20%] aspect-video w-[92%] -translate-x-1/2">
        {/* violet aura behind the glass */}
        <div className="absolute left-1/2 top-[45%] h-[60%] w-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris-500/30 blur-[80px]" />

        {/* ===== Floor: everything is positioned from the crystal tip (TIP) ===== */}
        <div className="pointer-events-none absolute inset-x-[-45%] bottom-[-60%]" style={{ top: `${TIP}%` }}>
          {/* glossy floor surface: lit sheen near the horizon, falling off toward the viewer */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(88,72,170,0.38) 0%, rgba(40,32,96,0.22) 18%, rgba(10,8,28,0) 60%)",
              maskImage: "radial-gradient(60% 120% at 50% 0%, #000 35%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(60% 120% at 50% 0%, #000 35%, transparent 75%)",
            }}
          />

          {/* light fans spreading along the floor: warm magenta left, cyan-blue right */}
          <div className="absolute left-[14%] top-0 h-[40%] w-[44%] -translate-y-[28%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,110,220,0.7),rgba(217,70,239,0.3)_45%,transparent)] blur-[22px] mix-blend-screen" />
          <div className="absolute right-[10%] top-0 h-[40%] w-[46%] -translate-y-[28%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(70,190,255,0.7),rgba(59,110,246,0.3)_45%,transparent)] blur-[22px] mix-blend-screen" />
          <div className="absolute left-1/2 top-0 h-[22%] w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(245,235,255,0.85),rgba(180,150,255,0.3)_45%,transparent)] blur-[10px] mix-blend-screen" />

          {/* prism caustics: soft rainbow bands thrown across the floor */}
          <div
            className="absolute left-1/2 top-0 h-[30%] w-[70%] -translate-x-1/2 opacity-55 blur-[14px] mix-blend-screen"
            style={{
              background:
                "linear-gradient(90deg, transparent 4%, #ff4fd8 18%, #a855f7 30%, #6366f1 40%, transparent 48%, transparent 52%, #3b82f6 60%, #22d3ee 72%, #a78bfa 84%, transparent 96%)",
              maskImage: "radial-gradient(55% 100% at 50% 0%, #000 20%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(55% 100% at 50% 0%, #000 20%, transparent 80%)",
            }}
          />

          {/* the horizon highlight line, split into a spectrum */}
          <div className="absolute left-[4%] right-[4%] top-0 h-[2px] -translate-y-1/2 bg-[linear-gradient(90deg,transparent,#ff6ad5_15%,#c084fc_32%,#fff_48%,#fff_52%,#7dd3fc_66%,#60a5fa_82%,transparent)] blur-[0.6px]" />
          <div className="absolute left-[10%] right-[10%] top-0 h-[8px] -translate-y-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,106,213,0.5)_20%,rgba(255,255,255,0.6)_50%,rgba(56,189,248,0.5)_80%,transparent)] blur-[5px]" />
          <div className="absolute left-1/2 top-0 h-[14px] w-[14%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/75 blur-[8px]" />

          {/* wet-floor smear: vertical light streak running down from the tip */}
          <div className="absolute left-1/2 top-0 h-[38%] w-[7%] -translate-x-1/2 bg-[linear-gradient(to_bottom,rgba(230,200,255,0.6),rgba(56,140,255,0.2)_50%,transparent)] blur-[10px]" />
        </div>

        {/* haze band just above the horizon */}
        <div
          className="pointer-events-none absolute inset-x-[-40%] h-[16%] -translate-y-full"
          style={{
            top: `${TIP}%`,
            background: "linear-gradient(to top, rgba(150,120,255,0.22), rgba(120,90,230,0.06) 60%, transparent)",
            maskImage: "linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)",
          }}
        />

        {/* reflection: the keyed frame flipped around the tip, stretched and softened like a wet floor */}
        <canvas
          ref={refl}
          className="absolute inset-0 h-full w-full opacity-70 mix-blend-screen"
          style={{
            transform: "scaleY(-1.15)",
            transformOrigin: `50% ${TIP}%`,
            filter: "blur(2.5px) saturate(1.6)",
            maskImage: `linear-gradient(to top, transparent ${99.5 - TIP}%, #000 ${100 - TIP}%, rgba(0,0,0,0.35) ${114 - TIP}%, transparent ${134 - TIP}%)`,
            WebkitMaskImage: `linear-gradient(to top, transparent ${99.5 - TIP}%, #000 ${100 - TIP}%, rgba(0,0,0,0.35) ${114 - TIP}%, transparent ${134 - TIP}%)`,
          }}
        />

        {/* the crystal */}
        <canvas ref={main} className="absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
});
