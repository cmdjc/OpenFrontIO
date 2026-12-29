import{$ as e,$r as t,$s as n,$t as r,Aa as i,Ao as a,Ba as o,Bc as s,Bs as c,Ca as l,Cd as u,Dd as d,Du as f,Eo as p,Eu as m,Fa as h,Ha as g,Ia as _,Ic as ee,J as v,Jt as te,Kl as y,Ko as b,Ks as x,Kt as ne,Ld as S,Ma as C,Na as w,Oa as T,Od as re,Pa as ie,Q as ae,Qr as oe,Qs as E,Qt as D,Ra as se,Ro as ce,Ru as le,Sa as ue,So as de,To as O,Vc as fe,Wa as k,Wc as pe,X as me,Xs as he,Xt as ge,Y as _e,Ya as ve,Ys as A,Yt as ye,Z as be,Zr as xe,Zs as j,_o as Se,a as Ce,ac as M,al as we,ao as Te,at as N,au as P,co as Ee,ct as De,ds as Oe,ec as F,en as ke,et as Ae,fo as je,go as Me,hd as Ne,ho as I,i as Pe,it as Fe,iu as L,jo as Ie,ka as Le,ko as R,ls as Re,md as ze,mo as Be,n as Ve,nc as z,nl as He,nt as Ue,ol as We,oo as Ge,ot as Ke,pc as qe,po as Je,qs as Ye,qt as B,r as Xe,ri as Ze,rl as Qe,ro as V,rt as $e,ru as et,so as H,ss as tt,st as nt,t as rt,tc as it,tt as at,uo as ot,us as st,vu as ct,x as lt,xo as ut,zc as dt,zd as ft}from"./index-BP5UytV8.js";import"./CosmeticCard-lf7sVeFS.js";import{t as pt}from"./PurchaseButton-nI9CylAi.js";import{t as mt}from"./ProgressiveList-DNNRhNjv.js";import{a as ht}from"./PlayerCard-WM8v8ZWJ.js";import{t as gt}from"./CosmeticPreviewBubble-BKK5VgHa.js";import"./CosmeticPreviewModal-tOmsvffF.js";import"./CurrencyDisplay-Dldq2-C2.js";import"./PlutoniumIcon-BjHbToKT.js";import{starterPackCardView as _t}from"./StarterPackCard-CMTskUoE.js";import"./InsufficientCurrencyDialog-BL2ZyLSK.js";import{t as vt}from"./LeaderboardTribeTable-BeXjMfI1.js";import{n as yt}from"./EquippedCosmetics-CaBmI-AZ.js";var bt=3e4,xt=15e3,St=6e4;function Ct(e){let t=Math.random();return Math.round(e?St*(1+.2*t):xt*(.8+.4*t))}var wt=class{constructor(e){this.host=e,this.periods=new Map,this.timer=null,this.running=!1,this.generation=0}state(e){return this.periods.get(e)?.state??`none`}get busy(){return this.running}start(e,t){for(let t of e)this.periods.has(t)||this.periods.set(t,{state:`running`,attempts:0});if(this.running)return;this.running=!0;let n=this.generation;t?this.timer=setTimeout(()=>{this.timer=null,this.attempt(n,0)},1+Math.floor(Math.random()*29999)):this.attempt(n,0)}retry(e){this.periods.delete(e),this.start([e],!1)}reset(){this.generation++,this.timer!==null&&clearTimeout(this.timer),this.timer=null,this.running=!1,this.periods.clear()}async attempt(e,t){if(this.host.done()){this.finish();return}for(let e of this.periods.values())e.state===`running`&&e.attempts++;let n=this.host.signature?.()??null;try{await this.host.load()}catch{}if(e!==this.generation)return;if(this.host.done()){this.finish();return}let r=!1;for(let e of this.periods.values())e.state===`running`&&(e.attempts>8?e.state=`finished`:r=!0);if(t<8||r){this.host.redraw();let r=n!==null&&n===(this.host.signature?.()??null);this.timer=setTimeout(()=>{this.timer=null,this.attempt(e,t+1)},Ct(r))}else this.finish()}finish(){this.running=!1;for(let e of this.periods.values())e.state===`running`&&(e.state=`finished`);this.host.redraw()}},Tt={kind:`tab`,tab:`cosmetics`,subTab:`card`},Et=1904,U=class extends F{constructor(...e){super(...e),this.cosmetics=null,this.flares=[],this.tracker=null,this.requestedItem=null,this.username=``,this.badge=null,this.selected=null,this.previewing=null}createRenderRoot(){return this}willUpdate(e){e.has(`requestedItem`)&&this.requestedItem===null&&(this.selected=null)}updated(){this.showRequested();let e=this.tracker;if(e!==null){for(let t of this.querySelectorAll(`[data-card-store-item]`))e.observe(t,t.dataset.cardStoreItem,Tt);e.releaseDetached()}}showRequested(){let e=this.requestedItem;if(e===null||e===this.selected)return;let t=[...this.querySelectorAll(`[data-card-store-item]`)].find(t=>t.dataset.cardStoreItem===e);t!==void 0&&(this.selected=e,t.scrollIntoView({block:`center`}),this.updateComplete.then(async()=>{await t.querySelector(`purchase-button`)?.updateComplete,t.scrollIntoView({block:`center`}),t.querySelector(`purchase-button button:not([disabled])`)?.focus({preventScroll:!0})}),this.dispatchEvent(new CustomEvent(`requested-item-shown`,{bubbles:!0,composed:!0})))}buy(e,t,n,r){this.tracker?.click(`${e}:${t.name}`,Tt);let i={type:e,cosmetic:t,colorPalette:null,relationship:`purchasable`,key:`${e}:${t.name}`};return o(i,n,Tt,r)}preview(e,t){return e===`cardBackground`||e===`cardTitle`?M`<player-card
        size="thumb"
        .view=${ht({username:``,clanTag:null,badge:null,card:{background:e===`cardBackground`?t.name:void 0,title:e===`cardTitle`?t.name:void 0,trackers:[]}},this.cosmetics)}
      ></player-card>`:M`<div
      class="grid h-16 w-40 place-items-center rounded-lg bg-black/30 px-2 text-center text-sm font-bold"
    >
      ${R(e,t)}
    </div>`}previewView(e,t){return ht({username:this.username,clanTag:null,badge:this.badge,card:{background:e===`cardBackground`?t.name:void 0,title:e===`cardTitle`?t.name:void 0,trackers:e===`cardTracker`?[{stat:t.stat,value:Et}]:[]}},this.cosmetics)}closePreview(){this.previewing=null}renderPreview(){let e=this.previewing;return e===null?z:M`<card-item-preview
      .entry=${e}
      .view=${this.previewView(e.type,e.item)}
      .note=${e.type===`cardTracker`?y(`inventory_card.preview_sample`):``}
      .onClose=${()=>this.previewing=null}
    ></card-item-preview>`}render(){let e=a(this.cosmetics);if(e.length===0)return M`<p class="p-6 text-center text-white/60">
        ${y(`store.no_card_items`)}
      </p>`;let t=new Set(this.flares),n=ft(this.flares);return M`<div class="flex flex-wrap justify-center gap-3 p-3">
      ${e.map(({type:e,item:r})=>{let i=`${e}:${r.name}`,a=this.selected===i;return M`<div
          data-card-store-item=${i}
          data-cosmetic-shell
          data-cosmetic-rarity=${String(r.rarity)}
          ?data-card-store-selected=${a}
          class="flex w-44 flex-col gap-1.5 rounded-xl border-2 p-2 text-white ${a?`ring-4 ring-sky-400 ring-offset-2 ring-offset-black`:``}"
        >
          <button
            type="button"
            data-card-store-preview
            aria-label=${y(`inventory_card.preview`,{name:R(e,r)})}
            class="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            @click=${()=>this.previewing={type:e,item:r}}
          >
            ${this.preview(e,r)}
          </button>
          <span
            class="text-[10px] font-bold uppercase tracking-wider text-white/50"
            >${y(`win_modal.loadout_type_${e}`)}</span
          >
          <span class="truncate text-sm font-bold"
            >${R(e,r)}</span
          >
          ${!n&&(e===`cardTitle`||e===`cardTracker`)?M`<span
                  data-card-store-needs-card
                  class="text-[11px] font-bold text-amber-300"
                  >${y(`store.card_item_needs_background`)}</span
                >`:z}
          ${t.has(i)?M`<span
                  class="rounded-md bg-white/10 py-1 text-center text-xs font-bold"
                  >${y(`my_card.owned`)}</span
                >`:M`<purchase-button
                  .priceHard=${r.priceHard??null}
                  .priceSoft=${r.priceSoft??null}
                  .listPriceHard=${r.listPriceHard??null}
                  .listPriceSoft=${r.listPriceSoft??null}
                  .promotion=${r.promotion??null}
                  .rarity=${String(r.rarity)}
                  .itemName=${R(e,r)}
                  .onPurchaseHard=${t=>this.buy(e,r,`hard`,t)}
                  .onPurchaseSoft=${t=>this.buy(e,r,`soft`,t)}
                ></purchase-button>`}
        </div>`})}
      ${this.renderPreview()}
    </div>`}};A([E({attribute:!1})],U.prototype,`cosmetics`,void 0),A([E({attribute:!1})],U.prototype,`flares`,void 0),A([E({attribute:!1})],U.prototype,`tracker`,void 0),A([E({attribute:!1})],U.prototype,`requestedItem`,void 0),A([E({attribute:!1})],U.prototype,`username`,void 0),A([E({attribute:!1})],U.prototype,`badge`,void 0),A([j()],U.prototype,`selected`,void 0),A([j()],U.prototype,`previewing`,void 0),U=A([n(`card-store-grid`)],U);var W=20,Dt=2e3,G=class extends F{constructor(...e){super(...e),this.amount=100,this.currentPlacement=()=>{try{return this.placement?.()}catch{return}},this.buy=async()=>{let e=this.currentPlacement(),t=await Me({kind:`custom_currency`,hardAmount:this.amount,...e?{placement:e}:{}}),n=Je(t,`store.custom_currency_purchase_success`);n!==null&&await x(n)},this.activateListener={capture:!0,handleEvent:e=>{try{let t=e.target;if(!(t instanceof Element)||t.closest(`purchase-button`)===null)return;this.onActivate?.()}catch{}}}}createRenderRoot(){return this}clamp(e){return Number.isFinite(e)?Math.min(Dt,Math.max(W,Math.floor(e))):W}get priceDollars(){return(this.amount/20).toFixed(2)}onSlider(e){this.amount=this.clamp(Number(e.target.value))}onInputChange(e){this.amount=this.clamp(Number(e.target.value))}render(){let e=`$${this.priceDollars}`;return M`
      <article
        data-custom-currency-card
        data-cosmetic-shell
        data-cosmetic-rarity="common"
        style="background:linear-gradient(to top, rgba(80,80,80,0.55) 0%, rgba(15,15,20,0.85) 100%);border-color:rgba(255,255,255,0.15)"
        class="relative flex h-full w-full flex-col items-center overflow-visible rounded-xl border border-white/20 transition-all duration-200 ease-out hover:-translate-y-1 hover:z-10 hover:shadow-[0_0_10px_rgba(255,255,255,0.5)]"
      >
        <span
          data-custom-currency-name
          class="w-full whitespace-normal break-words px-3 pt-3 text-center text-sm font-bold leading-tight text-white"
          >${y(`store.custom_amount`)}</span
        >

        <div
          data-cosmetic-main
          class="group relative flex w-full flex-col items-center gap-2 rounded-xl px-3 pb-3 pt-2"
        >
          <div
            data-custom-currency-preview
            class="relative flex w-full aspect-square flex-col items-center justify-center gap-1 overflow-hidden rounded-lg bg-white/5 p-2"
          >
            <plutonium-icon class="block shrink-0" .size=${64}></plutonium-icon>
            <label for="custom-plutonium-amount" class="sr-only"
              >${y(`store.plutonium_amount`)}</label
            >
            <input
              id="custom-plutonium-amount"
              type="number"
              class="custom-plutonium-input w-full min-w-0 max-w-24 text-center bg-black/30 border border-green-500/30 rounded px-1 py-0.5 text-lg font-black leading-none text-green-400 outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/40"
              aria-label=${y(`store.plutonium_amount`)}
              min=${W}
              max=${Dt}
              step="1"
              .value=${String(this.amount)}
              @change=${this.onInputChange}
            />
            <span
              class="text-[10px] font-bold leading-none text-white/50 uppercase"
              >${y(`cosmetics.hard`)}</span
            >
            <span
              data-custom-currency-price
              class="pt-0.5 text-sm font-bold leading-none text-blue-300"
              >${e}</span
            >
          </div>

          <input
            type="range"
            class="w-full accent-green-500 cursor-pointer"
            aria-label=${y(`store.plutonium_amount`)}
            min=${W}
            max=${Dt}
            step="1"
            .value=${String(this.amount)}
            @input=${this.onSlider}
          />
        </div>

        <div
          data-cosmetic-action
          class="mt-auto w-full px-3 pb-3 pt-2"
          @click=${this.activateListener}
        >
          <purchase-button
            class="block w-full"
            .dollarPrice=${e}
            .onPurchaseDollar=${this.buy}
            .inlineCheckout=${{request:{kind:`custom_currency`,hardAmount:this.amount},amountCents:this.amount*5,successMessageKey:`store.custom_currency_purchase_success`,placement:this.currentPlacement}}
          ></purchase-button>
        </div>
      </article>
    `}};A([j()],G.prototype,`amount`,void 0),A([E({attribute:!1})],G.prototype,`placement`,void 0),A([E({attribute:!1})],G.prototype,`onActivate`,void 0),G=A([n(`custom-currency-card`)],G);var K=class extends F{constructor(){super(),this.cosmetics=null,this.userMeResponse=!1,this.mode=`select`,this.affiliateCode=null,this.search=``,this.effectType=null,this.tabbed=!1,this.focusedKey=null,this.activeType=d[0],this.activeNukeType=re[0],this.userSettings=new f,this.renderedItems=[],this.pages=new mt(this),this._onChange=()=>this.requestUpdate(),P(this,()=>L(window,`${m}:${ct}`,this._onChange))}createRenderRoot(){return this}select(e,t,n){this.userSettings.setSelectedEffectName(e,t??void 0),n!==void 0&&window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:y(`inventory.selected_cosmetic`,{name:O(n)}),duration:2e3}})),this.requestUpdate()}effectiveEffectType(){return this.tabbed?this.activeType:this.effectType??this.activeType}activeSlot(){let e=this.effectiveEffectType();return e===`nukeExplosion`?this.activeNukeType:e}resolvedItems(){let e=this.resolvedCache;if(e?.cosmetics===this.cosmetics&&e.userMeResponse===this.userMeResponse&&e.affiliateCode===this.affiliateCode)return e.items;let t=k(this.cosmetics,this.userMeResponse,this.affiliateCode);return this.resolvedCache={cosmetics:this.cosmetics,userMeResponse:this.userMeResponse,affiliateCode:this.affiliateCode,items:t},t}emitActiveSlot(e=this.resolvedItems()){let t=this.effectiveEffectType(),n=this.activeSlot(),r=this.userSettings.getSelectedEffectName(n),i=r?e.find(e=>e.type===`effect`&&e.effectType===t&&e.cosmetic?.name===r&&this.slotForTile(t,e)===n)??null:null;this.onActiveSlotChange?.({effectType:t,slot:n,resolved:i})}selectEffectType(e){this.activeType=e;let t=this.resolvedItems();this.emitActiveSlot(t),this.emitVisiblePurchaseItems(t)}selectNukeType(e){this.activeNukeType=e;let t=this.resolvedItems();this.emitActiveSlot(t),this.emitVisiblePurchaseItems(t)}slotForTile(e,t){return e===`nukeExplosion`?this.nukeTypeOf(t)??this.activeNukeType:e}matchesSearch(e){let t=this.search.trim().toLowerCase();if(!t)return!0;let n=e.cosmetic?.name;return n?n.toLowerCase().includes(t)||ve(`effects`,n).toLowerCase().includes(t):!1}itemsForType(e,t){let n=e.filter(e=>e.type===`effect`&&e.cosmetic!==null&&e.effectType===t&&this.matchesSearch(e));if(this.mode===`purchase`){let e=H();return n.filter(t=>t.relationship===`purchasable`&&B(t.cosmetic,e))}return n.filter(e=>e.relationship===`owned`)}visiblePurchaseItems(e){let t=this.tabbed?this.activeType:this.effectType;return(t?[t]:d).flatMap(t=>{let n=this.itemsForType(e,t);return t===`nukeExplosion`?n.filter(e=>this.nukeTypeOf(e)===this.activeNukeType):n})}emitVisiblePurchaseItems(e){this.mode===`purchase`&&this.onVisiblePurchaseItemsChange?.(this.visiblePurchaseItems(e??this.resolvedItems()))}updated(e){(e.has(`cosmetics`)||e.has(`userMeResponse`)||e.has(`affiliateCode`)||e.has(`mode`)||e.has(`search`)||e.has(`effectType`)||e.has(`tabbed`))&&this.emitVisiblePurchaseItems(this.renderedItems)}renderTile(e,t){if(this.mode===`purchase`)return M`<cosmetic-card
        data-store-product
        data-cosmetic-key=${t.key}
        class="block h-full min-w-0"
        showNewBadge
        showLeavingFoot
        .season=${this.cosmetics?.season??null}
        .swapBand=${this.swapBandFor?.(t)??null}
        .resolved=${t}
        state=${t.key===this.focusedKey?`focused`:`idle`}
        .onActivate=${()=>this.onPurchaseFocus?.(t)}
        .actionContent=${this.renderPurchaseAction?.(t)??z}
      ></cosmetic-card>`;let n=t.cosmetic?.name??null,r=this.userSettings.getSelectedEffectName(e);return M`<cosmetic-card
      .resolved=${t}
      state=${n===null&&r===null||n!==null&&r===n?`equipped`:`idle`}
      .onActivate=${()=>this.select(e,n,t)}
    ></cosmetic-card>`}nukeTypeOf(e){let t=e.cosmetic;return t&&S(t)?t.attributes.nukeType:null}renderNukeTypeTabBar(){return M`
      <div class="flex items-center justify-center gap-2 px-4 pt-3">
        ${re.map(e=>{let t=this.activeNukeType===e;return M`<button
            class="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-colors ${t?`bg-blue-600 text-white`:`bg-white/5 text-white/50 hover:text-white/80 hover:bg-white/10`}"
            @click=${()=>this.selectNukeType(e)}
          >
            ${y(`effects.nukeType.${e}`)}
          </button>`})}
      </div>
    `}renderTabBar(){return M`
      <div
        class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-white/10 px-4"
      >
        ${d.map(e=>{let t=this.activeType===e;return M`<button
            class="-mb-px max-w-full shrink-0 whitespace-normal border-b-2 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${t?`border-malibu-blue text-aquarius`:`border-transparent text-white/40 hover:text-white/70`}"
            @click=${()=>this.selectEffectType(e)}
          >
            ${y(`effects.type.${e}`)}
          </button>`})}
      </div>
    `}renderUnequip(){if(this.mode!==`select`||!this.tabbed&&this.effectType===null)return z;let e=this.activeSlot(),t=this.userSettings.getSelectedEffectName(e);return M`<div class="flex justify-end px-4 pt-3">
      <button
        type="button"
        data-effects-unequip
        ?disabled=${t===null}
        class="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
        @click=${()=>this.select(e,null)}
      >
        ${y(`inventory.unequip`)}
      </button>
    </div>`}render(){let e=this.resolvedItems();this.renderedItems=e;let t=this.tabbed?this.activeType:this.effectType,n=t?[t]:d,r=t===`nukeExplosion`,i=n.map(t=>{let n=this.itemsForType(e,t);return t===`nukeExplosion`&&(n=n.filter(e=>this.nukeTypeOf(e)===this.activeNukeType)),{type:t,items:n}}).filter(e=>e.items.length>0),a;a=i.length===0?t&&this.mode===`select`?M`<p
              data-effects-empty=${t}
              class="px-4 pt-4 pb-8 text-center text-sm font-medium text-white/60"
            >
              ${y(`inventory.no_owned_effects_of_type`,{type:y(`effects.type.${t}`)})}
            </p>`:t?M`<div class="p-4"></div>`:M`<div
                class="text-white/40 text-sm font-bold uppercase tracking-wider text-center py-8"
              >
                ${y(`store.no_effects`)}
              </div>`:M`
        <div class="flex flex-col gap-4 p-4">
          ${i.map(e=>{let n=this.pages.page(`effects-${e.type}`,`${this.mode}:${this.activeNukeType}:${this.search}`,e.items);return M`
              <div class="flex flex-col">
                ${t?z:M`<h3
                        class="text-white/70 text-sm font-black uppercase tracking-wider px-2 pb-2 mb-2 border-b border-white/10"
                      >
                        ${y(`effects.type.${e.type}`)}
                      </h3>`}
                ${!t&&e.type===`nukeExplosion`?this.renderNukeTypeTabBar():z}
                <div
                  data-effects-items
                  class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                >
                  ${n.items.map(t=>this.renderTile(this.slotForTile(e.type,t),t))}
                  ${n.more}
                </div>
              </div>
            `})}
        </div>
      `;let o=r?this.renderNukeTypeTabBar():z,s=this.renderUnequip();return this.tabbed?M`${this.renderTabBar()}${o}${s}${a}`:M`${o}${s}${a}`}};A([E({attribute:!1})],K.prototype,`cosmetics`,void 0),A([E({attribute:!1})],K.prototype,`userMeResponse`,void 0),A([E({type:String})],K.prototype,`mode`,void 0),A([E({attribute:!1})],K.prototype,`affiliateCode`,void 0),A([E({type:String})],K.prototype,`search`,void 0),A([E({type:String})],K.prototype,`effectType`,void 0),A([E({type:Boolean})],K.prototype,`tabbed`,void 0),A([E({attribute:!1})],K.prototype,`onActiveSlotChange`,void 0),A([E({attribute:!1})],K.prototype,`swapBandFor`,void 0),A([E({attribute:!1})],K.prototype,`onPurchaseFocus`,void 0),A([E({attribute:!1})],K.prototype,`onVisiblePurchaseItemsChange`,void 0),A([E({attribute:!1})],K.prototype,`renderPurchaseAction`,void 0),A([E({type:String})],K.prototype,`focusedKey`,void 0),A([j()],K.prototype,`activeType`,void 0),A([j()],K.prototype,`activeNukeType`,void 0),K=A([n(`effects-grid`)],K);var Ot=class extends F{createRenderRoot(){return this}constructor(){super(),this.linked=null,this._onUserMe=e=>{this.linked=b(e.detail)},P(this,()=>L(document,`userMeResponse`,this._onUserMe))}connectedCallback(){super.connectedCallback();let e=ce();e!==null&&(this.linked=b(e.response))}render(){return this.linked===!1?M`<div class="no-game-portal flex items-center">
      <button
        class="px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-200 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 cursor-pointer hover:bg-red-500/30"
        data-i18n="common.not_logged_in"
        @click=${()=>{c(`not_logged_in`)}}
      >
        ${y(`common.not_logged_in`)}
      </button>
    </div>`:M``}};A([j()],Ot.prototype,`linked`,void 0),Ot=A([n(`not-logged-in-warning`)],Ot);var q=class extends F{createRenderRoot(){return this}constructor(){super(),this.pack=null,this.actionContent=z,this.portal=null,this.onKeyDown=e=>{e.key===`Escape`&&this.close()},this.relayPreview=e=>{e.stopPropagation(),this.openPreview(e.detail)},P(this,()=>L(window,`keydown`,this.onKeyDown))}connectedCallback(){super.connectedCallback(),this.portal=document.createElement(`div`),document.body.appendChild(this.portal)}disconnectedCallback(){this.portal&&=(it(M``,this.portal),this.portal.remove(),null),super.disconnectedCallback()}close(){this.dispatchEvent(new CustomEvent(`close`))}openPreview(e){gt(e)&&this.dispatchEvent(new CustomEvent(`open-cosmetic-preview`,{bubbles:!0,composed:!0,detail:e}))}render(){return this.portal&&it(this.pack?this.renderOverlay(this.pack):M``,this.portal),M``}renderOverlay(e){let t=e.cosmetic,n=e.packItems??[];return M`<div
      class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
      @click=${e=>{e.target===e.currentTarget&&this.close()}}
      @open-cosmetic-preview=${this.relayPreview}
    >
      <div
        data-pack-contents
        role="dialog"
        aria-label=${t.displayName}
        class="relative mx-4 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl"
      >
        <button
          type="button"
          aria-label=${y(`common.close`)}
          @click=${()=>this.close()}
          class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-xl leading-none text-white/50 transition-all hover:bg-white/10 hover:text-white"
        >
          ×
        </button>
        <h2 class="mb-1 pr-8 text-lg font-bold text-white">
          ${t.displayName}
        </h2>
        ${t.description?M`<p class="mb-4 text-sm text-white/60">
                ${t.description}
              </p>`:M`<div class="mb-4"></div>`}
        ${n.length===0?M`<p class="py-6 text-center text-sm text-white/50">
                ${y(`store.pack_no_items`)}
              </p>`:M`<div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                ${n.map(e=>M`<div
                      data-pack-contents-item=${e.key}
                      class="flex min-w-0 flex-col items-center gap-1"
                    >
                      <cosmetic-card
                        class="block w-full"
                        .resolved=${e}
                        .onActivate=${e=>this.openPreview(e)}
                      ></cosmetic-card>
                      <span
                        data-pack-contents-type
                        class="text-[10px] font-bold uppercase tracking-wider text-white/50"
                        >${p(e)}</span
                      >
                    </div>`)}
              </div>`}
        ${this.actionContent===z?z:M`<div data-pack-contents-action class="mx-auto mt-4 max-w-xs">
                ${this.actionContent}
              </div>`}
      </div>
    </div>`}};A([E({attribute:!1})],q.prototype,`pack`,void 0),A([E({attribute:!1})],q.prototype,`actionContent`,void 0),q=A([n(`pack-contents-dialog`)],q);var J=class extends F{constructor(...e){super(...e),this.tribeName=``,this.stats=null,this.loadSeq=0}createRenderRoot(){return this}updated(e){e.has(`tribeName`)&&this.tribeName!==``&&this.load(this.tribeName)}async load(e){let t=++this.loadSeq;this.stats=null;let n=await ee(e);t===this.loadSeq&&(this.stats=n)}renderFigures(e){return M`<div class="grid grid-cols-2 gap-2">
      <div
        class="bg-surface rounded-lg border border-white/10 px-3 py-2 flex flex-col"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-white/40"
        >
          ${y(`store.tribe_stats_games`)}
        </span>
        <span class="font-mono text-lg text-white">
          ${e.gamesAppeared.toLocaleString()}
        </span>
      </div>
      <div
        class="bg-surface rounded-lg border border-white/10 px-3 py-2 flex flex-col"
        title=${y(`leaderboard_modal.tribes_reach_value_tooltip`,{count:e.playerReach.toLocaleString()})}
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-white/40"
        >
          ${y(`leaderboard_modal.tribes_reach`)}
        </span>
        <span class="font-mono text-lg text-white">
          ${e.playerReach.toLocaleString()}
        </span>
      </div>
    </div>`}renderStats(e){let t=vt(e.window.start),n=vt(e.window.end),r=t!==null&&n!==null?y(`store.tribe_stats_window`,{days:e.window.days,start:t,end:n}):y(`store.tribe_stats_window_short`,{days:e.window.days});return M`<div class="flex flex-col gap-4">
      <div class="flex items-center gap-2 text-sm">
        <span class="text-white/40 font-medium">
          ${y(`store.tribe_stats_owner`)}
        </span>
        <player-name
          class="min-w-0"
          .username=${e.ownerUsername}
          .publicId=${e.ownerPublicId}
        ></player-name>
      </div>
      <section class="flex flex-col gap-2">
        <h3 class="text-xs font-bold uppercase tracking-wider text-white/60">
          ${r}
        </h3>
        ${this.renderFigures(e.window)}
      </section>
      <section class="flex flex-col gap-2">
        <h3 class="text-xs font-bold uppercase tracking-wider text-white/60">
          ${y(`store.tribe_stats_lifetime`)}
        </h3>
        ${this.renderFigures(e.lifetime)}
      </section>
    </div>`}renderBody(){return this.stats===null?t():this.stats===!1?M`<p class="text-sm font-medium text-red-400">
        ${y(`store.tribe_stats_failed`)}
      </p>`:this.renderStats(this.stats)}renderBoostedBadge(){if(this.stats===null||this.stats===!1)return z;let e=this.stats.activeBoosts;return e===0?z:M`<span
      class="shrink-0 text-xs font-bold text-amber-300 bg-amber-400/10 border border-amber-400/20 rounded px-2 py-0.5"
    >
      ${y(`store.tribe_stats_boosted`,{multiplier:e+1})}
    </span>`}render(){let e=this.stats!==null&&this.stats!==!1?this.stats.name:this.tribeName;return M`<div class="flex flex-col gap-4">
      ${xe({titleContent:M`<span
          class="text-white text-xl font-bold tracking-wide break-words hyphens-auto min-w-0 inline-flex items-center gap-2"
        >
          ${e} ${this.renderBoostedBadge()}
        </span>`,onBack:()=>this.dispatchEvent(new CustomEvent(`back`)),ariaLabel:y(`common.back`),padded:!1,showDivider:!1})}
      ${this.renderBody()}
    </div>`}};A([E({attribute:!1})],J.prototype,`tribeName`,void 0),A([j()],J.prototype,`stats`,void 0),J=A([n(`tribe-stats-view`)],J);var Y,kt=100,At={pending:`active`,live:`active`,rejected:`rejected`,revoked:`rejected`},jt={active:{labelKey:`store.tribe_status_active`,classes:`bg-green-500/20 text-green-300 border-green-500/30`},rejected:{labelKey:`store.tribe_status_rejected`,classes:`bg-red-500/20 text-red-300 border-red-500/30`}},X=Y=class extends F{constructor(...e){super(...e),this.userMeResponse=!1,this.data=null,this.purchasing=!1,this.notice=null,this.tribeNamesConfig=null,this.boostingId=null,this.boostNotice=null,this.insufficientInfo=null,this.statsName=null,this.loadStarted=!1,this.submit=async e=>{if(e.preventDefault(),this.purchasing)return;let t=this.input?.value.trim()??``;if(t.length===0){this.notice={kind:`error`,text:y(`store.tribe_name_required`)};return}if(this.hardBalance<0){this.notice={kind:`error`,text:this.debtText(-this.hardBalance)};return}this.purchasing=!0,this.notice=null;let n=await pe(t);if(this.purchasing=!1,n.ok)this.input&&(this.input.value=``),this.notice={kind:`success`,text:y(`store.tribe_purchase_live`,{name:n.data.displayName})},await this.refreshAfterPurchase();else if(n.code===`debt`)this.notice={kind:`error`,text:y(`store.pack_debt`,{debt:n.debt})},await this.refreshAfterPurchase();else if(n.code===`insufficient_balance`){let e=await this.refreshAfterPurchase(),n=this.price;if(n===null||e===!1){this.notice={kind:`error`,text:y(`store.purchase_failed`)};return}let r=Y.hardBalanceOf(e),i=Y.balanceOutcome(r,n);if(i!==`shortfall`){this.notice={kind:`error`,text:i===`debt`?this.debtText(-r):y(`store.purchase_failed`)};return}this.showInsufficient(t,n,r)}else if(n.code===`duplicate`)this.notice={kind:`error`,text:y(`store.tribe_duplicate`)};else if(n.code===`rate_limited`){let e=n.retryAfterSeconds;this.notice={kind:`error`,text:e&&e>0?y(`store.tribe_rate_limited`,{seconds:e}):y(`store.purchase_failed`)}}else this.notice={kind:`error`,text:Y.refusalText(n)}},this.boost=async e=>{let t=this.tribeNamesConfig;if(t===null||this.boostingId!==null)return;let n=t.boostPriceHard;if(this.hardBalance<0){this.boostNotice={kind:`error`,text:this.debtText(-this.hardBalance)};return}if(this.hardBalance<n){this.showInsufficient(e.displayName,n,this.hardBalance);return}if(!await Ye(y(`store.tribe_boost_confirm`,{name:e.displayName,price:n,days:t.boostDurationDays}),{heading:y(`store.tribe_boost_heading`),variant:`warning`}))return;this.boostingId=e.id,this.boostNotice=null;let r=await qe(e.id,crypto.randomUUID());if(this.boostingId=null,r.ok)this.boostNotice={kind:`success`,text:y(`store.tribe_boost_success`,{name:e.displayName})},await this.refreshAfterPurchase();else if(r.code===`debt`)this.boostNotice={kind:`error`,text:y(`store.pack_debt`,{debt:r.debt})},await this.refreshAfterPurchase();else if(r.code===`insufficient_balance`){let t=await this.refreshAfterPurchase();if(t===!1){this.boostNotice={kind:`error`,text:y(`store.tribe_boost_failed`)};return}let r=Y.hardBalanceOf(t),i=Y.balanceOutcome(r,n);if(i!==`shortfall`){this.boostNotice={kind:`error`,text:i===`debt`?this.debtText(-r):y(`store.tribe_boost_failed`)};return}this.showInsufficient(e.displayName,n,r)}else r.code===`not_found`?(this.boostNotice={kind:`error`,text:y(`store.tribe_boost_gone`)},await this.load()):this.boostNotice={kind:`error`,text:y(`store.tribe_boost_failed`)}}}createRenderRoot(){return this}updated(){!this.loadStarted&&this.userMeResponse!==!1&&(this.loadStarted=!0,this.load())}async load(){let[e,t]=await Promise.all([dt(),Le()]);this.data=e,this.tribeNamesConfig=t?.tribeNames??null}get price(){return this.tribeNamesConfig?.priceHard??null}get hardBalance(){return this.userMeResponse===!1?0:this.userMeResponse.player.currency?.hard??0}async refreshAfterPurchase(){await this.load(),fe();let e=await s();return e!==!1&&(document.dispatchEvent(new CustomEvent(`userMeResponse`,{detail:e,bubbles:!0,cancelable:!0})),e)}static hardBalanceOf(e){return e===!1?0:e.player.currency?.hard??0}static balanceOutcome(e,t){return e<0?`debt`:t-e<=0?`unexplained`:`shortfall`}static refusalText(e){switch(e.code){case`length`:return y(`store.tribe_name_length`,{min:e.min,max:e.max});case`invalid_charset`:return y(`store.tribe_name_charset`);case`invalid_no_letter`:return y(`store.tribe_name_no_letter`);case`not_allowed`:return y(`store.tribe_name_not_allowed`);default:return y(`store.purchase_failed`)}}debtText(e){return y(`store.pack_debt`,{debt:String(e)})}showInsufficient(e,t,n){this.insufficientInfo={currency:y(`cosmetics.hard`),shortfall:Math.max(1,t-n),item:e,canTopUp:!0}}renderLoginPrompt(){return M`<div
      class="flex flex-col items-center justify-center gap-4 py-16 text-center"
    >
      <p class="text-white/60 font-medium">
        ${y(`store.tribes_login_required`)}
      </p>
      <button
        class="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider text-sm transition-colors cursor-pointer"
        @click=${()=>c(`tribes`)}
      >
        ${y(`main.sign_in`)}
      </button>
    </div>`}renderPurchaseCard(){let e=this.price;return M`<section
      class="bg-surface rounded-xl border border-white/10 p-6 flex flex-col gap-3"
    >
      <h3 class="text-lg font-bold text-white">
        ${y(`store.tribes_purchase_heading`)}
      </h3>
      <p class="text-white/60 text-sm leading-relaxed">
        ${y(`store.tribes_purchase_description`)}
      </p>
      <form class="flex flex-col sm:flex-row gap-2" @submit=${this.submit}>
        <label for="tribe-name-input" class="sr-only"
          >${y(`store.tribe_name_placeholder`)}</label
        >
        <input
          id="tribe-name-input"
          type="text"
          maxlength=${kt}
          placeholder=${y(`store.tribe_name_placeholder`)}
          class="flex-1 min-w-0 bg-black/30 border border-white/10 rounded px-3 py-2 text-white outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/40"
          ?disabled=${this.purchasing}
        />
        <button
          type="submit"
          class="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded px-4 py-2 whitespace-nowrap transition-colors cursor-pointer"
          ?disabled=${this.purchasing||e===null}
        >
          ${y(`store.purchase_tribe_button`)}
          ${e===null?``:M`<span class="flex items-center gap-1">
                  <plutonium-icon .size=${18}></plutonium-icon>${e}
                </span>`}
        </button>
      </form>
      ${this.notice?M`<p
              class="text-sm font-medium ${this.notice.kind===`success`?`text-green-400`:`text-red-400`}"
            >
              ${this.notice.text}
            </p>`:``}
    </section>`}renderBoostStatus(e){let t=e.activeBoosts??0;if(t===0)return z;let n=t===1?y(`store.tribe_boost_count`):y(`store.tribe_boost_count_plural`,{count:t}),r=e.boostExpiresAt?new Date(e.boostExpiresAt):null,i=r!==null&&!Number.isNaN(r.getTime())?r.toLocaleDateString(void 0,{month:`short`,day:`numeric`}):null;return M`<span class="text-xs text-amber-300 mt-0.5">
      ${n}${i?M` ·
            ${y(`store.tribe_boost_next_expiry`,{date:i})}`:``}
    </span>`}renderBoostButton(e){let t=this.tribeNamesConfig;return t===null||At[e.status]!==`active`?z:M`<button
      class="shrink-0 flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider rounded px-2.5 py-1.5 transition-colors cursor-pointer"
      ?disabled=${this.boostingId!==null}
      @click=${()=>this.boost(e)}
    >
      ${y(`store.tribe_boost_button`)}
      <span class="flex items-center gap-0.5 normal-case">
        <plutonium-icon .size=${14}></plutonium-icon>${t.boostPriceHard}
      </span>
    </button>`}renderStatsButton(e){return At[e.status]===`active`?M`<button
      class="shrink-0 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs font-bold uppercase tracking-wider rounded px-2.5 py-1.5 transition-colors cursor-pointer"
      @click=${()=>this.statsName=e.displayName}
    >
      ${y(`store.tribe_stats_button`)}
    </button>`:z}renderTribeRow(e){let t=jt[At[e.status]];return M`<div
      class="flex items-center justify-between gap-3 bg-surface rounded-lg border border-white/10 px-4 py-3"
    >
      <div class="flex flex-col min-w-0">
        <span class="font-bold text-white truncate">${e.displayName}</span>
        ${this.renderBoostStatus(e)}
        ${e.reviewReason?M`<span class="text-xs text-white/50 mt-0.5"
                >${e.reviewReason}</span
              >`:``}
      </div>
      <div class="shrink-0 flex items-center gap-2">
        ${this.renderStatsButton(e)} ${this.renderBoostButton(e)}
        <span
          class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${t.classes}"
        >
          ${y(t.labelKey)}
        </span>
      </div>
    </div>`}renderList(){if(this.data===null)return t();if(this.data===!1)return M`<p
        class="text-white/40 text-sm font-bold uppercase tracking-wider text-center py-8"
      >
        ${y(`store.tribes_load_failed`)}
      </p>`;let e=[...this.data.names].sort((e,t)=>(t.activeBoosts??0)-(e.activeBoosts??0));return e.length===0?M`<p
        class="text-white/40 text-sm font-bold uppercase tracking-wider text-center py-8"
      >
        ${y(`store.no_tribes`)}
      </p>`:M`<div class="flex flex-col gap-2">
      ${e.map(e=>this.renderTribeRow(e))}
    </div>`}render(){return this.userMeResponse===!1?this.renderLoginPrompt():this.statsName===null?M`<div
      class="p-6 lg:p-8 flex flex-col gap-6 max-w-2xl mx-auto w-full"
    >
      ${this.renderPurchaseCard()}
      <section class="flex flex-col gap-3">
        <h3
          class="text-sm font-bold uppercase tracking-wider text-white/60 px-1"
        >
          ${y(`store.your_tribes_heading`)}
        </h3>
        ${this.boostNotice?M`<p
                class="text-sm font-medium px-1 ${this.boostNotice.kind===`success`?`text-green-400`:`text-red-400`}"
              >
                ${this.boostNotice.text}
              </p>`:``}
        ${this.renderList()}
      </section>
      <insufficient-currency-dialog
        .info=${this.insufficientInfo}
        @close=${()=>this.insufficientInfo=null}
      ></insufficient-currency-dialog>
    </div>`:M`<div
        class="p-6 lg:p-8 flex flex-col gap-6 max-w-2xl mx-auto w-full"
      >
        <tribe-stats-view
          .tribeName=${this.statsName}
          @back=${()=>this.statsName=null}
        ></tribe-stats-view>
      </div>`}};A([E({attribute:!1})],X.prototype,`userMeResponse`,void 0),A([j()],X.prototype,`data`,void 0),A([j()],X.prototype,`purchasing`,void 0),A([j()],X.prototype,`notice`,void 0),A([j()],X.prototype,`tribeNamesConfig`,void 0),A([j()],X.prototype,`boostingId`,void 0),A([j()],X.prototype,`boostNotice`,void 0),A([j()],X.prototype,`insufficientInfo`,void 0),A([j()],X.prototype,`statsName`,void 0),A([he(`#tribe-name-input`)],X.prototype,`input`,void 0),X=Y=A([n(`tribes-panel`)],X);var Mt=new Set([`rotating`,`retired`]),Nt=new Set([`new`,`back`,`classic`]),Pt=new WeakMap;function Ft(e){let t=e?.catalog;if(!t)return null;let n=Pt.get(t);return n===void 0&&(n={...t,leaving:t.leaving.filter(e=>Mt.has(e.why)),arrived:t.arrived.filter(e=>Nt.has(e.why))},Pt.set(t,n)),n}function It(e){return`swap:${e.weekKey}`}function Lt(e,t){if(e===null)return!1;let n=Date.parse(e.nextSwapAt);return Number.isFinite(n)&&n<=t}function Rt(e,t){let n=new Set(t.map(e=>we(e.key))),r=e.findIndex(e=>n.has(e.key));return r===-1?null:{entry:e[r],index:r}}function zt(e,t){return e===null?null:Rt(e.arrived,t)}function Bt(e,t){return e===null?null:Rt(e.leaving,t)}function Vt(e,t){return Bt(e,t)!==null}function Ht(e){return e?.classic===!0}function Z(e,t){let n=zt(e,t)?.entry.why;return n===`classic`?`classic`:n===`back`?`back`:null}function Ut(e,t){return Z(e,t)===`classic`||t.some(e=>Ht(e.cosmetic))}function Wt(e,t,n){return Vt(e,t)?!1:Gt(t,n)||Z(e,t)!==null}function Gt(e,t){return e.some(e=>ie(e.cosmetic,t))}function Kt(e,t,n){return Gt(t,n)&&!Ut(e,t)}function qt(e,t,n){let r=De(e).filter(e=>Wt(t,e,n));if(t===null)return Ke(r);let i=Ke(r.filter(e=>Gt(e,n)&&!Ut(t,e))),a=r.filter(e=>!i.includes(e)).map(e=>({group:e,index:zt(t,e)?.index??2**53-1})).sort((e,t)=>e.index-t.index).map(({group:e})=>e);return[...i,...a]}function Jt(e,t){return t===null||t.leaving.length===0?[]:De(e).map(e=>({group:e,index:Bt(t,e)?.index??-1})).filter(({index:e})=>e!==-1).sort((e,t)=>e.index-t.index).map(({group:e})=>e)}function Yt(e,t){return t.length>0&&t.every(t=>Bt(e,t)?.entry.why===`rotating`)}function Xt(e){let t=Ft(e);return t===null?null:`${t.weekKey}|${e?.nextChangeAt??``}`}var Zt=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`});function Qt(e){return Zt.format(e/100)}var $t=`store_featured_layout`,en=4,tn=3,nn=4;function Q(e){return new Set(e.flatMap(e=>e.map(e=>e.key)))}function rn(){let e=new Date;return new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()+1)).toISOString()}function an(e,t){let n=0x811c9dc5;for(let r of`${e}:${t}`)n=Math.imul(n^r.charCodeAt(0),16777619);return n>>>0}function on(e){return Ne.options.includes(e)}function sn(e){return e!==void 0&&ze.options.includes(e)}var cn=`[data-store-flash], [data-featured-deal-hero]`,ln=`block w-full max-w-xs empty:hidden`,un=`(min-width: 40rem)`,dn=`(min-width: 80rem)`;function fn(){return typeof window.matchMedia!=`function`||window.matchMedia(dn).matches?4:window.matchMedia(un).matches?3:2}function pn(e){return new Date(e).toLocaleTimeString(void 0,{hour:`2-digit`,minute:`2-digit`})}function mn(e){return new Date(e).toLocaleString(void 0,{weekday:`short`,day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`})}function hn(e){return new Date(e).toLocaleString(void 0,{weekday:`short`,hour:`2-digit`,minute:`2-digit`})}var gn=[`new`,`sale`,`leaving`,`patterns`,`flags`,`crowns`,`card`];function _n(e){if(e.startsWith(`crown:`))return`crowns`;if(e.startsWith(`flag:`))return`flags`;let t=e.split(`:`)[0];return Ie(t)?`card`:`patterns`}var vn=15e3,yn=8;function bn(e){let t=H();return(e?.promotions??[]).some(e=>new Date(e.endsAt).getTime()<=t)}var $=class extends oe{cardBadge(){let e=this.userMeResponse===!1?null:this.userMeResponse.player.progress;return e?{level:e.level,prestige:e.prestige,legend:e.legend}:null}modalConfig(){return this.affiliateCode?{showScrollToTop:!0}:{showScrollToTop:!0,tabs:[...this.featuredVisible?[{key:`featured`,label:y(`store.featured`)}]:[],...this.seasonVisible?[{key:`season`,label:y(`store.season_tab`)}]:[],...this.lastChanceVisible?[{key:`last_chance`,label:y(`store.last_chance`)}]:[],{key:`packs`,label:y(`store.packs`)},{key:`subscriptions`,label:y(`store.subscriptions`)},{key:`bundles`,label:y(`store.bundles`)},{key:`cosmetics`,label:y(`store.cosmetics`)},{key:`effects`,label:y(`store.effects`)},{key:`tribes`,label:y(`store.tribes`)}]}}open(e){this.isModalOpen||(this.cosmetics=Se()??this.cosmetics,this.featuredRowLength=fn(),this.decideSeasonTabs(),this.seasonDecided=this.cosmetics!==null&&!T(),this.wantedSeasonTab=null,this.leavingVisible=!1,this.leavingDecided=!1,this.featuredVisible=this.cosmetics===null||T()||bn(this.cosmetics)||this.featuredHasContent(),this.firstOnOpen=!0,this.featuredLayoutArm=Oe($t),this.featuredLayoutExposed=!1),e?.tab===`season`&&!this.seasonVisible&&this.lastChanceVisible&&(e={...e,tab:`last_chance`}),super.open(e)}constructor(){super(),this.routerName=`store`,this.cosmetics=null,this.playPrices=null,this.affiliateCode=null,this.userMeResponse=!1,this.authSettled=!1,this.cosmeticsSubTab=`patterns`,this.requestedItem=null,this.inspected=null,this.previewingCosmetic=null,this.previewFromStarterPack=!1,this.visibleGroups=[],this.openedPack=null,this.pages=new mt(this),this.featuredVisible=!1,this.featuredRowLength=4,this.firstOnOpen=!1,this.dealRollover=null,this.shownFlashPromotionId=null,this.featuredNewGroups=[],this.featuredLayoutArm=null,this.featuredLayoutExposed=!1,this.featuredLayoutExposing=!1,this.dailyPicksTimer=null,this.seasonVisible=!1,this.lastChanceVisible=!1,this.seasonDecided=!1,this.wantedSeasonTab=null,this.wantedSeasonFrom=null,this.openSettling=0,this.seasonAtOpen=null,this.catalogEndTimer=null,this.catalogEndAt=0,this.catalogEndOffset=0,this.seasonPlaceholderHeight=null,this.swapPlaceholderHeight=null,this.leavingVisible=!1,this.leavingDecided=!1,this.swapSeenAhead=null,this.seasonSeenAhead=null,this.catalogRefetch=new wt({load:async()=>{w();let e=Xt(this.cosmetics),t=await this.loadCatalog();return t!==null&&t===Se()&&(this.catalogUpToDate()||Xt(t)!==e)&&l(t),t},done:()=>this.catalogUpToDate(),redraw:()=>this.redrawForCatalogChange(),signature:()=>Xt(this.cosmetics)}),this.onRowLengthChange=()=>{let e=fn();e!==this.featuredRowLength&&(this.featuredRowLength=e,this.isModalOpen&&this.activeTab===`featured`&&(this.selectVisible(this.groupsForTab(this.activeTab)),this.requestUpdate()))},this.onCosmeticsChanged=e=>{let t=()=>{this.selectVisible(this.groupsForTab(this.activeTab)),this.refreshOpenedPack(),this.requestUpdate()};e.detail===this.cosmetics?t():this.loadCatalog().then(t)},this.onUserMeEvent=e=>{let t=e;this.onUserMe(t.detail)},this.onPurchaseRefused=()=>this.requestUpdate(),this.onOpenCosmeticPreview=e=>{let t=e,n=e.target,r=n?.closest?.(`starter-pack-card`);r?this.trackClick(r.view.resolved,r):n?.closest?.(`pack-contents-dialog`)||this.trackClick(t.detail,n),this.previewFromStarterPack=!!r,this.previewingCosmetic=t.detail,this.requestUpdate()},this.rowObserver=null,this.saleEndTimer=null,this.saleEndAt=0,this.newEndTimer=null,this.newEndAt=0,this.newEndOffset=0,this.saleRetryTimer=null,this.saleRefetchGeneration=0,this.catalogRequest=0,this.settledCatalogRequest=0,this.catalogLoad=Promise.resolve(),this.alignFrame=null,this.purchasablesCache=null,this.tracker=null,this.openSource=null,this.openCounted=!1,this.customAmountPlacement=()=>this.placementFor(this.querySelector(`custom-currency-card`)??this),this.trackCustomAmountClick=()=>{try{let e=this.customAmountPlacement();e&&this.tracker?.click(He,e)}catch{}},this.landing=!1,P(this,()=>et(L(document,`userMeResponse`,this.onUserMeEvent),L(document,Ee,this.onPurchaseRefused),L(document,tt,this.onCosmeticsChanged),L(this,`open-cosmetic-preview`,this.onOpenCosmeticPreview),...typeof window.matchMedia==`function`?[un,dn].map(e=>L(window.matchMedia(e),`change`,this.onRowLengthChange)):[]))}decideSeasonTabs(){let e=this.cosmetics?.season??null;this.seasonAtOpen=e,this.seasonVisible=this.cosmetics!==null&&ke(e,H())&&this.seasonItems().length>0,this.lastChanceVisible=this.cosmetics!==null&&!this.seasonVisible&&this.lastChanceGroups(`all`).length>0}connectedCallback(){super.connectedCallback();let e=ce();e!==null&&this.onUserMe(e.response),typeof ResizeObserver<`u`&&(this.rowObserver??=new ResizeObserver(()=>pt(this)),this.rowObserver.observe(this))}disconnectedCallback(){this.rowObserver?.disconnect(),this.tracker?.dispose(),this.tracker=null,this.alignFrame!==null&&cancelAnimationFrame(this.alignFrame),this.alignFrame=null,this.clearNewEnd(),this.clearDailyPicksRollover(),this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null,this.saleRetryTimer!==null&&clearTimeout(this.saleRetryTimer),this.saleRetryTimer=null,this.saleRefetchGeneration++,this.clearCatalogEnd(),this.catalogRefetch.reset(),this.dealRollover=null,this.shownFlashPromotionId=null,this.requestUpdate(),super.disconnectedCallback()}updated(e){super.updated(e),this.observeProducts(),this.observeFlashExposure(),this.recordFeaturedLayoutExposure(),this.scheduleDailyPicksRollover(),pt(this),typeof requestAnimationFrame<`u`&&(this.alignFrame??=requestAnimationFrame(()=>{this.alignFrame=null,pt(this)}))}showsTiledFeatured(){return this.featuredLayoutArm!==null&&this.featuredLayoutArm.variant!==`control`}recordFeaturedLayoutExposure(){let e=this.featuredLayoutArm;e===null||this.featuredLayoutExposed||this.featuredLayoutExposing||this.isModalOpen&&this.activeTab===`featured`&&this.querySelector(`[data-featured]`)!==null&&Oe($t)?.variant===e.variant&&(this.featuredLayoutExposing=!0,st($t,`ui`).then(t=>{this.featuredLayoutExposing=!1,t&&e===this.featuredLayoutArm&&(this.featuredLayoutExposed=!0)}))}scheduleDailyPicksRollover(){if(this.dailyPicksTimer!==null||!this.isModalOpen||!this.showsTiledFeatured())return;let e=Date.parse(rn())-Date.now()+1e3;this.dailyPicksTimer=setTimeout(()=>{this.dailyPicksTimer=null,this.requestUpdate()},e)}clearDailyPicksRollover(){this.dailyPicksTimer!==null&&clearTimeout(this.dailyPicksTimer),this.dailyPicksTimer=null}refreshOpenedPack(){let e=this.openedPack;if(e===null)return;let t=k(this.cosmetics,this.userMeResponse,this.affiliateCode).find(t=>t.type===`cosmeticPack`&&t.key===e.key);t===void 0?this.closePack():this.openedPack=t}async onUserMe(e){this.userMeResponse=e,this.authSettled=!0,this.requestUpdate(),await this.loadCatalog(),this.selectVisible(this.groupsForTab(this.activeTab)),await this.refresh()}renderHeader(){let e=this.userMeResponse===!1?void 0:this.userMeResponse.player.currency;return xe({title:y(`store.title`),onBack:()=>this.close(),ariaLabel:y(`common.back`),rightContent:M`<div class="flex items-center gap-4">
        ${e?M`<currency-display
                .hard=${e.hard}
                .soft=${e.soft}
              ></currency-display>`:``}
        <not-logged-in-warning></not-logged-in-warning>
      </div>`})}resolvedPurchasables(){let e=this.listedPurchasables(),t=H();return e.every(e=>B(e.cosmetic,t))?e:e.filter(e=>B(e.cosmetic,t))}listedPurchasables(){let e=[this.cosmetics,this.userMeResponse,this.affiliateCode,this.playPrices],t=this.purchasablesCache;if(t&&t.inputs.every((t,n)=>t===e[n]))return t.items;let n=this.resolvePurchasables();return this.purchasablesCache={inputs:e,items:n},n}resolvePurchasables(){return ae(this.cosmetics,this.userMeResponse,this.affiliateCode,this.playPrices)}sellable(e){return be(e,this.playPrices)}playPrice(e){return _e(e,this.playPrices)}cosmeticsGroups(e){let t=this.resolvedPurchasables();if(e===`sale`)return N(t,e);if(e===`new`)return qt(t,this.swap(),H());if(e===`leaving`)return Jt(t,this.swap());let n=C(t.filter(e=>e.type===`pattern`||e.type===`skin`)),r=t.filter(e=>e.type===`flag`).map(e=>[e]),i=t.filter(e=>e.type===`crown`).map(e=>[e]);return e===`card`?[]:nt(e===`flags`?r:e===`crowns`?i:n)}swap(){return Ft(this.cosmetics)}swapSurfacesEnded(){return Lt(this.swap(),H())}featuredSections(){let t=this.resolvedPurchasables(),n=this.seasonal(),r=e(t,n);return{...Ue(t,this.featuredRowLength,this.todayLists(),r),season:n?.season??null,seasonalAll:r}}seasonal(){return at(this.cosmetics,H())}todayLists(){let e=this.swap();if(e===null&&!this.lastChanceVisible)return;let t=this.resolvedPurchasables(),n=this.swapSurfacesEnded();return{new:e===null?N(t,`new`):n?[]:qt(t,e,H()),leaving:e===null||n?[]:Jt(t,e),lastChance:this.lastChanceVisible?this.lastChanceGroups(`all`):[]}}starterPack(){let e=ne(this.cosmetics,this.userMeResponse,this.affiliateCode);return e?.state===`owned`?null:e}featuredStarterPack(){let e=this.starterPack();return e?.state===`buyable`?e:null}featuredHasContent(){let e=this.featuredSections();return this.featuredStarterPack()!==null||e.deal!==void 0||e.new.length>0||e.seasonal.length>0||e.leaving.length>0||e.lastChance.length>0||e.sale.length>0}ownedFlashDeal(){if(this.userMeResponse===!1)return null;for(let e of k(this.cosmetics,this.userMeResponse,null)){if(e.relationship!==`owned`)continue;let t=ue(e.cosmetic);if(t?.kind!==`flash`)continue;let n=e.cosmetic.promotion?.id;if(n===void 0)continue;let r=rt(this.cosmetics,n);if(r!==null)return{name:r,endsAt:t.endsAt,promotionId:n}}return null}groupsForTab(e){if(this.affiliateCode)return C(this.resolvedPurchasables().filter(e=>{let t=e.cosmetic;return t!==null&&`affiliateCode`in t&&t.affiliateCode===this.affiliateCode}));if(e===`cosmetics`){let e=this.cosmeticsGroups(this.cosmeticsSubTab);return(this.cosmeticsSubTab===`new`||this.cosmeticsSubTab===`leaving`)&&this.swapSurfacesEnded()?[]:e.length===0&&(this.cosmeticsSubTab===`sale`||this.cosmeticsSubTab===`new`)&&this.cosmetics!==null&&this.settledCatalogRequest===this.catalogRequest?(this.cosmeticsSubTab=`patterns`,this.noteTab(),this.cosmeticsGroups(`patterns`)):e}if(e===`featured`){let e=this.featuredSections();return this.featuredNewGroups=e.new,[...e.deal?[e.deal]:[],...e.new,...e.seasonal,...e.leaving,...e.lastChance,...e.sale]}if(e===`season`)return[...this.lastChanceGroups(`limited`),...this.seasonTabGroups()];if(e===`last_chance`)return this.lastChanceGroups(`all`);if(e===`effects`)return this.resolvedPurchasables().filter(e=>e.type===`effect`).map(e=>[e]);if(e===`packs`)return this.resolvedPurchasables().filter(e=>e.type===`pack`).map(e=>[e]);if(e===`bundles`){let e=H();return k(this.cosmetics,this.userMeResponse,this.affiliateCode).filter(t=>t.type===`cosmeticPack`&&(t.relationship===`purchasable`?B(t.cosmetic,e):t.relationship!==`blocked`||this.ownedPackItemNames(t).length>0)).map(e=>[e])}return e===`subscriptions`?k(this.cosmetics,this.userMeResponse,this.affiliateCode).filter(e=>e.type===`subscription`&&(e.relationship===`purchasable`&&this.sellable(e)&&B(e.cosmetic,H())||e.relationship===`owned`)).map(e=>[e]):[]}seasonItems(){let e=this.cosmetics?.season;if(!e)return[];let t=this.resolvedPurchasables().filter(t=>ye(t.cosmetic,e)),n=this.userMeResponse===!1?[]:k(this.cosmetics,this.userMeResponse,this.affiliateCode).filter(t=>t.relationship===`owned`&&ye(t.cosmetic,e));return[...t,...n]}seasonTabGroups(){let e=C(this.seasonItems()),t=e=>e.some(e=>e.relationship===`purchasable`);return[...e.filter(e=>t(e)),...e.filter(e=>!t(e))]}lastChanceGroups(e){let t=this.cosmetics?.season,n=H();return C(this.resolvedPurchasables().filter(r=>ge(r.cosmetic,t,n)!==null&&(e===`all`||r.cosmetic?.availability===`limited`)))}inspect(e){this.inspected=e,this.requestUpdate()}activate(e){this.trackClick(e,this.productFor(e)),e.type===`cosmeticPack`&&(this.openedPack=e),gt(e)&&(this.previewFromStarterPack=!1,this.previewingCosmetic=e),this.inspect(e)}placementFor(e){let t=e.closest(`[data-featured-section]`)?.dataset.featuredSection;if(sn(t))return{kind:`featured`,section:t};if(e.closest(`[data-store-flash]`))return{kind:`flash`};if(this.affiliateCode)return{kind:`affiliate`};let n=this.activeTab;if(on(n))return n===`cosmetics`?{kind:`tab`,tab:n,subTab:this.cosmeticsSubTab}:{kind:`tab`,tab:n}}observeProducts(){if(this.tracker!==null&&typeof IntersectionObserver<`u`){this.tracker.releaseDetached();for(let e of this.querySelectorAll(`[data-store-product][data-cosmetic-key]`)){let t=e.dataset.cosmeticKey,n=this.placementFor(e);t&&n&&this.tracker.observe(e,t,n)}}}observeFlashExposure(){let e=this.querySelector(cn);e!==null&&this.isModalOpen&&Re.observe(e,`store_flash`,()=>this.cosmetics!==null&&this.cosmetics===Se())}productFor(e){let t=null;for(let n of this.querySelectorAll(`[data-store-product][data-cosmetic-key]`)){let r=n;if(n.dataset.cosmeticKey===e.key||r.resolved?.key===e.key||r.variants?.some(t=>t.key===e.key)){if(n.getClientRects().length>0)return n;t??=n}}return t}trackClick(e,t){try{let n=this.placementFor(t??this);n&&this.tracker?.click(e.key,n)}catch{}}closePack(){this.openedPack=null,this.requestUpdate()}reconcileInspection(e){let t=e.flat(),n=this.requestedItem;if(n!==null){let e=t.find(e=>yt(e.key,n));if(e!==void 0){this.requestedItem=null,this.inspected=e;return}}let r=t.find(e=>e.key===this.inspected?.key);this.inspected=r??e[0]?.[0]??null}selectVisible(e){this.visibleGroups=e,this.reconcileInspection(e)}onTabEnter(e){this.selectVisible(this.groupsForTab(e)),this.noteTab(),this.requestUpdate()}noteTab(){let e=this.activeTab;e!==``&&this.tracker?.tab(e,e===`cosmetics`?this.cosmeticsSubTab:void 0,this.landing)}land(e){this.landing=!0;try{e()}finally{this.landing=!1}}visibleCosmeticsSubTabs(){let e=this.cosmeticsGroups(`new`).length>0,t=this.cosmeticsGroups(`sale`).length>0,n=a(this.cosmetics).length>0;return gn.filter(r=>r===`leaving`?this.leavingVisible||!this.leavingDecided&&this.cosmeticsSubTab===`leaving`:r===this.cosmeticsSubTab||(r!==`new`||e||this.swapSurfacesEnded())&&(r!==`sale`||t)&&(r!==`card`||n))}setCosmeticsSubTab(e){this.cosmeticsSubTab=e,this.selectVisible(this.cosmeticsGroups(e)),this.noteTab(),this.requestUpdate()}ownedPackItemNames(e){return se(e.cosmetic,this.userMeResponse).map(t=>{let n=i(t,e.packItems??[]);return n?O(n):t.name})}renderStatus(e,t=!1){return M`<span
      data-store-status
      class="mt-2 flex min-h-11 w-full items-center justify-center rounded-lg border px-2 py-1.5 text-center font-bold ${t?`border-white/15 bg-white/5 text-xs text-white/60`:`border-emerald-500/40 bg-emerald-500/15 text-base text-emerald-300`}"
      >${e}</span
    >`}renderCardAction(e,t){if(e.type===`subscription`&&e.relationship===`owned`)return this.renderStatus(y(`store.subscribed`));if(e.relationship===`owned`&&e.type!==`cosmeticPack`&&e.type!==`subscription`)return this.renderStatus(y(`store.pack_owned`));if(e.type===`cosmeticPack`){if(e.relationship===`owned`)return this.renderStatus(y(`store.pack_owned`));if(e.relationship===`blocked`)return this.renderStatus(y(`store.pack_partially_owned`,{items:this.ownedPackItemNames(e).join(`, `)}),!0)}return this.renderPurchaseAction(e,t)}renderColourSetBadge(e,t=``){return e.type!==`pattern`||e.cosmetic===null?z:M`<colour-set-offer-badge
      class=${t}
      .pattern=${e.cosmetic}
      .palettes=${this.cosmetics?.colorPalettes??{}}
    ></colour-set-offer-badge>`}renderCosmeticCards(e=this.visibleGroups,t=!1,n=`block h-full min-w-0`,r=`card`,i=!0,a=!1,o=!0){let s=this.cosmetics?.season??null,c=this.swapSurfacesEnded()?null:this.swap();return M`${e.map(e=>{let l=e.find(e=>e.key===this.inspected?.key),u=l??e[0],d=i?M`${this.renderCardAction(u,t)}${this.renderColourSetBadge(u)}`:z;return M`<cosmetic-card
        data-store-product
        data-cosmetic-key=${e[0].key}
        class=${n}
        previewSize=${r}
        showNewBadge
        ?showLeavingFoot=${o}
        .season=${s}
        .swapBand=${Z(c,e)}
        ?tile=${a}
        .resolved=${e[0]}
        .variants=${e.length>1||e[0].type===`pattern`||e[0].type===`skin`?e:[]}
        .activeVariantKey=${u.key}
        .actionContent=${d}
        state=${l?`focused`:`idle`}
        .onActivate=${e=>this.activate(e)}
        .onVariantActivate=${e=>this.inspect(e)}
      ></cosmetic-card>`})}`}renderPurchaseAction(e,t){let n=e.cosmetic,r=e.relationship===`purchasable`,i=I(),a=r?this.playPrice(e):null,s=r&&!i&&(e.type===`pack`||e.type===`subscription`)?n?.product??null:null,c=r&&!i&&e.type===`subscription`&&s===null?Qt(e.cosmetic.priceMonthly):``,l=a??c,u=r&&n?V(n,`hard`):null,d=r&&n?V(n,`soft`):null,f=()=>{try{return this.placementFor(this.productFor(e)??this)}catch{return}},p=(t,n)=>o(e,t,f(),t===`hard`?n??u?.price:t===`soft`?n??d?.price:void 0),m=e.type===`pack`&&s!==null&&n?.name!==void 0?je(s.price):null,g=m===null?null:{request:{kind:`currency_pack`,packName:n.name},amountCents:m,successMessageKey:h(e)?`store.starter_pack_purchase_success`:`store.currency_pack_purchase_success`,placement:f};return M`<purchase-button
      .product=${s}
      .dollarPrice=${l}
      .inlineCheckout=${g}
      .priceHard=${u?.price??null}
      .priceSoft=${d?.price??null}
      .listPriceHard=${u?.listPrice??null}
      .listPriceSoft=${d?.listPrice??null}
      .promotion=${n?.promotion??null}
      .rarity=${n?.rarity??`common`}
      .itemName=${O(e)}
      .dollarLabelKey=${e.type===`subscription`&&t?`store.switch_button`:``}
      .priceSuffix=${e.type===`subscription`?y(`store.price_per_month`):``}
      .onPurchaseDollar=${s||l?()=>p(`dollar`):void 0}
      .onPurchaseHard=${u===null?void 0:e=>p(`hard`,e)}
      .onPurchaseSoft=${d===null?void 0:e=>p(`soft`,e)}
    ></purchase-button>`}renderBrowserLayout(e,t=`grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4`){return M`<div data-store-browser class="grid grid-cols-1 gap-4 p-3">
      <div data-store-grid class=${t}>${e}</div>
    </div>`}renderBrowser(e,t){let n=this.pages.page(`store-grid`,`${this.affiliateCode??``}:${this.activeTab}:${this.cosmeticsSubTab}`,e),r=e.length===0?t.trailingContent?M``:M`<div
              class=${`${t.emptyClass??`col-span-full`} py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40`}
            >
              ${y(t.emptyTranslationKey)}
            </div>`:this.renderCosmeticCards(n.items,t.userHasSubscription,t.cardClass,t.previewSize,!0,!1,t.leavingFoot??!0);return this.renderBrowserLayout(M`${r}${n.more}${t.trailingContent??``}`,t.gridClass)}renderCosmeticsPanel(){let e=this.visibleCosmeticsSubTabs(),t=this.cosmeticsSubTab===`sale`?$e(this.visibleGroups):void 0,n=this.cosmeticsSubTab===`flags`?`store.no_flags`:this.cosmeticsSubTab===`crowns`?`store.no_crowns`:this.cosmeticsSubTab===`new`?`store.no_new_items`:this.cosmeticsSubTab===`sale`?`store.no_sale_items`:this.cosmeticsSubTab===`leaving`?`store.leaving_empty`:`store.no_skins`;return M`
      <div
        class="flex flex-nowrap items-center gap-6 overflow-x-auto border-b border-white/10 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>button:first-of-type]:ms-auto [&>button:last-of-type]:me-auto"
      >
        ${e.map(e=>{let t=this.cosmeticsSubTab===e;return M`<button
            data-store-subtab=${e}
            class="-mb-px flex items-center gap-1.5 shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${t?`border-malibu-blue text-aquarius`:`border-transparent text-white/40 hover:text-white/70`}"
            @click=${()=>this.setCosmeticsSubTab(e)}
          >
            ${e===`sale`?M`<span
                    class="h-2 w-2 rounded-full bg-aquarius shadow-[0_0_6px_var(--color-aquarius)]"
                    aria-hidden="true"
                  ></span>`:z}${y(e===`sale`?`store.on_sale`:e===`new`?`store.new_tab`:e===`leaving`?`store.leaving_soon`:`store.${e}`)}
          </button>`})}
      </div>
      ${this.cosmeticsSubTab===`card`?M`<card-store-grid
              .cosmetics=${this.cosmetics}
              .flares=${this.userMeResponse===!1?[]:this.userMeResponse.player.flares??[]}
              .tracker=${this.tracker??null}
              .requestedItem=${this.requestedItem}
              .username=${this.userMeResponse===!1?``:this.userMeResponse.player.username??``}
              .badge=${this.cardBadge()}
              @requested-item-shown=${()=>this.requestedItem=null}
            ></card-store-grid>`:t?M`${this.renderFlashHero(t)}
              ${(()=>{let e=this.visibleGroups.filter(e=>e!==t);return e.length>0?this.renderBrowser(e,{emptyTranslationKey:n}):z})()}`:this.swap()!==null&&(this.cosmeticsSubTab===`new`||this.cosmeticsSubTab===`leaving`)?this.renderSwapView(this.cosmeticsSubTab,n):this.renderBrowser(this.visibleGroups,{emptyTranslationKey:n})}
      ${this.renderPackDialog()}
    `}renderSwapView(e,t){let n=this.swapSurfacesEnded();return M`${this.renderSwapStrip(e,!n)}${this.renderSwapBody(()=>this.renderBrowser(this.visibleGroups,{emptyTranslationKey:t,leavingFoot:e!==`leaving`}))}`}renderSwapBody(e){let t=this.swap();if(t!==null&&this.swapSurfacesEnded()){let e=It(t);return this.catalogRefetch.state(e)===`finished`?this.renderSurfaceError(()=>this.catalogRefetch.retry(e)):this.renderSurfacePlaceholder(y(`store.swap_loading`),this.swapPlaceholderHeight)}return M`<div data-store-swap-body>${e()}</div>`}renderSwapStrip(e,t){let n=e===`leaving`,r=n&&Yt(this.swap(),this.visibleGroups);return M`<div
      data-store-surface-strip
      data-store-swap-strip=${e}
      tabindex="-1"
      class="mx-3 mt-3 flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none sm:flex-row sm:items-center sm:gap-3"
    >
      <div class="min-w-0 sm:flex-1">
        <h2 class="break-words text-base font-black text-white">
          ${y(n?`store.leaving_soon`:`store.new_this_week`)}
        </h2>
        <p class="text-xs font-semibold text-dawn-blue">
          ${y(n?`store.leaving_soon_intro`:`store.new_this_week_intro`)}
        </p>
        ${r?M`<p
                data-store-leaving-may-return
                class="text-xs font-semibold text-dawn-blue"
              >
                ${y(`store.leaving_may_return`)}
              </p>`:z}
      </div>
      ${t?this.renderSwapClock():z}
    </div>`}renderSwapClock(e=``){let t=this.swap();return t===null?z:M`<span
      data-store-swap-clock
      class="flex flex-wrap items-baseline gap-x-2 text-xs font-bold uppercase tracking-wider text-dawn-blue ${e}"
    >
      ${y(`store.next_swap_in`)}
      <sale-countdown
        class="text-base font-black normal-case tracking-normal tabular-nums text-white"
        format="duration"
        .endsAt=${t.nextSwapAt}
      ></sale-countdown>
      <span class="font-semibold normal-case"
        >${y(`store.next_swap_at`,{when:hn(t.nextSwapAt)})}</span
      >
    </span>`}renderFlashHero(e,t=!1){let n=e.map(e=>ue(e.cosmetic)).find(e=>e!==null);if(!n)return M``;let r=e.find(e=>e.key===this.inspected?.key)??e[0],i=y(`store.flash_sale_hero_title`,{name:O(e[0]),percent:n.percentOff}),a=this.renderCosmeticCards([e],!1,void 0,`card`,!1),o=e=>M`<span
        class="flex items-baseline gap-2 rounded-lg bg-black/30 px-3 py-2 text-xs font-bold uppercase tracking-wider text-dawn-blue"
      >
        ${y(`store.flash_ends_in`)}
        <sale-countdown
          class="${e} font-black normal-case tracking-normal tabular-nums text-white"
          format="clock"
          .endsAt=${n.endsAt}
        ></sale-countdown>
      </span>`;return t?M`<section
        data-featured-section="deal"
        data-featured-deal-hero
        class="mx-3 mt-3 flex min-h-56 flex-row items-center gap-4 rounded-xl border border-aquarius/50 bg-gradient-to-br from-deep-navy via-deep-navy to-malibu-blue/50 p-4 shadow-[0_0_28px_rgba(63,169,245,0.25)] sm:min-h-72 sm:items-stretch"
      >
        <div class="w-32 shrink-0 sm:w-52">${a}</div>
        <div
          class="flex min-w-0 flex-1 flex-col items-start justify-center gap-2 sm:gap-3"
        >
          <span
            class="text-xs font-black uppercase tracking-widest text-aquarius sm:text-sm"
          >
            ${y(`store.flash_sale`)}
          </span>
          <span class="text-lg font-black leading-tight text-white sm:text-2xl"
            >${i}</span
          >
          <span class="hidden max-w-sm text-sm text-dawn-blue sm:block"
            >${y(`store.flash_sale_hero_body`)}</span
          >
          <div
            data-store-flash-buy
            class="w-full max-w-xs [&_button]:min-h-11 [&_button]:text-lg sm:[&_button]:min-h-14 sm:[&_button]:text-2xl [&_s]:text-sm [&_s]:text-white/75 sm:[&_s]:text-base"
          >
            ${this.renderCardAction(r,!1)}
          </div>
          ${this.renderColourSetBadge(r,ln)}
          ${o(`text-xl sm:text-2xl`)}
          <span data-featured-deal-at class="text-xs text-dawn-blue"
            >${y(`store.featured_next_deal_at`,{time:pn(n.endsAt)})}</span
          >
        </div>
      </section>`:M`<section
      data-store-flash
      class="mx-3 mt-3 flex flex-col items-center gap-4 rounded-xl border border-aquarius/50 bg-gradient-to-br from-deep-navy via-deep-navy to-malibu-blue/50 p-4 shadow-[0_0_28px_rgba(63,169,245,0.25)] sm:flex-row sm:items-stretch"
    >
      <div class="w-44 shrink-0 sm:w-52">${a}</div>
      <div
        class="flex flex-1 flex-col items-center justify-center gap-3 text-center sm:items-start sm:text-left"
      >
        <span
          class="flex items-center gap-1.5 text-sm font-black uppercase tracking-widest text-aquarius"
        >
          ${y(`store.flash_sale`)}
        </span>
        <span class="text-2xl font-black leading-tight text-white"
          >${i}</span
        >
        <span class="max-w-sm text-sm text-dawn-blue"
          >${y(`store.flash_sale_hero_body`)}</span
        >
        <!-- The price, and the way to pay it, beside the offer at full size
             rather than small on the card: the card above carries none. -->
        <div
          data-store-flash-buy
          class="w-full max-w-xs [&_button]:min-h-14 [&_button]:text-2xl [&_s]:text-base [&_s]:text-white/75"
        >
          ${this.renderCardAction(r,!1)}
        </div>
        <!-- Beside the buy button, not on the card, which has no action. -->
        ${this.renderColourSetBadge(r,ln)}
        ${o(`text-2xl`)}
      </div>
    </section>`}renderStarterPack(e,t){if(e===null)return z;let n=this.userMeResponse===!1?void 0:this.userMeResponse.player.username,r=document.querySelector(`username-input`),i=M`<starter-pack-card
      data-store-product
      data-cosmetic-key=${e.resolved.key}
      data-featured-section=${t?`starter`:z}
      class="block"
      .view=${e}
      .cardView=${_t(e,this.cosmetics,n??r?.getUsername?.()??``,this.cardBadge())}
      .actionContent=${e.state===`blocked`?this.renderStatus(y(`store.pack_partially_owned`,{items:[...new Set(e.ownedItems.map(ut))].join(`, `)}),!0):this.renderPurchaseAction(e.resolved,!1)}
    ></starter-pack-card>`,a=this.userMeResponse===!1?``:this.userMeResponse.player.publicId;return M`${lt(`${a}:${e.pack.name}`,i)}`}renderFeatured(){if(this.cosmetics===null)return this.catalogRequest>0&&this.settledCatalogRequest===this.catalogRequest?this.renderFeaturedError():this.renderFeaturedLoading();let e=this.featuredSections(),t=this.featuredStarterPack(),n=this.renderFeaturedDeal(e.deal),r=this.swap()!==null&&this.swapSurfacesEnded();if(t===null&&n===z&&!r&&e.new.length===0&&e.seasonal.length===0&&e.leaving.length===0&&e.lastChance.length===0&&e.sale.length===0)return this.catalogRequest!==this.settledCatalogRequest||this.saleRetryTimer!==null?this.renderFeaturedLoading():M`<div
        data-featured-empty
        class="py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40"
      >
        ${y(`store.featured_empty`)}
      </div>`;let i=this.renderStarterPack(t,!0);return this.showsTiledFeatured()?this.renderTiledFeatured(e,i):M`<div data-featured class="pb-3">
        ${i} ${n} ${this.renderFeaturedNew(e.new)}
        ${this.renderFeaturedRow(`seasonal`,e.seasonal,e.season)}
        ${this.renderFeaturedRow(`leaving`,e.leaving)}
        ${this.renderFeaturedRow(`last_chance`,e.lastChance)}
        ${this.renderFeaturedRow(`sale`,e.sale)}
      </div>
      ${this.renderPackDialog()}`}renderFeaturedNew(e){return this.swap()!==null&&this.swapSurfacesEnded()?M`<div data-featured-section="arrived">
        ${this.renderFeaturedHeading(`arrived`)}
        ${this.renderSwapBody(()=>M``)}
      </div>`:this.renderFeaturedRow(`new`,e)}renderFeaturedDeal(e){let t=e===void 0?this.ownedFlashDeal():null;if(e===void 0&&t===null&&this.dealRollover!==null){let e=this.dealRollover.height;return M`<div
        data-featured-section="deal"
        data-featured-rollover
        style=${e===null?z:`height: ${e}px`}
        class="mx-3 mt-3 flex flex-col items-center justify-center rounded-xl bg-white/5 ${e===null?`min-h-56 sm:min-h-72`:``}"
      >
        <div
          class="h-28 w-full max-w-md animate-pulse rounded-lg bg-white/5"
        ></div>
        <p
          class="mt-3 text-sm font-bold uppercase tracking-wider text-white/40"
        >
          ${y(`store.featured_next_deal_loading`)}
        </p>
      </div>`}return e===void 0?t===null?z:(this.shownFlashPromotionId=t.promotionId,M`<div
        data-featured-section="deal"
        data-featured-deal-owned
        class="mx-3 mt-3 flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm sm:flex-row sm:items-center sm:gap-3"
      >
        <span class="min-w-0 font-semibold text-dawn-blue sm:flex-1"
          >${y(`store.featured_deal_owned`,{name:t.name})}</span
        >
        <span
          class="flex flex-wrap items-baseline gap-x-2 text-xs font-bold uppercase tracking-wider text-dawn-blue"
        >
          ${y(`store.featured_next_deal_in`)}
          <sale-countdown
            class="text-base font-black normal-case tracking-normal tabular-nums text-white"
            format="clock"
            .endsAt=${t.endsAt}
          ></sale-countdown>
          <span data-featured-deal-at class="font-semibold normal-case"
            >${y(`store.featured_next_deal_at`,{time:pn(t.endsAt)})}</span
          >
        </span>
      </div>`):(this.shownFlashPromotionId=e.map(e=>e.cosmetic?.promotion?.id).find(e=>e!==void 0)??null,this.renderFlashHero(e,!0))}featuredNewSection(){return this.swap()===null?`new`:`arrived`}renderFeaturedHeading(e,t=null){let n=`store-featured-${e}-heading`,r=y(t?Ae(t):e===`new`?`store.new_tab`:e===`arrived`?`store.new_this_week`:e===`leaving`?`store.leaving_soon`:e===`last_chance`?`store.last_chance`:`store.on_sale`),i=e===`seasonal`?null:e===`leaving`?this.leavingVisible?()=>this.openCosmeticsSubTab(`leaving`):null:e===`last_chance`?()=>this.setActiveTab(`last_chance`):()=>this.openCosmeticsSubTab(e===`sale`?`sale`:`new`);return M`<div
      class=${e===`new`||e===`sale`?`mx-3 mt-4 flex items-center justify-between gap-3 border-b border-white/10 pb-2`:`mx-3 mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-white/10 pb-2`}
    >
      ${M`<h3
          id=${n}
          tabindex=${e===`arrived`?`-1`:z}
          class="${`text-sm font-black uppercase tracking-wider text-white/70`} outline-none"
        >
          ${r}
        </h3>`}
      ${i===null?z:M`<button
              data-featured-see-all=${e}
              aria-describedby=${n}
              class="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-white/10 sm:order-last"
              @click=${i}
            >
              ${y(`store.see_all`)}
            </button>`}
      ${e===`leaving`?this.renderSwapClock(`w-full sm:w-auto sm:flex-1 sm:justify-end`):z}
    </div>`}renderFeaturedRow(e,t,n=null){if(t.length===0)return z;let r=e===`new`?this.featuredNewSection():e,i=M`<div
      data-featured-grid
      class="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 xl:grid-cols-4"
    >
      ${t.map(t=>this.renderCosmeticCards([t],!1,`block h-full min-w-0`,`card`,!0,!1,e!==`leaving`))}
    </div>`;return M`<div data-featured-section=${r}>
      ${this.renderFeaturedHeading(r,n)}
      ${r===`arrived`?M`<div data-store-swap-body>${i}</div>`:i}
    </div>`}dailyPicks(e,t){let n=[...this.cosmeticsGroups(`patterns`),...this.cosmeticsGroups(`flags`)].filter(t=>t[0].relationship===`purchasable`&&!Fe(t)&&!t.some(t=>e.has(t.key))),r=new Date().toISOString().slice(0,10),i=[...n].sort((e,t)=>an(r,e[0].key)-an(r,t[0].key)),a=i.slice(0,t),o=e=>e[0].cosmetic!==null&&V(e[0].cosmetic,`soft`)!==null;if(a.length===t&&!a.some(o)){let e=i.slice(t).find(o);e!==void 0&&(a[t-1]=e)}return a}plutoniumPacks(){let e=e=>{let t=e[0].cosmetic?.product?.price;return t?je(t)??0:0};return[...this.groupsForTab(`packs`)].filter(e=>e[0].relationship===`purchasable`).sort((t,n)=>e(t)-e(n))}renderTiledHeading(e,t,n){return M`<div
      class="mx-3 mt-5 flex items-center justify-between gap-3 border-b border-white/10 pb-2"
    >
      <h3
        class="flex items-center gap-3 text-base font-black uppercase tracking-wider text-white"
      >
        ${e}
        ${t?M`<sale-countdown
                data-featured-picks-countdown
                class="rounded-full border border-malibu-blue/50 bg-deep-navy px-2.5 py-0.5 text-xs font-bold normal-case tracking-normal text-dawn-blue"
                format="ends-in"
                .endsAt=${t}
              ></sale-countdown>`:z}
      </h3>
      ${n?M`<button
              data-featured-see-all=${n}
              class="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-white/10"
              @click=${()=>this.openCosmeticsSubTab(n)}
            >
              ${y(`store.see_all`)}
            </button>`:z}
    </div>`}renderJustAddedHero(e){let t=e.find(e=>e.key===this.inspected?.key)??e[0],n=de(t),r=t.cosmetic?.artist,i=this.renderCosmeticCards([e],!1,`block h-full min-w-0 [&_[data-cosmetic-tile-label]]:hidden`,`card`,!1,!0);return M`<section
      data-featured-section=${this.featuredNewSection()}
      data-featured-just-added
      class="mx-3 mt-3 flex flex-col gap-4 rounded-xl border border-cyber-yellow/40 bg-gradient-to-br from-deep-navy via-deep-navy to-amber-500/25 p-4 sm:flex-row sm:items-center"
    >
      <div class="mx-auto w-48 shrink-0 sm:mx-0 sm:w-60">${i}</div>
      <div class="flex min-w-0 flex-1 flex-col items-start gap-2 sm:gap-3">
        <span
          class="text-xs font-black uppercase tracking-widest text-cyber-yellow sm:text-sm"
          >${y(`store.featured_just_added`)}</span
        >
        <span class="text-2xl font-black leading-tight text-white sm:text-4xl"
          >${O(e[0])}</span
        >
        <span class="text-sm text-dawn-blue"
          >${y(`cosmetics.${n}`)}${r?M` · ${y(`cosmetics.artist_label`)} ${r}`:z}</span
        >
        <div
          class="w-full max-w-xs [&_button]:min-h-12 [&_button]:text-xl sm:[&_button]:min-h-14 sm:[&_button]:text-2xl"
        >
          ${this.renderCardAction(t,!1)}
        </div>
      </div>
    </section>`}renderTiledFeatured(e,t){let n=Q(e.deal?[e.deal]:[]),r=(e,t)=>e.some(e=>t.has(e.key)),i=Q(e.seasonal),a=Q(e.seasonalAll),o=Q(e.leaving),s=(this.todayLists()?.lastChance??[]).filter(e=>!r(e,n)&&!r(e,i)&&!r(e,o)).slice(0,this.featuredRowLength),c=Q(s),l=(this.todayLists()?.new??N(this.resolvedPurchasables(),`new`)).filter(e=>!r(e,n)&&!r(e,a)&&!r(e,c)),u=[...e.seasonal,...e.leaving,...s],d=e.deal===void 0&&this.dealRollover!==null,f=H(),p=l.filter(e=>Kt(this.swap(),e,f)),m=d?void 0:e.deal??p.find(e=>e[0].type===`pattern`)??p[0],h=l.filter(e=>e!==m).slice(0,6);this.featuredNewGroups=h;let g=e.deal!==void 0||d||m===void 0?this.renderFeaturedDeal(e.deal):this.renderJustAddedHero(m),_=[],ee=0;for(let e of h){if(ee+=e[0].type===`cosmeticPack`?2:1,ee>tn)break;_.push(e)}let v=Q([...m?[m]:[],...h,...u]),te=Q([...m?[m]:[],..._,...u]),b=N(this.resolvedPurchasables(),`sale`).filter(e=>!r(e,n)),x=b.filter(e=>!r(e,v)).slice(0,nn),ne=b.filter(e=>r(e,v)&&!r(e,te)),S=this.dailyPicks(new Set([...v,...Q(x)]),en),C=this.plutoniumPacks(),w=e=>`flex snap-x scroll-px-3 gap-2 overflow-x-auto p-3 [scrollbar-width:none] lg:grid ${e} lg:overflow-visible`,T=e=>e.map(e=>this.renderCosmeticCards([e],!1,e[0].type===`cosmeticPack`?`block h-full min-w-0 w-[84%] shrink-0 snap-start sm:w-[56%] lg:col-span-2 lg:w-auto [&_[data-cosmetic-tile-art]]:aspect-[2/1]`:`block h-full min-w-0 w-[42%] shrink-0 snap-start sm:w-[28%] lg:w-auto`,`card`,!0,!0));return M`<div data-featured data-featured-layout="tiles" class="pb-3">
        ${t} ${g}
        ${S.length>0?M`<div data-featured-section="picks">
                ${this.renderTiledHeading(y(`store.featured_daily_picks`),rn())}
                <div class=${w(`lg:grid-cols-4`)}>${T(S)}</div>
              </div>`:z}
        ${this.swap()!==null&&this.swapSurfacesEnded()?this.renderFeaturedNew([]):z}
        ${h.length>0?M`<div data-featured-section=${this.featuredNewSection()}>
                ${this.renderTiledHeading(y(this.swap()===null?`store.new_tab`:`store.new_this_week`),null,`new`)}
                ${(()=>{let e=M`<div class=${w(`lg:grid-cols-3`)}>
                    ${T(_)}
                    ${h.slice(_.length).map(e=>M`<div class="contents lg:hidden">
                            ${T([e])}
                          </div>`)}
                  </div>`;return this.swap()===null?e:M`<div data-store-swap-body>${e}</div>`})()}
              </div>`:z}
        ${this.renderFeaturedRow(`seasonal`,e.seasonal,e.season)}
        ${this.renderFeaturedRow(`leaving`,e.leaving)}
        ${this.renderFeaturedRow(`last_chance`,s)}
        ${x.length+ne.length>0?M`<div
                data-featured-section="sale"
                class=${x.length===0?`hidden lg:block`:``}
              >
                ${this.renderTiledHeading(y(`store.on_sale`),null,`sale`)}
                <div class=${w(`lg:grid-cols-4`)}>
                  ${T(x)}
                  ${ne.map(e=>M`<div
                        data-featured-desktop-only
                        class="hidden lg:contents"
                      >
                        ${T([e])}
                      </div>`)}
                </div>
              </div>`:z}
        ${C.length>0?M`<div data-featured-section="packs">
                ${this.renderTiledHeading(y(`store.featured_plutonium`),null)}
                <div
                  class="flex snap-x scroll-px-3 gap-2 overflow-x-auto p-3 [scrollbar-width:thin]"
                >
                  ${C.map(e=>this.renderCosmeticCards([e],!1,`block h-full w-32 min-w-0 shrink-0 snap-start sm:w-36`,`card`,!0,!0))}
                </div>
              </div>`:z}
      </div>
      ${this.renderPackDialog()}`}renderFeaturedLoading(){let e=e=>e===2?`hidden sm:block`:e===3?`hidden xl:block`:``;return M`<div data-featured-loading aria-busy="true">
      <span class="sr-only">${y(`common.loading`)}</span>
      <div
        class="mx-3 mt-3 min-h-56 animate-pulse rounded-xl bg-white/5 sm:min-h-72"
      ></div>
      <div class="mx-3 mt-4 h-6 w-32 animate-pulse rounded bg-white/5"></div>
      <div class="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 xl:grid-cols-4">
        ${[0,1,2,3].map(t=>M`<div
              class="${e(t)} aspect-square animate-pulse rounded-xl bg-white/5"
            ></div>`)}
      </div>
    </div>`}renderFeaturedError(){return M`<div
      data-featured-error
      class="flex flex-col items-center gap-4 p-8 text-center text-red-300"
    >
      <p>${y(`store.load_failed`)}</p>
      <button
        data-featured-retry
        class="rounded-lg bg-blue-600 px-4 py-2 font-bold text-white"
        @click=${()=>void this.retryCatalog()}
      >
        ${y(`store.retry`)}
      </button>
    </div>`}async retryCatalog(){let e=this.loadCatalog();this.requestUpdate(),await e,this.selectVisible(this.groupsForTab(this.activeTab)),this.requestUpdate()}renderEffectGrid(){return M`<effects-grid
      mode="purchase"
      tabbed
      .cosmetics=${this.cosmetics}
      .userMeResponse=${this.userMeResponse}
      .affiliateCode=${this.affiliateCode}
      .focusedKey=${this.inspected?.key??null}
      .onPurchaseFocus=${e=>this.activate(e)}
      .swapBandFor=${e=>this.swapSurfacesEnded()?null:Z(this.swap(),[e])}
      .renderPurchaseAction=${e=>this.renderPurchaseAction(e,!1)}
      .onVisiblePurchaseItemsChange=${e=>{this.selectVisible(e.map(e=>[e])),this.requestUpdate()}}
    ></effects-grid>`}renderPackGrid(){let e=I(),t=this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_packs`,trailingContent:e?this.cosmetics!==null&&this.playPrices===null?M`<div
              data-store-play-unavailable
              class="w-full py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40"
            >
              ${y(le()?`store.ios_unavailable`:`store.play_unavailable`)}
            </div>`:void 0:M`<custom-currency-card
            data-store-product
            data-cosmetic-key=${He}
            class="block w-[calc(50%-0.5rem)] max-w-48 shrink-0 sm:w-48"
            .placement=${this.customAmountPlacement}
            .onActivate=${this.trackCustomAmountClick}
          ></custom-currency-card>`,gridClass:`flex flex-wrap items-stretch justify-center content-start gap-4 p-4 sm:p-8`,cardClass:`block w-[calc(50%-0.5rem)] max-w-48 shrink-0 sm:w-48`,emptyClass:`w-full py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40`});return M`${this.renderStarterPack(this.starterPack(),!1)}${t}`}renderBundleGrid(){return M`${this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_bundles`})}${this.renderPackDialog()}`}renderPackDialog(){return!this.openedPack||this.previewingCosmetic?``:M`<pack-contents-dialog
      .pack=${this.openedPack}
      .actionContent=${this.renderCardAction(this.openedPack,!1)}
      @close=${()=>this.closePack()}
    ></pack-contents-dialog>`}renderSubscriptionGrid(){let e=this.userMeResponse!==!1&&u(this.userMeResponse.player)!==null,t=this.visibleGroups.length===1;return this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_subscriptions`,userHasSubscription:e,gridClass:`flex flex-wrap items-stretch justify-center content-start gap-4 p-4 sm:p-8`,cardClass:t?`block w-full max-w-xs shrink-0`:`block w-[calc(50%-0.5rem)] max-w-48 shrink-0 sm:w-48`,previewSize:t?`detail`:`card`,emptyClass:`w-full py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40`})}renderSaleBanner(){let e=Ve(this.cosmetics);this.scheduleSaleEnd(e),this.scheduleNewEnd();let t=Ce(Pe(e,this.cosmetics,this.resolvedPurchasables()));return t.length===0?``:M`<sale-banner
      class="block px-3 pt-2"
      .sales=${t}
      .cosmetics=${this.cosmetics}
      @open-sale=${()=>this.openCosmeticsSubTab(`sale`)}
    ></sale-banner>`}openCosmeticsSubTab(e){this.cosmeticsSubTab=e,this.activeTab===`cosmetics`?this.setCosmeticsSubTab(e):this.setActiveTab(`cosmetics`)}scheduleSaleEnd(e){let t=H(),n=this.saleEndTimer!==null&&this.saleEndAt<=t;if(this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null,!this.isModalOpen||!n&&e.length===0)return;let r=n?t:Math.min(...e.map(e=>new Date(e.endsAt).getTime()));this.saleEndAt=r;let i=Math.min(Math.max(r-t,0),2**31-1);this.saleEndTimer=setTimeout(()=>{this.saleEndTimer=null,this.beginDealRollover(),this.refetchAfterSaleEnd(0)},i)}beginDealRollover(){if(!this.isModalOpen||this.affiliateCode!==null)return;let e=H();if(!(this.cosmetics?.promotions??[]).some(t=>t.kind===`flash`&&new Date(t.endsAt).getTime()<=e&&t.id===this.shownFlashPromotionId))return;let t=this.querySelector(`[data-featured-section="deal"]`);this.dealRollover={height:t?t.getBoundingClientRect().height:null},this.requestUpdate()}endDealRollover(){this.dealRollover!==null&&(this.dealRollover=null,this.shownFlashPromotionId=null,this.requestUpdate())}scheduleNewEnd(){let e=H(),t=this.swap(),n=n=>!Wt(t,n,e),r=this.newEndTimer!==null&&this.newEndAt<=e||this.activeTab===`cosmetics`&&this.cosmeticsSubTab===`new`&&this.affiliateCode===null&&this.visibleGroups.some(n)||this.activeTab===`featured`&&this.affiliateCode===null&&this.featuredNewGroups.some(n);if(!this.isModalOpen){this.clearNewEnd();return}let i=this.resolvedPurchasables().flatMap(t=>{let n=_(t.cosmetic);return n!==null&&n>e?[n]:[]});if(!r&&i.length===0){this.clearNewEnd();return}let a=r?0:Math.min(Math.min(...i)-e,2**31-1);(r||this.newEndTimer===null||this.newEndAt!==e+a||Te(this.newEndOffset))&&(this.clearNewEnd(),this.newEndAt=e+a,this.newEndOffset=Ge(),this.newEndTimer=setTimeout(()=>{this.newEndTimer=null,(this.activeTab===`cosmetics`||this.activeTab===`featured`)&&this.affiliateCode===null&&this.selectVisible(this.groupsForTab(this.activeTab));for(let e of this.querySelectorAll(`cosmetic-card`))e.requestUpdate();this.requestUpdate()},a))}clearNewEnd(){this.newEndTimer!==null&&clearTimeout(this.newEndTimer),this.newEndTimer=null}scheduleCatalogEnd(){if(!this.isModalOpen||this.cosmetics===null){this.clearCatalogEnd();return}this.catalogEndTimer!==null&&this.catalogEndAt<=H()&&(this.clearCatalogEnd(),this.onCatalogEnd(),this.redrawAfterRender());let e=this.affiliateCode!==null;e||this.startOverdueRefetch();let t=H(),{redraw:n,refetch:r}=te(e?null:this.cosmetics.season,[...this.listedPurchasables().map(e=>e.cosmetic),...e?[]:Object.values(this.cosmetics.starterPacks??{})],e?void 0:this.cosmetics.nextChangeAt),i=e?NaN:Date.parse(this.swap()?.nextSwapAt??``);Number.isFinite(i)&&r.push(i);let a=e?NaN:Date.parse(this.cosmetics.seasonal?.until??``);Number.isFinite(a)&&n.push(a);let o=Math.min(...[...n,...r].filter(e=>e>t));if(!Number.isFinite(o)){this.clearCatalogEnd();return}if(this.catalogEndTimer!==null&&this.catalogEndAt===o&&!Te(this.catalogEndOffset))return;this.clearCatalogEnd(),this.catalogEndAt=o,this.catalogEndOffset=Ge();let s=Math.min(o-t,2**31-1);this.catalogEndTimer=setTimeout(()=>{this.catalogEndTimer=null,this.onCatalogEnd()},s)}clearCatalogEnd(){this.catalogEndTimer!==null&&clearTimeout(this.catalogEndTimer),this.catalogEndTimer=null}onCatalogEnd(){if(!this.isModalOpen)return;if(this.affiliateCode!==null){this.redrawForCatalogChange();return}let e=H()-this.catalogEndAt<bt,t=this.cosmetics?.season,n=t&&D(t,H())?t:null;n!==null&&this.prepareSeasonPlaceholder();let i=this.swap(),a=i!==null&&this.swapSurfacesEnded()?i:null;a!==null&&this.prepareSwapPlaceholder(),this.redrawForCatalogChange(),this.catalogUpToDate()||this.catalogRefetch.start([...n===null?[]:[r(n)],...a===null?[]:[It(a)]],e)}prepareSwapPlaceholder(){let e=this.querySelector(`[data-store-swap-body]`);e!==null&&(this.swapPlaceholderHeight=e.getBoundingClientRect().height||null),[e,this.querySelector(`[data-featured-just-added]`)].some(e=>e?.contains(document.activeElement)??!1)&&(this.requestUpdate(),this.updateComplete.then(()=>this.querySelector(`[data-store-surface-strip], [data-featured-section='arrived'] h3`)?.focus()))}prepareSeasonPlaceholder(){let e=this.querySelector(`[data-store-season-body]`);e!==null&&(this.seasonPlaceholderHeight=e.getBoundingClientRect().height||null,e.contains(document.activeElement)&&(this.requestUpdate(),this.updateComplete.then(()=>this.querySelector(`[data-store-surface-strip]`)?.focus())))}startOverdueRefetch(){if(!this.isModalOpen||this.affiliateCode!==null)return;let e=this.cosmetics?.season;if(e){let t=r(e),n=H();if(!D(e,n))this.seasonSeenAhead=t;else if(this.catalogRefetch.state(t)===`none`){this.prepareSeasonPlaceholder();let r=this.seasonSeenAhead===t&&n-Date.parse(e.endsAt)<3e4;this.catalogRefetch.start([t],r),this.redrawAfterRender()}}let t=this.swap();if(t===null)return;let n=It(t),i=H(),a=Date.parse(t.nextSwapAt);if(!Lt(t,i))this.swapSeenAhead=n;else if(this.catalogRefetch.state(n)===`none`){this.prepareSwapPlaceholder();let e=this.swapSeenAhead===n&&i-a<3e4;this.catalogRefetch.start([n],e),this.redrawAfterRender()}}redrawAfterRender(){this.updateComplete.then(()=>{this.isModalOpen&&this.redrawForCatalogChange()})}catalogUpToDate(){let e=this.cosmetics;if(e===null)return!1;let t=H();if(D(e.season,t)||Lt(Ft(e),t)||this.listedPurchasables().some(e=>!B(e.cosmetic,t))||this.affiliateCode===null&&Object.values(e.starterPacks??{}).some(e=>!B(e,t)))return!1;let n=Date.parse(e.nextChangeAt??``);return!(Number.isFinite(n)&&n<=t)}redrawForCatalogChange(){this.activeTab!==`effects`&&this.selectVisible(this.groupsForTab(this.activeTab));for(let e of this.querySelectorAll(`cosmetic-card`))e.requestUpdate();for(let e of this.querySelectorAll(`effects-grid`))e.requestUpdate();this.requestUpdate()}loadCatalog(){let e=++this.catalogRequest,t=(async()=>{try{return await this.fetchCatalog(e)}finally{e===this.catalogRequest&&(this.settledCatalogRequest=e)}})();return this.catalogLoad=t,t}async catalogSettled(){for(;this.settledCatalogRequest!==this.catalogRequest;)await this.catalogLoad.catch(()=>void 0)}async fetchCatalog(e){let t=await Le(),n=I()?await ot(me(t??this.cosmetics)):null;return e===this.catalogRequest&&(this.cosmetics=t??this.cosmetics,this.playPrices=n,t!==null&&this.isOpen()&&this.affiliateCode===null&&v(t),t!==null&&!this.seasonDecided&&this.openSettling===0&&(this.land(()=>this.decideColdSeasonTabs()),this.requestUpdate()),this.dealRollover!==null&&(this.featuredSections().deal!==void 0||this.ownedFlashDeal()!==null)&&this.endDealRollover()),t}async refetchAfterSaleEnd(e){let t=this.saleRefetchGeneration;w();let n=await this.loadCatalog();this.isModalOpen&&t===this.saleRefetchGeneration&&(this.selectVisible(this.groupsForTab(this.activeTab)),this.requestUpdate(),(n===null||bn(this.cosmetics))&&e<yn?(this.saleRetryTimer!==null&&clearTimeout(this.saleRetryTimer),this.saleRetryTimer=setTimeout(()=>{this.saleRetryTimer=null,this.refetchAfterSaleEnd(e+1)},vn)):this.endDealRollover())}renderPreviewAction(e){let t=this.resolvedPurchasables(),n=t.find(t=>t.key===e)??t.flatMap(e=>e.packItems??[]).find(t=>t.key===e&&t.relationship===`purchasable`);return n?this.renderPurchaseAction(n,!1):void 0}renderHeaderSlot(){return M`${this.renderHeader()} ${this.renderSaleBanner()}
    ${this.previewingCosmetic?M`<cosmetic-preview-modal
            .resolved=${this.previewingCosmetic}
            .action=${this.previewFromStarterPack?void 0:this.renderPreviewAction(this.previewingCosmetic.key)}
            @close-preview=${()=>{this.previewingCosmetic=null,this.requestUpdate()}}
            @top-up=${()=>{this.previewingCosmetic=null,this.requestUpdate()}}
          ></cosmetic-preview-modal>`:``}`}renderBody(e){if(this.scheduleCatalogEnd(),this.affiliateCode)return this.renderAffiliateGrid();switch(e){case`season`:case`last_chance`:return this.renderSeasonSurface(e);case`featured`:return this.featuredVisible?this.renderFeatured():this.renderPackGrid();case`cosmetics`:return this.renderCosmeticsPanel();case`bundles`:return this.renderBundleGrid();case`effects`:return this.renderEffectGrid();case`subscriptions`:return this.renderSubscriptionGrid();case`tribes`:return this.renderTribeGrid();default:return this.renderPackGrid()}}renderSeasonSurface(e){let t=e===`last_chance`,n=this.cosmetics?.season??null,i=H();if(n!==null&&D(n,i)){let t=r(n),i=this.catalogRefetch.state(t)===`finished`?this.renderSurfaceError(()=>this.catalogRefetch.retry(t)):this.renderSurfacePlaceholder(y(`store.season_updating`),this.seasonPlaceholderHeight),a=this.lastChanceGroups(`limited`);return M`${this.renderSeasonStrip(e,null)}${a.length>0?M`<div data-store-last-chance-limited>
              ${this.renderSeasonGrid(a,!0)}
            </div>`:z}${i}`}let a=this.seasonAtOpen,o=a!==null&&n?.slug!==a.slug&&Date.parse(a.endsAt)<=i;if(t?o&&this.lastChanceGroups(`all`).length===0:n===null||o&&Date.parse(n.startsAt)>i)return M`${this.renderSeasonStrip(e,null)}${this.renderSurfaceLine(y(`store.season_over`))}`;if(t){let t=this.lastChanceGroups(`all`),r=new Set(t.map(e=>ge(e[0].cosmetic,n,i))),a=r.size===1?[...r][0]:null;return M`${this.renderSeasonStrip(e,a,r.size>1)}
        <div data-store-season-body>
          ${t.length===0?this.renderSurfaceLine(y(`store.last_chance_empty`)):this.renderSeasonGrid(t,a===null)}
        </div>
        ${this.renderPackDialog()}`}let s=this.lastChanceGroups(`limited`),c=this.seasonTabGroups(),l=c.length>0&&c.every(e=>e.every(e=>e.relationship===`owned`));return M`${this.renderSeasonStrip(e,n.endsAt)}
      <div data-store-season-body>
        ${s.length>0?M`<div data-store-last-chance-section>
                <div class="mx-3 mt-4 border-b border-white/10 pb-2">
                  <h2
                    class="text-sm font-black uppercase tracking-wider text-white/70"
                  >
                    ${y(`store.last_chance`)}
                  </h2>
                </div>
                ${this.renderSeasonGrid(s,!0)}
              </div>`:z}
        ${l?this.renderSurfaceLine(y(`store.season_all_owned`)):z}
        ${c.length>0?this.renderSeasonGrid(c,!1):s.length===0?this.renderSurfaceLine(y(`store.last_chance_empty`)):z}
      </div>
      ${this.renderPackDialog()}`}renderSeasonStrip(e,t,n=!1){let r=e===`last_chance`,i=r?y(`store.last_chance`):this.cosmetics?.season?.name??this.seasonAtOpen?.name??``;return M`<div
      data-store-surface-strip
      data-store-season-header=${e}
      tabindex="-1"
      class="mx-3 mt-3 flex flex-col gap-1 rounded-xl border ${r?`border-white/30`:`border-white/10`} bg-white/5 px-3 py-2 text-sm outline-none sm:flex-row sm:items-center sm:gap-3"
    >
      <div class="min-w-0 sm:flex-1">
        <h2 class="break-words text-base font-black text-white">${i}</h2>
        <p class="font-semibold text-dawn-blue">
          ${y(r?`store.last_chance_intro`:`store.season_intro`)}
        </p>
      </div>
      ${n?M`<span
              data-store-last-chance-mixed
              class="text-xs font-bold uppercase tracking-wider text-dawn-blue"
              >${y(`store.last_chance_mixed`)}</span
            >`:t===null?z:M`<span
                class="flex flex-wrap items-baseline gap-x-2 text-xs font-bold uppercase tracking-wider text-dawn-blue"
              >
                <sale-countdown
                  class="text-base font-black normal-case tracking-normal tabular-nums text-white"
                  format="ends-in"
                  .endsAt=${t}
                ></sale-countdown>
                <span class="font-semibold normal-case"
                  >${y(`store.season_leaves_at`,{date:mn(t)})}</span
                >
              </span>`}
    </div>`}renderSeasonGrid(e,t){return M`<div
      data-store-grid
      class="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    >
      ${this.renderCosmeticCards(e,!1,`block h-full min-w-0`,`card`,!0,!1,t)}
    </div>`}renderSurfaceLine(e){return M`<div
      data-store-surface-line
      class="py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40"
    >
      ${e}
    </div>`}renderSurfacePlaceholder(e,t){return M`<div
      data-store-surface-placeholder
      style=${t===null?z:`height: ${t}px`}
      class="mx-3 mt-3 flex flex-col items-center justify-center gap-3 rounded-xl bg-white/5 p-4 ${t===null?`min-h-56`:``}"
    >
      <div
        aria-busy="true"
        class="h-28 w-full max-w-md animate-pulse rounded-lg bg-white/5"
      ></div>
      <p
        role="status"
        class="text-sm font-bold uppercase tracking-wider text-white/40"
      >
        ${e}
      </p>
    </div>`}renderSurfaceError(e){return M`<div
      data-store-surface-error
      role="alert"
      class="flex flex-col items-center gap-4 p-8 text-center text-red-300"
    >
      <p>${y(`store.load_failed`)}</p>
      <button
        data-store-surface-retry
        class="rounded-lg bg-blue-600 px-4 py-2 font-bold text-white"
        @click=${()=>{e(),this.requestUpdate()}}
      >
        ${y(`store.retry`)}
      </button>
    </div>`}renderTribeGrid(){return this.authSettled?M`<tribes-panel
      .userMeResponse=${this.userMeResponse}
    ></tribes-panel>`:M``}renderAffiliateGrid(){return this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_affiliate_items`})}async onOpen(e){this.tracker??=new Qe,this.tracker.beginPageView(),this.noteOpenSource(e),Be();let t=typeof e?.affiliateCode==`string`?e.affiliateCode:null;this.affiliateCode=t,this.requestedItem=typeof e?.item==`string`?e.item:null,this.requestedItem!==null&&(this.cosmeticsSubTab=_n(this.requestedItem)),(e?.sub===`sale`||e?.sub===`new`)&&(this.cosmeticsSubTab=e.sub);let n=e?.sub===`leaving`;n&&(this.cosmeticsSubTab=`leaving`),e?.sub===`card`&&(this.cosmeticsSubTab=`card`),(e?.sub===`patterns`||e?.sub===`flags`||e?.sub===`crowns`)&&(this.cosmeticsSubTab=e.sub),this.seasonDecided||e?.tab!==`season`&&e?.tab!==`last_chance`||(this.wantedSeasonTab=e.tab),this.chooseOpeningTab(e,t),this.noteTab(),this.wantedSeasonTab!==null&&(this.wantedSeasonFrom=this.activeTab);let r=this.settleOpeningCatalog();if(r!==null){this.openSettling++;try{await r}finally{this.openSettling--}}this.land(()=>this.decideColdSeasonTabs()),bn(this.cosmetics)&&this.refetchAfterSaleEnd(0),this.startOverdueRefetch(),this.land(()=>this.decideLeavingTab(n)),this.selectVisible(this.groupsForTab(this.activeTab)),this.isOpen()&&this.affiliateCode===null&&v(this.cosmetics),await this.refresh()}settleOpeningCatalog(){let e=g()||this.cosmetics===null||I()&&this.playPrices===null?this.loadCatalog():null;return e===null&&this.settledCatalogRequest===this.catalogRequest?null:(async()=>{e!==null&&await e,this.settledCatalogRequest!==this.catalogRequest&&await this.catalogSettled()})()}decideColdSeasonTabs(){if(this.seasonDecided||!this.isModalOpen||this.cosmetics===null)return;this.seasonDecided=!0,this.decideSeasonTabs();let e=this.wantedSeasonTab;this.wantedSeasonTab=null,this.affiliateCode===null&&e!==null&&this.activeTab===this.wantedSeasonFrom&&(e===`season`&&this.seasonVisible?this.setActiveTab(`season`):this.lastChanceVisible&&this.setActiveTab(`last_chance`)),(this.activeTab===`season`&&!this.seasonVisible||this.activeTab===`last_chance`&&!this.lastChanceVisible)&&this.setActiveTab(this.featuredVisible?`featured`:`packs`)}decideLeavingTab(e){!this.leavingDecided&&this.isModalOpen&&(this.leavingDecided=!0,this.leavingVisible=this.affiliateCode===null&&!this.swapSurfacesEnded()&&Jt(this.resolvedPurchasables(),this.swap()).length>0),this.cosmeticsSubTab===`leaving`&&!this.leavingVisible&&(this.cosmeticsSubTab=`patterns`,e&&this.activeTab===`cosmetics`&&this.setActiveTab(this.featuredVisible?`featured`:`packs`),this.noteTab())}chooseOpeningTab(e,t){let n=this.firstOnOpen;if(this.firstOnOpen=!1,t===null){let t=this.modalConfig().tabs??[],r=typeof e?.tab==`string`&&t.some(t=>t.key===e.tab),i=typeof e?.sub==`string`||typeof e?.item==`string`;!r&&i?n?this.activeTab=`cosmetics`:this.setActiveTab(`cosmetics`):!r&&n&&(this.activeTab=this.featuredVisible?`featured`:`packs`)}this.activeTab===`featured`&&!this.featuredVisible&&(this.activeTab=`packs`),(this.activeTab===`season`&&!this.seasonVisible||this.activeTab===`last_chance`&&!this.lastChanceVisible)&&(this.activeTab=this.featuredVisible?`featured`:`packs`)}noteOpenSource(e){if(this.openCounted)e?.from!==void 0&&queueMicrotask(()=>this.dropFromParam());else try{let t=this.openSource!==null;if(t&&e===void 0||(this.openSource=We(e)),t)return;queueMicrotask(()=>{this.openSource===null||this.openCounted||(this.openCounted=!0,this.tracker?.open(this.openSource),this.dropFromParam())})}catch{}}dropFromParam(){try{Ze.syncArgs(this.routerName,{from:``})}catch{}}onClose(){this.openSource=null,this.openCounted=!1,this.tracker?.close();let e=this.querySelector(cn);e!==null&&Re.unobserve(e),this.dealRollover=null,this.shownFlashPromotionId=null,this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null,this.clearNewEnd(),this.clearDailyPicksRollover(),this.saleRetryTimer!==null&&clearTimeout(this.saleRetryTimer),this.saleRetryTimer=null,this.saleRefetchGeneration++,this.clearCatalogEnd(),this.catalogRefetch.reset(),this.seasonPlaceholderHeight=null,this.swapPlaceholderHeight=null,this.swapSeenAhead=null,this.seasonSeenAhead=null;for(let e of this.querySelectorAll(`inline-checkout`))e.closeCardModal();this.querySelector(`card-store-grid`)?.closePreview(),this.affiliateCode=null,this.openedPack=null,this.previewingCosmetic=null,this.pages.reset(),this.requestedItem=null,this.selectVisible(this.groupsForTab(this.activeTab))}async refresh(){this.requestUpdate()}};A([j()],$.prototype,`authSettled`,void 0),$=A([n(`store-modal`)],$);export{$ as StoreModal,an as dailyRank,Xe as saleCoversEverything,_n as subTabForItem};