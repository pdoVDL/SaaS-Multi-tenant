Roteiro de locução 

Projeto: Gravity SaaS. Público-alvo: startups e equipes pequenas de desenvolvimento.

Este roteiro descreve a locução como ela está no vídeo 1201.mp4 (3 min 05 s), na ordem em que é falada. O texto foi reconstruído a partir das legendas do vídeo e do roteiro original, e os tempos são aproximados (margem de cerca de 2 s). Trechos entre [colchetes] não puderam ser confirmados nas legendas e seguem o roteiro original.

Parte 1 (0:00 a 0:38): a situação que motivou o projeto

Imagine uma equipe pequena com uma boa ideia de produto. Antes de entregar a primeira funcionalidade, ela precisa construir um sistema de login seguro, [convites para novos membros,] controle de permissões e cobrança de assinaturas.

[E precisa ainda garantir que os dados de uma empresa] nunca se misturem com os de outra. Tudo isso toma semanas, às vezes meses, e é trabalho que o cliente final nem enxerga.

Além disso, um erro nessa base pode expor dados e destruir a confiança de quem usa o sistema. Esse é o desafio de quem constrói sistemas para várias empresas ao mesmo tempo, e foi ele que motivou o nosso projeto.

Parte 2 (0:38 a 1:13): nome do projeto e proposta

Este é o Gravity SaaS: uma base pronta para criar aplicações SaaS multi-tenant, ou seja, que atendem várias organizações ao mesmo tempo. Na proposta, cada organização tem os dados isolados em um schema próprio do banco.

A equipe já começa com autenticação em dois fatores, gestão de sessões, convites, controle de acesso por cargos e cobrança integrada.

Quem desenvolve ganha tempo para focar no que o produto tem de único. E as empresas que usam o sistema ganham mais segurança e controle sobre quem acessa as suas informações.

Parte 3 (1:13 a 1:51): demonstração

(1:14) Agora vamos ver o fluxo na prática. Criamos uma conta e entramos. A gestão de sessões fica por conta da biblioteca Better-Auth.

(1:22) Em seguida, [criamos uma organização.] O sistema prepara o espaço de dados exclusivo dela, separado do das demais.

(1:34) Agora convidamos uma pessoa para a equipe. O convite pode ser aceito ou cancelado, e o acesso dela é limitado pelo cargo: administrador ou membro.

(1:42) Quando a organização atinge o limite do plano gratuito, o sistema bloqueia a ação e mostra a opção de upgrade. Neste vídeo, a cobrança está em modo de teste.

Parte 4 (1:51 a 2:21): resultado esperado e o que será medido

(1:54) O resultado que esperamos é reduzir o tempo que uma equipe pequena leva para ter uma base segura, pronta para receber os primeiros clientes.

(2:02) Por exemplo, o projeto conta com testes automatizados de ponta a ponta, feitos com Playwright, e está publicado para quem quiser testar.

(2:10) Ainda não testamos isso com outras equipes, e é exatamente esse o próximo passo. [Queremos] medir o tempo para configurar uma nova organização e o número de etapas manuais necessárias.

Parte 5 (2:21 a 2:36): segurança

(2:22) Para reforçar a segurança, a organização pode exigir autenticação em dois fatores. Há também códigos de backup para recuperação. E é possível ver os dispositivos conectados e encerrar uma sessão remotamente.

Parte 6 (2:36 a 2:47): melhoria priorizada

(2:37) A melhoria que priorizamos é permitir que cada cliente use o próprio domínio. Isso deixa o produto mais profissional para quem o usa, e é um dos itens que mais pesam na confiança de uma empresa que contrata um serviço.

Parte 7 (2:47 a 3:05): encerramento

(2:47 a 3:00: animação final, sem fala)

(3:00) Obrigado.