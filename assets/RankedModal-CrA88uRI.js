import{$s as e,Bc as t,Bs as n,Ki as r,Kl as i,Ko as a,Nc as o,Ns as s,Qr as c,Sc as l,Ui as u,Wi as d,Ys as f,Zr as p,Zs as m,ac as h,au as g,iu as _,nc as v,sc as y}from"./index-BP5UytV8.js";import{n as b,r as x}from"./FfaSeason-B6vdg5xW.js";var S=class extends c{isRankedEligible(){return a(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.casualHours=null,this.season=null,this.casualTimer=null,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.hoursRequest=0,this.id=`page-ranked`,g(this,()=>_(document,`userMeResponse`,this.handleUserMeResponse))}disconnectedCallback(){this.stopCasualTimer(),super.disconnectedCallback()}updateElo(){if(this.errorMessage)this.elo=i(`map_component.error`),this.elo2v2=i(`map_component.error`);else if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,t=i(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??t,this.elo2v2=e?.twoVtwo?.elo??t}}onClose(){this.stopCasualTimer(),this.hoursRequest++}stopCasualTimer(){this.casualTimer!==null&&(clearInterval(this.casualTimer),this.casualTimer=null)}async loadCasualHours(){let e=++this.hoursRequest,t=await l();e===this.hoursRequest&&(this.casualHours=t)}async onOpen(){this.loadCasualHours(),o().then(e=>this.season=e),this.stopCasualTimer(),this.casualTimer=setInterval(()=>void this.loadCasualHours(),6e4),this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await t();this.userMeResponse=e,this.portalSignedIn=y.isOnGamePortal()&&await y.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=i(`map_component.error`),this.elo=i(`map_component.error`),this.elo2v2=i(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return p({title:i(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:i(`common.back`)})}renderBody(){return h`
      <div class="custom-scrollbar p-6">
        ${this.renderSeasonLine()}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(i(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?i(`matchmaking_modal.elo`,{elo:this.elo}):i(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(i(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?i(`matchmaking_modal.elo`,{elo:this.elo2v2}):i(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${i(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.renderCasual()}
        ${this.showTrustRequired?d(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderSeasonLine(){if(this.season===null)return v;let{number:e,startDate:t,endDate:n}=this.season,r=x(`1v1`,e);return h`<p
      data-season-line
      class="mb-4 text-center text-sm font-bold uppercase tracking-wider text-aquarius"
    >
      ${n===null?r:i(`ranked_modal.season_time_left`,{season:r,days:b(t,n,new Date).daysLeft})}
    </p>`}renderCasual(){let e=this.casualHours,t=e?.open===!0,n=t?i(`ranked_modal.casual_open_until`,{time:w(e.closesAt)}):e?.opensAt?i(`ranked_modal.casual_opens_in`,{time:C(new Date(e.opensAt).getTime()-Date.now())}):i(`ranked_modal.casual_closed`);return h`
      <h3
        class="mt-8 mb-3 text-sm font-bold text-white/80 uppercase tracking-widest text-center"
      >
        ${i(`ranked_modal.casual_title`)}
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderCard(i(`ranked_modal.casual_1v1`),n,()=>this.handleRanked(`casual1v1`),!t)}
        ${this.renderCard(i(`ranked_modal.casual_2v2`),n,()=>this.handleRanked(`casual2v2`),!t)}
      </div>
    `}renderCard(e,t,n,a){let o=this.trustKnown()?u(r(this.userMeResponse),{tooltipTitle:i(`mode_selector.ranked_trust_tooltip_title`)}):``;return h`
      <button
        @click=${n}
        ?disabled=${a===!0}
        data-casual=${a===void 0?v:``}
        class="disabled:opacity-50 disabled:pointer-events-none relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
      >
        <div class="flex flex-col items-center gap-1 text-center">
          <h3
            class="text-lg sm:text-xl font-bold text-white uppercase tracking-widest leading-tight"
          >
            ${e}
          </h3>
          <p
            class="text-xs text-white/80 uppercase tracking-wider whitespace-pre-line leading-tight"
          >
            ${t}
          </p>
        </div>
        ${o}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){this.trustKnown()&&!r(this.userMeResponse)?this.showTrustRequired=!0:await s()===!1?(this.close(),n(`ranked`)):document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};f([m()],S.prototype,`elo`,void 0),f([m()],S.prototype,`elo2v2`,void 0),f([m()],S.prototype,`userMeResponse`,void 0),f([m()],S.prototype,`errorMessage`,void 0),f([m()],S.prototype,`loading`,void 0),f([m()],S.prototype,`showTrustRequired`,void 0),f([m()],S.prototype,`portalSignedIn`,void 0),f([m()],S.prototype,`casualHours`,void 0),f([m()],S.prototype,`season`,void 0),S=f([e(`ranked-modal`)],S);function C(e){let t=Math.max(1,Math.ceil(e/6e4)),n=Math.floor(t/60),r=t%60;return n>0?i(`ranked_modal.wait_hours_minutes`,{h:n,m:r}):i(`ranked_modal.wait_minutes`,{m:r})}function w(e){return e===null?``:i(`ranked_modal.time_utc`,{time:e.slice(11,16)})}export{S as RankedModal,C as formatWait};