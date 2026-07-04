const About = () => {
    return (
        <>
            {/* Hello world */}
            <section className="about" id="about">
                <div className="container">
                    <div className="section-title">
                        <h2>Giới Thiệu</h2>
                        <p>
                           Một Frontend Web Developer & UI/UX Designer đam mê tạo ra những trải nghiệm web mượt mà,
                            với mã code sạch sẽ và thiết kế tinh tế.
                        </p>
                    </div>
                    <div className="about-content">
                        <div className="about-text">
                            <h2>Web Developer &amp; UI/UX Designer</h2>
                            <p>
                               Xin chào! Tôi là Trịnh Minh Khánh, một 
                               Frontend Web Developer & UI/UX Designer sinh năm 2004, 
                               vừa tốt nghiệp chuyên ngành lập trình web.
                            </p>
                            <p>
                              Tôi đam mê công nghệ và thiết kế, đặc biệt là trong việc xây dựng những website hiện đại, 
                              mượt mà và thân thiện với người dùng. Với nền tảng về HTML, CSS, JavaScript cùng các framework ,
                               tôi luôn mong muốn biến ý tưởng sáng tạo thành những trải nghiệm số đầy cảm hứng.
                            </p>
                            <p>
                                Dù mới ra trường, tôi đã tham gia nhiều dự án học tập và thực tế, tích lũy kỹ năng làm việc nhóm,
                                quản lý thời gian và giải quyết vấn đề. Tôi tin rằng sự nhiệt huyết và tinh thần ham học hỏi sẽ giúp
                                 tôi nhanh chóng thích nghi và phát triển trong môi trường làm việc chuyên nghiệp.
                            </p>
                              <p>
                               Ngoài lập trình, tôi thích đọc sách, khám phá công nghệ mới và cập nhật những xu hướng thiết kế UI/UX để
                                không ngừng nâng cao bản thân.
                            </p>
                            
                            <a href="#contact" className="btn">
                                Liên Hệ Với Tôi
                            </a>
                        </div>
                        <div className="about-image">
                            <img src="src/assets/images/hinh1.jpg"
                                alt="Trịnh Minh Khánh"
                            />
                        </div>
                    </div>
                    <div className="about-cards">
                        <div className="about-card">
                            <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={16}
                            height={16}
                            fill="currentColor"
                            className="bi bi-brush-fill"
                            viewBox="0 0 16 16"
                            >
                            <path d="M15.825.12a.5.5 0 0 1 .132.584c-1.53 3.43-4.743 8.17-7.095 10.64a6.1 6.1 0 0 1-2.373 1.534c-.018.227-.06.538-.16.868-.201.659-.667 1.479-1.708 1.74a8.1 8.1 0 0 1-3.078.132 4 4 0 0 1-.562-.135 1.4 1.4 0 0 1-.466-.247.7.7 0 0 1-.204-.288.62.62 0 0 1 .004-.443c.095-.245.316-.38.461-.452.394-.197.625-.453.867-.826.095-.144.184-.297.287-.472l.117-.198c.151-.255.326-.54.546-.848.528-.739 1.201-.925 1.746-.896q.19.012.348.048c.062-.172.142-.38.238-.608.261-.619.658-1.419 1.187-2.069 2.176-2.67 6.18-6.206 9.117-8.104a.5.5 0 0 1 .596.04" />
                            </svg>
                            <h3>Thiết Kế UI/UX</h3>
                            <p>
                                Tạo ra các giao diện người dùng trực quan và hấp dẫn với trải nghiệm
                                người dùng tuyệt vời.
                            </p>
                        </div>
                        <div className="about-card">
                           <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={16}
                            height={16}
                            fill="currentColor"
                            className="bi bi-code-slash"
                            viewBox="0 0 16 16"
                            >
                            <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0" />
                            </svg>
                            <h3>Phát Triển Web</h3>
                            <p>
                                Xây dựng website responsive, hiện đại với các công nghệ mới nhất.
                            </p>
                        </div>
                        <div className="about-card">
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={16}
                        height={16}
                        fill="currentColor"
                        className="bi bi-phone"
                        viewBox="0 0 16 16"
                        >
                        <path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
                        <path d="M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
                        </svg>

                            <h3>Thiết Kế Ứng Dụng</h3>
                            <p>Phát triển ứng dụng di động đa nền tảng với hiệu suất cao.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default About;
