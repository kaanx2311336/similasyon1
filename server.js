const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Statik dosyaları (css, js, vb.) sunmak için
app.use(express.static(path.join(__dirname, '/')));

// Ana sayfaya gidildiğinde similasyon.html'i gönder
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'similasyon.html'));
});

app.listen(port, () => {
    console.log(`Sunucu çalışıyor: http://localhost:${port}`);
});
