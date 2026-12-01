'use client';

import { useEffect, useRef } from 'react';
import styles from './experience-canvas.module.scss';

type Point = [number, number, number];

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const smoothstep = (value: number) => value * value * (3 - 2 * value);

function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function gaussian(random: () => number) {
  return Math.sqrt(-2 * Math.log(Math.max(random(), .0001))) * Math.cos(Math.PI * 2 * random());
}

function scenePoint(chapter: number, random: () => number): Point {
  const signed = () => random() * 2 - 1;

  if (chapter === 0) {
    const sample = random();
    if (sample < .2) {
      const edge = Math.floor(random() * 4);
      const along = signed();
      return edge < 2 ? [along * .94, edge === 0 ? -.68 : .68, signed() * .12] : [edge === 2 ? -.94 : .94, along * .68, signed() * .12];
    }
    if (sample < .34) return [signed() * .58, signed() * .4, .24 + random() * .14];
    const branches: Point[] = [[-2.5, 1.35, -.08], [2.5, 1.35, .06], [-3.1, 0, .08], [3.1, 0, -.06], [-2.5, -1.35, .04], [2.5, -1.35, -.08]];
    const [endX, endY, endZ] = branches[Math.floor(random() * branches.length)];
    const t = random();
    if (t < .5) {
      const x = endX + (Math.sign(endX) * 1.02 - endX) * (t * 2);
      return [x, endY + signed() * .025, endZ + signed() * .08];
    }
    const y = endY + (Math.sign(endY || 1) * .58 - endY) * ((t - .5) * 2);
    return [Math.sign(endX) * 1.02 + signed() * .025, y, endZ + signed() * .08];
  }

  if (chapter === 1) {
    if (random() < .38) {
      const edge = Math.floor(random() * 4);
      const along = signed();
      return edge < 2 ? [along * 3.3, edge === 0 ? -.08 : .08, signed() * .28] : [edge === 2 ? -.08 : .08, along * 1.9, signed() * .28];
    }
    if (random() < .32) return [signed() * .53, signed() * .38, .25 + random() * .2];
    return [signed() * 3.35, signed() * 1.9, signed() * .38];
  }

  if (chapter === 2) {
    const modules: Point[] = [[-1.75, .92, .2], [1.75, .92, -.1], [-1.75, -.92, .05], [1.75, -.92, .3]];
    if (random() < .28) return [signed() * .22, signed() * .17, .35 + random() * .15];
    const [cx, cy, cz] = modules[Math.floor(random() * modules.length)];
    if (random() < .48) {
      const edge = Math.floor(random() * 4);
      const along = signed() * .78;
      return [cx + (edge < 2 ? along : edge === 2 ? -.78 : .78), cy + (edge < 2 ? edge === 0 ? -.5 : .5 : along * .62), cz];
    }
    return [cx + gaussian(random) * .32, cy + gaussian(random) * .24, cz + signed() * .35];
  }

  if (chapter === 3) {
    const nodes: Point[] = [[-2.7, .8, -.2], [-1.4, -.5, .25], [0, 1, -.35], [1.2, -.65, .15], [2.65, .65, -.1], [.15, -.1, .5], [-2.4, -.9, .25], [2.2, -.9, -.3]];
    if (random() < .68) {
      const [ax, ay, az] = nodes[Math.floor(random() * nodes.length)];
      return [ax + gaussian(random) * .18, ay + gaussian(random) * .18, az + gaussian(random) * .17];
    }
    const [ax, ay, az] = nodes[Math.floor(random() * nodes.length)];
    const [bx, by, bz] = nodes[Math.floor(random() * nodes.length)];
    const t = random();
    return [ax + (bx - ax) * t + signed() * .05, ay + (by - ay) * t + signed() * .05, az + (bz - az) * t + signed() * .05];
  }

  if (chapter === 4) {
    const clouds: Point[] = [[-2.1, .15, -.25], [-.9, .55, .15], [.55, -.12, -.15], [1.8, .35, .3], [2.45, -.25, -.25]];
    const [cx, cy, cz] = clouds[Math.floor(random() * clouds.length)];
    return [cx + gaussian(random) * .5, cy + gaussian(random) * .29, cz + gaussian(random) * .3];
  }

  const latitude = Math.asin(random() * 2 - 1);
  const longitude = random() * Math.PI * 2;
  const radius = 1.45;
  return [radius * Math.cos(latitude) * Math.cos(longitude), radius * Math.sin(latitude), radius * Math.cos(latitude) * Math.sin(longitude)];
}

function sceneLines(chapter: number, random: () => number, count: number): Float32Array {
  const points: number[] = [];
  const push = (a: Point, b: Point) => points.push(...a, ...b);

  if (chapter === 0) {
    for (let i = 0; i < 6; i++) {
      const endX = i % 2 === 0 ? -3.05 : 3.05;
      const endY = i < 2 ? 1.35 : i < 4 ? 0 : -1.35;
      const side = Math.sign(endX);
      const chipY = Math.sign(endY || 1) * (.34 + random() * .25);
      const chipPoint: Point = [side * .96, chipY, .06];
      const elbow: Point = [side * (1.35 + random() * .45), chipY, .02];
      const port: Point = [endX, endY, -.08];
      push(chipPoint, elbow);
      push(elbow, [elbow[0], endY, -.02]);
      push([elbow[0], endY, -.02], port);
    }
    for (let i = 0; i < 12; i++) {
      const x = -.82 + i * .149;
      push([x, -.69, 0], [x, -.9, 0]);
      push([x, .69, 0], [x, .9, 0]);
      const y = -.55 + i * .1;
      push([-.95, y, 0], [-1.14, y, 0]);
      push([.95, y, 0], [1.14, y, 0]);
    }
    for (let i = 0; i < 8; i++) {
      const y = -.31 + i * .09;
      push([-.55, y, .25], [.55, y, .25]);
    }
  } else if (chapter === 1) {
    for (let i = 0; i < 60; i++) {
      const x = (random() * 2 - 1) * 3.2;
      const y = (random() * 2 - 1) * 1.8;
      const horizontal = random() > .5;
      const length = .3 + random() * 1.4;
      const start: Point = [x, y, -.05];
      push(start, horizontal ? [x + length, y, -.05] : [x, y + length, -.05]);
    }
  } else if (chapter === 2) {
    const nodes: Point[] = [[-1.75, .92, .15], [1.75, .92, .15], [-1.75, -.92, .15], [1.75, -.92, .15]];
    for (let i = 0; i < 48; i++) push([0, 0, .1], nodes[i % nodes.length]);
    for (let i = 0; i < 24; i++) {
      const node = nodes[i % nodes.length];
      const [x, y, z] = node;
      const offset = (random() * 2 - 1) * .75;
      push([x, y, z], [x + (i % 2 ? offset : 0), y + (i % 2 ? 0 : offset * .62), z]);
    }
  } else if (chapter === 3) {
    const nodes: Point[] = [[-2.7, .8, -.2], [-1.4, -.5, .25], [0, 1, -.35], [1.2, -.65, .15], [2.65, .65, -.1], [.15, -.1, .5], [-2.4, -.9, .25], [2.2, -.9, -.3]];
    for (let i = 0; i < 60; i++) push(nodes[i % nodes.length], nodes[(i * 3 + 2) % nodes.length]);
  } else if (chapter === 4) {
    const nodes: Point[] = [[-2.1, .15, -.25], [-.9, .55, .15], [.55, -.12, -.15], [1.8, .35, .3], [2.45, -.25, -.25]];
    for (let i = 0; i < 60; i++) push(nodes[i % nodes.length], nodes[(i + 1) % nodes.length]);
  } else {
    for (let latIndex = -2; latIndex <= 2; latIndex++) {
      const latitude = latIndex * .42;
      for (let i = 0; i < 20; i++) {
        const lonA = (i / 20) * Math.PI * 2;
        const lonB = ((i + 1) / 20) * Math.PI * 2;
        const r = 1.45 * Math.cos(latitude);
        push([r * Math.cos(lonA), 1.45 * Math.sin(latitude), r * Math.sin(lonA)], [r * Math.cos(lonB), 1.45 * Math.sin(latitude), r * Math.sin(lonB)]);
      }
    }
  }

  const lineCount = 180;
  while (points.length / 3 < lineCount * 2) {
    if (chapter === 0) {
      const x = (random() * 2 - 1) * 3.2;
      const y = (random() * 2 - 1) * 1.9;
      const length = .12 + random() * .46;
      push([x, y, -.08], random() > .5 ? [x + length, y, -.08] : [x, y + length, -.08]);
    } else {
      const a = scenePoint(chapter, random);
      const b = scenePoint(chapter, random);
      push(a, b);
    }
  }
  return new Float32Array(points.slice(0, count * 6));
}

function createShader(gl: WebGLRenderingContext, type: number, source: string, canvas: HTMLCanvasElement) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    canvas.dataset.webglError = gl.getShaderInfoLog(shader) || 'Shader compilation failed';
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const vertexSource = `
  precision mediump float;
  attribute vec3 aPosition;
  attribute float aSeed;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uProgress;
  uniform float uSize;
  varying float vSeed;
  varying float vDepth;
  void main() {
    vec3 p = aPosition;
    float camera = sin(uProgress * 6.28318) * 0.20 + sin(uProgress * 18.849) * 0.035;
    float c = cos(camera);
    float s = sin(camera);
    p.xz = mat2(c, -s, s, c) * p.xz;
    p.xy += vec2(sin(uTime * 0.23 + aSeed * 37.0), cos(uTime * 0.18 + aSeed * 29.0)) * 0.025;
    p.z += sin(uTime * 0.15 + aSeed * 43.0) * 0.045;
    float depth = max(3.0, 5.2 + p.z);
    float perspective = 1.72 / depth;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 projected = vec2(p.x * perspective / aspect, p.y * perspective);
    gl_Position = vec4(projected, clamp(p.z * 0.03, -0.1, 0.1), 1.0);
    gl_PointSize = uSize * (1.1 + aSeed * 2.2) * perspective * (uResolution.y / 760.0);
    vSeed = aSeed;
    vDepth = depth;
  }
`;

const fragmentSource = `
  precision mediump float;
  uniform float uTime;
  uniform float uProgress;
  uniform float uPoint;
  varying float vSeed;
  varying float vDepth;
  void main() {
    float alpha = 1.0;
    if (uPoint > 0.5) {
      float d = length(gl_PointCoord - 0.5);
      if (d > 0.5) discard;
      alpha = 1.0 - smoothstep(0.03, 0.5, d);
      alpha *= 0.62 + 0.34 * (0.5 + 0.5 * sin(uTime * 1.3 + vSeed * 38.0));
    } else {
      alpha = 0.18;
    }
    float chapter = floor(uProgress * 6.0);
    float pulse = 0.72 + 0.28 * sin(uTime * 0.9 + vSeed * 19.0);
    vec3 blue = vec3(0.02, 0.35, 0.72);
    vec3 cyan = vec3(0.0, 0.73, 0.9);
    vec3 ice = vec3(0.55, 0.91, 1.0);
    float transition = smoothstep(0.0, 5.0, chapter + fract(uProgress * 6.0));
    vec3 color = mix(blue, cyan, 0.34 + 0.36 * vSeed);
    color = mix(color, ice, smoothstep(0.76, 0.99, vSeed) * 0.42);
    color *= pulse * (1.05 - 0.18 * transition);
    alpha *= clamp(2.25 / vDepth, 0.32, 0.66);
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function ExperienceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const home = canvas?.parentElement;
    if (!canvas || !home) return;

    canvas.dataset.webgl = 'initializing';
    const gl = (canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) {
      canvas.dataset.webgl = 'unsupported';
      return;
    }
    canvas.width = Math.max(1, window.innerWidth);
    canvas.height = Math.max(1, window.innerHeight);
    gl.viewport(0, 0, canvas.width, canvas.height);

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexSource, canvas);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource, canvas);
    if (!vertexShader || !fragmentShader) {
      canvas.dataset.webgl = 'shader-error';
      return;
    }
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.dataset.webgl = 'link-error';
      canvas.dataset.webglError = gl.getProgramInfoLog(program) || 'Program link failed';
      return;
    }

    const positionLocation = gl.getAttribLocation(program, 'aPosition');
    const seedLocation = gl.getAttribLocation(program, 'aSeed');
    const resolutionLocation = gl.getUniformLocation(program, 'uResolution');
    const timeLocation = gl.getUniformLocation(program, 'uTime');
    const progressLocation = gl.getUniformLocation(program, 'uProgress');
    const sizeLocation = gl.getUniformLocation(program, 'uSize');
    const pointLocation = gl.getUniformLocation(program, 'uPoint');
    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particleCount = isMobile ? 680 : 1500;
    const scenePoints = Array.from({ length: 6 }, (_, chapter) => {
      const random = makeRandom(911 + chapter * 7919);
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) positions.set(scenePoint(chapter, random), i * 3);
      return positions;
    });
    const lineCount = 180;
    const sceneLinePositions = Array.from({ length: 6 }, (_, chapter) => sceneLines(chapter, makeRandom(3001 + chapter * 557), lineCount));
    const seeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) seeds[i] = (i * 0.61803398875) % 1;
    const lineSeeds = new Float32Array(lineCount * 2);
    for (let i = 0; i < lineSeeds.length; i++) lineSeeds[i] = (i * 0.41421356237) % 1;
    const positionBuffer = gl.createBuffer();
    const seedBuffer = gl.createBuffer();
    const lineBuffer = gl.createBuffer();
    const lineSeedBuffer = gl.createBuffer();
    if (!positionBuffer || !seedBuffer || !lineBuffer || !lineSeedBuffer) return;
    canvas.dataset.webgl = 'ready';

    const positions = new Float32Array(particleCount * 3);
    const linePositions = new Float32Array(lineCount * 6);
    const uploadSeeds = (buffer: WebGLBuffer, values: Float32Array) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    };
    uploadSeeds(seedBuffer, seeds);
    uploadSeeds(lineSeedBuffer, lineSeeds);
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions.byteLength, gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, linePositions.byteLength, gl.DYNAMIC_DRAW);
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);

    let scrollProgress = 0;
    let active = true;
    let frame = 0;
    const startedAt = performance.now();
    let disposed = false;

    const readProgress = () => {
      const rect = home.getBoundingClientRect();
      const range = Math.max(1, rect.height - window.innerHeight);
      scrollProgress = clamp(-rect.top / range, 0, 1);
    };

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.35);
      const width = Math.max(1, Math.floor(window.innerWidth * pixelRatio));
      const height = Math.max(1, Math.floor(window.innerHeight * pixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const interpolatePositions = (target: Float32Array, a: Float32Array, b: Float32Array, amount: number) => {
      for (let i = 0; i < target.length; i++) target[i] = a[i] + (b[i] - a[i]) * amount;
    };

    const render = (now: number) => {
      if (disposed || !active) return;
      const elapsed = reducedMotion ? 0 : (now - startedAt) / 1000;
      const timeline = scrollProgress * 6;
      const chapter = Math.min(5, Math.floor(timeline));
      const nextChapter = Math.min(5, chapter + 1);
      const rawSegment = timeline - chapter;
      const transition = chapter === 5 ? 0 : smoothstep(clamp((rawSegment - .22) / .56, 0, 1));
      interpolatePositions(positions, scenePoints[chapter], scenePoints[nextChapter], transition);
      interpolatePositions(linePositions, sceneLinePositions[chapter], sceneLinePositions[nextChapter], transition);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(timeLocation, elapsed);
      gl.uniform1f(progressLocation, scrollProgress);
      gl.uniform1f(sizeLocation, isMobile ? 1.9 : 2.35);
      gl.uniform1f(pointLocation, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, linePositions);
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, lineSeedBuffer);
      gl.enableVertexAttribArray(seedLocation);
      gl.vertexAttribPointer(seedLocation, 1, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.LINES, 0, lineCount * 2);

      gl.uniform1f(pointLocation, 1);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, positions);
      gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
      gl.vertexAttribPointer(seedLocation, 1, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, particleCount);

      if (!reducedMotion) frame = window.requestAnimationFrame(render);
    };

    const requestRender = () => {
      readProgress();
      if (reducedMotion && active) {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(render);
      }
    };

    const visibility = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        if (reducedMotion) requestRender();
        else if (!frame) frame = window.requestAnimationFrame(render);
      } else {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { threshold: 0 });
    visibility.observe(home);

    readProgress();
    resize();
    window.addEventListener('scroll', requestRender, { passive: true });
    const handleResize = () => {
      resize();
      if (reducedMotion) requestRender();
    };
    window.addEventListener('resize', handleResize, { passive: true });
    if (!reducedMotion) frame = window.requestAnimationFrame(render);
    else frame = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestRender);
      window.removeEventListener('resize', handleResize);
      visibility.disconnect();
      gl.deleteBuffer(positionBuffer);
      gl.deleteBuffer(seedBuffer);
      gl.deleteBuffer(lineBuffer);
      gl.deleteBuffer(lineSeedBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.experienceCanvas} aria-hidden="true" />;
}
