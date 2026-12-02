## Primeiro eu fiz a criação da tabela destinos:
```sql
CREATE TABLE destinos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    pais VARCHAR(100) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    descricao TEXT,
    tipo VARCHAR(100),
    preco_medio NUMERIC(10,2),
    imagem VARCHAR(255)
);
```

## Criando a tabela de oportunidades:
```sql
CREATE TABLE oportunidades(
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descricao TEXT,
    modalidade VARCHAR(100) NOT NULL,
    tipo_bolsa VARCHAR(100) NOT NULL,
    requisitos TEXT,
    prazo_inscricao DATE,
    custo_estimado NUMERIC(10,2),
    link_oficial VARCHAR(100) NOT NULL,
    destino_id INTEGER,

    FOREIGN KEY (destino_id) REFERENCES destinos(id)
);
```
### Criando a table administradores:
```sql
CREATE TABLE administradores (
    id SERIAL PRIMARY KEY,
    usuario VARCHAR(100) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL
);
```

### Teste:
```sql
INSERT INTO destinos (pais, cidade, idioma)
VALUES
('Canadá', 'Toronto', 'Inglês'),
('Irlanda', 'Dublin', 'Inglês'),
('Estados Unidos', 'Los Angeles', 'Inglês');
```

### Conexão das tabelas:
```sql
SELECT
    oportunidades.titulo,
    oportunidades.modalidade,
    destinos.pais
FROM oportunidades
INNER JOIN destinos
ON oportunidades.destino_id = destinos.id;
```