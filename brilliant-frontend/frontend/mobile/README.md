# Brilliant Mobile & Simulador de Visualização

Versão mobile redesenhada do zero (Mobile-First, base `360px`) para o sistema **Brilliant — Gestão de Lavanderia de Tênis**, acompanhada de um site simulador independente para visualização em molduras realistas de **iOS** e **Android**.

## Estrutura de Pastas

```text
frontend/
├── index.html                  # Versão Desktop original (preservada)
├── assets/                     # Logos e favicon compartilhados
├── mobile/                     # App Mobile (PWA + Mobile-First)
│   ├── index.html              # Shell semântico, Tab Bar, FAB e Bottom Sheet
│   ├── manifest.webmanifest    # Manifesto PWA instalável
│   ├── sw.js                   # Service Worker (cache do app shell)
│   ├── assets/                 # Logos otimizadas em WebP (2KB - 7KB)
│   ├── css/
│   │   ├── tokens.css / .min.css   # Tokens de design centralizados (Dark/Light + Status WCAG AA)
│   │   └── mobile.css / .min.css   # Estilos mobile-first (360px -> 480px -> 768px)
│   └── js/
│       ├── mock-data.js        # Dados fictícios realistas + Estado Vazio (fácil remoção)
│       ├── api-bridge.js       # Integração com Backend Flask + Supabase Auth
│       └── app.js / .min.js    # Controlador, Wizard em chips, Serviços, WhatsApp, Auditoria e Bottom Sheets
└── mobile-preview/             # Site Simulador (separado)
    ├── index.html              # Moldura iOS / Android com controles
    ├── style.css               # Estilos do simulador e responsividade (<= 480px tela cheia)
    └── preview.js              # Comunicação postMessage com o app mobile
```

## Como Rodar Localmente

1. Abra um servidor estático na pasta `frontend/`:
   ```bash
   cd c:\Users\joaor\Desktop\brilliant-web\brilliant-frontend\frontend
   python -m http.server 5500
   ```
2. Acesse:
   - **Simulador iOS/Android (com dados de exemplo):** `http://localhost:5500/mobile-preview/`
   - **App Mobile direto (dados de exemplo):** `http://localhost:5500/mobile/?demo=1`
   - **App Mobile conectado ao backend real (produção/login):** `http://localhost:5500/mobile/`

## Como Trocar Dados de Exemplo por Dados Reais

- Por padrão, quando acessado sem `?demo=1` e sem `?empty=1`, o app mobile utiliza `MobileAPI` apontando para `https://brilliant-api-tvjp.onrender.com` com autenticação via **Supabase Auth** (exatamente como o desktop).
- Para remover completamente os dados fictícios em produção, basta remover a tag `<script src="js/mock-data.js" defer></script>` de `mobile/index.html` e excluir `mobile/js/mock-data.js`.

## Decisões de Design Registradas

- **Contraste WCAG 2.1 AA nos Status:** As cores semânticas originais (laranja, verde, azul, roxo, teal, cinza) foram mantidas em identidade e calibradas em luminância nos tokens (`--status-*`) para garantir contraste ≥ 4.5:1 sobre `#101E2E` (dark) e `#FFFFFF` (light), sempre acompanhadas de ícone + texto.
- **Wizard em 3 etapas para "+ Novo Pedido":** Em vez de um formulário longo, o fluxo foi dividido em Cliente (com autocomplete), Pares/Serviços (com cálculo de promoção em tempo real) e Pagamento.
- **Swipe com alternativa acessível:** Os cards da Linha de Produção permitem deslizar para avançar status, mantendo sempre o botão explícito `Avançar →` ao alcance do polegar.

## Como Publicar

Como todo o frontend (`desktop`, `mobile` e `mobile-preview`) é estático, basta fazer deploy da pasta `frontend/` na **Vercel** (já configurada no CORS do backend `ALLOWED_ORIGINS`) ou qualquer hospedagem estática HTTPS (necessário para o Service Worker / PWA).

## Checklist de Aceite

- [x] Sem rolagem horizontal em 360px, 390px e 430px.
- [x] Layout em coluna única; ação principal e dado mais importante visíveis sem rolar.
- [x] Tab bar inferior com 5 itens, FAB "Novo Pedido" alcançável pelo polegar.
- [x] Todos os alvos de toque ≥ 48x48px com espaçamento adequado.
- [x] Nenhuma funcionalidade depende de hover.
- [x] Inputs com tipos/`inputmode`/`autocomplete` corretos e fonte ≥ 16px.
- [x] Feedback visual imediato em botões, loading e toasts.
- [x] Viewport meta correta, texto base ≥ 16px.
- [x] Assets otimizados; CSS/JS minificados (`tokens.min.css`, `mobile.min.css`, `app.min.js`).
- [x] Contraste WCAG AA e suporte a leitor de tela verificados (inclusive nas cores de status).
- [x] Simulador funcionando com iOS e Android, múltiplos tamanhos, tema e dados de exemplo.
