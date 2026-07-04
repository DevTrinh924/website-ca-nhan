import { useEffect, useState } from 'react';
import ProjectServer from '../../../services/ProjectServer';
import type { du_an } from '../../../types/model';

const AdminProjects = () => {
  const [projectList, setProjectList] = useState<du_an[]>([]);
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [newProject, setNewProject] = useState<Omit<du_an, 'id'> & { id?: number }>({
    ten: '', hinh: '', mo_ta: '', cong_nghe: '', link_demo: '', link_ma_nguon: '',
  });
  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Mỗi trang 10 bản ghi
  const [hinhFile, setHinhFile] = useState<File | null>(null);
  // Hiển thị thông báo
  const showNotification = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };
  // Fetch danh sách dự án
  const fetchProjectList = async () => {
    try {
      const projectServer = new ProjectServer();
      const data = await projectServer.getAll();
      const sapxepdanhsach = [...data].sort((a, b) => b.id - a.id);
      setProjectList(sapxepdanhsach);
    } catch (error) {
      console.error('Lỗi khi lấy dữ liệu dự án:', error);
    }
  };

  useEffect(() => {
    fetchProjectList();
  }, []);

  // Thay đổi giá trị input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewProject(prev => ({ ...prev, [name]: value }));
  };

  // Xử lý ảnh
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setHinhFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProject({ ...newProject, hinh: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // Xóa ảnh
  const removeAvatar = () => {
    setNewProject({ ...newProject, hinh: '' });
    setHinhFile(null);
  };

  // Thêm/Cập nhật dự án
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newProject.ten ||
      !newProject.mo_ta ||
      !newProject.cong_nghe ||
      !newProject.link_demo ||
      !newProject.link_ma_nguon ||
      (!editingId && !hinhFile && !newProject.hinh)
    ) {
      showNotification('error', 'Vui lòng điền đầy đủ thông tin');
      return;
    }
    try {
      const projectServer = new ProjectServer();
      const formData = new FormData();
      formData.append('ten', newProject.ten);
      formData.append('mo_ta', newProject.mo_ta);
      formData.append('cong_nghe', newProject.cong_nghe);
      formData.append('link_demo', newProject.link_demo);
      formData.append('link_ma_nguon', newProject.link_ma_nguon);
      if (hinhFile) {
        formData.append('hinh', hinhFile);
      }

      if (editingId) {
        await projectServer.updateProject(editingId, formData);
        showNotification('success', 'Cập nhật dự án thành công');
      } else {
        await projectServer.createProject(formData);
        showNotification('success', 'Thêm dự án thành công');
      }

      await fetchProjectList();
      resetForm();
      setShowForm(false);
    } catch (error) {
      console.error('Lỗi khi thêm/cập nhật dự án:', error);
      const errorMessage = error instanceof Error ? error.message : 'Có lỗi xảy ra khi lưu dự án';
      showNotification('error', errorMessage);
    }
  };

  // Sửa dự án
  const handleEdit = (project: du_an) => {
    setNewProject(project);
    setEditingId(project.id);
    setShowForm(true);
  };

  // Xóa dự án
  const handleDelete = async (id: number) => {
    if (window.confirm('Bạn có chắc muốn xóa dự án này?')) {
      try {
        const projectServer = new ProjectServer();
        await projectServer.deleteProject(id);
        await fetchProjectList();
        showNotification('success', 'Xóa dự án thành công');
        if (editingId === id) {
          resetForm();
          setShowForm(false);
        }
      } catch (error) {
        console.error('Lỗi khi xóa dự án:', error);
        const errorMessage = error instanceof Error ? error.message : 'Có lỗi xảy ra khi xóa';
        showNotification('error', errorMessage);
      }
    }
  };

  // Reset form
  const resetForm = () => {
    setNewProject({
      ten: '', hinh: '', mo_ta: '', cong_nghe: '', link_demo: '', link_ma_nguon: '',
    });
    setEditingId(null);
    setHinhFile(null);
  };

  // Hủy form
  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  // Mở form thêm mới
  const handleAddProject = () => {
    resetForm();
    setShowForm(true);
  };
  // Phân trang
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = projectList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(projectList.length / itemsPerPage);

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
  }
  return (
    <>
      {/* Thông báo */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}
      <div className="admin-section active" id="projects-section">
        {/* Nút Thêm Dự Án */}
        {!showForm && (
          <button className="btn" onClick={handleAddProject}>
            Thêm Dự Án
          </button>
        )}

        {/* Form Thêm/Sửa Dự Án */}
        {showForm && (
          <div className="admin-form active" id='add-project-form'>
            <h3>{editingId ? 'Sửa Dự Án' : 'Thêm Dự Án Mới'}</h3>
            <form onSubmit={handleSubmit}>
              <div className='row'>
                <div className='col'>
                  <div className="form-group">
                    <label>Tên Dự Án *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="ten"
                      title='tên dự án'
                      value={newProject.ten}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Công Nghệ (cách nhau bằng dấu phẩy) *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="cong_nghe"
                      title='công nghệ'
                      value={newProject.cong_nghe}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Link Demo</label>
                    <input
                      type="url"
                      className="form-control"
                      title='link demo'
                      name="link_demo"
                      value={newProject.link_demo}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Link Source Code</label>
                    <input
                      type="url"
                      className="form-control"
                      name="link_ma_nguon"
                      title='link source code'
                      value={newProject.link_ma_nguon}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Hình Ảnh</label>
                  {newProject.hinh ? (
                    <div className='img-preview'>
                      <img src={newProject.hinh} alt='Preview' className='preview-img' />
                      <button type="button" className="xoahinh" onClick={removeAvatar} title='Xóa ảnh'>
                        <svg xmlns="http://www.w3.org/2000/svg" width={25} height={25} fill="currentColor" viewBox="0 0 16 16">
                          <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <div className='img-upload'>
                      <label htmlFor="file-upload" className='img-uploadlabel'>
                        <svg xmlns="http://www.w3.org/2000/svg" width={75} height={75} fill="currentColor" viewBox="0 0 16 16">
                          <path fillRule="evenodd" d="M8 0a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 4.095 0 5.555 0 7.318 0 9.366 1.708 11 3.781 11H7.5V5.707L5.354 7.854a.5.5 0 1 1-.708-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707V11h4.188C14.502 11 16 9.57 16 7.773c0-1.636-1.242-2.969-2.834-3.194C12.923 1.999 10.69 0 8 0m-.5 14.5V11h1v3.5a.5.5 0 0 1-1 0" />
                        </svg>
                        <p>Nhấn để tải lên hình ảnh</p>
                        <input
                          id="file-upload"
                          type="file"
                          className="form-hinh"
                          name="hinh_anh"
                          title='hình ảnh'
                          onChange={handleAvatarChange}
                          accept="image/*"
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Mô Tả *</label>
                <textarea
                  rows={4}
                  className="form-control"
                  name="mo_ta"
                  value={newProject.mo_ta}
                  role="textbox"
                  title='mô tả'
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className='btn-group'>
                <button type="submit" className="btn-primary">
                  {editingId ? 'Cập Nhật' : 'Thêm Mới'}
                </button>
                <button type="button" className="btn-secondary" onClick={handleCancel}>
                  Hủy
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Bảng hiển thị dự án */}
        {!showForm && (
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Tên Dự Án</th>
                  <th>Hình Ảnh</th>
                  <th>Mô Tả</th>
                  <th>Công Nghệ</th>
                  <th>Link Demo</th>
                  <th>Link Source Code</th>
                  <th>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((project, index) => (
                    <tr key={project.id}>
                      <td>{indexOfFirstItem + index + 1}</td>
                      <td>{project.ten}</td>
                      <td>
                        <img
                          src={`http://localhost:3000${project.hinh}`}
                          alt={project.ten}
                          style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                        />
                      </td>
                      <td className="description-cell">
                        {project.mo_ta.length > 100
                          ? `${project.mo_ta.substring(0, 100)}...`
                          : project.mo_ta}
                      </td>
                      <td>{project.cong_nghe}</td>
                      <td>
                        {project.link_demo ? (
                          <a href={project.link_demo} className='admin-link' target="_blank" rel="noopener noreferrer">
                            Demo
                          </a>
                        ) : (
                          <span className="no-link">Không có</span>
                        )}
                      </td>
                      <td>
                        {project.link_ma_nguon ? (
                          <a href={project.link_ma_nguon} className='admin-link' target="_blank" rel="noopener noreferrer">
                            Source Code
                          </a>
                        ) : (
                          <span className="no-link">Không có</span>
                        )}
                      </td>
                      <td>
                        <button
                          className="action-btn edit-btn"
                          onClick={() => handleEdit(project)}
                        >
                          Sửa
                        </button>
                        <button
                          className="action-btn delete-btn"
                          onClick={() => handleDelete(project.id)}
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '20px' }}>
                      Chưa có dự án nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {/* Phân trang */}
            {totalPages > 1 && (
              <div className="pagination-container">
                <button
                  className="pagination-btn "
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
                  className="pagination-btn "
                >
                  Sau ▶
                </button>
              </div>
            )}

            {/* Hiển thị tổng số bản ghi */}
            <div className="total-records">
              Tổng số: {projectList.length} dự án
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminProjects;