import { useEffect, useRef, useState } from "react";

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Adapted from Codrops TextCharacterAnimations #19 Caustics:
// 6 plane waves refract light exclusively through the letterforms, then calm cleanly into native DOM text.
const FRAG = `#version 300 es
precision highp float;

uniform sampler2D uTex;
uniform vec2 uSize;
uniform float uTime;
uniform float uDuration;
uniform float uFontSize;

in vec2 vUv;
out vec4 fragColor;

const int WAVES = 6;
const float FLOW = 1.5;
const float STRENGTH = 0.24;
const float SLOW = 0.26;
const float SOFTEN = 0.42;
const float PEAK = 1.28;

vec2 slope(vec2 q, float tau, vec2 d[WAVES], float n[WAVES], float sp[WAVES], float ph[WAVES]) {
  vec2 g = vec2(0.0);
  for (int i = 0; i < WAVES; i++) {
    float p = (n[i] / uFontSize) * dot(d[i], q) - sp[i] * tau + ph[i];
    g += d[i] * cos(p);
  }
  return g / sqrt(float(WAVES));
}

vec3 bend(vec2 q, float tau, vec2 d[WAVES], float n[WAVES], float sp[WAVES], float ph[WAVES]) {
  vec3 c = vec3(0.0);
  for (int i = 0; i < WAVES; i++) {
    float k = n[i] / uFontSize;
    float p = k * dot(d[i], q) - sp[i] * tau + ph[i];
    vec2 dir = d[i];
    c -= k * sin(p) * vec3(dir.x * dir.x, dir.y * dir.y, dir.x * dir.y);
  }
  return c / sqrt(float(WAVES));
}

void main() {
  vec2 d[WAVES];
  d[0] = vec2(cos(0.35), sin(0.35));
  d[1] = vec2(cos(1.25), sin(1.25));
  d[2] = vec2(cos(2.05), sin(2.05));
  d[3] = vec2(cos(2.90), sin(2.90));
  d[4] = vec2(cos(3.95), sin(3.95));
  d[5] = vec2(cos(5.10), sin(5.10));

  float n[WAVES];
  n[0] = 6.28318 / 1.30;
  n[1] = 6.28318 / 1.00;
  n[2] = 6.28318 / 0.85;
  n[3] = 6.28318 / 0.72;
  n[4] = 6.28318 / 0.62;
  n[5] = 6.28318 / 0.55;

  float sp[WAVES];
  for (int i = 0; i < WAVES; i++) sp[i] = FLOW * sqrt(n[i]);

  float ph[WAVES];
  ph[0] = 0.0; ph[1] = 2.1; ph[2] = 4.4; ph[3] = 1.3; ph[4] = 5.6; ph[5] = 3.7;

  // Top-down pixel space matching canvas drawText coordinates
  vec2 p = vec2(vUv.x * uSize.x, (1.0 - vUv.y) * uSize.y);

  // Smooth diagonal wave arrival from top-left across both lines
  float startOffset = (vUv.x * 0.24) + ((1.0 - vUv.y) * 0.16);
  float t = uTime - startOffset;
  if (t < -0.04) {
    fragColor = vec4(0.0);
    return;
  }

  float u = clamp(t / uDuration, 0.0, 1.0);
  float rough = (1.0 - u * u) * (1.0 - u * u);
  float k = STRENGTH * uFontSize * rough;

  float during = clamp(t, 0.0, uDuration);
  float tau = startOffset + min(t, 0.0) + during - (1.0 - SLOW) * during * during / (2.0 * uDuration) + SLOW * max(t - uDuration, 0.0);

  vec2 q = p - k * slope(p, tau, d, n, sp, ph);
  q = p - k * slope(q, tau, d, n, sp, ph);

  vec3 c = bend(q, tau, d, n, sp, ph);
  float det = (1.0 + k * c.x) * (1.0 + k * c.y) - k * k * c.z * c.z;
  float gather = sqrt(1.0 + SOFTEN * SOFTEN) / sqrt(det * det + SOFTEN * SOFTEN);

  vec2 sampleUv = vec2(q.x / uSize.x, 1.0 - q.y / uSize.y);
  vec4 texel = texture(uTex, clamp(sampleUv, 0.0, 1.0));
  if (texel.a < 0.01) {
    fragColor = vec4(0.0);
    return;
  }

  float appear = smoothstep(-0.04, 0.22, t);
  // Blend smoothly from refracted caustic light directly to exact native texture alpha at u >= 1
  float light = mix(min(texel.a * gather * appear, PEAK), texel.a, smoothstep(0.82, 1.0, u));
  float crest = smoothstep(0.95, 1.28, light) * rough;
  vec3 baseCol = texel.rgb / max(texel.a, 0.001);
  vec3 col = clamp(baseCol + vec3(0.20, 0.17, 0.12) * crest, 0.0, 1.0);
  float outA = clamp(light, 0.0, 1.0);
  fragColor = vec4(col * outA, outA);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

/**
 * Single signature WebGL2 Caustics water-light text reveal.
 * - Pre-hides heading before entering viewport (zero flash of static text before animation)
 * - Compiles shader early (350px before viewport) so frame 1 is instant on arrival
 * - Swaps atomically to pixel-identical DOM <h2> BEFORE freeing the WebGL context (zero end-pop/blast)
 */
export function CausticsText({
  line1,
  line2Italic,
  className = "",
  wrapperClassName = "",
}: {
  line1: string;
  line2Italic: string;
  className?: string;
  wrapperClassName?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // "waiting" = pre-masked until play (no flash!), "playing" = WebGL canvas on top, "done" = pure native DOM
  const [phase, setPhase] = useState<"waiting" | "playing" | "done">(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "done"
      : "waiting"
  );

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const l1El = line1Ref.current;
    const l2El = line2Ref.current;
    if (!wrap || !canvas || !l1El || !l2El) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    let rafId = 0;
    let disposeTimer = 0;
    let disposed = false;
    let prepared = false;
    let played = false;
    let activeGl: WebGL2RenderingContext | null = null;
    let uTimeLoc: WebGLUniformLocation | null = null;
    let glResources: {
      tex: WebGLTexture | null;
      buf: WebGLBuffer | null;
      prog: WebGLProgram | null;
      vs: WebGLShader | null;
      fs: WebGLShader | null;
    } | null = null;

    const releaseGl = () => {
      if (!activeGl) return;
      if (glResources) {
        if (glResources.tex) activeGl.deleteTexture(glResources.tex);
        if (glResources.buf) activeGl.deleteBuffer(glResources.buf);
        if (glResources.prog) activeGl.deleteProgram(glResources.prog);
        if (glResources.vs) activeGl.deleteShader(glResources.vs);
        if (glResources.fs) activeGl.deleteShader(glResources.fs);
        glResources = null;
      }
      activeGl.getExtension("WEBGL_lose_context")?.loseContext();
      activeGl = null;
    };

    const prepare = async () => {
      if (prepared || disposed) return false;
      prepared = true;

      try {
        await document.fonts.ready;
      } catch {
        setPhase("done");
        return false;
      }
      if (disposed) return false;

      const gl = canvas.getContext("webgl2", {
        alpha: true,
        premultipliedAlpha: true,
        preserveDrawingBuffer: true,
      });
      if (!gl) {
        setPhase("done");
        return false;
      }
      activeGl = gl;

      const wrapRect = wrap.getBoundingClientRect();
      if (wrapRect.width < 20 || wrapRect.height < 20) {
        releaseGl();
        setPhase("done");
        return false;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      const pad = 28;
      const w = Math.ceil(wrapRect.width + pad * 2);
      const h = Math.ceil(wrapRect.height + pad * 2);

      const cs1 = getComputedStyle(l1El);
      const cs2 = getComputedStyle(l2El);
      const r1 = l1El.getBoundingClientRect();
      const r2 = l2El.getBoundingClientRect();
      const fontSize = parseFloat(cs1.fontSize) || 56;

      const textCanvas = document.createElement("canvas");
      textCanvas.width = Math.round(w * dpr);
      textCanvas.height = Math.round(h * dpr);
      const ctx = textCanvas.getContext("2d");
      if (!ctx) {
        releaseGl();
        setPhase("done");
        return false;
      }

      ctx.scale(dpr, dpr);
      ctx.textBaseline = "alphabetic";
      if ("letterSpacing" in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          cs1.letterSpacing;
      }

      const drawAlignedLine = (
        text: string,
        rect: DOMRect,
        cs: CSSStyleDeclaration,
        italic: boolean
      ) => {
        ctx.font = `${italic ? "italic " : ""}400 ${fontSize}px ${cs.fontFamily}`;
        ctx.fillStyle = cs.color;
        const m = ctx.measureText(text);
        const ascent = m.fontBoundingBoxAscent || fontSize * 0.8;
        const descent = m.fontBoundingBoxDescent || fontSize * 0.2;
        const baselineInBox = (rect.height + ascent - descent) / 2;
        const x = pad + (rect.left - wrapRect.left);
        const y = pad + (rect.top - wrapRect.top) + baselineInBox;
        ctx.fillText(text, x, y);
      };

      drawAlignedLine(line1, r1, cs1, false);
      drawAlignedLine(line2Italic, r2, cs2, true);

      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) {
        releaseGl();
        setPhase("done");
        return false;
      }

      const prog = gl.createProgram();
      if (!prog) {
        releaseGl();
        setPhase("done");
        return false;
      }
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        releaseGl();
        setPhase("done");
        return false;
      }

      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);

      glResources = { tex, buf, prog, vs, fs };

      canvas.width = textCanvas.width;
      canvas.height = textCanvas.height;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.style.left = `-${pad}px`;
      canvas.style.top = `-${pad}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.uniform2f(gl.getUniformLocation(prog, "uSize"), w, h);
      gl.uniform1f(gl.getUniformLocation(prog, "uDuration"), 1.35);
      gl.uniform1f(gl.getUniformLocation(prog, "uFontSize"), fontSize);
      uTimeLoc = gl.getUniformLocation(prog, "uTime");
      gl.clearColor(0, 0, 0, 0);
      return true;
    };

    const play = async () => {
      if (played || disposed) return;
      played = true;

      if (!prepared) {
        const ok = await prepare();
        if (!ok) return;
      } else if (!activeGl || !uTimeLoc) {
        setPhase("done");
        return;
      }

      if (disposed || !activeGl || !uTimeLoc) return;
      setPhase("playing");

      const t0 = performance.now();
      const totalMs = (1.35 + 0.45) * 1000;

      const frame = (now: number) => {
        if (disposed || !activeGl || !uTimeLoc) return;
        const elapsed = (now - t0) / 1000;
        activeGl.clear(activeGl.COLOR_BUFFER_BIT);
        activeGl.uniform1f(uTimeLoc, elapsed);
        activeGl.drawArrays(activeGl.TRIANGLE_STRIP, 0, 4);

        if (now - t0 < totalMs) {
          rafId = requestAnimationFrame(frame);
        } else {
          // 1) Swap cleanly onto the exact pixel-identical native DOM heading while the calm WebGL frame stays painted
          setPhase("done");
          // 2) Only release the WebGL context after the DOM heading has painted cleanly (zero end flash/blast!)
          disposeTimer = window.setTimeout(() => {
            if (!disposed) releaseGl();
          }, 220);
        }
      };
      rafId = requestAnimationFrame(frame);
    };

    // Pre-compile early before the user even reaches the section
    const preloadIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          preloadIo.disconnect();
          void prepare();
        }
      },
      { rootMargin: "420px 0px" }
    );

    // Trigger frame 1 the moment the heading enters view
    const playIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          playIo.disconnect();
          void play();
        }
      },
      { threshold: 0.25 }
    );

    preloadIo.observe(wrap);
    playIo.observe(wrap);

    return () => {
      disposed = true;
      preloadIo.disconnect();
      playIo.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (disposeTimer) window.clearTimeout(disposeTimer);
      releaseGl();
    };
  }, [line1, line2Italic]);

  return (
    <div ref={wrapRef} className={`relative ${wrapperClassName}`}>
      <h2
        className={`font-display-tight ${className}`}
        style={{ opacity: phase === "done" ? 1 : 0 }}
      >
        <span ref={line1Ref} className="block">
          {line1}
        </span>
        <em ref={line2Ref} className="block italic text-peach">
          {line2Italic}
        </em>
      </h2>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ opacity: phase === "playing" ? 1 : 0 }}
      />
    </div>
  );
}
