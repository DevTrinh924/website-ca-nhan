import { useEffect, useState } from 'react';
import SkillServer from '../../../services/SkillServer';
import CategoryServer from '../../../services/CategoryskillServer';
import type { ky_nang, danh_muc_ky_nang } from '../../../types/model';


const AdminSkill = () => {
  const [skills, setSkills] = useState<ky_nang[]>([]);
  const [categories, setCategories] = useState<danh_muc_ky_nang[]>([]);
  const [editingSkill, setEditingSkill] = useState<number | null>(null);
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [newSkill, setNewSkill] = useState<ky_nang>({
    id: 0,
    ten_kn: '',
    muc_do: 0,
    id_dm: 0,
  });

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Hiển thị thông báo
  const showNotification = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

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

  // Thay đổi giá trị input
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setNewSkill(prev => ({
      ...prev,
      [name]: name === "id_dm" || name === "muc_do"
        ? Number(value)
        : value
    }));
  };

  // Thêm/sửa kỹ năng
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.ten_kn.trim() || !newSkill.muc_do || newSkill.id_dm === 0) {
      showNotification('error', 'Vui lòng điền đầy đủ thông tin kỹ năng');
      return;
    }
    try {
      const skillServer = new SkillServer();
      if (editingSkill) {
        // Cập nhật kỹ năng
        await skillServer.updateSkill(editingSkill, newSkill);
        showNotification('success', 'Cập nhật kỹ năng thành công');
      } else {
        // Thêm kỹ năng mới
        await skillServer.addSkill(newSkill);
        showNotification('success', 'Thêm kỹ năng mới thành công');
      }
      await laydanhsachkinang();
      resetForm();
      setShowForm(false);
    } catch (error) {
      console.error('Lỗi khi thêm/cập nhật kỹ năng:', error);
      const errorMessage = error instanceof Error ? error.message : 'Có lỗi xảy ra';
      showNotification('error', errorMessage);
    }
  };

  // Sửa kỹ năng
  const handleEditSkill = (skill: ky_nang) => {
    setEditingSkill(skill.id);
    setNewSkill(skill);
    setShowForm(true);
  };

  // Xóa kỹ năng
  const handleDeleteSkill = async (id: number) => {
    if (window.confirm('Bạn có chắc muốn xóa kỹ năng này?')) {
      try {
        const skillServer = new SkillServer();
        await skillServer.deleteSkill(id);
        await laydanhsachkinang();
        showNotification('success', 'Xóa kỹ năng thành công');
        if (editingSkill === id) {
          resetForm();
          setShowForm(false);
        }
      } catch (error) {
        console.error('Lỗi khi xóa kỹ năng:', error);
        const errorMessage = error instanceof Error ? error.message : 'Có lỗi xảy ra';
        showNotification('error', errorMessage);
      }
    }
  };

  // Reset form
  const resetForm = () => {
    setNewSkill({
      id: 0,
      ten_kn: '',
      muc_do: 0,
      id_dm: 0,
    });
    setEditingSkill(null);
  };

  // Hủy form
  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  // Mở form thêm mới
  const handleAddSkill = () => {
    resetForm();
    setShowForm(true);
  };

  // Phân trang
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = skills.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(skills.length / itemsPerPage);

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <>
      {/* Thông báo */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}
      <div className="admin-section" id="skills-section">
        {!showForm && (
          <button className="btn" id="add-skill" onClick={handleAddSkill}>
            Thêm Kỹ Năng
          </button>
        )}

        {showForm && (
          <div className="admin-form active">
            <h3>{editingSkill ? 'Sửa Kỹ Năng' : 'Thêm Kỹ Năng Mới'}</h3>
            <form onSubmit={handleSubmit}>
              <div className='row'>
                <div className="form-group">
                  <label>Tên Kỹ Năng</label>
                  <input
                    type="text"
                    className="form-control"
                    name="ten_kn"
                    title='tên kỹ năng'
                    value={newSkill.ten_kn}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Mức Độ</label>
                  <input
                    title='mức độ'
                    type="number"
                    className="form-control"
                    name="muc_do"
                    value={newSkill.muc_do}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Phân Loại</label>
                  <select
                    title='phân loại'
                    className="form-control"
                    value={newSkill.id_dm || ""}
                    name="id_dm"
                    onChange={handleInputChange}
                  >
                    <option value="">Chọn phân loại</option>
                    {categories.map(category => (
                      <option key={category.id_dm} value={category.id_dm}>
                        {category.ten_dm_kn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className='btn-group'>
                <button className="btn-primary" type='submit'>
                  {editingSkill ? 'Cập Nhật' : 'Thêm Mới'}
                </button>
                <button className="btn-secondary" type='button' onClick={handleCancel}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        )}

        {!showForm && (
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Kỹ Năng</th>
                  <th>Phân Loại</th>
                  <th>Mức Độ</th>
                  <th>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((skill, index) => (
                    <tr key={skill.id}>
                      <td>{indexOfFirstItem + index + 1}</td>
                      <td>{skill.ten_kn}</td>
                      <td>{getCategoryName(skill.id_dm)}</td>
                      <td>{skill.muc_do}</td>
                      <td>
                        <button className="action-btn edit-btn" onClick={() => handleEditSkill(skill)}>Sửa</button>
                        <button className="action-btn delete-btn" onClick={() => handleDeleteSkill(skill.id)}>Xóa</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5}>Không có kỹ năng nào</td>
                  </tr>
                )}
              </tbody>
            </table>
            {/* Phân trang */}
            {totalPages > 1 && (
              <div className="pagination-container">
                <button
                  className="pagination-btn"
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                >
                  ◀ Trước
                </button>

                <span className="pagination-info" onClick={() => goToPage(currentPage)}>
                  Trang {currentPage} / {totalPages}
                </span>

                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="pagination-btn"
                >
                  Sau ▶
                </button>
              </div>
            )}

            {/* Hiển thị tổng số bản ghi */}
            <div className="total-records">
              Tổng số: {skills.length} kỹ năng
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminSkill;