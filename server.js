const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index', {
        // Enlace del catálogo de Hombre
        linkCatalogoHombre: "https://drive.google.com/file/d/1MBKXvmdV2JlRcBvtLXGFmN26XQq-TCRt/view?usp=sharing",
        
        // Enlace del catálogo de Mujer
        linkCatalogoMujer: "https://drive.google.com/file/d/1h7XvrJj7xtUhVr4D4Sbu3TDTqrf8ifDV/view?usp=sharing", 
        
        // Enlace al PDF de Métodos de Pago
        linkMetodosPago: "https://drive.google.com/file/d/1o92L6aif6gG5Bs11eUtEMsj3-fr_FrW_/view?usp=sharing"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor de Magnific Perfume corriendo en http://localhost:${PORT}`);
});