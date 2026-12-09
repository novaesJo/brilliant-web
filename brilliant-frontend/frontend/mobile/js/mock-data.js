/**
 * mock-data.js - Dados de exemplo realistas e Estado Vazio para o App Mobile & Simulador
 * Para usar apenas a API real em produção, basta remover este arquivo ou não passar ?demo=1.
 */
(function (global) {
    'use strict';

    const today = new Date();
    const fmtIso = (d, daysOffset = 0) => {
        const copy = new Date(d);
        copy.setDate(copy.getDate() + daysOffset);
        const y = copy.getFullYear();
        const m = String(copy.getMonth() + 1).padStart(2, '0');
        const day = String(copy.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    };

    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const dailyChart = Array.from({ length: 7 }, (_, idx) => {
        const offset = idx - 6;
        const d = new Date(today);
        d.setDate(d.getDate() + offset);
        const amounts = [140, 210, 95, 315, 245, 380, 290];
        const counts = [2, 3, 2, 5, 4, 6, 4];
        return {
            date: fmtIso(today, offset),
            label: weekDays[d.getDay()],
            amount: amounts[idx],
            orders_count: counts[idx]
        };
    });

    const initialProducts = [
        { id: 1, name: 'Limpeza Completa', price: 35.0, promo_min_qty: 2, promo_price: 30.0, description: 'Cabedal, entressola, solado e cadarços' },
        { id: 2, name: 'Camurça & Nobuck', price: 45.0, promo_min_qty: 2, promo_price: 40.0, description: 'Hidratação e escovação a seco' },
        { id: 3, name: 'Clareamento de Solado', price: 50.0, promo_min_qty: 2, promo_price: 45.0, description: 'Remoção de amarelado com UV' },
        { id: 4, name: 'Impermeabilização', price: 25.0, promo_min_qty: 2, promo_price: 20.0, description: 'Proteção hidrofóbica premium' }
    ];

    const initialClients = [
        { id: 101, name: 'Lucas Ferreira', phone: '67999123456', created_at: fmtIso(today, -45), total_orders: 4, total_spent: 265.0, pending_amount: 0 },
        { id: 102, name: 'Mariana Costa', phone: '67998234567', created_at: fmtIso(today, -30), total_orders: 3, total_spent: 180.0, pending_amount: 70.0 },
        { id: 103, name: 'Rafael Oliveira', phone: '67991345678', created_at: fmtIso(today, -20), total_orders: 2, total_spent: 120.0, pending_amount: 95.0 },
        { id: 104, name: 'Camila Andrade', phone: '67992456789', created_at: fmtIso(today, -12), total_orders: 2, total_spent: 140.0, pending_amount: 0 },
        { id: 105, name: 'Bruno Almeida', phone: '67993567890', created_at: fmtIso(today, -5), total_orders: 1, total_spent: 0, pending_amount: 60.0 }
    ];

    const initialOrders = [
        {
            id: 248,
            client_id: 102,
            client_name: 'Mariana Costa',
            client_phone: '67998234567',
            pair_count: 2,
            total_price: 70.0,
            payment_status: 'Pendente',
            payment_method: 'PIX',
            status: 'Aguardando pagamento',
            created_at: `${fmtIso(today, 0)} 09:30:00`,
            notes: 'Atenção especial no cadarço branco.',
            items: [
                { id: 1, brand: 'Nike Air Force 1', color_type: 'Branco', service_name: 'Limpeza Completa', details: 'Solado encardido' },
                { id: 2, brand: 'Adidas Stan Smith', color_type: 'Branco', service_name: 'Limpeza Completa', details: '' }
            ]
        },
        {
            id: 247,
            client_id: 101,
            client_name: 'Lucas Ferreira',
            client_phone: '67999123456',
            pair_count: 2,
            total_price: 85.0,
            payment_status: 'Pago',
            payment_method: 'PIX',
            status: 'Lavando',
            created_at: `${fmtIso(today, -1)} 14:10:00`,
            notes: '',
            items: [
                { id: 3, brand: 'New Balance 550', color_type: 'Colorido', service_name: 'Camurça & Nobuck', details: 'Camurça verde' },
                { id: 4, brand: 'Vans Old Skool', color_type: 'Colorido', service_name: 'Camurça & Nobuck', details: '' }
            ]
        },
        {
            id: 246,
            client_id: 103,
            client_name: 'Rafael Oliveira',
            client_phone: '67991345678',
            pair_count: 2,
            total_price: 95.0,
            payment_status: 'Pendente',
            payment_method: 'Dinheiro físico',
            status: 'Secando',
            created_at: `${fmtIso(today, -1)} 10:20:00`,
            notes: 'Cliente retira sexta-feira às 17h.',
            items: [
                { id: 5, brand: 'Jordan 4 Retro', color_type: 'Branco', service_name: 'Clareamento de Solado', details: 'Midsole amarelada' },
                { id: 6, brand: 'Nike Dunk Low', color_type: 'Colorido', service_name: 'Camurça & Nobuck', details: '' }
            ]
        },
        {
            id: 245,
            client_id: 104,
            client_name: 'Camila Andrade',
            client_phone: '67992456789',
            pair_count: 1,
            total_price: 45.0,
            payment_status: 'Pago',
            payment_method: 'PIX',
            status: 'Pronto para entrega',
            created_at: `${fmtIso(today, -2)} 16:40:00`,
            completion_date: `${fmtIso(today, 0)} 11:00:00`,
            notes: 'Avisar no WhatsApp.',
            items: [
                { id: 7, brand: 'Asics Gel-Kayano', color_type: 'Branco', service_name: 'Camurça & Nobuck', details: '' }
            ]
        },
        {
            id: 244,
            client_id: 105,
            client_name: 'Bruno Almeida',
            client_phone: '67993567890',
            pair_count: 2,
            total_price: 60.0,
            payment_status: 'Pendente',
            payment_method: 'PIX',
            status: 'Pronto para entrega',
            created_at: `${fmtIso(today, -3)} 11:15:00`,
            completion_date: `${fmtIso(today, -1)} 17:30:00`,
            notes: '',
            items: [
                { id: 8, brand: 'Puma Suede', color_type: 'Colorido', service_name: 'Limpeza Completa', details: '' },
                { id: 9, brand: 'Nike Air Max 90', color_type: 'Branco', service_name: 'Limpeza Completa', details: '' }
            ]
        },
        {
            id: 243,
            client_id: 101,
            client_name: 'Lucas Ferreira',
            client_phone: '67999123456',
            pair_count: 1,
            total_price: 35.0,
            payment_status: 'Pago',
            payment_method: 'PIX',
            status: 'Pagamento realizado',
            created_at: `${fmtIso(today, 0)} 08:45:00`,
            notes: '',
            items: [
                { id: 10, brand: 'Adidas Samba', color_type: 'Branco', service_name: 'Limpeza Completa', details: '' }
            ]
        },
        {
            id: 242,
            client_id: 104,
            client_name: 'Camila Andrade',
            client_phone: '67992456789',
            pair_count: 2,
            total_price: 60.0,
            payment_status: 'Pago',
            payment_method: 'PIX',
            status: 'Entregue',
            created_at: `${fmtIso(today, -5)} 13:00:00`,
            completion_date: `${fmtIso(today, -3)} 15:00:00`,
            delivered_date: `${fmtIso(today, -2)} 18:10:00`,
            notes: '',
            items: [
                { id: 11, brand: 'Nike Air Force 1', color_type: 'Branco', service_name: 'Limpeza Completa', details: '' },
                { id: 12, brand: 'Converse Chuck 70', color_type: 'Colorido', service_name: 'Limpeza Completa', details: '' }
            ]
        }
    ];

    const clone = (v) => JSON.parse(JSON.stringify(v));

    global.BrilliantMock = {
        mode: 'demo', // 'demo' | 'empty'
        profile: {
            full_name: 'Brilliant Sneaker Clean',
            email: 'contato@brilliantclean.com.br',
            pix_key: '67998570731',
            pix_holder: 'João Ricardo Albuquerque Novaes',
            role: 'admin'
        },
        clients: clone(initialClients),
        orders: clone(initialOrders),
        products: clone(initialProducts),

        reset(mode = 'demo') {
            this.mode = mode;
            if (mode === 'empty') {
                this.clients = [];
                this.orders = [];
                this.products = clone(initialProducts);
            } else {
                this.clients = clone(initialClients);
                this.orders = clone(initialOrders);
                this.products = clone(initialProducts);
            }
        },

        getDashboardMetrics() {
            if (this.mode === 'empty') {
                return {
                    financial: {
                        revenue_total: 0,
                        orders_total_paid: 0,
                        revenue_month: 0,
                        orders_paid_month: 0,
                        revenue_week: 0,
                        orders_paid_week: 0,
                        pending_total: 0,
                        pending_count: 0,
                        daily_chart: dailyChart.map(d => ({ ...d, amount: 0, orders_count: 0 }))
                    },
                    pipeline: {
                        'Aguardando pagamento': 0,
                        'Pagamento realizado': 0,
                        'Lavando': 0,
                        'Secando': 0,
                        'Pronto para entrega': 0,
                        'Entregue': 0
                    }
                };
            }

            const paidOrders = this.orders.filter(o => o.payment_status === 'Pago');
            const pendingOrders = this.orders.filter(o => o.payment_status !== 'Pago');
            const paidSum = paidOrders.reduce((s, o) => s + Number(o.total_price || 0), 0);
            const pendingSum = pendingOrders.reduce((s, o) => s + Number(o.total_price || 0), 0);

            const pipeline = {
                'Aguardando pagamento': 0,
                'Pagamento realizado': 0,
                'Lavando': 0,
                'Secando': 0,
                'Pronto para entrega': 0,
                'Entregue': 0
            };
            this.orders.forEach(o => {
                if (pipeline[o.status] !== undefined) pipeline[o.status] += 1;
            });

            return {
                financial: {
                    revenue_total: 12480.0 + paidSum,
                    orders_total_paid: 194 + paidOrders.length,
                    revenue_month: 3420.0 + paidSum,
                    orders_paid_month: 52 + paidOrders.length,
                    revenue_week: 1675.0,
                    orders_paid_week: 26,
                    pending_total: pendingSum,
                    pending_count: pendingOrders.length,
                    daily_chart: dailyChart
                },
                pipeline,
                sneaker_stats: this.getSneakerStats(),
                recent_orders: this.orders.slice(0, 4)
            };
        },

        getSneakerStats() {
            const colorCounts = { Branco: 0, Colorido: 0 };
            const brandCounts = {};
            this.orders.forEach(o => {
                (o.items || []).forEach(it => {
                    const c = (it.color_type || '').toLowerCase() === 'branco' ? 'Branco' : 'Colorido';
                    colorCounts[c] += 1;
                    const brand = (it.brand || 'Outro').split(' ')[0];
                    brandCounts[brand] = (brandCounts[brand] || 0) + 1;
                });
            });
            return {
                colors: [
                    { color_type: 'Branco', count: colorCounts.Branco },
                    { color_type: 'Colorido', count: colorCounts.Colorido }
                ],
                top_brands: Object.entries(brandCounts)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 4)
                    .map(([brand, count]) => ({ brand, count }))
            };
        },

        getCalendarEvents(year, month) {
            const events_by_day = {};
            const prefix = `${year}-${String(month).padStart(2, '0')}`;
            this.orders.forEach(o => {
                const addEvent = (dateStr, type) => {
                    if (!dateStr || !dateStr.startsWith(prefix)) return;
                    const dayKey = dateStr.split(' ')[0];
                    if (!events_by_day[dayKey]) events_by_day[dayKey] = { started: [], completed: [], delivered: [] };
                    events_by_day[dayKey][type].push(o.id);
                };
                addEvent(o.created_at, 'started');
                addEvent(o.completion_date, 'completed');
                addEvent(o.delivered_date, 'delivered');
            });
            return { events_by_day };
        },

        getCalendarDay(dateStr) {
            return this.orders.filter(o =>
                (o.created_at && o.created_at.startsWith(dateStr)) ||
                (o.completion_date && o.completion_date.startsWith(dateStr)) ||
                (o.delivered_date && o.delivered_date.startsWith(dateStr))
            );
        },

        getAdminOverview() {
            const paid = this.orders.filter(o => o.payment_status === 'Pago').reduce((s, o) => s + o.total_price, 0);
            const pend = this.orders.filter(o => o.payment_status !== 'Pago').reduce((s, o) => s + o.total_price, 0);
            return {
                summary: {
                    total_users: this.mode === 'empty' ? 1 : 4,
                    total_clients: this.clients.length,
                    total_orders: this.orders.length,
                    total_revenue_paid: this.mode === 'empty' ? 0 : 12480 + paid,
                    total_revenue_pending: pend
                },
                tenants: this.mode === 'empty' ? [] : [
                    { id: 'usr_01', full_name: 'Brilliant Sneaker Clean', role: 'admin', clients_count: this.clients.length, orders_count: this.orders.length, revenue_paid: 12480 + paid, revenue_pending: pend },
                    { id: 'usr_02', full_name: 'Brilliant Unidade Centro', role: 'user', clients_count: 28, orders_count: 64, revenue_paid: 4210, revenue_pending: 290 }
                ],
                recent_orders: this.orders.slice(0, 5).map(o => ({ ...o, store_name: 'Brilliant Matriz' }))
            };
        }
    };
})(window);
