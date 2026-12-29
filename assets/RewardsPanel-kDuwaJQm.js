import{$s as e,Bc as t,Kl as n,Ks as r,Qs as i,St as a,Vc as o,Ys as s,Zs as c,ac as l,ec as u,gc as d,hc as f,sc as p,yd as m}from"./index-BP5UytV8.js";import"./CapIcon-Bva_q_GP.js";import"./PlutoniumIcon-BjHbToKT.js";var h=class extends u{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(e){if(!this.claiming){this.claiming=!0;try{let i=await d(e.id);if(i===!1){await r(n(`account_modal.claim_failed`));return}if(o(),i!==`not_found`&&`held`in i){let n=await t(),r=n===!1?this.rewards:n.player.rewards??[];this.emitChanged({currency:n===!1?null:n.player.currency??null,rewards:r.map(t=>t.id===e.id&&m(t)?{...t,held:i.held}:t)});return}if(i===`not_found`){let n=await t();this.emitChanged({currency:n===!1?null:n.player.currency??null,rewards:n===!1?this.rewards.filter(t=>t.id!==e.id):n.player.rewards??[]});return}this.emitChanged({currency:i.currency,rewards:this.rewards.filter(t=>t.id!==e.id),claimed:1})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let e=await f();if(e===!1){await r(n(`account_modal.claim_failed`));return}o(),this.emitChanged({currency:e.currency,rewards:e.held,claimed:e.claimed.length})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let t=a(e.reason);return t===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?n(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?n(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?n(`account_modal.reward_daily`):e.reason:n(t)}renderReward(e){let t=e.currencyType===`hard`;return l`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${t?l`<plutonium-icon .size=${20}></plutonium-icon>`:l`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${t?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(e.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(e)}</span
            >
          </div>
        </div>
        ${m(e)?l`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(e)}
              ></o-button>`:l`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${e.held===`trust`?n(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=p.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let e=this.rewards.filter(e=>!m(e)),t=new Set;return e.some(e=>e.held===`trust`)&&t.add(this.trustNoteKey()),e.some(e=>e.held!==`trust`)&&t.add(this.otherHoldNoteKey()),[...t].map(e=>l`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${n(e)}
        </p>`)}render(){if(this.rewards.length===0)return l``;let e=this.rewards.filter(m);return l`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${n(`account_modal.unclaimed_rewards`)}
          </h3>
          ${e.length>1?l`<o-button
                  variant="primary"
                  size="xs"
                  translationKey="account_modal.claim_all"
                  .disable=${this.claiming}
                  @click=${this.handleClaimAll}
                ></o-button>`:``}
        </div>
        <div class="flex flex-col gap-2">
          ${this.rewards.map(e=>this.renderReward(e))}
        </div>
        ${this.renderHeldNotes()}
      </div>
    `}};s([i({type:Array})],h.prototype,`rewards`,void 0),s([i({type:Boolean})],h.prototype,`signedIn`,void 0),s([c()],h.prototype,`claiming`,void 0),h=s([e(`rewards-panel`)],h);