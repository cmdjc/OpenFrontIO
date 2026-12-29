import{$d as e,$s as t,Bc as n,Bl as r,Ci as i,Cl as a,Co as o,Di as s,Dl as c,Du as l,Eo as u,Fl as d,Kl as f,Kn as p,Ks as m,L as h,Ma as g,N as _,Nl as v,Ns as y,Ol as ee,P as te,Qi as ne,Ql as re,Qr as ie,Qs as b,Qu as ae,Ro as oe,Si as se,Tl as x,To as S,Uf as ce,Va as le,Wa as ue,Xl as de,Xr as fe,Xs as pe,Ys as C,Zr as w,Zs as T,_r as me,ac as E,as as D,au as O,bf as k,bo as he,cs as ge,ds as _e,du as A,ec as j,ed as M,eu as ve,fa as ye,fc as N,gd as P,gr as be,hu as xe,ia as Se,iu as F,ka as I,ml as L,nc as R,nt as Ce,oa as z,ps as we,qr as Te,qs as Ee,qt as De,rl as Oe,ro as B,ru as V,sa as H,sc as U,so as ke,ss as Ae,su as je,ta as Me,us as Ne,vr as Pe,wi as W,wo as Fe,xo as G,yf as K}from"./index-BP5UytV8.js";import{t as Ie}from"./GameStartAlertController-HXYK5SDm.js";import{r as Le,t as Re}from"./MapDetails-lt-k8Fiq.js";import{t as ze}from"./LobbyScenario-BuusfUoh.js";import"./InsufficientCurrencyDialog-BL2ZyLSK.js";import{t as Be}from"./LobbyScenarioCard-tHSzSDm6.js";import"./PlutoniumIcon-BjHbToKT.js";import{i as Ve}from"./SteamLogo-46qwshwC.js";import"./CopyButton-C0mD8qw6.js";import"./CosmeticCard-lf7sVeFS.js";import{t as He}from"./CosmeticPreviewBubble-BKK5VgHa.js";import"./CosmeticPreviewModal-tOmsvffF.js";import"./CosmeticPreview-Dw4lc5IY.js";import"./PurchaseButton-nI9CylAi.js";import{i as Ue,t as We}from"./InventoryItemTile-Bp3wzCrF.js";import{a as Ge}from"./GameConfigHelpers-ABylS-Hu.js";function Ke(e,t,n){let r=e.findIndex(e=>e.gameID===t),i=e[(r<0?e.length:r)-1];return i!==void 0&&i.startsAt===void 0&&!n(i)}var q=class extends j{createRenderRoot(){return this}constructor(){super(),this.resolved=null,this.returnFocusTo=null,this.onKeyDown=e=>{let t=this.nestedConfirm();if(e.key===`Tab`&&t===null){let t=this.focusables();if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):e.shiftKey||i!==r&&a||(e.preventDefault(),n.focus())}else e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),t===null?this.onClose?.():t.dispatchEvent(new CustomEvent(`cancel`)))},O(this,()=>F(window,`keydown`,this.onKeyDown,{capture:!0}))}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null}disconnectedCallback(){super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-buy-close]`)?.focus()}nestedConfirm(){let e=document.querySelectorAll(`body > confirm-dialog`);if(e.length>0)return e[e.length-1];let t=this.querySelectorAll(`confirm-dialog`);return t.length>0?t[t.length-1]:null}focusables(){return[...this.querySelectorAll(`[data-buy-panel] button:not([disabled]), [data-buy-panel] [href], [data-buy-panel] input, [data-buy-panel] [tabindex]:not([tabindex='-1'])`)].filter(e=>!e.closest(`[hidden]`))}renderCredits(e){let t=e.cosmetic,n=t?.artist,r=he(t?.aiDisclosed,n);return!n&&!r?R:E`<div
      data-buy-credits
      class="flex flex-col text-xs text-white/60"
    >
      ${n?E`<span data-buy-artist
              >${f(`cosmetics.artist_label`)}
              <span class="font-medium text-white/90">${n}</span></span
            >`:R}
      ${r?E`<span data-buy-ai>${f(r)}</span>`:R}
    </div>`}renderAction(e){let t=Ue(e);if(t!==null)return E`<div
        data-buy-unlock
        class="flex items-center gap-2 rounded-lg border border-dashed border-white/40 px-3 py-2 text-sm text-white/80"
      >
        ${We}
        <span
          ><span class="font-bold text-white"
            >${f(`inventory.buy_how_to_unlock`)}</span
          >
          ${t}</span
        >
      </div>`;let n=e.cosmetic;if(n===null)return R;let r=B(n,`hard`),i=B(n,`soft`),a=r?.saleLabel??i?.saleLabel??null;return E`<div class="flex flex-col gap-2">
      ${a?E`<span
              data-buy-sale-label
              class="text-xs font-bold uppercase tracking-wide text-white"
              >${a}</span
            >`:R}
      <purchase-button
        .priceHard=${r?.price??null}
        .priceSoft=${i?.price??null}
        .listPriceHard=${r?.listPrice??null}
        .listPriceSoft=${i?.listPrice??null}
        .promotion=${n.promotion??null}
        .rarity=${e.cosmetic?.rarity??`common`}
        .itemName=${S(e)}
        .busyKey=${e.key}
        .onPurchaseHard=${r?e=>this.onPurchase(`hard`,e):void 0}
        .onPurchaseSoft=${i?e=>this.onPurchase(`soft`,e):void 0}
      ></purchase-button>
    </div>`}render(){let e=this.resolved;if(e===null)return R;let t=G(e);return E`<div
      data-inventory-buy
      role="dialog"
      aria-modal="true"
      aria-label=${t}
      class="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
      @click=${e=>{e.target===e.currentTarget&&this.onClose?.()}}
    >
      <div
        data-buy-panel
        class="flex max-h-[90vh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-2xl border border-white/15 bg-zinc-900 p-5 shadow-2xl sm:rounded-2xl"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 flex-col gap-1">
            <span class="text-xs font-semibold text-white/60"
              >${u(e)}</span
            >
            <h2 class="truncate text-lg font-bold capitalize text-white">
              ${S(e)}
            </h2>
            <span
              class="w-fit rounded-full border px-2.5 py-0.5 text-xs font-black uppercase tracking-wider ${o(e)}"
              >${Fe(e)}</span
            >
            ${this.renderCredits(e)}
          </div>
          <button
            type="button"
            data-buy-close
            aria-label=${f(`common.close`)}
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/15 hover:text-white"
            @click=${()=>this.onClose?.()}
          >
            ✕
          </button>
        </div>
        <div
          class="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-black/40 p-3"
        >
          <cosmetic-preview
            .resolved=${e}
            size="detail"
          ></cosmetic-preview>
        </div>
        ${this.renderAction(e)}
      </div>
    </div>`}};C([b({attribute:!1})],q.prototype,`resolved`,void 0),C([b({attribute:!1})],q.prototype,`onPurchase`,void 0),C([b({attribute:!1})],q.prototype,`onClose`,void 0),q=C([t(`inventory-buy-dialog`)],q);var J={kind:`join_lobby`},Y=5,qe=83,X=8,Je=72,Ye=new Set([`pattern`,`skin`,`flag`,`crown`,`effect`]);function Xe(e){let t=ke(),n=e.filter(e=>e.relationship===`purchasable`&&Ye.has(e.type)&&De(e.cosmetic,t)),{deal:r,new:i,sale:a}=Ce(n,1/0),o=[...r?[r]:[],...i,...a],s=new Set(o.flatMap(e=>e.map(e=>e.key))),c=e=>e.type===`pattern`||e.type===`skin`,l=[...g(n.filter(c)),...n.filter(e=>!c(e)).map(e=>[e])].filter(e=>!e.some(e=>s.has(e.key)));return[...o,...l].map(e=>e[0])}var Z=class extends j{createRenderRoot(){return this}constructor(){super(),this.picks=[],this.perRow=Y,this.start=0,this.viewing=null,this.previewing=null,this.openedAs=null,this.tracker=null,this.loadSeq=0,this.resize=null,this.measured=null,this.onChanged=()=>{this.load()},O(this,()=>V(F(document,Ae,this.onChanged),F(document,`userMeResponse`,this.onChanged)))}connectedCallback(){super.connectedCallback(),this.tracker=new Oe,this.load()}disconnectedCallback(){this.tracker?.flush(),this.tracker?.dispose(),this.tracker=null,this.resize?.disconnect(),this.resize=null,this.measured=null,super.disconnectedCallback()}async load(){let e=++this.loadSeq;try{let[t,r]=await Promise.all([I(),n()]);if(e!==this.loadSeq)return;this.picks=Xe(ue(t,r,null)),this.start>=this.picks.length&&(this.start=0)}catch{e===this.loadSeq&&(this.picks=[])}}updated(){this.watchWidth();let e=this.tracker;if(e!==null&&typeof IntersectionObserver<`u`){e.releaseDetached();for(let t of this.querySelectorAll(`[data-lobby-store-item][data-cosmetic-key]`))e.observe(t,t.dataset.cosmeticKey,J)}}trackClick(e){try{this.tracker?.click(e.key,J)}catch{}}watchWidth(){let e=this.querySelector(`[data-lobby-store]`);e!==this.measured&&typeof ResizeObserver<`u`&&(this.resize??=new ResizeObserver(([e])=>this.fit(e.contentRect.width)),this.resize.disconnect(),this.measured=e,e&&this.resize.observe(e))}fit(e){let t=Math.floor((e-Je+X)/91);this.perRow=Math.max(1,Math.min(Y,t))}visible(){let e=this.picks.length;return Array.from({length:Math.min(this.perRow,e)},(t,n)=>this.picks[(this.start+n)%e])}step(e){let t=this.picks.length;this.start=((this.start+e)%t+t)%t}renderArrow(e){if(this.picks.length<=this.perRow)return R;let t=e>0;return E`<button
      type="button"
      ?data-lobby-store-next=${t}
      ?data-lobby-store-previous=${!t}
      aria-label=${f(t?`public_lobby.store_row_next`:`public_lobby.store_row_previous`)}
      class="flex h-11 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-2xl font-bold text-white/60 hover:bg-white/10 hover:text-white"
      @click=${()=>this.step(e)}
    >
      ${t?`›`:`‹`}
    </button>`}open(e){this.trackClick(e),this.openedAs=we(),He(e)?this.previewing=e:this.viewing=e}async buy(e,t,n){let r=await le(e,t,J,void 0,this.openedAs,n);switch(r.kind){case`owned`:this.viewing=null,this.previewing=null,r.notice&&await m(r.notice);return;case`insufficient`:return r.info;case`unreachable`:await m(f(`win_modal.server_unreachable`));return;case`unconfirmed`:await m(f(`win_modal.purchase_unconfirmed`));return;case`signed_out`:case`failed`:await m(f(`win_modal.purchase_failed_not_charged`));return;default:return}}renderDialog(){let e=this.viewing;return e===null?R:E`<inventory-buy-dialog
      .resolved=${e}
      .onPurchase=${(t,n)=>this.buy(e,t,n)}
      .onClose=${()=>this.viewing=null}
    ></inventory-buy-dialog>`}renderPreview(){let e=this.previewing;return e===null?R:E`<cosmetic-preview-modal
      .resolved=${e}
      .action=${this.renderBuy(e)}
      @close-preview=${()=>this.previewing=null}
    ></cosmetic-preview-modal>`}renderBuy(e){let t=e.cosmetic;if(t===null)return;let n=B(t,`hard`),r=B(t,`soft`);return E`<purchase-button
      .priceHard=${n?.price??null}
      .priceSoft=${r?.price??null}
      .listPriceHard=${n?.listPrice??null}
      .listPriceSoft=${r?.listPrice??null}
      .promotion=${t.promotion??null}
      .rarity=${e.cosmetic?.rarity??`common`}
      .itemName=${S(e)}
      .busyKey=${e.key}
      .onPurchaseHard=${n?t=>this.buy(e,`hard`,t):void 0}
      .onPurchaseSoft=${r?t=>this.buy(e,`soft`,t):void 0}
    ></purchase-button>`}render(){if(this.picks.length===0)return R;let e=this.visible();return E`
      <section data-lobby-store class="mt-6 pb-6">
        <h3
          class="mb-3 text-center text-[10px] font-bold uppercase tracking-widest text-white/40"
        >
          ${f(`public_lobby.store_row_title`)}
        </h3>
        <div class="flex items-center justify-center gap-1">
          ${this.renderArrow(-this.perRow)}
          <div
            class="grid gap-2"
            style="grid-template-columns: repeat(${e.length}, ${qe}px)"
          >
            ${e.map(e=>E`
                <button
                  type="button"
                  data-lobby-store-item
                  data-cosmetic-key=${e.key}
                  aria-label=${G(e)}
                  class="block h-full min-w-0 cursor-pointer rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  @click=${()=>this.open(e)}
                >
                  <cosmetic-card
                    class="block h-full"
                    showNewBadge
                    compact
                    .showName=${!1}
                    .showSwatches=${!1}
                    .interactive=${!1}
                    .resolved=${e}
                  ></cosmetic-card>
                </button>
              `)}
          </div>
          ${this.renderArrow(this.perRow)}
        </div>
        ${this.renderDialog()} ${this.renderPreview()}
      </section>
    `}};C([T()],Z.prototype,`picks`,void 0),C([T()],Z.prototype,`perRow`,void 0),C([T()],Z.prototype,`start`,void 0),C([T()],Z.prototype,`viewing`,void 0),C([T()],Z.prototype,`previewing`,void 0),Z=C([t(`lobby-store-row`)],Z);var Q=`lobby_store`,$=class extends ie{isPrivateLobby(){return this.gameConfig?.gameType===k.Private}get isSpectating(){return this.players.find(e=>e.clientID===this.currentClientID)?.spectator===!0}setSpectating(e){this.pendingPlayAttempt=!e,this.eventBus?.emit(new Te(e))}renderHeaderSlot(){if(!this.currentLobbyId)return w({title:f(`private_lobby.title`),onBack:()=>this.closeAndLeave(),ariaLabel:f(`common.close`)});let e=this.gameConfig?.gameType===k.Public&&this.gameConfig.gameMode!==K.Team,t=this.gameConfig!==null&&!e,n=t?E`<copy-button .lobbyId=${this.currentLobbyId}></copy-button>`:void 0,r=t?Be():void 0;return w({titleContent:E`<div
        class="flex flex-1 min-w-0 flex-wrap items-center gap-x-4 gap-y-2"
      >
        <span class="${fe}"
          >${f(`public_lobby.title`)}</span
        >
        <div class="ml-auto flex flex-wrap items-center justify-end gap-2">
          ${this.renderQueuePosition()}${this.renderBoost()}${this.renderXpBooster()}${this.gameStartAlert.renderBell()}
        </div>
      </div>`,onBack:()=>this.closeAndLeave(),ariaLabel:f(`common.close`),rightContent:r?E`<div class="flex items-center gap-2">${n}${r}</div>`:n})}renderSpectateToggle(){if(this.isConnecting)return E``;let e=this.isSpectating,t=this.clanOverflowBlocked,n=e=>`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest transition ${e?`bg-white text-black`:`text-white/60 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-white/60`}`;return E`
      <div class="flex items-center gap-1 rounded-xl bg-white/5 p-1">
        <button
          class=${n(!e)}
          ?disabled=${!e||t}
          title=${t?f(`private_lobby.clan_team_full`):R}
          @click=${()=>this.setSpectating(!1)}
        >
          ${f(`private_lobby.play`)}
        </button>
        <button
          class=${n(e&&!t)}
          ?disabled=${e&&!t}
          @click=${()=>this.setSpectating(!0)}
        >
          ${f(`private_lobby.spectate`)}
        </button>
      </div>
    `}queuePosition(){if(this.scheduledQueue===null||this.isConnecting)return null;let e=(this.publicQueues[this.scheduledQueue]??[]).findIndex(e=>e.gameID===this.currentLobbyId);return e<0?null:e+1}renderQueuePosition(){let e=this.queuePosition();return e===null?R:E`<span
      class="text-[10px] font-bold uppercase tracking-widest text-white/60 shrink-0 tabular-nums"
      >${f(`public_lobby.queue_position`,{position:e})}</span
    >`}renderXpBooster(){return this.activeBoosters.length===0||this.scheduledQueue===null||this.isConnecting?R:this.activeBoosters.map(e=>{let t=e.kind===`caps`;return E`<span
        data-lobby-xp-booster=${e.kind}
        class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full shrink-0 border ${t?`bg-amber-400/15 text-amber-300 border-amber-400/40`:`bg-malibu-blue/15 text-aquarius border-malibu-blue/40`}"
        title=${f(t?`xp_booster.lobby_tooltip_caps`:`xp_booster.lobby_tooltip`)}
        >${f(t?`xp_booster.lobby_badge_caps`:`xp_booster.lobby_badge`,{multiplier:h(e.multiplierPermille),left:e.chargesLeft})}</span
      >`})}applyUserMe(e){this.userMe=e;let t=e===!1?void 0:e.player.xpBoosters;this.activeBoosters=_.flatMap(e=>te(t,e)??[])}renderBoost(){return this.scheduledQueue===null||this.isConnecting?R:this.boosted?E`<span
        class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 shrink-0"
        title=${f(`public_lobby.boosted_tooltip`)}
        >${f(`public_lobby.boosted`)}</span
      >`:this.boosted===null||this.boostPriceHard===null||!this.boostRetryHeld&&(this.lobbyStartAt!==null||!Ke(this.publicQueues[this.scheduledQueue]??[],this.currentLobbyId,e=>e.boosted===!0||e.custom===!0))?R:E`<button
      class="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25 transition-all shrink-0 disabled:opacity-50"
      title=${f(`public_lobby.boost_tooltip`)}
      ?disabled=${this.boostRequestInFlight}
      @click=${()=>this.showBoostConfirm=!0}
    >
      ${f(`public_lobby.boost`)}
      <plutonium-icon .size=${12}></plutonium-icon>
      <span class="tabular-nums">${this.boostPriceHard}</span>
    </button>`}async handleBoost(){let e=this.boostPriceHard,t=this.currentLobbyId;if(this.boostRequestInFlight||e===null||!t)return;this.boostRequestInFlight=!0;let n=await N(t);n.ok||this.currentLobbyId!==t||(this.boostRequestInFlight=!1,n.status===402?this.insufficientInfo={currency:f(`cosmetics.hard`),shortfall:Math.max(1,e-this.hardBalance),item:f(`public_lobby.boost_item`),canTopUp:!0}:(this.boostRetryHeld=n.status!==409&&n.status!==403,r(f(n.status===409?`public_lobby.boost_unavailable`:`public_lobby.boost_failed`),`red`,3e3)))}willUpdate(e){super.willUpdate(e),this.decideStoreArm()}decideStoreArm(){if(!this.isModalOpen||!this.currentLobbyId||this.isConnecting||this.storeArmAwaitsAccount||this.storeArmDecidedFor===this.currentLobbyId)return;this.storeArmDecidedFor=this.currentLobbyId;let e=U.isOnGamePortal()?null:_e(Q);this.showStoreRow=e!==null&&e.variant!==`control`,e!==null&&Ne(Q,`ui`)}renderBody(){if(!this.currentLobbyId)return this.renderJoinForm();let e=this.lobbyStartAt===null?null:c(this.lobbyStartAt,this.serverTimeOffset),t=e===null?this.isPrivateLobby()?f(`private_lobby.joined_waiting`):f(`public_lobby.waiting_for_players`):e>0?f(`public_lobby.starting_in`,{time:d(e)}):f(`public_lobby.started`),n=this.gameConfig?.maxPlayers??0,r=this.isConnecting&&this.previewPlayerCount!==null?this.previewPlayerCount:this.players?.filter(e=>!e.spectator).length??0,i=this.isPrivateLobby()?this.lobbyCreatorClientID??``:``;return E`
      <div class="flex flex-col h-full">
        <div class="flex-1 custom-scrollbar p-6 space-y-4 mr-1">
          <jj-tracker></jj-tracker>
          ${this.gameConfig?this.renderGameConfig():E``}
          ${this.isConnecting?E`
                  <div
                    class="${this.gameConfig?`min-h-[96px]`:`min-h-[240px]`} flex flex-col items-center justify-center gap-4"
                  >
                    <div
                      class="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"
                    ></div>
                    <p class="text-center text-white/80 text-sm">
                      ${f(`public_lobby.connecting`)}
                    </p>
                  </div>
                `:E`
                  <feedback-poll-spot
                    place="lobby"
                    class="block empty:hidden"
                  ></feedback-poll-spot>
                  ${this.showStoreRow?E`<lobby-store-row></lobby-store-row>`:R}
                  ${this.players.length>0?E`
                          <lobby-player-view
                            class="mt-6"
                            .gameMode=${this.gameConfig?.gameMode??K.FFA}
                            .clients=${this.players}
                            .lobbyCreatorClientID=${i}
                            .currentClientID=${this.currentClientID}
                            .onKickPlayer=${this.isStaff?this.kickPlayer:void 0}
                            .myFriends=${this.myFriends}
                            .anonymizeNames=${this.gameConfig?.anonymizeNames??!1}
                            .teamCount=${this.gameConfig?.playerTeams??2}
                            .isPublicGame=${this.gameConfig?.gameType===k.Public}
                            .nationCount=${this.scenario===null?Ge(this.gameConfig?.nations??`default`,this.nationCount??0):0}
                          ></lobby-player-view>
                        `:``}
                `}
        </div>

        ${E`
          <div
            class="p-6 lg:p-6 border-t border-white/10 bg-black/60 backdrop-blur-md shrink-0 sticky bottom-0 z-10"
          >
            <div
              class="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between gap-3"
            >
              <div class="flex flex-col">
                <span
                  class="text-[10px] font-bold uppercase tracking-widest text-white/40"
                  >${f(`public_lobby.status`)}</span
                >
                <span class="text-sm font-bold text-white">${t}</span>
              </div>
              ${this.renderSpectateToggle()}
              ${n>0?E`
                      <div
                        class="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest"
                      >
                        <span>${r}/${n}</span>
                        <svg
                          class="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.972 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
                          ></path>
                        </svg>
                      </div>
                    `:E``}
            </div>
          </div>
        `}
        ${this.showBoostConfirm&&this.boostPriceHard!==null?E`<confirm-dialog
                .heading=${f(`public_lobby.boost_confirm_title`)}
                .message=${f(`public_lobby.boost_confirm_body`,{price:this.boostPriceHard})}
                variant="warning"
                .confirmText=${f(`public_lobby.boost_confirm`)}
                @cancel=${()=>this.showBoostConfirm=!1}
                @confirm=${()=>{this.showBoostConfirm=!1,this.handleBoost()}}
              ></confirm-dialog>`:``}
        <insufficient-currency-dialog
          .info=${this.insufficientInfo}
          @close=${()=>this.insufficientInfo=null}
        ></insufficient-currency-dialog>
      </div>
    `}renderJoinForm(){return E`
      <div class="custom-scrollbar p-6 space-y-4 mr-1">
        <form @submit=${this.joinLobbyFromInput}>
          <div class="flex flex-col gap-3">
            <div class="flex gap-2">
              <input
                type="text"
                id="lobbyIdInput"
                placeholder=${f(`private_lobby.enter_id`)}
                @keyup=${this.handleChange}
                class="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm tracking-wider"
              />
              <o-button
                variant="ghost"
                size="md"
                iconPosition="only"
                .title=${f(`common.paste`)}
                .icon=${E`<svg
                  stroke="currentColor"
                  fill="currentColor"
                  stroke-width="0"
                  viewBox="0 0 32 32"
                  height="18px"
                  width="18px"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 15 3 C 13.742188 3 12.847656 3.890625 12.40625 5 L 5 5 L 5 28 L 13 28 L 13 30 L 27 30 L 27 14 L 25 14 L 25 5 L 17.59375 5 C 17.152344 3.890625 16.257813 3 15 3 Z M 15 5 C 15.554688 5 16 5.445313 16 6 L 16 7 L 19 7 L 19 9 L 11 9 L 11 7 L 14 7 L 14 6 C 14 5.445313 14.445313 5 15 5 Z M 7 7 L 9 7 L 9 11 L 21 11 L 21 7 L 23 7 L 23 14 L 13 14 L 13 26 L 7 26 Z M 15 16 L 25 16 L 25 28 L 15 28 Z"
                  ></path>
                </svg>`}
                @click=${this.pasteFromClipboard}
              ></o-button>
            </div>
            <div class="flex gap-2">
              <div class="flex-[2]">
                <o-button
                  title=${f(`private_lobby.join_lobby`)}
                  width="block"
                  submit
                ></o-button>
              </div>
              <div class="flex-1">
                <o-button
                  variant="ghost"
                  title=${f(`private_lobby.spectate`)}
                  width="block"
                  @click=${this.spectateLobbyFromInput}
                ></o-button>
              </div>
            </div>
          </div>
        </form>
        ${this.renderHostedLobbies()}
      </div>
    `}renderHostedLobbies(){let e;return e=this.hostedLobbiesLoaded?this.hostedLobbies.length===0?E`<p class="text-sm text-white/50">
        ${f(`private_lobby.no_open_lobbies`)}
      </p>`:E`<div class="flex flex-col gap-2">
        ${this.hostedLobbies.map(e=>this.renderHostedLobbyRow(e))}
      </div>`:E`<div class="flex justify-center py-3">
        <div
          class="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"
        ></div>
      </div>`,E`
      <div class="pt-2">
        <div
          class="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2"
        >
          ${f(`private_lobby.open_lobbies`)}
        </div>
        ${e}
      </div>
    `}renderHostedLobbyRow(e){let t=e.gameConfig,n=e.scenario,r=t?.customMap,o=n?i(n.id,this.onScenarioLoaded)??f(`scenario_picker.lobby_label`):r?i(r.id,this.onScenarioLoaded)??f(`custom_maps.lobby_label`):t?x(t.gameMap)??t.gameMap:``,s=n?W(n.id,n.version):r?W(r.id,r.version):t?D(`maps/${encodeURIComponent(v(t.gameMap))}/thumbnail.webp`):``,l=t&&!n?H(t,null):[],u=n?0:t?.disabledUnits?.length??0,p=e.featured?e.label:void 0,m=p===void 0?`text-white`:{gold:`text-amber-300`,blue:`text-sky-300`,green:`text-emerald-300`,red:`text-rose-300`}[e.accent??`gold`],h=t?a(t):``,g=p?[o,h].filter(Boolean).join(` · `):h,_=e.startsAt??e.autoStartAt,y=_===void 0?void 0:c(_,this.hostedServerTimeOffset);return E`
      <button
        type="button"
        @click=${()=>this.joinHostedLobby(e)}
        class="w-full px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 active:bg-white/15 transition-all flex items-center gap-3 text-left"
      >
        <img
          src=${s}
          alt=${o}
          class="w-12 h-12 rounded-lg object-cover border border-white/10 shrink-0"
          @error=${e=>{e.target.style.display=`none`}}
        />
        <div class="flex flex-col flex-1 min-w-0">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-sm font-bold truncate ${m}"
              >${p??o}</span
            >
            ${e.custom?E`<span
                    class="px-1.5 py-0.5 bg-orange-500 text-white text-[10px] rounded font-bold uppercase tracking-wider shrink-0"
                    >${f(`public_lobby.custom`)}</span
                  >`:``}
          </div>
          <span class="text-xs text-white/60">${g}</span>
          ${l.length>0||u>0?E`<div class="flex flex-wrap gap-1 mt-1">
                  ${l.map(e=>E`<span
                      class="px-1.5 py-0.5 bg-white/10 text-white/70 text-[10px] rounded font-bold"
                      >${z(e)}</span
                    >`)}
                  ${u>0?E`<span
                          class="px-1.5 py-0.5 bg-red-500/20 text-red-200 text-[10px] rounded font-bold border border-red-500/30"
                          >${f(`private_lobby.disabled_units`)}:
                          ${u}</span
                        >`:``}
                </div>`:``}
        </div>
        <div class="flex flex-col items-end gap-1 shrink-0">
          <div class="flex items-center gap-1 text-white/80 text-xs font-bold">
            ${e.numClients}${t?.maxPlayers?`/${t.maxPlayers}`:``}
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.972 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
              ></path>
            </svg>
          </div>
          ${y===void 0?``:E`<span
                  class="text-amber-300 text-xs font-bold tabular-nums"
                  title=${f(`host_modal.auto_start_timer`)}
                  >${y>0?d(y):f(`public_lobby.starting_game`)}</span
                >`}
        </div>
      </button>
    `}async joinHostedLobby(e){let t=e.gameID;this.startTrackingLobby(t,e);try{await this.checkActiveLobby(t)||(this.resetTrackingState(),this.showMessage(f(`private_lobby.not_found`),`red`))}catch(e){console.error(`Error joining hosted lobby:`,e),this.resetTrackingState(),this.showMessage(f(`private_lobby.error`),`red`)}}onOpen(e){this.leaveLobbyOnClose=!0,this.hostedLobbiesLoaded=!1,this.hostedLobbySocket.start(),y().then(e=>{this.isStaff=e!==!1&&P(e.claims.role)}),n().then(e=>{this.hardBalance=e===!1?0:e.player.currency?.hard??0}),I().then(e=>{this.boostPriceHard=e?.mapBoost?.priceHard??null});let t=typeof e?.lobbyId==`string`?e.lobbyId:``,r=e?.lobbyInfo;t&&(this.startTrackingLobby(t,r),r||this.handleUrlJoin(t,e?.spectate===!0))}async handleUrlJoin(e,t=!1){try{if(await this.checkActiveLobby(e,t))return;switch(await this.checkArchivedGame(e)){case`success`:case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(f(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(f(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(f(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby from URL:`,e),this.resetTrackingState(),this.showMessage(f(`private_lobby.error`),`red`)}}startTrackingLobby(e,t){this.currentLobbyId=e,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.gameConfig=null,this.players=[],this.previewPlayerCount=null,this.nationCount=null,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.resetBoost(),this.gameStartAlert.reset(),this.isConnecting=!0,this.handledJoinTimeout=!1,this.startLobbyUpdates(),t&&(this.updateFromLobby(t),`numClients`in t&&(this.previewPlayerCount=t.numClients),`clients`in t&&t.clients&&(this.isConnecting=!1))}resetTrackingState(){this.stopLobbyUpdates(),this.currentLobbyId=``,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.isConnecting=!1}leaveLobby(){this.currentLobbyId&&this.dispatchEvent(new CustomEvent(`leave-lobby`,{detail:{lobby:this.currentLobbyId},bubbles:!0,composed:!0}))}confirmBeforeClose(){return!this.currentLobbyId||this.confirmClose(f(`host_modal.leave_confirmation`))}onClose(){this.hostedLobbySocket.stop(),this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.clearCountdownTimer(),this.stopLobbyUpdates(),this.leaveLobbyOnClose&&(this.leaveLobby(),this.updateHistory(`/`)),this.lobbyIdInput&&(this.lobbyIdInput.value=``),this.gameConfig=null,this.players=[],this.previewPlayerCount=null,this.currentLobbyId=``,this.currentClientID=``,this.nationCount=null,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.resetBoost(),this.publicQueues={},this.gameStartAlert.reset(),this.isConnecting=!0,this.storeArmDecidedFor=``,this.showStoreRow=!1}resetBoost(){this.scheduledQueue=null,this.boosted=null,this.boostRequestInFlight=!1,this.boostRetryHeld=!1,this.showBoostConfirm=!1,this.insufficientInfo=null}constructor(){super(),this.eventBus=null,this.players=[],this.playerCount=0,this.previewPlayerCount=null,this.gameConfig=null,this.currentLobbyId=``,this.currentClientID=``,this.nationCount=null,this.myFriends=[],this.clanOverflowBlocked=!1,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.isConnecting=!0,this.lobbyCreatorClientID=null,this.isStaff=!1,this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.scheduledQueue=null,this.boosted=null,this.activeBoosters=[],this.userMe=!1,this.ctaSettings=new l,this.publicQueues={},this.boostPriceHard=null,this.boostRequestInFlight=!1,this.boostRetryHeld=!1,this.showBoostConfirm=!1,this.insufficientInfo=null,this.showStoreRow=!1,this.storeArmDecidedFor=``,this.storeArmAwaitsAccount=!1,this.hardBalance=0,this.hostedServerTimeOffset=0,this.gameStartAlert=new Ie(this,()=>this.currentLobbyId!==``),this.leaveLobbyOnClose=!0,this.countdownTimerId=null,this.handledJoinTimeout=!1,this.pendingPlayAttempt=!1,this.hostedLobbySocket=new s(e=>{this.hostedServerTimeOffset=L(e.serverTime),this.hostedLobbies=e.games?.hosted??[],this.publicQueues=e.games??{},this.hostedLobbiesLoaded=!0}),this.kickPlayer=async(e,t)=>{let n=this.players.find(t=>t.clientID===e);n!==void 0&&await Ee(f(`player_panel.kick_confirm`,{name:t??n.username}))&&this.dispatchEvent(new CustomEvent(`kick-player`,{detail:{target:e},bubbles:!0,composed:!0}))},this.handleLobbyInfo=e=>{let t=e.lobby,n=this.clanOverflowBlocked;this.currentClientID=e.myClientID,this.myFriends=e.myFriends??[],this.clanOverflowBlocked=e.clanOverflowBlocked,this.isConnecting&&t.clients&&(this.isConnecting=!1),this.updateFromLobby({...t,startsAt:t.startsAt??void 0}),this.isSpectating&&this.clanOverflowBlocked?(!n||this.pendingPlayAttempt)&&this.showMessage(f(`private_lobby.clan_team_full`),`red`):n&&!this.clanOverflowBlocked&&!this.isSpectating&&this.showMessage(f(`private_lobby.clan_team_promoted`),`green`),this.pendingPlayAttempt=!1},this.onScenarioLoaded=()=>this.requestUpdate(),this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onSessionReauth=()=>{this.storeArmDecidedFor=``,this.showStoreRow=!1,this.storeArmAwaitsAccount=!0},this.onExperimentsChanged=()=>{this.storeArmAwaitsAccount&&(this.storeArmAwaitsAccount=!1,this.requestUpdate())},O(this,()=>{let e=V(F(document,`session-reauth`,this.onSessionReauth),F(document,ge,this.onExperimentsChanged),F(document,`userMeResponse`,this.onUserMe)),t=oe();return t!==null&&this.applyUserMe(t.response),e})}disconnectedCallback(){this.hostedLobbySocket.stop(),this.clearCountdownTimer(),this.stopLobbyUpdates(),super.disconnectedCallback()}closeAndLeave(){this.leaveLobby();try{this.updateHistory(`/`)}catch(e){console.warn(`Failed to restore URL on leave:`,e)}this.leaveLobbyOnClose=!1,this.close()}disarmLeaveOnClose(){this.leaveLobbyOnClose=!1}closeWithoutLeaving(){this.disarmLeaveOnClose(),this.close()}updateHistory(e){U.isOnGamePortal()||history.replaceState(null,``,e)}renderGameConfig(){if(!this.gameConfig)return E``;if(this.scenario!==null)return E`<lobby-scenario-card
        class="block mb-6"
        .scenario=${this.scenario}
      ></lobby-scenario-card>`;let e=this.gameConfig,t=e.customMap,n=t?i(t.id,this.onScenarioLoaded)??f(`custom_maps.lobby_label`):x(e.gameMap),r=t?W(t.id,t.version):D(`maps/${encodeURIComponent(v(e.gameMap))}/thumbnail.webp`),o=a(e),s=H(e,this.nationCount).map(e=>E`<span class="${ne}"
          >${z(e)}</span
        >`),c=ce.find(t=>t.type===e.gameMap),l=Re(c),u=t!==void 0&&Ve(this.userMe,this.ctaSettings)!==`hidden`&&i(t.id,this.onScenarioLoaded)!==void 0;return E`
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
        <span class="text-lg font-bold text-white">${n}</span>
        <span class="text-sm text-white/60">${o}</span>
      </div>
      <div class="flex flex-col sm:flex-row gap-4 mb-6">
        <div
          data-test-map-preview
          class="flex items-center justify-center w-full ${s.length>0||l||u?`sm:w-3/5`:``} shrink-0 rounded-lg border border-white/10 bg-black/20 overflow-hidden"
        >
          <img
            src=${r}
            alt=${n??e.gameMap}
            class="block w-full max-h-60 object-contain"
            @error=${e=>{let t=e.target.parentElement;t&&(t.style.display=`none`)}}
          />
        </div>
        ${s.length>0||l||u?E`<div class="flex flex-col gap-3 min-w-0 flex-1">
                ${s.length>0?E`<div
                        data-test-lobby-settings
                        class="flex flex-wrap content-start gap-1 uppercase"
                      >
                        ${s}
                      </div>`:E``}
                ${l?E`<div
                        data-test-map-details
                        class="flex flex-col gap-1 text-xs text-white/80"
                      >
                        ${Le(c)}
                      </div>`:E``}
                ${t&&u?E`<make-your-own-cta
                        class="mt-auto"
                        .placement=${`lobby_map`}
                        .kind=${`map`}
                        .scenarioId=${t.id}
                        .author=${se(t.id)??null}
                      ></make-your-own-cta>`:E``}
              </div>`:E``}
      </div>
      ${Me(e,`mt-4 mb-6`)} ${Se(e,`mt-4 mb-6`)}
    `}updateFromLobby(e){if(this.players=`clients`in e?e.clients??[]:[],`serverTime`in e&&typeof e.serverTime==`number`&&(this.serverTimeOffset=L(e.serverTime)),this.lobbyStartAt=e.startsAt??null,this.syncCountdownTimer(),this.scenario=(`scenario`in e?e.scenario:void 0)??null,e.gameConfig){let t=this.gameConfig?.gameMap!==e.gameConfig.gameMap||this.gameConfig?.customMap?.hash!==e.gameConfig.customMap?.hash;this.gameConfig=e.gameConfig,t&&this.loadNationCount()}this.lobbyCreatorClientID=`lobbyCreatorClientID`in e?e.lobbyCreatorClientID??null:null;let t=xe.safeParse(e.publicGameType);this.scheduledQueue=t.success&&e.gameConfig?.gameType===k.Public?t.data:null;let n=`boostedBy`in e?e.boostedBy:void 0,i=n!==void 0||`boosted`in e&&e.boosted===!0,a=this.players.find(e=>e.clientID===n);i&&this.boosted===!1&&a!==void 0&&r(f(`public_lobby.boosted_by`,{name:a.username}),`green`),this.boosted=i}startLobbyUpdates(){this.stopLobbyUpdates(),this.eventBus?this.eventBus.on(A,this.handleLobbyInfo):console.warn(`JoinLobbyModal: eventBus not set, cannot subscribe to lobby updates`)}stopLobbyUpdates(){this.eventBus?.off(A,this.handleLobbyInfo)}syncCountdownTimer(){this.lobbyStartAt===null?this.clearCountdownTimer():this.countdownTimerId===null&&(this.countdownTimerId=window.setInterval(()=>{this.checkForJoinTimeout(),this.requestUpdate()},1e3))}clearCountdownTimer(){this.countdownTimerId!==null&&(clearInterval(this.countdownTimerId),this.countdownTimerId=null)}checkForJoinTimeout(){!this.handledJoinTimeout&&this.isConnecting&&this.lobbyStartAt!==null&&this.isModalOpen&&(ee(this.serverTimeOffset)<this.lobbyStartAt||(this.handledJoinTimeout=!0,window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:f(`public_lobby.join_timeout`),color:`red`,duration:3500}})),this.closeAndLeave()))}async loadNationCount(){let e=this.gameConfig?.customMap;if(e!==void 0){try{let t=await ze(e);this.gameConfig?.customMap?.hash===e.hash&&(this.nationCount=t.files.manifest.nations.length)}catch{this.gameConfig?.customMap?.hash===e.hash&&(this.nationCount=0)}return}if(!this.gameConfig||this.gameConfig.gameMap===`Custom`){this.nationCount=0;return}let t=this.gameConfig.gameMap;try{let e=await ye.getMapData(t).manifest();this.gameConfig?.gameMap===t&&(this.nationCount=e.nations.length)}catch(e){console.warn(`Failed to load nation count`,e),this.gameConfig?.gameMap===t&&(this.nationCount=0)}}isValidLobbyId(t){return e.test(t)}normalizeLobbyId(e){let t=e.trim();if(!t)return null;let n=this.extractLobbyIdFromUrl(t).trim();return this.isValidLobbyId(n)?n:null}sanitizeForLog(e){return e.replace(/[\r\n]/g,``)}extractLobbyIdFromUrl(t){if(!t.startsWith(`http`))return t;try{let n=new URL(t);for(let t of[`gdgameId`,`gameId`]){let r=n.searchParams.get(t);if(r&&e.test(r))return r}let r=n.pathname.match(/game\/([^/]+)/)?.[1];return r&&e.test(r)?r:t}catch(e){return console.warn(`Failed to parse lobby URL`,e),t}}setLobbyId(e){this.lobbyIdInput&&(this.lobbyIdInput.value=this.extractLobbyIdFromUrl(e))}handleChange(e){let t=e.target.value.trim();this.setLobbyId(t)}async pasteFromClipboard(){try{let e=await navigator.clipboard.readText();this.setLobbyId(e)}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}joinLobbyFromInput(e){return e.preventDefault(),this.enterLobbyFromInput(!1)}spectateLobbyFromInput(){return this.enterLobbyFromInput(!0)}async enterLobbyFromInput(e){let t=this.normalizeLobbyId(this.lobbyIdInput.value);if(!t)this.showMessage(f(`private_lobby.not_found`),`red`);else{this.lobbyIdInput.value=t,console.log(`Joining lobby with ID: ${this.sanitizeForLog(t)}`),this.startTrackingLobby(t);try{if(await this.checkActiveLobby(t,e))return;switch(await this.checkArchivedGame(t)){case`success`:case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(f(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(f(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(f(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby existence:`,e),this.resetTrackingState(),this.showMessage(f(`private_lobby.error`),`red`)}}}showMessage(e,t=`green`){window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:e,duration:3e3,color:t}}))}async checkActiveLobby(e,t=!1){if(await de(),re(e,t))return!0;let n;try{let t=`${M.gameHttpBase(e)}/${M.gameWorkerPath(e)}/api/game/${e}/exists`;n=await fetch(t,{method:`GET`,headers:{"Content-Type":`application/json`}})}catch{return!1}if(!n.ok||!(n.headers.get(`content-type`)??``).includes(`application/json`))return!1;let r;try{r=await n.json()}catch(e){return console.warn(`Failed to parse active lobby response`,e),!1}return r.exists?(this.showMessage(f(t?`private_lobby.spectating`:`private_lobby.joined_waiting`)),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e,source:`private`,spectator:t},bubbles:!0,composed:!0,cancelable:!0})),!0):!1}async checkArchivedGame(e){let t=await fetch(`${ae()}/game/${e}`,{method:`GET`,headers:{"Content-Type":`application/json`}});if(t.status===404)return`not_found`;if(t.status!==200)return`error`;let n=await t.json(),r=je.safeParse(n);if(!r.success)return`version_mismatch`;let i=M.gitCommit();if(i!==`DEV`&&r.data.gitCommit!==i){let t=this.sanitizeForLog(e);return console.warn(`Git commit hash mismatch for game ${t}`,n.details),await this.redirectToVersionedShell(e)?`redirected`:`version_mismatch`}this.leaveLobbyOnClose=!1;let a=be(n,me(window.location.search));return p(e,r.data,a)?(this.close(),`success`):(this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e,gameRecord:r.data,source:`private`},bubbles:!0,composed:!0,cancelable:!0})),`success`)}async redirectToVersionedShell(e){let t=await ve(M.jwtAudience(),e,window.location.hostname);return t!==null&&(window.location.href=Pe(t,window.location.search),!0)}};C([pe(`#lobbyIdInput`)],$.prototype,`lobbyIdInput`,void 0),C([b({attribute:!1})],$.prototype,`eventBus`,void 0),C([T()],$.prototype,`players`,void 0),C([T()],$.prototype,`playerCount`,void 0),C([T()],$.prototype,`previewPlayerCount`,void 0),C([T()],$.prototype,`gameConfig`,void 0),C([T()],$.prototype,`currentLobbyId`,void 0),C([T()],$.prototype,`currentClientID`,void 0),C([T()],$.prototype,`nationCount`,void 0),C([T()],$.prototype,`myFriends`,void 0),C([T()],$.prototype,`clanOverflowBlocked`,void 0),C([T()],$.prototype,`scenario`,void 0),C([T()],$.prototype,`lobbyStartAt`,void 0),C([T()],$.prototype,`serverTimeOffset`,void 0),C([T()],$.prototype,`isConnecting`,void 0),C([T()],$.prototype,`lobbyCreatorClientID`,void 0),C([T()],$.prototype,`isStaff`,void 0),C([T()],$.prototype,`hostedLobbies`,void 0),C([T()],$.prototype,`hostedLobbiesLoaded`,void 0),C([T()],$.prototype,`scheduledQueue`,void 0),C([T()],$.prototype,`boosted`,void 0),C([T()],$.prototype,`activeBoosters`,void 0),C([T()],$.prototype,`userMe`,void 0),C([T()],$.prototype,`publicQueues`,void 0),C([T()],$.prototype,`boostPriceHard`,void 0),C([T()],$.prototype,`boostRequestInFlight`,void 0),C([T()],$.prototype,`boostRetryHeld`,void 0),C([T()],$.prototype,`showBoostConfirm`,void 0),C([T()],$.prototype,`insufficientInfo`,void 0),C([T()],$.prototype,`showStoreRow`,void 0),$=C([t(`join-lobby-modal`)],$);export{$ as JoinLobbyModal};