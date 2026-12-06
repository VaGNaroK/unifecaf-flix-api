/********************************************************************
 * Camada ROUTES - Definicao dos endpoints REST de filmes.
 *
 * Cada rota apenas delega a requisicao para a funcao correspondente
 * do Controller e devolve a resposta com o status_code recebido.
 ********************************************************************/

const express = require('express');
const router = express.Router();

const controllerFilme = require('../controller/controllerFilme.js');

// GET /v1/controle-filmes/filme
router.get('/v1/controle-filmes/filme', async (req, res) => {
    const dados = await controllerFilme.getListarFilmes();
    res.status(dados.status_code).json(dados);
});

// GET /v1/controle-filmes/filme/:id
router.get('/v1/controle-filmes/filme/:id', async (req, res) => {
    const dados = await controllerFilme.getBuscarFilmeId(req.params.id);
    res.status(dados.status_code).json(dados);
});

// GET /v1/controle-filmes/filtro/filme?nome=termo
router.get('/v1/controle-filmes/filtro/filme', async (req, res) => {
    const dados = await controllerFilme.getFiltrarFilme(req.query.nome);
    res.status(dados.status_code).json(dados);
});

module.exports = router;
