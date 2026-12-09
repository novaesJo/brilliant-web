/**
 * app.js - Controlador Principal do Brilliant Mobile
 * Mobile-First, Zona do Polegar, Bottom Sheets, Wizard e Acessibilidade WCAG AA.
 */
(function (global) {
    'use strict';

    const ICONS = {
        sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
        moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',
        tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>',
        user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
        shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
        logout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>',
        message: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>',
        edit: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
        arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
        creditCard: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>',
        trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
        grid: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
        clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
        creditCardSm: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>',
        droplets: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
        wind: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"></path></svg>',
        checkCircle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        pkg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>'
    };

    const STAGES = [
        { key: 'Aguardando pagamento', short: 'Aguardando', cls: 'aguardando', color: 'var(--status-aguardando)', icon: ICONS.clock },
        { key: 'Pagamento realizado', short: 'Pago', cls: 'pago', color: 'var(--status-pago)', icon: ICONS.creditCardSm },
        { key: 'Lavando', short: 'Lavando', cls: 'lavando', color: 'var(--status-lavando)', icon: ICONS.droplets },
        { key: 'Secando', short: 'Secando', cls: 'secando', color: 'var(--status-secando)', icon: ICONS.wind },
        { key: 'Pronto para entrega', short: 'Pronto', cls: 'pronto', color: 'var(--status-pronto)', icon: ICONS.checkCircle },
        { key: 'Entregue', short: 'Entregue', cls: 'entregue', color: 'var(--status-entregue)', icon: ICONS.pkg }
    ];

    const MONTH_NAMES = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    const App = {
        currentView: 'view-dashboard',
        orders: [],
        clients: [],
        products: [],
        metrics: null,
        filters: {
            orderSearch: '',
            orderStatus: '',
            orderPayment: '',
            orderSort: 'recent',
            clientSearch: ''
        },
        calYear: new Date().getFullYear(),
        calMonth: new Date().getMonth() + 1,
        calEvents: {},
        calSelectedDay: new Date().toISOString().slice(0, 10),
        wizard: {
            step: 1,
            clientMode: 'existing',
            selectedClientId: '',
            newClientName: '',
            newClientPhone: '',
            items: [],
            paymentMethod: 'PIX',
            paymentStatus: 'Pendente',
            notes: ''
        },

        async init() {
            this.initTheme();
            this.initPrivacy();
            this.bindGlobalEvents();
            this.registerSW();

            const auth = await global.MobileAPI.initAuth();
            if (!auth.authenticated) {
                this.showAuthGate();
                return;
            }
            this.showShell();
            await this.loadAllData();
        },

        registerSW() {
            if ('serviceWorker' in navigator && global.location.protocol.startsWith('http')) {
                navigator.serviceWorker.register('./sw.js').catch(() => {});
            }
        },

        initTheme() {
            const saved = localStorage.getItem('sneakerclean_theme') || 'dark';
            this.applyTheme(saved);
        },

        applyTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('sneakerclean_theme', theme);
            const meta = document.getElementById('meta-theme-color');
            if (meta) meta.setAttribute('content', theme === 'light' ? '#F1F5F9' : '#061322');
        },

        initPrivacy() {
            const enabled = localStorage.getItem('brilliant_privacy_mode') === '1';
            this.applyPrivacy(enabled);
        },

        applyPrivacy(enabled) {
            document.body.classList.toggle('privacy-mode', enabled);
            localStorage.setItem('brilliant_privacy_mode', enabled ? '1' : '0');
            const btn = document.getElementById('m-btn-privacy');
            if (btn) {
                btn.classList.toggle('is-active', enabled);
                btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
            }
        },

        showAuthGate() {
            document.getElementById('m-auth-gate').hidden = false;
            document.getElementById('m-app-shell').hidden = true;
        },

        showShell() {
            document.getElementById('m-auth-gate').hidden = true;
            document.getElementById('m-app-shell').hidden = false;
            const name = global.MobileAPI.profile?.full_name || 'Brilliant';
            const firstName = name.split(' ')[0];
            const greetEl = document.getElementById('m-greeting');
            if (greetEl) greetEl.textContent = `Olá, ${firstName}`;
        },

        bindGlobalEvents() {
            // Tabs inferiores
            document.querySelectorAll('.m-tab-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    global.MobileUtils.vibrate(10);
                    const view = btn.getAttribute('data-view');
                    if (view === 'more') {
                        this.openMoreSheet();
                    } else {
                        this.navigate(view);
                    }
                });
            });

            // Refresh e Privacidade
            document.getElementById('m-btn-refresh')?.addEventListener('click', () => {
                global.MobileUtils.vibrate(12);
                this.refreshCurrentView();
            });

            document.getElementById('m-btn-privacy')?.addEventListener('click', () => {
                global.MobileUtils.vibrate(10);
                this.applyPrivacy(!document.body.classList.contains('privacy-mode'));
            });

            // FAB Novo Pedido
            document.getElementById('m-fab-new-order')?.addEventListener('click', () => {
                global.MobileUtils.vibrate(15);
                this.openNewOrderWizard();
            });

            // Novo Cliente
            document.getElementById('m-btn-new-client')?.addEventListener('click', () => {
                global.MobileUtils.vibrate(12);
                this.openClientSheet();
            });

            // Buscas
            let clientTimer;
            document.getElementById('m-client-search')?.addEventListener('input', (e) => {
                clearTimeout(clientTimer);
                this.filters.clientSearch = e.target.value;
                clientTimer = setTimeout(() => this.loadClients(), 250);
            });

            let orderTimer;
            document.getElementById('m-order-search')?.addEventListener('input', (e) => {
                clearTimeout(orderTimer);
                this.filters.orderSearch = e.target.value;
                orderTimer = setTimeout(() => this.loadOrders(), 250);
            });

            document.getElementById('m-btn-order-filters')?.addEventListener('click', () => {
                this.openOrderFiltersSheet();
            });

            // Agenda
            document.getElementById('m-cal-prev')?.addEventListener('click', () => this.changeMonth(-1));
            document.getElementById('m-cal-next')?.addEventListener('click', () => this.changeMonth(1));
            document.getElementById('m-cal-today')?.addEventListener('click', () => {
                const now = new Date();
                this.calYear = now.getFullYear();
                this.calMonth = now.getMonth() + 1;
                this.calSelectedDay = now.toISOString().slice(0, 10);
                this.loadCalendar();
            });

            document.getElementById('m-admin-back')?.addEventListener('click', () => this.navigate('view-dashboard'));

            // Bottom Sheet Close
            document.getElementById('m-sheet-close')?.addEventListener('click', () => this.closeSheet());
            document.getElementById('m-sheet-backdrop')?.addEventListener('click', (e) => {
                if (e.target.id === 'm-sheet-backdrop') this.closeSheet();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') this.closeSheet();
            });

            // Header auto-hide on scroll
            let lastY = window.scrollY;
            const header = document.getElementById('m-header');
            window.addEventListener('scroll', () => {
                const y = window.scrollY;
                if (y > 64 && y > lastY) header?.classList.add('is-hidden');
                else header?.classList.remove('is-hidden');
                lastY = y <= 0 ? 0 : y;
            }, { passive: true });

            // Pull-to-refresh no Dashboard
            this.initPullToRefresh();

            // Auth Gate
            this.bindAuthEvents();

            // Mensagens do Simulador
            window.addEventListener('message', async (e) => {
                if (!e.data || typeof e.data !== 'object') return;
                if (e.data.type === 'brilliant:set-theme') {
                    this.applyTheme(e.data.theme);
                } else if (e.data.type === 'brilliant:set-demo-mode') {
                    if (global.BrilliantMock) {
                        global.BrilliantMock.reset(e.data.mode);
                        global.MobileAPI.demoMode = true;
                        await this.loadAllData();
                    }
                } else if (e.data.type === 'brilliant:reload') {
                    await this.loadAllData();
                }
            });
        },

        bindAuthEvents() {
            let mode = 'login';
            const tabLogin = document.getElementById('m-auth-tab-login');
            const tabSignup = document.getElementById('m-auth-tab-signup');
            const nameWrap = document.getElementById('m-auth-name-wrap');
            const submitBtn = document.getElementById('m-auth-submit');
            const errEl = document.getElementById('m-auth-error');

            const switchMode = (m) => {
                mode = m;
                tabLogin?.classList.toggle('active', m === 'login');
                tabSignup?.classList.toggle('active', m === 'signup');
                if (nameWrap) nameWrap.hidden = m !== 'signup';
                if (submitBtn) submitBtn.textContent = m === 'signup' ? 'Criar Conta' : 'Entrar no Sistema';
                if (errEl) errEl.hidden = true;
            };

            tabLogin?.addEventListener('click', () => switchMode('login'));
            tabSignup?.addEventListener('click', () => switchMode('signup'));

            document.getElementById('m-auth-form')?.addEventListener('submit', async (e) => {
                e.preventDefault();
                const email = document.getElementById('m-auth-email').value.trim();
                const pass = document.getElementById('m-auth-password').value;
                const name = document.getElementById('m-auth-name').value.trim();
                if (!email || !pass) {
                    errEl.textContent = 'Preencha e-mail e senha.';
                    errEl.hidden = false;
                    return;
                }
                submitBtn.disabled = true;
                try {
                    if (mode === 'signup') {
                        await global.MobileAPI.signup(email, pass, name);
                        global.MobileUtils.showToast('Conta criada! Verifique seu e-mail.', 'info');
                        switchMode('login');
                    } else {
                        await global.MobileAPI.login(email, pass);
                        this.showShell();
                        await this.loadAllData();
                    }
                } catch (err) {
                    errEl.textContent = err.message || 'Erro ao autenticar.';
                    errEl.hidden = false;
                } finally {
                    submitBtn.disabled = false;
                }
            });
        },

        initPullToRefresh() {
            let startY = 0;
            let pulling = false;
            const ptr = document.getElementById('m-ptr');

            window.addEventListener('touchstart', (e) => {
                if (window.scrollY === 0 && this.currentView === 'view-dashboard') {
                    startY = e.touches[0].clientY;
                    pulling = true;
                }
            }, { passive: true });

            window.addEventListener('touchmove', (e) => {
                if (!pulling) return;
                const diff = e.touches[0].clientY - startY;
                if (diff > 55 && ptr) ptr.classList.add('is-visible');
            }, { passive: true });

            window.addEventListener('touchend', async () => {
                if (!pulling) return;
                pulling = false;
                if (ptr && ptr.classList.contains('is-visible')) {
                    global.MobileUtils.vibrate(15);
                    await this.refreshCurrentView();
                    ptr.classList.remove('is-visible');
                }
            });
        },

        navigate(viewId) {
            this.currentView = viewId;
            document.querySelectorAll('.m-view').forEach(v => v.classList.toggle('active', v.id === viewId));
            document.querySelectorAll('.m-tab-item').forEach(t => {
                const active = t.getAttribute('data-view') === viewId;
                t.classList.toggle('active', active);
                if (active) t.setAttribute('aria-current', 'page');
                else t.removeAttribute('aria-current');
            });
            window.scrollTo({ top: 0, behavior: 'instant' });
            if (viewId === 'view-orders') this.renderStatusChips();
        },

        async loadAllData() {
            this.renderDashboardSkeleton();
            await Promise.allSettled([
                this.loadDashboard(),
                this.loadProducts(),
                this.loadClients(),
                this.loadOrders(),
                this.loadCalendar()
            ]);
        },

        async refreshCurrentView() {
            const btn = document.getElementById('m-btn-refresh');
            btn?.classList.add('is-spinning');
            try {
                if (this.currentView === 'view-dashboard') await this.loadDashboard();
                else if (this.currentView === 'view-clients') await this.loadClients();
                else if (this.currentView === 'view-orders') await this.loadOrders();
                else if (this.currentView === 'view-calendar') await this.loadCalendar();
                else if (this.currentView === 'view-admin') await this.loadAdmin();
                global.MobileUtils.showToast('Dados atualizados!', 'success');
            } finally {
                btn?.classList.remove('is-spinning');
            }
        },

        // =====================================================================
        // DASHBOARD (Hierarquia estrita: Hero Mês -> Pendente -> Semana & Total -> Produção -> Gráfico)
        // =====================================================================
        renderDashboardSkeleton() {
            const el = document.getElementById('m-dashboard-content');
            if (!el) return;
            el.innerHTML = `
                <div class="m-skeleton" style="height: 138px;"></div>
                <div class="m-skeleton" style="height: 120px;"></div>
                <div class="m-skeleton" style="height: 92px;"></div>
                <div class="m-skeleton" style="height: 92px;"></div>
            `;
        },

        async loadDashboard() {
            const container = document.getElementById('m-dashboard-content');
            if (!container) return;
            try {
                const data = await global.MobileAPI.getDashboardMetrics();
                this.metrics = data;
                const fin = data.financial || {};
                const pipe = data.pipeline || {};
                const totalOrders = Object.values(pipe).reduce((a, b) => a + b, 0);

                // Estado vazio amigável
                if (fin.revenue_total === 0 && fin.pending_total === 0 && totalOrders === 0) {
                    container.innerHTML = `
                        <div class="m-card m-empty">
                            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="var(--blue-light)" stroke-width="1.5" aria-hidden="true">
                                <path d="M2 17h20v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2z"></path>
                                <path d="M4 17l2-7 4 2 4-5 6 4v6"></path>
                            </svg>
                            <h2 class="m-empty-title">Nenhum pedido ainda</h2>
                            <p class="m-empty-desc">Crie seu primeiro pedido de higienização para acompanhar faturamento e produção em tempo real.</p>
                            <button type="button" class="m-btn-primary" id="m-empty-cta">+ Criar primeiro pedido</button>
                        </div>
                    `;
                    document.getElementById('m-empty-cta')?.addEventListener('click', () => this.openNewOrderWizard());
                    return;
                }

                const chart = fin.daily_chart || [];
                const maxVal = Math.max(...chart.map(d => d.amount), 50);
                const totalActive = totalOrders || 1;

                container.innerHTML = `
                    <!-- 1. Card HERO: Faturamento do Mês -->
                    <article class="m-card m-card-hero">
                        <div class="m-kpi-label">
                            <span>Faturamento do mês</span>
                            <span class="m-badge-count">${fin.orders_paid_month || 0} pago(s)</span>
                        </div>
                        <div class="m-kpi-hero-value sensitive-value">${global.MobileUtils.formatCurrency(fin.revenue_month)}</div>
                        <p class="m-kpi-meta">Receita confirmada no mês atual</p>
                    </article>

                    <!-- 2. Card Acionável: A Receber (Pendente) -->
                    <article class="m-card m-card-pending">
                        <div class="m-kpi-label">
                            <span>A receber (Pendente)</span>
                            <span class="m-pay-badge m-pay-pendente">${fin.pending_count || 0} pedido(s)</span>
                        </div>
                        <div class="m-kpi-value m-kpi-pending-value sensitive-value">${global.MobileUtils.formatCurrency(fin.pending_total)}</div>
                        <div class="m-card-action-row">
                            <span class="m-kpi-meta">Cobranças pendentes</span>
                            <button type="button" class="m-btn-secondary m-btn-sm" id="m-dash-see-pending">Ver pendentes</button>
                        </div>
                    </article>

                    <!-- 3. Faturamento da Semana (Compacto) -->
                    <article class="m-card m-card-compact">
                        <div class="m-kpi-label">
                            <span>Faturamento da semana</span>
                            <span class="m-kpi-meta">${fin.orders_paid_week || 0} pedido(s)</span>
                        </div>
                        <div class="m-kpi-value sensitive-value">${global.MobileUtils.formatCurrency(fin.revenue_week)}</div>
                    </article>

                    <!-- 4. Faturamento Total (Compacto) -->
                    <article class="m-card m-card-compact">
                        <div class="m-kpi-label">
                            <span>Faturamento total</span>
                            <span class="m-kpi-meta">${fin.orders_total_paid || 0} pedido(s)</span>
                        </div>
                        <div class="m-kpi-value sensitive-value">${global.MobileUtils.formatCurrency(fin.revenue_total)}</div>
                    </article>

                    <!-- 5. Linha de Produção (Barras de progresso + ícones + contadores) -->
                    <article class="m-card">
                        <div class="m-card-header">
                            <h2 class="m-card-title">Linha de Produção</h2>
                            <button type="button" class="m-btn-secondary m-btn-sm" id="m-dash-go-orders">Abrir</button>
                        </div>
                        <div class="m-pipe-list">
                            ${STAGES.map(st => {
                                const count = pipe[st.key] || 0;
                                const pct = Math.round((count / totalActive) * 100);
                                return `
                                    <div class="m-pipe-item">
                                        <div class="m-pipe-top">
                                            <span class="m-pipe-label" style="color: ${st.color};">
                                                <span aria-hidden="true">${st.icon}</span>
                                                <span>${st.key}</span>
                                            </span>
                                            <span class="m-pipe-count">${count} (${pct}%)</span>
                                        </div>
                                        <div class="m-pipe-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${st.key}: ${count} pedidos">
                                            <div class="m-pipe-fill" style="width: ${pct}%; background-color: ${st.color};"></div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </article>

                    <!-- 6. Tendência de Faturamento (Últimos 7 Dias) -->
                    <article class="m-card">
                        <div class="m-card-header">
                            <h2 class="m-card-title">Tendência (7 dias)</h2>
                            <span class="m-badge-count">Valores pagos</span>
                        </div>
                        <div class="m-chart-wrap" role="img" aria-label="Gráfico de faturamento dos últimos 7 dias: ${chart.map(d => `${d.label} ${global.MobileUtils.formatCurrency(d.amount)}`).join(', ')}">
                            <div class="m-bar-chart">
                                ${chart.map(d => {
                                    const h = Math.max(8, Math.round((d.amount / maxVal) * 100));
                                    return `
                                        <div class="m-bar-col">
                                            <span class="m-bar-val sensitive-value">${d.amount > 0 ? Math.round(d.amount) : 0}</span>
                                            <div class="m-bar-track">
                                                <div class="m-bar-fill" style="height: ${h}%;"></div>
                                            </div>
                                            <span class="m-bar-day">${global.MobileUtils.escapeHtml(d.label)}</span>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        <table class="sr-only">
                            <caption>Faturamento diário dos últimos 7 dias</caption>
                            <thead><tr><th>Dia</th><th>Valor</th><th>Pedidos</th></tr></thead>
                            <tbody>
                                ${chart.map(d => `<tr><td>${d.label}</td><td>${global.MobileUtils.formatCurrency(d.amount)}</td><td>${d.orders_count}</td></tr>`).join('')}
                            </tbody>
                        </table>
                    </article>

                    ${this.renderDashboardExtraHtml(data)}
                `;

                document.getElementById('m-dash-see-pending')?.addEventListener('click', () => {
                    this.filters.orderPayment = 'Pendente';
                    this.filters.orderStatus = '';
                    this.navigate('view-orders');
                    this.loadOrders();
                });
                document.getElementById('m-dash-go-orders')?.addEventListener('click', () => {
                    this.navigate('view-orders');
                });
                document.getElementById('m-dash-recent-all')?.addEventListener('click', () => {
                    this.navigate('view-orders');
                });
            } catch (err) {
                container.innerHTML = `<div class="m-card m-empty"><p class="m-empty-desc">Erro ao carregar métricas: ${global.MobileUtils.escapeHtml(err.message)}</p></div>`;
            }
        },

        renderDashboardExtraHtml(data) {
            const stats = data.sneaker_stats || {};
            const colors = stats.colors || [];
            const brands = stats.top_brands || [];
            const recent = data.recent_orders || [];
            const totalPairs = colors.reduce((s, c) => s + (c.count || 0), 0) || 1;

            return `
                ${(colors.length || brands.length) ? `
                    <article class="m-card">
                        <div class="m-card-header">
                            <h2 class="m-card-title">Estatísticas de Tênis</h2>
                        </div>
                        <div class="m-list">
                            ${colors.map(c => {
                                const pct = Math.round(((c.count || 0) / totalPairs) * 100);
                                return `
                                    <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:8px; border-bottom:1px dashed var(--border-subtle);">
                                        <span>Tênis ${global.MobileUtils.escapeHtml(c.color_type)}</span>
                                        <strong>${c.count} par(es) (${pct}%)</strong>
                                    </div>
                                `;
                            }).join('')}
                            ${brands.length ? `
                                <div style="padding-top:4px;">
                                    <span class="m-label">Top Marcas Lavadas</span>
                                    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">
                                        ${brands.map((b, i) => `<span class="m-badge-count">${i + 1}. ${global.MobileUtils.escapeHtml(b.brand)} (${b.count})</span>`).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </article>
                ` : ''}

                ${recent.length ? `
                    <article class="m-card">
                        <div class="m-card-header">
                            <h2 class="m-card-title">Pedidos Recentes</h2>
                            <button type="button" class="m-btn-secondary m-btn-sm" id="m-dash-recent-all">Ver todos</button>
                        </div>
                        <div class="m-list">
                            ${recent.map(o => {
                                const st = STAGES.find(s => s.key === o.status) || STAGES[0];
                                return `
                                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-bottom:10px; border-bottom:1px solid var(--border-subtle);">
                                        <div style="min-width:0;">
                                            <div style="font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">#${o.id} • ${global.MobileUtils.escapeHtml(o.client_name)}</div>
                                            <div class="m-kpi-meta">${st.icon} ${st.short} • ${o.pair_count} par(es)</div>
                                        </div>
                                        <strong class="sensitive-value">${global.MobileUtils.formatCurrency(o.total_price)}</strong>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </article>
                ` : ''}
            `;
        },

        // =====================================================================
        // CLIENTES
        // =====================================================================
        async loadClients() {
            try {
                this.clients = await global.MobileAPI.getClients(this.filters.clientSearch);
                this.renderClients();
            } catch (err) {
                global.MobileUtils.showToast('Erro ao carregar clientes.', 'danger');
            }
        },

        renderClients() {
            const list = document.getElementById('m-clients-list');
            if (!list) return;
            if (!this.clients.length) {
                list.innerHTML = `
                    <div class="m-card m-empty">
                        <p class="m-empty-title">Nenhum cliente encontrado</p>
                        <p class="m-empty-desc">Cadastre seu primeiro cliente para agilizar os próximos pedidos.</p>
                        <button type="button" class="m-btn-primary" id="m-empty-client-btn">+ Cadastrar Cliente</button>
                    </div>
                `;
                document.getElementById('m-empty-client-btn')?.addEventListener('click', () => this.openClientSheet());
                return;
            }

            list.innerHTML = this.clients.map(c => `
                <article class="m-order-card">
                    <div class="m-order-top">
                        <div>
                            <div class="m-order-id">Cliente #${c.id}</div>
                            <h2 class="m-order-client">${global.MobileUtils.escapeHtml(c.name)}</h2>
                        </div>
                        <span class="m-badge-count">${c.total_orders || 0} pedido(s)</span>
                    </div>
                    <div class="m-order-meta">
                        <a href="https://wa.me/55${encodeURIComponent(String(c.phone || '').replace(/\D/g, ''))}" target="_blank" rel="noopener noreferrer" class="sensitive-value" style="color: var(--whatsapp); font-weight: 700; text-decoration: none;">
                            ${global.MobileUtils.formatPhone(c.phone)}
                        </a>
                        <span class="m-order-price sensitive-value" style="color: var(--status-pago);">${global.MobileUtils.formatCurrency(c.total_spent)}</span>
                    </div>
                    <div class="m-order-actions">
                        <button type="button" class="m-btn-secondary m-btn-sm" data-history-client="${c.id}">Histórico</button>
                        <div class="m-order-quick-btns">
                            <button type="button" class="m-btn-secondary m-btn-sm" data-edit-client="${c.id}">Editar</button>
                            <button type="button" class="m-btn-danger m-btn-sm" data-del-client="${c.id}">Excluir</button>
                        </div>
                    </div>
                </article>
            `).join('');

            list.querySelectorAll('[data-history-client]').forEach(b => {
                b.addEventListener('click', () => {
                    this.openClientHistorySheet(Number(b.getAttribute('data-history-client')));
                });
            });
            list.querySelectorAll('[data-edit-client]').forEach(b => {
                b.addEventListener('click', () => {
                    const id = Number(b.getAttribute('data-edit-client'));
                    const client = this.clients.find(x => x.id === id);
                    this.openClientSheet(client);
                });
            });
            list.querySelectorAll('[data-del-client]').forEach(b => {
                b.addEventListener('click', async () => {
                    const id = Number(b.getAttribute('data-del-client'));
                    await global.MobileAPI.deleteClient(id);
                    global.MobileUtils.showToast('Cliente removido.');
                    await this.loadClients();
                });
            });
        },

        // =====================================================================
        // PRODUÇÃO (PEDIDOS)
        // =====================================================================
        async loadProducts() {
            try {
                this.products = await global.MobileAPI.getProducts();
            } catch {
                this.products = [];
            }
        },

        renderStatusChips() {
            const wrap = document.getElementById('m-status-chips');
            if (!wrap) return;
            const chips = [{ key: '', label: 'Todos', icon: ICONS.grid }, ...STAGES.map(s => ({ key: s.key, label: s.short, icon: s.icon }))];
            wrap.innerHTML = chips.map(ch => `
                <button type="button" role="tab" aria-selected="${this.filters.orderStatus === ch.key}" class="m-chip ${this.filters.orderStatus === ch.key ? 'active' : ''}" data-status="${ch.key}">
                    <span class="m-inline-icon" aria-hidden="true">${ch.icon}</span>
                    <span>${ch.label}</span>
                </button>
            `).join('');

            wrap.querySelectorAll('.m-chip').forEach(btn => {
                btn.addEventListener('click', () => {
                    global.MobileUtils.vibrate(10);
                    this.filters.orderStatus = btn.getAttribute('data-status');
                    this.renderStatusChips();
                    this.loadOrders();
                });
            });
        },

        async loadOrders() {
            try {
                let list = await global.MobileAPI.getOrders({
                    search: this.filters.orderSearch,
                    status: this.filters.orderStatus,
                    payment_status: this.filters.orderPayment
                });
                if (this.filters.orderSort === 'value') {
                    list = [...list].sort((a, b) => Number(b.total_price) - Number(a.total_price));
                }
                this.orders = list;
                this.renderOrders();
            } catch {
                global.MobileUtils.showToast('Erro ao carregar pedidos.', 'danger');
            }
        },

        renderOrders() {
            const listEl = document.getElementById('m-orders-list');
            const countEl = document.getElementById('m-orders-count');
            if (countEl) countEl.textContent = `${this.orders.length} pedido(s)`;
            if (!listEl) return;

            if (!this.orders.length) {
                listEl.innerHTML = `
                    <div class="m-card m-empty">
                        <p class="m-empty-title">Nenhum pedido encontrado</p>
                        <p class="m-empty-desc">Ajuste os filtros ou crie um novo pedido agora mesmo.</p>
                        <button type="button" class="m-btn-primary" id="m-empty-order-btn">+ Novo Pedido</button>
                    </div>
                `;
                document.getElementById('m-empty-order-btn')?.addEventListener('click', () => this.openNewOrderWizard());
                return;
            }

            listEl.innerHTML = this.orders.map(o => {
                const st = STAGES.find(s => s.key === o.status) || STAGES[0];
                const idx = STAGES.findIndex(s => s.key === o.status);
                const nextStage = idx >= 0 && idx < STAGES.length - 1 ? STAGES[idx + 1] : null;
                const sneakers = (o.items || []).map(i => `${global.MobileUtils.escapeHtml(i.brand)} (${global.MobileUtils.escapeHtml(i.color_type)})`).join(', ') || `${o.pair_count} par(es)`;

                return `
                    <article class="m-order-card" data-order-card="${o.id}">
                        <div class="m-order-top">
                            <div>
                                <div class="m-order-id">Pedido #${o.id} • ${global.MobileUtils.formatDate(o.created_at)}</div>
                                <h2 class="m-order-client">${global.MobileUtils.escapeHtml(o.client_name)}</h2>
                            </div>
                            <span class="m-pay-badge ${o.payment_status === 'Pago' ? 'm-pay-pago' : 'm-pay-pendente'}">
                                ${o.payment_status === 'Pago'
                                    ? `<span class="m-inline-icon" aria-hidden="true">${ICONS.check}</span><span>Pago</span>`
                                    : `<span class="m-inline-icon" aria-hidden="true">${ICONS.clock}</span><span>Pendente</span>`}
                            </span>
                        </div>
                        <p class="m-order-items">${sneakers}</p>
                        <div class="m-order-meta">
                            <span class="m-status-badge m-status-${st.cls}">
                                <span class="m-inline-icon" aria-hidden="true">${st.icon}</span>
                                <span>${st.key}</span>
                            </span>
                            <span class="m-order-price sensitive-value">${global.MobileUtils.formatCurrency(o.total_price)}</span>
                        </div>
                        <div class="m-order-actions">
                            <div class="m-order-quick-btns">
                                <button type="button" class="m-btn-secondary m-btn-sm" data-order-details="${o.id}" aria-label="Opções do pedido #${o.id}">Opções</button>
                            </div>
                            ${nextStage ? `
                                <button type="button" class="m-btn-primary m-btn-sm" data-advance-order="${o.id}">
                                    Avançar: ${nextStage.short} →
                                </button>
                            ` : `<span class="m-badge-count">Concluído</span>`}
                        </div>
                    </article>
                `;
            }).join('');

            listEl.querySelectorAll('[data-advance-order]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = Number(btn.getAttribute('data-advance-order'));
                    this.advanceOrder(id);
                });
            });

            listEl.querySelectorAll('[data-order-details]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = Number(btn.getAttribute('data-order-details'));
                    this.openOrderDetailsSheet(id);
                });
            });

            // Swipe horizontal rápido para avançar status (com alternativa por botão sempre presente)
            listEl.querySelectorAll('[data-order-card]').forEach(card => {
                let startX = 0;
                card.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
                card.addEventListener('touchend', (e) => {
                    const dx = e.changedTouches[0].clientX - startX;
                    if (dx > 90) {
                        const id = Number(card.getAttribute('data-order-card'));
                        this.advanceOrder(id);
                    }
                });
            });
        },

        async advanceOrder(id) {
            const order = this.orders.find(o => o.id === id);
            if (!order) return;
            const idx = STAGES.findIndex(s => s.key === order.status);
            if (idx < 0 || idx >= STAGES.length - 1) return;
            const next = STAGES[idx + 1];

            if (next.key === 'Entregue' && order.payment_status !== 'Pago') {
                this.openDeliveryPaymentSheet(order);
                return;
            }

            global.MobileUtils.vibrate(15);
            await global.MobileAPI.updateOrderStatus(id, next.key);
            global.MobileUtils.showToast(`Pedido #${id} movido para ${next.key}`);
            await Promise.all([this.loadOrders(), this.loadDashboard()]);
        },

        // =====================================================================
        // AGENDA (CALENDÁRIO)
        // =====================================================================
        async changeMonth(delta) {
            this.calMonth += delta;
            if (this.calMonth < 1) { this.calMonth = 12; this.calYear -= 1; }
            if (this.calMonth > 12) { this.calMonth = 1; this.calYear += 1; }
            await this.loadCalendar();
        },

        async loadCalendar() {
            const titleEl = document.getElementById('m-cal-title');
            if (titleEl) titleEl.textContent = `${MONTH_NAMES[this.calMonth - 1]} ${this.calYear}`;
            try {
                const res = await global.MobileAPI.getCalendarEvents(this.calYear, this.calMonth);
                this.calEvents = res.events_by_day || {};
                this.renderCalendarGrid();
                await this.selectCalendarDay(this.calSelectedDay);
            } catch {
                this.calEvents = {};
            }
        },

        renderCalendarGrid() {
            const grid = document.getElementById('m-cal-grid');
            if (!grid) return;
            const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
            let html = weekdays.map(w => `<div class="m-cal-weekday">${w}</div>`).join('');

            const firstIdx = new Date(this.calYear, this.calMonth - 1, 1).getDay();
            const totalDays = new Date(this.calYear, this.calMonth, 0).getDate();
            const todayStr = new Date().toISOString().slice(0, 10);

            for (let i = 0; i < firstIdx; i++) {
                html += `<div class="m-cal-day is-other" aria-hidden="true"></div>`;
            }

            for (let d = 1; d <= totalDays; d++) {
                const dayStr = `${this.calYear}-${String(this.calMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                const ev = this.calEvents[dayStr] || { started: [], completed: [], delivered: [] };
                const isToday = dayStr === todayStr;
                const isSelected = dayStr === this.calSelectedDay;
                html += `
                    <button type="button" class="m-cal-day ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}" data-cal-day="${dayStr}" aria-label="Dia ${d}">
                        <span>${d}</span>
                        <span class="m-cal-dots">
                            ${ev.started.length ? '<span class="m-cal-dot" style="background: var(--status-pago);"></span>' : ''}
                            ${ev.completed.length ? '<span class="m-cal-dot" style="background: var(--status-pronto);"></span>' : ''}
                            ${ev.delivered.length ? '<span class="m-cal-dot" style="background: var(--status-secando);"></span>' : ''}
                        </span>
                    </button>
                `;
            }
            grid.innerHTML = html + `
                <div class="m-cal-legend" style="grid-column: 1 / -1;">
                    <span class="m-cal-legend-item"><span class="m-cal-dot" style="background: var(--status-pago);"></span> Iniciado</span>
                    <span class="m-cal-legend-item"><span class="m-cal-dot" style="background: var(--status-pronto);"></span> Pronto</span>
                    <span class="m-cal-legend-item"><span class="m-cal-dot" style="background: var(--status-secando);"></span> Entregue</span>
                </div>
            `;
            grid.querySelectorAll('[data-cal-day]').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.calSelectedDay = btn.getAttribute('data-cal-day');
                    this.renderCalendarGrid();
                    this.selectCalendarDay(this.calSelectedDay);
                });
            });
        },

        async selectCalendarDay(dateStr) {
            const titleEl = document.getElementById('m-cal-day-title');
            if (titleEl) titleEl.textContent = `Movimentações em ${global.MobileUtils.formatDate(dateStr)}`;
            const listEl = document.getElementById('m-cal-day-orders');
            if (!listEl) return;

            const orders = await global.MobileAPI.getCalendarDay(dateStr).catch(() => []);
            if (!orders.length) {
                listEl.innerHTML = `<div class="m-card m-empty"><p class="m-empty-desc">Nenhuma movimentação registrada neste dia.</p></div>`;
                return;
            }
            listEl.innerHTML = orders.map(o => `
                <article class="m-order-card">
                    <div class="m-order-top">
                        <div>
                            <div class="m-order-id">Pedido #${o.id}</div>
                            <h3 class="m-order-client">${global.MobileUtils.escapeHtml(o.client_name)}</h3>
                        </div>
                        <span class="m-order-price sensitive-value">${global.MobileUtils.formatCurrency(o.total_price)}</span>
                    </div>
                    <div class="m-order-items">${o.pair_count} par(es) • ${global.MobileUtils.escapeHtml(o.status)}</div>
                </article>
            `).join('');
        },

        // =====================================================================
        // ADMIN GERAL
        // =====================================================================
        async loadAdmin() {
            const el = document.getElementById('m-admin-content');
            if (!el) return;
            try {
                const data = await global.MobileAPI.getAdminOverview();
                const s = data.summary || {};
                el.innerHTML = `
                    <article class="m-card m-card-compact">
                        <div class="m-kpi-label"><span>Contas na plataforma</span></div>
                        <div class="m-kpi-value">${s.total_users || 0}</div>
                        <p class="m-kpi-meta">${s.total_clients || 0} cliente(s) • ${s.total_orders || 0} pedido(s)</p>
                    </article>
                    <article class="m-card m-card-compact">
                        <div class="m-kpi-label"><span>Receita Global Paga</span></div>
                        <div class="m-kpi-value sensitive-value" style="color: var(--status-pago);">${global.MobileUtils.formatCurrency(s.total_revenue_paid)}</div>
                        <p class="m-kpi-meta sensitive-value">Pendente: ${global.MobileUtils.formatCurrency(s.total_revenue_pending)}</p>
                    </article>
                    <article class="m-card">
                        <h2 class="m-card-title" style="margin-bottom: 12px;">Lojas Cadastradas</h2>
                        <div class="m-list">
                            ${(data.tenants || []).map(t => `
                                <div style="padding-bottom: 10px; border-bottom: 1px solid var(--border-subtle);">
                                    <strong>${global.MobileUtils.escapeHtml(t.full_name)}</strong>
                                    <div class="m-kpi-meta">${t.clients_count} clientes • ${t.orders_count} pedidos</div>
                                </div>
                            `).join('') || '<p class="m-kpi-meta">Nenhuma loja encontrada.</p>'}
                        </div>
                    </article>
                `;
            } catch (err) {
                el.innerHTML = `<div class="m-card m-empty"><p class="m-empty-desc">${global.MobileUtils.escapeHtml(err.message)}</p></div>`;
            }
        },

        // =====================================================================
        // BOTTOM SHEETS (Mais, Filtros, Novo Pedido Wizard, Cliente, Detalhes)
        // =====================================================================
        openSheet(title, bodyHtml, footerHtml = '') {
            const backdrop = document.getElementById('m-sheet-backdrop');
            const titleEl = document.getElementById('m-sheet-title');
            const bodyEl = document.getElementById('m-sheet-body');
            const footerEl = document.getElementById('m-sheet-footer');
            if (!backdrop || !bodyEl) return;

            titleEl.textContent = title;
            bodyEl.innerHTML = bodyHtml;
            if (footerHtml) {
                footerEl.innerHTML = footerHtml;
                footerEl.hidden = false;
            } else {
                footerEl.innerHTML = '';
                footerEl.hidden = true;
            }
            backdrop.hidden = false;
            backdrop.classList.add('active');
            document.getElementById('m-sheet-close')?.focus();
        },

        closeSheet() {
            const backdrop = document.getElementById('m-sheet-backdrop');
            if (!backdrop) return;
            backdrop.classList.remove('active');
            backdrop.hidden = true;
        },

        openMoreSheet() {
            const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
            const isAdmin = global.MobileAPI.profile?.role === 'admin' || global.MobileAPI.demoMode;
            this.openSheet('Mais opções', `
                <div class="m-menu-list">
                    <button type="button" class="m-menu-item" id="m-more-theme">
                        <span>Alternar Tema (${isDark ? 'Escuro' : 'Claro'})</span>
                        <span class="m-menu-icon" aria-hidden="true">${isDark ? ICONS.sun : ICONS.moon}</span>
                    </button>
                    <button type="button" class="m-menu-item" id="m-more-services">
                        <span>Gerenciar Serviços &amp; Preços</span>
                        <span class="m-menu-icon" aria-hidden="true">${ICONS.tag}</span>
                    </button>
                    <button type="button" class="m-menu-item" id="m-more-profile">
                        <span>Perfil &amp; Chave PIX</span>
                        <span class="m-menu-icon" aria-hidden="true">${ICONS.user}</span>
                    </button>
                    ${isAdmin ? `
                        <button type="button" class="m-menu-item" id="m-more-admin">
                            <span>Admin Geral</span>
                            <span class="m-menu-icon" aria-hidden="true">${ICONS.shield}</span>
                        </button>
                    ` : ''}
                    <button type="button" class="m-menu-item m-menu-danger" id="m-more-logout">
                        <span>Sair da conta</span>
                        <span class="m-menu-icon" aria-hidden="true">${ICONS.logout}</span>
                    </button>
                </div>
            `);

            document.getElementById('m-more-theme')?.addEventListener('click', () => {
                const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
                this.applyTheme(next);
                this.closeSheet();
            });
            document.getElementById('m-more-services')?.addEventListener('click', () => {
                this.openProductsSheet();
            });
            document.getElementById('m-more-profile')?.addEventListener('click', () => {
                this.openProfileSheet();
            });
            document.getElementById('m-more-admin')?.addEventListener('click', () => {
                this.closeSheet();
                this.navigate('view-admin');
                this.loadAdmin();
            });
            document.getElementById('m-more-logout')?.addEventListener('click', async () => {
                this.closeSheet();
                await global.MobileAPI.logout();
                if (!global.MobileAPI.demoMode) this.showAuthGate();
            });
        },

        openProfileSheet() {
            const p = global.MobileAPI.profile || {};
            this.openSheet('Perfil & Chave PIX', `
                <div class="m-field">
                    <label class="m-label" for="m-prof-name">Estabelecimento</label>
                    <input type="text" id="m-prof-name" class="m-input" value="${global.MobileUtils.escapeHtml(p.full_name || '')}">
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-prof-pix">Chave PIX</label>
                    <input type="text" id="m-prof-pix" class="m-input" value="${global.MobileUtils.escapeHtml(p.pix_key || '')}">
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-prof-holder">Titular da Conta</label>
                    <input type="text" id="m-prof-holder" class="m-input" value="${global.MobileUtils.escapeHtml(p.pix_holder || '')}">
                </div>
            `, `
                <button type="button" class="m-btn-secondary" style="flex:1" onclick="BrilliantMobile.closeSheet()">Cancelar</button>
                <button type="button" class="m-btn-primary" style="flex:1" id="m-prof-save">Salvar</button>
            `);

            document.getElementById('m-prof-save')?.addEventListener('click', async () => {
                await global.MobileAPI.updateProfile({
                    full_name: document.getElementById('m-prof-name').value.trim(),
                    pix_key: document.getElementById('m-prof-pix').value.trim(),
                    pix_holder: document.getElementById('m-prof-holder').value.trim()
                });
                this.closeSheet();
                global.MobileUtils.showToast('Perfil atualizado!');
            });
        },

        openOrderFiltersSheet() {
            this.openSheet('Filtrar & Ordenar', `
                <div class="m-field">
                    <span class="m-label">Pagamento</span>
                    <div class="m-segmented" style="grid-template-columns: repeat(3, 1fr);">
                        <button type="button" class="m-seg-btn ${this.filters.orderPayment === '' ? 'active' : ''}" data-fpay="">Todos</button>
                        <button type="button" class="m-seg-btn ${this.filters.orderPayment === 'Pendente' ? 'active' : ''}" data-fpay="Pendente">Pendente</button>
                        <button type="button" class="m-seg-btn ${this.filters.orderPayment === 'Pago' ? 'active' : ''}" data-fpay="Pago">Pago</button>
                    </div>
                </div>
                <div class="m-field">
                    <span class="m-label">Ordenar por</span>
                    <div class="m-segmented">
                        <button type="button" class="m-seg-btn ${this.filters.orderSort === 'recent' ? 'active' : ''}" data-fsort="recent">Mais recentes</button>
                        <button type="button" class="m-seg-btn ${this.filters.orderSort === 'value' ? 'active' : ''}" data-fsort="value">Maior valor</button>
                    </div>
                </div>
            `, `
                <button type="button" class="m-btn-secondary" style="flex:1" id="m-f-clear">Limpar</button>
                <button type="button" class="m-btn-primary" style="flex:1" id="m-f-apply">Aplicar</button>
            `);

            document.querySelectorAll('[data-fpay]').forEach(b => b.addEventListener('click', () => {
                document.querySelectorAll('[data-fpay]').forEach(x => x.classList.remove('active'));
                b.classList.add('active');
                this.filters.orderPayment = b.getAttribute('data-fpay');
            }));
            document.querySelectorAll('[data-fsort]').forEach(b => b.addEventListener('click', () => {
                document.querySelectorAll('[data-fsort]').forEach(x => x.classList.remove('active'));
                b.classList.add('active');
                this.filters.orderSort = b.getAttribute('data-fsort');
            }));
            document.getElementById('m-f-clear')?.addEventListener('click', () => {
                this.filters.orderPayment = '';
                this.filters.orderSort = 'recent';
                this.closeSheet();
                this.loadOrders();
            });
            document.getElementById('m-f-apply')?.addEventListener('click', () => {
                this.closeSheet();
                this.loadOrders();
            });
        },

        openDeliveryPaymentSheet(order) {
            this.openSheet('Confirmar Pagamento', `
                <p style="color: var(--text-secondary);">Para concluir a entrega do pedido <strong>#${order.id}</strong>, confirme o recebimento de:</p>
                <div class="m-kpi-hero-value" style="font-size: 1.8rem; color: var(--status-pago);">${global.MobileUtils.formatCurrency(order.total_price)}</div>
                <button type="button" class="m-btn-primary m-btn-block" id="m-deliv-pix">Recebido via PIX → Entregar</button>
                <button type="button" class="m-btn-secondary m-btn-block" id="m-deliv-cash">Recebido em Dinheiro → Entregar</button>
            `);
            const finish = async (method) => {
                await global.MobileAPI.updateOrderPayment(order.id, 'Pago', method);
                await global.MobileAPI.updateOrderStatus(order.id, 'Entregue');
                this.closeSheet();
                global.MobileUtils.showToast(`Pedido #${order.id} pago e entregue!`);
                await Promise.all([this.loadOrders(), this.loadDashboard()]);
            };
            document.getElementById('m-deliv-pix')?.addEventListener('click', () => finish('PIX'));
            document.getElementById('m-deliv-cash')?.addEventListener('click', () => finish('Dinheiro físico'));
        },

        openOrderDetailsSheet(id) {
            const order = this.orders.find(o => o.id === id);
            if (!order) return;
            const idx = STAGES.findIndex(s => s.key === order.status);
            const prevStage = idx > 0 ? STAGES[idx - 1] : null;

            this.openSheet(`Pedido #${order.id}`, `
                <div>
                    <strong>${global.MobileUtils.escapeHtml(order.client_name)}</strong>
                    <div class="m-kpi-meta">${order.pair_count} par(es) • ${global.MobileUtils.formatCurrency(order.total_price)} (${order.payment_status})</div>
                </div>
                <div class="m-menu-list">
                    <button type="button" class="m-menu-item" id="m-ord-wa">
                        <span>Notificar WhatsApp &amp; PIX</span>
                        <span class="m-menu-icon" aria-hidden="true">${ICONS.message}</span>
                    </button>
                    <button type="button" class="m-menu-item" id="m-ord-audit">
                        <span>Editar Pedido &amp; Datas</span>
                        <span class="m-menu-icon" aria-hidden="true">${ICONS.edit}</span>
                    </button>
                    ${prevStage ? `
                        <button type="button" class="m-menu-item" id="m-ord-retreat">
                            <span>Voltar para ${prevStage.short}</span>
                            <span class="m-menu-icon" aria-hidden="true">${ICONS.arrowLeft}</span>
                        </button>
                    ` : ''}
                    <button type="button" class="m-menu-item" id="m-ord-toggle-pay">
                        <span>Marcar como ${order.payment_status === 'Pago' ? 'Pendente' : 'Pago'}</span>
                        <span class="m-menu-icon" aria-hidden="true">${ICONS.creditCard}</span>
                    </button>
                    <button type="button" class="m-menu-item m-menu-danger" id="m-ord-del">
                        <span>Excluir Pedido</span>
                        <span class="m-menu-icon" aria-hidden="true">${ICONS.trash}</span>
                    </button>
                </div>
            `);

            document.getElementById('m-ord-wa')?.addEventListener('click', () => this.openWhatsAppSheet(order));
            document.getElementById('m-ord-audit')?.addEventListener('click', () => this.openAuditSheet(order));
            document.getElementById('m-ord-retreat')?.addEventListener('click', async () => {
                if (!prevStage) return;
                await global.MobileAPI.updateOrderStatus(order.id, prevStage.key);
                this.closeSheet();
                global.MobileUtils.showToast(`Pedido #${order.id} voltou para ${prevStage.key}.`);
                await Promise.all([this.loadOrders(), this.loadDashboard()]);
            });

            document.getElementById('m-ord-toggle-pay')?.addEventListener('click', async () => {
                const nextPay = order.payment_status === 'Pago' ? 'Pendente' : 'Pago';
                await global.MobileAPI.updateOrderPayment(order.id, nextPay, order.payment_method || 'PIX');
                this.closeSheet();
                global.MobileUtils.showToast(`Pagamento atualizado para ${nextPay}.`);
                await Promise.all([this.loadOrders(), this.loadDashboard()]);
            });

            document.getElementById('m-ord-del')?.addEventListener('click', async () => {
                await global.MobileAPI.deleteOrder(order.id);
                this.closeSheet();
                global.MobileUtils.showToast('Pedido excluído.');
                await Promise.all([this.loadOrders(), this.loadDashboard()]);
            });
        },

        async openWhatsAppSheet(order) {
            const info = await global.MobileAPI.getWhatsAppInfo(order.id).catch(() => ({
                client_phone: order.client_phone,
                message: `Olá ${order.client_name}! Seu pedido #${order.id} na Brilliant está no status: ${order.status}.`
            }));
            const rawDigits = String(info.formatted_phone || info.client_phone || info.phone || order.client_phone || '').replace(/\D/g, '');
            const fullPhone = rawDigits.startsWith('55') ? rawDigits : `55${rawDigits}`;
            const pixKey = info.pix_key || global.MobileAPI.profile?.pix_key || '67998570731';

            this.openSheet(`WhatsApp — #${order.id}`, `
                <div class="m-whatsapp-box" id="m-wa-preview">${global.MobileUtils.escapeHtml(info.message)}</div>
                <button type="button" class="m-btn-secondary m-btn-block" id="m-wa-copy-pix">Copiar Chave PIX (${global.MobileUtils.escapeHtml(pixKey)})</button>
                <button type="button" class="m-btn-secondary m-btn-block" id="m-wa-copy-msg">Copiar Mensagem</button>
                <a class="m-btn-primary m-btn-block" style="text-decoration:none; background:#1caa50; color:#fff;" href="https://api.whatsapp.com/send?phone=${encodeURIComponent(fullPhone)}&text=${encodeURIComponent(info.message)}" target="_blank" rel="noopener noreferrer">Abrir no WhatsApp</a>
            `);

            document.getElementById('m-wa-copy-pix')?.addEventListener('click', () => {
                navigator.clipboard?.writeText(pixKey).catch(() => {});
                global.MobileUtils.showToast('Chave PIX copiada!');
            });
            document.getElementById('m-wa-copy-msg')?.addEventListener('click', () => {
                navigator.clipboard?.writeText(info.message).catch(() => {});
                global.MobileUtils.showToast('Mensagem copiada!');
            });
        },

        openAuditSheet(order) {
            let selectedStatus = order.status;
            const dateVal = (order.created_at || '').split(' ')[0] || new Date().toISOString().slice(0, 10);
            this.openSheet(`Editar Pedido #${order.id}`, `
                <div class="m-field">
                    <span class="m-label">Status na Produção</span>
                    <div class="m-chip-group" id="m-aud-stages">
                        ${STAGES.map(st => `
                            <button type="button" class="m-chip ${selectedStatus === st.key ? 'active' : ''}" data-aud-stage="${st.key}">
                                <span>${st.icon} ${st.short}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-aud-date">Data de Entrada</label>
                    <input type="date" id="m-aud-date" class="m-input" value="${dateVal}">
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-aud-notes">Observações</label>
                    <input type="text" id="m-aud-notes" class="m-input" value="${global.MobileUtils.escapeHtml(order.notes || '')}">
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-aud-reason">Motivo da alteração</label>
                    <input type="text" id="m-aud-reason" class="m-input" placeholder="Ex: Ajuste de status/data" value="Atualização mobile">
                </div>
            `, `
                <button type="button" class="m-btn-secondary" style="flex:1" onclick="BrilliantMobile.closeSheet()">Cancelar</button>
                <button type="button" class="m-btn-primary" style="flex:1" id="m-aud-save">Salvar</button>
            `);

            document.querySelectorAll('[data-aud-stage]').forEach(btn => {
                btn.addEventListener('click', () => {
                    selectedStatus = btn.getAttribute('data-aud-stage');
                    document.querySelectorAll('[data-aud-stage]').forEach(b => b.classList.toggle('active', b === btn));
                });
            });

            document.getElementById('m-aud-save')?.addEventListener('click', async () => {
                const newDate = document.getElementById('m-aud-date').value;
                await global.MobileAPI.updateOrderAudit(order.id, {
                    status: selectedStatus,
                    created_at: newDate ? `${newDate} 09:00:00` : order.created_at,
                    notes: document.getElementById('m-aud-notes').value.trim(),
                    reason: document.getElementById('m-aud-reason').value.trim() || 'Atualização mobile'
                });
                this.closeSheet();
                global.MobileUtils.showToast(`Pedido #${order.id} atualizado!`);
                await Promise.all([this.loadOrders(), this.loadDashboard()]);
            });
        },

        async openClientHistorySheet(clientId) {
            const data = await global.MobileAPI.getClient(clientId).catch(() => null);
            if (!data) {
                global.MobileUtils.showToast('Erro ao carregar histórico.', 'danger');
                return;
            }
            const orders = data.orders || [];
            this.openSheet(`Histórico — ${data.name}`, `
                <div class="m-card m-card-compact" style="display:flex; justify-content:space-between;">
                    <span>Total Gasto</span>
                    <strong style="color:var(--status-pago);" class="sensitive-value">${global.MobileUtils.formatCurrency(data.total_spent)}</strong>
                </div>
                <div class="m-list">
                    ${orders.map(o => `
                        <div class="m-card m-card-compact">
                            <div style="display:flex; justify-content:space-between;">
                                <strong>Pedido #${o.id}</strong>
                                <strong class="sensitive-value">${global.MobileUtils.formatCurrency(o.total_price)}</strong>
                            </div>
                            <div class="m-kpi-meta">${global.MobileUtils.formatDate(o.created_at)} • ${global.MobileUtils.escapeHtml(o.status)}</div>
                        </div>
                    `).join('') || '<p class="m-kpi-meta">Nenhum pedido registrado para este cliente.</p>'}
                </div>
            `);
        },

        openProductsSheet() {
            this.openSheet('Serviços & Preços', `
                <div class="m-list">
                    ${this.products.map(p => `
                        <div class="m-card m-card-compact" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                            <div>
                                <strong>${global.MobileUtils.escapeHtml(p.name)}</strong>
                                <div class="m-kpi-meta">${global.MobileUtils.formatCurrency(p.price)} • Promo ${p.promo_min_qty || 2}+: ${global.MobileUtils.formatCurrency(p.promo_price || p.price)}</div>
                            </div>
                            <button type="button" class="m-btn-danger m-btn-sm" data-del-prod="${p.id}">Excluir</button>
                        </div>
                    `).join('')}
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-prod-name">Novo serviço *</label>
                    <input type="text" id="m-prod-name" class="m-input" placeholder="Ex: Hidratação de Couro">
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                    <div class="m-field">
                        <label class="m-label" for="m-prod-price">Preço (R$) *</label>
                        <input type="text" inputmode="decimal" id="m-prod-price" class="m-input" placeholder="35,00">
                    </div>
                    <div class="m-field">
                        <label class="m-label" for="m-prod-promo">Promo 2+ (R$)</label>
                        <input type="text" inputmode="decimal" id="m-prod-promo" class="m-input" placeholder="30,00">
                    </div>
                </div>
            `, `
                <button type="button" class="m-btn-secondary" style="flex:1" onclick="BrilliantMobile.closeSheet()">Fechar</button>
                <button type="button" class="m-btn-primary" style="flex:1" id="m-prod-add">Adicionar</button>
            `);

            document.querySelectorAll('[data-del-prod]').forEach(b => {
                b.addEventListener('click', async () => {
                    await global.MobileAPI.deleteProduct(Number(b.getAttribute('data-del-prod')));
                    await this.loadProducts();
                    this.openProductsSheet();
                });
            });

            document.getElementById('m-prod-add')?.addEventListener('click', async () => {
                const name = document.getElementById('m-prod-name').value.trim();
                const price = parseFloat(document.getElementById('m-prod-price').value.replace(',', '.'));
                const promo = parseFloat(document.getElementById('m-prod-promo').value.replace(',', '.'));
                if (!name || isNaN(price)) {
                    global.MobileUtils.showToast('Informe nome e preço válido.', 'warning');
                    return;
                }
                await global.MobileAPI.createProduct({
                    name,
                    price,
                    promo_min_qty: 2,
                    promo_price: isNaN(promo) ? price : promo
                });
                await this.loadProducts();
                global.MobileUtils.showToast('Serviço adicionado!');
                this.openProductsSheet();
            });
        },

        openClientSheet(client = null) {
            this.openSheet(client ? 'Editar Cliente' : 'Novo Cliente', `
                <div class="m-field">
                    <label class="m-label" for="m-cl-name">Nome completo *</label>
                    <input type="text" id="m-cl-name" class="m-input" autocomplete="name" autocapitalize="words" value="${global.MobileUtils.escapeHtml(client?.name || '')}" required>
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-cl-phone">WhatsApp com DDD *</label>
                    <input type="tel" inputmode="tel" id="m-cl-phone" class="m-input" autocomplete="tel" placeholder="(67) 99999-9999" value="${global.MobileUtils.formatPhone(client?.phone || '')}" required>
                </div>
                <div id="m-cl-err" class="m-error-text" hidden></div>
            `, `
                <button type="button" class="m-btn-secondary" style="flex:1" onclick="BrilliantMobile.closeSheet()">Cancelar</button>
                <button type="button" class="m-btn-primary" style="flex:1" id="m-cl-save">Salvar</button>
            `);

            const phoneEl = document.getElementById('m-cl-phone');
            phoneEl?.addEventListener('input', (e) => {
                e.target.value = global.MobileUtils.maskPhoneInput(e.target.value);
            });

            document.getElementById('m-cl-save')?.addEventListener('click', async () => {
                const name = document.getElementById('m-cl-name').value.trim();
                const phone = document.getElementById('m-cl-phone').value.replace(/\D/g, '');
                const errEl = document.getElementById('m-cl-err');
                if (name.length < 2 || phone.length < 10) {
                    errEl.textContent = 'Informe nome e WhatsApp válido com DDD.';
                    errEl.hidden = false;
                    return;
                }
                if (client) await global.MobileAPI.updateClient(client.id, { name, phone });
                else await global.MobileAPI.createClient({ name, phone });
                this.closeSheet();
                global.MobileUtils.showToast('Cliente salvo!');
                await this.loadClients();
            });
        },

        // =====================================================================
        // WIZARD DE NOVO PEDIDO (3 Etapas Curtas)
        // =====================================================================
        openNewOrderWizard() {
            const firstProd = this.products[0] || { id: 1, name: 'Limpeza Completa', price: 35 };
            this.wizard = {
                step: 1,
                clientMode: this.clients.length ? 'existing' : 'new',
                selectedClientId: this.clients[0]?.id || '',
                newClientName: '',
                newClientPhone: '',
                items: [{ brand: '', color_type: 'Branco', product_id: firstProd.id, service_name: firstProd.name, details: '' }],
                paymentMethod: 'PIX',
                paymentStatus: 'Pendente',
                notes: ''
            };
            this.renderWizardStep();
        },

        calcWizardTotal() {
            const prods = this.products.length ? this.products : [{ id: 1, price: 35, promo_min_qty: 2, promo_price: 30 }];
            const counts = {};
            this.wizard.items.forEach(it => { counts[it.product_id] = (counts[it.product_id] || 0) + 1; });
            let total = 0;
            Object.entries(counts).forEach(([pid, qty]) => {
                const p = prods.find(x => String(x.id) === String(pid)) || prods[0];
                const unit = (p.promo_min_qty && qty >= p.promo_min_qty && p.promo_price) ? p.promo_price : p.price;
                total += unit * qty;
            });
            return total;
        },

        renderWizardStep() {
            const w = this.wizard;
            const stepsBar = `
                <div class="m-wizard-steps" aria-label="Etapa ${w.step} de 3">
                    <div class="m-wizard-step ${w.step >= 1 ? 'active' : ''}"></div>
                    <div class="m-wizard-step ${w.step >= 2 ? 'active' : ''}"></div>
                    <div class="m-wizard-step ${w.step >= 3 ? 'active' : ''}"></div>
                </div>
            `;

            if (w.step === 1) {
                this.openSheet('Novo Pedido (1/3) — Cliente', `
                    ${stepsBar}
                    <div class="m-segmented">
                        <button type="button" class="m-seg-btn ${w.clientMode === 'existing' ? 'active' : ''}" id="m-wiz-c-exist">Cadastrado</button>
                        <button type="button" class="m-seg-btn ${w.clientMode === 'new' ? 'active' : ''}" id="m-wiz-c-new">+ Novo Cliente</button>
                    </div>
                    ${w.clientMode === 'existing' ? `
                        <div class="m-field">
                            <label class="m-label" for="m-wiz-c-search">Buscar cliente</label>
                            <input type="search" id="m-wiz-c-search" class="m-input" placeholder="Digite nome ou telefone...">
                            <div class="m-autocomplete-list" id="m-wiz-c-list"></div>
                        </div>
                    ` : `
                        <div class="m-field">
                            <label class="m-label" for="m-wiz-nc-name">Nome Completo *</label>
                            <input type="text" id="m-wiz-nc-name" class="m-input" autocomplete="name" value="${global.MobileUtils.escapeHtml(w.newClientName)}">
                        </div>
                        <div class="m-field">
                            <label class="m-label" for="m-wiz-nc-phone">WhatsApp com DDD *</label>
                            <input type="tel" inputmode="tel" id="m-wiz-nc-phone" class="m-input" autocomplete="tel" placeholder="(67) 99999-9999" value="${global.MobileUtils.escapeHtml(w.newClientPhone)}">
                        </div>
                    `}
                    <div id="m-wiz-err" class="m-error-text" hidden></div>
                `, `
                    <button type="button" class="m-btn-secondary" style="flex:1" onclick="BrilliantMobile.closeSheet()">Cancelar</button>
                    <button type="button" class="m-btn-primary" style="flex:1" id="m-wiz-next-1">Próximo →</button>
                `);

                document.getElementById('m-wiz-c-exist')?.addEventListener('click', () => { w.clientMode = 'existing'; this.renderWizardStep(); });
                document.getElementById('m-wiz-c-new')?.addEventListener('click', () => { w.clientMode = 'new'; this.renderWizardStep(); });

                const renderAuto = (q = '') => {
                    const list = document.getElementById('m-wiz-c-list');
                    if (!list) return;
                    const filtered = this.clients.filter(c => c.name.toLowerCase().includes(q.toLowerCase()) || String(c.phone).includes(q));
                    list.innerHTML = filtered.slice(0, 6).map(c => `
                        <button type="button" class="m-autocomplete-item ${String(w.selectedClientId) === String(c.id) ? 'selected' : ''}" data-pick-client="${c.id}">
                            <span><strong>${global.MobileUtils.escapeHtml(c.name)}</strong></span>
                            <span class="m-kpi-meta">${global.MobileUtils.formatPhone(c.phone)}</span>
                        </button>
                    `).join('') || '<p class="m-kpi-meta">Nenhum cliente encontrado.</p>';
                    list.querySelectorAll('[data-pick-client]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            w.selectedClientId = btn.getAttribute('data-pick-client');
                            renderAuto(document.getElementById('m-wiz-c-search')?.value || '');
                        });
                    });
                };
                renderAuto();
                document.getElementById('m-wiz-c-search')?.addEventListener('input', (e) => renderAuto(e.target.value));
                document.getElementById('m-wiz-nc-phone')?.addEventListener('input', (e) => {
                    e.target.value = global.MobileUtils.maskPhoneInput(e.target.value);
                });

                document.getElementById('m-wiz-next-1')?.addEventListener('click', () => {
                    const err = document.getElementById('m-wiz-err');
                    if (w.clientMode === 'new') {
                        w.newClientName = document.getElementById('m-wiz-nc-name').value.trim();
                        w.newClientPhone = document.getElementById('m-wiz-nc-phone').value;
                        if (w.newClientName.length < 2 || w.newClientPhone.replace(/\D/g, '').length < 10) {
                            err.textContent = 'Informe nome e WhatsApp válido.';
                            err.hidden = false;
                            return;
                        }
                    } else if (!w.selectedClientId) {
                        err.textContent = 'Selecione um cliente.';
                        err.hidden = false;
                        return;
                    }
                    w.step = 2;
                    this.renderWizardStep();
                });
                return;
            }

            if (w.step === 2) {
                const prods = this.products.length ? this.products : [{ id: 1, name: 'Limpeza Completa', price: 35 }];
                this.openSheet('Novo Pedido (2/3) — Tênis', `
                    ${stepsBar}
                    <div class="m-list" id="m-wiz-items">
                        ${w.items.map((it, idx) => `
                            <div class="m-card m-card-compact" data-wiz-idx="${idx}">
                                <div class="m-card-header" style="margin-bottom: 8px;">
                                    <strong>Par #${idx + 1}</strong>
                                    ${w.items.length > 1 ? `<button type="button" class="m-btn-danger m-btn-sm" data-wiz-rem="${idx}">Remover</button>` : ''}
                                </div>
                                <div class="m-field" style="margin-bottom: 8px;">
                                    <label class="m-label">Marca / Modelo *</label>
                                    <input type="text" class="m-input m-wiz-brand" placeholder="Ex: Nike Air Force 1" value="${global.MobileUtils.escapeHtml(it.brand)}">
                                </div>
                                <div class="m-field" style="margin-bottom: 8px;">
                                    <span class="m-label">Cor Principal</span>
                                    <div class="m-segmented">
                                        <button type="button" class="m-seg-btn ${it.color_type === 'Branco' ? 'active' : ''}" data-wiz-color="Branco">Branco</button>
                                        <button type="button" class="m-seg-btn ${it.color_type === 'Colorido' ? 'active' : ''}" data-wiz-color="Colorido">Colorido</button>
                                    </div>
                                </div>
                                <div class="m-field">
                                    <span class="m-label">Serviço</span>
                                    <div class="m-chip-group">
                                        ${prods.map(p => `
                                            <button type="button" class="m-chip ${String(p.id) === String(it.product_id) ? 'active' : ''}" data-wiz-prod="${p.id}">
                                                <span>${global.MobileUtils.escapeHtml(p.name)}</span>
                                                <span>${global.MobileUtils.formatCurrency(p.price)}</span>
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <button type="button" class="m-btn-secondary m-btn-block" id="m-wiz-add-pair">+ Adicionar outro par</button>
                    <div class="m-card m-card-compact" style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="m-label">Total estimado</span>
                        <strong id="m-wiz-total" style="font-size: 1.25rem; color: var(--status-pago);">${global.MobileUtils.formatCurrency(this.calcWizardTotal())}</strong>
                    </div>
                    <div id="m-wiz-err-2" class="m-error-text" hidden></div>
                `, `
                    <button type="button" class="m-btn-secondary" style="flex:1" id="m-wiz-back-2">← Voltar</button>
                    <button type="button" class="m-btn-primary" style="flex:1" id="m-wiz-next-2">Próximo →</button>
                `);

                const syncDom = () => {
                    document.querySelectorAll('[data-wiz-idx]').forEach((card, idx) => {
                        w.items[idx].brand = card.querySelector('.m-wiz-brand').value;
                    });
                    const totEl = document.getElementById('m-wiz-total');
                    if (totEl) totEl.textContent = global.MobileUtils.formatCurrency(this.calcWizardTotal());
                };

                document.querySelectorAll('.m-wiz-brand').forEach(el => el.addEventListener('input', syncDom));
                document.querySelectorAll('[data-wiz-prod]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        syncDom();
                        const card = btn.closest('[data-wiz-idx]');
                        const idx = Number(card.getAttribute('data-wiz-idx'));
                        const pid = Number(btn.getAttribute('data-wiz-prod'));
                        const prod = prods.find(p => p.id === pid);
                        w.items[idx].product_id = pid;
                        if (prod) w.items[idx].service_name = prod.name;
                        this.renderWizardStep();
                    });
                });
                document.querySelectorAll('[data-wiz-color]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const card = btn.closest('[data-wiz-idx]');
                        const idx = Number(card.getAttribute('data-wiz-idx'));
                        w.items[idx].color_type = btn.getAttribute('data-wiz-color');
                        syncDom();
                        this.renderWizardStep();
                    });
                });
                document.querySelectorAll('[data-wiz-rem]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        syncDom();
                        w.items.splice(Number(btn.getAttribute('data-wiz-rem')), 1);
                        this.renderWizardStep();
                    });
                });
                document.getElementById('m-wiz-add-pair')?.addEventListener('click', () => {
                    syncDom();
                    w.items.push({ brand: '', color_type: 'Branco', product_id: prods[0].id, service_name: prods[0].name, details: '' });
                    this.renderWizardStep();
                });
                document.getElementById('m-wiz-back-2')?.addEventListener('click', () => { syncDom(); w.step = 1; this.renderWizardStep(); });
                document.getElementById('m-wiz-next-2')?.addEventListener('click', () => {
                    syncDom();
                    if (w.items.some(it => !it.brand.trim())) {
                        const err = document.getElementById('m-wiz-err-2');
                        err.textContent = 'Informe a marca de todos os pares.';
                        err.hidden = false;
                        return;
                    }
                    w.step = 3;
                    this.renderWizardStep();
                });
                return;
            }

            // Etapa 3: Pagamento & Confirmação
            this.openSheet('Novo Pedido (3/3) — Pagamento', `
                ${stepsBar}
                <div class="m-field">
                    <span class="m-label">Forma de Pagamento</span>
                    <div class="m-segmented">
                        <button type="button" class="m-seg-btn ${w.paymentMethod === 'PIX' ? 'active' : ''}" data-wpm="PIX">PIX</button>
                        <button type="button" class="m-seg-btn ${w.paymentMethod === 'Dinheiro físico' ? 'active' : ''}" data-wpm="Dinheiro físico">Dinheiro</button>
                    </div>
                </div>
                <div class="m-field">
                    <span class="m-label">Status do Pagamento</span>
                    <div class="m-segmented">
                        <button type="button" class="m-seg-btn ${w.paymentStatus === 'Pendente' ? 'active' : ''}" data-wps="Pendente">Pendente</button>
                        <button type="button" class="m-seg-btn ${w.paymentStatus === 'Pago' ? 'active' : ''}" data-wps="Pago">Pago</button>
                    </div>
                </div>
                <div class="m-field">
                    <label class="m-label" for="m-wiz-notes">Observações (opcional)</label>
                    <input type="text" id="m-wiz-notes" class="m-input" placeholder="Ex: Cuidado especial com camurça" value="${global.MobileUtils.escapeHtml(w.notes)}">
                </div>
                <div class="m-card m-card-compact" style="display:flex; justify-content:space-between; align-items:center;">
                    <span>Total do Pedido (${w.items.length} par/es)</span>
                    <strong style="font-size: 1.3rem; color: var(--status-pago);">${global.MobileUtils.formatCurrency(this.calcWizardTotal())}</strong>
                </div>
            `, `
                <button type="button" class="m-btn-secondary" style="flex:1" id="m-wiz-back-3">← Voltar</button>
                <button type="button" class="m-btn-primary" style="flex:1" id="m-wiz-submit">Criar Pedido</button>
            `);

            document.querySelectorAll('[data-wpm]').forEach(b => b.addEventListener('click', () => { w.paymentMethod = b.getAttribute('data-wpm'); this.renderWizardStep(); }));
            document.querySelectorAll('[data-wps]').forEach(b => b.addEventListener('click', () => { w.paymentStatus = b.getAttribute('data-wps'); this.renderWizardStep(); }));
            document.getElementById('m-wiz-back-3')?.addEventListener('click', () => {
                w.notes = document.getElementById('m-wiz-notes')?.value || '';
                w.step = 2;
                this.renderWizardStep();
            });
            document.getElementById('m-wiz-submit')?.addEventListener('click', async () => {
                w.notes = document.getElementById('m-wiz-notes')?.value.trim() || '';
                const btn = document.getElementById('m-wiz-submit');
                btn.disabled = true;
                try {
                    let clientId = w.selectedClientId;
                    if (w.clientMode === 'new') {
                        const created = await global.MobileAPI.createClient({
                            name: w.newClientName,
                            phone: w.newClientPhone.replace(/\D/g, '')
                        });
                        clientId = created.id;
                    }
                    await global.MobileAPI.createOrder({
                        client_id: Number(clientId),
                        items: w.items,
                        payment_method: w.paymentMethod,
                        payment_status: w.paymentStatus,
                        notes: w.notes,
                        total_price: this.calcWizardTotal()
                    });
                    global.MobileUtils.vibrate(20);
                    this.closeSheet();
                    global.MobileUtils.showToast('Pedido criado com sucesso!');
                    await this.loadAllData();
                } catch (err) {
                    global.MobileUtils.showToast(err.message || 'Erro ao criar pedido.', 'danger');
                    btn.disabled = false;
                }
            });
        }
    };

    global.BrilliantMobile = App;
    document.addEventListener('DOMContentLoaded', () => App.init());
})(window);
