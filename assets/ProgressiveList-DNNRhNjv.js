const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ColourSetOfferDialog-DlLj9911.js","./index-BP5UytV8.js","./rolldown-runtime-DRW34idl.js","./vendor-BC4nIBJN.js","./index-DBSXVz3X.css","./CapIcon-Bva_q_GP.js","./PlutoniumIcon-BjHbToKT.js"])))=>i.map(i=>d[i]);
import{$s as e,Fo as t,Io as n,Kl as r,Qs as i,Vc as a,Xa as o,Ys as s,Zs as c,ac as l,au as u,ec as d,iu as f,ko as p,nc as m}from"./index-BP5UytV8.js";import"./PlayerCard-WM8v8ZWJ.js";import{n as h,t as g}from"./CosmeticPreview-Dw4lc5IY.js";var _=36e5,v=class extends d{createRenderRoot(){return this}constructor(){super(),this.palettes={},this.loaded=null,this.tick=null,this.generation=0,this.reload=()=>{let e=++this.generation;t().then(t=>{e===this.generation&&(this.loaded=t)})},u(this,()=>f(document,`userMeResponse`,this.reload))}connectedCallback(){super.connectedCallback(),this.reload(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.clearTick()}clearTick(){this.tick!==null&&clearTimeout(this.tick),this.tick=null}offer(){return!this.pattern||this.loaded===null?null:n(this.loaded.offers,this.pattern.name,this.loaded.flares)}async open(e){e.stopPropagation();let t=this.offer(),n=this.loaded?.publicId??null;if(t===null||n===null){this.requestUpdate();return}let{showColourSetOffer:r}=await o(async()=>{let{showColourSetOffer:e}=await import(`./ColourSetOfferDialog-DlLj9911.js`);return{showColourSetOffer:e}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);await r(t,this.pattern,this.palettes,n)===`bought`&&(a(),window.location.reload())}updated(){if(this.clearTick(),!this.isConnected)return;let e=this.offer();if(e===null)return;let t=e.expiresAt-Date.now();this.tick=setTimeout(()=>this.requestUpdate(),t%_||_)}render(){let e=this.offer();if(e===null)return m;let t=Math.max(1,Math.ceil((e.expiresAt-Date.now())/_));return l`<button
      type="button"
      data-colour-set-badge
      class="mt-2 flex min-h-9 w-full items-center justify-center rounded-lg border border-amber-400/60 bg-amber-400/15 px-2 py-1 text-center text-xs font-bold text-amber-200 hover:bg-amber-400/25"
      @click=${e=>void this.open(e)}
    >
      ${r(`store.colour_set.badge`,{hours:t})}
    </button>`}};s([i({attribute:!1})],v.prototype,`pattern`,void 0),s([i({attribute:!1})],v.prototype,`palettes`,void 0),s([c()],v.prototype,`loaded`,void 0),v=s([e(`colour-set-offer-badge`)],v);var y={common:`text-white/60`,uncommon:`text-green-300`,rare:`text-sky-300`,epic:`text-purple-300`,legendary:`text-orange-300`},b=class extends d{createRenderRoot(){return this}constructor(){super(),this.entry=null,this.view=null,this.note=``,this.returnFocusTo=null,this.onKeyDown=e=>{if(e.key===`Tab`){let t=[...this.querySelectorAll(`[role='dialog'] button:not([disabled])`)];if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):e.shiftKey||i!==r&&a||(e.preventDefault(),n.focus())}else e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),this.onClose?.())},u(this,()=>f(window,`keydown`,this.onKeyDown,{capture:!0}))}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null}disconnectedCallback(){super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-card-preview-close]`)?.focus()}render(){let e=this.entry;if(e===null||this.view===null)return m;let t=p(e.type,e.item),n=String(e.item.rarity);return l`<div
      class="fixed inset-0 z-[10000] flex items-center justify-center p-4"
    >
      <div
        data-card-preview-backdrop
        class="absolute inset-0 bg-black/80"
        @click=${()=>this.onClose?.()}
      ></div>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-item-preview-title"
        class="relative flex w-full max-w-4xl flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900 p-4 text-white shadow-2xl sm:p-6"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 flex-col">
            <span
              class="text-[11px] font-black uppercase tracking-wider ${y[n]??y.common}"
              >${r(`cosmetics.${n}`)} ·
              ${r(`win_modal.loadout_type_${e.type}`)}</span
            >
            <h2
              id="card-item-preview-title"
              class="truncate text-xl font-black text-white"
            >
              ${t}
            </h2>
          </div>
          <button
            type="button"
            data-card-preview-close
            aria-label=${r(`inventory_card.preview_close`)}
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white hover:bg-white/10"
            @click=${()=>this.onClose?.()}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <player-card
          size="account"
          animated
          class="block w-full"
          .view=${this.view}
        ></player-card>
        ${this.note?l`<p class="text-xs text-white/60">${this.note}</p>`:m}
      </div>
    </div>`}};s([i({attribute:!1})],b.prototype,`entry`,void 0),s([i({attribute:!1})],b.prototype,`view`,void 0),s([i({type:String})],b.prototype,`note`,void 0),s([i({attribute:!1})],b.prototype,`onClose`,void 0),b=s([e(`card-item-preview`)],b);var x=24,S=class{constructor(e,t=x){this.host=e,this.pageSize=t,this.lists=new Map,this.watched=new Map,e.addController(this)}page(e,t,n){if(!g())return{items:n,more:m};let r=this.lists.get(e);return(r===void 0||r.key!==t)&&(r={key:t,limit:this.pageSize},this.lists.set(e,r)),n.length<=r.limit?{items:n,more:m}:{items:n.slice(0,r.limit),more:l`<div
        aria-hidden="true"
        data-progressive-sentinel=${e}
        class="col-span-full h-px"
      ></div>`}}hostUpdated(){for(let e of this.lists.keys()){let t=this.host.renderRoot.querySelector(`[data-progressive-sentinel="${e}"]`),n=this.lists.get(e),r=this.watched.get(e);if(r?.element===t&&r.state===n&&r.limit===n.limit||(r?.stop(),this.watched.delete(e),t===null))continue;let i=n.limit;this.watched.set(e,{element:t,state:n,limit:i,stop:h(t,t=>{t&&n===this.lists.get(e)&&n.limit===i&&(n.limit+=this.pageSize,this.host.requestUpdate())})})}}reset(){this.lists.clear(),this.stopWatching()}hostDisconnected(){this.stopWatching()}stopWatching(){for(let e of this.watched.values())e.stop();this.watched.clear()}};export{S as t};