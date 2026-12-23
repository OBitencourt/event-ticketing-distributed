# Event Ticketing Distributed

Trabalho prático da unidade curricular de Serviços Distribuídos,
do CTeSP em Tecnologias de Programação e Sistemas de Informação
da ESTG/IPVC — 2026/2027.

## Elementos do grupo

- Arthur Silva — 35227
- Pedro Nunes — 36644

## Tema

Tema 2 — Eventos e Bilhética.

## Enquadramento

O projeto consiste no desenvolvimento de um sistema distribuído
para a gestão de eventos e bilhética, permitindo gerir eventos,
controlar a lotação, adquirir bilhetes e validar entradas.

A solução separa a gestão de eventos e encomendas da validação
de bilhetes, através de dois serviços independentes.

## Objetivos

- Desenvolver uma API REST para a gestão de eventos e bilhetes.
- Implementar um serviço independente de validação de bilhetes.
- Garantir o controlo da lotação dos eventos.
- Impedir a utilização duplicada de bilhetes.
- Implementar autenticação e autorização de utilizadores.
- Garantir a persistência dos dados em PostgreSQL.
- Documentar e testar os serviços desenvolvidos.
- Utilizar Docker para facilitar a execução do sistema.

## Arquitetura

| Componente        | Porta interna | Porta publicada |
| ----------------- | ------------- | --------------- |
| API principal     | 3000          | 8080            |
| Ticket Validation | 3001          | Não publicada   |
| PostgreSQL        | 5432          | 5432            |

- **API principal:** futura gestão de eventos, tipos de bilhetes,
  encomendas, bilhetes e utilizadores.
- **Ticket Validation:** futura validação dos bilhetes e registo da
  sua utilização.
- **PostgreSQL:** persistência relacional prevista, com volume Docker.

A comunicação de negócio entre os serviços será realizada por HTTP
através da rede do Docker Compose. O modelo e a arquitetura
encontram-se definidos no relatório da primeira entrega.

## Regras de negócio

- Não podem ser emitidos bilhetes acima da lotação do evento.
- Cada bilhete deve possuir um identificador de validação único.
- Um bilhete utilizado não pode voltar a ser validado.
- Eventos cancelados não podem aceitar novas encomendas.

## Tecnologias

Utilizadas nesta fase: JavaScript, Node.js, Express, PostgreSQL
(container), Docker, Docker Compose, OpenAPI e Swagger UI.

Previstas para a entrega final: Knex.js, Zod, JWT, Argon2 e
GitHub Actions.

## Execução

### Pré-requisitos

- Git;
- Docker com Docker Compose (por exemplo, Docker Desktop no Windows).

### Configuração

Após clonar o repositório, abrir um terminal na raiz do projeto.
No PowerShell, criar o ficheiro local de configuração:

```powershell
Copy-Item .env.example .env
```

Preencher as variáveis POSTGRES_USER, POSTGRES_PASSWORD e POSTGRES_DB
no ficheiro .env, utilizando uma palavra-passe local própria.
Não enviar o ficheiro .env para o Git.

### Arranque

```powershell
docker compose up --build -d
docker compose ps
```

### Verificação dos serviços

- Health da API principal: http://localhost:8080/health
- Swagger UI: http://localhost:8080/api-docs/

Para verificar o segundo serviço pela rede interna do Docker:

```powershell
docker compose exec api node -e "fetch('http://ticket-validation:3001/health').then(async r => console.log(r.status, await r.json()))"
```

O resultado esperado de cada health check é HTTP 200 e
`{"status":"ok"}`.

Para consultar os logs ou parar os containers:

```powershell
docker compose logs --tail=50 api
docker compose down
```

### Documentação da API

O contrato OpenAPI encontra-se em
`services/api/docs/openapi.yaml`.

As operações identificadas por `x-implemented: false` são
planeadas e não estão disponíveis nesta fase.

## Estado do projeto

A primeira entrega inclui o protótipo dos dois serviços com
endpoints de health, PostgreSQL em Docker, a documentação
OpenAPI inicial e o desenho da solução.

A ligação à base de dados, as migrations e seeds, o CRUD,
a autenticação, as regras de negócio, a integração efetiva
entre serviços, os testes automáticos e a CI serão desenvolvidos
na entrega final.

## Utilização de IAGen

Foi utilizado o ChatGPT como apoio ao planeamento, à explicação
e resolução de erros, à elaboração de exemplos de configuração e
código, à documentação OpenAPI, à modelação e à preparação do relatório.
Os elementos do grupo devem rever e validar as contribuições utilizadas
e anexar a declaração institucional individual aplicável.
