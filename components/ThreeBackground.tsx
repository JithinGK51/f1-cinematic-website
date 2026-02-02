'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Particles Component
 * 
 * Creates a 3D particle system for background depth:
 * - 2000 particles in random 3D space
 * - Continuous rotation animation
 * - Red accent color matching F1 theme
 * 
 * Performance Optimizations:
 * - useMemo prevents recreation on re-renders
 * - Float32Array for efficient memory usage
 * - frustumCulled: false for always-visible particles
 * - depthWrite: false for proper transparency
 */
function Particles() {
  const ref = useRef<THREE.Points>(null)
  
  /**
   * Generate particle positions
   * 
   * Strategy: Random distribution in 20x20x20 cube
   * - Each particle needs 3 values (x, y, z)
   * - Total array size: count * 3
   * - Positions centered around origin (0, 0, 0)
   * 
   * Performance: useMemo ensures positions are calculated once
   */
  const particles = useMemo(() => {
    const count = 2000 // Particle count (balanced for performance)
    const positions = new Float32Array(count * 3) // x, y, z for each particle
    
    // Generate random positions
    // Math.random() - 0.5 centers around 0, * 20 creates 20-unit range
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20
    }
    
    return positions
  }, []) // Empty deps: calculate once

  /**
   * Animation Loop
   * 
   * useFrame runs every frame (60fps target)
   * - Rotates particles on X and Y axes
   * - Different rotation speeds create organic motion
   * - state.clock.elapsedTime provides smooth time-based animation
   * 
   * Rotation Strategy:
   * - X-axis: 0.05 speed (slow vertical rotation)
   * - Y-axis: 0.03 speed (slower horizontal rotation)
   * - Creates gentle, continuous motion
   */
  useFrame((state) => {
    if (ref.current) {
      // Rotate on X-axis (vertical rotation)
      ref.current.rotation.x = state.clock.elapsedTime * 0.05
      // Rotate on Y-axis (horizontal rotation)
      ref.current.rotation.y = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <Points 
      ref={ref} 
      positions={particles} 
      stride={3} // 3 values per particle (x, y, z)
      frustumCulled={false} // Always render (background element)
    >
      <PointMaterial
        transparent={true} // Enable transparency
        color="#E10600" // F1 red accent color
        size={0.05} // Particle size in world units
        sizeAttenuation={true} // Size changes with distance
        depthWrite={false} // Don't write to depth buffer (transparency)
        opacity={0.5} // Semi-transparent for subtle effect
      />
    </Points>
  )
}

/**
 * SpeedLines Component
 * 
 * Creates animated line segments suggesting speed:
 * - 50 line pairs (start and end points)
 * - Continuous rotation on Z-axis
 * - Red accent color with transparency
 * 
 * Visual Effect: Dynamic lines suggesting motion and speed
 */
function SpeedLines() {
  const linesRef = useRef<THREE.LineSegments>(null)
  
  /**
   * Generate line geometry
   * 
   * Strategy: Create line segments with random positions
   * - Each line needs 2 points (start and end)
   * - End point slightly offset vertically
   * - Random positions in 20x20x20 space
   * 
   * Performance: useMemo calculates once
   */
  const geometry = useMemo(() => {
    const lineCount = 50 // Number of line segments
    const points: THREE.Vector3[] = []
    
    // Generate line pairs
    for (let i = 0; i < lineCount; i++) {
      // Random start position
      const x = (Math.random() - 0.5) * 20
      const y = (Math.random() - 0.5) * 20
      const z = (Math.random() - 0.5) * 20
      
      // Start point
      points.push(new THREE.Vector3(x, y, z))
      // End point (slightly above start)
      points.push(new THREE.Vector3(x, y + Math.random() * 2, z))
    }
    
    // Create geometry from points
    return new THREE.BufferGeometry().setFromPoints(points)
  }, []) // Empty deps: calculate once

  /**
   * Animation Loop
   * 
   * Rotates lines on Z-axis for dynamic motion
   * - Faster rotation than particles (0.1 vs 0.05)
   * - Creates sense of speed and movement
   */
  useFrame((state) => {
    if (linesRef.current) {
      // Rotate on Z-axis (depth rotation)
      linesRef.current.rotation.z = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial 
        color="#E10600" // F1 red accent
        opacity={0.3} // More transparent than particles
        transparent={true} // Enable transparency
      />
    </lineSegments>
  )
}

/**
 * ThreeBackground Component
 * 
 * Main 3D background scene container:
 * - Fixed position behind all content
 * - Alpha channel for transparency
 * - Antialiasing for smooth edges
 * - Ambient lighting for visibility
 * 
 * Scene Setup:
 * - Camera: Positioned at (0, 0, 5) looking at origin
 * - FOV: 75 degrees (standard perspective)
 * - Alpha: true for transparent background
 * - Antialias: true for smooth rendering
 */
export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        camera={{ 
          position: [0, 0, 5], // Camera 5 units back on Z-axis
          fov: 75, // Field of view (perspective)
        }}
        gl={{ 
          alpha: true, // Transparent background
          antialias: true, // Smooth edges
        }}
        // Performance optimizations
        dpr={[1, 2]} // Device pixel ratio (1-2 range)
        performance={{ min: 0.5 }} // Lower quality if FPS drops
      >
        {/* Particle system for depth */}
        <Particles />
        
        {/* Speed lines for motion feel */}
        <SpeedLines />
        
        {/* Ambient light for visibility */}
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  )
}
