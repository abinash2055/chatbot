import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * TechInfrastructureBackground
 * A subtle, futuristic background representing AI connectivity and engineering architecture.
 */
const TechInfrastructureBackground = ({ theme = 'dark' }) => {
  const isLight = theme === 'light';

  // Configuration
  const gridColor = isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.03)';
  const nodeColor = isLight ? 'rgba(37, 99, 235, 0.1)' : 'rgba(255, 255, 255, 0.07)';
  const connectionColor = isLight ? 'rgba(37, 99, 235, 0.05)' : 'rgba(255, 255, 255, 0.04)';
  const glowColor = isLight ? 'rgba(37, 99, 235, 0.05)' : 'rgba(59, 130, 246, 0.05)';

  // Generate random nodes
  const nodes = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * -20,
    }));
  }, []);

  // Generate random connections between nodes
  const connections = useMemo(() => {
    const lines = [];
    for (let i = 0; i < nodes.length; i++) {
      let connectionsCount = 0;
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = Math.sqrt(
          Math.pow(nodes[i].x - nodes[j].x, 2) + 
          Math.pow(nodes[i].y - nodes[j].y, 2)
        );
        // Connect nodes that are relatively close
        if (distance < 25 && connectionsCount < 2) {
          lines.push({ i, j, distance });
          connectionsCount++;
        }
      }
    }
    return lines;
  }, [nodes]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        background: isLight ? '#ffffff' : 'var(--bg)',
      }}
    >
      {/* Digital Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(${gridColor} 1px, transparent 1px),
            linear-gradient(90deg, ${gridColor} 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 85%)',
          opacity: 0.5,
        }}
      />

      {/* Floating Nodes & Connections */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ 
          position: 'absolute', 
          inset: 0, 
          width: '100%',
          height: '100%',
          opacity: isLight ? 0.6 : 0.8 
        }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connections */}
        {connections.map((conn, idx) => (
          <React.Fragment key={`conn-${idx}`}>
            <motion.line
              x1={nodes[conn.i].x}
              y1={nodes[conn.i].y}
              x2={nodes[conn.j].x}
              y2={nodes[conn.j].y}
              stroke={connectionColor}
              strokeWidth="0.2"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0.1, 0.25, 0.1],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            {/* Data Flow Particle */}
            <motion.circle
              r="0.4"
              fill={isLight ? 'rgba(37, 99, 235, 0.4)' : 'rgba(255, 255, 255, 0.4)'}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 0.8, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
            >
              <animateMotion
                dur={`${3 + Math.random() * 3}s`}
                repeatCount="indefinite"
                path={`M ${nodes[conn.i].x} ${nodes[conn.i].y} L ${nodes[conn.j].x} ${nodes[conn.j].y}`}
              />
            </motion.circle>
          </React.Fragment>
        ))}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={`node-group-${node.id}`}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.size / 5} // Scaled for 100x100 viewBox
              fill={nodeColor}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0.2, 0.4, 0.2],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: node.duration,
                repeat: Infinity,
                delay: node.delay,
                ease: "easeInOut"
              }}
              filter="url(#glow)"
            />
            {/* Outer pulse */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.size / 2}
              fill="transparent"
              stroke={nodeColor}
              strokeWidth="0.1"
              animate={{ 
                scale: [1, 1.4, 1],
                opacity: [0, 0.15, 0],
              }}
              transition={{
                duration: node.duration * 1.5,
                repeat: Infinity,
                delay: node.delay,
                ease: "easeInOut"
              }}
            />
          </g>
        ))}
      </svg>

      {/* Depth Layering - Soft Gradients */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '50%',
          height: '60%',
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          filter: 'blur(60px)',
          borderRadius: '50%',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-5%',
          width: '60%',
          height: '70%',
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          filter: 'blur(80px)',
          borderRadius: '50%',
        }}
      />
    </div>
  );
};

export default TechInfrastructureBackground;
