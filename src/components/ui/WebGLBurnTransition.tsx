"use client";

import React, { useEffect, useRef } from "react";

interface WebGLBurnTransitionProps {
  /** 0 = untouched at bottom, 1 = completely burned up through the canvas */
  progressRef: React.MutableRefObject<number>;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;

  uniform float u_progress;
  uniform vec2 u_resolution;

  // Fast 2D hash & value noise for organic torn/burnt paper fibers
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // Aspect-corrected coordinates so the tear looks crisp on ultrawide & mobile
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 nUv = vec2(uv.x * aspect * 1.8, uv.y * 2.2);

    // Layer two noise octaves: broad organic silhouette + crisp micro paper tear
    float coarse = fbm(nUv + vec2(2.4, u_progress * 0.15));
    float fine = fbm(nUv * 4.5 + vec2(11.3, 4.1));
    float burnNoise = coarse * 0.72 + fine * 0.28;

    // Height-based burn threshold driven by scroll progress (bottom -> top)
    float threshold = mix(-0.18, 1.18, u_progress);
    float dist = uv.y - (threshold + (burnNoise - 0.5) * 0.34);

    // Above the tear line -> completely transparent (shows the Hero painting)
    if (dist > 0.045) {
      discard;
    }

    // Solid obsidian (#090A0D) that merges seamlessly into AboutStatement
    vec3 obsidian = vec3(0.035, 0.039, 0.051);

    // Dark charred edge
    vec3 charColor = vec3(0.09, 0.06, 0.04);

    // Bright paper/ash rim (matches the Shopify video_1.mp4 torn lip)
    vec3 ashWhite = vec3(0.92, 0.90, 0.86);

    // Subtle warm burnt-orange ember kiss right along the char
    vec3 ember = vec3(0.95, 0.36, 0.02);

    vec3 col = obsidian;
    float alpha = 1.0;

    // Blend obsidian -> dark char -> subtle ember -> crisp fibrous ash edge
    float charBand = smoothstep(-0.04, 0.005, dist);
    col = mix(obsidian, charColor, charBand);

    float emberBand = smoothstep(-0.012, 0.004, dist) * (1.0 - smoothstep(0.004, 0.022, dist));
    col = mix(col, ember, emberBand * 0.85);

    float ashRim = smoothstep(0.008, 0.018, dist) * (1.0 - smoothstep(0.022, 0.042, dist));
    col = mix(col, ashWhite, ashRim * 0.92);

    // Soft feathered alpha at the very top fiber edge
    alpha = 1.0 - smoothstep(0.022, 0.045, dist);

    gl_FragColor = vec4(col, alpha);
  }
`;

export function WebGLBurnTransition({
  progressRef,
  className = "",
}: WebGLBurnTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram()!;
    const vert = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uProgress = gl.getUniformLocation(program, "u_progress");
    const uResolution = gl.getUniformLocation(program, "u_resolution");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const render = () => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uProgress, progressRef.current);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [progressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}