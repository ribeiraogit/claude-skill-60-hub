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
  // Webhook real do n8n (Capture Radar VIP Claude 60s -> Data Table radar_vip_claude_60s)
  // Quando publicar a landing page na internet, troque localhost:5678 pelo dominio publico do seu n8n.
  n8nWebhookUrl: 'http://localhost:5678/webhook/claude-radar-vip',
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
];
