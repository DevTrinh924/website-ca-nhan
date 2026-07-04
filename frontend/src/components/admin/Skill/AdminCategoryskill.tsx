


import { useEffect, useState } from 'react';
import CategoryskillServer from '../../../services/CategoryskillServer';
import type { danh_muc_ky_nang } from '../../../types/model';

const AdminCategoryskill = () => {
    const [categorySkills, setCategorySkills] = useState<danh_muc_ky_nang[]>([]);
    const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);
    const [editingCategorySkill, setEditingCategorySkill] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);

    // Phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // Mỗi trang 10 bản ghi

    const [newCategorySkill, setNewCategorySkill] = useState<Omit<danh_muc_ky_nang, 'id_dm'>>({
        ten_dm_kn: '',
    });

    // Hiển thị thông báo
    const showNotification = (type: string, message: string) => {
        setNotification({ type, message });
        setTimeout(() => setNotification(null), 3000);
    };

    // Lấy danh sách kỹ năng
    const laydanhsachcategoryskill = async () => {
        try {
            const categorySkillServer = new CategoryskillServer();
            const data = await categorySkillServer.getAllCategoryskill();
            const sapxepdanhsach = [...data].sort((a, b) => b.id_dm - a.id_dm);
            setCategorySkills(sapxepdanhsach);
        } catch (error) {
            console.error('Lỗi khi lấy danh sách kỹ năng:', error);
        }
    }

    useEffect(() => {
        laydanhsachcategoryskill();
    }, []);


    // Thay đổi giá trị input
    const handleCategorySkillInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setNewCategorySkill(prev => ({ ...prev, [name]: value }));
    };

    // Thêm/sửa kỹ năng
    const handleCategorySkillSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!newCategorySkill.ten_dm_kn.trim()) {
            showNotification('error', 'Vui lòng nhập tên danh mục kỹ năng');
            return;
        }

        try {
            const categorySkillServer = new CategoryskillServer();
            if (editingCategorySkill) {
                // Cập nhật kỹ năng
                await categorySkillServer.updateCategoryskill(editingCategorySkill, {
                    ten_dm_kn: newCategorySkill.ten_dm_kn,
                    id_dm: 0
                });
                showNotification('success', 'Cập nhật danh mục kỹ năng thành công');
            } else {
                // Thêm kỹ năng mới
                await categorySkillServer.addCategoryskill({
                    ten_dm_kn: newCategorySkill.ten_dm_kn,
                    id_dm: 0
                });
                showNotification('success', 'Thêm danh mục kỹ năng thành công');
            }
            await laydanhsachcategoryskill();
            resetForm();
            setShowForm(false);
        } catch (error) {
            console.error('Lỗi khi thêm/cập nhật danh mục kỹ năng:', error);
            const errorMessage = error instanceof Error ? error.message : 'Có lỗi xảy ra';
            showNotification('error', errorMessage);
        }
    };

    // Sửa kỹ năng
    const handleEditCategoryskill = (skill: danh_muc_ky_nang) => {
        setEditingCategorySkill(skill.id_dm);
        setNewCategorySkill({
            ten_dm_kn: skill.ten_dm_kn,
        });
        setShowForm(true);
    };

    // Xóa kỹ năng
    const handleDeleteCategoryskill = async (id_dm: number, ten_dm_kn: string) => {
        if (window.confirm(`Bạn có chắc muốn xóa danh mục "${ten_dm_kn}"?`)) {
            try {
                const categorySkillServer = new CategoryskillServer();
                await categorySkillServer.deleteCategoryskill(id_dm);
                await laydanhsachcategoryskill();
                showNotification('success', 'Xóa danh mục kỹ năng thành công');

                if (editingCategorySkill === id_dm) {
                    resetForm();
                    setShowForm(false);
                }
            } catch (error) {
                console.error('Lỗi khi xóa kỹ năng:', error);
                const errorMessage = error instanceof Error ? error.message : 'Có lỗi xảy ra khi xóa';
                showNotification('error', errorMessage);
            }
        }
    };

    // Reset form
    const resetForm = () => {
        setNewCategorySkill({
            ten_dm_kn: '',
        });
        setEditingCategorySkill(null);
    };

    // Hủy form
    const handleCancelCategoryskill = () => {
        resetForm();
        setShowForm(false);
    };

    // Mở form thêm mới
    const handleAddCategoryskill = () => {
        resetForm();
        setShowForm(true);
    };

    // Phân trang
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = categorySkills.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(categorySkills.length / itemsPerPage);
    // goToPage là 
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
                    <button className="btn" onClick={handleAddCategoryskill}>
                        Thêm Danh Mục Kỹ Năng
                    </button>
                )}

                {showForm && (
                    <div className="admin-form active">
                        <h3>{editingCategorySkill ? '✏️ Sửa Danh Mục Kỹ Năng' : '➕ Thêm Danh Mục Kỹ Năng Mới'}</h3>
                        <form onSubmit={handleCategorySkillSubmit}>
                            <div className='row'>
                                <div className="form-group">
                                    <label>Tên Danh Mục Kỹ Năng <span style={{ color: 'red' }}>*</span></label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="ten_dm_kn"
                                        placeholder="Nhập tên danh mục kỹ năng ..."
                                        value={newCategorySkill.ten_dm_kn}
                                        onChange={handleCategorySkillInputChange}
                                        required
                                        autoFocus
                                    />
                                </div>
                            </div>
                            <div className='btn-group'>
                                <button className="btn-primary" type='submit'>
                                    {editingCategorySkill ? 'Cập Nhật' : 'Thêm Mới'}
                                </button>
                                <button className="btn-secondary" type='button' onClick={handleCancelCategoryskill}>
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
                                    <th style={{ width: '10%' }}>STT</th>
                                    <th style={{ width: '75%' }}>Tên Danh Mục Kỹ Năng</th>
                                    <th style={{ width: '15%' }}>Hành Động</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.length > 0 ? (
                                    currentItems.map((categorySkill, index) => (
                                        <tr key={categorySkill.id_dm}>
                                            <td>{indexOfFirstItem + index + 1}</td>
                                            <td style={{ fontWeight: '500' }}>{categorySkill.ten_dm_kn}</td>
                                            <td>
                                                <button
                                                    className="action-btn edit-btn"
                                                    onClick={() => handleEditCategoryskill(categorySkill)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    Sửa
                                                </button>
                                                <button
                                                    className="action-btn delete-btn"
                                                    onClick={() => handleDeleteCategoryskill(categorySkill.id_dm, categorySkill.ten_dm_kn)}
                                                >
                                                    Xóa
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} style={{ textAlign: 'center', padding: '40px' }}>
                                            📭 Không có danh mục kỹ năng nào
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
                            Tổng số: {categorySkills.length} danh mục kỹ năng
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default AdminCategoryskill;