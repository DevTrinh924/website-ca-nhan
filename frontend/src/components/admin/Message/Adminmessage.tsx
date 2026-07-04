import { useEffect, useState } from 'react';
import ContactServer from '../../../services/ContactServer';
import type { tin_nhan } from '../../../types/model';

const AdminMessage = () => {
  const [messages, setMessages] = useState<tin_nhan[]>([]);
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Mỗi trang 10 bản ghi
  // Hiển thị thông báo
  const showNotification = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };
  const laydanhsachtinnhan = async () => {
    try {
      const contactServer = new ContactServer();
      const data = await contactServer.getAllMessages();
      const sapxepdanhsach = [...data].sort((a, b) => b.id - a.id);
      setMessages(sapxepdanhsach);
    } catch (error) {
      console.error('Lỗi khi lấy danh sách tin nhắn:', error);
    }
  }
  useEffect(() => {
    laydanhsachtinnhan();
  }, []);

  //  chuyển qua Email để phản hồi

  const handleReplyMessage = (id: number) => {
    const message = messages.find(msg => msg.id === id); // Tìm tin nhắn theo ID
    showNotification('success', 'Chuyển qua email thành công');
    if (message) {
      const subject = encodeURIComponent('Phản Hồi'); // là tiêu đề email
      const body = encodeURIComponent(message.Tin_Nhan); // là nội dung email
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${message.Email}&su=${subject}&body=${body}`,
        "_blank"
      );
    }
  }
  //xoá tin nhắn
  const handleDeleteMessage = async (id: number) => {
    showNotification('success', 'Xóa tin nhắn thành công');
    if (window.confirm('Bạn có chắc muốn xóa tin nhắn này?')) {
      try {
        const contactServer = new ContactServer();
        await contactServer.deleteMessage(id);
        await laydanhsachtinnhan();
      } catch (error) {
        console.error('Lỗi khi xóa tin nhắn:', error);
        const errorMessage = error instanceof Error ? error.message : 'Có lỗi xảy ra';
        showNotification('error', errorMessage);
      }
    }
  }

  // Phân trang
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = messages.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(messages.length / itemsPerPage);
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
  useEffect(() => {
    import('../../../assets/js/project.js');
  }, []);


  return (
    <>
      {/* Thông báo */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}
      <div className="admin-section" id="messages-section">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên</th>
              <th>Email</th>
              <th>Tin Nhắn</th>
              <th>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((message, index) => (
                <tr key={message.id}>
                  <td>{index + 1 + indexOfFirstItem}</td>
                  <td>{message.ten}</td>
                  <td>{message.Email}</td>
                  <td>{message.Tin_Nhan}</td>
                  <td>
                    <button className="action-btn edit-btn" onClick={() => handleReplyMessage(message.id)}>Phản Hồi</button>
                    <button className="action-btn delete-btn" onClick={() => handleDeleteMessage(message.id)}>Xóa</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>Không có tin nhắn nào</td>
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
          Tổng số: {messages.length} tin nhắn
        </div>
      </div>
    </>
  );
}


export default AdminMessage;
