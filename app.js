const Express = require('express');
const methodOverride = require('method-override');
const path = require('path');

const app = Express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(Express.urlencoded({ extended: true }));
app.use(Express.json());
app.use(methodOverride('_method'));

app.use('/equipos', require('./routes/equipo'));
app.get('/', (req, res) => res.redirect('/equipos'));

app.listen(3000, () => console.log('Server iniciado en http://localhost:3000'));