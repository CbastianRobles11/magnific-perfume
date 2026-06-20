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
        linkCatalogoHombre: "https://drive.google.com/file/d/13hwfOOYbjR984wnYr6KYV5fpP7tOMMdM/view?usp=sharing",
        
        // Enlace del catálogo de Mujer
        linkCatalogoMujer: "https://drive.google.com/file/d/1JxTHUx_QPgl-Ky5BCLInUihW33HTQvEQ/view?usp=sharing", 
        
        // Enlace al PDF de Métodos de Pago
        linkMetodosPago: "https://drive.google.com/file/d/1o92L6aif6gG5Bs11eUtEMsj3-fr_FrW_/view?usp=sharing"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor de Magnific Perfume corriendo en http://localhost:${PORT}`);
});