import{$s as e,Kl as t,Qs as n,Ys as r,Zs as i,ac as a,ec as o,nc as s}from"./index-BP5UytV8.js";import{c,u as l,x as u}from"./ScenariosApi-C9pTg9vj.js";import{t as d}from"./WorkshopVote-B9bWdNO3.js";var f=e=>e===null||e===`up`||e===`down`,p=class extends o{constructor(...e){super(...e),this.scenario=null,this.myVote=void 0,this.sending=!1,this.result=null,this.voteUnsure=!1}createRenderRoot(){return this}willUpdate(e){e.has(`scenario`)&&(this.myVote=void 0,this.voteUnsure=!1,this.sending=!1,this.result=null,this.scenario!==null&&this.load(this.scenario))}async load(e){let[t,n]=await Promise.all([c(e.id),l()]);this.scenario===e&&f(t)&&(Array.isArray(n)&&n.some(t=>t.id===e.id)||(this.myVote=t))}async cast(e){let t=this.scenario;if(t===null)return;if(this.sending=!0,this.result=null,this.voteUnsure){let e=await c(t.id);if(this.scenario!==t)return;if(!f(e)){this.result=`failed`,this.sending=!1;return}if(this.voteUnsure=!1,e!==this.myVote){this.myVote=e,this.sending=!1;return}}let n=this.myVote===e?null:e,r=await u(t.id,n);if(typeof r!=`string`&&d(t.id,r.vote),this.scenario===t){if(typeof r==`string`){if(this.result=r===`own_scenario`?`own`:r===`unauthorized`?`sign_in`:`failed`,this.result===`failed`){let e=await c(t.id);if(this.scenario!==t)return;f(e)?this.myVote=e:this.voteUnsure=!0}}else this.myVote=r.vote;this.sending=!1}}render(){if(this.scenario===null||this.myVote===void 0)return s;let e=e=>{let n=this.myVote===e,r=t(`scenario_browser.vote_${e}`);return a`<button
        type="button"
        class="flex items-center px-3 py-1.5 rounded-lg transition-colors border disabled:opacity-50 ${n?`bg-blue-600/30 border-blue-400/60 text-white`:`bg-white/5 hover:bg-white/10 border-white/10 text-white/80`}"
        data-vote=${e}
        aria-pressed=${n?`true`:`false`}
        aria-label=${r}
        title=${r}
        ?disabled=${this.sending}
        @click=${()=>void this.cast(e)}
      >
        <svg
          class="w-5 h-5 ${e===`down`?`rotate-180`:``}"
          viewBox="0 0 24 24"
          fill=${n?`currentColor`:`none`}
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path
            d="M7 10v11H3V10h4zm0 0 4-8a3 3 0 0 1 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.1 21H7"
          />
        </svg>
      </button>`};return a`<div
      class="flex flex-col items-center gap-1.5 mb-3 text-center"
      data-scenario-vote
    >
      <h3 class="text-xs font-bold uppercase tracking-wide text-white/70">
        ${t(this.scenario.kind===`map`?`win_modal.rate_map`:`win_modal.rate_scenario`)}
      </h3>
      <div class="flex items-center gap-2">${e(`up`)} ${e(`down`)}</div>
      ${this.result===null?s:a`<p
              class="text-sm text-red-400"
              data-vote-result=${this.result}
            >
              ${t(`scenario_browser.vote_${this.result}`)}
            </p>`}
    </div>`}};r([n({attribute:!1})],p.prototype,`scenario`,void 0),r([i()],p.prototype,`myVote`,void 0),r([i()],p.prototype,`sending`,void 0),r([i()],p.prototype,`result`,void 0),p=r([e(`scenario-vote-panel`)],p);export{p as ScenarioVotePanel};