import{$s as e,Bi as t,Ci as n,Cl as r,Df as i,Di as a,Dl as o,Du as s,Fl as c,Gi as ee,Hi as te,Iu as ne,Ki as re,Kl as l,Lu as ie,Nf as u,Qr as ae,Ro as oe,Vi as se,Wi as ce,Ys as d,Zr as le,Zs as f,_f as p,_s as ue,ac as m,au as de,bi as h,iu as g,ml as fe,nc as _,ni as pe,ru as me,sc as he,wi as ge,yf as _e,yi as ve,zf as v,zi as ye,zu as be}from"./index-BP5UytV8.js";import{t as xe}from"./repeat-Cu8Pv7Qx.js";import{t as y}from"./StyledSelect-DVGdheY6.js";var b=[`ffa`,`teams`,`hvn`],x=[`public`,`hosted`],S=[p,u,i],C=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],Se=[...S,...C],Ce=v.map(e=>e.type),w={modes:[],sources:[],maps:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},we={[p]:2,[u]:3,[i]:4};function Te(e){let t=e.gameConfig,n=t?.maxPlayers??null,r=t?.playerTeams,i=e.publicGameType===`hosted`?`hosted`:`public`,a=e.numClients??0;if(t?.gameMode!==_e.Team)return{mode:`ffa`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(r===`Humans Vs Nations`)return{mode:`hvn`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let o=null,s=null,c=null;if(typeof r==`number`)o=String(r),s=r,c=n!==null&&r>0?Math.floor(n/r):null;else if(typeof r==`string`){let e=we[r];e!==void 0&&(o=r,c=e,s=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:i,joined:a,capacity:n,teamConfig:o,teamCount:s,teamSize:c}}function T(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function E(e,t,n){return t===null&&n===null||!(e===null||t!==null&&e<t||n!==null&&e>n)}function Ee(e,t){let n=Te(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.maps.length>0&&!t.maps.includes(e.gameConfig?.gameMap??``)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!E(n.joined,t.minJoined,t.maxJoined)||!E(n.capacity,t.minCapacity,t.maxCapacity)||!E(n.teamSize,t.minTeamSize,t.maxTeamSize))}function De(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function Oe(e,t){return e.filter(e=>Ee(e,t)).sort(De)}function D(e){let t=s.currentPlayerId();return t===null?e:`${e}:${t}`}function O(){if(s.currentPlayerId()===null)return;let e=D(k);if(localStorage.getItem(e)!==null)return;let t=localStorage.getItem(k);if(t===null)return;let n=localStorage.getItem(A),r=D(A);try{localStorage.setItem(e,t),n!==null&&localStorage.setItem(r,n)}catch(t){throw localStorage.removeItem(e),n!==null&&localStorage.removeItem(r),t}localStorage.removeItem(k),n!==null&&localStorage.removeItem(A)}var k=`detailed-view-filter-profiles`,A=`detailed-view-default-filter-profile`,ke=32;function j(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function M(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function N(e){if(typeof e!=`object`||!e)return{...w};let t=e;return{modes:j(t.modes,b),sources:j(t.sources,x),maps:j(t.maps,Ce),teamConfigs:j(t.teamConfigs,Se),hideEmpty:t.hideEmpty===!0,minJoined:M(t.minJoined),maxJoined:M(t.maxJoined),minCapacity:M(t.minCapacity),maxCapacity:M(t.maxCapacity),minTeamSize:M(t.minTeamSize),maxTeamSize:M(t.maxTeamSize)}}function P(){return Object.create(null)}function F(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function I(){let e;try{O();let t=localStorage.getItem(D(k));if(t===null)return P();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),P()}if(typeof e!=`object`||!e||Array.isArray(e))return P();let t=P();for(let[n,r]of Object.entries(e))t[n]=N(r);return t}function L(e){try{localStorage.setItem(D(k),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function Ae(e,t){let n=e.trim().slice(0,ke),r=I();return n===``||!F(r,n)&&Object.keys(r).length>=20||(r[n]=N(t),L(r)),r}function je(e){let t=I();return F(t,e)&&(delete t[e],L(t),R()===e&&B(``)),t}function R(){try{return O(),localStorage.getItem(D(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function z(e){let t=R();return F(e,t)?t:``}function B(e){try{e===``?localStorage.removeItem(D(A)):localStorage.setItem(D(A),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var V=[`ffa`,`team`,`special`],H=12,U=`all`,W=`h-40`,Me=160,G=20,K=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,Ne=`bg-malibu-blue text-white border-malibu-blue`,q=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,Pe=`block text-sm font-bold uppercase tracking-widest text-white`,J=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,Y=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,X=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,Z=class extends ae{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...w},this.showFilters=!1,this.mapQuery=``,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new a(e=>{this.lobbies=e,this.serverTimeOffset=fe(e.serverTime);for(let t of T(e.games))te.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=U,de(this,()=>me(g(document,`desktop-update-state`,this.onDesktopUpdateState),g(document,`userMeResponse`,this.onUserMe),g(document,`desktop-session-state`,this.onDesktopSessionState)))}modalConfig(){return{tabs:[...V.map(e=>({key:e,label:l(`detailed_view.pane_${e}`)})),{key:U,label:l(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=I(),this.defaultProfile=z(this.profiles);let e=s.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...w},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback();let e=oe();e!==null&&this.applyUserMe(e.response),ie()&&(this.desktopUpdateState=ne()),be()&&(this.desktopSessionState=ue())}disconnectedCallback(){this.onClose(),super.disconnectedCallback()}applyUserMe(e){this.viewerSignedIn=ee(e),this.viewerTrusted=re(e),this.loadAccountProfiles(),he.isOnGamePortal()&&he.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!pe())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${Me}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return le({title:l(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:l(`common.back`),rightContent:m`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?l(`detailed_view.filters_with_count`,{count:e}):l(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(e){if(this.lobbies===null)return this.renderLoadingSpinner();let t=T(this.lobbies.games),n=Oe(t,this.filters),r=(e,t)=>e.filter(e=>e.publicGameType===t);return m`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?ce(this.viewerSignedIn,()=>this.showTrustRequired=!1):_}
        ${this.showFilters?this.renderFilterPanel():_}
        ${n.length===0?m`<p class="py-12 text-center text-sm text-white/50">
                ${l(`detailed_view.no_lobbies`)}
              </p>`:e===U?m`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${V.map(e=>this.renderPane(l(`detailed_view.pane_${e}`),r(n,e),r(t,e).length))}
                  </div>
                  ${this.renderHostedPane(r(n,`hosted`))}
                `:this.renderTypeTab(r(n,e),r(t,e).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,H-t);return e.length===0&&n===0?m`<p class="py-12 text-center text-sm text-white/50">
        ${l(`detailed_view.pane_empty`)}
      </p>`:m`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return l(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(e,t,n){let r=Math.max(0,H-n);return m`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${Pe}">
          ${this.paneHeading(e,t.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${t.length===0&&r===0?m`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${l(`detailed_view.pane_empty`)}
                </p>`:_}
          ${this.renderSlots(t,r)}
        </div>
      </section>
    `}renderSlots(e,t){return m`
      ${xe(e,e=>e.gameID,e=>m`<div class="${W}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return m`
      <div
        class="${W} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${l(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(e){return e.length===0?_:m`
      <section class="flex flex-col gap-2">
        <h3 class="${Pe}">
          ${this.paneHeading(l(`detailed_view.pane_hosted`),e.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(e,0)}
        </div>
      </section>
    `}renderCard(e){let t=e.gameConfig;if(!t)return _;let i=e.startsAt??e.autoStartAt;return se({lobby:e,subtitle:r(t),timeDisplay:this.timeDisplay(e,i),timeDisplayUppercase:i===void 0,heightClass:`h-full`,blocked:h(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(e),scenario:e.scenario&&{name:n(e.scenario.id,()=>this.requestUpdate())??l(`scenario_picker.lobby_label`),thumbnailUrl:ge(e.scenario.id,e.scenario.version)},customMap:e.gameConfig?.customMap&&{name:n(e.gameConfig.customMap.id,()=>this.requestUpdate())??l(`custom_maps.lobby_label`),thumbnailUrl:ge(e.gameConfig.customMap.id,e.gameConfig.customMap.version)}})}timeDisplay(e,t){if(t===void 0){if(e.publicGameType===`hosted`)return l(`public_lobby.waiting_for_players`);let t=((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1;return l(`detailed_view.queue_position`,{position:t})}let n=o(t,this.serverTimeOffset);return n>0?c(n):l(`public_lobby.starting_game`)}renderFilterPanel(){return m`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(l(`detailed_view.mode`),b.map(e=>({value:e,label:l(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Q(this.filters.modes,e)}))}
          ${this.renderChipGroup(l(`detailed_view.source`),x.map(e=>({value:e,label:l(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Q(this.filters.sources,e)}))}
        </div>

        ${this.renderMapFilter()}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(l(`detailed_view.per_team`),S.map(e=>({value:e,label:l(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(l(`detailed_view.team_count`),C.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(l(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(l(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(l(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
        </div>

        <div class="flex items-center justify-between gap-3 flex-wrap">
          <label
            class="flex items-center gap-2 text-xs text-white/70 cursor-pointer"
          >
            <input
              type="checkbox"
              class="w-4 h-4 accent-malibu-blue"
              .checked=${this.filters.hideEmpty}
              @change=${e=>this.patchFilters({hideEmpty:e.target.checked})}
            />
            ${l(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${X}">
            ${l(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return m`
      <div>
        <span class="${J}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>m`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${K} ${e.active?Ne:q}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderMapFilter(){let e=this.filters.maps.map(e=>v.find(t=>t.type===e)).filter(e=>e!==void 0).sort((e,t)=>$(e).localeCompare($(t))),t=this.mapQuery.trim().toLowerCase(),n=t===``?[]:Fe(t),r=l(`detailed_view.maps`);return m`
      <div>
        <span class="${J}">${r}</span>
        <div class="flex flex-col gap-2">
          ${e.length>0?m`<div class="flex flex-wrap gap-1.5">
                  ${e.map(e=>this.renderMapChip(e,!0))}
                </div>`:_}
          <input
            type="text"
            class="${Y} w-full sm:w-64"
            placeholder=${l(`map_component.search_maps`)}
            aria-label=${r}
            .value=${this.mapQuery}
            @input=${e=>this.mapQuery=e.target.value}
          />
          ${t===``?_:n.length===0?m`<p class="text-xs text-white/40">
                    ${l(`map_component.no_results`)}
                  </p>`:m`<div class="flex flex-wrap items-center gap-1.5">
                    ${n.slice(0,G).map(e=>this.renderMapChip(e,!1))}
                    ${n.length>G?m`<span class="text-xs text-white/40">
                            ${l(`detailed_view.more_maps`,{count:n.length-G})}
                          </span>`:_}
                  </div>`}
        </div>
      </div>
    `}renderMapChip(e,t){let n=this.filters.maps.includes(e.type);return m`<button
      @click=${()=>this.patchFilters({maps:Q(this.filters.maps,e.type)})}
      aria-pressed=${n?`true`:`false`}
      class="${K} ${n?Ne:q}"
    >
      ${$(e)}${t?m`<span class="ml-1.5" aria-hidden="true">×</span>`:_}
    </button>`}renderRange(e,t,n){return m`
      <div>
        <span class="${J}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${Y} w-full min-w-0 text-center"
            aria-label="${e} ${l(`detailed_view.min`)}"
            placeholder=${l(`detailed_view.min`)}
            .value=${Ie(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${Y} w-full min-w-0 text-center"
            aria-label="${e} ${l(`detailed_view.max`)}"
            placeholder=${l(`detailed_view.max`)}
            .value=${Ie(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return m`
      <div class="pt-3 border-t border-white/10">
        <span class="${J}"
          >${l(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${y({options:[{value:``,label:l(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:l(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${Y} flex-1 min-w-[8rem]"
            placeholder=${l(`detailed_view.profile_name`)}
            aria-label=${l(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${X}">
            ${l(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${X} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${l(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${J} mt-3"
          >${l(`detailed_view.default_profile`)}</span
        >
        ${y({options:[{value:``,label:l(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:l(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.maps.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Q(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...w},this.selectedProfile=``,this.mapQuery=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=F(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=Ae(e,this.filters),this.selectedProfile=F(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=je(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=z(this.profiles))}setDefaultProfile(e){B(e),this.defaultProfile=z(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return!e||e.canPlay()}blockedFromLobbyJoin(){return h(this.desktopUpdateState,this.desktopSessionState)?(ve(!1),!0):!1}join(e){this.canPlay()&&(this.blockedFromLobbyJoin()||(t(e,this.viewerTrusted)?(this.close(),e.publicGameType===`hosted`?ye(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID})):this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))):this.showTrustRequired=!0))}};d([f()],Z.prototype,`lobbies`,void 0),d([f()],Z.prototype,`filters`,void 0),d([f()],Z.prototype,`showFilters`,void 0),d([f()],Z.prototype,`mapQuery`,void 0),d([f()],Z.prototype,`profiles`,void 0),d([f()],Z.prototype,`selectedProfile`,void 0),d([f()],Z.prototype,`defaultProfile`,void 0),d([f()],Z.prototype,`profileName`,void 0),d([f()],Z.prototype,`desktopUpdateState`,void 0),d([f()],Z.prototype,`viewerTrusted`,void 0),d([f()],Z.prototype,`viewerSignedIn`,void 0),d([f()],Z.prototype,`showTrustRequired`,void 0),d([f()],Z.prototype,`desktopSessionState`,void 0),Z=d([e(`detailed-view-modal`)],Z);function Q(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function $(e){return l(e.translationKey)}function Fe(e){return v.map(e=>({map:e,name:$(e)})).filter(({map:t,name:n})=>n.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)).sort((t,n)=>Number(!t.name.toLowerCase().startsWith(e))-Number(!n.name.toLowerCase().startsWith(e))||t.name.localeCompare(n.name)).map(({map:e})=>e)}function Ie(e){return e===null?``:String(e)}export{Z as DetailedGameViewModal};