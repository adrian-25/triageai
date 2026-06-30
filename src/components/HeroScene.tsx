import { Suspense, useEffect, useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useGLTF, useAnimations } from '@react-three/drei'
import * as THREE from 'three'
import type { Group, Mesh, Points as ThreePoints } from 'three'

const MODEL_URL = '/models/human.glb'
useGLTF.preload(MODEL_URL)

/** A real rigged human model rendered as a cyan hologram. */
function HumanModel() {
  const root = useRef<Group>(null)
  const { scene, animations } = useGLTF(MODEL_URL)
  const { actions, names } = useAnimations(animations, root)

  // holographic material: translucent, cyan-emissive, shaded by scene lights
  const holo = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0a2e38',
        emissive: '#00d6f0',
        emissiveIntensity: 0.55,
        metalness: 0.15,
        roughness: 0.35,
        transparent: true,
        opacity: 0.9,
      }),
    [],
  )

  useEffect(() => {
    scene.traverse((o) => {
      const mesh = o as Mesh
      if (mesh.isMesh) {
        mesh.material = holo
        mesh.castShadow = false
        mesh.receiveShadow = false
        mesh.frustumCulled = false
      }
    })
  }, [scene, holo])

  // play a calm idle so the figure feels alive
  useEffect(() => {
    if (!names.length) return
    const idle = names.find((n) => /idle/i.test(n)) ?? names[0]
    const action = actions[idle]
    if (action) {
      action.reset().fadeIn(0.6).setEffectiveTimeScale(0.85).play()
      return () => {
        action.fadeOut(0.3)
      }
    }
  }, [actions, names])

  return (
    <group ref={root} position={[0, -1.85, 0]} scale={1.9}>
      <primitive object={scene} />
    </group>
  )
}

function Body() {
  const spin = useRef<Group>(null)
  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.y += delta * 0.12
  })

  return (
    <group ref={spin}>
      <Suspense fallback={null}>
        <HumanModel />
      </Suspense>

      {/* holographic base ring */}
      <mesh position={[0, -1.86, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.01, 8, 80]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function Starfield({ count = 2600 }: { count?: number }) {
  const ref = useRef<ThreePoints>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 22
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.012
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.25
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        sizeAttenuation
        color="#7fe9ff"
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Rig({ children }: { children: ReactNode }) {
  const tilt = useRef<Group>(null)
  useFrame((state, delta) => {
    if (!tilt.current) return
    const tx = state.pointer.x * 0.4
    const ty = -state.pointer.y * 0.22
    const a = 1 - Math.exp(-3.5 * delta)
    tilt.current.rotation.y += (tx - tilt.current.rotation.y) * a
    tilt.current.rotation.x += (ty - tilt.current.rotation.x) * a
  })
  return <group ref={tilt}>{children}</group>
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 4]} intensity={34} color="#00e5ff" />
      <pointLight position={[-3, -1, 3]} intensity={16} color="#ff1744" />
      <pointLight position={[0, 4, -3]} intensity={12} color="#8b5cf6" />

      <Starfield />
      <Rig>
        <Body />
      </Rig>

      <EffectComposer>
        <Bloom
          intensity={1.1}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  )
}
