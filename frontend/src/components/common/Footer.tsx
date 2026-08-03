import logo from '../../assets/images/logo2.PNG'

const NAV_LINKS = [
    { href: '#Hero', label: 'Trang Chủ' },
    { href: '#about', label: 'Giới Thiệu' },
    { href: '#Skills', label: 'Kỹ Năng' },
    { href: '#Project', label: 'Dự Án' },
    { href: '#contact', label: 'Liên Hệ' },
]

const SOCIALS = [
    {
        href: 'https://github.com/DevTrinh924', label: 'GitHub',
        icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.4-3.87-1.4-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" /></svg>
    },
    {
        href: 'https://www.facebook.com/khanh.trinh.276220', label: 'Facebook',
        icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.8 8.44-4.95 8.44-9.94Z" /></svg>
    },
    {
        href: 'https://www.instagram.com/_twminkkahs.dev_/', label: 'Instagram',
        icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.5.5.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 0 1 5.44.54C6.08.29 6.81.12 7.87.07 8.94.01 9.28 0 12 0Zm0 5.35A6.65 6.65 0 1 0 12 18.65 6.65 6.65 0 0 0 12 5.35Zm0 10.97a4.32 4.32 0 1 1 0-8.64 4.32 4.32 0 0 1 0 8.64Zm6.9-11.23a1.56 1.56 0 1 1-3.11 0 1.56 1.56 0 0 1 3.11 0Z" /></svg>
    },
    {
        href: 'https://zalo.me/0766602094', label: 'Zalo',
        icon: <span style={{ fontWeight: 800, fontSize: 12, fontFamily: 'monospace', lineHeight: 1 }}>Za</span>
    },
    {
        href: 'mailto:khanhtmpd10456@gmail.com', label: 'Email',
        icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 7L2 7" /></svg>
    },
]

const CONTACT_INFO = [
    { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>, text: 'Xã Thăng Trường, TP. Đà Nẵng' },
    { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 7L2 7" /></svg>, text: 'khanhtmpd10456@gmail.com' },
    { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>, text: '0766 602 094' },
]

const Footer = () => {
    const year = new Date().getFullYear()

    return (
        <footer style={{ background: '#060a16', borderTop: '1px solid rgba(148,163,184,.1)', padding: '60px 5% 24px', color: '#8a94ad' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>

                {/* Grid 3 cột */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 40, marginBottom: 48 }}>

                    {/* Cột 1 — Brand */}
                    <div>
                        <a href="#Hero" style={{ display: 'inline-block', marginBottom: 16, textDecoration: 'none' }}>
                            <img src={logo} alt="logo" style={{ height: 52, width: 'auto' }} />
                        </a>
                        <p style={{ fontSize: 14, lineHeight: 1.8, color: '#8a94ad', maxWidth: 260, marginBottom: 20 }}>
                            Frontend Developer &amp; UI/UX Designer đam mê tạo trải nghiệm web mượt mà, code sạch và thiết kế tinh tế.
                        </p>
                        {/* Socials */}
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            {SOCIALS.map(s => (
                                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                                    style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(148,163,184,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8a94ad', textDecoration: 'none', transition: 'all .22s', fontSize: 13 }}
                                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = '#22d3ee'; el.style.color = '#22d3ee'; el.style.transform = 'translateY(-3px)'; el.style.boxShadow = '0 6px 16px rgba(34,211,238,.35)' }}
                                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(148,163,184,.18)'; el.style.color = '#8a94ad'; el.style.transform = ''; el.style.boxShadow = '' }}>
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Cột 2 — Nav */}
                    <div>
                        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e7ecf7', marginBottom: 20, fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                            <span style={{ color: '#22d3ee' }}>//</span> Liên Kết
                        </h3>
                        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {NAV_LINKS.map(({ href, label }) => (
                                <li key={href}>
                                    <a href={href} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#8a94ad', textDecoration: 'none', fontSize: 14, transition: 'color .2s,gap .2s' }}
                                        onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#22d3ee'; el.style.gap = '12px' }}
                                        onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#8a94ad'; el.style.gap = '8px' }}>
                                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22d3ee', opacity: 0.5, flexShrink: 0 }} />
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Cột 3 — Contact */}
                    <div>
                        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e7ecf7', marginBottom: 20, fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                            <span style={{ color: '#22d3ee' }}>//</span> Liên Hệ
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {CONTACT_INFO.map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                                    <div style={{ marginTop: 2, color: '#22d3ee', flexShrink: 0 }}>{item.icon}</div>
                                    <span style={{ fontSize: 14, color: '#8a94ad', lineHeight: 1.5 }}>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Divider */}
                <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(34,211,238,.25),rgba(129,140,248,.25),transparent)', marginBottom: 24 }} />

                {/* Copyright */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <p style={{ fontSize: 13, color: '#4b5563', margin: 0 }}>
                        © {year} <span style={{ color: '#22d3ee' }}>Trịnh Minh Khánh</span>. Tất cả quyền được bảo lưu.
                    </p>
                    <p style={{ fontSize: 13, color: '#4b5563', margin: 0, fontFamily: 'monospace' }}>
                        Built with <span style={{ color: '#f87171' }}>♥</span> using React + Three.js
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
