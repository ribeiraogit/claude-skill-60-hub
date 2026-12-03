/* ==========================================================================
   @claude.skill.60 — Single-Fold Landing Controller (Fusão v1: Lumina + Nexus)
   Flashlight Glow · 3D Card Stack · Hub Drawer (1-Click Copy) · n8n VIP Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const resources = window.CLAUDE_HUB_RESOURCES || [];
  const config = window.CLAUDE_LP_CONFIG || {};

  // Drawer & Dialog Elements
  const drawer = document.getElementById('hub-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeDrawerBtn = document.getElementById('drawer-close');
  const listEl = document.getElementById('hub-list');
  const tabsEl = document.getElementById('hub-tabs');
  const countTotalEl = document.getElementById('count-total');

  const vipDialog = document.getElementById('vip-dialog');
  const closeVipBtn = document.getElementById('vip-close');
  const vipForm = document.getElementById('vip-form');
  const vipStatus = document.getElementById('vip-status');
  const vipSubmit = document.getElementById('vip-submit');
  const vipPaneForm = document.getElementById('vip-pane-form');
  const vipPaneSuccess = document.getElementById('vip-pane-success');
  const vipSuccessSummary = document.getElementById('vip-success-summary');

  const toastEl = document.getElementById('ds-toast');
  const toastTextEl = document.getElementById('ds-toast-text');

  let activeCategory = 'all';
  let openResourceId = resources[0] ? resources[0].id : null;

  // Bind Nexus Flashlight Glow to all .glow-card elements
  const bindGlowCards = (scope = document) => {
    scope.querySelectorAll('.glow-card').forEach((card) => {
      if (card.dataset.glowBound) return;
      card.dataset.glowBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  };
  bindGlowCards();

  // Toast helper
  const showToast = (msg) => {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  // Clipboard helper
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    }
  };

  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // Interactive 3D Card Stack (Lumina Hero DNA)
  const stackContainer = document.querySelector('[data-card-stack]');
  const stackDots = document.querySelectorAll('[data-stack-dot]');
  if (stackContainer) {
    const cards = Array.from(stackContainer.querySelectorAll('.card-stack-item'));
    let activeIdx = 0;

    const layoutStack = () => {
      const total = cards.length;
      cards.forEach((card, i) => {
        const pos = (i - activeIdx + total) % total;
        if (pos === 0) {
          card.style.transform = 'translateY(0px) scale(1) rotate(0deg)';
          card.style.zIndex = '30';
          card.style.opacity = '1';
        } else if (pos === 1) {
          card.style.transform = 'translateY(18px) translateX(10px) scale(0.94) rotate(1.5deg)';
          card.style.zIndex = '20';
          card.style.opacity = '0.68';
        } else {
          card.style.transform = 'translateY(34px) translateX(20px) scale(0.88) rotate(3deg)';
          card.style.zIndex = '10';
          card.style.opacity = '0.38';
        }
      });
      stackDots.forEach((d, i) => {
        d.classList.toggle('bg-orange-500', i === activeIdx);
        d.classList.toggle('w-6', i === activeIdx);
        d.classList.toggle('bg-white/25', i !== activeIdx);
        d.classList.toggle('w-2', i !== activeIdx);
      });
    };

    layoutStack();

    let timer = setInterval(() => {
      activeIdx = (activeIdx + 1) % cards.length;
      layoutStack();
    }, 3800);

    const cycleStack = (idx = null) => {
      clearInterval(timer);
      activeIdx = idx !== null ? idx : (activeIdx + 1) % cards.length;
      layoutStack();
      timer = setInterval(() => {
        activeIdx = (activeIdx + 1) % cards.length;
        layoutStack();
      }, 3800);
    };

    stackContainer.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-hub]') || e.target.closest('[data-open-vip]')) return;
      cycleStack();
    });

    stackDots.forEach((dot, i) => {
      dot.addEventListener('click', () => cycleStack(i));
    });
  }

  // Open / Close Hub Drawer
  const openHub = (category = null) => {
    if (category) {
      activeCategory = category;
      renderTabs();
      renderList();
    }
    if (vipDialog && vipDialog.open) vipDialog.close();
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    drawer?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeHub = () => {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    drawer?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Open / Close VIP Modal
  const openVip = () => {
    closeHub();
    if (vipDialog && typeof vipDialog.showModal === 'function') {
      vipDialog.showModal();
    }
  };
  const closeVip = () => {
    if (vipDialog && vipDialog.open) vipDialog.close();
  };

  document.querySelectorAll('[data-open-hub]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openHub(el.getAttribute('data-open-hub') || null);
    });
  });
  document.querySelectorAll('[data-open-vip]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openVip();
    });
  });

  closeDrawerBtn?.addEventListener('click', closeHub);
  backdrop?.addEventListener('click', closeHub);
  closeVipBtn?.addEventListener('click', closeVip);
  vipDialog?.addEventListener('click', (e) => {
    if (e.target === vipDialog) closeVip();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeHub();
      closeVip();
    }
  });

  // Hub Filter Tabs
  let searchQuery = '';

  const getFiltered = () => {
    const byCat = activeCategory === 'all' ? resources : resources.filter((r) => r.category === activeCategory);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter((r) =>
      [r.title, r.summary, r.description, r.content, r.prompt, r.episode].some(
        (v) => typeof v === 'string' && v.toLowerCase().includes(q)
      )
    );
  };

  if (tabsEl && !document.getElementById('hub-search')) {
    tabsEl.insertAdjacentHTML(
      'afterend',
      `<div style="margin-top:12px;"><input id="hub-search" type="search" placeholder="Buscar por termo (ex.: vídeo, tokens, skill...)" style="width:100%;max-width:420px;padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#f8fafc;font-size:14px;outline:none;" /></div>`
    );
    document.getElementById('hub-search').addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      const filtered = getFiltered();
      if (filtered.length && !filtered.some((r) => r.id === openResourceId)) {
        openResourceId = filtered[0].id;
      }
      renderList();
    });
  }

  const renderTabs = () => {
    if (!tabsEl) return;
    const counts = {
      all: resources.length,
      prompt: resources.filter((r) => r.category === 'prompt').length,
      skill: resources.filter((r) => r.category === 'skill').length,
      guia: resources.filter((r) => r.category === 'guia').length,
      post: resources.filter((r) => r.category === 'post').length
    };
    if (countTotalEl) countTotalEl.textContent = counts.all;

    const defs = [
      { key: 'all', label: 'Todos', count: counts.all },
      { key: 'prompt', label: 'Prompts', count: counts.prompt },
      { key: 'skill', label: 'Skills', count: counts.skill },
      { key: 'guia', label: 'Guias', count: counts.guia },
      { key: 'post', label: 'Posts', count: counts.post }
    ];

    tabsEl.innerHTML = defs
      .map(
        (d) => `
        <button type="button" class="dark-tab ${activeCategory === d.key ? 'active' : ''}" data-cat="${d.key}" aria-pressed="${activeCategory === d.key}">
          <span>${d.label}</span>
          <span class="count">${d.count}</span>
        </button>`
      )
      .join('');

    tabsEl.querySelectorAll('.dark-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        const filtered = getFiltered();
        if (filtered.length && !filtered.some((r) => r.id === openResourceId)) {
          openResourceId = filtered[0].id;
        }
        renderTabs();
        renderList();
      });
    });
  };

  // Hub Resource List (Glow Cards + Dark Terminal Preview)
  const renderList = () => {
    if (!listEl) return;
    const items = getFiltered();

    listEl.innerHTML = items
      .map((item) => {
        const isOpen = item.id === openResourceId;
        const badgeStyle =
          item.category === 'prompt'
            ? 'bg-orange-500/15 border-orange-500/35 text-orange-300'
            : item.category === 'skill'
              ? 'bg-amber-400/15 border-amber-400/35 text-amber-200'
              : item.category === 'post'
                ? 'bg-pink-500/15 border-pink-500/35 text-pink-300'
                : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300';

        return `
        <article class="glow-card rounded-2xl p-4 ${isOpen ? '!border-orange-500/45' : ''}">
          <div class="flex items-start justify-between gap-3">
            <button type="button" class="text-left flex-1 min-w-0 group" data-toggle="${esc(item.id)}" aria-expanded="${isOpen}">
              <div class="flex items-center flex-wrap gap-2 mb-1.5">
                <span class="px-2 py-0.5 rounded-md border font-mono text-[10px] uppercase tracking-wider ${badgeStyle}">${esc(item.categoryLabel || (item.category === 'prompt' ? 'Prompt' : item.category === 'skill' ? 'Skill' : item.category === 'post' ? 'Post' : 'Guia'))}</span>
                <span class="font-mono text-[10px] text-white/40">${esc(item.episode)}</span>
                <span class="font-mono text-[10px] text-orange-400/80">${isOpen ? '▾ aberto' : '▸ ver completo'}</span>
              </div>
              <h3 class="text-[15px] font-medium tracking-tight text-white group-hover:text-amber-200 transition-colors leading-snug">
                ${esc(item.title)}
              </h3>
              <p class="text-xs text-white/55 mt-1 leading-relaxed">${esc(item.summary)}</p>
            </button>

            ${
              item.category === 'post'
                ? `<a href="${esc(item.igUrl || 'https://www.instagram.com/claude.skill.60')}" target="_blank" rel="noopener noreferrer" class="copy-chip shrink-0" style="text-decoration:none;">
                    <i data-lucide="instagram" class="w-3.5 h-3.5"></i>
                    <span>Ver no Instagram</span>
                  </a>`
                : `<button type="button" class="copy-chip shrink-0" data-copy-id="${esc(item.id)}">
                    <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                    <span data-label>Copiar</span>
                  </button>`
            }
          </div>
          ${
            isOpen
              ? `<div class="mt-3.5 pt-3.5 border-t border-white/[0.08]">
                  <div class="rounded-xl bg-black/70 border border-orange-500/20 p-3.5 font-mono text-[11.5px] leading-relaxed text-amber-100/90 whitespace-pre-wrap max-h-48 overflow-y-auto">${esc(item.content)}</div>
                </div>`
              : ''
          }
        </article>`;
      })
      .join('');

    bindGlowCards(listEl);
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    listEl.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle');
        openResourceId = openResourceId === id ? null : id;
        renderList();
      });
    });

    listEl.querySelectorAll('[data-copy-id]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-copy-id');
        const found = resources.find((r) => r.id === id);
        if (!found) return;
        await copyText(found.content);

        const label = btn.querySelector('[data-label]');
        btn.classList.add('copied');
        if (label) label.textContent = 'Copiado!';
        showToast(`"${found.title}" copiado — pronto para colar no Claude!`);

        setTimeout(() => {
          btn.classList.remove('copied');
          if (label) label.textContent = 'Copiar';
        }, 1900);
      });
    });
  };

  // Optional VIP Radar Form (User chooses any contact channel — n8n ready)
  if (vipForm) {
    vipForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nome = (document.getElementById('vip-nome')?.value || '').trim();
      const whatsapp = (document.getElementById('vip-whatsapp')?.value || '').trim();
      const email = (document.getElementById('vip-email')?.value || '').trim();

      if (!whatsapp && !email) {
        if (vipStatus) {
          vipStatus.textContent = 'Informe pelo menos WhatsApp ou E-mail (você escolhe o canal).';
          vipStatus.className = 'text-xs font-medium text-amber-400 mt-2';
        }
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (vipStatus) {
          vipStatus.textContent = 'Confira o formato do e-mail antes de enviar.';
          vipStatus.className = 'text-xs font-medium text-red-400 mt-2';
        }
        return;
      }

      if (vipStatus) vipStatus.textContent = '';
      if (vipSubmit) {
        vipSubmit.disabled = true;
        vipSubmit.querySelector('[data-btn-text]').textContent = 'Salvando...';
      }

      const payload = {
        nome: nome || null,
        whatsapp: whatsapp || null,
        email: email || null,
        canais: [whatsapp ? 'whatsapp' : null, email ? 'email' : null].filter(Boolean),
        origem: config.sourceTag || 'comando-claude-instagram',
        handle: config.brandHandle || '@claude.skill.60',
        timestamp: new Date().toISOString()
      };

      try {
        if (config.n8nWebhookUrl && config.n8nWebhookUrl.startsWith('http')) {
          const res = await fetch(config.n8nWebhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Webhook error');
        } else {
          await new Promise((r) => setTimeout(r, 420));
          console.info('[Radar VIP · Preview Local] Payload pronto para n8n:', payload);
        }

        const canaisTxt =
          whatsapp && email
            ? 'no seu WhatsApp e no seu e-mail'
            : whatsapp
              ? 'no seu WhatsApp'
              : 'no seu e-mail';

        vipPaneForm?.classList.add('hidden');
        vipPaneSuccess?.classList.remove('hidden');
        if (vipSuccessSummary) {
          vipSuccessSummary.textContent = `${nome ? nome + ', você' : 'Você'} entrou no Radar VIP! Quando sair novidade ou nova skill do Claude, avisamos ${canaisTxt}.`;
        }
        showToast('Cadastro no Radar VIP confirmado!');
      } catch {
        if (vipStatus) {
          vipStatus.textContent = 'Não foi possível enviar agora. Tente novamente em instantes.';
          vipStatus.className = 'text-xs font-medium text-red-400 mt-2';
        }
      } finally {
        if (vipSubmit) {
          vipSubmit.disabled = false;
          vipSubmit.querySelector('[data-btn-text]').textContent = 'Quero receber novidades';
        }
      }
    });
  }

  renderTabs();
  renderList();
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // Deep-link: ?item=<id> (ou ?post=<id>) abre o Hub já na aba certa, com o card aberto.
  // Usado pela resposta automática do Instagram (comentário "Claude" -> link direto pro card).
  const deepLinkId = new URLSearchParams(window.location.search).get('item') || new URLSearchParams(window.location.search).get('post');
  if (deepLinkId) {
    const target = resources.find((r) => r.id === deepLinkId);
    if (target) {
      openResourceId = target.id;
      openHub(target.category);
      requestAnimationFrame(() => {
        const card = listEl?.querySelector(`[data-toggle="${CSS.escape(target.id)}"]`)?.closest('article');
        card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }
});
