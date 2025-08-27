/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, useRef } from 'react';
import { UploadIcon, MagicWandIcon, PaletteIcon, SunIcon } from './icons';

interface StartScreenProps {
  onFileSelect: (files: FileList | null) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onFileSelect }) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, vx: number, vy: number}>>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Feature rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Initialize particles
    const particleCount = 50;
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5
    }));

    setParticles(newParticles);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      newParticles.forEach(particle => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce off edges
        if (particle.x <= 0 || particle.x >= canvas.width) particle.vx *= -1;
        if (particle.y <= 0 || particle.y >= canvas.height) particle.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 51, 234, ${Math.random() * 0.5 + 0.2})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFileSelect(e.target.files);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    onFileSelect(e.dataTransfer.files);
  };

  const features = [
    {
      icon: MagicWandIcon,
      title: "AI Magic Brush",
      description: "Click anywhere and describe what you want. Our AI understands context and makes precise edits.",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30"
    },
    {
      icon: PaletteIcon,
      title: "Style Transfer",
      description: "Transform your photos with artistic styles from classical paintings to modern aesthetics.",
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30"
    },
    {
      icon: SunIcon,
      title: "Smart Enhancement",
      description: "Professional-grade lighting, color correction, and composition adjustments powered by AI.",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30"
    }
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Animated particle background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium mb-8 animate-pulse">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            Next-Generation AI Photo Editor
          </div>
          
          {/* Main Title */}
          <h1 className="text-7xl md:text-9xl font-black tracking-tight mb-8">
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Vision
            </span>
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent -mt-4">
              Craft
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="max-w-4xl mx-auto text-xl md:text-2xl text-gray-300 leading-relaxed mb-12">
            Where <span className="text-purple-400 font-bold">creativity meets intelligence</span>. 
            Transform your photos with the most advanced AI tools on the planet.
          </p>

          {/* Interactive Upload Zone */}
          <div 
            className={`relative max-w-3xl mx-auto transition-all duration-700 transform ${
              isDraggingOver 
                ? 'scale-105 bg-purple-500/20 border-purple-400 shadow-2xl shadow-purple-500/50' 
                : 'bg-gray-800/30 border-gray-600 hover:bg-gray-800/50'
            } border-2 border-dashed rounded-3xl p-16 backdrop-blur-sm group cursor-pointer`}
            onDragEnter={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
            onDragOver={(e) => { 
              e.preventDefault(); 
              e.dataTransfer.dropEffect = 'copy';
              setIsDraggingOver(true); 
            }}
            onDragLeave={() => setIsDraggingOver(false)}
            onDrop={handleDrop}
          >
            {/* Upload Icon with Animation */}
            <div className="mb-8">
              <div className={`w-24 h-24 mx-auto bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ${isDraggingOver ? 'scale-125 rotate-12' : ''}`}>
                <UploadIcon className={`w-12 h-12 transition-colors duration-300 ${isDraggingOver ? 'text-purple-300' : 'text-purple-400'}`} />
              </div>
              <h3 className="text-3xl font-bold text-gray-100 mb-4">
                {isDraggingOver ? 'Release to Begin the Magic!' : 'Drop Your Image Here'}
              </h3>
              <p className="text-gray-400 text-lg">Supports JPG, PNG, WebP up to 10MB</p>
            </div>
            
            {/* Upload Button */}
            <label
              htmlFor="vc-upload"
              className="inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold rounded-full cursor-pointer hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 group"
            >
              <UploadIcon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-180" />
              Choose Your Image
            </label>
            <input 
              id="vc-upload"
              type="file" 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>
        </div>

        {/* Interactive Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl border-2 transition-all duration-700 cursor-pointer group overflow-hidden ${
                activeFeature === index 
                  ? `${feature.bgColor} ${feature.borderColor} scale-105 shadow-2xl shadow-purple-500/20` 
                  : 'bg-gray-800/20 border-gray-700/50 hover:scale-105 hover:bg-gray-800/40'
              }`}
              onMouseEnter={() => setActiveFeature(index)}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-gradient-to-br ${feature.color} blur-xl`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${feature.color} p-5 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-100 mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{feature.description}</p>
              </div>

              {/* Hover Effect Lines */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "1M+", label: "Images Enhanced", color: "from-purple-400 to-pink-400" },
            { number: "99.9%", label: "Accuracy Rate", color: "from-cyan-400 to-blue-400" },
            { number: "50+", label: "AI Models", color: "from-green-400 to-emerald-400" },
            { number: "<2s", label: "Processing Time", color: "from-orange-400 to-red-400" }
          ].map((stat, index) => (
            <div key={index} className="group">
              <div className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 transition-transform duration-300 group-hover:scale-110`}>
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mouse Follower */}
      <div 
        className="fixed w-6 h-6 bg-purple-400/30 rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out blur-sm"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
        }}
      />
    </div>
  );
};

export default StartScreen;