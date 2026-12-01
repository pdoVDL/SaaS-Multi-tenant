# Roteiro de locução

Projeto: Gravity SaaS. Público-alvo: startups e equipes pequenas de desenvolvimento. Os trechos entre **[colchetes]** devem ser confirmados antes da gravação.


## Cena 1 (0:00–0:50): A situação que motivou o projeto

> Imagine uma equipe pequena com uma boa ideia de produto. Antes de entregar a primeira funcionalidade, ela precisa construir um sistema de login seguro, convites para novos membros, controle de permissões e cobrança de assinaturas. E precisa ainda garantir que os dados de uma empresa nunca se misturem com os de outra.
>
> Tudo isso toma semanas, às vezes meses, e é trabalho que o cliente final nem enxerga. Além disso, um erro nessa base pode expor dados e destruir a confiança de quem usa o sistema.
>
> Esse é o desafio de quem constrói sistemas para várias empresas ao mesmo tempo, e foi ele que motivou o nosso projeto.

## Cena 2 (0:50–1:35): Nome do projeto e animação da proposta

> *(pausa)* Este é o **Gravity SaaS**: uma base pronta para criar aplicações SaaS multi-tenant, ou seja, que atendem várias organizações ao mesmo tempo.
>
> Na proposta, cada organização tem os dados isolados em um schema próprio do banco. A equipe já começa com autenticação em dois fatores, gestão de sessões, convites, controle de acesso por cargos e cobrança integrada.
>
> Quem desenvolve ganha tempo para focar no que o produto tem de único. E as empresas que usam o sistema ganham mais segurança e controle sobre quem acessa as suas informações.

## Cena 3 (1:35–3:20): Demonstração

> **(1:35)** Vamos ver o fluxo na prática. Criamos uma conta e entramos. A gestão de sessões fica por conta da biblioteca Better-Auth.
>
> **(1:55)** Em seguida, criamos uma organização. Nesse momento, o sistema prepara o espaço de dados exclusivo dela, separado do das demais.
>
> **(2:15)** Agora convidamos uma pessoa para a equipe. O convite pode ser aceito ou cancelado, e o acesso dela é limitado pelo cargo: administrador ou membro.
>
> **(2:35)** Para reforçar a segurança, a organização pode exigir autenticação em dois fatores. Há também códigos de backup para recuperação. E é possível ver os dispositivos conectados e encerrar uma sessão remotamente.
>
> **(2:55)** As ações importantes do sistema geram notificações em tempo real, entregues por Server-Sent Events. Elas também podem ser enviadas para canais do Slack ou Discord da organização.
>
> **(3:10)** E quando a organização atinge o limite do plano gratuito, o sistema bloqueia a ação e mostra a opção de upgrade. *Neste vídeo, a cobrança está em modo de teste.*

**Conhecimento da disciplina a citar (uma ou duas frases):** as notificações usam transmissão contínua de dados (SSE); a interface usa animações com Framer Motion e GSAP; na produção do vídeo, formato H.264/AAC em 1920×1080, sincronia entre voz e imagem e música abaixo da voz.

## Cena 4 (3:20–4:10): Resultado esperado e próxima melhoria

> O resultado que esperamos é reduzir o tempo que uma equipe pequena leva para ter uma base segura, pronta para receber os primeiros clientes.
>
> **[O que já verificamos: ...]** Por exemplo, o projeto conta com testes automatizados de ponta a ponta, feitos com Playwright, e está publicado para quem quiser testar.
>
> **[O que queremos medir: o tempo para configurar uma nova organização e o número de etapas manuais necessárias.]** Ainda não testamos isso com outras equipes, e é exatamente esse o próximo passo.
>
> A melhoria que priorizamos é permitir que cada cliente use o próprio domínio. Isso deixa o produto mais profissional para quem o usa, e é um dos itens que mais pesam na confiança de uma empresa que contrata um serviço.

**Atenção:** só afirmem que os testes passam se isso for verificado antes da gravação. Caso contrário, troquem por "pretendemos validar com testes automatizados". Não citem números nem feedback de usuários se não existirem.

## Cena 5 (4:10–4:30): Convite e créditos

> O **Gravity SaaS** quer tornar o começo de qualquer produto SaaS mais rápido e mais seguro. Conheça o projeto no repositório da nossa equipe e teste a demonstração publicada. Obrigado.
