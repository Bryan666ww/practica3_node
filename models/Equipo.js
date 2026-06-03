const db = require('../config/database');

class Equipo {
    static getAll(callback) {
        db.query('SELECT * FROM equipos', callback);
    }

    static getById(id, callback) {
        db.query('SELECT * FROM equipos WHERE id = ?', [id], callback);
    }

    static create(equipo, callback) {
        const sql = 'INSERT INTO equipos (tipo_equipo, marca, numero_serie, estado_operativo) VALUES (?, ?, ?, ?)';
        db.query(sql, [equipo.tipo_equipo, equipo.marca, equipo.numero_serie, equipo.estado_operativo], callback);
    }

    static delete(id, callback) {
        db.query('DELETE FROM equipos WHERE id = ?', [id], callback);
    }
}

module.exports = Equipo;