import { useEffect, useRef, useState, useCallback } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import ProjectServer from '../../services/ProjectServer'
import type { du_an } from '../../types/model'

/* ── Nền 3D nhẹ ── */
function BgScene() {
    const r1 = useRef<THREE.Mesh>(null)
    const r2 = useRef<THREE.Mesh>(null)
    useFrame(({ clock: c }) => {
        const t = c.elapsedTime
        if (r1.current) { r1.current.rotation.z = t * 0.04; r1.current.rotation.x = t * 0.025 }
        if (r2.current) { r2.current.rotation.y = t * 0.06; r2.current.rotation.z = t * 0.035 }
    })
    return (
        <>
            <Stars radius={80} depth={50} count={700} factor={3} fade speed={0.7} />
            <mesh ref={r1} position={[-7, 3, -5]}>
                <torusGeometry args={[1.6, 0.022, 6, 40]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.13} />
            </mesh>
            <mesh ref={r2} position={[7, -2, -4]}>
                <torusGeometry args={[1.1, 0.018, 6, 30]} />
                <meshBasicMaterial color="#818cf8" transparent opacity={0.16} />
            </mesh>
        </>
    )
}

/* ── Tilt Card 3D khi hover — dùng CSS variable, không setState mỗi lần di chuột ── */
function TiltCard({ project, isActive, onClick }: {
    project: du_an; isActive: boolean; onClick: () => void
}) {
    const cardRef = useRef<HTMLDivElement>(null)
    const rafRef = useRef(0)
    const techs = project.cong_nghe?.split(',').map(t => t.trim()).filter(Boolean) ?? []

    const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        cancelAnimationFrame(rafRef.current)
        const { clientX, clientY } = e
        rafRef.current = requestAnimationFrame(() => {
            const el = cardRef.current
            if (!el) return
            const r = el.getBoundingClientRect()
            const px = (clientX - r.left) / r.width
            const py = (clientY - r.top) / r.height
            el.style.setProperty('--rx', `${(py - 0.5) * -14}deg`)
            el.style.setProperty('--ry', `${(px - 0.5) * 14}deg`)
            el.style.setProperty('--shine-x', `${px * 100}%`)
            el.style.setProperty('--shine-y', `${py * 100}%`)
        })
    }

    const onMouseLeave = () => {
        cardRef.current?.style.setProperty('--rx', '0deg')
        cardRef.current?.style.setProperty('--ry', '0deg')
    }

    return (
        <div
            ref={cardRef}
            className={`project-card${isActive ? ' active' : ''}`}
            onClick={onClick}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
        >
            <div className="card-image">
                <img src={`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}${project.hinh}`} alt={project.ten} />
                <div className="overlay" />
                <div className="badge">{String(project.id).padStart(2, '0')}</div>
                <div className="glow-line" />
            </div>

            <div className="card-body">
                <div className="tags">
                    {techs.map(t => <span key={t}>{t}</span>)}
                </div>
                <h3>{project.ten}</h3>
                <p>{project.mo_ta}</p>
                <div className="card-actions">
                    <a className="demo-btn" href={project.link_demo} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>▶ Demo</a>
                    <a className="source-btn" href={project.link_ma_nguon} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>{'</>'} Nguồn</a>
                </div>
            </div>

            <div className="card-shine" />
        </div>
    )
}

/* ── Main Section ── */
const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' as const } },
})

const Projects = () => {
    const [projectList, setProjectList] = useState<du_an[]>([])
    const [active, setActive] = useState(0)
    const [paused, setPaused] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const inView = useInView(sectionRef, { once: true, margin: '-80px' })

    useEffect(() => {
        new ProjectServer().getAll().then(setProjectList).catch(console.error)
    }, [])

    /* Auto-advance */
    useEffect(() => {
        if (paused || projectList.length < 2) return
        const t = setInterval(() => setActive(a => (a + 1) % projectList.length), 3200)
        return () => clearInterval(t)
    }, [paused, projectList.length])

    /* Scroll active card vào giữa */
    useEffect(() => {
        const track = trackRef.current
        if (!track || projectList.length === 0) return
        const card = track.children[active] as HTMLElement
        if (!card) return
        const offset = card.offsetLeft - track.offsetWidth / 2 + card.offsetWidth / 2
        track.scrollTo({ left: offset, behavior: 'smooth' })
    }, [active, projectList.length])

    const go = useCallback((dir: number) => {
        setPaused(true)
        setActive(a => ((a + dir) % projectList.length + projectList.length) % projectList.length)
        setTimeout(() => setPaused(false), 4000)
    }, [projectList.length])

    const handleCardClick = (i: number) => {
        setPaused(true)
        setActive(i)
        setTimeout(() => setPaused(false), 4000)
    }

    return (
        <section id="Project" ref={sectionRef} className="projects-section">

            <div className="projects-bg">
                <Canvas camera={{ position: [0, 0, 8], fov: 55 }} dpr={[1, 1.5]}>
                    <BgScene />
                </Canvas>
            </div>

            <div className="wrap">
                <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'} className="section-title">
                    <p className="label">// DỰ ÁN</p>
                    <h2>Dự Án</h2>
                    <p>Hover để xem chi tiết · Click mũi tên hoặc chấm để chuyển</p>
                </motion.div>
            </div>

            <motion.div
                variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}
                className="projects-track-wrap"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                <div ref={trackRef} className="projects-track">
                    <AnimatePresence mode="sync">
                        {projectList.map((p, i) => (
                            <motion.div key={p.id} className="slide"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.07, duration: 0.5 }}
                            >
                                <TiltCard project={p} isActive={i === active} onClick={() => handleCardClick(i)} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="projects-fade-left" />
                <div className="projects-fade-right" />
            </motion.div>

            {projectList.length > 1 && (
                <div className="projects-controls">
                    <button className="arrow-btn" onClick={() => go(-1)} aria-label="Trước">‹</button>

                    <div className="dots">
                        {projectList.map((_, i) => (
                            <button
                                key={i}
                                className={`dot${i === active ? ' active' : ''}`}
                                onClick={() => handleCardClick(i)}
                                aria-label={`Dự án ${i + 1}`}
                            />
                        ))}
                    </div>

                    <button className="arrow-btn" onClick={() => go(1)} aria-label="Tiếp">›</button>
                </div>
            )}

        </section>
    )
}
export default Projects