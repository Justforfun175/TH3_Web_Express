const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public'));

// Dữ liệu mẫu (Mục 2.2)
const games = [
    { id: 1, name: 'Liên Quân Mobile', desc: 'Game MOBA quốc dân tại Việt Nam.', price: 0, hot: true },
    { id: 2, name: 'Black Myth: Wukong', desc: 'Siêu phẩm hành động cốt truyện Tây Du Ký.', price: 1300000, hot: true },
    { id: 3, name: 'Stardew Valley', desc: 'Game nông trại nhẹ nhàng, thư giãn.', price: 165000, hot: false },
    { id: 4, name: 'Cyberpunk 2077', desc: 'Thế giới tương lai rực rỡ và đầy kịch tính.', price: 990000, hot: true },
    { id: 5, name: 'Minecraft', desc: 'Sáng tạo không giới hạn trong thế giới khối vuông.', price: 700000, hot: false }
];

// Route Trang chủ
app.get('/', (req, res) => {
    res.render('index', { title: 'Chào mừng đến với Game Review' });
});

// Route Danh sách (Mục 3.2.2)
app.get('/list', (req, res) => {
    res.render('list', { title: 'Danh sách Game', items: games });
});

// Route Liên hệ (Mục 3.2.3)
app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Thông tin liên hệ' });
});

// Route Chi tiết (Mục 3.2.4)
app.get('/detail/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const game = games.find(g => g.id === id);
    if (!game) return res.send('Không tìm thấy dữ liệu');
    res.render('detail', { title: 'Chi tiết Game', item: game });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));