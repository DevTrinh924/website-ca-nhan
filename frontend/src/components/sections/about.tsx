import { useRef, useEffect, useState } from 'react'

const CODE_LINES = [
    { t: 'comment', v: '// About Me' },
    { t: 'nl', v: '' },

    { t: 'key', v: 'const ' },
    { t: 'var', v: 'khanh' },
    { t: 'key', v: ' = {' },
    { t: 'nl', v: '' },

    { t: 'key', v: '  name' },
    { t: 'prop', v: ': ' },
    { t: 'str', v: '"Trịnh Minh Khánh",' },
    { t: 'nl', v: '' },

    { t: 'key', v: '  role' },
    { t: 'prop', v: ': ' },
    { t: 'str', v: '"Frontend Web Developer",' },
    { t: 'nl', v: '' },

    { t: 'key', v: '  experience' },
    { t: 'prop', v: ': ' },
    { t: 'str', v: '"Frontend Developer",' },
    { t: 'nl', v: '' },

    { t: 'key', v: '  techStack' },
    { t: 'prop', v: ': ' },
    {
        t: 'str',
        v: '["React.js","Next.js","TypeScript","Node.js","Express.js","MySQL"],',
    },
    { t: 'nl', v: '' },

    { t: 'key', v: '  focus' },
    { t: 'prop', v: ': ' },
    { t: 'str', v: '"Modern UI & Web Performance",' },
    { t: 'nl', v: '' },

    { t: 'key', v: '  status' },
    { t: 'prop', v: ': ' },
    { t: 'str', v: '"Open to Work",' },
    { t: 'nl', v: '' },

    { t: 'key', v: '}' },
]

const TOKEN_CLASS: Record<string, string> = {
    comment: 'c-comment',
    key: 'c-key',
    var: 'c-var',
    prop: 'c-prop',
    str: 'c-str',
    num: 'c-num',
    fn: 'c-fn',
    nl: '',
}

function CodeCard() {
    const [visible, setVisible] = useState(0)
    const preRef = useRef<HTMLPreElement>(null)

    useEffect(() => {
        let n = 0
        const iv = setInterval(() => {
            n = Math.min(n + 1, CODE_LINES.length)
            setVisible(n)
            if (n >= CODE_LINES.length) clearInterval(iv)
        }, 80)
        return () => clearInterval(iv)
    }, [])

    const lines: string[][] = [[]]
    CODE_LINES.slice(0, visible).forEach(tok => {
        if (tok.t === 'nl') {
            lines.push([])
            return
        }
        const lastIndex = lines.length - 1
        if (!lines[lastIndex]) lines.push([])
        lines[lastIndex].push(tok.t + '|' + tok.v)
    })

    const getLineNum = (li: number) => String(li + 1).padStart(2, '0')

    return (
        <div className="code-card">
            <div className="code-card-top">
                <span className="code-dot r" />
                <span className="code-dot y" />
                <span className="code-dot g" />
                <span className="code-filename">khoa.about.js</span>
            </div>
            <pre ref={preRef} id="codeTyped">
                {lines.map((line, li) => (
                    <div key={li} style={{ display: 'flex', alignItems: 'center', minHeight: 22 }}>
                        <span style={{ color: '#3d4451', fontSize: 11, minWidth: 28, userSelect: 'none' }}>
                            {getLineNum(li)}
                        </span>
                        <span>
                            {line.map((tok, ti) => {
                                const [type, val] = tok.split('|')
                                const className = TOKEN_CLASS[type] || ''
                                return <span key={ti} className={className}>{val}</span>
                            })}
                            {li === lines.length - 1 && <span className="cursor-blink" />}
                        </span>
                    </div>
                ))}
            </pre>
        </div>
    )
}

const About = () => {
    const ref = useRef<HTMLElement>(null)

    return (
        <section id="about" ref={ref}>
            <div className="wrap">
                <div className="section-head">
                    <span className="section-num">01 — Giới thiệu</span>

                    <h2>
                        Xây dựng sản phẩm số
                        <br />
                        bằng tư duy và công nghệ.
                    </h2>

                    <p>
                        Frontend Web Developer với kinh nghiệm phát triển website và ứng dụng web,
                        tập trung vào hiệu năng, giao diện hiện đại và trải nghiệm người dùng.
                    </p>
                </div>

                <div className="about-grid">
                    <div className="about-text">
                        <p>
                            Xin chào! Mình là <strong>Trịnh Minh Khánh</strong>, Frontend Web Developer
                            với kinh nghiệm phát triển website và ứng dụng web sử dụng
                            React.js, Next.js, TypeScript và JavaScript.
                        </p>

                        <p>
                            Mình từng tham gia phát triển các dự án doanh nghiệp, xây dựng giao diện
                            từ Figma, tích hợp RESTful API, tối ưu Responsive và cải thiện hiệu năng
                            nhằm mang đến trải nghiệm tốt nhất cho người dùng.
                        </p>

                        <p>
                            Hiện tại mình tiếp tục mở rộng kỹ năng về Full Stack Development,
                            Node.js, Express.js và MySQL để xây dựng những sản phẩm có khả năng
                            mở rộng, ổn định và đáp ứng tốt nhu cầu thực tế.
                        </p>

                        <div className="about-stats">
                            <div className="stat">
                                <b>20+</b>
                                <span>DỰ ÁN ĐÃ THAM GIA</span>
                            </div>

                            <div className="stat">
                                <b>1+</b>
                                <span>NĂM KINH NGHIỆM</span>
                            </div>

                            <div className="stat">
                                <b>10+</b>
                                <span>CÔNG NGHỆ SỬ DỤNG</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-code">
                        <CodeCard />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About