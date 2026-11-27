# Truco Championship — Frontend

Frontend React + TypeScript + Vite para o Truco Championship.

## Status da integração

### Integrado à API existente

- `POST /users/register`
- `POST /users/login`
- `GET /users/me`
- `PATCH /users/me`
- `POST /players`
- `GET /players`
- `GET /players/me`
- `PATCH /players/me`
- `GET /players/:id` (cliente preparado)
- `POST /duos`
- `GET /duos`
- `GET /duos/:id` (cliente preparado)
- `PATCH /duos/:id`
- `PUT /duos/:id/members` (cliente preparado)

### Telas de demonstração — aguardam backend

- Torneios, detalhes e prévia do formulário de criação
- Configuração visual de regulamentos
- Painel de auditoria demonstrativo
- Chaveamento
- Mesa digital / Games
- Eventos em tempo real além do `server:ready`
- Painel de auditoria

As telas demonstrativas usam conteúdo estático e mostram avisos. Não simulam gravação no banco nem enviam jogadas.

## Requisitos

- Node.js 20 LTS ou superior recomendado
- Backend Truco Championship rodando em `http://localhost:3333`

## Instalação

1. Extraia esta pasta fora do diretório do backend, por exemplo `C:\otavio\truco-championship-frontend`.
2. Abra o terminal nessa pasta.
3. Instale as dependências:

```bash
npm install
```

4. Crie o `.env` local a partir do exemplo:

PowerShell:

```powershell
Copy-Item .env.example .env
```

5. Confira as variáveis:

```env
VITE_API_URL=http://localhost:3333
VITE_ENABLE_PLANNED_API=false
```

6. Inicie o frontend:

```bash
npm run dev
```

7. Abra `http://localhost:5173`.

## Comandos

```bash
npm run dev        # Desenvolvimento
npm run typecheck  # Verificação TypeScript
npm run build      # Build de produção
npm run preview    # Pré-visualização do build
```

## Integração com backend

O frontend espera o backend com prefixo `/api/v1`. O cliente HTTP acrescenta esse prefixo automaticamente a `VITE_API_URL`.

O backend deve permitir CORS para `http://localhost:5173` (ou para a origem definida no `.env` do backend).

### Token

O token de acesso fica em `sessionStorage` durante a sessão do navegador e é enviado em `Authorization: Bearer <token>`. Isso facilita o desenvolvimento, mas `sessionStorage` não protege contra XSS. Antes de produção, recomenda-se evoluir a autenticação para refresh token em cookie `HttpOnly`, `Secure` e `SameSite`, com proteção CSRF adequada.

### Contratos planejados

Não habilite `VITE_ENABLE_PLANNED_API` até que Tournaments, Brackets e Games tenham endpoints reais e estáveis. As páginas atuais desses módulos são apresentações de interface com exemplos fictícios.

## Estrutura

```text
src/
├── App.tsx
├── main.tsx
├── styles.css
├── components/
├── context/
├── lib/
├── pages/
└── services/
```

## Observações

- O frontend contém clientes de serviço preparados para Tournaments, Brackets e Games, mas as respectivas telas usam dados demonstrativos até os endpoints estarem implementados.
- O frontend não define as regras oficiais de pontuação do truco; o backend deve fornecer snapshot de regras por jogo.
- Cartas privadas devem ser enviadas apenas ao jogador correspondente pelo backend.
- Toda validação de autorização, inscrição, pontuação e resultado deve acontecer no backend.
- Dados de demonstração não representam torneios ou resultados reais.
