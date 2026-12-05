/* ==========================================================================
   @claude.skill.60 — Configuração Central da Landing Page (FÁCIL DE EDITAR)
   ==========================================================================
   1. Para conectar seu Webhook do n8n, cole a URL em N8N_WEBHOOK_URL abaixo.
   2. Para trocar, editar ou adicionar novos recursos da série, altere o array
      CLAUDE_HUB_RESOURCES logo abaixo — a página atualiza automaticamente!
   ========================================================================== */

window.CLAUDE_LP_CONFIG = {
  brandHandle: '@claude.skill.60',
  instagramUrl: 'https://instagram.com/claude.skill.60',
  // Endpoint 24h no Cloudflare Workers + D1 (banco radar-vip-claude60s)
  n8nWebhookUrl: 'https://claude60s-radar-vip.contatoantunesadv.workers.dev/webhook/claude-radar-vip',
  sourceTag: 'comando-claude-instagram'
};

window.CLAUDE_HUB_RESOURCES = [
  {
    id: 'prompt-01',
    category: 'prompt',
    categoryLabel: 'Prompt',
    episode: 'EP. 01',
    title: 'Prompt Mestre: Clareza Cirúrgica em 60s',
    summary: 'Elimina respostas genéricas fazendo o Claude diagnosticar seu objetivo antes de responder.',
    content: `Antes de responder, faça uma leitura crítica do meu pedido em 3 etapas:
1) Identifique 3 premissas ocultas ou pontos vagos que podem gerar uma resposta mediana.
2) Liste qual informação extra multiplicaria a qualidade da entrega (se faltar algo crítico, pergunte primeiro).
3) Entregue a versão mais enxuta, prática e pronta para uso imediato — sem introdução longa, sem clichês de IA e com próximo passo claro.

Meu pedido: [COLE AQUI O QUE VOCÊ PRECISA]`
  },
  {
    id: 'skill-01',
    category: 'skill',
    categoryLabel: 'Skill',
    episode: 'EP. 02',
    title: 'Skill: Revisor Anti-Texto-de-IA',
    summary: 'Transforma qualquer rascunho robótico em português natural, direto e com ritmo humano.',
    content: `# SKILL: REVISOR NATURAL BR
Objetivo: Reescrever qualquer texto mantendo 100% dos fatos, removendo traços artificiais de IA.

Regras obrigatórias:
- Corte aberturas vazias ("No mundo atual...", "Vale ressaltar...", "Em resumo...").
- Substitua palavras infladas por verbos diretos e frases de tamanho variado.
- Preserve o tom do autor (conversacional, técnico ou executivo).
- Ao final, mostre em 3 bullets curtos o que foi cortado e por quê.

Texto para revisar: [COLE SEU TEXTO AQUI]`
  },
  {
    id: 'guia-01',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EP. 03',
    title: 'Checklist: Claude Projects sem Repetir Contexto',
    summary: 'Os 4 arquivos essenciais para configurar um Projeto no Claude e economizar horas toda semana.',
    content: `CHECKLIST RÁPIDO — CLAUDE PROJECTS (4 ARQUIVOS):
1. [PERFIL.md] Quem você é, seu público, tom de voz e palavras que você NUNCA usa.
2. [REGRAS.md] Formato padrão das entregas (tamanho, estrutura, idioma pt-BR, critérios de qualidade).
3. [EXEMPLOS.md] 2 a 3 exemplos reais do seu melhor trabalho para o Claude espelhar o nível.
4. [OBJETIVO_ATUAL.md] O foco da semana para toda conversa já nascer alinhada.

Dica 60s: Suba esses 4 arquivos no Knowledge do Projeto uma única vez e nunca mais repita briefing.`
  },
  {
    id: 'prompt-02',
    category: 'prompt',
    categoryLabel: 'Prompt',
    episode: 'REEL · ANIMAÇÃO IA',
    title: 'Prompt: Gráficos & Cards Animados da Sua Transcrição',
    summary: 'Transforma a transcrição da sua fala em overlays, números e gráficos animados em código (roda no Claude Grátis via Artifacts).',
    content: `Atue como diretor de motion design minimalista e desenvolvedor front-end.
Vou colar abaixo a transcrição de um vídeo curto (Reels/TikTok) em que eu falo para a câmera.

Crie um único arquivo HTML interativo (pronto para visualizar no Claude Artifacts em proporção vertical 9:16) com gráficos e cards limpos que aparecem sincronizados com cada trecho da fala:

Regras visuais obrigatórias:
1) Deixe a metade central/superior limpa (zona segura para não cobrir meu rosto) ou use fundo escuro sólido (#07090B) fácil de recortar/sobrepor na edição.
2) Identifique os 3 a 4 momentos-chave da transcrição (números, comparações, passos ou valores) e crie cards minimalistas com tipografia em movimento, contadores animados e transições suaves (CSS/SVG puro, sem bibliotecas pesadas).
3) Inclua uma barra de controle simples (Play / Reiniciar / Pular cena) marcando os segundos aproximados de cada fala para eu gravar a tela em alta qualidade.
4) Zero poluição visual: no máximo 1 ideia forte por card, alto contraste e leitura em menos de 2 segundos.

Minha profissão/tema: [EX.: CONSULTOR FINANCEIRO / ARQUITETO / ADVOGADO]
Transcrição com ou sem tempos:
[COLE A TRANSCRIÇÃO DA SUA FALA AQUI]`
  },
  {
    id: 'skill-02',
    category: 'skill',
    categoryLabel: 'Skill',
    episode: 'EP. 05',
    title: 'Skill: Transformar Áudio ou Reunião em Plano de Ação',
    summary: 'Extrai decisões, responsáveis, prazos e pendências de qualquer transcrição bagunçada.',
    content: `# SKILL: ATA EXECUTIVA 60S
Entrada: Transcrição de reunião, áudio do WhatsApp ou anotações soltas.

Saída obrigatória (nessa ordem):
1. DECISÕES FECHADAS (máximo 5 bullets objetivos).
2. AÇÕES & DONOS (Tabela: Tarefa | Responsável | Prazo | Critério de feito).
3. PONTOS EM ABERTO (o que precisa de resposta para não travar).
4. MENSAGEM PRONTA (resumo de 5 linhas pronto para colar no WhatsApp da equipe).

Transcrição: [COLE AQUI]`
  },
  {
    id: 'guia-02',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EP. 06',
    title: 'Mapa Rápido: Quando Usar Haiku, Sonnet ou Opus',
    summary: 'Economize limite de mensagens escolhendo o modelo certo do Claude para cada tarefa.',
    content: `GUIA DE BOLSO — MODELOS DO CLAUDE:
• HAIKU (Velocidade): resumos rápidos, classificação, traduções diretas e tarefas repetitivas.
• SONNET (Dia a dia): escrita, código, análise de documentos, criação de roteiros e automações (melhor equilíbrio).
• OPUS (Raciocínio pesado): arquitetura complexa, revisão estratégica crítica, teses difíceis e problemas com muitas variáveis.

Regra de ouro: comece no Sonnet; escale para o Opus só quando precisar de profundidade máxima.`
  }
  ,
  {
    id: 'skill-auditor-anti-alucinacao',
    category: 'skill',
    episode: 'EXTRA 01',
    title: 'Skill: Auditor Anti-Alucinação',
    summary: 'Verifica afirmações, números e citações de qualquer texto antes de você publicar ou enviar.',
    content: `# SKILL: AUDITOR ANTI-ALUCINAÇÃO
Objetivo: Auditar qualquer texto ou resposta antes do envio final.

Regras obrigatórias:
- Liste toda afirmação factual, número, data, lei ou citação do texto.
- Marque cada item como [VERIFICADO], [SEM FONTE] ou [SUSPEITO].
- Nunca invente fontes para justificar um dado.
- Ao final, entregue a versão corrigida removendo ou sinalizando o que não tem comprovação.

Texto para auditar: [COLE AQUI]`
  },
  {
    id: 'skill-leitor-pdf-longo',
    category: 'skill',
    episode: 'EXTRA 02',
    title: 'Skill: Leitor de PDF Longo (Datas & Riscos)',
    summary: 'Extrai de contratos, editais ou relatórios apenas o que exige ação, prazos e pontos críticos.',
    content: `# SKILL: LEITOR DE PDF LONGO
Objetivo: Ler documentos extensos e devolver somente o que exige decisão.

Estrutura obrigatória:
1. Resumo executivo em 3 linhas.
2. Prazos e datas críticas (em ordem cronológica).
3. Riscos, multas ou cláusulas de atenção.
4. Próximas ações recomendadas (máximo 5 itens).

Documento: [ANEXE O PDF OU COLE O TEXTO]`
  },
  {
    id: 'skill-roteirista-reels-gancho',
    category: 'skill',
    episode: 'EXTRA 03',
    title: 'Skill: Roteirista de Reels/TikTok (Gancho 3s)',
    summary: 'Transforma qualquer assunto técnico em roteiro falado de ~60–75s com gancho forte e CTA.',
    content: `# SKILL: ROTEIRISTA DE REELS & TIKTOK
Objetivo: Criar roteiro falado natural (write for the ear, not the eye).

Regras obrigatórias:
- Gancho nos primeiros 3 segundos sem introdução vazia.
- Frases curtas (10 a 12 palavras), diretas e sem jargão difícil.
- Divisão em: Gancho, Problema, Solução prática e Fechamento com CTA.
- Duração-alvo: 60 a 75 segundos em leitura falada.

Tema do vídeo: [DESCREVA O TEMA AQUI]`
  },
  {
    id: 'skill-proposta-comercial',
    category: 'skill',
    episode: 'EXTRA 04',
    title: 'Skill: Gerador de Proposta Comercial',
    summary: 'Converte anotações soltas de uma reunião em proposta estruturada com escopo, prazo e valor.',
    content: `# SKILL: PROPOSTA COMERCIAL EM 1 CLIQUE
Objetivo: Transformar notas de call em proposta pronta para enviar ao cliente.

Estrutura obrigatória:
1. Diagnóstico rápido da dor do cliente.
2. Escopo exato do que está incluído (e o que NÃO está).
3. Prazo de entrega e marcos.
4. Investimento e condições de pagamento.
5. Próximo passo para aprovação imediata.

Anotações da reunião: [COLE SUAS NOTAS AQUI]`
  },
  {
    id: 'skill-cacador-gargalos-planilha',
    category: 'skill',
    episode: 'EXTRA 05',
    title: 'Skill: Caçador de Gargalos em Planilhas',
    summary: 'Analisa CSV/tabelas de vendas ou custos e aponta os 3 maiores vazamentos ou oportunidades.',
    content: `# SKILL: CAÇADOR DE GARGALOS EM PLANILHAS
Objetivo: Encontrar dinheiro parado ou desperdício em dados tabulares.

Regras obrigatórias:
- Identifique os 3 maiores gargalos ou anomalias numéricas.
- Mostre o impacto estimado de cada um em valor ou percentual.
- Sugira 1 ação prática e imediata por gargalo.

Dados / CSV: [ANEXE A PLANILHA OU COLE OS DADOS]`
  },
  {
    id: 'skill-arquiteto-system-prompt',
    category: 'skill',
    episode: 'EXTRA 06',
    title: 'Skill: Arquiteto de System Prompt',
    summary: 'Transforma um pedido vago em um prompt de sistema profissional com regras, formato e travas.',
    content: `# SKILL: ARQUITETO DE SYSTEM PROMPT
Objetivo: Criar instruções de sistema reutilizáveis para Projetos ou Agentes.

Estrutura obrigatória:
- Papel e objetivo claro do assistente.
- Regras inegociáveis (o que sempre fazer e o que nunca fazer).
- Formato exato da resposta esperada.
- Critério de verificação antes de concluir.

O que o agente precisa fazer: [DESCREVA AQUI]`
  },
  {
    id: 'skill-respondedor-comentarios',
    category: 'skill',
    episode: 'EXTRA 07',
    title: 'Skill: Respondedor de Comentários (Conversão)',
    summary: 'Cria respostas curtas e naturais para transformar perguntas nos comentários em leads.',
    content: `# SKILL: RESPONDEDOR DE COMENTÁRIOS
Objetivo: Responder dúvidas em redes sociais com tom humano e foco em conversão.

Regras obrigatórias:
- Máximo 2 linhas por resposta.
- Tom leve, direto e sem parecer robô de atendimento.
- Quando houver interesse, direcione para a palavra-chave ou link oficial.

Comentário recebido: [COLE O COMENTÁRIO AQUI]`
  },
  {
    id: 'skill-raio-x-concorrentes',
    category: 'skill',
    episode: 'EXTRA 08',
    title: 'Skill: Raio-X de Concorrentes',
    summary: 'Compara a oferta de dois concorrentes e mostra onde você pode se diferenciar rápido.',
    content: `# SKILL: RAIO-X DE CONCORRENTES
Objetivo: Mapear brechas de posicionamento e oferta.

Estrutura obrigatória:
1. Pontos fortes e fracos de cada concorrente.
2. O que ambos estão ignorando (oceano azul).
3. 3 ângulos de diferenciação imediata para sua oferta.

Concorrentes / Links / Textos: [COLE AQUI]`
  },
  {
    id: 'skill-debugger-cirurgico',
    category: 'skill',
    episode: 'EXTRA 09',
    title: 'Skill: Debugger Cirúrgico de Código',
    summary: 'Recebe o erro + trecho e devolve só a causa raiz e a correção mínima sem reescrever tudo.',
    content: `# SKILL: DEBUGGER CIRÚRGICO
Objetivo: Corrigir bugs com alteração mínima e verificável.

Regras obrigatórias:
- Explique a causa raiz em no máximo 2 linhas.
- Mostre apenas o diff/trecho exato que precisa mudar (não reescreva o arquivo inteiro).
- Indique o comando ou teste para validar a correção.

Erro + trecho de código: [COLE AQUI]`
  },
  {
    id: 'skill-grade-semanal-conteudo',
    category: 'skill',
    episode: 'EXTRA 10',
    title: 'Skill: Grade Semanal de Conteúdo (7 Dias)',
    summary: 'Gera 7 ideias prontas (gancho, formato e CTA) a partir de 1 único tema do seu nicho.',
    content: `# SKILL: GRADE SEMANAL DE CONTEÚDO
Objetivo: Transformar 1 tema central em 7 peças de conteúdo distribuídas na semana.

Para cada dia (Segunda a Domingo), entregue:
- Formato (Reel, Carrossel, Post curto ou Story).
- Gancho de abertura (1 frase).
- Ideia central em 2 linhas + CTA.

Tema central da semana: [INFORME O TEMA AQUI]`
  },
  {
    id: 'guia-projeto-com-memoria',
    category: 'guia',
    episode: 'EXTRA 11',
    title: 'Guia: Projeto com Memória',
    summary: 'Configura um Projeto no Claude que já nasce sabendo quem você é, sem repetir contexto toda hora.',
    content: `# GUIA: PROJETO COM MEMÓRIA
Objetivo: Configurar um Projeto no Claude que já nasce sabendo quem você é, o que você faz e como quer que ele responda.

Passos:
1. Em "Instruções Personalizadas" do Projeto, cole: quem você é, seu público e seu tom de voz (máx. 150 palavras).
2. Adicione 1 regra de formatação fixa (ex.: "sempre responda em bullet points" ou "nunca use emoji").
3. Suba até 3 exemplos do seu melhor trabalho no Knowledge do Projeto.

Resultado: toda conversa nova dentro do Projeto já começa alinhada, sem você repetir briefing.`
  },
  {
    id: 'skill-artifact-vira-ferramenta',
    category: 'skill',
    episode: 'EXTRA 12',
    title: 'Skill: Artifact Que Vira Ferramenta',
    summary: 'Transforma qualquer pedido simples em um Artifact interativo (calculadora, formulário, mini-app), não só texto.',
    content: `# SKILL: ARTIFACT QUE VIRA FERRAMENTA
Objetivo: Transformar uma ideia simples em um Artifact funcional, em vez de só uma explicação em texto.

Regras obrigatórias:
- Peça sempre "crie como Artifact interativo", nunca apenas "explique como fazer".
- Funciona bem para: calculadora de preço, gerador de frases, checklist interativo, mini-formulário.
- O Artifact fica salvo e pode ser reaberto e editado depois.
- Para ajustar, peça "deixe mais bonito" ou "adicione X campo" — ele itera em cima do que já existe.

O que você quer transformar em ferramenta: [DESCREVA AQUI]`
  },
  {
    id: 'skill-prompt-anti-alucinacao',
    category: 'skill',
    episode: 'EXTRA 13',
    title: 'Skill: Prompt Que Não Deixa o Claude Inventar',
    summary: 'Obriga o Claude a admitir quando não tem certeza, em vez de responder com confiança e chutar.',
    content: `# SKILL: PROMPT ANTI-CHUTE
Objetivo: Garantir que o Claude assuma incerteza em vez de inventar uma resposta confiante.

Regras obrigatórias:
- Inclua sempre: "se você não tiver certeza ou não souber, diga 'não tenho certeza' em vez de chutar".
- Peça para separar na resposta o que é fato do que é suposição.
- Para dados atuais (preços, notícias, pessoas em cargos), peça explicitamente "use busca na web antes de responder".

Pergunta ou tarefa: [COLE AQUI]`
  },
  {
    id: 'skill-comparador-tabela',
    category: 'skill',
    episode: 'EXTRA 14',
    title: 'Skill: Comparador de Opções em Tabela',
    summary: 'Faz o Claude comparar qualquer decisão (produto, plano, ferramenta) em tabela clara, nunca em texto corrido.',
    content: `# SKILL: COMPARADOR EM TABELA
Objetivo: Comparar 2 ou mais opções sempre em formato de tabela.

Regras obrigatórias:
- Peça: "compare em tabela com colunas: critério | opção A | opção B".
- Limite a no máximo 6 critérios, senão fica ilegível.
- Peça uma linha final de "recomendação" com o porquê em 1 frase.

Opções a comparar: [DESCREVA AQUI]`
  },
  {
    id: 'skill-revisor-antes-depois',
    category: 'skill',
    episode: 'EXTRA 15',
    title: 'Skill: Claude Como Revisor de Antes-e-Depois',
    summary: 'Pede ao Claude pra mostrar a mudança lado a lado, não só entregar o texto final pronto.',
    content: `# SKILL: ANTES-E-DEPOIS
Objetivo: Revisar um texto mostrando exatamente o que mudou, não só devolver a versão final.

Regras obrigatórias:
- Peça: "mostre o texto original e o revisado lado a lado, com o que mudou em negrito".
- Depois peça: "agora explique por que cada mudança melhora o texto".
- Funciona bem para e-mail, legenda, currículo ou qualquer texto curto.

Texto para revisar: [COLE AQUI]`
  },
  {
    id: 'skill-modo-advogado-do-diabo',
    category: 'skill',
    episode: 'EXTRA 16',
    title: 'Skill: Modo Advogado do Diabo',
    summary: 'Usa o Claude pra atacar sua própria ideia antes que outra pessoa ataque numa reunião ou pitch.',
    content: `# SKILL: ADVOGADO DO DIABO
Objetivo: Encontrar os piores furos de uma ideia antes de apresentá-la a alguém.

Regras obrigatórias:
- Peça: "aja como um crítico cético, aponte os 3 maiores riscos ou furos desta ideia".
- Não deixe ele suavizar ou elogiar antes de criticar.
- No final, peça: "agora me ajude a responder cada um desses pontos".

Ideia ou decisão: [DESCREVA AQUI]`
  },
  {
    id: 'skill-leitor-pdf-recorte',
    category: 'skill',
    episode: 'EXTRA 17',
    title: 'Skill: Claude Lendo PDF Longo Direto',
    summary: 'Anexa um PDF grande (contrato, processo, relatório) e pede só o recorte específico que interessa.',
    content: `# SKILL: RECORTE DE PDF LONGO
Objetivo: Pedir um recorte específico de um PDF anexado, em vez de "resuma tudo".

Regras obrigatórias:
- Nunca peça só "resuma" — peça algo específico: "liste todas as datas e valores" ou "ache cláusulas sobre multa".
- Peça pra citar a página ou trecho de onde tirou cada informação.
- Para documentos muito longos, peça primeiro: "me dê o índice do que o documento cobre".

PDF anexado + o que você precisa saber: [DESCREVA AQUI]`
  },
  {
    id: 'skill-segunda-opiniao-preco',
    category: 'skill',
    episode: 'EXTRA 18',
    title: 'Skill: Claude Como Segunda Opinião de Preço',
    summary: 'Ajuda a montar um raciocínio de precificação com critérios, em vez de dar um número do nada.',
    content: `# SKILL: SEGUNDA OPINIÃO DE PREÇO
Objetivo: Construir o raciocínio de um preço, não só receber um número isolado.

Regras obrigatórias:
- Peça pra listar os critérios antes do número: custo, tempo, mercado, valor percebido.
- Nunca aceite um preço sem o raciocínio — peça "mostre a conta, não só o resultado".
- Peça uma faixa (mínimo-máximo), nunca um número fechado isolado.

O que você precisa precificar: [DESCREVA AQUI]`
  },
  {
    id: 'skill-caixa-entrada-mental',
    category: 'skill',
    episode: 'EXTRA 19',
    title: 'Skill: Claude Organizando Sua Caixa de Entrada Mental',
    summary: 'Transforma uma lista de pensamentos soltos (voz ou texto) em tarefas organizadas por prioridade.',
    content: `# SKILL: CAIXA DE ENTRADA MENTAL
Objetivo: Transformar pensamentos despejados sem ordem em tarefas priorizadas.

Regras obrigatórias:
- Formato fixo: tarefa | urgência (hoje/semana/mês) | tempo estimado.
- Separe "tarefa real" de "preocupação que não vira ação".
- No final, peça: "quais 3 dessas eu deveria fazer primeiro e por quê".

Dica 60s: funciona ditando por áudio e colando a transcrição crua.

Pensamentos soltos: [COLE AQUI]`
  },
  {
    id: 'skill-reexplicando-pro-seu-nivel',
    category: 'skill',
    episode: 'EXTRA 20',
    title: 'Skill: Claude Re-explicando Pro Seu Nível',
    summary: 'Pede a mesma explicação em 3 níveis de profundidade, pra entender de verdade em vez de fingir que entendeu.',
    content: `# SKILL: RE-EXPLICAR POR NÍVEL
Objetivo: Garantir entendimento real de um assunto, não só passar os olhos.

Regras obrigatórias:
- Peça: "explique isso 3 vezes: pra uma criança de 10 anos, pra um adulto leigo, e pra um especialista".
- Cada nível deve usar analogias diferentes, não repetir a mesma frase com menos palavras.
- Depois das 3 explicações, peça: "agora me faça uma pergunta pra eu testar se entendi".

Assunto: [DESCREVA AQUI]`
  },
  {
    id: 'guia-memoria-entre-conversas',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 21',
    title: 'Guia: Claude Lembrando de Você Entre Conversas',
    summary: 'Como a memória funciona e o que fazer pra ele lembrar de você sem precisar reexplicar tudo.',
    content: `GUIA DE BOLSO — MEMÓRIA DO CLAUDE:
• O Claude pode guardar fatos sobre você entre conversas (nome, profissão, preferências) se a memória estiver ativada nas configurações.
• Ele só usa o que você mesmo contou — nunca inventa nada sobre você.
• Pra corrigir algo errado, basta dizer "esqueça que eu disse X" ou "atualize: agora é Y".
• Pra apagar tudo, é só desativar a memória nas configurações da conta.`
  },
  {
    id: 'guia-quando-ativar-busca-web',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 22',
    title: 'Guia: Quando Ativar a Busca na Web',
    summary: 'Entenda quando o Claude já sabe a resposta e quando ele precisa pesquisar ao vivo.',
    content: `GUIA DE BOLSO — BUSCA NA WEB:
• Pergunta sobre fato fixo (história, definição, como algo funciona) → não precisa de busca.
• Pergunta sobre "quem é", "quanto custa hoje", "ainda existe", notícia recente → PRECISA de busca.
• Se a busca estiver desligada e a pergunta for atual, ele avisa em vez de chutar uma data velha.
• Dica: peça explicitamente "busque na web antes de responder" se achar que ele vai usar informação desatualizada.`
  },
  {
    id: 'guia-artifact-vs-resposta-normal',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 23',
    title: 'Guia: Artifact vs Resposta Normal',
    summary: 'Como saber se seu pedido merece virar um Artifact (documento/app separado) ou só uma resposta no chat.',
    content: `GUIA DE BOLSO — QUANDO PEDIR UM ARTIFACT:
• Vai usar de novo, editar ou compartilhar depois? → peça Artifact.
• É código, documento longo, planilha ou algo visual (app, calculadora, gráfico)? → peça Artifact.
• É só uma dúvida rápida ou explicação de 2 parágrafos? → deixe no chat mesmo.
• Frase mágica: "crie isso como um documento/app separado" já direciona o Claude certo.`
  },
  {
    id: 'guia-anexando-arquivo-certo',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 24',
    title: 'Guia: Anexando Arquivo Certo',
    summary: 'O que o Claude consegue ler direto e o que precisa de um passo a mais.',
    content: `GUIA DE BOLSO — ANEXOS:
• PDF, Word, Excel, imagem, CSV: pode anexar direto, ele lê sozinho.
• PDF escaneado (foto de documento): funciona, mas pode perder um pouco de precisão em tabelas.
• Vários arquivos de uma vez: ele compara entre eles se você pedir ("compare o arquivo A com o B").
• Dica: sempre diga o que quer extrair ("liste os valores", "ache a cláusula X") em vez de só "analise".`
  },
  {
    id: 'guia-celular-vs-computador',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 25',
    title: 'Guia: Celular vs Computador — O Que Muda',
    summary: 'As diferenças reais de usar o Claude no app do celular e no navegador do computador.',
    content: `GUIA DE BOLSO — CELULAR VS COMPUTADOR:
• Artifacts e documentos longos: mais fáceis de editar no computador.
• Ditar por voz e anexar foto rápida: mais prático no celular.
• Projetos e memória: funcionam igual nos dois, é a mesma conta.
• Trabalho que precisa de várias abas/referências abertas: prefira o computador.`
  },
  {
    id: 'guia-limite-de-mensagens',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 26',
    title: 'Guia: Limite de Mensagens Sem Desperdício',
    summary: 'Como não "gastar" seu limite diário com perguntas que não precisavam dele.',
    content: `GUIA DE BOLSO — ECONOMIZANDO LIMITE:
• Pergunta simples e repetitiva → use o modelo mais rápido/leve, não o mais potente.
• Junte perguntas relacionadas numa mensagem só, em vez de mandar uma por vez.
• Edite a mensagem anterior em vez de mandar "não, quis dizer outra coisa" como mensagem nova.
• Use Projetos pra não repetir contexto — isso economiza mensagens de "briefing".`
  },
  {
    id: 'guia-projeto-vs-conversa-solta',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 27',
    title: 'Guia: Projeto vs Conversa Solta',
    summary: 'Quando vale a pena criar um Projeto e quando é melhor só abrir uma conversa nova.',
    content: `GUIA DE BOLSO — PROJETO VS CONVERSA SOLTA:
• Vai usar o mesmo contexto várias vezes (seu negócio, seu tom, seus clientes) → crie um Projeto.
• É uma pergunta pontual, só dessa vez → conversa solta é suficiente.
• Projeto guarda arquivos de referência fixos (Knowledge); conversa solta não guarda nada depois que fecha.
• Regra prática: se você se pegar colando o mesmo contexto de novo, era hora de virar Projeto.`
  },
  {
    id: 'guia-pedindo-fonte-certa',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 28',
    title: 'Guia: Pedindo Fonte Certa Pro Claude',
    summary: 'Como garantir que uma resposta sobre fatos atuais venha com fonte confiável, não "achismo".',
    content: `GUIA DE BOLSO — PEDINDO FONTE:
• Peça: "cite a fonte de cada informação" — ele linka a página usada na busca.
• Para números (preço, estatística, data), peça "confirme com pelo menos 2 fontes diferentes".
• Se a fonte for antiga, ele avisa — mas você pode forçar: "use só fontes dos últimos 30 dias".
• Nunca aceite número sem fonte em decisão importante — peça pra ele reformular com fonte.`
  },
  {
    id: 'guia-claude-code-quando-vale',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 29',
    title: 'Guia: Claude Code — Quando Vale a Pena',
    summary: 'A diferença entre o Claude normal e o Claude Code, e quando migrar pra ele.',
    content: `GUIA DE BOLSO — CLAUDE CODE:
• Claude normal: ótimo pra escrever um trecho de código ou tirar dúvida pontual.
• Claude Code: feito pra mexer direto num projeto inteiro, rodar comandos e editar vários arquivos de uma vez.
• Se você copia e cola código entre o chat e seu editor toda hora → já é hora do Claude Code.
• Claude Code também roda tarefas longas sozinho enquanto você faz outra coisa.`
  },
  {
    id: 'guia-corrigindo-sem-perder-tempo',
    category: 'guia',
    categoryLabel: 'Guia',
    episode: 'EXTRA 30',
    title: 'Guia: Corrigindo o Claude Sem Perder Tempo',
    summary: 'O jeito mais rápido de corrigir uma resposta errada, sem reescrever o pedido do zero.',
    content: `GUIA DE BOLSO — CORRIGINDO RÁPIDO:
• Resposta quase certa, só um detalhe errado → corrija só esse ponto: "mantenha tudo igual, só troque X por Y".
• Resposta no tom errado → "mesmo conteúdo, mas num tom mais [formal/casual/direto]".
• Resposta grande errada desde a base → melhor editar a mensagem original do que tentar consertar por cima.
• Evite "faz de novo" sozinho — diga o que especificamente estava errado, ou ele repete o mesmo erro.`
  }
  ,
  {
    id: 'post-estudio-animacao-3d-claude',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 01',
    title: 'Post: Claude Vira Estúdio de Animação 3D',
    summary: '3 skills gratuitas (Animate, Blender Skills, Earshot) transformam o Claude Code num estúdio completo de animação.',
    content: 'Três skills gratuitas transformam o seu Claude Code num estúdio completo de animação:\n\n1) Animate — roteiro, storyboard e código em vários estilos (papel recortado, nanquim, pixel art, isométrico)\n2) Blender Skills — 94 skills pro Claude controlar modelagem e cenas em 3D\n3) Earshot — +900 efeitos sonoros sincronizados na linha do tempo\n\nDa ideia ao vídeo pronto sem abrir nenhum editor.',
    igUrl: 'https://www.instagram.com/reel/DgcHaWDKQ6I/'
  }  ,
  {
    id: 'post-chatgpt-dentro-claude-code',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 02',
    title: 'Post: Modelos do ChatGPT Dentro do Claude Code',
    summary: 'Painel único: troca automática de conta, roteamento por custo e tokens/skills/MCP centralizados.',
    content: 'Agora você pode usar os modelos do ChatGPT dentro do Claude Code e o Claude dentro do Codex num único painel:\n\n1) Troca automática de conta ao atingir o limite (sem travar)\n2) Roteamento por custo: modelos baratos no simples, avançados no complexo\n3) Painel de tokens, skills e servidores MCP centralizados\n\nGratuito, código aberto e roda no Windows, Mac e Linux.',
    igUrl: 'https://www.instagram.com/reel/DgdEbd9TG5A/'
  }  ,
  {
    id: 'post-skill-mais-poderosa-diretorio',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 03',
    title: 'Post: A Skill do Claude Mais Poderosa Até Agora',
    summary: 'Pesquisa entre +1,4 milhão de skills e instala a melhor pro seu objetivo automaticamente — já passou de 4 milhões de instalações.',
    content: 'Acabaram de criar a skill do Claude mais poderosa até agora — feita por um engenheiro da Vercel:\n\n1) Pesquisa em um diretório com +1,4 milhão de skills\n2) Escolhe e instala automaticamente a melhor pro seu objetivo\n3) Já passou de 4 milhões de instalações\n\nUm arsenal pronto direto no seu setup Claude.',
    igUrl: 'https://www.instagram.com/reel/DgdaQEcBnWp/'
  }  ,
  {
    id: 'post-editor-video-ia-gratis',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 04',
    title: 'Post: Editor de Vídeo com IA 100% Grátis no Claude Code',
    summary: '4 ferramentas gratuitas (HyperFrames, FFmpeg, Whisper, yt-dlp) para cortar, legendar e editar vídeo por comando em português.',
    content: 'Monte seu próprio editor de vídeo com IA 100% gratuito direto no Claude Code!\n\nCom 4 ferramentas gratuitas (HyperFrames, FFmpeg, Whisper e yt-dlp), você corta silêncios, gera legendas, adiciona trilha e edita tudo por comando em português.',
    igUrl: 'https://www.instagram.com/reel/DgeaKAVhcNH/'
  }  ,
  {
    id: 'post-skill-descobre-viral-nicho',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 05',
    title: 'Post: A Skill Que Descobre o Que Vai Viralizar no Seu Nicho',
    summary: 'Last 30 Days (+70K estrelas no GitHub) vasculha Reddit, X e YouTube e entrega os temas certos antes de todo mundo.',
    content: 'Essa skill gratuita descobre o que vai viralizar no seu nicho antes de todo mundo!\n\nA Last 30 Days (+70K estrelas no GitHub) vasculha Reddit, X e YouTube filtrando só os últimos 30 dias, cruza os comentários e entrega os temas prontos com o ângulo certo.',
    igUrl: 'https://www.instagram.com/reel/DgedSAWBGLD/'
  }  ,
  {
    id: 'post-3-plugins-economizar-tokens',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 06',
    title: 'Post: 3 Plugins Grátis Para o Seu Limite do Claude Render Mais',
    summary: 'RTK (-90% tokens no terminal), Context Mode e Headroom (-95% tokens em arquivos pesados).',
    content: 'Seu limite do Claude acaba no meio do dia? Instala esses 3 plugins gratuitos agora!\n\nRTK (-90% tokens no terminal), Context Mode (guarda respostas fora da conversa) e Headroom (-95% tokens em arquivos pesados).',
    igUrl: 'https://www.instagram.com/reel/DgefkMmT7wG/'
  }  ,
  {
    id: 'post-claude-toca-canal-youtube',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 07',
    title: 'Post: O Claude Toca Seu Canal do YouTube Inteiro',
    summary: '11 skills juntas: roteiro, títulos, thumbnails, edição, comentários, estratégia e engenharia reversa de vídeos virais.',
    content: 'O Claude agora consegue tocar o seu canal do YouTube inteiro — e é totalmente grátis!\n\nSão 11 skills trabalhando juntas: roteiros com 21 fórmulas de gancho, títulos, thumbnails, edição, comentários, estratégia e engenharia reversa de vídeos virais.',
    igUrl: 'https://www.instagram.com/reel/Dgejo6cRaxR/'
  }  ,
  {
    id: 'post-400-videos-virais-ia-prompts',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 08',
    title: 'Post: 400+ Vídeos Virais de IA Com o Prompt Exato de Cada Um',
    summary: 'Gráficos animados, cenas 3D, explicações visuais e mini-games, lado a lado com o original — tudo liberado de graça.',
    content: 'Alguém gastou US$ 3.000 para reunir mais de 400 vídeos virais feitos com IA e liberou tudo de graça — com o prompt exato de cada um!\n\nTem gráfico animado, cena em 3D, explicação visual e até mini-games, com comparação lado a lado entre o original e o remake ao vivo.',
    igUrl: 'https://www.instagram.com/reel/DgeloKQBfrt/'
  },
  {
    id: 'post-7-recursos-claude-visibilidade-ia',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 09',
    title: 'Post: 7 Recursos do Claude Que Mudam Como Você Usa a IA',
    summary: 'Pare de usar o Claude como buscador: estratégia de conteúdo, visibilidade para IA, identidade da marca, integrações e campanhas.',
    content: 'Você ainda usa o Claude como se fosse um buscador? Esses sete recursos mudam isso.\n\nEstude o que já funciona no seu nicho, organize seu conteúdo para ser encontrado por IAs, salve suas cores e tom de voz, conecte o Claude às ferramentas que você usa e teste sua estratégia como um painel de especialistas antes de gastar em campanhas.',
    igUrl: 'https://www.instagram.com/reel/Dgfxax2Rf6v/'
  },
  {
    id: 'post-claude-conecta-seus-apps',
    category: 'post',
    categoryLabel: 'Post',
    episode: 'POST 10',
    title: 'Post: Claude Conecta com Seus Apps',
    summary: 'Chega de copiar e colar entre abas: o Claude lê e escreve direto no Gmail, Google Drive e outras ferramentas que você já usa.',
    content: 'Você sabia que o Claude pode trabalhar direto dentro dos seus aplicativos?\n\nNormalmente você copia e cola informação de um app pro outro, e isso cansa e faz perder o contexto. Agora ele conecta direto com Gmail, Drive e outras ferramentas que você já usa: lê o que precisa e já devolve pronto, sem exportar, sem colar, sem trocar de aba.',
    igUrl: 'https://www.instagram.com/reel/Dgjx74LO9QD/'
  }
];
