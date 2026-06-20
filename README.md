# Tubarão Metais

Site institucional em Next.js para a **Tubarão Metais**, com foco em apresentação da empresa, catálogo de produtos e contato rápido por WhatsApp.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide React

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Build de produção

```bash
npm run build
```

## Estrutura das páginas

- `/` — landing page institucional
- `/politica-de-privacidade` — política de privacidade
- `/lgpd` — informações sobre LGPD

## Deploy na Vercel

1. Envie o projeto para um repositório Git.
2. Importe o repositório na Vercel.
3. A Vercel detectará automaticamente o projeto Next.js.
4. Use os comandos padrão:
   - Install Command: `npm install`
   - Build Command: `npm run build`
5. Publique o projeto.

## Observações

- Todos os botões de produto direcionam para o WhatsApp com mensagem pré-preenchida.
- O botão flutuante de WhatsApp aparece em todas as páginas.
- O projeto é estático e compatível com deploy gratuito na Vercel.
