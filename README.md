# UniFECAF Flix API

API REST para consulta de filmes, utilizando tecnologia Node.js com Express e Prisma ORM
sobre banco de dados MySQL. A aplicacão segue o padrão arquitetural MVC (Model,
View, Controller), separando acesso a dados, regras de negocio e rotas.

## Tecnologias

- Node.js (CommonJS)
- Express
- CORS
- Prisma ORM
- MySQL

## Estrutura de diretorios

```
unifecaf-flix-api/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── controller/
│   │   └── controllerFilme.js
│   ├── model/
│   │   └── DAO/
│   │       └── filme.js
│   ├── modulo/
│   │   └── config.js
│   └── routes/
│       └── filmeRoutes.js
├── app.js
├── script.sql
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

Responsabilidade de cada camada:

- `src/modulo/config.js`: mensagens padronizadas e codigos de status HTTP.
- `src/model/DAO/filme.js`: acesso ao banco via Prisma Client com queries
  parametrizadas (`$queryRaw`).
- `src/controller/controllerFilme.js`: validacão de entradas e regras de negocio.
- `src/routes/filmeRoutes.js`: definicão dos endpoints REST.
- `app.js`: inicializacao do servidor Express.

## Pre-requisitos

- Node.js 20.6 ou superior (para suporte nativo a `--env-file=.env`)
- MySQL 8 em execucao em `localhost:3306`
- Usuario MySQL com permissao no banco `db_unifecaf_flix` e autenticacao por senha

## Instalacão

Instale as dependências do projeto:

```
npm install
```

## Banco de dados

O arquivo `script.sql` cria o banco `db_unifecaf_flix`, a tabela `tbl_filme` e
insere 8 filmes para testes.

Execute o script com o cliente MySQL:

```bash
mysql -u root -p < script.sql
```

> **Linux (Ubuntu/Debian):** caso o usuario `root` do MySQL utilize autenticacao via `auth_socket`, execute com `sudo` e crie um usuario com senha para a API:
>
> ```bash
> sudo mysql < script.sql
> sudo mysql -e "CREATE USER IF NOT EXISTS 'unifecaf'@'localhost' IDENTIFIED BY 'unifecaf123'; GRANT ALL PRIVILEGES ON db_unifecaf_flix.* TO 'unifecaf'@'localhost'; FLUSH PRIVILEGES;"
> ```

Ou, caso o banco já exista e você queira recriá-lo, o proprio script executa
`DROP TABLE IF EXISTS tbl_filme` antes de recriar a estrutura.

## Variaveis de ambiente

Copie o arquivo de exemplo `.env.example` para `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite o `.env` com as credenciais do seu MySQL e a porta do servidor:

```env
DATABASE_URL="mysql://unifecaf:unifecaf123@localhost:3306/db_unifecaf_flix"
PORT=8080
```

> **Nota:** a CLI do Prisma (`npx prisma ...`) carrega o `.env` automaticamente, mas em execucao (`node`) e necessario passar `--env-file=.env` para que o Node.js leia as variaveis de ambiente.

## Comandos do Prisma

Gerar o Prisma Client a partir do schema:

```
npx prisma generate
```

Validar o schema:

```
npx prisma validate
```

Inspecionar o banco pelo Prisma Studio (opcional):

```
npx prisma studio
```

## Execucão

Inicie a API carregando o arquivo `.env`:

```bash
node --env-file=.env app.js
```

*(Caso as variaveis `DATABASE_URL` e `PORT` já estejam exportadas no ambiente, você também pode usar `npm start`.)*

O servidor sobe na porta definida em `PORT` (padrao `8080`). A saida esperada e:

```
Servidor UniFECAF Flix rodando na porta 8080
```

## Endpoints

### 1. Listar todos os filmes

```
GET /v1/controle-filmes/filme
```

Exemplo:

```
curl http://localhost:8080/v1/controle-filmes/filme
```

Resposta de sucesso (200):

```json
{
  "status_code": 200,
  "message": "Filmes listados com sucesso.",
  "quantidade": 8,
  "filmes": [
    {
      "id": 8,
      "nome": "Homem-Aranha: Atraves do Aranhaverso",
      "sinopse": "Miles Morales atravessa o multiverso...",
      "duracao": "1970-01-01T02:20:00.000Z",
      "data_lancamento": "2023-06-01T00:00:00.000Z",
      "data_relancamento": null,
      "foto_capa": "aranhaverso.jpg",
      "valor_unitario": 18.9
    }
  ]
}
```

Retorna 404 quando não ha filmes cadastrados e 500 em falha de banco.

### 2. Buscar filme por ID

```
GET /v1/controle-filmes/filme/:id
```

Exemplo:

```
curl http://localhost:8080/v1/controle-filmes/filme/1
```

Resposta de sucesso (200):

```json
{
  "status_code": 200,
  "message": "Filme encontrado com sucesso.",
  "filme": {
    "id": 1,
    "nome": "Interestelar",
    "sinopse": "Uma equipe de exploradores viaja por um buraco de minhoca...",
    "duracao": "1970-01-01T02:49:00.000Z",
    "data_lancamento": "2014-11-06T00:00:00.000Z",
    "data_relancamento": "2015-03-05T00:00:00.000Z",
    "foto_capa": "interestelar.jpg",
    "valor_unitario": 19.9
  }
}
```

Erros:

- 400 quando o `id` e vazio, indefinido ou não numérico.
- 404 quando o `id` não corresponde a nenhum filme.
- 500 em falha de banco.

### 3. Filtrar filmes por nome ou sinopse

```
GET /v1/controle-filmes/filtro/filme?nome=termo
```

Exemplo:

```
curl "http://localhost:8080/v1/controle-filmes/filtro/filme?nome=duna"
```

Resposta de sucesso (200):

```json
{
  "status_code": 200,
  "message": "Filmes filtrados com sucesso.",
  "quantidade": 1,
  "filmes": [
    {
      "id": 6,
      "nome": "Duna: Parte Dois",
      "sinopse": "Paul Atreides se une aos Fremen...",
      "duracao": "1970-01-01T02:46:00.000Z",
      "data_lancamento": "2024-02-29T00:00:00.000Z",
      "data_relancamento": null,
      "foto_capa": "duna-parte-dois.jpg",
      "valor_unitario": 24.9
    }
  ]
}
```

Erros:

- 400 quando o termo `nome` não e informado ou esta vazio.
- 404 quando nenhum filme corresponde ao termo.
- 500 em falha de banco.

## Codigos de status utilizados

| Codigo | Significado              | Quando ocorre                                   |
|--------|--------------------------|-------------------------------------------------|
| 200    | OK                       | Consulta realizada com sucesso                  |
| 400    | Bad Request              | ID invalido ou termo de filtro vazio            |
| 404    | Not Found                | Nenhum registro encontrado                      |
| 500    | Internal Server Error    | Falha ao consultar o banco de dados             |

## Observacoes tecnicas

- As consultas usam `$queryRaw` com tagged templates, o que parametriza os
  valores e previne SQL Injection.
- As funcoes do DAO retornam `false` em caso de excecao, e o Controller
  converte esse retorno em 500.
- A coluna `duracao` (tipo TIME) e as colunas de data sao serializadas pelo
  Prisma no formato ISO 8601.
