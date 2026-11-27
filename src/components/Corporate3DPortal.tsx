'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ShoppingBag, 
  Newspaper, 
  ShoppingCart, 
  Compass, 
  Check, 
  ArrowUpRight, 
  Activity, 
  Cpu, 
  ShieldCheck, 
  CreditCard,
  MousePointer,
  RotateCcw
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
    camera.position.set(0, 0, 8.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Clear any previous canvas child
    canvasRef.current.innerHTML = '';
    canvasRef.current.appendChild(renderer.domElement);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Cybernetic Wireframe Icosahedron
    const icosaGeometry = new THREE.IcosahedronGeometry(3.6, 2);
    const icosaMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const icosaMesh = new THREE.Mesh(icosaGeometry, icosaMaterial);
    coreGroup.add(icosaMesh);

    // 2. High-Tech Dual Nested Torus Knot (Glowing Core)
    const knotGeometry = new THREE.TorusKnotGeometry(2.1, 0.35, 128, 32, 2, 3);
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

    // 3. Floating Orbital Particle Ring
    const particleCount = 1800;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0x06b6d4);
    const c2 = new THREE.Color(0x8b5cf6);
    const c3 = new THREE.Color(0xf59e0b);

    for (let i = 0; i < particleCount; i++) {
      const radius = 4.2 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.7;

      particlePositions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi);
      particlePositions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const mixedColor = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      particleColors[i * 3] = mixedColor.r;
      particleColors[i * 3 + 1] = mixedColor.g;
      particleColors[i * 3 + 2] = mixedColor.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    coreGroup.add(particlesMesh);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x06b6d4, 3, 50);
    pointLightCyan.position.set(5, 5, 5);
    scene.add(pointLightCyan);

    const pointLightPurple = new THREE.PointLight(0xa855f7, 3, 50);
    pointLightPurple.position.set(-5, -5, -3);
    scene.add(pointLightPurple);

    // Subtle Parallax
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.0003;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.0003;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      icosaMesh.rotation.y = elapsedTime * 0.08;
      icosaMesh.rotation.x = elapsedTime * 0.05;

      knotMesh.rotation.y = -elapsedTime * 0.15;
      knotMesh.rotation.z = elapsedTime * 0.1;

      particlesMesh.rotation.y = elapsedTime * 0.04;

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

      {/* Ambient Gradient Lights */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-600/20 to-blue-600/0 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-[650px] h-[650px] bg-gradient-to-bl from-purple-600/20 to-pink-600/0 rounded-full blur-[160px]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between bg-[#0d1321]/60 backdrop-blur-xl border border-white/10 px-6 py-3.5 rounded-2xl shadow-2xl">
          <Link href="https://thesmartmag.com" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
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

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#ecosystem" className="text-slate-300 hover:text-cyan-400 transition-colors">Ecosystem Hubs</a>
            <a href="#telemetry" className="text-slate-300 hover:text-cyan-400 transition-colors">Network Pulse</a>
            <a href="#governance" className="text-slate-300 hover:text-cyan-400 transition-colors">Autonomous AI Engine</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://blog.thesmartmag.com"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Read News
            </a>
            <a
              href="https://store.thesmartmag.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 hover:from-cyan-300 hover:to-teal-200 shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Explore Store
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-36 pb-20 px-6 max-w-7xl mx-auto min-h-[92vh] flex flex-col justify-center">
        {/* Architecture Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0d1321]/70 backdrop-blur-xl border border-cyan-500/30 text-cyan-300 text-xs font-mono w-max mx-auto mb-6 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
          </span>
          <span>ORACLE AMPERE A1 MULTI-TENANT ARCHITECTURE</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">4 OCPUs &bull; 24 GB RAM &bull; 99.99% Uptime</span>
        </div>

        {/* Hero Headings */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-500 leading-none">
            THE NEXT-GEN <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 drop-shadow-[0_0_35px_rgba(6,182,212,0.6)]">
              DIGITAL EMPIRE
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
            An autonomous network synthesizing real-time AI tech journalism, high-performance dropshipping, and global travel telemetry into three dedicated standalone platforms.
          </p>

          <div className="pt-2 flex items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <MousePointer className="w-3.5 h-3.5 text-cyan-400" /> Interactive 3D Mesh
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-purple-400" /> Real-time Physics
            </span>
          </div>
        </div>

        {/* 3 Subdomain Gateways */}
        <div id="ecosystem" className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Blog */}
          <div className="bg-[#0d1321]/60 backdrop-blur-2xl p-8 rounded-3xl border border-white/10 hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(6,182,212,0.2)] transition-all relative overflow-hidden group">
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
              Autonomous AI journalism agent producing deep-dive analysis, breakthrough technology breakdowns, and fail-closed peer-reviewed reporting.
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
              <span>Enter Blog Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2: Store */}
          <div className="bg-[#0d1321]/60 backdrop-blur-2xl p-8 rounded-3xl border border-purple-500/20 hover:border-purple-400/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(168,85,247,0.2)] transition-all relative overflow-hidden group">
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

          {/* Card 3: Travel */}
          <div className="bg-[#0d1321]/60 backdrop-blur-2xl p-8 rounded-3xl border border-amber-500/20 hover:border-amber-400/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(245,158,11,0.2)] transition-all relative overflow-hidden group">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                PORT 3003
              </span>
            </div>
            <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-amber-300 transition-colors">
              Smart Travel
            </h3>
            <p className="text-sm font-mono text-amber-400 mb-4">travel.thesmartmag.com</p>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              High-conversion flight & hotel recommendation engine integrating global affiliate booking widgets and AI travel planners.
            </p>
            <div className="space-y-2 mb-8 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Live Flights & Hotels Search Engine</div>
              <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Commission Affiliate Tracking</div>
              <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Interactive Destination Guides</div>
            </div>
            <a
              href="https://travel.thesmartmag.com"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-amber-500 hover:text-black border border-white/10 hover:border-amber-400 flex items-center justify-center gap-2 transition-all"
            >
              <span>Book Travel & Flights</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div id="telemetry" className="mt-16 bg-[#0d1321]/60 backdrop-blur-2xl rounded-2xl p-6 border border-white/10 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-base">Ecosystem Health Status</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">ALL SYSTEMS NOMINAL</span>
                </div>
                <p className="text-xs text-slate-400 font-mono">Dedicated hosting on Oracle Cloud Ampere A1 (Frankfurt/Mumbai)</p>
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
                <div className="text-lg font-mono font-bold text-purple-400">&lt; 18ms</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Global TTFB</div>
              </div>
              <div>
                <div className="text-lg font-mono font-bold text-emerald-400">Auto-Sync</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">GitHub Actions 24/7</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Engine Box */}
        <div id="governance" className="mt-20 bg-[#0d1321]/60 backdrop-blur-2xl rounded-3xl p-10 border border-white/10 relative overflow-hidden">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 mb-2 block">Autonomous Automation</span>
            <h2 className="font-extrabold text-3xl sm:text-4xl text-white mb-4">
              Fully Autonomous Content & Commerce Pipeline
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              The Smart Mag network does not rely on manual publishing. Our multi-agent orchestrator autonomously searches breaking news, validates facts through strict editorial critic agents, scores articles on a 100-point rubric, and publishes synchronized updates to our dropshipping catalogs and travel portals around the clock.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" /> AI Topic Scout Agent
              </div>
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Fail-Closed Critic Agent (≥88/100)
              </div>
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-purple-400" /> Instant Razorpay Settlement
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 relative z-10 bg-[#0d1321]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">THE SMART MAG</span>
            <span>&copy; 2026. Engineered for Autonomous Scale.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://blog.thesmartmag.com/privacy-policy" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="https://blog.thesmartmag.com/terms-of-service" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="https://blog.thesmartmag.com/contact-us" className="hover:text-cyan-400 transition-colors">Contact</a>
            <a href="https://github.com/indiantrader803-bot/auto-ai-blog" target="_blank" rel="noreferrer" className="text-white hover:text-cyan-400 transition-colors">GitHub Repo</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
