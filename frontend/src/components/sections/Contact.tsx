import { useState } from 'react';
import ContactServer from '../../services/ContactServer';
import type { tin_nhan } from '../../types/model';

const Contact = () => {
    const [formData, setFormData] = useState<Omit<tin_nhan, 'id'>>({
        ten: '',
        Email: '',
        Tin_Nhan: '',
    });
    
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Xử lý submit form
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validate form
        if (!formData.ten || !formData.Email || !formData.Tin_Nhan) {
            alert('Vui lòng điền đầy đủ thông tin');
            return;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.Email)) {
            alert('Email không hợp lệ');
            return;
        }

        setIsSubmitting(true);

        try {
            const contactServer = new ContactServer();
            await contactServer.addMessage(formData as tin_nhan);
            alert('Cảm ơn bạn đã liên hệ! Tin nhắn đã được gửi thành công.');
            resetForm();
        } catch (error) {
            console.error('Lỗi khi thêm tin nhắn:', error);
            alert('Có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại sau.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: value 
        }));
    };

    const resetForm = () => {
        setFormData({ 
            ten: '',
            Email: '',
            Tin_Nhan: '' 
        });
    };

    return (
        <>
            <section className="contact" id="contact">
                <div className="container">
                    <div className="section-title">
                        <h2>Liên Hệ Với Tôi</h2>
                        <p>
                            Tôi luôn sẵn sàng thảo luận về các dự án và cơ hội hợp tác mới. Hãy liên
                            hệ với tôi bằng cách điền vào form này hoặc thông qua các thông tin liên
                            hệ bên dưới.
                        </p>
                    </div>
                    <div className="contact-container">
                        <div className="contact-info">
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={16}
                                        height={16}
                                        fill="currentColor"
                                        className="bi bi-geo-alt-fill"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>Địa Chỉ</h3>
                                    <p>Xã Thăng Trường, Thành Phố Đà Nẵng</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={16}
                                        height={16}
                                        fill="currentColor"
                                        className="bi bi-envelope-at-fill"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M2 2A2 2 0 0 0 .05 3.555L8 8.414l7.95-4.859A2 2 0 0 0 14 2zm-2 9.8V4.698l5.803 3.546zm6.761-2.97-6.57 4.026A2 2 0 0 0 2 14h6.256A4.5 4.5 0 0 1 8 12.5a4.49 4.49 0 0 1 1.606-3.446l-.367-.225L8 9.586zM16 9.671V4.697l-5.803 3.546.338.208A4.5 4.5 0 0 1 12.5 8c1.414 0 2.675.652 3.5 1.671" />
                                        <path d="M15.834 12.244c0 1.168-.577 2.025-1.587 2.025-.503 0-1.002-.228-1.12-.648h-.043c-.118.416-.543.643-1.015.643-.77 0-1.259-.542-1.259-1.434v-.529c0-.844.481-1.4 1.26-1.4.585 0 .87.333.953.63h.03v-.568h.905v2.19c0 .272.18.42.411.42.315 0 .639-.415.639-1.39v-.118c0-1.277-.95-2.326-2.484-2.326h-.04c-1.582 0-2.64 1.067-2.64 2.724v.157c0 1.867 1.237 2.654 2.57 2.654h.045c.507 0 .935-.07 1.18-.18v.731c-.219.1-.643.175-1.237.175h-.044C10.438 16 9 14.82 9 12.646v-.214C9 10.36 10.421 9 12.485 9h.035c2.12 0 3.314 1.43 3.314 3.034zm-4.04.21v.227c0 .586.227.8.581.8.31 0 .564-.17.564-.743v-.367c0-.516-.275-.708-.572-.708-.346 0-.573.245-.573.791" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>Email</h3>
                                    <p>khanhtmpd10456@gmail.com</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={16}
                                        height={16}
                                        fill="currentColor"
                                        className="bi bi-telephone-fill"
                                        viewBox="0 0 16 16"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3>Điện Thoại</h3>
                                    <p>0766602094</p>
                                </div>
                            </div>
                        </div>
                        <div className="contact-form">
                            <form id="contactForm" onSubmit={handleSubmit}>
                                <div className="form-group1">
                                    <label htmlFor="name">Họ Tên *</label>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        className="form-control" 
                                        name="ten" 
                                        value={formData.ten}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group1">
                                    <label htmlFor="email">Email *</label>
                                    <input 
                                        type="email" 
                                        id="email"
                                        className="form-control"
                                        name="Email" // Sửa thành "Email" để khớp với backend
                                        value={formData.Email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group1">
                                    <label htmlFor="message">Tin Nhắn *</label>
                                    <textarea
                                        id="message"
                                        className="form-control"
                                        name="Tin_Nhan" // Sửa thành "Tin_Nhan" để khớp với backend
                                        value={formData.Tin_Nhan}
                                        onChange={handleChange}
                                        rows={5}
                                        required
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="btn" 
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Đang gửi...' : 'Gửi Tin Nhắn'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Contact;