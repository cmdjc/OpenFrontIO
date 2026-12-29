import{$s as e,Cc as t,Ea as n,Io as r,Kl as i,Ks as a,La as o,Po as s,Qs as c,S as l,Ua as u,Uc as d,Ya as f,Ys as p,Zs as m,ac as h,ao as g,ec as _,io as v,oo as y,ps as b,ro as x,sl as S,so as C}from"./index-BP5UytV8.js";import"./CapIcon-Bva_q_GP.js";import"./PlutoniumIcon-BjHbToKT.js";var w=class extends _{constructor(...e){super(...e),this.palettes={},this.selected=new Set,this.busy=!1,this.quoted=null,this.shownAmount=0,this.onDone=()=>{},this.priceEndTimer=null,this.priceEndOffset=0,this.stopClockWatch=null,this.inFlight=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.selected=new Set(this.offer.remaining),this.stopClockWatch=v(()=>{g(this.priceEndOffset)&&(this.requestUpdate(),this.schedulePriceEnd())})}disconnectedCallback(){super.disconnectedCallback(),this.stopClockWatch?.(),this.stopClockWatch=null,this.clearPriceEnd()}updated(e){super.updated(e),e.has(`pattern`)&&this.schedulePriceEnd()}schedulePriceEnd(){if(this.clearPriceEnd(),!this.isConnected)return;let e=C();this.priceEndOffset=y();let t=Math.min(...[this.pattern.availableUntil,this.pattern.promotion?.endsAt].map(e=>e===void 0?NaN:Date.parse(e)).filter(t=>t>e));Number.isFinite(t)&&(this.priceEndTimer=setTimeout(()=>{this.priceEndTimer=null,this.requestUpdate(),this.schedulePriceEnd()},Math.min(t-e,2**31-1)))}clearPriceEnd(){this.priceEndTimer!==null&&clearTimeout(this.priceEndTimer),this.priceEndTimer=null}get currency(){return this.offer.currencyType}selectionKey(){return[...this.selected].sort().join(`,`)}price(){let e=x(this.pattern,this.currency);if(e===null)return null;let t=e.price,n=e.listPrice??t,r=this.offer.remaining.every(e=>this.selected.has(e)),i=s(n,t,this.selected.size,r);return this.quoted!==null&&this.quoted.key===this.selectionKey()?{...i,amount:this.quoted.amount}:i}toggle(e){if(this.busy)return;let t=new Set(this.selected);t.has(e)?t.delete(e):t.add(e),this.selected=t}finish(e){this.remove(),this.onDone(e)}dismiss(){this.busy||this.finish(`closed`)}async buy(){this.busy||this.selected.size===0||(this.price()===null?this.requestUpdate():(this.busy=!0,this.inFlight=this.purchase().finally(()=>{this.busy=!1,this.inFlight=null}),await this.inFlight))}async repriceFromCatalog(){let e=(await u())?.patterns[this.pattern.name];e!==void 0&&(this.pattern=e)}async purchase(){let e=this.offer.remaining.filter(e=>this.selected.has(e)),t=this.selectionKey(),r=this.boughtAs,s=await d(this.pattern.name,e,this.currency,{expectedAmount:this.shownAmount,platform:S()},()=>b()===r);if(s.ok)await a(i(`store.colour_set.success`,{count:e.length,name:f(`territory_patterns.pattern`,this.pattern.name)})),this.finish(`bought`);else switch(s.code){case`price_changed`:{this.quoted=s.amount===void 0?null:{key:t,amount:s.amount};let e=this.repriceFromCatalog();await a(i(`store.price_changed`)),await e;return}case`not_available`:{let e=u();await a(o(s.refusal,f(`territory_patterns.pattern`,this.pattern.name))),await e,this.finish(`closed`);return}case`offer_unavailable`:await a(i(`store.colour_set.expired`)),this.finish(`closed`);return;case`insufficient_balance`:await a(i(`store.colour_set.insufficient`)),this.finish(`closed`);return;case`debt`:await a(i(`store.pack_debt`,{debt:s.debt})),this.finish(`closed`);return;case`cancelled`:{let e=await n(r);await a(i(e)),e===`store.account_changed`?this.finish(`bought`):e===`store.login_required`&&this.finish(`closed`);return}case`unconfirmed`:await a(i(`store.colour_set.unconfirmed`)),this.finish(`bought`);return;case`already_owned`:await a(i(`store.already_owned`)),this.finish(`bought`);return;default:await a(i(`store.purchase_failed`));return}}render(){let e=this.price(),{amount:t,listAmount:n,percentOff:r}=e??{amount:0,listAmount:0,percentOff:0};this.shownAmount=t;let a=this.selected.size,o=this.offer.remaining.every(e=>this.selected.has(e)),s=f(`territory_patterns.pattern`,this.pattern.name),c=this.currency===`hard`?h`<plutonium-icon .size=${20}></plutonium-icon>`:h`<cap-icon .size=${20}></cap-icon>`;return h`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.dismiss()}}
      >
        <div
          role="dialog"
          aria-modal="true"
          class="relative mx-4 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-amber-500/50 bg-surface p-6 shadow-2xl"
        >
          <h2 class="mb-1 text-lg font-bold text-white">
            ${i(`store.colour_set.title`,{name:s})}
          </h2>
          <p class="mb-4 text-sm text-white/70">
            ${i(`store.colour_set.subtitle`)}
          </p>
          <div class="mb-4 grid grid-cols-3 gap-2">
            ${this.offer.remaining.map(e=>h`<label
                  class="flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 ${this.selected.has(e)?`border-amber-400 bg-amber-400/10`:`border-white/10 bg-white/5`}"
                >
                  ${l({name:this.pattern.name,patternData:this.pattern.pattern,colorPalette:this.palettes[e]},64,64)}
                  <span class="flex items-center gap-1 text-xs text-white">
                    <input
                      type="checkbox"
                      data-offer-colour=${e}
                      .checked=${this.selected.has(e)}
                      ?disabled=${this.busy}
                      @change=${()=>this.toggle(e)}
                    />
                    ${f(`territory_patterns.color_palette`,e)}
                  </span>
                </label>`)}
          </div>
          ${e===null?h`<p
                  data-offer-unavailable
                  class="mb-5 text-sm font-bold text-white/70"
                >
                  ${i(`store.colour_set.unavailable`,{name:s})}
                </p>`:h`<p
                    data-offer-label
                    class="mb-1 text-sm font-bold text-amber-300"
                  >
                    ${o?i(`store.colour_set.all_off`,{count:a,percent:r}):i(`store.colour_set.each_off`,{percent:r})}
                  </p>
                  <p
                    data-offer-price
                    class="mb-5 flex items-center gap-2 text-lg font-black text-white"
                  >
                    ${c}<span>${t.toLocaleString()}</span>
                    ${a>0&&n>t?h`<s
                            class="text-sm font-semibold text-white/55 decoration-aquarius decoration-2"
                            ><span class="sr-only"
                              >${i(`store.sale_was`)} </span
                            >${n.toLocaleString()}</s
                          >`:``}
                  </p>`}
          <div class="flex gap-3">
            <button
              data-offer-dismiss
              ?disabled=${this.busy}
              @click=${()=>this.dismiss()}
              class="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 hover:text-white/80 disabled:pointer-events-none disabled:opacity-50"
            >
              ${i(`store.colour_set.no_thanks`)}
            </button>
            <button
              data-offer-buy
              ?disabled=${a===0||this.busy||e===null}
              @click=${()=>void this.buy()}
              class="flex-1 rounded-xl border-0 bg-amber-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-700 disabled:pointer-events-none disabled:opacity-50"
            >
              ${i(`store.colour_set.buy`,{count:a})}
            </button>
          </div>
        </div>
      </div>
    `}};p([c({attribute:!1})],w.prototype,`offer`,void 0),p([c({attribute:!1})],w.prototype,`pattern`,void 0),p([c({attribute:!1})],w.prototype,`palettes`,void 0),p([c({attribute:!1})],w.prototype,`boughtAs`,void 0),p([m()],w.prototype,`selected`,void 0),p([m()],w.prototype,`busy`,void 0),p([m()],w.prototype,`quoted`,void 0),w=p([e(`colour-set-offer-dialog`)],w);var T=()=>document.querySelector(`colour-set-offer-dialog`);async function E(){for(let e=T();e?.inFlight;e=T())await e.inFlight}async function D(){return await E(),`closed`}async function O(e,t,n,r){await E(),T()?.dismiss();let i=document.createElement(`colour-set-offer-dialog`);return i.offer=e,i.pattern=t,i.palettes=n,i.boughtAs=r,new Promise(e=>{i.onDone=e,document.body.appendChild(i)})}async function k(e,n,i,a,o){let s=await t();if(s===!1)return D();let c=r(s,e.name,a);return c===null||c.currencyType!==n?D():O(c,e,i,o)}export{w as ColourSetOfferDialog,k as offerColourSetAfterPurchase,O as showColourSetOffer};