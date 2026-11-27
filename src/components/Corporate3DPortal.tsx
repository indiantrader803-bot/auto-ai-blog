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
  BarChart2,
  LineChart,
  Boxes,
  Zap,
  Globe2,
  ChevronRight
} from 'lucide-react';
import * as THREE from 'three';

export default function Corporate3DPortal() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 9);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    canvasRef.current.innerHTML = '';
    canvasRef.current.appendChild(renderer.domElement);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Cybernetic Wireframe Icosahedron
    const icosaGeometry = new THREE.IcosahedronGeometry(3.8, 2);
    const icosaMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const icosaMesh = new THREE.Mesh(icosaGeometry, icosaMaterial);
    coreGroup.add(icosaMesh);

    // 2. Dual Nested Torus Knot (Glow Core)
    const knotGeometry = new THREE.TorusKnotGeometry(2.2, 0.38, 128, 32, 2, 3);
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x4c1d95,
      metalness: 0.85,
      roughness: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    coreGroup.add(knotMesh);

    // 3. Orbital Particle Cloud
    const particleCount = 2200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0x06b6d4); // Cyan
    const c2 = new THREE.Color(0x8b5cf6); // Violet
    const c3 = new THREE.Color(0x10b981); // Emerald (Trade)
    const c4 = new THREE.Color(0xf59e0b); // Amber (Travel/Business)

    for (let i = 0; i < particleCount; i++) {
      const radius = 4.2 + Math.random() * 4.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.75;

      particlePositions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi);
      particlePositions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const colorMod = i % 4;
      const mixedColor = colorMod === 0 ? c1 : colorMod === 1 ? c2 : colorMod === 2 ? c3 : c4;
      particleColors[i * 3] = mixedColor.r;
      particleColors[i * 3 + 1] = mixedColor.g;
      particleColors[i * 3 + 2] = mixedColor.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    coreGroup.add(particlesMesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x06b6d4, 3, 50);
    pointLightCyan.position.set(5, 5, 5);
    scene.add(pointLightCyan);

    const pointLightPurple = new THREE.PointLight(0xa855f7, 3, 50);
    pointLightPurple.position.set(-5, -5, -3);
    scene.add(pointLightPurple);

    // Parallax
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.0003;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.0003;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      icosaMesh.rotation.y = elapsedTime * 0.07;
      icosaMesh.rotation.x = elapsedTime * 0.04;

      knotMesh.rotation.y = -elapsedTime * 0.14;
      knotMesh.rotation.z = elapsedTime * 0.09;

      particlesMesh.rotation.y = elapsedTime * 0.035;

      coreGroup.rotation.x += (mouseY - coreGroup.rotation.x) * 0.05;
      coreGroup.rotation.y += (mouseX - coreGroup.rotation.y) * 0.05;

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
    <div className="min-h-screen bg-[#030508] text-slate-100 relative overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      {/* 3D Canvas Background */}
      <div ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />

      {/* Ambient Gradient Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-600/20 to-blue-600/0 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-[650px] h-[650px] bg-gradient-to-bl from-purple-600/20 to-pink-600/0 rounded-full blur-[160px]" />
        <div className="absolute -bottom-40 left-1/3 w-[700px] h-[700px] bg-gradient-to-tr from-emerald-600/15 to-cyan-600/0 rounded-full blur-[180px]" />
      </div>

      {/* Corporate Multi-Page Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between bg-[#0d1321]/70 backdrop-blur-2xl border border-white/10 px-6 py-3.5 rounded-2xl shadow-2xl">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#070b14] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider text-white flex items-center gap-1.5">
                THESMARTMAG <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </span>
              <span className="font-mono text-[9px] tracking-widest uppercase text-slate-400">Autonomous Ecosystem</span>
            </div>
          </Link>

          {/* Navigation with all multi-page portals */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <Link href="/services" className="text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1">
              <Boxes className="w-4 h-4 text-cyan-400" />
              <span>Services</span>
            </Link>
            <Link href="/trade" className="text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-1">
              <LineChart className="w-4 h-4 text-emerald-400" />
              <span>Smart Trade</span>
            </Link>
            <Link href="/business" className="text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1">
              <Briefcase className="w-4 h-4 text-amber-400" />
              <span>Smart Business</span>
            </Link>
            <a href="https://blog.thesmartmag.com" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors">
              Blog
            </a>
            <a href="https://store.thesmartmag.com" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-purple-400 transition-colors">
              Store
            </a>
            <a href="https://travel.thesmartmag.com" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-orange-400 transition-colors">
              Travel
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/services"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              All Verticals
            </Link>
            <a
              href="https://trade.thesmartmag.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-wider text-black bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              Trade Portal
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 pt-36 pb-20 px-6 max-w-7xl mx-auto min-h-[92vh] flex flex-col justify-center">
        
        {/* Top Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0d1321]/70 backdrop-blur-xl border border-cyan-500/30 text-cyan-300 text-xs font-mono w-max mx-auto mb-6 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
          </span>
          <span>ORACLE CLOUD AMPERE CLUSTER ACTIVE &bull; 5 DEDICATED DOMAINS</span>
        </div>

        {/* Hero Headings */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-500 leading-none">
            THE AUTONOMOUS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-300 to-purple-400 drop-shadow-[0_0_35px_rgba(6,182,212,0.6)]">
              MULTI-SERVICE EMPIRE
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
            A unified ecosystem orchestrating quantitative financial trading desks, enterprise B2B solutions, autonomous tech journalism, dropshipping commerce, and global travel bookings.
          </p>

          <div className="pt-2 flex items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <MousePointer className="w-3.5 h-3.5 text-cyan-400" /> Drag 3D Quantum Core
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-emerald-400" /> Real-time Hyper-Mesh
            </span>
          </div>
        </div>

        {/* 5 Ecosytem Hubs Showcase */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Ecosystem Service Portals</h2>
              <p className="text-xs font-mono text-slate-400">Isolated subdomain servers running independently with zero interference</p>
            </div>
            <Link href="/services" className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
              <span>View Service Breakdown</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* SERVICE 1: TRADE PORTAL (NEW) */}
            <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-emerald-500/30 hover:border-emerald-400/60 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(16,185,129,0.25)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  PORT 3004
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-emerald-300 transition-colors">
                The Smart Trade
              </h3>
              <p className="text-sm font-mono text-emerald-400 mb-4">trade.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Quantitative algorithmic trading desk, live Hyperliquid perpetual analytics, risk sizing calculators, and zero-latency market monitors.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Automated Risk & Sizing Veto Engine</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Live WebSocket Order Book Telemetry</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Real-time Perp Funding Arbitrage</div>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/trade"
                  className="flex-1 py-3 px-3 rounded-xl font-mono text-xs font-semibold text-center bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300"
                >
                  Overview
                </Link>
                <a
                  href="https://trade.thesmartmag.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-emerald-500/15 hover:bg-emerald-500 hover:text-black border border-emerald-500/30 hover:border-emerald-400 flex items-center justify-center gap-1.5 transition-all text-emerald-300"
                >
                  <span>Launch App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* SERVICE 2: BUSINESS & ENTERPRISE (NEW) */}
            <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-amber-500/30 hover:border-amber-400/60 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(245,158,11,0.25)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  PORT 3005
                </span>
              </div>
              <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-amber-300 transition-colors">
                The Smart Business
              </h3>
              <p className="text-sm font-mono text-amber-400 mb-4">business.thesmartmag.com</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Enterprise B2B growth agency, autonomous AI multi-agent software development, programmatic media monetization, and consulting.
              </p>
              <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Custom Multi-Agent AI System Buildouts</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> B2B Digital Transformation Consulting</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Programmatic Revenue Architecture</div>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/business"
                  className="flex-1 py-3 px-3 rounded-xl font-mono text-xs font-semibold text-center bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300"
                >
                  Solutions
                </Link>
                <a
                  href="https://business.thesmartmag.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-amber-500/15 hover:bg-amber-500 hover:text-black border border-amber-500/30 hover:border-amber-400 flex items-center justify-center gap-1.5 transition-all text-amber-300"
                >
                  <span>Inquire Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* SERVICE 3: BLOG PORTAL */}
            <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-cyan-500/20 hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(6,182,212,0.2)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Newspaper className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  PORT 3001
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
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Strict Editorial Quality Gate (≥88/100)</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Full LLM & GEO Searchbot Indexation</div>
              </div>
              <a
                href="https://blog.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-cyan-500 hover:text-black border border-white/10 hover:border-cyan-400 flex items-center justify-center gap-2 transition-all"
              >
                <span>Read Tech Articles</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* SERVICE 4: STORE */}
            <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-purple-500/20 hover:border-purple-400/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(168,85,247,0.2)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                  PORT 3002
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
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> 100% Real YouTube Reviews & Trust Signals</div>
              </div>
              <a
                href="https://store.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-purple-500/10 hover:bg-purple-500 hover:text-white border border-purple-500/30 hover:border-purple-400 flex items-center justify-center gap-2 transition-all"
              >
                <span>Shop Merchandise</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* SERVICE 5: TRAVEL */}
            <div className="bg-[#0d1321]/70 backdrop-blur-2xl p-8 rounded-3xl border border-blue-500/20 hover:border-blue-400/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(59,130,246,0.2)] transition-all relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                  PORT 3003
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
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Interactive Destination Guides</div>
              </div>
              <a
                href="https://travel.thesmartmag.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-blue-500 hover:text-white border border-white/10 hover:border-blue-400 flex items-center justify-center gap-2 transition-all"
              >
                <span>Book Travel & Flights</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* MULTI-PAGE DIRECTORY CARD */}
            <div className="bg-gradient-to-br from-[#0d1321] to-[#131c38] p-8 rounded-3xl border border-white/15 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2 block">Enterprise Directory</span>
                <h3 className="text-2xl font-bold text-white mb-3">Corporate Architecture</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Learn how our 4 OCPU, 24 GB RAM Oracle Cloud Ampere A1 instance isolates individual runtime environments with Nginx and PM2.
                </p>
              </div>
              <div className="space-y-3">
                <Link
                  href="/services"
                  className="w-full py-3 px-4 rounded-xl bg-cyan-500 text-black font-mono text-xs font-bold flex items-center justify-between hover:bg-cyan-400 transition-all"
                >
                  <span>Explore All Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                  <Link href="/trade" className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-emerald-300 border border-white/5">
                    Trade Engine &rarr;
                  </Link>
                  <Link href="/business" className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 border border-white/5">
                    B2B Agency &rarr;
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Telemetry Strip */}
        <div className="mt-16 bg-[#0d1321]/70 backdrop-blur-2xl rounded-2xl p-6 border border-white/10 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-base">Network Telemetry Status</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">5 REVERSE PROXIES ACTIVE</span>
                </div>
                <p className="text-xs text-slate-400 font-mono">Oracle Cloud Ampere A1 (Ports 3000 &bull; 3001 &bull; 3002 &bull; 3003 &bull; 3004 &bull; 3005)</p>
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
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Oracle Cloud TTFB</div>
              </div>
              <div>
                <div className="text-lg font-mono font-bold text-purple-400">Zero Sleeping</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Always-On Dedicated</div>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Multi-Page Footer */}
      <footer className="border-t border-white/5 py-12 px-6 relative z-10 bg-[#0d1321]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-xs font-mono text-slate-400">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-bold text-white text-sm">THE SMART MAG</span>
            </div>
            <p className="leading-relaxed text-slate-400">
              Autonomous digital ecosystem delivering technology journalism, quantitative trading infrastructure, and global e-commerce.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Main Website</h4>
            <div className="flex flex-col space-y-2">
              <Link href="/" className="hover:text-cyan-400 transition-colors">Home Portal</Link>
              <Link href="/services" className="hover:text-cyan-400 transition-colors">All Services</Link>
              <Link href="/trade" className="hover:text-emerald-400 transition-colors">Smart Trade Hub</Link>
              <Link href="/business" className="hover:text-amber-400 transition-colors">Smart Business B2B</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Subdomains</h4>
            <div className="flex flex-col space-y-2">
              <a href="https://trade.thesmartmag.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">trade.thesmartmag.com</a>
              <a href="https://business.thesmartmag.com" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline">business.thesmartmag.com</a>
              <a href="https://blog.thesmartmag.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">blog.thesmartmag.com</a>
              <a href="https://store.thesmartmag.com" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">store.thesmartmag.com</a>
              <a href="https://travel.thesmartmag.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">travel.thesmartmag.com</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Open Source & Git</h4>
            <p className="mb-3 text-[11px]">Continuously verified and deployed via GitHub Actions 24/7 scheduler.</p>
            <a href="https://github.com/indiantrader803-bot/auto-ai-blog" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1">
              GitHub Repository &rarr;
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500">
          <div>&copy; 2026 The Smart Mag Ecosystem. All rights reserved.</div>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <a href="https://blog.thesmartmag.com/privacy-policy" className="hover:text-slate-300">Privacy Policy</a>
            <a href="https://blog.thesmartmag.com/terms-of-service" className="hover:text-slate-300">Terms</a>
            <a href="https://blog.thesmartmag.com/contact-us" className="hover:text-slate-300">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
