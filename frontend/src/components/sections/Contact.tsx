import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ContactServer from '../../services/ContactServer'
import type { tin_nhan } from '../../types/model'

const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: 'easeOut' as const } },
})

const CONTACT_ITEMS = [
    {
        label: 'Địa Chỉ', value: 'Xã Thăng Trường, TP. Đà Nẵng', color: 'cyan',
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
    },
    {
        label: 'Email', value: 'khanhtmpd10456@gmail.com', color: 'violet',
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg>
    },
    {
        label: 'Điện Thoại', value: '0766 602 094', color: 'cyan',
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
    },
]

const SOCIALS = [
    { href: 'https://github.com/DevTrinh924', label: 'Github', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.4-3.87-1.4-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" /></svg> },
    { href: 'https://www.facebook.com/khanh.trinh.276220', label: 'Facebook', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.8 8.44-4.95 8.44-9.94Z" /></svg> },
    { href: 'https://www.instagram.com/_twminkkahs.dev_/', label: 'Instagram', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.5.5.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 0 1 5.44.54C6.08.29 6.81.12 7.87.07 8.94.01 9.28 0 12 0Zm0 5.35A6.65 6.65 0 1 0 12 18.65 6.65 6.65 0 0 0 12 5.35Zm0 10.97a4.32 4.32 0 1 1 0-8.64 4.32 4.32 0 0 1 0 8.64Zm6.9-11.23a1.56 1.56 0 1 1-3.11 0 1.56 1.56 0 0 1 3.11 0Z" /></svg> },
    { href: 'https://zalo.me/0766602094', label: 'Zalo', icon: <span className="social-zalo">Zalo</span> },
]

export default function Contact() {
    const [form, setForm] = useState<Omit<tin_nhan, 'id'>>({ ten: '', Email: '', Tin_Nhan: '' })
    const [sending, setSending] = useState(false)
    const [sent, setSent] = useState(false)
    const ref = useRef<HTMLElement>(null)
    const inView = useInView(ref, { once: true, margin: '-60px' })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!form.ten || !form.Email || !form.Tin_Nhan) return alert('Vui lòng điền đầy đủ thông tin')
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.Email)) return alert('Email không hợp lệ')
        setSending(true)
        try {
            await new ContactServer().addMessage(form as tin_nhan)
            setSent(true); setForm({ ten: '', Email: '', Tin_Nhan: '' })
            setTimeout(() => setSent(false), 4000)
        } catch { alert('Có lỗi xảy ra. Vui lòng thử lại.') }
        finally { setSending(false) }
    }

    return (
        <section id="contact" ref={ref} className="contact-section">
            <div className="wrap">

                <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'} className="section-title">
                    <p className="label">// LIÊN HỆ</p>
                    <h2>Liên Hệ Với Tôi</h2>
                    <p>Bạn có ý tưởng hay cơ hội hợp tác? Để lại lời nhắn, tôi sẽ phản hồi sớm nhất.</p>
                </motion.div>

                <div className="contact-grid">

                    <motion.div variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'} className="contact-info">
                        {CONTACT_ITEMS.map(item => (
                            <div key={item.label} className="contact-item">
                                <div className={`icon-box ${item.color}`}>{item.icon}</div>
                                <div>
                                    <p className="label">{item.label}</p>
                                    <p className="value">{item.value}</p>
                                </div>
                            </div>
                        ))}
                        <div className="contact-social">
                            <p className="label">Mạng xã hội</p>
                            <div className="icons">
                                {SOCIALS.map(s => (
                                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-icon">
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.form variants={fadeUp(0.2)} initial="hidden" animate={inView ? 'show' : 'hidden'} onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label htmlFor="ten">Họ Tên *</label>
                            <input id="ten" type="text" name="ten" value={form.ten} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="Email">Email *</label>
                            <input id="Email" type="email" name="Email" value={form.Email} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="Tin_Nhan">Tin Nhắn *</label>
                            <textarea id="Tin_Nhan" name="Tin_Nhan" value={form.Tin_Nhan} onChange={handleChange} rows={4} required />
                        </div>
                        <button type="submit" className="submit-btn" disabled={sending}>
                            {sending ? 'Đang gửi...' : sent ? '✓ Đã gửi thành công!' : 'Gửi Tin Nhắn'}
                        </button>
                    </motion.form>

                </div>
            </div>
        </section>
    )
}