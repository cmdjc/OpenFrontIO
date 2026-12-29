import{$s as e,Bc as t,Kl as n,Ks as r,Na as i,Qs as a,Vc as o,Ys as s,Zs as c,ac as l,au as u,co as d,ec as f,iu as p,nc as m,no as h,ro as g,tc as _,vo as v,wa as y}from"./index-BP5UytV8.js";import"./CapIcon-Bva_q_GP.js";import{t as b}from"./CurrencyDisplay-Dldq2-C2.js";import{n as x,t as S}from"./StripeInline-D8bUBvCX.js";import"./InsufficientCurrencyDialog-BL2ZyLSK.js";import"./PlutoniumIcon-BjHbToKT.js";var C=2500,w=class extends f{constructor(...e){super(...e),this.request=null,this.amountCents=0,this.priceLabel=``,this.successMessageKey=``,this.walletVisible=!1,this.modalOpen=!1,this.confirming=!1,this.cardReady=!1,this.modalError=null,this.fallbackBusy=!1,this.emailRequired=!1,this.emailValue=``,this.session=null,this.sessionPromise=null,this.expressElement=null,this.paymentElement=null,this.portal=null,this.syncedKey=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.portal=document.createElement(`div`),document.body.appendChild(this.portal)}disconnectedCallback(){this.expressElement?.destroy(),this.expressElement=null,this.destroyPaymentElement(),this.session=null,this.sessionPromise=null,this.walletVisible=!1,this.modalOpen=!1,this.portal&&=(_(l``,this.portal),this.portal.remove(),null),super.disconnectedCallback()}ensureSession(){return this.request===null||!x()?Promise.resolve(null):(this.sessionPromise??=S.create(this.requestWithPlacement(),this.amountCents).then(e=>e===null?(this.sessionPromise=null,null):(this.session=e,this.syncSession(),e)).catch(e=>(console.warn(`inline-checkout: session creation failed`,e),this.sessionPromise=null,null)),this.sessionPromise)}syncSession(){let e=this.requestWithPlacement();if(this.session===null||e===null)return;let t=JSON.stringify([e,this.amountCents]);t!==this.syncedKey&&(this.syncedKey=t,this.session.update(e,this.amountCents))}requestWithPlacement(){if(this.request===null)return null;let e;try{e=this.placement?.()}catch{}return e?{...this.request,placement:e}:this.request}firstUpdated(){this.initWallet()}updated(e){super.updated(e),(e.has(`request`)||e.has(`amountCents`))&&this.syncSession()}async needsEmail(){let e=await t();return e!==!1&&!e.user.email&&!e.user.google&&!e.user.apple?.email}async initWallet(){let[e,t]=await Promise.all([this.ensureSession(),this.needsEmail()]);if(e===null||this.expressElement!==null)return;let n=this.querySelector(`[data-express-checkout]`);if(n===null||!this.isConnected)return;let r=e.createExpressCheckoutElement({emailRequired:t});r.on(`ready`,({availablePaymentMethods:e})=>{this.walletVisible=e!==void 0}),r.on(`confirm`,e=>void this.confirmWallet(e)),r.mount(n),this.expressElement=r}async confirmWallet(e){if(this.session===null||this.confirming)e.paymentFailed({reason:`fail`});else{this.confirming=!0;try{this.syncSession();let t=await this.session.confirm({receiptEmail:e.billingDetails?.email??null});if(t.kind===`error`){if(t.stage===`checkout`&&e.paymentFailed({reason:`fail`}),t.refetchCatalog&&i(),t.useFallback&&this.onFallback){await this.runFallback();return}await r(t.message),t.refreshAccount&&(document.dispatchEvent(new Event(d)),y());return}if(t.kind===`redirecting`){e.paymentFailed({reason:`fail`});return}await this.settle(t)}finally{this.confirming=!1}}}async openCardModal(){let[e,t]=await Promise.all([this.ensureSession(),this.needsEmail()]);if(e===null){await this.runFallback();return}this.emailRequired=t,this.modalOpen=!0,this.modalError=null,this.cardReady=!1,await this.updateComplete;let n=this.portal?.querySelector(`[data-payment-element]`);if(!n||this.paymentElement!==null)return;let r=e.createPaymentElement();r.on(`ready`,()=>{this.cardReady=!0}),r.mount(n),this.paymentElement=r}destroyPaymentElement(){this.paymentElement?.destroy(),this.paymentElement=null,this.cardReady=!1}closeCardModal(){this.confirming||(this.modalOpen=!1,this.modalError=null,this.destroyPaymentElement())}emailLooksValid(){return/^\S+@\S+\.\S+$/.test(this.emailValue.trim())}async confirmCard(){if(this.session!==null&&!this.confirming&&this.cardReady&&(!this.emailRequired||this.emailLooksValid())){this.confirming=!0,this.modalError=null;try{this.syncSession();let e=await this.session.confirm({receiptEmail:this.emailRequired?this.emailValue.trim():null});if(e.kind===`error`){if(e.refetchCatalog&&i(),e.useFallback&&this.onFallback){this.modalOpen=!1,this.destroyPaymentElement(),await this.runFallback();return}if(e.refreshAccount){this.modalOpen=!1,this.destroyPaymentElement(),await r(e.message),document.dispatchEvent(new Event(d)),y();return}this.modalError=e.message;return}this.modalOpen=!1,this.destroyPaymentElement(),await this.settle(e)}finally{this.confirming=!1}}}async settle(e){e.kind!==`redirecting`&&(e.kind===`success`?(await r(n(this.successMessageKey)),o(),(this.request?.kind===`currency_pack`||this.request?.kind===`custom_currency`)&&v()&&history.replaceState(null,``,`${window.location.pathname}${window.location.search}#purchase-completed?status=true&type=currency_pack&resume=1`),window.location.reload()):(y(),setTimeout(()=>void y(),C),await r(n(`store.purchase_pending`))))}async runFallback(){if(this.onFallback&&!this.fallbackBusy){this.fallbackBusy=!0;try{await this.onFallback()}catch(e){console.error(`inline-checkout fallback failed`,e),await r(n(`store.checkout_failed`))}finally{this.fallbackBusy=!1}}}onPriceClick(e){e.stopPropagation(),x()?this.openCardModal():this.runFallback()}render(){this.portal&&_(this.modalOpen?this.renderModal():l``,this.portal);let e=x()?n(`store.pay_with_card`):this.priceLabel;return l`
      <div class="flex w-full flex-col gap-1">
        <div
          data-express-checkout
          class=${this.walletVisible?`w-full`:`hidden`}
        ></div>
        ${this.walletVisible?l`<button
                data-pay-with-card
                class="w-full border-0 bg-transparent py-1 text-center text-xs font-semibold text-blue-300 underline underline-offset-2 cursor-pointer transition-colors duration-200 hover:text-white disabled:opacity-50"
                ?disabled=${this.fallbackBusy||this.confirming}
                @click=${e=>this.onPriceClick(e)}
              >
                ${n(`store.pay_with_card`)}
              </button>`:l`<button
                class="purchase-sparkle-btn relative overflow-hidden w-full min-h-11 px-2 py-1.5 bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded-lg text-base font-bold cursor-pointer transition-all duration-200 flex items-center justify-center
               hover:bg-blue-600 hover:border-blue-400 hover:text-white hover:shadow-[0_0_20px_rgba(96,165,250,0.6)] disabled:opacity-50"
                ?disabled=${this.fallbackBusy||this.confirming}
                @click=${e=>this.onPriceClick(e)}
              >
                <span class="purchase-sparkle-streak"></span>
                ${e}
              </button>`}
      </div>
    `}renderModal(){return l`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.closeCardModal()}}
      >
        <div
          class="relative mx-4 max-h-[85vh] w-full max-w-sm overflow-y-auto p-6 rounded-2xl border border-white/15 bg-surface shadow-2xl"
        >
          <button
            @click=${()=>this.closeCardModal()}
            ?disabled=${this.confirming}
            aria-label=${n(`common.close`)}
            class="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg text-xl leading-none text-white/50 hover:bg-white/10 hover:text-white transition-all disabled:opacity-30"
          >
            ×
          </button>
          <h2 class="text-lg font-bold text-white mb-4 pr-8">
            ${n(`store.pay_with_card`)}
          </h2>
          ${this.emailRequired?l`<label
                    class="mb-1 block text-xs font-medium text-white/70"
                    for="inline-checkout-email"
                    >${n(`store.card_email_label`)}</label
                  >
                  <input
                    id="inline-checkout-email"
                    data-checkout-email
                    type="email"
                    autocomplete="email"
                    .value=${this.emailValue}
                    ?disabled=${this.confirming}
                    @input=${e=>{this.emailValue=e.target.value}}
                    class="mb-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                  <p class="mb-3 text-xs text-white/50">
                    ${n(`store.card_email_hint`)}
                  </p>`:m}
          <div data-payment-element class="mb-4 min-h-[6rem]"></div>
          ${this.modalError===null?m:l`<p class="mb-4 text-sm font-medium text-red-300">
                  ${this.modalError}
                </p>`}
          <button
            @click=${()=>void this.confirmCard()}
            ?disabled=${this.confirming||!this.cardReady||this.emailRequired&&!this.emailLooksValid()}
            class="w-full min-h-11 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-base font-bold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            ${this.confirming?l`<span
                    class="inline-block h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin"
                  ></span>`:m}
            ${n(`store.pay_amount`,{amount:this.priceLabel})}
          </button>
        </div>
      </div>
    `}};s([a({type:Object})],w.prototype,`request`,void 0),s([a({type:Function})],w.prototype,`placement`,void 0),s([a({type:Number})],w.prototype,`amountCents`,void 0),s([a({type:String})],w.prototype,`priceLabel`,void 0),s([a({type:String})],w.prototype,`successMessageKey`,void 0),s([a({type:Function})],w.prototype,`onFallback`,void 0),s([c()],w.prototype,`walletVisible`,void 0),s([c()],w.prototype,`modalOpen`,void 0),s([c()],w.prototype,`confirming`,void 0),s([c()],w.prototype,`cardReady`,void 0),s([c()],w.prototype,`modalError`,void 0),s([c()],w.prototype,`fallbackBusy`,void 0),s([c()],w.prototype,`emailRequired`,void 0),s([c()],w.prototype,`emailValue`,void 0),w=s([e(`inline-checkout`)],w);var T=`purchase-button-styles`;if(!document.getElementById(T)){let e=document.createElement(`style`);e.id=T,e.textContent=`
    @keyframes purchase-streak {
      0%   { left: -60%; opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 1; }
      100% { left: 160%; opacity: 0; }
    }
    .purchase-sparkle-streak {
      pointer-events: none;
      position: absolute;
      top: 0;
      left: -60%;
      width: 40%;
      height: 100%;
      background: linear-gradient(90deg, transparent 0%, rgba(147,197,253,0.5) 50%, transparent 100%);
      transform: skewX(-15deg);
      opacity: 0;
    }
    .purchase-btn-wrap:hover .purchase-sparkle-streak,
    [data-cosmetic-shell]:hover .purchase-btn-wrap .purchase-sparkle-streak {
      animation: purchase-streak 0.7s ease-in-out;
    }
    .purchase-btn-wrap:hover .purchase-sparkle-btn,
    [data-cosmetic-shell]:hover .purchase-btn-wrap .purchase-sparkle-btn {
      background: rgb(37,99,235);
      border-color: rgb(96,165,250);
      color: white;
      box-shadow: 0 0 20px rgba(96,165,250,0.6);
    }
    .purchase-btn-wrap:hover .purchase-sparkle-btn-hard,
    [data-cosmetic-shell]:hover .purchase-btn-wrap .purchase-sparkle-btn-hard {
      background: rgb(29,78,216);
      border-color: rgb(96,165,250);
      color: white;
      box-shadow: 0 0 20px rgba(96,165,250,0.6);
    }
    .purchase-btn-wrap:hover .purchase-sparkle-btn-soft,
    [data-cosmetic-shell]:hover .purchase-btn-wrap .purchase-sparkle-btn-soft {
      background: rgb(180,83,9);
      border-color: rgb(217,119,6);
      color: white;
      box-shadow: 0 0 20px rgba(217,119,6,0.6);
    }
    @keyframes purchase-pulse {
      0%   { box-shadow: 0 0 15px rgba(96,165,250,0.6), 0 0 30px rgba(37,99,235,0.3); }
      50%  { box-shadow: 0 0 25px rgba(96,165,250,0.9), 0 0 50px rgba(37,99,235,0.5); }
      100% { box-shadow: 0 0 15px rgba(96,165,250,0.6), 0 0 30px rgba(37,99,235,0.3); }
    }
    .purchase-sparkle-btn:hover {
      background: rgb(29,78,216) !important;
      border-color: rgb(96,165,250) !important;
      color: white !important;
      animation: purchase-pulse 1.2s ease-in-out infinite !important;
    }
    .purchase-sparkle-btn-hard:hover {
      background: rgb(29,78,216) !important;
      border-color: rgb(96,165,250) !important;
      color: white !important;
      animation: purchase-pulse 1.2s ease-in-out infinite !important;
    }
    @keyframes purchase-pulse-soft {
      0%   { box-shadow: 0 0 15px rgba(217,119,6,0.6), 0 0 30px rgba(180,83,9,0.3); }
      50%  { box-shadow: 0 0 25px rgba(217,119,6,0.9), 0 0 50px rgba(180,83,9,0.5); }
      100% { box-shadow: 0 0 15px rgba(217,119,6,0.6), 0 0 30px rgba(180,83,9,0.3); }
    }
    .purchase-sparkle-btn-soft:hover {
      background: rgb(180,83,9) !important;
      border-color: rgb(217,119,6) !important;
      color: white !important;
      animation: purchase-pulse-soft 1.2s ease-in-out infinite !important;
    }
    @keyframes purchase-ember-0 {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.9; }
      100% { transform: translateY(-35px) translateX(5px) scale(0.2); opacity: 0; }
    }
    @keyframes purchase-ember-1 {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.9; }
      100% { transform: translateY(-30px) translateX(-6px) scale(0.3); opacity: 0; }
    }
    @keyframes purchase-ember-2 {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.9; }
      100% { transform: translateY(-40px) translateX(3px) scale(0.2); opacity: 0; }
    }
    @keyframes purchase-ember-3 {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.9; }
      100% { transform: translateY(-28px) translateX(-4px) scale(0.3); opacity: 0; }
    }
    .purchase-ember {
      pointer-events: none;
      position: absolute;
      top: var(--purchase-particle-top, 0px);
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: rgba(96,165,250,0.9);
      box-shadow: 0 0 4px rgba(96,165,250,0.8);
      opacity: 0;
      display: none;
    }
    .purchase-ember-0 { left: 20%; animation: purchase-ember-0 1.2s ease-out infinite; }
    .purchase-ember-1 { left: 40%; animation: purchase-ember-1 1.5s ease-out infinite 0.25s; }
    .purchase-ember-2 { left: 60%; animation: purchase-ember-2 1.3s ease-out infinite 0.5s; }
    .purchase-ember-3 { left: 80%; animation: purchase-ember-3 1.6s ease-out infinite 0.15s; }
    .purchase-btn-wrap:hover .purchase-ember,
    [data-cosmetic-shell]:hover .purchase-btn-wrap .purchase-ember {
      display: block;
    }
    @keyframes purchase-burst-a { 0% { transform: translateY(0) translateX(0) scale(1.2); opacity:1; } 100% { transform: translateY(-70px) translateX(14px) scale(0); opacity:0; } }
    @keyframes purchase-burst-b { 0% { transform: translateY(0) translateX(0) scale(1.2); opacity:1; } 100% { transform: translateY(-60px) translateX(-12px) scale(0); opacity:0; } }
    @keyframes purchase-burst-c { 0% { transform: translateY(0) translateX(0) scale(1.2); opacity:1; } 100% { transform: translateY(-80px) translateX(8px) scale(0); opacity:0; } }
    @keyframes purchase-burst-d { 0% { transform: translateY(0) translateX(0) scale(1.2); opacity:1; } 100% { transform: translateY(-55px) translateX(-16px) scale(0); opacity:0; } }
    @keyframes purchase-burst-e { 0% { transform: translateY(0) translateX(0) scale(1.2); opacity:1; } 100% { transform: translateY(-75px) translateX(18px) scale(0); opacity:0; } }
    @keyframes purchase-burst-f { 0% { transform: translateY(0) translateX(0) scale(1.2); opacity:1; } 100% { transform: translateY(-65px) translateX(-6px) scale(0); opacity:0; } }
    .purchase-burst {
      pointer-events: none;
      position: absolute;
      top: var(--purchase-particle-top, 0px);
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: rgba(96,165,250,1);
      box-shadow: 0 0 6px rgba(96,165,250,0.9), 0 0 2px rgba(255,255,255,0.5);
      opacity: 0;
      display: none;
    }
    .purchase-burst-0  { left: 3%;  animation: purchase-burst-a 0.9s  ease-out infinite 0.00s; }
    .purchase-burst-1  { left: 8%;  animation: purchase-burst-d 1.1s  ease-out infinite 0.73s; }
    .purchase-burst-2  { left: 12%; animation: purchase-burst-c 0.95s ease-out infinite 0.41s; }
    .purchase-burst-3  { left: 16%; animation: purchase-burst-f 1.05s ease-out infinite 0.17s; }
    .purchase-burst-4  { left: 20%; animation: purchase-burst-b 0.85s ease-out infinite 0.89s; }
    .purchase-burst-5  { left: 24%; animation: purchase-burst-e 1.0s  ease-out infinite 0.53s; }
    .purchase-burst-6  { left: 28%; animation: purchase-burst-a 1.1s  ease-out infinite 0.29s; }
    .purchase-burst-7  { left: 32%; animation: purchase-burst-c 0.9s  ease-out infinite 0.97s; }
    .purchase-burst-8  { left: 36%; animation: purchase-burst-f 1.05s ease-out infinite 0.61s; }
    .purchase-burst-9  { left: 40%; animation: purchase-burst-d 0.95s ease-out infinite 0.07s; }
    .purchase-burst-10 { left: 44%; animation: purchase-burst-b 1.0s  ease-out infinite 0.83s; }
    .purchase-burst-11 { left: 48%; animation: purchase-burst-e 0.85s ease-out infinite 0.37s; }
    .purchase-burst-12 { left: 52%; animation: purchase-burst-a 1.1s  ease-out infinite 0.67s; }
    .purchase-burst-13 { left: 56%; animation: purchase-burst-f 0.9s  ease-out infinite 0.11s; }
    .purchase-burst-14 { left: 60%; animation: purchase-burst-c 1.05s ease-out infinite 0.79s; }
    .purchase-burst-15 { left: 64%; animation: purchase-burst-d 0.95s ease-out infinite 0.47s; }
    .purchase-burst-16 { left: 68%; animation: purchase-burst-b 1.0s  ease-out infinite 0.23s; }
    .purchase-burst-17 { left: 72%; animation: purchase-burst-e 0.85s ease-out infinite 1.03s; }
    .purchase-burst-18 { left: 76%; animation: purchase-burst-a 1.1s  ease-out infinite 0.57s; }
    .purchase-burst-19 { left: 80%; animation: purchase-burst-f 0.95s ease-out infinite 0.31s; }
    .purchase-burst-20 { left: 6%;  animation: purchase-burst-b 0.92s ease-out infinite 0.15s; }
    .purchase-burst-21 { left: 14%; animation: purchase-burst-e 1.08s ease-out infinite 0.86s; }
    .purchase-burst-22 { left: 22%; animation: purchase-burst-a 0.88s ease-out infinite 0.44s; }
    .purchase-burst-23 { left: 30%; animation: purchase-burst-d 1.02s ease-out infinite 0.71s; }
    .purchase-burst-24 { left: 38%; animation: purchase-burst-f 0.93s ease-out infinite 0.03s; }
    .purchase-burst-25 { left: 46%; animation: purchase-burst-c 1.07s ease-out infinite 0.59s; }
    .purchase-burst-26 { left: 54%; animation: purchase-burst-b 0.87s ease-out infinite 0.92s; }
    .purchase-burst-27 { left: 62%; animation: purchase-burst-e 0.98s ease-out infinite 0.26s; }
    .purchase-burst-28 { left: 70%; animation: purchase-burst-a 1.12s ease-out infinite 0.64s; }
    .purchase-burst-29 { left: 78%; animation: purchase-burst-d 0.91s ease-out infinite 0.38s; }
    .purchase-burst-30 { left: 84%; animation: purchase-burst-c 1.03s ease-out infinite 0.77s; }
    .purchase-burst-31 { left: 88%; animation: purchase-burst-f 0.86s ease-out infinite 0.09s; }
    .purchase-burst-32 { left: 92%; animation: purchase-burst-b 1.06s ease-out infinite 0.52s; }
    .purchase-burst-33 { left: 96%; animation: purchase-burst-e 0.94s ease-out infinite 0.81s; }
    .purchase-burst-34 { left: 10%; animation: purchase-burst-d 0.89s ease-out infinite 0.34s; }
    .purchase-burst-35 { left: 26%; animation: purchase-burst-a 1.04s ease-out infinite 0.96s; }
    .purchase-burst-36 { left: 42%; animation: purchase-burst-f 0.91s ease-out infinite 0.19s; }
    .purchase-burst-37 { left: 58%; animation: purchase-burst-c 1.09s ease-out infinite 0.69s; }
    .purchase-burst-38 { left: 74%; animation: purchase-burst-b 0.87s ease-out infinite 0.46s; }
    .purchase-burst-39 { left: 90%; animation: purchase-burst-e 1.01s ease-out infinite 0.13s; }
    .purchase-btn-wrap:hover .purchase-burst,
    [data-cosmetic-shell]:hover .purchase-btn-wrap .purchase-burst {
      display: block;
    }
    @keyframes cosmetic-spin {
      0%   { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .cosmetic-loading-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.6);
      border-radius: 0.75rem;
      z-index: 20;
    }
    .cosmetic-loading-spinner {
      width: 40px;
      height: 40px;
      border: 4px solid rgba(255,255,255,0.2);
      border-top-color: rgb(96,165,250);
      border-radius: 50%;
      animation: cosmetic-spin 0.8s linear infinite;
    }
  `,document.head.appendChild(e)}function E(e,t){return t!==null&&t>e}function D(e,t,r,i){let a=l`<span
    aria-hidden="true"
    class="shrink-0"
    style="width:${t}px"
  ></span>`;return E(r,i)?l`${e}<span
      class="flex flex-col items-center gap-0.5 leading-none"
    >
      <span class="font-black text-white"
        ><span class="sr-only">${n(`store.sale_now`)} </span
        >${b(r)??r}</span
      >
      <s
        data-sale-tag
        class="text-xs font-semibold text-white/55 decoration-aquarius decoration-2"
        ><span class="sr-only">${n(`store.sale_was`)} </span
        >${b(i)??i}</s
      > </span
    >${a}`:l`${e}<span>${b(r)??r}</span>${a}`}var O=new Set,k=`purchase-button-busy-changed`;function A(e,t){t?O.add(e):O.delete(e),window.dispatchEvent(new CustomEvent(k))}var j=class extends f{get busy(){return this.ownBusy||this.busyKey!==``&&O.has(this.busyKey)}createRenderRoot(){return this}get offersDollar(){return!!((this.product??this.dollarPrice)&&this.onPurchaseDollar)}get offersHard(){return this.shown(`hard`)!==null&&this.onPurchaseHard!==void 0}get offersSoft(){return this.shown(`soft`)!==null&&this.onPurchaseSoft!==void 0}get pricedItem(){return{priceHard:this.priceHard??void 0,priceSoft:this.priceSoft??void 0,listPriceHard:this.listPriceHard??void 0,listPriceSoft:this.listPriceSoft??void 0,promotion:this.promotion??void 0}}shown(e){return g(this.pricedItem,e)}constructor(){super(),this.product=null,this.dollarPrice=``,this.priceHard=null,this.priceSoft=null,this.listPriceHard=null,this.listPriceSoft=null,this.promotion=null,this.rarity=`common`,this.dollarLabelKey=``,this.priceSuffix=``,this.itemName=``,this.preflight=null,this.reserveDollar=!1,this.reserveHard=!1,this.reserveSoft=!1,this.inlineCheckout=null,this.insufficient=null,this.insufficientKey=``,this.confirmingPurchase=null,this.ownBusy=!1,this.lastMethod=`hard`,this.busyKey=``,this.onBusyChanged=()=>this.requestUpdate(),this.saleEndTimer=null,u(this,()=>p(window,k,this.onBusyChanged))}disconnectedCallback(){super.disconnectedCallback(),this.clearSaleEndTimer()}updated(e){super.updated(e),(e.has(`promotion`)||e.has(`confirmingPurchase`))&&this.scheduleSaleEnd()}scheduleSaleEnd(){this.clearSaleEndTimer();let e=Date.now(),t=[this.pricedItem,this.confirmingPurchase?.item].map(e=>e===void 0?null:h(e)).filter(t=>t!==null&&t>e);if(t.length===0)return;let n=Math.min(...t)-e;n>2**31-1||(this.saleEndTimer=setTimeout(()=>{this.saleEndTimer=null,this.scheduleSaleEnd(),this.requestUpdate()},n+1))}clearSaleEndTimer(){this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null}handleClick(e,t){e.stopPropagation(),this.executePurchase(t)}requestCurrencyPurchase(e){let t=e===`hard`?this.onPurchaseHard:this.onPurchaseSoft;if(!t||this.busy)return;this.lastMethod=e;let n=this.itemName,r=this.pricedItem,i=this.busyKey,a=this.preflight;a===null?this.confirmingPurchase={method:e,itemName:n,item:r,handler:t,busyKey:i}:(this.ownBusy=!0,a(e).then(a=>{a.ok?this.confirmingPurchase={method:e,itemName:n,item:r,handler:t,busyKey:i,balance:a.balance}:a.info&&(this.insufficient=a.info,this.insufficientKey=i)}).catch(e=>{console.error(`Purchase check failed`,e)}).finally(()=>{this.ownBusy=!1}))}confirmMessage(e){let{method:t,itemName:r,item:i,balance:a}=e,o=g(i,t)?.price??0,s=n(t===`hard`?`cosmetics.hard`:`cosmetics.soft`);return a===void 0?n(`store.confirm_purchase_body`,{item:r,amount:o,currency:s}):n(`store.confirm_purchase_body_left`,{item:r,amount:o,currency:s,left:a-o})}executePurchase(e,t=this.busyKey){!e||this.ownBusy||t!==``&&O.has(t)||(this.ownBusy=!0,t!==``&&A(t,!0),Promise.resolve().then(()=>e()).then(e=>{e&&(this.insufficient=e,this.insufficientKey=t)}).catch(e=>{console.error(`Purchase callback failed`,e),r(n(`store.purchase_failed`))}).finally(()=>{this.ownBusy=!1,t!==``&&A(t,!1)}))}showInsufficient(e){this.insufficient=e,this.insufficientKey=this.busyKey}renderDollarButton(){let e=this.dollarPrice||this.product?.price;return e?this.inlineCheckout?l`<inline-checkout
        class="block w-full"
        .request=${this.inlineCheckout.request}
        .amountCents=${this.inlineCheckout.amountCents}
        .successMessageKey=${this.inlineCheckout.successMessageKey}
        .placement=${this.inlineCheckout.placement}
        .priceLabel=${e}
        .onFallback=${this.onPurchaseDollar}
      ></inline-checkout>`:l`
      <button
        class="purchase-sparkle-btn relative overflow-hidden w-full min-h-11 px-2 py-1.5 bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded-lg text-base font-bold cursor-pointer transition-all duration-200 flex items-center justify-center
         hover:bg-blue-600 hover:border-blue-400 hover:text-white hover:shadow-[0_0_20px_rgba(96,165,250,0.6)]"
        ?disabled=${this.busy}
        @click=${e=>this.handleClick(e,this.onPurchaseDollar)}
      >
        <span class="purchase-sparkle-streak"></span>
        ${this.dollarLabelKey?l`${n(this.dollarLabelKey)} `:m}${e}${this.priceSuffix}
      </button>
    `:m}renderHardButton(){let e=this.shown(`hard`),t=E(e.price,e.listPrice);return l`
      <button
        class="purchase-sparkle-btn-hard relative overflow-hidden w-full min-h-11 px-2 py-1.5 ${t?`bg-blue-500/30 border-blue-400/70`:`bg-blue-500/20 border-blue-500/40`} text-blue-300 border rounded-lg text-base font-bold cursor-pointer transition-all duration-200 flex items-center justify-center gap-2
         hover:bg-blue-600 hover:border-blue-400 hover:text-white hover:shadow-[0_0_20px_rgba(96,165,250,0.6)]"
        ?disabled=${this.busy}
        @click=${e=>{e.stopPropagation(),this.requestCurrencyPurchase(`hard`)}}
      >
        ${D(l`<plutonium-icon
            .size=${20}
            style="margin-top:3px"
          ></plutonium-icon>`,20,e.price,e.listPrice)}
      </button>
    `}renderSoftButton(){let e=this.shown(`soft`),t=E(e.price,e.listPrice);return l`
      <button
        class="purchase-sparkle-btn-soft relative overflow-hidden w-full min-h-11 px-2 py-1.5 ${t?`bg-amber-600/30 border-amber-500/70`:`bg-amber-700/20 border-amber-700/30`} text-amber-600 border rounded-lg text-base font-bold cursor-pointer transition-all duration-200 flex items-center justify-center gap-2
         hover:bg-amber-700 hover:border-amber-600 hover:text-white hover:shadow-[0_0_20px_rgba(217,119,6,0.6)]"
        ?disabled=${this.busy}
        @click=${e=>{e.stopPropagation(),this.requestCurrencyPurchase(`soft`)}}
      >
        ${D(l`<cap-icon .size=${22} style="margin-top:3px"></cap-icon>`,22,e.price,e.listPrice)}
      </button>
    `}renderReservedLine(){return l`<span
      aria-hidden="true"
      class="invisible block w-full min-h-11 px-2 py-1.5 border rounded-lg text-base font-bold"
      >0</span
    >`}render(){let e=this.offersDollar,t=this.offersHard,r=this.offersSoft;if(!e&&!t&&!r)return m;let i=(!e&&this.reserveDollar?1:0)+(!e&&!t&&this.reserveHard?1:0);return l`
      <div
        class="no-game-portal w-full mt-2 relative purchase-btn-wrap"
        style="--purchase-particle-top: ${i*3}rem"
        aria-busy=${this.busy?`true`:m}
      >
        ${this.rarity===`common`?null:l`<span class="purchase-ember purchase-ember-0"></span>
                <span class="purchase-ember purchase-ember-1"></span>
                <span class="purchase-ember purchase-ember-2"></span>
                <span class="purchase-ember purchase-ember-3"></span>
                ${Array.from({length:40},(e,t)=>l`<span
                      class="purchase-burst purchase-burst-${t}"
                    ></span>`)}`}
        <div class="flex flex-col gap-1 w-full">
          ${e?this.renderDollarButton():this.reserveDollar?this.renderReservedLine():null}
          ${t?this.renderHardButton():this.reserveHard?this.renderReservedLine():null}
          ${r?this.renderSoftButton():this.reserveSoft?this.renderReservedLine():null}
        </div>
        ${this.busy?l`<div class="cosmetic-loading-overlay">
                <div class="cosmetic-loading-spinner"></div>
              </div>`:m}
      </div>
      ${this.confirmingPurchase?l`<confirm-dialog
              .heading=${n(`store.confirm_purchase_title`)}
              .message=${this.confirmMessage(this.confirmingPurchase)}
              variant="warning"
              @confirm=${()=>{let e=this.confirmingPurchase;if(this.confirmingPurchase=null,e){let t=g(e.item,e.method)?.price;this.executePurchase(()=>e.handler(t),e.busyKey)}}}
              @cancel=${()=>this.confirmingPurchase=null}
            ></confirm-dialog>`:m}
      <insufficient-currency-dialog
        .info=${this.insufficient}
        .returnFocus=${this.querySelector(this.lastMethod===`hard`?`.purchase-sparkle-btn-hard`:`.purchase-sparkle-btn-soft`)}
        @close=${()=>this.insufficient=null}
        @buy-caps=${()=>{this.insufficient=null,this.insufficientKey===this.busyKey&&this.requestCurrencyPurchase(`soft`)}}
      ></insufficient-currency-dialog>
    `}};s([a({type:Object})],j.prototype,`product`,void 0),s([a({type:String})],j.prototype,`dollarPrice`,void 0),s([a({type:Number})],j.prototype,`priceHard`,void 0),s([a({type:Number})],j.prototype,`priceSoft`,void 0),s([a({type:Number})],j.prototype,`listPriceHard`,void 0),s([a({type:Number})],j.prototype,`listPriceSoft`,void 0),s([a({type:Object})],j.prototype,`promotion`,void 0),s([a({type:String})],j.prototype,`rarity`,void 0),s([a({type:String})],j.prototype,`dollarLabelKey`,void 0),s([a({type:String})],j.prototype,`priceSuffix`,void 0),s([a({type:String})],j.prototype,`itemName`,void 0),s([a({attribute:!1})],j.prototype,`preflight`,void 0),s([a({type:Boolean})],j.prototype,`reserveDollar`,void 0),s([a({type:Boolean})],j.prototype,`reserveHard`,void 0),s([a({type:Boolean})],j.prototype,`reserveSoft`,void 0),s([a({type:Object})],j.prototype,`inlineCheckout`,void 0),s([a({type:Function})],j.prototype,`onPurchaseDollar`,void 0),s([a({type:Function})],j.prototype,`onPurchaseHard`,void 0),s([a({type:Function})],j.prototype,`onPurchaseSoft`,void 0),s([c()],j.prototype,`insufficient`,void 0),s([c()],j.prototype,`confirmingPurchase`,void 0),s([c()],j.prototype,`ownBusy`,void 0),s([a({type:String})],j.prototype,`busyKey`,void 0),j=s([e(`purchase-button`)],j);function M(e){let t=new Map;for(let n of e.querySelectorAll(`purchase-button`)){if(n.closest(`cosmetic-preview-modal`))continue;let e=n.closest(`cosmetic-card, custom-currency-card`)??n,r=t.get(e.offsetTop);r?r.push(n):t.set(e.offsetTop,[n])}for(let e of t.values()){let t=e.some(e=>e.offersDollar),n=e.some(e=>e.offersHard),r=e.some(e=>e.offersSoft);for(let i of e)i.reserveDollar=t,i.reserveHard=n,i.reserveSoft=r}}export{M as t};