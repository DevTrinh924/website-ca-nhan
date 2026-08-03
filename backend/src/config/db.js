import pkg from 'pg';
import { config } from 'dotenv'; // cấu hình dotenv
config(); // cấu hình dotenv

const { Pool } = pkg;

// Neon yêu cầu SSL. Dùng 1 biến DATABASE_URL duy nhất (connection string)
// thay vì 5 biến rời như MySQL trước đây.
const db = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false, // cần thiết cho Neon
    },
});

// kiểm tra kết nối database
const testdatabase = async () => {
    try {
        const client = await db.connect();
        console.log('kết nối database thành công');
        client.release(); // giải phóng kết nối
    } catch (error) {
        console.error('kết nối database thất bại', error);
        process.exit(1);
    }
};
testdatabase();

export default db;
