/********************************************************************
 * Modulo de configuracao central da API UniFECAF Flix.
 *
 * Objetivo: padronizar os codigos de status HTTP e as mensagens
 * retornadas pelas camadas da aplicacao (Controller), evitando
 * valores duplicados e "magicos" espalhados pelo codigo.
 ********************************************************************/

// Codigos de status HTTP utilizados pela API
const STATUS_CODE = {
    OK: 200,                    // Requisicao processada com sucesso
    BAD_REQUEST: 400,           // Dados de entrada invalidos
    NOT_FOUND: 404,             // Nenhum registro encontrado
    INTERNAL_SERVER_ERROR: 500  // Falha interna / erro no banco
};

// Cabecalho padrao das respostas JSON
const HEADER = {
    CONTENT_TYPE: 'application/json; charset=utf-8'
};

// Mensagens padronizadas de sucesso
const MENSAGEM_SUCESSO = {
    LISTAR_FILMES: 'Filmes listados com sucesso.',
    BUSCAR_FILME: 'Filme encontrado com sucesso.',
    FILTRAR_FILME: 'Filmes filtrados com sucesso.'
};

// Mensagens padronizadas de erro
const MENSAGEM_ERRO = {
    ID_INVALIDO: 'O ID informado e invalido. Informe um valor numerico valido.',
    TERMO_FILTRO_VAZIO: 'O termo de filtro e obrigatorio e nao pode estar vazio.',
    LISTA_VAZIA: 'Nenhum filme foi encontrado na base de dados.',
    FILME_NAO_ENCONTRADO: 'Nenhum filme foi encontrado para o ID informado.',
    FILTRO_SEM_RESULTADO: 'Nenhum filme corresponde ao termo informado.',
    ERRO_BANCO_DADOS: 'Erro interno ao consultar a base de dados.'
};

module.exports = {
    STATUS_CODE,
    HEADER,
    MENSAGEM_SUCESSO,
    MENSAGEM_ERRO
};
