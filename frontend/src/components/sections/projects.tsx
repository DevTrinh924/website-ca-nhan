import { useEffect, useState } from 'react';
import ProjectServer from '../../services/ProjectServer';
import type { du_an } from '../../types/model';
const Projects = () => {
    const [projectList, setProjectList] = useState<du_an[]>([]);
    const fetchProjectList = async () => {
        try {
            const projectServer = new ProjectServer();
            const data = await projectServer.getAll();
            setProjectList(data);
        } catch (error) {
            console.error('Lỗi khi lấy danh sách dự án:', error);
        }
    }
    useEffect(() => {
        fetchProjectList();
    }, []);
    // hiển thị từng công nghệ
    const renderTechnologies = (project: du_an) => {
     try{
        if (project.cong_nghe) {
            const technologies = project.cong_nghe.split(',');
            return technologies.map((project) => <span>{project.trim()}</span>);
        }
        return null;
     } catch (error) {
        console.error('Lỗi khi render công nghệ:', error);
        return null;
     }
    }
    return (
        <>
            <section className="projects" id="Project">
                <div className="container">
                    <div className="section-title">
                        <h2 >Dự Án</h2>
                        <p>Những dự án tôi đã tham gia, thể hiện kỹ năng lập trình,
                             tư duy thiết kế và khả năng xây dựng sản phẩm chất lượng.</p>
                    </div>
                    <div className="projects-grid">
                        {projectList.map((project) => (
                            <div className="project-card" key={project.id}>
                                <div className="project-img">
                                    <img
                                        src={`http://localhost:3000${project.hinh}`}
                                        alt={project.ten}
                                    />
                                </div>
                                <div className="project-info">
                                    <h3>{project.ten}</h3>
                                    <p>{project.mo_ta}</p>
                                    <div className="project-tags">
                                        {renderTechnologies(project)}
                                    </div>
                                    <div className="project-links">
                                        <a href={project.link_demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
                                        <a href={project.link_ma_nguon} target="_blank" rel="noopener noreferrer">Source Code</a>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
        </>
    );
}
export default Projects;
