/**
 * auth.js - Autenticação Supabase Auth & Perfil PIX
 * Sistema Brilliant - Dark Mode Premium & Pill UI
 */

const SUPABASE_URL = 'https://uzfnubvpczhhkyeemhvl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_khLadFToFvuN7ovZNE54FQ_s-s3Ktyc';

const Auth = {
    client: null,
    session: null,
    mode: 'login', // 'login' | 'signup'
    _modulesBootstrapped: false,
    _bootstrapPromise: null,

    async init() {
        if (!window.supabase || !window.supabase.createClient) {
            console.error('Supabase JS SDK não carregado.');
            return false;
        }

        this.client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        this.bindEvents();

        const { data } = await this.client.auth.getSession();
        this.session = data?.session || null;

        this.client.auth.onAuthStateChange(async (_event, newSession) => {
            this.session = newSession;
            if (newSession) {
                this.showApp();
                await this.bootstrapAppModules();
            } else {
                this.showAuthGate();
            }
        });

        if (this.session) {
            this.showApp();
            await this.bootstrapAppModules();
            return true;
        } else {
            this.showAuthGate();
            return false;
        }
    },

    getAccessToken() {
        return this.session?.access_token || null;
    },

    bindEvents() {
        const tabLogin = document.getElementById('auth-tab-login');
        const tabSignup = document.getElementById('auth-tab-signup');
        const form = document.getElementById('auth-form');
        const togglePass = document.getElementById('auth-toggle-pass');
        const profileForm = document.getElementById('profile-modal-form');

        if (tabLogin) tabLogin.addEventListener('click', () => this.switchMode('login'));
        if (tabSignup) tabSignup.addEventListener('click', () => this.switchMode('signup'));

        if (togglePass) {
            togglePass.addEventListener('click', () => {
                const input = document.getElementById('auth-password');
                if (!input) return;
                input.type = input.type === 'password' ? 'text' : 'password';
            });
        }

        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleSubmit();
            });
        }

        if (profileForm) {
            profileForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.saveProfile();
            });
        }
    },

    switchMode(mode) {
        this.mode = mode;
        const tabLogin = document.getElementById('auth-tab-login');
        const tabSignup = document.getElementById('auth-tab-signup');
        const nameGroup = document.getElementById('auth-name-group');
        const submitBtn = document.getElementById('auth-submit-btn');
        const subtitle = document.getElementById('auth-subtitle');
        const errBox = document.getElementById('auth-error-msg');

        if (errBox) errBox.style.display = 'none';

        if (mode === 'signup') {
            tabSignup?.classList.add('active');
            tabLogin?.classList.remove('active');
            if (nameGroup) nameGroup.style.display = 'flex';
            if (submitBtn) submitBtn.textContent = 'Criar Conta';
            if (subtitle) subtitle.textContent = 'Crie sua conta para gerenciar clientes e pedidos com segurança.';
        } else {
            tabLogin?.classList.add('active');
            tabSignup?.classList.remove('active');
            if (nameGroup) nameGroup.style.display = 'none';
            if (submitBtn) submitBtn.textContent = 'Entrar no Sistema';
            if (subtitle) subtitle.textContent = 'Acesse seu painel de gestão com privacidade e segurança.';
        }
    },

    showError(msg) {
        const errBox = document.getElementById('auth-error-msg');
        if (!errBox) return;
        errBox.textContent = msg;
        errBox.style.display = 'block';
    },

    async handleSubmit() {
        const email = (document.getElementById('auth-email')?.value || '').trim();
        const password = document.getElementById('auth-password')?.value || '';
        const fullName = (document.getElementById('auth-fullname')?.value || '').trim();
        const submitBtn = document.getElementById('auth-submit-btn');
        const errBox = document.getElementById('auth-error-msg');

        if (errBox) errBox.style.display = 'none';

        if (!email || !password) {
            this.showError('Preencha e-mail e senha.');
            return;
        }
        if (this.mode === 'signup' && password.length < 6) {
            this.showError('A senha deve ter pelo menos 6 caracteres.');
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = this.mode === 'signup' ? 'Criando conta...' : 'Entrando...';
        }

        try {
            if (this.mode === 'signup') {
                const { data, error } = await this.client.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { full_name: fullName }
                    }
                });
                if (error) throw error;

                if (!data.session) {
                    Utils.showToast('Conta criada! Verifique seu e-mail para confirmar o cadastro.', 'info');
                    this.switchMode('login');
                } else {
                    this.session = data.session;
                    if (fullName) {
                        try {
                            await API.updateProfile({ full_name: fullName, pix_key: '', pix_holder: fullName });
                        } catch { /* perfil será criado no primeiro acesso */ }
                    }
                    Utils.showToast('Conta criada e conectada com sucesso!');
                }
            } else {
                const { data, error } = await this.client.auth.signInWithPassword({ email, password });
                if (error) throw error;
                this.session = data.session;
                Utils.showToast('Bem-vindo ao Brilliant!');
            }
        } catch (err) {
            let msg = err.message || 'Não foi possível autenticar.';
            if (msg === 'Invalid login credentials') {
                msg = 'E-mail ou senha incorretos.';
            } else if (msg.toLowerCase().includes('email not confirmed')) {
                msg = 'E-mail ainda não confirmado. Verifique sua caixa de entrada (ou spam) e clique no link de confirmação.';
            }
            this.showError(msg);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = this.mode === 'signup' ? 'Criar Conta' : 'Entrar no Sistema';
            }
        }
    },

    showAuthGate() {
        const gate = document.getElementById('auth-gate');
        const header = document.querySelector('.app-header');
        const main = document.querySelector('.main-content');
        if (gate) gate.style.display = 'flex';
        if (header) header.style.display = 'none';
        if (main) main.style.display = 'none';
    },

    showApp() {
        const gate = document.getElementById('auth-gate');
        const header = document.querySelector('.app-header');
        const main = document.querySelector('.main-content');
        if (gate) gate.style.display = 'none';
        if (header) header.style.display = '';
        if (main) main.style.display = '';
    },

    async bootstrapAppModules() {
        if (this._bootstrapPromise) {
            return this._bootstrapPromise;
        }
        this._bootstrapPromise = this._runBootstrapAppModules().finally(() => {
            this._bootstrapPromise = null;
        });
        return this._bootstrapPromise;
    },

    async _runBootstrapAppModules() {
        if (typeof mostrarLoading === 'function') {
            mostrarLoading();
        }
        try {
            const adminTab = document.getElementById('nav-tab-admin');
            try {
                const profile = await API.getProfile();
                this.profile = profile;
                if (adminTab) {
                    adminTab.style.display = profile && profile.role === 'admin' ? '' : 'none';
                }
            } catch (e) {
                if (adminTab) adminTab.style.display = 'none';
            }

            if (this._modulesBootstrapped) {
                if (window.Dashboard) await Dashboard.loadMetrics();
                if (window.Clients) await Clients.loadClients();
                if (window.Orders) await Orders.loadOrders();
                if (window.Calendar) await Calendar.loadEvents();
                if (this.profile?.role === 'admin' && window.Admin) await Admin.loadOverview();
                return;
            }
            this._modulesBootstrapped = true;

            if (window.Clients) {
                try { await Clients.init(); } catch (e) { console.warn('Clients init:', e); }
            }
            if (window.Orders) {
                try { await Orders.init(); } catch (e) { console.warn('Orders init:', e); }
            }
            if (window.Dashboard) {
                try { await Dashboard.init(); } catch (e) { console.warn('Dashboard init:', e); }
            }
            if (window.Calendar) {
                try { await Calendar.init(); } catch (e) { console.warn('Calendar init:', e); }
            }
            if (this.profile?.role === 'admin' && window.Admin) {
                try { await Admin.init(); } catch (e) { console.warn('Admin init:', e); }
            }
        } finally {
            if (typeof esconderLoading === 'function') {
                esconderLoading();
            }
        }
    },

    async handleUnauthorized() {
        if (this.client) {
            await this.client.auth.signOut();
        }
        this.session = null;
        this.showAuthGate();
        Utils.showToast('Sua sessão expirou. Faça login novamente.', 'warning');
    },

    async logout() {
        if (this.client) {
            await this.client.auth.signOut();
        }
        this.session = null;
        this._modulesBootstrapped = false;
        this.showAuthGate();
        Utils.showToast('Você saiu da sua conta.', 'info');
    },

    async openProfileModal() {
        try {
            const profile = await API.getProfile();
            document.getElementById('profile-email-display').value = profile.email || this.session?.user?.email || '';
            document.getElementById('profile-fullname-input').value = profile.full_name || '';
            document.getElementById('profile-pix-key-input').value = profile.pix_key || '';
            document.getElementById('profile-pix-holder-input').value = profile.pix_holder || '';
            document.getElementById('profile-modal').classList.add('active');
        } catch (err) {
            Utils.showToast('Erro ao carregar perfil.', 'danger');
        }
    },

    closeProfileModal() {
        document.getElementById('profile-modal').classList.remove('active');
    },

    async saveProfile() {
        const full_name = document.getElementById('profile-fullname-input').value.trim();
        const pix_key = document.getElementById('profile-pix-key-input').value.trim();
        const pix_holder = document.getElementById('profile-pix-holder-input').value.trim();

        try {
            await API.updateProfile({ full_name, pix_key, pix_holder });
            Utils.showToast('Perfil e chave PIX salvos com sucesso!');
            this.closeProfileModal();
        } catch (err) {
            Utils.showToast(err.message || 'Erro ao salvar perfil.', 'danger');
        }
    }
};

window.Auth = Auth;
