
import mysql from 'mysql2/promise';
import { config } from 'dotenv';//cấu hình dotenv
config();//cấu hình dotenv

const db = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '12345',
    database: process.env.DB_NAME || 'db_ca_nhan',
    port: process.env.DB_PORT || 3307,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});
//kiểm tra kết nối database
const testdatabase = async () => {
    try{
        const connection =await db.getConnection()
        console.log('kết nối database thành công');
        connection.release();//giải phóng kết nối
    }catch(error){
        console.error('kết nối database thất bại',error);
        process.exit(1);
    }
};
testdatabase();
export default db;