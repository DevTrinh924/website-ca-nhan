
import app from './src/app.js';
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`máy chủ đang chạy trên cổng ${PORT}`);
});
