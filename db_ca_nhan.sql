-- ============================================================
-- Database: db_ca_nhan
-- Được tạo từ file .frm và .ibd (MySQL InnoDB)
-- Character Set: utf8mb4 | Collation: utf8mb4_general_ci
-- ============================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";
SET NAMES utf8mb4;

-- Tạo và chọn database
CREATE DATABASE IF NOT EXISTS `db_ca_nhan`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_general_ci;

USE `db_ca_nhan`;

-- ============================================================
-- Bảng: danh_muc_ky_nang
-- ============================================================
DROP TABLE IF EXISTS `danh_muc_ky_nang`;
CREATE TABLE `danh_muc_ky_nang` (
  `id_dm` INT NOT NULL AUTO_INCREMENT,
  `ten_dm_kn` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id_dm`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `danh_muc_ky_nang` (`id_dm`, `ten_dm_kn`) VALUES
(1, 'Frontend'),
(2, 'Backend'),
(3, 'Database'),
(4, 'Tools'),
(5, 'Soft Skills'),
(6, 'Framework'),
(7, 'DevOps');

-- ============================================================
-- Bảng: ky_nang
-- ============================================================
DROP TABLE IF EXISTS `ky_nang`;
CREATE TABLE `ky_nang` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `ten_kn` VARCHAR(255) NOT NULL,
  `muc_do` INT DEFAULT NULL COMMENT 'Mức độ thành thạo (0-100)',
  `id_dm` INT DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `id_dm` (`id_dm`),
  CONSTRAINT `fk_ky_nang_dm` FOREIGN KEY (`id_dm`) REFERENCES `danh_muc_ky_nang` (`id_dm`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `ky_nang` (`id`, `ten_kn`, `muc_do`, `id_dm`) VALUES
(1,  'HTML',                NULL, 1),
(2,  'CSS',                 NULL, 1),
(3,  'JAVASCRIPT',          NULL, 1),
(4,  'Angular',             NULL, 6),
(5,  'React',               NULL, 6),
(6,  'Node.js',             NULL, 2),
(7,  'RESTful API',         NULL, 2),
(8,  'MySQL',               NULL, 3),
(9,  'MongoDB',             NULL, 3),
(10, 'Git & GitHub',        NULL, 4),
(11, 'Visual Studio Code',  NULL, 4),
(12, 'Postman',             NULL, 4),
(13, 'Figma',               NULL, 4),
(14, 'Canva',               NULL, 4),
(15, 'Teamwork',            NULL, 5),
(16, 'Time Management',     NULL, 5),
(17, 'Problem Solving',     NULL, 5),
(18, 'Self-learning',       NULL, 5);

-- ============================================================
-- Bảng: du_an
-- ============================================================
DROP TABLE IF EXISTS `du_an`;
CREATE TABLE `du_an` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `ten` VARCHAR(255) NOT NULL,
  `hinh` VARCHAR(500) DEFAULT NULL,
  `mo_ta` TEXT DEFAULT NULL,
  `cong_nghe` VARCHAR(500) DEFAULT NULL,
  `link_demo` VARCHAR(500) DEFAULT NULL,
  `link_ma_nguon` VARCHAR(500) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `du_an` (`id`, `ten`, `hinh`, `mo_ta`, `cong_nghe`, `link_demo`, `link_ma_nguon`) VALUES
(1, 'Website Cá Nhân / Portfolio',
   'portfolio.png',
   'Trang web giới thiệu bản thân',
   'HTML, CSS, ReactJS',
   'https://demo-portfolio.com',
   'https://github.com/yourname/portfolio'),

(2, 'Hệ Thống Quản Lý Nhân Viên',
   'employee.png',
   'CRUD nhân viên, phân quyền admin/user',
   'ReactJS, NodeJS, MySQL',
   'https://demo-employee.com',
   'https://github.com/yourname/employee-system'),

(3, 'Website Bán Trang Sức',
   'jewelry.png',
   'Website bán hàng trang sức, thanh toán online',
   'ReactJS, NodeJS, MySQL',
   'https://demo-jewelry.com',
   'https://github.com/yourname/jewelry-shop'),

(4, 'Ứng Dụng Chat Realtime',
   'chat.png',
   'Chat realtime sử dụng socket',
   'NodeJS, Socket.io',
   'https://demo-chat.com',
   'https://github.com/yourname/chat-app'),

(5, 'Tin Tức',
   'news.png',
   'CRUD tin tức, phân loại danh mục',
   'ReactJS, ExpressJS, MySQL',
   'https://demo-news.com',
   'https://github.com/yourname/news-system'),

(6, 'Website Thương Mại Điện Tử',
   '/uploads/product-1774547700206-320688618.png',
   'Website thương mại điện tử trang sức xây dựng nhằm mang lại trải nghiệm mua sắm trực tuyến tiện lợi cho phép người dùng xem danh sách sản phẩm, tìm kiếm, lọc theo danh mục, thêm vào giỏ hàng nhanh chóng',
   'React.tsx, NodeJS, MySQL',
   'https://demo-jewelry.com',
   'https://github.com/DevTrinh924/DATN13052025.git');

-- ============================================================
-- Bảng: quan_tri_vien
-- ============================================================
DROP TABLE IF EXISTS `quan_tri_vien`;
CREATE TABLE `quan_tri_vien` (
  `id_user` INT NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `mat_khau` VARCHAR(255) NOT NULL COMMENT 'Mật khẩu đã được hash (bcrypt)',
  `vai_tro` ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  PRIMARY KEY (`id_user`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;



-- ============================================================
-- Bảng: tin_nhan
-- ============================================================
DROP TABLE IF EXISTS `tin_nhan`;
CREATE TABLE `tin_nhan` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `ten` VARCHAR(255) NOT NULL,
  `Email` VARCHAR(255) NOT NULL,
  `Tin_Nhan` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `tin_nhan` (`id`, `ten`, `Email`, `Tin_Nhan`) VALUES
(1, 'Nguyễn Văn A',   'vana@gmail.com',  'Chào Khánh, mình muốn hợp tác làm project web.'),
(2, 'Đặng Thị B',     'thib@gmail.com',  'Website của bạn rất đẹp, bạn có nhận freelance không?'),
(3, 'Trần Văn C',     'vanc@gmail.com',  'Mình cần ReactJS, bạn giỏi không?'),
(4, 'Lâm Thị D',      'thid@gmail.com',  'Bạn làm được backend NodeJS không?'),
(5, 'Nguyễn Lâm Nhân Viên', 'khanhtvpd10456@gmail.com', 'Làm website bán hàng.');

COMMIT;

-- ============================================================
-- Ghi chú:
-- - Dữ liệu được khôi phục từ file .ibd (InnoDB raw data).
--   Một số ký tự tiếng Việt có thể bị mất do encoding trong .ibd.
-- - Mật khẩu trong bảng quan_tri_vien đã được hash bằng bcrypt.
-- - Kiểm tra lại dữ liệu sau khi import vào MySQL.
-- ============================================================