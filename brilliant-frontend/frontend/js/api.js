/**
 * api.js - Camada de integração HTTP (Fetch API) com Autenticação JWT
 * Sistema Brilliant - Gestão de Limpeza de Tênis
 */

const API_BASE = 'https://brilliant-api-tvjp.onrender.com';

function mostrarLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.classList.remove('loading-oculto');
}

function esconderLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.classList.add('loading-oculto');
}

const API = {
    _activeRequests: 0,
    _indicatorTimer: null,

    _beginRequestLoading() {
        this._activeRequests += 1;
        const fullOverlay = document.getElementById('loading-overlay');
        if (fullOverlay && !fullOverlay.classList.contains('loading-oculto')) {
            return;
        }
        if (this._indicatorTimer) return;
        this._indicatorTimer = setTimeout(() => {
            this._indicatorTimer = null;
            if (this._activeRequests > 0) {
                const pill = document.getElementById('api-loading-indicator');
                const overlay = document.getElementById('loading-overlay');
                if (pill && (!overlay || overlay.classList.contains('loading-oculto'))) {
                    pill.classList.remove('api-loading-hidden');
                }
            }
        }, 180);
    },

    _endRequestLoading() {
        this._activeRequests = Math.max(0, this._activeRequests - 1);
        if (this._activeRequests === 0) {
            if (this._indicatorTimer) {
                clearTimeout(this._indicatorTimer);
                this._indicatorTimer = null;
            }
            const pill = document.getElementById('api-loading-indicator');
            if (pill) pill.classList.add('api-loading-hidden');
        }
    },

    async _request(endpoint, options = {}) {
        const token = window.Auth ? window.Auth.getAccessToken() : null;
        const headers = new Headers(options.headers || {});

        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
            headers.set('Content-Type', 'application/json');
        }

        this._beginRequestLoading();
        const timeoutMs = options.timeoutMs ?? 45000;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

        try {
            const res = await fetch(`${API_BASE}${endpoint}`, {
                ...options,
                headers,
                signal: options.signal || controller.signal
            });

            if (res.status === 401) {
                if (window.Auth) await window.Auth.handleUnauthorized();
                throw new Error("Sessão expirada. Faça login novamente.");
            }

            let json = null;
            const contentType = res.headers.get('content-type') || '';
            if (contentType.includes('application/json')) {
                json = await res.json();
            } else {
                const text = await res.text();
                if (!res.ok) throw new Error(text || 'Erro na requisição');
                return text;
            }

            if (!res.ok) {
                throw new Error((json && json.error) || 'Erro na requisição ao servidor');
            }
            return json;
        } catch (err) {
            this._handleNetworkError(err);
            throw err;
        } finally {
            clearTimeout(timeoutId);
            this._endRequestLoading();
        }
    },

    getPhotoUrl(path) {
        if (!path) return '';
        if (path.startsWith('http://') || path.startsWith('https://')) return path;
        const token = window.Auth ? window.Auth.getAccessToken() : null;
        const sep = path.includes('?') ? '&' : '?';
        return token ? `${API_BASE}${path}${sep}token=${encodeURIComponent(token)}` : `${API_BASE}${path}`;
    },

    // ----------------------------------------------------
    // Perfil & Configurações PIX + Admin Geral
    // ----------------------------------------------------
    async getProfile() {
        return this._request('/api/profile');
    },

    async updateProfile(data) {
        return this._request('/api/profile', {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    async getAdminOverview() {
        return this._request('/api/admin/overview');
    },

    // ----------------------------------------------------
    // Clientes
    // ----------------------------------------------------
    async getClients(search = '') {
        const query = search ? `?search=${encodeURIComponent(search)}` : '';
        return this._request(`/api/clients${query}`);
    },

    async getClient(id) {
        return this._request(`/api/clients/${id}`);
    },

    async createClient(data) {
        return this._request('/api/clients', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    async updateClient(id, data) {
        return this._request(`/api/clients/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    async deleteClient(id) {
        return this._request(`/api/clients/${id}`, {
            method: 'DELETE'
        });
    },

    // ----------------------------------------------------
    // Pedidos & Linha de Produção
    // ----------------------------------------------------
    async getOrders(filters = {}) {
        const params = new URLSearchParams();
        if (filters.status) params.append('status', filters.status);
        if (filters.payment_status) params.append('payment_status', filters.payment_status);
        if (filters.client_id) params.append('client_id', filters.client_id);
        if (filters.search) params.append('search', filters.search);
        if (filters.start_date) params.append('start_date', filters.start_date);
        if (filters.end_date) params.append('end_date', filters.end_date);

        const query = params.toString() ? `?${params.toString()}` : '';
        return this._request(`/api/orders${query}`);
    },

    async getOrder(id) {
        return this._request(`/api/orders/${id}`);
    },

    async createOrder(data) {
        return this._request('/api/orders', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    async updateOrderStatus(id, status) {
        return this._request(`/api/orders/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status })
        });
    },

    async updateOrderPayment(id, payment_status, payment_method) {
        return this._request(`/api/orders/${id}/payment`, {
            method: 'PATCH',
            body: JSON.stringify({ payment_status, payment_method })
        });
    },

    async updateOrderAudit(id, auditData) {
        return this._request(`/api/orders/${id}/audit`, {
            method: 'PUT',
            body: JSON.stringify(auditData)
        });
    },

    async deleteOrder(id) {
        return this._request(`/api/orders/${id}`, {
            method: 'DELETE'
        });
    },

    async getPipelineCounts() {
        return this._request('/api/orders/pipeline');
    },

    async getWhatsAppInfo(id) {
        return this._request(`/api/orders/${id}/whatsapp`);
    },

    async uploadItemPhotos(orderId, itemId, formData) {
        return this._request(`/api/orders/${orderId}/items/${itemId}/upload`, {
            method: 'POST',
            body: formData
        });
    },

    async removeItemPhoto(orderId, itemId, photoType) {
        return this._request(`/api/orders/${orderId}/items/${itemId}/photos/${photoType}`, {
            method: 'DELETE'
        });
    },

    // ----------------------------------------------------
    // Calendário
    // ----------------------------------------------------
    async getCalendarEvents(year, month) {
        return this._request(`/api/calendar/events?year=${year}&month=${month}`);
    },

    async getCalendarDay(dateStr) {
        return this._request(`/api/calendar/day?date=${encodeURIComponent(dateStr)}`);
    },

    // ----------------------------------------------------
    // Dashboard Financeiro
    // ----------------------------------------------------
    async getDashboardMetrics() {
        return this._request('/api/dashboard/metrics');
    },

    // ----------------------------------------------------
    // Produtos & Serviços Personalizados
    // ----------------------------------------------------
    async getProducts() {
        return this._request('/api/products');
    },

    async createProduct(data) {
        return this._request('/api/products', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    async updateProduct(id, data) {
        return this._request(`/api/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    async deleteProduct(id) {
        return this._request(`/api/products/${id}`, {
            method: 'DELETE'
        });
    },

    _handleNetworkError(err) {
        if (err.name === 'AbortError') {
            throw new Error("O servidor demorou muito para responder. Tente novamente em instantes.");
        }
        if (err.name === 'TypeError' && (err.message.includes('fetch') || err.message.includes('NetworkError') || err.message.includes('Failed to fetch'))) {
            throw new Error("Não foi possível conectar ao servidor. Verifique sua conexão com a internet e tente novamente.");
        }
    }
};

// ========================================================
// Utilitários Globais, Ícones SVG, Confirmação & Anti-XSS
// ========================================================
const Utils = {
    icons: {
        camera: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>',
        creditCard: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>',
        message: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>',
        edit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
        trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
        search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>'
    },

    confirmAction({ title = 'Confirmar ação', message = 'Tem certeza que deseja continuar?', confirmText = 'Confirmar', danger = true } = {}) {
        return new Promise((resolve) => {
            const modal = document.getElementById('confirm-modal');
            const titleEl = document.getElementById('confirm-modal-title');
            const msgEl = document.getElementById('confirm-modal-message');
            const okBtn = document.getElementById('confirm-modal-ok');
            const cancelBtn = document.getElementById('confirm-modal-cancel');
            const closeBtn = document.getElementById('confirm-modal-close');

            if (!modal || !okBtn || !cancelBtn) {
                resolve(window.confirm(message));
                return;
            }

            titleEl.textContent = title;
            msgEl.textContent = message;
            okBtn.textContent = confirmText;
            okBtn.className = danger ? 'btn-danger-pill' : 'btn-primary';

            const cleanup = (result) => {
                modal.classList.remove('active');
                okBtn.onclick = null;
                cancelBtn.onclick = null;
                if (closeBtn) closeBtn.onclick = null;
                resolve(result);
            };

            okBtn.onclick = () => cleanup(true);
            cancelBtn.onclick = () => cleanup(false);
            if (closeBtn) closeBtn.onclick = () => cleanup(false);

            modal.classList.add('active');
            okBtn.focus();
        });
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
        const parts = dateStr.split(' ')[0].split('-');
        if (parts.length === 3) {
            return `${parts[2]}/${parts[1]}/${parts[0]}`;
        }
        return dateStr;
    },

    formatDateTime(dateStr) {
        if (!dateStr) return '-';
        try {
            const [datePart, timePart] = dateStr.split(' ');
            const parts = datePart.split('-');
            const time = timePart ? timePart.substring(0, 5) : '';
            return `${parts[2]}/${parts[1]}/${parts[0]} ${time}`;
        } catch {
            return dateStr;
        }
    },

    formatPhone(phone) {
        if (!phone) return '-';
        const digits = phone.toString().replace(/\D/g, '');
        if (digits.length === 11) {
            return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
        } else if (digits.length === 10) {
            return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
        }
        return phone;
    },

    showToast(message, type = 'success') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const icons = {
            success: '✅',
            warning: '⚠️',
            danger: '❌',
            info: 'ℹ️'
        };

        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || '🔔'}</span>
            <span class="toast-msg">${this.escapeHtml(message)}</span>
            <button class="toast-close" type="button" aria-label="Fechar aviso" onclick="this.parentElement.remove()">✕</button>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 300);
        }, 4500);
    }
};
