import{$s as e,Bo as t,D as n,Du as r,Ji as i,Kl as a,Qs as o,Ro as s,Xi as c,Yi as l,Ys as u,ac as d,as as f,au as p,cl as m,ec as h,iu as g,nc as _,qi as v,ru as y}from"./index-BP5UytV8.js";import{i as b,r as x}from"./SteamLogo-46qwshwC.js";import"./OfIcon-LW-clAj9.js";var S={previewSrc:`images/DeluxeEditorPreview.webp`,bodyKey:`deluxe_offer.editor_body`,compactBodyKey:`deluxe_offer.editor_body_compact`},C={days:30,count:5,multiplier:2,matches:3,wins:3},w=0,T=.5,E=[{tone:`xp`,icon:`images/XpBoostIcon.svg`,titleKey:`deluxe_offer.xp_title`,detailKey:`deluxe_offer.boosters`,tipKey:`deluxe_offer.xp_tip`},{tone:`caps`,icon:`images/BottleCapIcon.svg`,titleKey:`deluxe_offer.caps_title`,detailKey:`deluxe_offer.boosters`,tipKey:`deluxe_offer.caps_tip`},{tone:`cosmetics`,icon:`images/CrownIcon.svg`,titleKey:`deluxe_offer.cosmetics_title`,detailKey:`deluxe_offer.cosmetics_detail`,tipKey:`deluxe_offer.cosmetics_tip`}],D=class extends h{constructor(){super(),this.variant=`card`,this.feature=S,this.campaign=`deluxe_offer`,this.placement=`scenario_offer`,this.actions=_,this.notice=null,this.onStoreClick=null,this.onClose=null,this.seen=null,this.counted=!1,this.settings=new r,this.tipIds=`deluxe-tip-${++w}`,this.pressedWith=``,this.onStoreLink=()=>{this.track(`editor_cta_click`),this.onStoreClick?.()},p(this,()=>(this.watchSeen(),y(g(document,`userMeResponse`,()=>{this.stopSeen(),this.watchSeen()}),()=>this.stopSeen())))}createRenderRoot(){return this}watchSeen(){this.counted||typeof IntersectionObserver>`u`||(this.seen=new IntersectionObserver(e=>{e.some(e=>e.intersectionRatio>=T&&e.boundingClientRect.width>0&&e.boundingClientRect.height>0)&&s()!==null&&(this.counted=!0,this.stopSeen(),this.track(`editor_cta_impression`))},{threshold:T}),this.seen.observe(this))}stopSeen(){this.seen?.disconnect(),this.seen=null}track(e){let n=this.placement;t(t=>{let r=O(t,this.settings);r!==null&&m().track({event:e,placement:n,variant:r})})}render(){let e=this.onClose!==null;return d`<section
      class="deluxe-offer deluxe-offer--${this.variant} ${e?`deluxe-offer--closable`:``}"
      role=${this.variant===`drawer`?`group`:`region`}
      aria-label=${a(`deluxe_offer.title`)}
      data-deluxe-offer=${this.variant}
    >
      ${this.renderArt()}
      <div class="deluxe-offer__content">
        <div class="deluxe-offer__pitch">
          ${this.renderTitle()} ${this.renderCopy()} ${this.renderBonuses()}
        </div>
        <div class="deluxe-offer__actions">
          ${this.renderCta()} ${this.actions}
        </div>
        ${this.notice===null?_:d`<div class="deluxe-offer__notice">${this.notice}</div>`}
      </div>
      ${e?this.renderClose():_}
    </section>`}renderArt(){return d`<div class="deluxe-offer__art" aria-hidden="true">
        <img
          src=${f(this.feature.previewSrc)}
          alt=""
          draggable="false"
        />
      </div>
      <span class="deluxe-offer__badge"
        >${a(this.feature.badgeKey??`scenario_browser.alpha`)}</span
      >`}renderTitle(){let e=a(`deluxe_offer.title`),t=e=>d`<span class="deluxe-wing"></span>${e}<span
          class="deluxe-wing deluxe-wing--end"
        ></span>`,n=d`<span class="deluxe-title__text">${e}</span>`;return d`<div class="deluxe-title">
      <div class="deluxe-title__layer deluxe-title__glow" aria-hidden="true">
        ${t(n)}
      </div>
      ${t(d`<h3 class="deluxe-title__text">${e}</h3>`)}
      <div class="deluxe-title__layer deluxe-title__glint" aria-hidden="true">
        ${t(n)}
      </div>
    </div>`}renderCopy(){let e=this.variant===`compact`?this.feature.compactBodyKey:this.feature.bodyKey;return d`<p class="deluxe-offer__copy">
      ${a(e,C)}
    </p>`}renderBonuses(){let e=E.map((e,t)=>{let n=t===0?_:d`<span
              class="deluxe-bonuses__slash"
              aria-hidden="true"
            ></span>`;return d`${n}${this.renderBonus(e)}`});return d`<div class="deluxe-bonuses" data-deluxe-bonuses>${e}</div>`}renderBonus(e){let t=a(e.tipKey,C),n=`${this.tipIds}-${e.tone}`,r=e=>c(e,d`${t}`,{align:`center`,hoverable:!0}),o=e=>e.pointerType===`mouse`;return d`<button
      type="button"
      class="deluxe-bonus"
      aria-describedby=${n}
      data-deluxe-bonus=${e.tone}
      @pointerenter=${e=>{o(e)&&r(e.currentTarget)}}
      @pointerleave=${e=>{o(e)&&l()}}
      @pointerdown=${e=>this.pressedWith=e.pointerType}
      @focus=${e=>{let t=e.currentTarget;k(t)&&r(t)}}
      @blur=${e=>{v()===e.currentTarget&&i()}}
      @click=${e=>{let t=e.currentTarget;(e.detail===0||this.pressedWith!==`mouse`)&&(v()===t?i():r(t))}}
    >
      <span class="deluxe-token deluxe-tone-${e.tone}" aria-hidden="true">
        <img src=${f(e.icon)} alt="" draggable="false" />
      </span>
      <span class="text-xs leading-snug">
        <span
          class="deluxe-bonus__title deluxe-tone-${e.tone} block font-bold"
          >${a(e.titleKey,C)}</span
        >
        <span class="block font-semibold text-white"
          >${a(e.detailKey,C)}</span
        >
        <span id=${n} hidden>${t}</span>
      </span>
    </button>`}renderCta(){let e=this.variant===`compact`?`size-3.5`:`size-4`;return d`<span class="deluxe-cta">
      <a
        class="deluxe-cta__button"
        href=${n(this.campaign)}
        target="_blank"
        rel="noopener noreferrer"
        data-deluxe-store
        @click=${this.onStoreLink}
        >${x(e)}${a(`scenario_browser.get_dlc`)}</a
      >
    </span>`}renderClose(){return d`<button
      type="button"
      class="deluxe-offer__close"
      aria-label=${a(`common.close`)}
      data-deluxe-close
      @click=${()=>this.onClose?.()}
    >
      <of-icon name="close" .size=${12}></of-icon>
    </button>`}};u([o({type:String})],D.prototype,`variant`,void 0),u([o({attribute:!1})],D.prototype,`feature`,void 0),u([o({type:String})],D.prototype,`campaign`,void 0),u([o({type:String})],D.prototype,`placement`,void 0),u([o({attribute:!1})],D.prototype,`actions`,void 0),u([o({attribute:!1})],D.prototype,`notice`,void 0),u([o({attribute:!1})],D.prototype,`onStoreClick`,void 0),u([o({attribute:!1})],D.prototype,`onClose`,void 0),D=u([e(`deluxe-offer`)],D);function O(e,t){let n=b(e,t);return n===`game_store`||n===`deluxe_store`?n:null}function k(e){try{return e.matches(`:focus-visible`)}catch{return!0}}export{S as t};