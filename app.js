/********************************************************************
 * UniFECAF Flix - API REST (Node.js + Express + Prisma)
 *
 * Arquivo de inicializacao do servidor Express.
 * - Habilita CORS
 * - Habilita parsing de JSON no corpo das requisicoes
 * - Registra as rotas de filmes
 * - Sobe o servidor na porta definida em process.env.PORT (ou 8080)
 *
 * Observacao: as variaveis do arquivo .env (DATABASE_URL e PORT) sao
 * carregadas automaticamente pelo Prisma Client no momento do require,
 * portanto nao ha necessidade da dependencia dotenv.
 ********************************************************************/

const express = require('express');
const cors = require('cors');

const filmeRoutes = require('./src/routes/filmeRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());

// Rota raiz apenas para verificacao de disponibilidade da API
app.get('/', (req, res) => {
    res.status(200).json({
        status_code: 200,
        message: 'API UniFECAF Flix em funcionamento.'
    });
});

// Rotas de filmes
app.use(filmeRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Servidor UniFECAF Flix rodando na porta ${PORT}`);
});

module.exports = app;
