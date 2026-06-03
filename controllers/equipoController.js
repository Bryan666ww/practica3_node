const Equipo = require('../models/Equipo');

// LISTAR -
exports.listar = (req, res) => {
    Equipo.getAll((err, equipos) => {
        if (err) return res.status(500).send('Error al obtener los equipos: ' + err.message);
        res.render('equipos/index', { equipos }); 
    });
};

// NUEVO 
exports.nuevo = (req, res) => {
    res.render('equipos/form', { accion: 'crear', equipo: null }); 
};

// GUARDAR 
exports.guardar = (req, res) => {
    const nuevoEquipo = {
        tipo_equipo: req.body.tipo,
        marca: req.body.marca,
        numero_serie: req.body.numero,  
        estado_operativo: req.body.estado 
    };

    Equipo.create(nuevoEquipo, (err) => {
        if (err) return res.status(500).send('Error al guardar el equipo: ' + err.message);
        res.redirect('/equipos');
    });
}; 

exports.editar = (req, res) => {
    const id = req.params.id;
    Equipo.getById(id, (err, rows) => {
        if (err) return res.status(500).send('Error al buscar el equipo: ' + err.message);
        if (!rows || rows.length === 0) return res.status(404).send('Equipo no encontrado');
        res.render('equipos/form', { accion: 'editar', equipo: rows[0] });
    });
};

exports.actualizar = (req, res) => {
    const id = req.params.id;
    const datosActualizados = [
        req.body.tipo,
        req.body.marca,
        req.body.numero,
        req.body.estado,
        id
    ];

    const sql = 'UPDATE equipos SET tipo_equipo = ?, marca = ?, numero_serie = ?, estado_operativo = ? WHERE id = ?';
    const db = require('../config/database');
    
    db.query(sql, datosActualizados, (err) => {
        if (err) return res.status(500).send('Error al actualizar el equipo: ' + err.message);
        res.redirect('/equipos');
    });
};

// ELIMINAR 
exports.eliminar = (req, res) => {
    const id = req.params.id;
    Equipo.delete(id, (err) => {
        if (err) return res.status(500).send('Error al eliminar el equipo: ' + err.message);
        res.redirect('/equipos');
    });
};