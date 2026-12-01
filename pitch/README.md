# Pitch audiovisual: Gravity SaaS

Material de produção da atividade **2AV** de **Sistemas Multimídia** (UNAMA, Ciência da Computação), professor Rodrigo Medeiros Costa.

- **Equipe:** [nome 1] e [nome 2]
- **Vídeo:** `video/[nome-do-arquivo].mp4` (3 a 5 minutos, MP4, H.264/AAC, 1920×1080)
- **Demonstração publicada:** https://saa-s-multi-tenant.vercel.app

## Sobre o projeto

Construir um SaaS para várias empresas ao mesmo tempo exige login seguro, convites, permissões, cobrança e isolamento de dados. Isso consome semanas ou meses de uma equipe pequena. O **Gravity SaaS** oferece uma base pronta com:

- isolamento de dados por organização (schema por tenant);
- autenticação em dois fatores (2FA), com códigos de backup;
- gestão de sessões e revogação remota de dispositivos;
- convites de membros e controle de acesso por cargos (Admin/Member);
- notificações em tempo real (Server-Sent Events) e conectores para Slack e Discord;
- limites do plano gratuito com modal de upgrade (paywall) e cobrança integrada (Stripe, em modo de teste);
- testes automatizados de ponta a ponta com Playwright.

**Quem se beneficia:** equipes pequenas, que ganham tempo, e as organizações que usam os sistemas construídos sobre a base, que ganham segurança e controle de acesso.

## Documentos de produção

| Documento | Conteúdo |
|---|---|
| [roteiro-locucao.md](roteiro-locucao.md) | Texto completo da narração, por cena |
| [storyboard.md](storyboard.md) | Duração, imagem e fala de cada plano |
| [ficha-tecnica.md](ficha-tecnica.md) | Contêiner, codecs, resolução e taxa de quadros |
| [declaracao-ia.md](declaracao-ia.md) | Ferramentas de IA usadas, prompts, trechos incorporados e revisão |
| [creditos.md](creditos.md) | Equipe, música, voz e ferramentas |

## Estrutura sugerida da pasta

```
pitch/
├── README.md
├── roteiro-locucao.md
├── storyboard.md
├── ficha-tecnica.md
├── declaracao-ia.md
├── creditos.md
└── video/
    └── [nome-do-arquivo].mp4
```

## Pendências antes da entrega

- [ ] Vídeo final de 3 a 5 minutos, em MP4 (H.264/AAC, 1920×1080)
- [ ] Locução inteligível e sincronizada com a imagem
- [ ] Ao menos uma animação que explica o projeto
- [ ] Legendas revisadas e música abaixo da voz
- [ ] Trechos simulados identificados na tela
- [ ] Roteiro, storyboard, ficha técnica, créditos e declaração de IA completos neste repositório
- [ ] Vídeo e material enviados ao repositório do GitHub
- [ ] Link do repositório enviado no MS Teams até **01/12**
- [ ] Abertura presencial de até 1 minuto ensaiada (equipe, nome do projeto, contexto do vídeo)
- [ ] Todos os integrantes presentes no dia da avaliação
