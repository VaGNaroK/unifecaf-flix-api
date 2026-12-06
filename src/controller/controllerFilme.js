/********************************************************************
 * Camada CONTROLLER - Regras de negocio dos endpoints de filmes.
 *
 * Cada funcao valida as entradas antes de acionar a camada DAO e
 * devolve um objeto padronizado com status_code, mensagem e dados.
 * Os codigos HTTP e as mensagens vem do modulo config.js.
 ********************************************************************/

const filmeDAO = require('../model/DAO/filme.js');
const { STATUS_CODE, MENSAGEM_SUCESSO, MENSAGEM_ERRO } = require('../modulo/config.js');

// GET /v1/controle-filmes/filme
const getListarFilmes = async () => {
    try {
        const filmes = await filmeDAO.selectAllFilmes();

        // Falha no banco de dados
        if (filmes === false) {
            return {
                status_code: STATUS_CODE.INTERNAL_SERVER_ERROR,
                message: MENSAGEM_ERRO.ERRO_BANCO_DADOS
            };
        }

        // Nenhum registro encontrado
        if (filmes.length === 0) {
            return {
                status_code: STATUS_CODE.NOT_FOUND,
                message: MENSAGEM_ERRO.LISTA_VAZIA
            };
        }

        return {
            status_code: STATUS_CODE.OK,
            message: MENSAGEM_SUCESSO.LISTAR_FILMES,
            quantidade: filmes.length,
            filmes: filmes
        };
    } catch (error) {
        return {
            status_code: STATUS_CODE.INTERNAL_SERVER_ERROR,
            message: MENSAGEM_ERRO.ERRO_BANCO_DADOS
        };
    }
};

// GET /v1/controle-filmes/filme/:id
const getBuscarFilmeId = async (id) => {
    try {
        // Validacao da entrada: vazio, indefinido ou nao numerico
        if (id === undefined || id === null || id === '' || isNaN(id)) {
            return {
                status_code: STATUS_CODE.BAD_REQUEST,
                message: MENSAGEM_ERRO.ID_INVALIDO
            };
        }

        const filme = await filmeDAO.selectByIdFilme(id);

        if (filme === false) {
            return {
                status_code: STATUS_CODE.INTERNAL_SERVER_ERROR,
                message: MENSAGEM_ERRO.ERRO_BANCO_DADOS
            };
        }

        if (filme.length === 0) {
            return {
                status_code: STATUS_CODE.NOT_FOUND,
                message: MENSAGEM_ERRO.FILME_NAO_ENCONTRADO
            };
        }

        return {
            status_code: STATUS_CODE.OK,
            message: MENSAGEM_SUCESSO.BUSCAR_FILME,
            filme: filme[0]
        };
    } catch (error) {
        return {
            status_code: STATUS_CODE.INTERNAL_SERVER_ERROR,
            message: MENSAGEM_ERRO.ERRO_BANCO_DADOS
        };
    }
};

// GET /v1/controle-filmes/filtro/filme?nome=termo
const getFiltrarFilme = async (termo) => {
    try {
        // Validacao da entrada: termo vazio ou nulo
        if (termo === undefined || termo === null || String(termo).trim() === '') {
            return {
                status_code: STATUS_CODE.BAD_REQUEST,
                message: MENSAGEM_ERRO.TERMO_FILTRO_VAZIO
            };
        }

        const filmes = await filmeDAO.selectByFilterFilme(termo);

        if (filmes === false) {
            return {
                status_code: STATUS_CODE.INTERNAL_SERVER_ERROR,
                message: MENSAGEM_ERRO.ERRO_BANCO_DADOS
            };
        }

        if (filmes.length === 0) {
            return {
                status_code: STATUS_CODE.NOT_FOUND,
                message: MENSAGEM_ERRO.FILTRO_SEM_RESULTADO
            };
        }

        return {
            status_code: STATUS_CODE.OK,
            message: MENSAGEM_SUCESSO.FILTRAR_FILME,
            quantidade: filmes.length,
            filmes: filmes
        };
    } catch (error) {
        return {
            status_code: STATUS_CODE.INTERNAL_SERVER_ERROR,
            message: MENSAGEM_ERRO.ERRO_BANCO_DADOS
        };
    }
};

module.exports = {
    getListarFilmes,
    getBuscarFilmeId,
    getFiltrarFilme
};
