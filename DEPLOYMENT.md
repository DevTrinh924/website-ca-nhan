# Deploy Website cá nhân: Vercel + Render + Neon

## Kiến trúc

- Frontend: React + Vite -> Vercel
- Backend: Node.js + Express + PostgreSQL driver -> Render
- Database: PostgreSQL -> Neon
- Frontend gọi backend bằng `VITE_API_URL`.
- Backend kiểm soát CORS bằng `FRONTEND_URLS`.

## 0. Bắt buộc trước khi push

File dự án cũ đã từng chứa `DATABASE_URL` và `JWT_SECRET`. Hãy coi các giá trị đó là đã lộ.

1. Đổi/reset password của database Neon.
2. Tạo JWT secret mới, dài và ngẫu nhiên.
3. Không commit `.env`.
4. Chỉ commit `.env.example`.

## 1. GitHub

Repository nên có:

```text
website-ca-nhan/
├── frontend/
└── backend/
```

Không commit:

```text
frontend/.env
backend/.env
**/node_modules
frontend/dist
```

Nếu `.env` đã từng được commit, thêm `.gitignore` KHÔNG xóa secret khỏi Git history. Hãy rotate secret trước; sau đó có thể làm sạch history nếu repository đã public.

## 2. Neon

Lấy connection string PostgreSQL từ Neon, dạng:

```text
postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
```

Backend dùng:

```text
DATABASE_URL
```

Các bảng mà code hiện tại sử dụng:

- `quan_tri_vien`
- `du_an`
- `ky_nang`
- `danh_muc_ky_nang`
- `tin_nhan`

Nếu database Neon hiện tại đã có dữ liệu thì giữ nguyên. Nếu tạo database mới, phải tạo/import schema và dữ liệu trước khi test API.

## 3. Deploy Backend trên Render

Nếu dùng Dashboard:

- New -> Web Service
- Repository: GitHub repository của project
- Root Directory: `backend`
- Runtime: Node
- Build Command: `npm ci`
- Start Command: `npm start`
- Health Check Path: `/api/health`

Environment Variables:

```text
DATABASE_URL=<connection string Neon mới>
JWT_SECRET=<secret mới>
NODE_ENV=production
FRONTEND_URLS=http://localhost:5173,https://tmkdev.vercel.app
DB_POOL_MAX=5
```

Sau deploy, mở:

```text
https://<ten-service>.onrender.com/
https://<ten-service>.onrender.com/api/health
https://<ten-service>.onrender.com/api/projects
https://<ten-service>.onrender.com/api/skills
https://<ten-service>.onrender.com/api/categoryskills
```

Kết quả health phải có:

```json
{
  "success": true,
  "message": "API healthy"
}
```

## 4. Deploy Frontend trên Vercel

Vì project là monorepo, chọn:

- Root Directory: `frontend`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

Environment Variable:

```text
VITE_API_URL=https://<ten-service>.onrender.com
```

Không thêm `/api` ở cuối vì code frontend tự thêm `/api`.

Sau khi thêm/chỉnh Environment Variable, redeploy frontend.

`frontend/vercel.json` đã có SPA rewrite để `/login` và `/admin` không bị 404 khi refresh.

## 5. CORS

Backend đọc:

```text
FRONTEND_URLS=https://tmkdev.vercel.app
```

Nếu có custom domain thì thêm:

```text
FRONTEND_URLS=https://tmkdev.vercel.app,https://your-domain.com
```

Không dùng:

```text
FRONTEND_URLS=*
```

khi API đang dùng credentials.

## 6. Hình ảnh upload

Code hiện tại lưu ảnh vào:

```text
backend/src/uploads
```

Điều này có thể chạy, nhưng filesystem của service cloud không nên được xem là nơi lưu trữ ảnh lâu dài. Với production, nên chuyển ảnh upload sang object storage/CDN (ví dụ Cloudinary hoặc S3-compatible storage) và chỉ lưu URL vào PostgreSQL.

Các ảnh đã commit trong `backend/src/uploads` có thể được phục vụ bằng:

```text
https://<backend>.onrender.com/uploads/<filename>
```

## 7. Test cuối

### Backend

```bash
cd backend
npm ci
npm start
```

Local:

```text
http://localhost:3000/api/health
```

### Frontend

```bash
cd frontend
npm ci
npm run build
npm run dev
```

Local frontend:

```text
http://localhost:5173
```

### Production

Kiểm tra theo thứ tự:

1. Vercel mở được `/`.
2. Vercel mở trực tiếp `/login`.
3. Vercel mở trực tiếp `/admin` (sau khi login).
4. DevTools -> Network không còn request `http://localhost:3000`.
5. `/api/health` trả 200.
6. Projects/Skills/Category Skills lấy được từ Neon.
7. Login nhận JWT.
8. CRUD admin gửi `Authorization: Bearer <token>`.
9. Contact gửi được message.
10. Ảnh project hiển thị từ backend.

## Lưu ý Render Free

Free service có thể spin down khi không hoạt động, nên request đầu tiên có thể chậm. Đây là hành vi của hosting, không phải lỗi CORS hay PostgreSQL.
