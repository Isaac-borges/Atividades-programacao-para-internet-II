# Painel de Medicação

Atividade de laboratório — 90 minutos, em dupla, com apoio de IA em **modo chat apenas**.

## Antes de começar

```bash
node -v          # precisa ser 22 ou maior
npm install
npm run db:reset # cria database/prontuario.db com 3 prescrições fictícias
npm run dev      # sobe em http://localhost:3000
```

Abra <http://localhost:3000>. Você deve ver o formulário e a lista com as três prescrições fictícias após executar o reset do banco.

Teste também <http://localhost:3000/api/health> — deve responder `{"status":"ok"}`.

## Estrutura atual

- `database/schema.sql`, `database/seed.sql`, `src/database.ts` — banco SQLite e conexão.
- `src/server.ts` — configuração do servidor e registro dos middlewares e rotas.
- `src/routes/`, `src/controllers/`, `src/services/` — API de prescrições em camadas.
- `src/errors/`, `src/middlewares/`, `src/validation/` — tratamento de erros e validação.
- `public/` — interface reativa.

## Endpoints

| Método | Caminho | Sucesso |
|---|---|---|
| GET | /api/health | 200 |
| GET | /api/medications | 200 |
| POST | /api/medications | 201 |
| GET | /api/medications/:id | 200 |
| DELETE | /api/medications/:id | 204 |

## Regra de escopo

O projeto utiliza `express`, `better-sqlite3`, `tsx`, `typescript`, `zod` para validação e Bootstrap por CDN.

## IA nesta atividade

**Chat apenas** (ChatGPT, Gemini, Claude). Nada de modo agente, Copilot autônomo, Cursor Agent ou "vibe coding". Você lê, digita e entende cada linha antes de seguir.

## Bônus — Ordenação

A ordenação é feita diretamente no SQL com `ORDER BY scheduled_at ASC`, para que o banco já devolva os registros na ordem necessária, evitando uma ordenação adicional no JavaScript.

## Arquitetura em Camadas

A API utiliza três camadas: Route, Controller e Service. O Router direciona as requisições aos Controllers, que interpretam os dados HTTP e definem as respostas. Os Services concentram as regras de negócio, as consultas SQL e a conversão dos registros do banco.

As consultas permanecem diretamente nos Services, pois o projeto utiliza uma única tabela SQLite e não apresenta necessidade de uma camada Repository adicional.

## Tratamento de Erros

Os erros da API são representados pela hierarquia HttpError e tratados centralmente pelo middleware errorHandler. As respostas seguem o contrato `error: { message, statusCode, details }`, sem exposição de informações internas do servidor.

## Validação com Zod

A criação de prescrições utiliza o schema createMedicationSchema e o middleware validate. Dados inválidos são rejeitados antes de alcançar o Controller e o Service.

O tipo CreateMedicationInput é inferido diretamente do schema por meio de z.infer, evitando duplicação das definições de entrada.

## Verificação

Execute `npm run check` para verificar a tipagem TypeScript e utilize o arquivo requests.http para testar os endpoints e os cenários de validação.
