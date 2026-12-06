/********************************************************************
 * Camada MODEL / DAO - Acesso a tabela tbl_filme.
 *
 * Todas as consultas sao feitas com o Prisma Client atraves de
 * queries parametrizadas ($queryRaw com tagged template), o que
 * evita concatenacao de strings e ataques de SQL Injection.
 *
 * Em caso de excecao, as funcoes retornam false para que o
 * Controller trate o erro como falha interna (500).
 ********************************************************************/

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Retorna todos os filmes, ordenados do maior id para o menor
const selectAllFilmes = async () => {
    try {
        const sql = `SELECT * FROM tbl_filme ORDER BY id DESC`;
        const result = await prisma.$queryRawUnsafe(sql);
        return result;
    } catch (error) {
        return false;
    }
};

// Retorna um filme pelo seu ID (query parametrizada)
const selectByIdFilme = async (id) => {
    try {
        const result = await prisma.$queryRaw`
            SELECT * FROM tbl_filme WHERE id = ${id}
        `;
        return result;
    } catch (error) {
        return false;
    }
};

// Filtra filmes cujo nome OU sinopse contenham o termo informado
const selectByFilterFilme = async (termo) => {
    try {
        const like = `%${termo}%`;
        const result = await prisma.$queryRaw`
            SELECT * FROM tbl_filme
            WHERE nome LIKE ${like} OR sinopse LIKE ${like}
            ORDER BY id DESC
        `;
        return result;
    } catch (error) {
        return false;
    }
};

module.exports = {
    selectAllFilmes,
    selectByIdFilme,
    selectByFilterFilme
};
