const express = require('express');
const router = express.Router();


const ProdutoController = require('../controllers/produtoController');

router.get('/', ProdutoController.listarTodos);


router.get('/categoria/:categoria', ProdutoController.buscarPorCategoria);

router.get('/:id', ProdutoController.buscarPorId);

router.post('/', ProdutoController.criar);

router.put('/:id', ProdutoController.atualizar);

router.delete('/:id', ProdutoController.deletar);

router.get('/nome/:nome', ProdutoController.buscarPorNome);  

module.exports = router;
