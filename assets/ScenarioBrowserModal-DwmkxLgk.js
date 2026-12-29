import{$s as e,Bo as t,Du as n,E as r,Fu as i,Hn as a,Kc as o,Kl as s,M as c,Mt as l,Nt as ee,O as te,Pu as u,Qr as ne,Ro as re,Ti as ie,Vc as ae,Vn as d,Wn as oe,Xr as se,Ys as f,Zr as ce,Zs as p,ac as m,au as le,cl as h,iu as g,j as ue,nc as _,ps as v,ru as de,wa as fe,zu as y}from"./index-BP5UytV8.js";import{t as b}from"./DeluxeOffer-DNq8okx3.js";import{i as x,n as pe,r as S,t as C}from"./SteamLogo-46qwshwC.js";import"./OfIcon-LW-clAj9.js";import{C as w,c as T,d as E,i as D,l as O,n as k,s as A,u as j,v as M,w as N,x as P,y as F}from"./ScenariosApi-C9pTg9vj.js";import{c as I,d as L,l as R,m as z,r as B,t as me,u as he}from"./ScenarioEntry-BtvAPwwv.js";import{c as ge,l as _e,o as V,r as ve}from"./ScenarioPicker-BNIPLQU4.js";import{t as ye}from"./WorkshopVote-B9bWdNO3.js";var H=r,be=`https://store.steampowered.com/app/${H}/`,U=[1e4,3e4],W=5e3,xe=3,G=125e3,K=2500,Se=12,Ce=300,q=new Map,J=()=>{let e=v()??``,t=q.get(e);return t===void 0&&q.set(e,t=[]),t},we=()=>q.clear(),Y=24,X=`scenario-editor-drawer`,Te=300,Z={small:{maxTiles:5e5},medium:{minTiles:500001,maxTiles:2e6},large:{minTiles:2000001}},Ee={few:{maxNations:10},some:{minNations:11,maxNations:40},many:{minNations:41}},Q=class extends ne{constructor(){super(),this.routerName=`scenarios`,this.picker=!1,this.featureSeenController=new ue(this),this.workshop=i(),this.search=``,this.size=``,this.nationCount=``,this.sort=`newest`,this.cards=[],this.listState=`loading`,this.detail=null,this.myVote=null,this.vote=`idle`,this.report=`closed`,this.remixing=!1,this.remixError=null,this.userMe=!1,this.dlcCheck=`idle`,this.editorDrawer=!1,this.settings=new n,this.wentToStore=!1,this.owedLocal=!1,this.dlcCooldownUntil=0,this.dlcCooldownTimer=null,this.dlcRetryTimer=null,this.dlcRetryWaiting=null,this.stopRetryVisible=null,this.autoInFlight=!1,this.dlcCooldownDaily=!1,this.dlcGeneration=0,this.localPollTimer=null,this.localProbing=!1,this.localSettled=!1,this.localFlipPending=!1,this.profileSeq=0,this.nextPage=1,this.generation=0,this.detailLoad=0,this.voteLoad=0,this.voteSent=0,this.countsFrom=new Map,this.votesInFlight=new Map,this.searchTimer=null,this.onDrawerEscape=e=>{if(e.key!==`Escape`||!this.editorDrawer||this.editorPitch()===null||!this.isTopModal())return;let t=document.activeElement;(t===null||t===document.body||this.contains(t))&&(e.preventDefault(),e.stopPropagation(),this.closeEditorDrawer())},this.toggleEditorDrawer=()=>{this.editorDrawer=!this.editorDrawer,this.editorDrawer&&this.trackEditorButton()},this.closeEditorDrawer=()=>{this.querySelector(`#${X}`)?.contains(document.activeElement)&&this.querySelector(`[data-editor-drawer-toggle]`)?.focus(),this.editorDrawer=!1},this.onReturn=()=>{if(!y()||(this.syncLocalPoll(),document.visibilityState===`hidden`||!this.isModalOpen)||!(this.wentToStore||this.owedLocal)||this.dlcCheck===`checking`||Date.now()<this.dlcCooldownUntil||this.userMe===!1||a(this.userMe)||this.autoChainPending()||!this.autoBudgetLeft())return;let e=this.wentToStore?`return`:`local`;this.wentToStore=!1,this.owedLocal=!1,this.checkDlc(e)},this.onRetryVisible=()=>{if(document.visibilityState===`hidden`)return;let e=this.dlcRetryWaiting;this.clearDlcRetryTimer(),e!==null&&this.fireDlcRetry(e)},this.onUserMe=e=>{this.profileSeq++;let t=this.userMe!==!1&&this.userMe.player.publicId;this.userMe=e.detail;let n=this.userMe!==!1&&this.userMe.player.publicId;t!==n&&y()&&this.resetDlcState(),t!==n&&this.isModalOpen&&this.tab===`mine`?(this.closeDetail(),this.reload()):t!==n&&this.detail!==null&&this.tab!==`mine`&&this.loadMyVote(this.detail.card.id)},this.onGetDlc=()=>{y()&&(this.wentToStore=!0,this.localSettled=!1,this.localFlipPending=!1,this.syncLocalPoll())},le(this,()=>de(g(document,`userMeResponse`,this.onUserMe),g(document,`keydown`,this.onDrawerEscape,!0),...y()?[g(document,`visibilitychange`,this.onReturn),g(window,`focus`,this.onReturn)]:[]))}connectedCallback(){super.connectedCallback();let e=this.userMe!==!1&&this.userMe.player.publicId;this.userMe=re()?.response??!1,e!==(this.userMe!==!1&&this.userMe.player.publicId)&&y()&&this.resetDlcState(),this.dlcCheck===`rate_limited`&&this.startDlcCooldown(this.dlcCooldownUntil-Date.now())}disconnectedCallback(){super.disconnectedCallback(),this.clearDlcCooldownTimer(),this.clearDlcRetryTimer(),this.stopLocalPoll(),this.clearSearchTimer()}willUpdate(e){super.willUpdate(e),this.editorDrawer&&this.editorPitch()===null&&(this.editorDrawer=!1)}updated(e){super.updated(e),this.syncLocalPoll()}offerShown(){let e=this.detail!==null&&(this.detail.kind===`scenario`||this.detail.kind===`map`)&&(y()||x(this.userMe,this.settings)!==`hidden`),t=this.editorDrawer&&this.editorPitch()===`offer`;return this.isModalOpen&&this.userMe!==!1&&!a(this.userMe)&&(e||t)}editorPitch(){if(this.picker||d(this.userMe))return null;let e=x(this.userMe,this.settings);return e===`web_access`?`steam`:e===`deluxe_store`||e===`game_store`?`offer`:null}trackEditorButton(){t(e=>{let t=x(e,this.settings);(t===`web_access`||t===`deluxe_store`||t===`game_store`)&&h().track({event:`editor_cta_click`,placement:`scenario_header_button`,variant:t})})}syncLocalPoll(){y()&&!this.localSettled&&this.offerShown()&&document.visibilityState!==`hidden`&&u()!==null?this.localPollTimer===null&&(this.localPollTimer=setInterval(()=>void this.probeLocalDlc(),W),this.probeLocalDlc()):this.stopLocalPoll()}stopLocalPoll(){this.localPollTimer!==null&&clearInterval(this.localPollTimer),this.localPollTimer=null}async probeLocalDlc(){let e=u();if(e===null||this.localProbing)return;this.localProbing=!0;let t=this.dlcGeneration,n=!1;try{n=await e.isSubscribedApp(H)===!0}catch{n=!1}finally{this.localProbing=!1}n&&t===this.dlcGeneration&&!this.localSettled&&this.offerShown()&&document.visibilityState!==`hidden`&&this.dlcCheck!==`checking`&&(Date.now()<this.dlcCooldownUntil||(this.autoChainPending()?this.localFlipPending=!0:this.autoBudgetLeft()&&(this.localSettled=!0,this.wentToStore=!1,this.stopLocalPoll(),this.checkDlc(`local`))))}clearDlcRetryTimer(){this.dlcRetryTimer!==null&&clearTimeout(this.dlcRetryTimer),this.dlcRetryTimer=null,this.dlcRetryWaiting=null,this.stopRetryVisible?.(),this.stopRetryVisible=null}autoChainPending(){return this.autoInFlight||this.dlcRetryTimer!==null||this.dlcRetryWaiting!==null}autoBudgetLeft(){let e=Date.now()-G,t=J(),n=t.filter(t=>t>e);return t.splice(0,t.length,...n),n.length<3}fireDlcRetry(e){if(e.generation!==this.dlcGeneration||!this.isConnected)return;let t=e.rearms??0;!this.offerShown()&&this.isModalOpen&&this.userMe!==!1&&!a(this.userMe)&&this.detail?.kind===`loading`&&t<Se?this.dlcRetryTimer=setTimeout(()=>{this.dlcRetryTimer=null,this.fireDlcRetry({...e,rearms:t+1})},K):this.offerShown()&&(document.visibilityState===`hidden`?(this.dlcRetryWaiting=e,this.stopRetryVisible??=g(document,`visibilitychange`,this.onRetryVisible)):this.dlcCheck!==`checking`&&(Date.now()<this.dlcCooldownUntil||this.checkDlc(e.trigger,e.attempt+1)))}scheduleDlcRetry(e,t){let n=U[t];if(n===void 0)return;let r=this.dlcGeneration;this.clearDlcRetryTimer(),this.dlcRetryTimer=setTimeout(()=>{this.dlcRetryTimer=null,this.fireDlcRetry({generation:r,trigger:e,attempt:t})},n)}clearDlcCooldownTimer(){this.dlcCooldownTimer!==null&&clearTimeout(this.dlcCooldownTimer),this.dlcCooldownTimer=null}startDlcCooldown(e){this.clearDlcCooldownTimer(),e<=0?(this.dlcCooldownUntil=0,this.dlcCheck=`idle`):(this.dlcCooldownUntil=Date.now()+e,this.dlcCooldownDaily=e>3e5,this.dlcCheck=`rate_limited`,this.isConnected&&(this.dlcCooldownTimer=setTimeout(()=>{this.dlcCooldownTimer=null,this.dlcCooldownUntil=0,this.dlcCheck===`rate_limited`&&(this.dlcCheck=`idle`),this.onReturn()},e)))}resetDlcState(){this.dlcGeneration++,this.wentToStore=!1,this.owedLocal=!1,this.localSettled=!1,this.localFlipPending=!1,this.dlcCooldownUntil=0,this.clearDlcCooldownTimer(),this.clearDlcRetryTimer(),this.autoInFlight=!1,this.dlcCooldownDaily=!1,this.dlcCheck=`idle`}async checkDlc(e,t=0){if(!y()||this.dlcCheck===`checking`||this.userMe===!1||Date.now()<this.dlcCooldownUntil)return;let n=e!==`button`;if(n&&(t===0&&this.autoChainPending()||!this.autoBudgetLeft()))return;let r=this.dlcGeneration;this.clearDlcRetryTimer(),this.dlcCheck=`checking`,this.autoInFlight=n;let i=Date.now(),s=J();s.push(i);let c=n&&this.localFlipPending;c&&(this.localFlipPending=!1,this.localSettled=!0,this.stopLocalPoll());let l=await o(t>0?`${e}_retry`:e);if(r===this.dlcGeneration){if(this.autoInFlight=!1,!l.ok&&l.code===`not_sent`){let t=s.lastIndexOf(i);t>=0&&s.splice(t,1),e===`return`&&(this.wentToStore=!0),(e===`local`||c)&&(this.owedLocal=!0),this.dlcCheck=`failed`}else if(!l.ok)l.code===`rate_limited`?this.startDlcCooldown(l.retryAfterSeconds*1e3):this.dlcCheck=`failed`;else if(l.scenarioEditor){this.localSettled=!0,this.wentToStore=!1,this.owedLocal=!1;let e=this.profileSeq,t=await fe();if(r!==this.dlcGeneration)return;this.dlcCheck=`idle`;let n=this.userMe;if(t===!1)ae(),this.dlcCheck=`failed`;else if(typeof t==`object`){this.isConnected&&e===this.profileSeq&&n!==!1&&t.player.publicId===n.player.publicId&&v()===t.player.publicId&&document.dispatchEvent(new CustomEvent(`userMeResponse`,{detail:t,bubbles:!0,cancelable:!0}));let r=this.userMe;r!==!1&&!a(r)&&(this.dlcCheck=`not_yet`)}}else this.dlcCheck=l.answered?`not_yet`:`unreachable`,l.answered&&e!==`button`&&this.isConnected&&this.isModalOpen&&this.scheduleDlcRetry(e,t)}}modalConfig(){return{tabs:[{key:`scenarios`,label:s(`scenario_browser.tab_scenarios`)},{key:`maps`,label:s(`scenario_browser.tab_maps`)},{key:`mine`,label:s(`scenario_browser.tab_mine`)},...this.workshop===null?[]:[{key:`workshop`,label:s(`scenario_browser.tab_workshop`)}]]}}onOpen(){ee(`scenarios`)}onTabEnter(){this.closeDetail(),this.reload()}onClose(){this.editorDrawer=!1,this.clearDlcRetryTimer(),this.clearSearchTimer(),this.closeDetail()}get tab(){return this.activeTab}clearSearchTimer(){this.searchTimer!==null&&clearTimeout(this.searchTimer),this.searchTimer=null}reload(){this.generation++,this.cards=[],this.nextPage=1,this.tab===`mine`?this.loadMine():this.tab===`workshop`?this.loadWorkshop():this.loadPage()}query(){return{...this.tab===`maps`?{kind:`map`}:{},...this.search.trim()===``?{}:{search:this.search},...this.sort===`newest`?{}:{sort:this.sort},...this.size===``?{}:Z[this.size],...this.nationCount===``?{}:Ee[this.nationCount]}}async loadPage(){let e=this.generation;this.listState=`loading`;let t=await E(this.nextPage,Y,this.query());if(e!==this.generation)return;if(typeof t==`string`){this.listState=t;return}let n=new Set(this.cards.map(e=>e.id));this.cards=[...this.cards,...t.filter(e=>!n.has(e.id)).map(e=>({...e,version:e.latestVersion}))],this.nextPage++,this.listState=t.length<Y?`done`:`more`}async loadMine(){let e=this.generation;this.listState=`loading`;let t=await j();e===this.generation&&(typeof t==`string`?this.listState=t:(this.cards=t.flatMap(e=>e.latestVersion===null?[]:[{...e,version:e.latestVersion}]),this.listState=`done`))}async loadWorkshop(){let e=this.generation;this.listState=`loading`;let t=this.workshop,n=await ge(t);if(e!==this.generation)return;let r=[`scenario`,`map`].map(e=>{let t=n[e];return t===`request_failed`?t:t.map(t=>({...t,kinds:[e]}))}),i=r.flatMap(e=>e===`request_failed`?[]:e);i.length===0&&r.includes(`request_failed`)?this.listState=`request_failed`:(this.cards=[...new Map(i.map(e=>[e.id,e])).values()],this.listState=`done`)}shown(){let e=this.search.trim().toLowerCase();return this.tab!==`mine`||e===``?this.cards:this.cards.filter(t=>t.name.toLowerCase().includes(e))}onSearchInput(e){this.search=e.target.value,this.tab!==`mine`&&(this.generation++,this.listState=`loading`,this.clearSearchTimer(),this.searchTimer=setTimeout(()=>{this.searchTimer=null,this.reload()},Te))}setFilter(e){e(),this.reload()}openDetail(e){let t=++this.detailLoad;this.report=`closed`,this.vote=`idle`,this.myVote=null,this.remixing=!1,this.remixError=null;let n=this.tab===`mine`;this.detail={card:e,kind:n?`loading`:this.tab===`maps`||this.tab===`workshop`&&e.kinds?.includes(`map`)?`map`:`scenario`,info:null},n||this.loadMyVote(e.id),O(e.id).then(e=>{if(t!==this.detailLoad||this.detail===null)return;let{card:r}=this.detail;if(typeof e==`string`){n&&(this.detail={card:r,kind:e,info:null});return}let i=r,a=this.detail.kind;if(n){let t=ve(e);i={...r,version:t.version},a=_e(t)}this.detail={card:i,kind:a,info:e}})}loadMyVote(e,t=null){let n=this.detailLoad,r=++this.voteLoad;this.vote=`idle`,this.myVote=`loading`,T(e).then(e=>{n===this.detailLoad&&r===this.voteLoad&&(this.myVote=e===`up`||e===`down`||e===null?e:t)})}closeDetail(){this.detailLoad++,this.detail=null,this.report=`closed`}choose(e){this.dispatchEvent(new CustomEvent(`browser-pick`,{detail:e,bubbles:!0,composed:!0})),this.close()}play(e,t){document.dispatchEvent(new CustomEvent(ie,{detail:{mode:e,pick:t}}))}remixVersion(){let{card:e,info:t}=this.detail,n=t?.versions.find(t=>t.version===e.version);return n?.hasDocument===!0?n.version:null}async remix(e,t){if(this.remixing)return;let n=this.detailLoad,r=()=>n===this.detailLoad;this.remixing=!0,this.remixError=null;try{let n=await A(e,t);if(n===null||typeof n==`string`){r()&&(this.remixError=s(`scenario_browser.remix_failed`));return}let i=await D(n.meta,{scenarioId:e,version:t});if(typeof i==`string`){r()&&(this.remixError=w(i));return}if(N({id:i.id,doc:n}),r()&&this.isModalOpen)window.location.hash=oe(i.id);else{let e=await F(i.id,n);typeof e==`string`&&console.warn(`scenario browser: saving the remix failed:`,e)}}catch(e){console.error(`scenario browser: remixing failed:`,e),r()&&(this.remixError=s(`scenario_browser.remix_failed`))}finally{r()&&(this.remixing=!1)}}async castVote(e,t){let n=this.detailLoad,r=this.voteLoad,i=()=>n===this.detailLoad&&r===this.voteLoad,a=this.myVote===t?null:t,o=++this.voteSent;this.votesInFlight.set(e.id,o),this.vote=`sending`;let s=await P(e.id,a);if(this.votesInFlight.get(e.id)===o&&this.votesInFlight.delete(e.id),typeof s==`string`){if(!i())return;this.detail?.card.id===e.id&&this.loadMyVote(e.id,this.myVote===`loading`?null:this.myVote),this.vote=s===`own_scenario`?`own`:s===`unauthorized`?`sign_in`:`failed`}else{if((this.countsFrom.get(e.id)??0)<o){this.countsFrom.set(e.id,o),ye(e.id,s.vote);let t={upvotes:s.upvotes,downvotes:s.downvotes};this.cards=this.cards.map(n=>n.id===e.id?{...n,...t}:n),this.detail?.card.id===e.id&&(this.detail={...this.detail,card:{...this.detail.card,...t}})}i()?(this.myVote=s.vote,this.vote=`idle`):!this.votesInFlight.has(e.id)&&this.detail?.card.id===e.id&&this.loadMyVote(e.id)}}async sendReport(e,t){let n=this.detailLoad;this.report=`sending`;let r=await M(e.id,t,e.version);n===this.detailLoad&&(this.report=r===!0?`sent`:r===`own_scenario`?`own`:r===`unauthorized`?`sign_in`:`failed`)}renderHeaderSlot(){return m`${this.renderHeader()}${this.renderEditorDrawer()}`}renderHeader(){return ce({titleContent:m`<span class="flex items-center gap-3">
        <span class=${se}
          >${s(`scenario_browser.title`)}</span
        >
        <span
          data-alpha-badge
          class="shrink-0 rounded-full border border-amber-400/60 bg-amber-500/20 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-amber-300"
          >${s(`scenario_browser.alpha`)}</span
        >
      </span>`,onBack:()=>this.detail===null?this.close():this.closeDetail(),ariaLabel:s(`common.back`),rightContent:this.renderEditorButton()})}renderEditorButton(){if(!this.picker)return d(this.userMe)?m`<button
      type="button"
      class="relative px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors bg-blue-600 hover:bg-blue-500 text-white"
      data-open-editor
      @click=${()=>window.location.hash=`modal=scenario-editor`}
    >
      ${s(`scenario_browser.open_editor`)}
      ${l(`scenario-editor`)?null:c(`absolute -top-2 -right-2`)}
    </button>`:this.renderDrawerButton()}renderDrawerButton(){let e=this.editorPitch();if(e!==null)return m`<button
      type="button"
      class="deluxe-header-button inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white"
      aria-expanded=${this.editorDrawer?`true`:`false`}
      aria-controls=${X}
      data-editor-drawer-toggle=${e}
      @click=${this.toggleEditorDrawer}
    >
      ${e===`offer`?m`<of-icon
              class="text-cyber-yellow"
              name="lock"
              .size=${14}
            ></of-icon>`:S()}
      ${s(`scenario_browser.open_editor`)}
    </button>`}renderEditorDrawer(){let e=this.editorPitch();return e===null?_:m`<div
      id=${X}
      class="deluxe-drawer"
      ?data-open=${this.editorDrawer}
      ?inert=${!this.editorDrawer}
      data-editor-drawer=${e}
    >
      <div>
        ${e===`offer`?this.renderDrawerOffer():this.renderSteamHint()}
      </div>
    </div>`}renderDrawerOffer(){let e=y()&&this.editorDrawer;return m`<deluxe-offer
      variant="drawer"
      campaign="scenario_editor_header"
      placement="scenario_header"
      .feature=${b}
      .onStoreClick=${y()?this.onGetDlc:null}
      .actions=${e?this.renderDlcBought():_}
      .notice=${e?this.renderDlcCheck():null}
      .onClose=${this.closeEditorDrawer}
    ></deluxe-offer>`}renderSteamHint(){return m`<div
      class="relative flex flex-wrap items-center justify-center gap-4 border-b border-white/10 bg-surface px-5 py-3 pr-11"
    >
      <p class="text-sm text-white/90">
        ${s(`make_your_own.open_on_steam`)}
      </p>
      <a
        class="${pe} ${C} uppercase tracking-wider"
        href=${te(`scenario_editor_header`)}
        target="_blank"
        rel="noopener noreferrer"
        data-editor-steam-link
        @click=${()=>h().track({event:`editor_cta_click`,placement:`scenario_header`,variant:`web_access`})}
        >${S()}${s(`scenario_browser.get_dlc`)}</a
      >
      <button
        type="button"
        class="deluxe-offer__close"
        aria-label=${s(`common.close`)}
        data-deluxe-close
        @click=${this.closeEditorDrawer}
      >
        <of-icon name="close" .size=${12}></of-icon>
      </button>
    </div>`}renderBody(){return m`<div class="flex flex-col gap-4 p-4 lg:p-6">
      ${this.detail===null?this.renderBrowse():this.renderDetail()}
    </div>`}renderBrowse(){return m`${this.tab===`workshop`?null:this.renderFilters()}
      <div class="flex flex-col gap-3" data-scenario-list>
        ${this.renderCards()} ${this.renderListFooter()}
      </div>`}select(e,t,n,r){return m`<select
      class="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white"
      aria-label=${e}
      .value=${t}
      @change=${e=>r(e.target.value)}
    >
      ${n.map(([e,n])=>m`<option
            class="bg-gray-900"
            value=${e}
            ?selected=${e===t}
          >
            ${s(n)}
          </option>`)}
    </select>`}renderFilters(){let e=s(`scenario_browser.search_placeholder`);return m`<div class="flex flex-wrap gap-2" data-filters>
      <input
        type="search"
        class="flex-1 min-w-48 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-white/40"
        placeholder=${e}
        aria-label=${e}
        maxlength="64"
        .value=${this.search}
        @input=${e=>this.onSearchInput(e)}
        data-search
      />
      ${this.tab===`mine`?null:m`${this.select(s(`scenario_browser.size_any`),this.size,[[``,`scenario_browser.size_any`],[`small`,`scenario_browser.size_small`],[`medium`,`scenario_browser.size_medium`],[`large`,`scenario_browser.size_large`]],e=>this.setFilter(()=>this.size=e))}
            ${this.select(s(`scenario_browser.nations_any`),this.nationCount,[[``,`scenario_browser.nations_any`],[`few`,`scenario_browser.nations_few`],[`some`,`scenario_browser.nations_some`],[`many`,`scenario_browser.nations_many`]],e=>this.setFilter(()=>this.nationCount=e))}
            ${this.select(s(`scenario_browser.sort_newest`),this.sort,[[`newest`,`scenario_browser.sort_newest`],[`played`,`scenario_browser.sort_played`],[`rated`,`scenario_browser.sort_rated`]],e=>this.setFilter(()=>this.sort=e))}`}
    </div>`}message(e){return m`<div class="text-sm text-white/50">${s(e)}</div>`}renderCards(){let e=this.shown();return e.length>0?m`<ul class=${B}>
        ${e.map(e=>this.renderCard(e))}
      </ul>`:this.listState===`loading`?this.message(`scenario_picker.loading`):this.listState===`done`?this.message(this.tab===`mine`&&this.cards.length===0?`scenario_picker.mine_empty`:this.tab===`workshop`?`scenario_browser.workshop_empty`:`scenario_browser.empty`):null}renderListFooter(){let e=this.listState;if(e===`done`)return null;let t=e!==`loading`&&e!==`more`;if(!t&&this.cards.length===0)return null;let n=t&&e!==`unauthorized`;return m`${t?m`<div class="text-sm text-red-400" data-scenario-error>
            ${s(V(e))}
          </div>`:null}
    ${t&&!n?null:m`<button
            type="button"
            class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
            data-load-more
            ?disabled=${e===`loading`}
            @click=${()=>this.cards.length===0||this.tab===`mine`?this.reload():void this.loadPage()}
          >
            ${s(e===`loading`?`scenario_picker.loading`:n?`scenario_picker.retry`:`scenario_picker.load_more`)}
          </button>`}`}renderCard(e){return m`<li>
      <button
        type="button"
        class=${me}
        data-scenario-id=${e.id}
        @click=${()=>this.openDetail(e)}
      >
        ${he(e)}
      </button>
    </li>`}renderDetail(){let{card:e,kind:t,info:n}=this.detail;return m`<div class="flex flex-col gap-4" data-scenario-detail>
      <div class="flex flex-col lg:flex-row gap-4">
        ${z(e,`w-full lg:w-96 aspect-[16/9] shrink-0`)}
        <div class="flex flex-col gap-2 min-w-0">
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-bold text-white break-words">
              ${e.name}
            </h2>
            ${R(e)}
          </div>
          ${I(e)}
          ${n?.remixedFrom?m`<div
                  class="text-xs text-white/60 truncate"
                  data-remixed-from
                >
                  ${s(`scenario_browser.remixed_from`,{name:n.remixedFrom.name})}
                </div>`:null}
          ${e.description===``?null:m`<p class="text-sm text-white/70 whitespace-pre-line">
                  ${e.description}
                </p>`}
          ${L(e)}
        </div>
      </div>
      ${t===`loading`?this.message(`scenario_picker.loading`):t===`scenario`||t===`map`?this.renderPlay(e,t):this.renderLookupError(e,t)}
      ${this.tab===`mine`?null:this.renderVote(e)}
      ${this.tab===`mine`?null:this.renderReport(e)}
    </div>`}renderLookupError(e,t){return m`<div class="flex flex-wrap items-center gap-3">
      <div class="text-sm text-red-400" data-scenario-error>
        ${s(V(t))}
      </div>
      <button
        type="button"
        class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
        data-retry-detail
        @click=${()=>this.openDetail(e)}
      >
        ${s(`scenario_picker.retry`)}
      </button>
    </div>`}renderDlcCheck(){let e={idle:null,checking:null,not_yet:`scenario_browser.dlc_not_yet`,unreachable:`scenario_browser.dlc_unreachable`,rate_limited:this.dlcCooldownDaily?`scenario_browser.dlc_rate_limited_daily`:`scenario_browser.dlc_rate_limited`,failed:`scenario_browser.dlc_failed`}[this.dlcCheck];return e===null?null:m`<div
      class="text-xs text-amber-100"
      data-dlc-status=${this.dlcCheck}
    >
      ${s(e)}
    </div>`}renderDlcBought(){return this.userMe===!1?_:m`<button
      type="button"
      class="text-xs font-semibold text-white/70 underline decoration-white/30 underline-offset-2 hover:text-white disabled:opacity-50"
      data-dlc-bought
      ?disabled=${this.dlcCheck===`checking`||this.dlcCheck===`rate_limited`}
      @click=${()=>void this.checkDlc(`button`)}
    >
      ${s(this.dlcCheck===`checking`?`scenario_browser.dlc_checking`:`scenario_browser.dlc_bought`)}
    </button>`}renderPlay(e,t){if(!a(this.userMe)){let e=m`<p
        class="text-center text-xs text-white/50"
        data-lobby-free
      >
        ${s(`scenario_browser.lobby_free`)}
      </p>`,t=y();if(x(this.userMe,this.settings)===`hidden`){let n=t?this.renderDlcCheck():null;return m`<div
          class="flex flex-col items-center gap-2 text-center"
          data-dlc-owners-only
        >
          <p class="m-0 text-sm text-white/70">
            ${s(`deluxe_early_access.open_to_owners`,{features:s(`scenario_browser.feature_community_content`),count:2})}
          </p>
          ${t?this.renderDlcBought():_} ${n??_}
          ${e}
        </div>`}return m`<div class="flex flex-col gap-2" data-dlc-offer>
        <deluxe-offer
          variant="card"
          campaign="scenario_offer"
          placement="scenario_offer"
          .feature=${b}
          .onStoreClick=${t?this.onGetDlc:null}
          .actions=${t?this.renderDlcBought():_}
          .notice=${t?this.renderDlcCheck():null}
        ></deluxe-offer>
        ${e}
      </div>`}let n={kind:t,entry:{id:e.id,name:e.name,description:e.description,version:e.version}},r=`px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors`;return this.picker?m`<button
        type="button"
        class="${r} self-start bg-blue-600 hover:bg-blue-500 text-white"
        data-select
        @click=${()=>this.choose(n)}
      >
        ${s(`scenario_browser.select`)}
      </button>`:m`<div class="flex flex-wrap gap-2">
      <button
        type="button"
        class="${r} bg-blue-600 hover:bg-blue-500 text-white"
        data-play-solo
        @click=${()=>this.play(`solo`,n)}
      >
        ${s(`scenario_browser.play_solo`)}
      </button>
      <button
        type="button"
        class="${r} bg-white/10 hover:bg-white/20 text-white border border-white/10"
        data-host
        @click=${()=>this.play(`host`,n)}
      >
        ${s(`scenario_browser.host`)}
      </button>
      ${this.renderRemix(e,r)}
    </div>`}renderRemix(e,t){if(!d(this.userMe))return null;let n=this.remixVersion();return n===null?null:m`<button
        type="button"
        class="${t} bg-white/10 hover:bg-white/20 text-white border border-white/10 disabled:opacity-50"
        data-remix
        ?disabled=${this.remixing}
        @click=${()=>void this.remix(e.id,n)}
      >
        ${s(this.remixing?`scenario_browser.remixing`:`scenario_browser.remix`)}
      </button>
      ${this.remixError===null?null:m`<div class="w-full text-sm text-red-400" data-remix-error>
              ${this.remixError}
            </div>`}`}renderVote(e){let t=(t,n)=>{let r=this.myVote===t;return m`<button
        type="button"
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors border disabled:opacity-50 ${r?`bg-blue-600/30 border-blue-400/60 text-white`:`bg-white/5 hover:bg-white/10 border-white/10 text-white/80`}"
        data-vote=${t}
        aria-pressed=${r?`true`:`false`}
        aria-label=${s(`scenario_browser.vote_${t}`)}
        title=${s(`scenario_browser.vote_${t}`)}
        ?disabled=${this.myVote===`loading`||this.vote===`sending`}
        @click=${()=>void this.castVote(e,t)}
      >
        <svg
          class="w-4 h-4 ${t===`down`?`rotate-180`:``}"
          viewBox="0 0 24 24"
          fill=${r?`currentColor`:`none`}
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path
            d="M7 10v11H3V10h4zm0 0 4-8a3 3 0 0 1 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.1 21H7"
          />
        </svg>
        ${n===void 0?null:m`<span>${n}</span>`}
      </button>`},n=this.vote;return m`<div class="flex flex-wrap items-center gap-2" data-votes>
      ${t(`up`,e.upvotes)} ${t(`down`,e.downvotes)}
      ${n===`idle`||n===`sending`?null:m`<div class="text-sm text-red-400" data-vote-result=${n}>
              ${s(`scenario_browser.vote_${n}`)}
            </div>`}
    </div>`}renderReport(e){let t=this.report;return t===`closed`?m`<button
        type="button"
        class="self-start text-xs text-white/50 hover:text-white underline"
        data-report
        @click=${()=>this.report=`open`}
      >
        ${s(`scenario_browser.report`)}
      </button>`:t===`open`||t===`sending`?m`<div class="flex flex-col gap-2" data-report-reasons>
        <div class="text-sm text-white/70">
          ${s(`scenario_browser.report_title`)}
        </div>
        <div class="flex flex-wrap gap-2">
          ${k.map(n=>m`<button
                type="button"
                class="px-3 py-1.5 rounded-lg text-xs transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
                data-reason=${n}
                ?disabled=${t===`sending`}
                @click=${()=>void this.sendReport(e,n)}
              >
                ${s(`scenario_browser.report_reason.${n}`)}
              </button>`)}
          <button
            type="button"
            class="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white"
            ?disabled=${t===`sending`}
            @click=${()=>this.report=`closed`}
          >
            ${s(`common.cancel`)}
          </button>
        </div>
      </div>`:m`<div
      class="text-sm ${t===`sent`?`text-white/70`:`text-red-400`}"
      data-report-result=${t}
    >
      ${s(`scenario_browser.report_${t}`)}
    </div>`}};f([p()],Q.prototype,`search`,void 0),f([p()],Q.prototype,`size`,void 0),f([p()],Q.prototype,`nationCount`,void 0),f([p()],Q.prototype,`sort`,void 0),f([p()],Q.prototype,`cards`,void 0),f([p()],Q.prototype,`listState`,void 0),f([p()],Q.prototype,`detail`,void 0),f([p()],Q.prototype,`myVote`,void 0),f([p()],Q.prototype,`vote`,void 0),f([p()],Q.prototype,`report`,void 0),f([p()],Q.prototype,`remixing`,void 0),f([p()],Q.prototype,`remixError`,void 0),f([p()],Q.prototype,`userMe`,void 0),f([p()],Q.prototype,`dlcCheck`,void 0),f([p()],Q.prototype,`editorDrawer`,void 0),Q=f([e(`scenario-browser-modal`)],Q);var $=class extends Q{constructor(...e){super(...e),this.routerName=void 0,this.picker=!0}createRenderRoot(){return document.createElement(`div`)}connectedCallback(){super.connectedCallback(),document.body.append(this.renderRoot)}disconnectedCallback(){super.disconnectedCallback(),this.renderRoot.remove()}};$=f([e(`scenario-browser-picker`)],$);export{xe as AUTO_DLC_CHECKS_PER_WINDOW,G as AUTO_DLC_WINDOW_MS,Ce as DLC_DAILY_CAP_SECONDS,K as DLC_REARM_MS,U as DLC_RETRY_DELAYS_MS,W as LOCAL_DLC_POLL_MS,H as SCENARIO_DLC_APP_ID,be as SCENARIO_DLC_URL,Q as ScenarioBrowserModal,$ as ScenarioBrowserPicker,we as resetDlcCallLog};