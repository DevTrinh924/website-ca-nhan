import { useEffect, useState } from 'react';
import SkillServer from '../../services/SkillServer';
import CategoryServer from '../../services/CategoryskillServer';
import type { ky_nang , danh_muc_ky_nang} from '../../types/model';

const Skills = () => {
  const [skills, setSkills] = useState<ky_nang[]>([]);
   const [categories, setCategories] = useState<danh_muc_ky_nang[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  // Lấy danh sách kỹ năng
  const laydanhsachkinang = async () => {
    try {
      const skillServer = new SkillServer();
      const data = await skillServer.getAllSkills();
      const sapxepdanhsach = [...data].sort((a, b) => b.id - a.id);
      setSkills(sapxepdanhsach);
    } catch (error) {
      console.error('Lỗi khi lấy danh sách kỹ năng:', error);
    }
  }
    // Lấy danh sách danh mục kỹ năng
  const laydanhsachcategoryskill = async () => {
    try {
      const categoryServer = new CategoryServer();
      const data = await categoryServer.getAllCategoryskill();
      const sapxepdanhsach = [...data].sort((a, b) => b.id_dm - a.id_dm);
      setCategories(sapxepdanhsach);
    } catch (error) {
      console.error('Lỗi khi lấy danh sách phân loại kỹ năng:', error);
    }
  }
  
  useEffect(() => {
    laydanhsachcategoryskill();
    laydanhsachkinang();
  }, []);
    // Hàm lấy tên danh mục theo id
  const getCategoryName = (id_dm: number) => {
    const category = categories.find(cat => cat.id_dm === id_dm);
    return category ? category.ten_dm_kn : 'Chưa phân loại';
  };

  // Lọc theo tên
  const filteredSkills = skills.filter((skill) =>
    skill.ten_kn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Nhóm theo category - xử lý trường hợp phân loại rỗng
  const groupedSkills = filteredSkills.reduce<Record<string, ky_nang[]>>((acc, skill) => {
    const category = getCategoryName(skill.id_dm) || 'Khác';
    acc[category] = [...(acc[category] || []), skill];
    return acc;
  }, {});


  return (
    <section className="skills" id="Skills">
      <div className="container">
        <div className="section-title">
          <h2>Kỹ Năng</h2>
          <p>
           Những công nghệ và kỹ năng tôi sử dụng để xây dựng các sản phẩm chất lượng,
            hiện đại và tối ưu trải nghiệm người dùng.
          </p>
        </div>
        <div className="skill-container">
          <div className="search-skill">
            <input
              title="Tìm kiếm kỹ năng"
              type="text"
              className="search-input"
              name="search"
              placeholder="Tìm kiếm kỹ năng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                fill="currentColor"
                className="bi bi-search"
                viewBox="0 0 16 16"
                >
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                </svg>

          </div>
          <div className="skill-count">
            <p>
              Đang hiển thị {filteredSkills.length}/{skills.length} kỹ năng
            </p>
          </div>
        </div>

        {filteredSkills.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p>Không tìm thấy kỹ năng nào phù hợp với từ khóa "{searchTerm}"</p>
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="btn"
                style={{ marginTop: '10px' }}
              >
                Hiển thị tất cả
              </button>
            )}
          </div>
        ) : (
          <div className="skills-container">
            {Object.entries(groupedSkills).map(([phanloai, skillList]) => (
              <div className="skill-category" key={phanloai}>
                <h3>{phanloai}</h3>
                {skillList.map((skill) => (
                    <div className="skill" key={skill.id}>
                      <div className="skill-info">
                        <span>{skill.ten_kn}</span>
                        <span>{skill.muc_do}%</span>
                      </div>
                      <div className="skill-bar">
                        <div className="skill-progress"
                          style={{ width: `${skill.muc_do}%` }}/>
                      </div>
                    </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;