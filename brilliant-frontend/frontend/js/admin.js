/**
 * admin.js - Painel Super Admin (Visão Geral Multi-Tenant)
 * Acesso restrito a usuários com role === 'admin'
 */

const Admin = {
    overview: null,

    async init() {
        await this.loadOverview();
    },

    async loadOverview() {
        try {
            const data = await API.getAdminOverview();
            this.overview = data;
            this.renderSummary(data.summary);
            this.renderTenants(data.tenants);
            this.renderRecentOrders(data.recent_orders);
        } catch (err) {
            console.error('Erro ao carregar visão geral admin:', err);
            Utils.showToast(err.message || 'Falha ao carregar visão administrativa.', 'danger');
        }
    },

    renderSummary(s) {
        if (!s) return;
        const setEl = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };
        setEl('admin-kpi-users', `${s.total_users}`);
        setEl('admin-kpi-clients', `${s.total_clients} cliente(s) na base`);
        setEl('admin-kpi-orders', `${s.total_orders}`);
        setEl('admin-kpi-rev-paid', Utils.formatCurrency(s.total_revenue_paid));
        setEl('admin-kpi-rev-pending', Utils.formatCurrency(s.total_revenue_pending));
    },

    renderTenants(tenants) {
        const tbody = document.getElementById('admin-tenants-tbody');
        if (!tbody) return;

        if (!tenants || tenants.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">Nenhuma conta cadastrada ainda.</td></tr>`;
            return;
        }

        tbody.innerHTML = tenants.map(t => {
            const roleClass = t.role === 'admin' ? 'admin' : 'user';
            return `
                <tr>
                    <td>
                        <strong>${Utils.escapeHtml(t.full_name || 'Sem nome')}</strong><br>
                        <small style="color: var(--text-muted); font-size: 0.72rem;">${Utils.escapeHtml(t.id)}</small>
                    </td>
                    <td><span class="badge-role ${roleClass}">${Utils.escapeHtml(t.role || 'user')}</span></td>
                    <td>${t.clients_count}</td>
                    <td>${t.orders_count}</td>
                    <td><strong style="color: var(--status-pago);">${Utils.formatCurrency(t.revenue_paid)}</strong></td>
                    <td><span style="color: var(--status-aguardando); font-weight: 600;">${Utils.formatCurrency(t.revenue_pending)}</span></td>
                </tr>
            `;
        }).join('');
    },

    renderRecentOrders(orders) {
        const tbody = document.getElementById('admin-recent-orders-tbody');
        if (!tbody) return;

        if (!orders || orders.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">Nenhum pedido registrado na plataforma.</td></tr>`;
            return;
        }

        tbody.innerHTML = orders.map(o => `
            <tr>
                <td><strong>#${o.id}</strong></td>
                <td><span class="order-id-badge">${Utils.escapeHtml(o.store_name || 'Sem perfil')}</span></td>
                <td><strong>${Utils.escapeHtml(o.client_name || '-')}</strong></td>
                <td>${o.pair_count} par(es)</td>
                <td><strong>${Utils.formatCurrency(o.total_price)}</strong></td>
                <td><span class="badge-payment ${Utils.escapeHtml((o.payment_status || '').toLowerCase())}">${Utils.escapeHtml(o.payment_status)}</span></td>
                <td><span class="status-pill ${Dashboard.getStatusClass(o.status)}">${Utils.escapeHtml(o.status)}</span></td>
            </tr>
        `).join('');
    }
};

window.Admin = Admin;
