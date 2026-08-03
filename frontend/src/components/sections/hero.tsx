import { useRef, useEffect, useMemo, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import heroAvatar from '../../assets/images/z6863651949240_018_42788884f375f512dffc0de08d561780.jpg'

type MouseRef = RefObject<{ x: number; y: number }>

/* ── Theo dõi chuột 1 lần duy nhất, dùng chung cho cả cảnh ── */
function useMouseRef(): MouseRef {
  const mouse = useRef({ x: 0, y: 0 })
  useEffect(() => {
    let raf = 0
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        mouse.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 }
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])
  return mouse
}

/* ── 3D Scene (nhẹ) ── */
function Floor() {
  const geo = useMemo(() => new THREE.PlaneGeometry(40, 40, 10, 10), [])
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#0f172a', wireframe: true, transparent: true, opacity: 0.25,
  }), [])
  return <mesh geometry={geo} material={mat} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -2.5, -4]} />
}

function FloatingCube({ pos, color, speed, mouse }: { pos: [number, number, number]; color: string; speed: number; mouse: MouseRef }) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (!mesh.current) return
    const dt = Math.min(delta, 1 / 30)
    mesh.current.rotation.x += dt * speed
    mesh.current.rotation.y += dt * speed * 0.7
    const lerp = 1 - Math.exp(-4 * dt)
    mesh.current.position.x += (pos[0] + mouse.current.x * 1.5 - mesh.current.position.x) * lerp
    mesh.current.position.y += (pos[1] - mouse.current.y * 1.5 - mesh.current.position.y) * lerp
  })
  return (
    <mesh ref={mesh} position={pos}>
      <octahedronGeometry args={[0.55, 0]} />
      <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.4} />
    </mesh>
  )
}

function MouseCamera({ mouse }: { mouse: MouseRef }) {
  const { camera } = useThree()
  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30)
    const lerp = 1 - Math.exp(-3 * dt)
    camera.position.x += (mouse.current.x * 1.2 - camera.position.x) * lerp
    camera.position.y += (-mouse.current.y * 0.8 - camera.position.y) * lerp
    camera.lookAt(0, 0, 0)
  })
  return null
}

function HeroScene({ mouse }: { mouse: MouseRef }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#22d3ee" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="#818cf8" />
      <Stars radius={80} depth={50} count={1200} factor={4} fade speed={1.2} />
      <Floor />
      <FloatingCube pos={[-2.2, 0.8, 0]} color="#22d3ee" speed={0.6} mouse={mouse} />
      <FloatingCube pos={[2.5, -0.5, -1]} color="#818cf8" speed={0.4} mouse={mouse} />
      <MouseCamera mouse={mouse} />
    </>
  )
}

const SOCIALS = [
  { href: 'https://github.com/DevTrinh924', label: 'GitHub', icon: 'github' },
  { href: 'https://www.facebook.com/khanh.trinh.276220', label: 'Facebook', icon: 'facebook' },
  { href: 'https://www.instagram.com/_twminkkahs.dev_/', label: 'Instagram', icon: 'instagram' },
  { href: 'https://zalo.me/0766602094', label: 'Zalo', icon: 'zalo' },
  { href: 'mailto:khanhtrinh276220@gmail.com', label: 'Email', icon: 'email' },
]

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  github: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.4-3.87-1.4-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
  facebook: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.8 8.44-4.95 8.44-9.94Z" />
    </svg>
  ),
  instagram: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.5.5.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 0 1 5.44.54C6.08.29 6.81.12 7.87.07 8.94.01 9.28 0 12 0Zm0 5.35A6.65 6.65 0 1 0 12 18.65 6.65 6.65 0 0 0 12 5.35Zm0 10.97a4.32 4.32 0 1 1 0-8.64 4.32 4.32 0 0 1 0 8.64Zm6.9-11.23a1.56 1.56 0 1 1-3.11 0 1.56 1.56 0 0 1 3.11 0Z" />
    </svg>
  ),
  zalo: <span className="social-zalo">Zalo</span>,
  email: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 7L2 7" />
    </svg>
  ),
}
const TITLES = [
  "Frontend Web Developer",
  "React.js Developer",
  "Next.js Developer",
  "TypeScript Developer",
  "JavaScript Developer",
  "Full Stack Developer",
  "UI/UX Developer",
  "Software Engineer",
];


export default function Hero() {
  const mouse = useMouseRef()
  const titleIdx = useRef(0)
  const spanRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const cycle = () => {
      titleIdx.current = (titleIdx.current + 1) % TITLES.length
      const el = spanRef.current
      if (!el) return
      el.style.opacity = '0'
      setTimeout(() => { el.textContent = TITLES[titleIdx.current]; el.style.opacity = '1' }, 300)
    }
    const iv = setInterval(cycle, 2500)
    return () => clearInterval(iv)
  }, [])

  return (
    <section className="hero-section">
      <div className="hero-canvas">
        <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 1.5]}>
          <HeroScene mouse={mouse} />
        </Canvas>
      </div>

      <div className="hero-content">
        <div className="hero-inner">
          <div
            className="hero-text"
          >
            <p className="greeting">// XIN CHÀO, TÔI LÀ</p>
            <h1>Trịnh Minh Khánh</h1>
            <div className="title-rotator">
              <span ref={spanRef}>{TITLES[0]}</span>
            </div>
            <p className="description">
              Tôi là <strong>Web Developer</strong> đam mê xây dựng những
              giao diện hiện đại, tối ưu hiệu năng và mang đến trải nghiệm người dùng
              mượt mà. Luôn học hỏi công nghệ mới và sẵn sàng tạo ra những sản phẩm
              chất lượng với React.js, Next.js, TypeScript và UI/UX.
            </p>
            <div className="hero-actions">
              <a href="#Project" className="btn-primary gradient">Xem Dự Án</a>
              <a href="#contact" className="btn-primary outline">Liên Hệ</a>
            </div>
            <div className="hero-socials">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-icon">
                  {SOCIAL_ICONS[s.icon]}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-avatar"
          >
            <div className="avatar-wrapper">
              <div className="glow-ring" />
              <div className="ring-bg" />
              <img src={heroAvatar} alt="Trịnh Minh Khánh" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}