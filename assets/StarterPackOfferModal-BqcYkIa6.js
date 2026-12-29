import{$s as e,Kl as t,Qs as n,Ys as r,ac as i,ec as a,iu as o}from"./index-BP5UytV8.js";import"./StarterPackCard-CMTskUoE.js";var s=class extends a{constructor(...e){super(...e),this.cardView=null,this.source=`starter_offer_home`,this.onBuy=e=>{window.location.hash=e},this.stopListening=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.stopListening=o(document,`keydown`,e=>{e.key===`Escape`&&this.close()})}disconnectedCallback(){this.stopListening?.(),this.stopListening=null,super.disconnectedCallback()}close(){this.remove()}buy(){this.close(),this.onBuy(`modal=store&tab=featured&from=${this.source}`)}render(){let e=this.view.pack.product?.price??``;return i`<div
      data-offer-backdrop
      class="fixed inset-0 z-[10020] flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-sm"
      @click=${e=>{e.target===e.currentTarget&&this.close()}}
    >
      <div
        data-offer-panel
        role="dialog"
        aria-modal="true"
        aria-label=${t(`starter_offer.title`)}
        class="relative my-auto w-full max-w-3xl rounded-2xl bg-deep-navy/95 pb-3 shadow-2xl"
      >
        <button
          type="button"
          data-offer-close
          aria-label=${t(`starter_offer.close`)}
          class="absolute right-2 top-2 z-10 flex size-9 items-center justify-center rounded-full bg-white/10 text-xl leading-none text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60"
          @click=${()=>this.close()}
        >
          ✕
        </button>
        <p class="px-5 pr-14 pt-4 text-lg font-black text-white sm:text-xl">
          ${t(`starter_offer.title`)}
        </p>
        <starter-pack-card
          class="block"
          .view=${this.view}
          .cardView=${this.cardView}
          .previewable=${!1}
          .actionContent=${i`<div class="flex flex-col gap-2">
            <button
              type="button"
              data-offer-buy
              class="min-h-14 w-full rounded-xl bg-gradient-to-r from-aquarius to-malibu-blue px-4 text-2xl font-black text-white shadow-lg hover:brightness-110 focus-visible:ring-2 focus-visible:ring-white/60"
              @click=${()=>this.buy()}
            >
              ${t(`starter_offer.buy`,{price:e})}
            </button>
            <button
              type="button"
              data-offer-dismiss
              class="w-full rounded-lg py-2 text-sm font-bold text-dawn-blue hover:text-white"
              @click=${()=>this.close()}
            >
              ${t(`starter_offer.not_now`)}
            </button>
          </div>`}
        ></starter-pack-card>
      </div>
    </div>`}};r([n({attribute:!1})],s.prototype,`view`,void 0),r([n({attribute:!1})],s.prototype,`cardView`,void 0),r([n({attribute:!1})],s.prototype,`source`,void 0),r([n({attribute:!1})],s.prototype,`onBuy`,void 0),s=r([e(`starter-pack-offer`)],s);function c(e){document.querySelector(`starter-pack-offer`)?.remove();let t=document.createElement(`starter-pack-offer`);return t.view=e.view,t.cardView=e.cardView,t.source=e.source,e.onBuy&&(t.onBuy=e.onBuy),document.body.append(t),t}export{s as StarterPackOffer,c as openStarterPackOffer};