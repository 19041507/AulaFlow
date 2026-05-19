# AulaFlow AI

AulaFlow AI é uma plataforma inteligente para criação, organização e gerenciamento de planos de aula com recomendações pedagógicas geradas automaticamente.

O projeto foi criado para um desafio técnico de estágio e contempla CRUD completo, filtros, busca, paginação, ordenação, API interna, Prisma, PostgreSQL/Neon, Docker, health check, logs e Smart Assist gratuito.

## Tecnologias

- Next.js com App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Neon para produção
- Docker Compose para ambiente local
- Zod para validação
- Motor local de recomendações pedagógicas


## Smart Assist gratuito

O Smart Assist recebe título, disciplina e resumo da aula. O backend usa um motor local de recomendações pedagógicas baseado em regras, pesos por palavra-chave e tópicos específicos, sem depender de OpenAI, Gemini ou qualquer API paga.

Ele retorna JSON com:

- conteúdos complementares
- tópicos relacionados
- 3 tags recomendadas
- recursos de apoio

O motor local identifica áreas como:

- Redes
- Programação
- Banco de Dados
- Matemática
- Engenharia de Software
- Sistemas Operacionais
- Segurança da Informação
- Inteligência Artificial
- Português
- História
- Geografia
- Biologia
- Química
- Física

Além das áreas, o motor reconhece tópicos específicos como OSPF, subnetting, SQL, Prisma, Next.js, UML e Scrum. Se nenhuma área for identificada, o sistema retorna sugestões pedagógicas genéricas.


## Checklist do desafio

| Requisito | Status |
| --- | --- |
| CRUD de planos de aula | Implementado |
| Campos obrigatórios do plano | Implementado |
| Listagem com paginação | Implementado |
| Filtro por disciplina, tag e data | Implementado |
| Busca por título | Implementado |
| Ordenação por título/data | Implementado |
| Smart Assist no formulário | Implementado |
| Loading e tratamento de erro da IA | Implementado |
| Validação de formulário/API | Implementado com Zod |
| Banco de dados | PostgreSQL com Prisma |
| Chaves fora do código | Variáveis de ambiente |
| Health check | `/api/health` |
| Logs estruturados | Implementado |
| Docker | Dockerfile e docker-compose.yml |
| CI | GitHub Actions |
| README detalhado | Implementado |
