import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SkillServer from '../../services/SkillServer'
import CategoryServer from '../../services/CategoryskillServer'
import type { ky_nang, danh_muc_ky_nang } from '../../types/model'



const Skills = () => {
  const [skills, setSkills] = useState<ky_nang[]>([])
  const [categories, setCategories] = useState<danh_muc_ky_nang[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    const load = async () => {
      try {
        const [skillData, catData] = await Promise.all([
          new SkillServer().getAllSkills(),
          new CategoryServer().getAllCategoryskill(),
        ])
        setSkills([...skillData].sort((a, b) => b.id - a.id))
        setCategories([...catData].sort((a, b) => b.id_dm - a.id_dm))
      } catch (e) { console.error(e) }
    }
    load()
  }, [])

  const getCatName = (id: number) => categories.find(c => c.id_dm === id)?.ten_dm_kn ?? 'Khác'

  const filtered = skills.filter(s => s.ten_kn.toLowerCase().includes(searchTerm.toLowerCase()))
  const grouped = filtered.reduce<Record<string, ky_nang[]>>((acc, s) => {
    const cat = getCatName(s.id_dm)
    acc[cat] = [...(acc[cat] ?? []), s]
    return acc
  }, {})

  return (
    <section id="Skills" ref={ref} className="skills-section">
      {/* Nền xoay tròn thuần CSS — nhẹ, không cần WebGL */}
      <div className="skills-orbit-bg">
        <div className="ring" />
        <div className="ring" />
        <div className="ring">
          <span className="dot" />
        </div>
        <div className="core" />
      </div>

      <div className="wrap">
        <div  className="section-title">
          <p className="label">// KỸ NĂNG</p>
          <h2>Kỹ Năng</h2>
          <p>Công nghệ và kỹ năng tôi sử dụng để xây dựng sản phẩm chất lượng</p>
        </div>

        <div className="skills-search">
          <div className="search-wrap">
            <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Tìm kiếm kỹ năng..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <span className="count">{filtered.length}/{skills.length} kỹ năng</span>
        </div>

        {filtered.length === 0 ? (
          <div   className="skills-empty">
            <p>Không tìm thấy "{searchTerm}"</p>
            <button onClick={() => setSearchTerm('')}>Hiện tất cả</button>
          </div>
        ) : (
          <div className="skills-grid">
            {Object.entries(grouped).map(([cat, list], gi) => (
              <div key={cat}  className="skill-category">
                <h3>{cat}<span className="skill-count">{list.length}</span></h3>

                {list.map((skill, idx) => (
                  <div key={skill.id} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.ten_kn}</span>
                      <span className="skill-level">{skill.muc_do}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.muc_do}%` } : {}}
                        transition={{ duration: 1, delay: gi * 0.04 + idx * 0.02, ease: [0.22, 0.61, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Skills