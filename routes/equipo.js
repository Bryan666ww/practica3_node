const express = require('express');
const router = express.Router();
const equipoController = require('../controllers/equipoController');

router.get('/', equipoController.listar);
router.get('/nuevo', equipoController.nuevo);
router.post('/guardar', equipoController.guardar);
router.get('/editar/:id', equipoController.editar); 
router.put('/actualizar/:id', equipoController.actualizar);
router.get('/eliminar/:id', equipoController.eliminar);

module.exports = router;