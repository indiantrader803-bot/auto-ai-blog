'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ShoppingBag, 
  Newspaper, 
  ShoppingCart, 
  Compass, 
  TrendingUp,
  Briefcase, 
  Check, 
  ArrowUpRight, 
  Activity, 
  Cpu, 
  ShieldCheck, 
  CreditCard,
  MousePointer,
  RotateCcw,
  Boxes,
  Zap,
  ChevronRight,
  Server,
  Wrench
} from 'lucide-react';
import * as THREE from 'three';

export default function Corporate3DPortal() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 9);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    canvasRef.current.innerHTML = '';
    canvasRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Dual Nested Torus Knot (Glow Core)
    const torusGeo = new THREE.TorusKnotGeometry(2.3, 0.36, 128, 32, 2, 3);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x7928ca,
      emissive: 0x3b0764,
      metalness: 0.9,
      roughness: 0.15,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    group.add(torusMesh);

    // 2. Outer Cybernetic Icosahedron Wireframe
    const icoGeo = new THREE.IcosahedronGeometry(3.9, 2);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    group.add(icoMesh);

    // 3. Orbital Kinetic Particle Stream (2,500 particles representing all 5 ecosystem verticals)
    const count = 2500;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const c1 = new THREE.Color(0x00f2fe); // Cyan (Blog)
    const c2 = new THREE.Color(0x7928ca); // Violet (Store)
    const c3 = new THREE.Color(0x10b981); // Emerald (Trade)
    const c4 = new THREE.Color(0xf59e0b); // Amber (Business)

    for (let i = 0; i < count; i++) {
      const r = 4.2 + Math.random() * 4.2;
      const th = Math.random() * Math.PI * 2;
      const ph = (Math.random() - 0.5) * Math.PI * 0.75;

      pos[i * 3] = r * Math.cos(th) * Math.cos(ph);
      pos[i * 3 + 1] = r * Math.sin(ph);
      pos[i * 3 + 2] = r * Math.sin(th) * Math.cos(ph);

      const m = i % 4;
      const sc = m === 0 ? c1 : m === 1 ? c2 : m === 2 ? c3 : c4;
      cols[i * 3] = sc.r;
      cols[i * 3 + 1] = sc.g;
      cols[i * 3 + 2] = sc.b;
    }

    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(pGeo, pMat);
    group.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const lightCyan = new THREE.PointLight(0x00f2fe, 3, 50);
    lightCyan.position.set(5, 5, 5);
    scene.add(lightCyan);

    const lightPurple = new THREE.PointLight(0x7928ca, 3, 50);
    lightPurple.position.set(-5, -5, -3);
    scene.add(lightPurple);

    // Mouse Parallax
    let mx = 0;
    let my = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mx = (e.clientX - window.innerWidth / 2) * 0.0003;
      my = (e.clientY - window.innerHeight / 2) * 0.0003;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // 60 FPS Render Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      icoMesh.rotation.y = t * 0.07;
      icoMesh.rotation.x = t * 0.04;

      torusMesh.rotation.y = -t * 0.14;
      torusMesh.rotation.z = t * 0.09;

      particles.rotation.y = t * 0.035;

      group.rotation.x += (my - group.rotation.x) * 0.05;
      group.rotation.y += (mx - group.rotation.y) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100 relative overflow-x-hidden selection:bg-cyan-400 selection:text-black">
      {/* 3D WebGL Canvas */}
      <div ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />

      {/* Motion Ambient Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/3 w-[650px] h-[650px] bg-gradient-to-tr from-cyan-500/20 to-blue-600/0 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] bg-gradient-to-bl from-purple-600/20 to-pink-600/0 rounded-full blur-[150px]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between bg-[#0b1020]/75 backdrop-blur-2xl border border-white/10 px-6 py-3.5 rounded-2xl shadow-2xl">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00f2fe] to-[#4facfe] p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#040711] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider text-white">
                THESMARTMAG
              </span>
              <span className="font-mono text-[9px] tracking-widest uppercase text-slate-400">MotionSites 3D Architecture</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <Link href="/services" className="text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Boxes className="w-4 h-4 text-cyan-400" />
              <span>All Services</span>
            </Link>
            <a href="https://tools.thesmartmag.com" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-cyan-400" />
              <span>AI Tools</span>
            </a>
            <Link href="/trade" className="text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Smart Trade</span>
            </Link>
            <Link href="/business" className="text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-amber-400" />
              <span>Smart Business</span>
            </Link>
            <a href="https://blog.thesmartmag.com" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors">
              Blog
            </a>
            <a href="https://store.thesmartmag.com" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-purple-400 transition-colors">
              Store
            </a>
            <a href="https://travel.thesmartmag.com" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-blue-400 transition-colors">
              Travel
            </a>
          </nav>

          {/* Action */}
          <div className="flex items-center gap-3">
            <a
              href="https://trade.thesmartmag.com"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-wider text-black bg-gradient-to-r from-[#00f2fe] to-[#4facfe] hover:from-cyan-300 hover:to-blue-400 shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5"
            >
              <Activity className="w-3.5 h-3.5" />
              Launch Desk
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 pt-36 pb-20 px-6 max-w-7xl mx-auto min-h-[92vh] flex flex-col justify-center">
        {/* Top Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-mono w-max mx-auto mb-6 shadow-[0_0_25px_rgba(0,242,254,0.25)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
          </span>
          <span>MOTIONSITES 3D KINETIC MESH &bull; 5 ACTIVE ISOLATED SUBDOMAINS</span>
        </div>

        {/* Headings */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-none">
            KINETIC DIGITAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#ec4899]">
              MULTI-SERVICE PORTAL
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
            Engineered with MotionSites design patterns: real-time 3D Torus physics, live trading desk telemetry, autonomous editorial critic pipelines, and dropshipping commerce.
          </p>

          <div className="pt-2 flex items-center justify-center gap-5 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <MousePointer className="w-3.5 h-3.5 text-cyan-400" /> Interactive Orbit Rotation
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-purple-400" /> 60 FPS Particle Physics
            </span>
          </div>
        </div>

        {/* 5 Ecosystem Services Cards Grid */}
        <div id="services-grid" className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Ecosystem Portals</h2>
              <p className="text-xs font-mono text-slate-400">Standalone subdomains hosted with independent Nginx reverse proxies</p>
            </div>
            <Link href="/services" className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
              <span>View Full Directory</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 0: AI Hub & Tools */}
            <div className="bg-[#0b1020]/75 backdrop-blur-2xl p-8 rounded-3xl border border-cyan-500/40 hover:border-cyan-400/80 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(6,182,212,0.35)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Wrench className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  8 SAAS TOOLS
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                SmartMag AI Hub
              </h3>
              <p className="text-sm font-mono text-cyan-400 mb-4">tools.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Cloud AI productivity suite: AI PDF Assistant, Writing Studio, Image Studio, Spreadsheet Analyst, Audio Assistant, Trading Intelligence, YouTube Automation, and Business Automation.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Instant Free Cloud Trial Processing</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Razorpay Multi-Currency Credit Billing</div>
              </div>
              <a
                href="https://tools.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 hover:from-cyan-500 hover:to-indigo-600 hover:text-white border border-cyan-500/40 hover:border-cyan-300 flex items-center justify-center gap-2 transition-all text-cyan-300 shadow-lg shadow-cyan-500/15"
              >
                <span>Launch AI Tools</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 1: Trade */}
            <div className="bg-[#0b1020]/75 backdrop-blur-2xl p-8 rounded-3xl border border-emerald-500/30 hover:border-emerald-400/60 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(16,185,129,0.25)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  LIVE DESK
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-emerald-300 transition-colors">
                Smart Trade Desk
              </h3>
              <p className="text-sm font-mono text-emerald-400 mb-4">trade.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Algorithmic perpetual futures trading engine, live WebSocket order book depth, automated mathematical risk limits, and funding rate arbitrage.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Automated Risk & Sizing Veto Engine</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Live WebSocket Order Book Telemetry</div>
              </div>
              <a
                href="https://trade.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-emerald-500/15 hover:bg-emerald-500 hover:text-black border border-emerald-500/30 hover:border-emerald-400 flex items-center justify-center gap-2 transition-all text-emerald-300 shadow-lg shadow-emerald-500/10"
              >
                <span>Launch Trade Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 2: Business */}
            <div className="bg-[#0b1020]/75 backdrop-blur-2xl p-8 rounded-3xl border border-amber-500/30 hover:border-amber-400/60 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(245,158,11,0.25)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  ENTERPRISE
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-amber-300 transition-colors">
                Smart Business & B2B
              </h3>
              <p className="text-sm font-mono text-amber-400 mb-4">business.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Enterprise B2B growth agency, autonomous multi-agent AI system architecture, programmatic ad tech monetization, and digital scaling.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Custom Multi-Agent AI Pipelines</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Programmatic Media Revenue Optimization</div>
              </div>
              <a
                href="https://business.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-amber-500/15 hover:bg-amber-500 hover:text-black border border-amber-500/30 hover:border-amber-400 flex items-center justify-center gap-2 transition-all text-amber-300 shadow-lg shadow-amber-500/10"
              >
                <span>Explore Business Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 3: Blog */}
            <div className="bg-[#0b1020]/75 backdrop-blur-2xl p-8 rounded-3xl border border-cyan-500/20 hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(0,242,254,0.2)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Newspaper className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  MAGAZINE
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                The Smart Blog
              </h3>
              <p className="text-sm font-mono text-cyan-400 mb-4">blog.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Autonomous AI journalism producing deep-dive analysis, breakthrough technology breakdowns, and fail-closed peer-reviewed reporting.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> 16-Hour Automated Publishing Cycle</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Strict Editorial Quality Gate (&ge;88/100)</div>
              </div>
              <a
                href="https://blog.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-cyan-500/15 hover:bg-cyan-500 hover:text-black border border-cyan-500/30 hover:border-cyan-400 flex items-center justify-center gap-2 transition-all text-cyan-300 shadow-lg shadow-cyan-500/10"
              >
                <span>Read Articles</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 4: Store */}
            <div className="bg-[#0b1020]/75 backdrop-blur-2xl p-8 rounded-3xl border border-purple-500/20 hover:border-purple-400/50 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(168,85,247,0.2)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                  ECOMMERCE
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-purple-300 transition-colors">
                The Smart Store
              </h3>
              <p className="text-sm font-mono text-purple-400 mb-4">store.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Curated lifestyle, gadgets, and apparel store powered by automated CJ Dropshipping fulfillment and direct Razorpay checkout.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Frictionless 1-Step Guest Checkout</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Direct Razorpay Bank Settlement</div>
              </div>
              <a
                href="https://store.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-purple-500/15 hover:bg-purple-500 hover:text-white border border-purple-500/30 hover:border-purple-400 flex items-center justify-center gap-2 transition-all text-purple-300 shadow-lg shadow-purple-500/10"
              >
                <span>Shop Merchandise</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 5: Travel */}
            <div className="bg-[#0b1020]/75 backdrop-blur-2xl p-8 rounded-3xl border border-blue-500/20 hover:border-blue-400/50 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(59,130,246,0.2)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                  TRAVEL ENGINE
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-blue-300 transition-colors">
                Smart Travel
              </h3>
              <p className="text-sm font-mono text-blue-400 mb-4">travel.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                High-conversion flight & hotel recommendation engine integrating global affiliate booking widgets and AI travel planners.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Live Flights & Hotels Search Engine</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Commission Affiliate Tracking</div>
              </div>
              <a
                href="https://travel.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-blue-500/15 hover:bg-blue-500 hover:text-white border border-blue-500/30 hover:border-blue-400 flex items-center justify-center gap-2 transition-all text-blue-300 shadow-lg shadow-blue-500/10"
              >
                <span>Book Travel & Flights</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 6: Architecture & Multi-Tenant Infrastructure */}
            <div className="bg-[#0b1020]/75 backdrop-blur-2xl p-8 rounded-3xl border border-cyan-500/30 hover:border-cyan-400/60 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(6,182,212,0.25)] transition-all flex flex-col justify-between relative overflow-hidden group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Server className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    ISOLATED DOMAINS
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  Multi-Tenant Infrastructure
                </h3>
                <p className="text-sm font-mono text-cyan-400 mb-4">cloud.thesmartmag.com</p>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  High-availability multi-tenant cloud infrastructure isolating individual runtime environments with automated reverse-proxy routing and sub-15ms latency.
                </p>
                <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Dedicated 4 OCPU, 24 GB RAM Architecture</div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Continuous 24/7 Zero-Sleep Cloud Execution</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://trade.thesmartmag.com"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-black border border-emerald-500/30 font-mono text-xs font-bold text-center text-emerald-300 transition-all flex items-center justify-center gap-1"
                >
                  <span>Trade</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href="https://business.thesmartmag.com"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 hover:text-black border border-amber-500/30 font-mono text-xs font-bold text-center text-amber-300 transition-all flex items-center justify-center gap-1"
                >
                  <span>Business</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div className="mt-16 bg-[#0b1020]/75 backdrop-blur-2xl rounded-2xl p-6 border border-white/10 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-base">Ecosystem Health Status</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">5 REVERSE PROXIES ACTIVE</span>
                </div>
                <p className="text-xs text-slate-400 font-mono">Zero-sleep dedicated hosting running on Oracle Cloud Ampere A1</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full md:w-auto text-center md:text-left">
              <div>
                <div className="text-lg font-mono font-bold text-white">4 Cores</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Arm Neoverse N1</div>
              </div>
              <div>
                <div className="text-lg font-mono font-bold text-cyan-400">24.0 GB</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Dedicated RAM</div>
              </div>
              <div>
                <div className="text-lg font-mono font-bold text-emerald-400">&lt; 15ms</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Global TTFB</div>
              </div>
              <div>
                <div className="text-lg font-mono font-bold text-purple-400">Zero Sleeping</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Dedicated 24/7</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 relative z-10 bg-[#0b1020]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">THE SMART MAG</span>
            <span>&copy; 2026. MotionSites Powered Architecture.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://blog.thesmartmag.com/privacy-policy" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="https://blog.thesmartmag.com/terms-of-service" className="hover:text-cyan-400 transition-colors">Terms</a>
            <a href="https://github.com/indiantrader803-bot/auto-ai-blog" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
