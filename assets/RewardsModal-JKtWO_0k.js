import{$s as e,Bl as t,Kl as n,Qr as r,Ys as i,Zr as a,Zs as o,ac as s,yd as c}from"./index-BP5UytV8.js";import"./RewardsPanel-kDuwaJQm.js";var l=class extends r{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{if(this.rewards=e.detail.rewards,this.hasClaimable())return;this.close();let r=e.detail.claimed??0;r>0&&t(n(`rewards_modal.claimed`,{count:r}),`green`)}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(c)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return a({title:n(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:n(`common.back`)})}renderBody(){return s`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};i([o()],l.prototype,`rewards`,void 0),i([o()],l.prototype,`signedIn`,void 0),l=i([e(`rewards-modal`)],l);export{l as RewardsModal};