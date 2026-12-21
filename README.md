# Event Ticketing Distributed

Trabalho prático da unidade curricular de Serviços Distribuídos,
do CTeSP em Tecnologias de Programação e Sistemas de Informação
da ESTG/IPVC — 2026/2027.

## Elementos do grupo

- Arthur Silva — 35227
- Nome do colega — Número de aluno

## Tema

Tema 2 — Eventos e Bilhética.

## Enquadramento

O projeto consiste no desenvolvimento de um sistema distribuído
para a gestão de eventos e bilhética, permitindo gerir eventos,
controlar a lotação, adquirir bilhetes e validar entradas.

A solução será composta por dois serviços independentes que
comunicam através de HTTP, separando a gestão de eventos e
encomendas da validação de bilhetes.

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

O sistema será constituído por dois serviços:

- API: gestão de eventos, tipos de bilhetes, encomendas,
  bilhetes e utilizadores.
- Ticket Validation: validação de bilhetes e registo
  da sua utilização.

Os serviços comunicarão através de HTTP e serão executados
de forma independente através de Docker Compose.

## Regras de negócio

- Não podem ser emitidos bilhetes acima da lotação do evento.
- Cada bilhete deve possuir um identificador de validação único.
- Um bilhete utilizado não pode voltar a ser validado.
- Eventos cancelados não podem aceitar novas encomendas.

## Tecnologias previstas

- JavaScript
- Node.js
- Express
- PostgreSQL
- Knex.js
- Zod
- JWT
- Argon2
- OpenAPI / Swagger
- Docker e Docker Compose
- GitHub Actions

## Estado do projeto

O projeto encontra-se na primeira fase de desenvolvimento,
dedicada ao desenho da arquitetura, modelação dos dados,
documentação inicial e implementação dos health checks.