### Minimal API Using Fastify
Projeto de uma Minimal API desenvolvida utilizando **TypeScript** e o framework **Fastify** com informações de pilotos e times de Formula 1.

## Endpoints

### 1. `GET /teams`
Retorna a lista dos times da F1

---

### 2. `GET /drivers`
Retorna a lista dos pilotos da F1.

### 3. `GET /drivers/:id`
Retorna o piloto referenciado no id.

## Como Utilizar

**Clonar o repositório**

```bash
git clone https://github.com/guiisbarbosa/minimal-api-with-fastify.git
cd minimal-api-with-fastify
```
**Instalar as dependências**

```bash
npm install
```
**Configurar a porta (opcional)**

A porta padrão é 3333.
Para alterar, edite o arquivo .env:

**Iniciar a aplicação em modo de observação**

```bash
npm run start:watch
```
### Acessar os endpoints

Use softwares como Postman ou Insomnia para testar, utilizando as rotas mencionadas anteriormente.