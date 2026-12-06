-- ============================================================
-- UniFECAF Flix - Script de criacao do banco de dados MySQL
-- Banco: db_unifecaf_flix
-- Tabela: tbl_filme
-- ============================================================

CREATE DATABASE IF NOT EXISTS db_unifecaf_flix
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE db_unifecaf_flix;

DROP TABLE IF EXISTS tbl_filme;

CREATE TABLE tbl_filme (
    id                 INT          NOT NULL AUTO_INCREMENT,
    nome               VARCHAR(150) NOT NULL,
    sinopse            TEXT         NOT NULL,
    duracao            TIME         NOT NULL,
    data_lancamento    DATE         NOT NULL,
    data_relancamento  DATE         NULL,
    foto_capa          VARCHAR(255) NOT NULL,
    valor_unitario     FLOAT        NULL,
    PRIMARY KEY (id)
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

-- ============================================================
-- Carga inicial de dados (8 registros para testes de
-- listagem, busca por ID e filtragem por nome/sinopse)
-- ============================================================

INSERT INTO tbl_filme
    (nome, sinopse, duracao, data_lancamento, data_relancamento, foto_capa, valor_unitario)
VALUES
    ('Interestelar',
     'Uma equipe de exploradores viaja por um buraco de minhoca no espaco em busca de um novo lar para a humanidade, que enfrenta a escassez de recursos na Terra.',
     '02:49:00', '2014-11-06', '2015-03-05', 'interestelar.jpg', 19.90),

    ('Matrix',
     'Um programador descobre que a realidade em que vive e uma simulacao criada por maquinas e passa a liderar a resistencia humana contra o sistema.',
     '02:16:00', '1999-05-21', '2019-05-15', 'matrix.jpg', 14.90),

    ('A Origem',
     'Um ladrao especializado em invadir sonhos recebe a missao de implantar uma ideia na mente de um herdeiro, mergulhando em camadas cada vez mais profundas do subconsciente.',
     '02:28:00', '2010-07-16', NULL, 'a-origem.jpg', 12.90),

    ('O Senhor dos Aneis: A Sociedade do Anel',
     'Um jovem hobbit recebe a missao de destruir um anel capaz de conceder poder absoluto, reunindo uma sociedade de aliados para enfrentar as forcas do mal.',
     '02:58:00', '2001-12-19', '2011-12-14', 'sociedade-do-anel.jpg', 15.50),

    ('Blade Runner 2049',
     'Um novo blade runner descobre um segredo capaz de abalar o que resta da sociedade e parte em busca de um antigo agente desaparecido.',
     '02:44:00', '2017-10-06', NULL, 'blade-runner-2049.jpg', 17.90),

    ('Duna: Parte Dois',
     'Paul Atreides se une aos Fremen para vingar a destruicao de sua familia e impedir um futuro terrivel que apenas ele consegue prever.',
     '02:46:00', '2024-02-29', NULL, 'duna-parte-dois.jpg', 24.90),

    ('Oppenheimer',
     'A historia do cientista J. Robert Oppenheimer e do desenvolvimento da bomba atomica durante a Segunda Guerra Mundial.',
     '03:00:00', '2023-07-20', NULL, 'oppenheimer.jpg', 21.90),

    ('Homem-Aranha: Atraves do Aranhaverso',
     'Miles Morales atravessa o multiverso e reune uma equipe de aranhas para enfrentar uma nova ameaca que coloca em risco todas as realidades.',
     '02:20:00', '2023-06-01', NULL, 'aranhaverso.jpg', 18.90);
