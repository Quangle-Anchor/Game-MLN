const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// In-memory data structures replacing a database
const questions = [
    { id: 1, question: "Khái niệm cốt lõi của Cách mạng Công nghiệp 4.0 là gì?", answer: "Vạn vật kết nối (IoT), Trí tuệ nhân tạo (AI), và Dữ liệu lớn (Big Data)." },
    { id: 2, question: "Quốc gia nào được coi là nơi khởi nguồn của Cách mạng Công nghiệp lần thứ nhất?", answer: "Vương quốc Anh." },
    { id: 3, question: "Động cơ hơi nước do ai hoàn thiện và phổ biến?", answer: "James Watt." },
    { id: 4, question: "Dây chuyền lắp ráp hàng loạt đầu tiên được áp dụng cho sản phẩm nào?", answer: "Ô tô Ford Model T." },
    // Additional questions can be appended here
];

const boardTiles = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    type: 'normal',
    label: `Ô ${i + 1}`
}));

// Define skill tiles to introduce mechanical variability
boardTiles[3].type = 'speed_up';
boardTiles[3].label = 'Tăng tốc (+2 bước)';
boardTiles[7].type = 'lucky';
boardTiles[7].label = 'May mắn (Thêm lượt)';
boardTiles[11].type = 'fall_behind';
boardTiles[11].label = 'Tụt hậu (-1 bước)';

app.get('/api/game-data', (req, res) => {
    res.json({
        questions: questions,
        board: boardTiles
    });
});

app.listen(PORT, () => {
    console.log(`Server is actively listening on port ${PORT}`);
});