const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbequiposjs'
});

db.connect((err) => {
    if (err) {
        console.error('Error de conexión: ' + err.message);
        return;
    }
    console.log('Conexión con mySQL exitosa');
});

module.exports = db;