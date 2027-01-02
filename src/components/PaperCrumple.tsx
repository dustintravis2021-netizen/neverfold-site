'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import * as THREE from 'three';
import './PaperCrumple.css';

export type PaperCrumpleState = 'flat' | 'holding' | 'crumpled' | 'creased';
export interface PaperCrumpleProps {
  src: string; alt?: string; backSrc?: string; width?: number; height?: number;
  sceneHeight?: number; imageFit?: 'cover' | 'contain';
  releaseBehavior?: 'stay' | 'restore' | 'creased'; crumpleAmount?: number;
  crumpleDuration?: number; releaseDuration?: number; foldCount?: number;
  foldSharpness?: number; wrinkleDepth?: number; creaseStrength?: number;
  paperColor?: string; roughness?: number; paperTexture?: number;
  lightIntensity?: number; lightAngle?: number; shadow?: boolean;
  shadowOpacity?: number; draggable?: boolean; dragRotation?: number;
  dragRadius?: number; returnToOrigin?: boolean; rotation?: number;
  seed?: number; detail?: number; disabled?: boolean; resetKey?: number | string;
  onStateChange?: (state: PaperCrumpleState) => void;
  onError?: (error: Error) => void; className?: string; style?: CSSProperties;
}
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function PaperCrumple({
  src, alt = 'Crumplable image', width = 320, height = 400, sceneHeight = 560,
  releaseBehavior = 'creased', crumpleAmount = 0.85, creaseStrength = 0.18,
  paperColor = '#f4f0e8', draggable = true, returnToOrigin = true,
  seed = 7, detail = 64, disabled = false, resetKey = 0,
  onStateChange, onError, className = '', style,
}: PaperCrumpleProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitRef = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const opts = useRef({ releaseBehavior, crumpleAmount, creaseStrength, draggable, returnToOrigin, disabled, onStateChange, onError });
  opts.current = { releaseBehavior, crumpleAmount, creaseStrength, draggable, returnToOrigin, disabled, onStateChange, onError };
  const resetRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const root = rootRef.current, canvas = canvasRef.current, hit = hitRef.current;
    if (!root || !canvas || !hit) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
    catch (e) { setStatus('error'); opts.current.onError?.(e instanceof Error ? e : new Error('WebGL unavailable')); return; }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 10000);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xa4a0b0, 1.6));
    const light = new THREE.DirectionalLight(0xfffaf0, 2.2);
    light.position.set(-300, 400, 600); scene.add(light);
    const seg = Math.round(clamp(detail, 32, 96) / 2);
    const geo = new THREE.PlaneGeometry(width, height, seg, Math.round(seg * height / width));
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const rest = Float32Array.from(pos.array as Float32Array);
    // deterministic fold field from seed
    let s = seed | 0;
    const rnd = () => { s = (s + 0x6d2b79f5) | 0; let n = Math.imul(s ^ (s >>> 15), 1 | s); n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n; return ((n ^ (n >>> 14)) >>> 0) / 4294967296; };
    const folds = Array.from({ length: 8 }, () => ({ a: rnd() * Math.PI * 2, p: rnd() * 6.28, f: 2 + rnd() * 4 }));
    const frontMat = new THREE.MeshStandardMaterial({ side: THREE.FrontSide, roughness: 0.92 });
    const backMat = new THREE.MeshStandardMaterial({ side: THREE.BackSide, color: paperColor, roughness: 0.92 });
    const sheet = new THREE.Group();
    sheet.add(new THREE.Mesh(geo, frontMat), new THREE.Mesh(geo, backMat));
    scene.add(sheet);
    let amount = 0, target = 0, memory = 0, peak = 0, held = false, raf = 0, disposed = false, ready = false;
    let ox = 0, oy = 0, tx = 0, ty = 0, px = 0, py = 0, pointerId: number | null = null;
    const deform = () => {
      const k = clamp(amount, 0, 1), crease = memory * (1 - k);
      for (let i = 0; i < pos.count; i++) {
        const x = rest[i * 3], y = rest[i * 3 + 1];
        let z = 0;
        for (const f of folds) z += Math.sin((x * Math.cos(f.a) + y * Math.sin(f.a)) / width * f.f * 6.28 + f.p);
        z = (z / folds.length) * width * 0.28;
        const shrink = 1 - k * 0.55;
        pos.setXYZ(i, x * shrink, y * shrink, z * (k + crease));
      }
      pos.needsUpdate = true; geo.computeVertexNormals();
    };
    const resize = () => {
      const r = root.getBoundingClientRect();
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
      camera.aspect = r.width / r.height;
      camera.position.z = r.height / (2 * Math.tan(THREE.MathUtils.degToRad(17.5)));
      camera.updateProjectionMatrix();
      root.style.setProperty('--pc-image-width', `${width}px`);
      root.style.setProperty('--pc-image-height', `${height}px`);
      hit.style.width = `${width}px`; hit.style.height = `${height}px`;
      hit.style.transform = `translate(${(r.width - width) / 2}px, ${(r.height - height) / 2}px)`;
    };
    const tick = () => {
      raf = 0; if (disposed || !ready) return;
      amount += (target - amount) * 0.12; peak = Math.max(peak, amount);
      ox += (tx - ox) * 0.2; oy += (ty - oy) * 0.2;
      sheet.position.set(ox, oy, 0);
      sheet.rotation.set(oy / 900, ox / 900, 0);
      deform(); renderer.render(scene, camera);
      if (Math.abs(target - amount) > 0.001 || Math.abs(tx - ox) > 0.5 || Math.abs(ty - oy) > 0.5 || held) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const finish = () => {
      if (!held) return; held = false; hit.dataset.held = 'false'; hit.setAttribute('aria-pressed', 'false');
      const o = opts.current;
      if (o.releaseBehavior === 'stay') { target = amount; opts.current.onStateChange?.('crumpled'); }
      else {
        target = 0;
        memory = o.releaseBehavior === 'creased' ? Math.max(memory, peak * clamp(o.creaseStrength, 0, 1) * 3) : 0;
        opts.current.onStateChange?.(memory > 0.01 ? 'creased' : 'flat');
      }
      if (o.returnToOrigin && o.releaseBehavior !== 'stay') { tx = 0; ty = 0; }
      wake();
    };
    resetRef.current = () => { amount = target = memory = peak = 0; tx = ty = 0; wake(); };
    const down = (e: PointerEvent) => {
      if (!ready || opts.current.disabled || held) return;
      held = true; peak = amount; pointerId = e.pointerId; px = e.clientX; py = e.clientY;
      target = clamp(opts.current.crumpleAmount, 0, 1);
      hit.dataset.held = 'true'; hit.setAttribute('aria-pressed', 'true');
      hit.setPointerCapture(e.pointerId); opts.current.onStateChange?.('holding'); wake();
    };
    const move = (e: PointerEvent) => {
      if (!held || e.pointerId !== pointerId || !opts.current.draggable) return;
      tx = clamp(tx + e.clientX - px, -220, 220); ty = clamp(ty - (e.clientY - py), -220, 220);
      px = e.clientX; py = e.clientY; wake();
    };
    const up = (e: PointerEvent) => { if (e.pointerId === pointerId) { pointerId = null; finish(); } };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') resetRef.current?.();
      if ((e.key === ' ' || e.key === 'Enter') && !held) { e.preventDefault(); held = true; target = clamp(opts.current.crumpleAmount, 0, 1); opts.current.onStateChange?.('holding'); wake(); }
    };
    const keyUp = (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') finish(); };
    hit.addEventListener('pointerdown', down); hit.addEventListener('pointermove', move);
    hit.addEventListener('pointerup', up); hit.addEventListener('pointercancel', up);
    hit.addEventListener('keydown', key); hit.addEventListener('keyup', keyUp);
    const ro = new ResizeObserver(() => { resize(); wake(); }); ro.observe(root);
    resize(); deform();
    new THREE.TextureLoader().setCrossOrigin('anonymous').load(src, (tex) => {
      if (disposed) return;
      tex.colorSpace = THREE.SRGBColorSpace; frontMat.map = tex; frontMat.needsUpdate = true;
      ready = true; setStatus('ready'); wake();
    }, undefined, () => { setStatus('error'); opts.current.onError?.(new Error(`Unable to load paper image: ${src}`)); });
    return () => {
      disposed = true; cancelAnimationFrame(raf); ro.disconnect();
      hit.removeEventListener('pointerdown', down); hit.removeEventListener('pointermove', move);
      hit.removeEventListener('pointerup', up); hit.removeEventListener('pointercancel', up);
      hit.removeEventListener('keydown', key); hit.removeEventListener('keyup', keyUp);
      geo.dispose(); frontMat.dispose(); backMat.dispose(); renderer.dispose();
    };
  }, [src, width, height, paperColor, seed, detail]);
  useEffect(() => { resetRef.current?.(); }, [resetKey]);

  return (
    <div ref={rootRef} className={`paper-crumple ${className}`} style={{ height: sceneHeight, ...style }} data-status={status}>
      <canvas ref={canvasRef} className="paper-crumple-canvas" aria-hidden="true" style={{ visibility: status === 'ready' ? 'visible' : 'hidden' }} />
      {status !== 'ready' && <img className="paper-crumple-fallback" src={src} alt={alt} draggable={false} style={{ transform: 'translate(-50%,-50%)' }} />}
      <button ref={hitRef} type="button" className="paper-crumple-hit" disabled={disabled || status !== 'ready'}
        aria-label={`${alt}. Hold to crumple and drag.`} aria-pressed="false"
        style={{ visibility: status === 'ready' ? 'visible' : 'hidden' }} />
      <span className="paper-crumple-sr" role="status">{status === 'loading' ? 'Loading interactive paper.' : status === 'error' ? 'Interactive paper unavailable.' : ''}</span>
    </div>
  );
}
