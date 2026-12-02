# Gravity SaaS: Boilerplate Multi-Tenant

# nomes e matriculas

- aluno: Pedro Vinicius Cardoso Vidal
- matricula: 04164494
- aluno: Ricardo Consort Marques Pereira
- matricula: 04159466

#video
- link:https://drive.google.com/file/d/1LP-8r_QUXGmX5GqNiY0DeQfhsDbRYs6e/view?usp=drive_link

**Gravity SaaS** é uma base *enterprise-ready* para construir aplicações SaaS B2B multi-tenant (várias organizações no mesmo sistema, com os dados de cada uma isolados). O projeto está na versão **v4.0**, focada em segurança avançada e integrações.

- **Demonstração publicada:** https://saa-s-multi-tenant.vercel.app
- **Repositório original:** https://github.com/bnd-sants/SaaS-Multi-tenant
- **Pitch em vídeo e material de produção:** pasta [`pitch/`](pitch/)

> **Sobre este repositório:** este é um fork do projeto original. O projeto foi desenvolvido em dupla, mas todo o código foi versionado na conta GitHub do colega. Detalhes na seção [Autoria e histórico do projeto](#6-autoria-e-histórico-do-projeto).

Este README também serve de apoio ao trabalho de **Sistemas Multimídia** (UNAMA, Ciência da Computação, professor Rodrigo Medeiros Costa): a atividade 2AV, um pitch audiovisual sobre o projeto. As seções 1 a 5 seguem a estrutura que o roteiro da atividade pede para o pitch.

## Sumário

1. [O problema que motivou o projeto](#1-o-problema-que-motivou-o-projeto)
2. [A proposta e quem se beneficia](#2-a-proposta-e-quem-se-beneficia)
3. [Como funciona](#3-como-funciona)
4. [Resultados esperados e próximos passos](#4-resultados-esperados-e-próximos-passos)
5. [Pitch em vídeo e material de produção](#5-pitch-em-vídeo-e-material-de-produção)
6. [Autoria e histórico do projeto](#6-autoria-e-histórico-do-projeto)
7. [Stack tecnológico](#7-stack-tecnológico)
8. [Como rodar localmente](#8-como-rodar-localmente)
9. [Faturamento (Stripe)](#9-faturamento-stripe)
10. [Roadmap](#10-roadmap)

---

## 1. O problema que motivou o projeto

Quem constrói um sistema para várias empresas ao mesmo tempo precisa, antes da primeira funcionalidade do produto, montar uma base inteira: login seguro, convites de membros, controle de permissões, cobrança de assinaturas e, principalmente, garantir que os dados de uma empresa nunca se misturem com os de outra.

Esse trabalho toma semanas ou meses, o cliente final nem o enxerga, e um erro nessa base pode expor dados e destruir a confiança de quem usa o sistema. Quem enfrenta isso são **startups e equipes pequenas de desenvolvimento**.

## 2. A proposta e quem se beneficia

O Gravity SaaS entrega essa base pronta: uma aplicação multi-tenant com autenticação, organizações, convites, permissões, cobrança e notificações já funcionando.

| Quem | Como se beneficia |
|---|---|
| Startups e equipes pequenas de desenvolvimento | Economizam o tempo de construir a infraestrutura comum e focam no que o produto tem de único |
| Organizações que usam sistemas feitos sobre a base | Ganham isolamento dos dados, autenticação em dois fatores, controle de quem acessa e visibilidade dos dispositivos conectados |

### Funcionalidades principais (v4.0)

- **Segurança (2FA):** autenticação de dois fatores (TOTP), com obrigatoriedade configurável por organização e códigos de backup para recuperação.
- **Gerenciamento de sessões:** lista de dispositivos conectados, com revogação remota de sessões ativas.
- **Multi-tenant 1:1:** isolamento estrutural de dados com *schema-per-tenant* via Drizzle ORM.
- **RBAC:** controle de acesso por cargos e permissões (Admin e Member).
- **Gestão de convites:** envio, aceitação e cancelamento de convites para organizações.
- **Notificações em tempo real:** Server-Sent Events (SSE) com Upstash Redis como *message broker*.
- **Conectores externos:** notificações de eventos do sistema (criação de projetos, novos membros) enviadas para canais do Slack ou Discord via webhooks.
- **Motor de workflows:** processamento assíncrono em segundo plano com Upstash QStash, com retentativas automáticas e logs de entrega.
- **Paywalls contextuais (freemium):** limites do plano gratuito aplicados nas Server Actions, com modal de upgrade quando a organização atinge o limite.
- **Autenticação com Better-Auth:** e-mail e senha, com gestão de sessão e de organizações.
- **E-mails com Resend:** disparo preparado para o Resend, com fallback para o console em desenvolvimento.
- **Testes end-to-end:** ambiente Playwright pré-configurado.

## 3. Como funciona

### Fluxo de uso (a tarefa demonstrada no pitch)

1. **Cadastro e login:** a pessoa cria uma conta e entra. A sessão é gerenciada pelo Better-Auth.
2. **Criar uma organização:** ao criar a organização, o sistema prepara um espaço de dados exclusivo para ela, separado das demais (um schema próprio no PostgreSQL).
3. **Convidar um membro:** o administrador convida uma pessoa e define o cargo (Admin ou Member). O convite pode ser aceito ou cancelado, e o acesso é limitado pelo cargo.
4. **Segurança:** a organização pode exigir 2FA. Os usuários veem os dispositivos conectados e podem encerrar sessões remotamente.
5. **Notificações:** ações importantes geram notificações em tempo real (SSE) e podem ser enviadas ao Slack ou ao Discord da organização.
6. **Limites do plano:** na organização em plano gratuito, os limites de uso aparecem no painel (Plan Usage) e há opção de upgrade, com cobrança pelo Stripe.

### Visão técnica resumida

- **Isolamento de dados:** cada organização tem seu próprio schema no PostgreSQL, gerenciado pelo Drizzle ORM. As tabelas de autenticação ficam no schema principal.
- **Autorização:** o RBAC é verificado nas Server Actions do Next.js, junto com os limites do plano.
- **Tempo real:** um endpoint SSE entrega notificações persistentes, usando o Upstash Redis como intermediário.
- **Tarefas em segundo plano:** o QStash dispara os workflows de forma assíncrona, com novas tentativas em caso de falha.
- Mais detalhes em [`ARCHITECTURE.md`](ARCHITECTURE.md), [`API_DOCS.md`](API_DOCS.md) e [`DEPLOYMENT.md`](DEPLOYMENT.md).

### Conhecimento da disciplina aplicado (Sistemas Multimídia)

- **Transmissão contínua de dados em tempo real:** as notificações usam Server-Sent Events, em que o servidor envia eventos ao navegador por uma conexão aberta.
- **Animações de interface:** micro-interações com Framer Motion e animações de destaque com GSAP.
- **Produção audiovisual do pitch:** vídeo em MP4 (H.264 e áudio AAC), 1920×1080, 16:9, com narração sincronizada à imagem, legendas revisadas e música abaixo da voz. A ficha técnica está em [`pitch/ficha-tecnica.md`](pitch/ficha-tecnica.md).

### Trechos simulados na demonstração

- A cobrança usa o **Stripe em modo de teste** (nenhum pagamento real).
- Em desenvolvimento, quando não há chave do Resend, os e-mails (por exemplo, o de convite) **não são enviados**: o conteúdo vai para o console.

## 4. Resultados esperados e próximos passos

**O que esperamos:** reduzir o tempo que uma equipe pequena leva para ter uma base segura, pronta para receber os primeiros clientes.

**O que já foi verificado:**

- A aplicação está publicada em https://saa-s-multi-tenant.vercel.app.
- O projeto inclui uma suíte de testes end-to-end com Playwright. **[Confirmar e registrar o resultado da última execução antes de afirmar que os testes passam.]**

**O que pretendemos medir:** o tempo para configurar uma nova organização e o número de etapas manuais necessárias. **[Confirmar que é isso que a equipe vai medir.]** Ainda não foi feito teste com outras equipes.

**Melhoria priorizada:** permitir que cada cliente use um domínio próprio (Enterprise Domains). Isso deixa o produto mais profissional para quem o usa e é um dos itens que mais pesam na confiança de uma empresa que contrata um serviço.

## 5. Pitch em vídeo e material de produção

O pitch (3 a 5 minutos) e o material de produção pedidos na atividade estão na pasta [`pitch/`](pitch/):

| Documento | Conteúdo |
|---|---|
| [`pitch/roteiro-locucao.md`](pitch/roteiro-locucao.md) | Texto completo da narração |
| [`pitch/storyboard.md`](pitch/storyboard.md) | Duração, imagem e fala de cada plano |
| [`pitch/ficha-tecnica.md`](pitch/ficha-tecnica.md) | Contêiner, codecs, resolução e taxa de quadros |
| [`pitch/declaracao-ia.md`](pitch/declaracao-ia.md) | Ferramentas de IA usadas, prompts, trechos incorporados e revisão |
| [`pitch/creditos.md`](pitch/creditos.md) | Equipe, música, voz e ferramentas |
| `pitch/video/` | Vídeo final |

## 6. Autoria e histórico do projeto

O Gravity SaaS foi desenvolvido anteriormente em dupla por **[nome completo de Pedro]** e **[nome completo do colega]**.

Na época do desenvolvimento, [Pedro] estava sem computador. Por isso, todo o código foi versionado apenas na conta GitHub do colega, **@bnd-sants** **[confirmar que esta é a conta do colega]**, e os commits do repositório original aparecem em nome dele.

Para ter o projeto na própria conta e poder entregar a atividade de Sistemas Multimídia, foi feito um **fork** do repositório original: https://github.com/bnd-sants/SaaS-Multi-tenant. O histórico de commits do original foi preservado no fork.

**Divisão do trabalho no desenvolvimento original:** **[descrever o que cada um fez no projeto]**.

**Contribuições nesta etapa (atividade de Sistemas Multimídia):**

- Produção do pitch audiovisual e do material de produção na pasta `pitch/`.
- **[Listar aqui qualquer correção ou ajuste feito neste fork, caso exista.]**

> Nota do README original: "Criado em parceria com a Infra de Multi-Tenant Assistants. Equipe de Produto."

## 7. Stack tecnológico

| Camada | Tecnologia | Propósito |
|---|---|---|
| Framework | [Next.js 15 (App Router)](https://nextjs.org/) | Core, SSR e Server Actions |
| Linguagem | [TypeScript](https://www.typescriptlang.org/) | Tipagem forte |
| Estilização | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) | Interface minimalista e acessível |
| Animações | [Framer Motion](https://www.framer.com/motion/) + [GSAP](https://gsap.com/) | Micro-interações e animações de destaque |
| Banco de dados | [PostgreSQL](https://www.postgresql.org/) + [Drizzle ORM](https://orm.drizzle.team/) | Persistência e schemas por tenant |
| Autenticação | [Better-Auth](https://better-auth.com/) | Sessões e gestão de organizações |
| Testes (E2E) | [Playwright](https://playwright.dev/) | Testes automatizados de ponta a ponta |

## 8. Como rodar localmente

### Requisitos

- Node.js (v20 ou superior recomendado)
- PostgreSQL rodando localmente

### Configuração (`.env.local`)

Clone o repositório, instale as dependências (`npm install`) e crie o arquivo `.env.local` com as variáveis mínimas:

```dotenv
# URL do app
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Banco de dados (Drizzle e autenticação)
DATABASE_URL="postgresql://usuario:senha@localhost:5432/gravitysaas"

# E-mail (opcional: sem chave, o fallback imprime no console)
RESEND_API_KEY="re_..."

# Stripe (modo de teste)
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

Para as notificações em tempo real, a limitação de tentativas de login e os workflows, o projeto também usa o Upstash (`UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`; para o QStash, consulte [`DEPLOYMENT.md`](DEPLOYMENT.md)).

> Não coloque senhas nem chaves reais no repositório. Mantenha o `.env.local` fora do Git.

### Banco de dados e servidor

```bash
# Push inicial dos schemas e seed
npm run db:push

# (Manutenção) aplicar ajustes em schemas de tenants antigos,
# caso novas colunas tenham sido adicionadas depois da criação de organizações
npx tsx --env-file=.env.local src/scripts/fix-tenant-schemas.ts

# Servidor de desenvolvimento
npm run dev
```

### Testes end-to-end

```bash
npx playwright test
```

## 9. Faturamento (Stripe)

A integração com o Stripe usa produtos em modo de teste, com o fluxo de Checkout Session e webhooks para sincronizar os planos.

### Testando webhooks localmente

Como os eventos do Stripe acontecem fora do seu computador, redirecione-os para o `localhost` com o [Stripe CLI](https://docs.stripe.com/stripe-cli):

1. Autentique o CLI: `stripe login`
2. Inicie o redirecionamento: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
3. Copie o `whsec_...` exibido no console e coloque no `.env.local`.

### Manutenção de planos

Os planos estão definidos em `src/lib/billing/plans.ts`. Ao adicionar planos no Stripe, atualize os `priceId` correspondentes nesse arquivo.

## 10. Roadmap

- [ ] **Enterprise Domains (Vercel Platforms):** mapeamento de domínios personalizados para os clientes.
- [ ] **Analytics para administradores:** painel para acompanhar a receita (MRR) e o cancelamento de assinaturas (churn).
