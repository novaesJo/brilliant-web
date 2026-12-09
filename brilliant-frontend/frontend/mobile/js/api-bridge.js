/**
 * api-bridge.js - Camada HTTP + Autenticação Supabase + Fallback Demo para Mobile
 * Reutiliza integralmente os endpoints e contratos do backend Brilliant.
 */
(function (global) {
    'use strict';

    const API_BASE = 'https://brilliant-api-tvjp.onrender.com';
    const SUPABASE_URL = 'https://uzfnubvpczhhkyeemhvl.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_khLadFToFvuN7ovZNE54FQ_s-s3Ktyc';

    const params = new URLSearchParams(global.location.search);
    const isDemoParam = params.get('demo') === '1' || params.get('empty') === '1';

    const MobileUtils = {
        vibrate(ms = 12) {
            if (navigator && typeof navigator.vibrate === 'function') {
                navigator.vibrate(ms);
            }
        },
        escapeHtml(str) {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },
        formatCurrency(val) {
            const num = parseFloat(val) || 0;
            return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        },
        formatDate(dateStr) {
            if (!dateStr) return '-';
            const parts = String(dateStr).split(' ')[0].split('-');
            return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : dateStr;
        },
        formatPhone(phone) {
            if (!phone) return '-';
            const d = String(phone).replace(/\D/g, '');
            if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
            if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
            return phone;
        },
        maskPhoneInput(value) {
            let v = String(value || '').replace(/\D/g, '').slice(0, 11);
            if (v.length > 6) return `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
            if (v.length > 2) return `(${v.slice(0, 2)}) ${v.slice(2)}`;
            if (v.length > 0) return `(${v}`;
            return '';
        },
        showToast(message, type = 'success') {
            const container = document.getElementById('m-toast-container');
            if (!container) return;
            const toast = document.createElement('div');
            toast.className = 'm-toast';
            toast.setAttribute('role', 'status');
            const toastIcons = {
                danger: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
                warning: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
                info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
                success: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
            };
            const iconKey = toastIcons[type] ? type : 'success';
            toast.innerHTML = `<span class="m-toast-inner"><span class="m-toast-icon is-${iconKey}" aria-hidden="true">${toastIcons[iconKey]}</span><span>${this.escapeHtml(message)}</span></span>`;
            container.appendChild(toast);
            setTimeout(() => toast.remove(), 3600);
        }
    };

    const MobileAPI = {
        demoMode: isDemoParam,
        supabaseClient: null,
        session: null,
        profile: null,

        async initAuth() {
            if (this.demoMode) {
                const mode = params.get('empty') === '1' ? 'empty' : 'demo';
                if (global.BrilliantMock) global.BrilliantMock.reset(mode);
                this.profile = global.BrilliantMock.profile;
                return { authenticated: true, demo: true };
            }

            if (!global.supabase || !global.supabase.createClient) {
                return { authenticated: false, error: 'SDK de autenticação indisponível.' };
            }

            this.supabaseClient = global.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
            const { data } = await this.supabaseClient.auth.getSession();
            this.session = data?.session || null;

            if (this.session) {
                try {
                    this.profile = await this.getProfile();
                } catch {
                    this.profile = { email: this.session.user?.email || '', full_name: 'Brilliant' };
                }
                return { authenticated: true, demo: false };
            }
            return { authenticated: false, demo: false };
        },

        async login(email, password) {
            const { data, error } = await this.supabaseClient.auth.signInWithPassword({ email, password });
            if (error) throw error;
            this.session = data.session;
            this.profile = await this.getProfile().catch(() => ({ email }));
            return this.session;
        },

        async signup(email, password, fullName) {
            const { data, error } = await this.supabaseClient.auth.signUp({
                email,
                password,
                options: { data: { full_name: fullName } }
            });
            if (error) throw error;
            this.session = data.session;
            return data;
        },

        async logout() {
            if (this.demoMode) {
                MobileUtils.showToast('Modo demonstração ativo.', 'info');
                return;
            }
            if (this.supabaseClient) await this.supabaseClient.auth.signOut();
            this.session = null;
        },

        async _request(endpoint, options = {}) {
            const headers = new Headers(options.headers || {});
            if (this.session?.access_token) {
                headers.set('Authorization', `Bearer ${this.session.access_token}`);
            }
            if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
                headers.set('Content-Type', 'application/json');
            }
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 45000);
            try {
                const res = await fetch(`${API_BASE}${endpoint}`, {
                    ...options,
                    headers,
                    signal: options.signal || controller.signal
                });
                if (res.status === 401) throw new Error('Sessão expirada. Faça login novamente.');
                const json = await res.json().catch(() => null);
                if (!res.ok) throw new Error((json && json.error) || 'Erro ao comunicar com o servidor.');
                return json;
            } catch (err) {
                if (err.name === 'AbortError') {
                    throw new Error('Servidor demorou para responder. Tente novamente em instantes.');
                }
                throw err;
            } finally {
                clearTimeout(timer);
            }
        },

        async getDashboardMetrics() {
            if (this.demoMode) return global.BrilliantMock.getDashboardMetrics();
            return this._request('/api/dashboard/metrics');
        },

        async getProfile() {
            if (this.demoMode) return global.BrilliantMock.profile;
            return this._request('/api/profile');
        },

        async updateProfile(data) {
            if (this.demoMode) {
                Object.assign(global.BrilliantMock.profile, data);
                this.profile = global.BrilliantMock.profile;
                return this.profile;
            }
            return this._request('/api/profile', { method: 'PUT', body: JSON.stringify(data) });
        },

        async getClients(search = '') {
            if (this.demoMode) {
                const q = search.trim().toLowerCase();
                return global.BrilliantMock.clients.filter(c =>
                    !q || c.name.toLowerCase().includes(q) || String(c.phone).includes(q)
                );
            }
            const q = search ? `?search=${encodeURIComponent(search)}` : '';
            return this._request(`/api/clients${q}`);
        },

        async createClient(data) {
            if (this.demoMode) {
                const novo = {
                    id: Date.now() % 10000,
                    name: data.name,
                    phone: String(data.phone).replace(/\D/g, ''),
                    created_at: new Date().toISOString().slice(0, 10),
                    total_orders: 0,
                    total_spent: 0,
                    pending_amount: 0
                };
                global.BrilliantMock.clients.unshift(novo);
                return novo;
            }
            return this._request('/api/clients', { method: 'POST', body: JSON.stringify(data) });
        },

        async updateClient(id, data) {
            if (this.demoMode) {
                const c = global.BrilliantMock.clients.find(x => x.id === id);
                if (c) Object.assign(c, data);
                return c;
            }
            return this._request(`/api/clients/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        },

        async deleteClient(id) {
            if (this.demoMode) {
                global.BrilliantMock.clients = global.BrilliantMock.clients.filter(x => x.id !== id);
                return { ok: true };
            }
            return this._request(`/api/clients/${id}`, { method: 'DELETE' });
        },

        async getOrders(filters = {}) {
            if (this.demoMode) {
                const q = (filters.search || '').trim().toLowerCase();
                return global.BrilliantMock.orders.filter(o => {
                    if (filters.status && o.status !== filters.status) return false;
                    if (filters.payment_status && o.payment_status !== filters.payment_status) return false;
                    if (q) {
                        const matchClient = (o.client_name || '').toLowerCase().includes(q);
                        const matchId = String(o.id).includes(q);
                        const matchItem = (o.items || []).some(i => (i.brand || '').toLowerCase().includes(q));
                        if (!matchClient && !matchId && !matchItem) return false;
                    }
                    return true;
                });
            }
            const p = new URLSearchParams();
            if (filters.status) p.append('status', filters.status);
            if (filters.payment_status) p.append('payment_status', filters.payment_status);
            if (filters.search) p.append('search', filters.search);
            const qs = p.toString() ? `?${p.toString()}` : '';
            return this._request(`/api/orders${qs}`);
        },

        async getProducts() {
            if (this.demoMode) return global.BrilliantMock.products;
            return this._request('/api/products');
        },

        async createProduct(data) {
            if (this.demoMode) {
                const novo = { id: Date.now() % 10000, ...data };
                global.BrilliantMock.products.push(novo);
                return novo;
            }
            return this._request('/api/products', { method: 'POST', body: JSON.stringify(data) });
        },

        async updateProduct(id, data) {
            if (this.demoMode) {
                const p = global.BrilliantMock.products.find(x => x.id === id);
                if (p) Object.assign(p, data);
                return p;
            }
            return this._request(`/api/products/${id}`, { method: 'PUT', body: JSON.stringify(data) });
        },

        async deleteProduct(id) {
            if (this.demoMode) {
                global.BrilliantMock.products = global.BrilliantMock.products.filter(x => x.id !== id);
                return { ok: true };
            }
            return this._request(`/api/products/${id}`, { method: 'DELETE' });
        },

        async getClient(id) {
            if (this.demoMode) {
                const client = global.BrilliantMock.clients.find(c => c.id === id);
                const orders = global.BrilliantMock.orders.filter(o => Number(o.client_id) === Number(id));
                return { ...client, orders };
            }
            return this._request(`/api/clients/${id}`);
        },

        async updateOrderAudit(id, auditData) {
            if (this.demoMode) {
                const o = global.BrilliantMock.orders.find(x => x.id === id);
                if (o) Object.assign(o, auditData);
                return o;
            }
            return this._request(`/api/orders/${id}/audit`, { method: 'PUT', body: JSON.stringify(auditData) });
        },

        async getWhatsAppInfo(id) {
            if (this.demoMode) {
                const o = global.BrilliantMock.orders.find(x => x.id === id);
                const p = global.BrilliantMock.profile;
                return {
                    phone: o?.client_phone || '',
                    message: `Olá ${o?.client_name}! Seu pedido #${o?.id} na Brilliant está no status: ${o?.status}. Valor: ${MobileUtils.formatCurrency(o?.total_price)}. Chave PIX: ${p.pix_key} (${p.pix_holder}).`
                };
            }
            return this._request(`/api/orders/${id}/whatsapp`);
        },

        async createOrder(payload) {
            if (this.demoMode) {
                const client = global.BrilliantMock.clients.find(c => String(c.id) === String(payload.client_id));
                const nextId = Math.max(240, ...global.BrilliantMock.orders.map(o => o.id)) + 1;
                const novo = {
                    id: nextId,
                    client_id: payload.client_id,
                    client_name: client ? client.name : 'Cliente',
                    client_phone: client ? client.phone : '',
                    pair_count: payload.items.length,
                    total_price: payload.total_price || 35 * payload.items.length,
                    payment_status: payload.payment_status || 'Pendente',
                    payment_method: payload.payment_method || 'PIX',
                    status: payload.payment_status === 'Pago' ? 'Pagamento realizado' : 'Aguardando pagamento',
                    created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
                    notes: payload.notes || '',
                    items: payload.items
                };
                global.BrilliantMock.orders.unshift(novo);
                return novo;
            }
            return this._request('/api/orders', { method: 'POST', body: JSON.stringify(payload) });
        },

        async updateOrderStatus(id, status) {
            if (this.demoMode) {
                const o = global.BrilliantMock.orders.find(x => x.id === id);
                if (o) o.status = status;
                return o;
            }
            return this._request(`/api/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
        },

        async updateOrderPayment(id, payment_status, payment_method) {
            if (this.demoMode) {
                const o = global.BrilliantMock.orders.find(x => x.id === id);
                if (o) {
                    o.payment_status = payment_status;
                    if (payment_method) o.payment_method = payment_method;
                }
                return o;
            }
            return this._request(`/api/orders/${id}/payment`, {
                method: 'PATCH',
                body: JSON.stringify({ payment_status, payment_method })
            });
        },

        async deleteOrder(id) {
            if (this.demoMode) {
                global.BrilliantMock.orders = global.BrilliantMock.orders.filter(x => x.id !== id);
                return { ok: true };
            }
            return this._request(`/api/orders/${id}`, { method: 'DELETE' });
        },

        async getCalendarEvents(year, month) {
            if (this.demoMode) return global.BrilliantMock.getCalendarEvents(year, month);
            return this._request(`/api/calendar/events?year=${year}&month=${month}`);
        },

        async getCalendarDay(dateStr) {
            if (this.demoMode) return global.BrilliantMock.getCalendarDay(dateStr);
            return this._request(`/api/calendar/day?date=${encodeURIComponent(dateStr)}`);
        },

        async getAdminOverview() {
            if (this.demoMode) return global.BrilliantMock.getAdminOverview();
            return this._request('/api/admin/overview');
        }
    };

    global.MobileUtils = MobileUtils;
    global.MobileAPI = MobileAPI;
})(window);
