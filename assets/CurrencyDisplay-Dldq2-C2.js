import{$s as e,Hl as t,Kl as n,Qs as r,Ys as i,ac as a,ec as o}from"./index-BP5UytV8.js";import"./CapIcon-Bva_q_GP.js";import"./PlutoniumIcon-BjHbToKT.js";function s(e,n=t()){try{return e.toLocaleString([n,`en`])}catch{return e.toLocaleString(`en`)}}function c(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?s(e,t):null;if(!e)return null;try{return s(BigInt(e),t)}catch{return null}}var l=class extends o{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=c(this.hard),t=c(this.soft);if(e===null&&t===null)return a``;let r=this.compact,i=r?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,o=r?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,s=r?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return a`
      <div class="${i}">
        ${e===null?``:a`<div
                class="flex items-center gap-1.5"
                title=${n(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${r?12:16}></plutonium-icon>
                <span class="${o}">${e}</span>
              </div>`}
        ${t===null?``:a`<div
                class="flex items-center gap-1.5"
                title=${n(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${r?14:20}
                  style=${r?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${s}">${t}</span>
              </div>`}
      </div>
    `}};i([r({attribute:!1})],l.prototype,`hard`,void 0),i([r({attribute:!1})],l.prototype,`soft`,void 0),i([r({type:Boolean})],l.prototype,`compact`,void 0),l=i([e(`currency-display`)],l);export{c as t};