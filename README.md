# WhatsApp CRM

Uma aplicação web completa para CRM de automação de mensagens WhatsApp, similar ao ManyChat.

## Funcionalidades

- Entrada do número do WhatsApp
- Chat com contatos do WhatsApp
- Criação de fluxos de conversa (chatbots)
- Envio de mensagens em massa
- Dashboard com seções para gerenciar contatos, fluxos e campanhas

## Tecnologias

- Frontend: Next.js com TypeScript e Tailwind CSS
- Backend: Node.js com Express
- API WhatsApp: Mock para demonstração

## Instalação e Execução

### Pré-requisitos

- Node.js instalado (versão 18 ou superior)
- npm ou yarn

### Passos

1. Instale o Node.js se não estiver instalado: Baixe de https://nodejs.org/

2. Navegue para a pasta do projeto:
   ```
   cd c:\Users\usuario\Downloads\chatflow-buddy
   ```

3. Instale as dependências do backend:
   ```
   cd backend
   npm install
   ```

4. Instale as dependências do frontend:
   ```
   cd ../frontend
   npm install
   ```

5. Execute o backend:
   ```
   npm start
   ```
   O servidor backend rodará na porta 3001.

6. Em outro terminal, execute o frontend:
   ```
   cd ../frontend
   npm run dev
   ```
   O frontend estará disponível em http://localhost:3000

## Estrutura do Projeto

- `backend/`: Servidor Express com API mock
- `frontend/`: Aplicação Next.js

## Notas

- A integração com a API do WhatsApp Business é simulada. Para produção, integre com a API real.
- O número do WhatsApp pode ser configurado nas configurações (não implementado neste básico).

## Solução Executável

Após seguir os passos acima, a aplicação estará rodando e você poderá navegar pelas seções do dashboard.