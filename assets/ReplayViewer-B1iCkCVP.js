import{$s as e,Bl as t,C as n,Du as r,Ef as i,Eu as a,Gn as o,Jn as s,Kl as c,Lu as l,Qs as u,Xa as d,Xo as f,Yn as p,Yo as m,Ys as h,Zo as g,Zs as _,_o as v,ac as y,as as b,au as x,bu as ee,da as te,ec as S,es as ne,fa as re,gf as C,gu as ie,ha as ae,is as oe,iu as w,jl as se,ka as ce,ma as le,nc as T,os as ue,pa as de,pf as E,qn as fe,ru as pe,sc as me,yr as he}from"./index-BP5UytV8.js";import{i as ge,n as D}from"./BrowserGzip-De2EEchJ.js";import{d as _e,f as ve,r as ye,t as be}from"./SettingsUtils-BXZf40gv.js";import{t as O}from"./HudKeys-BvQH3CSI.js";import{Kt as k,M as A,T as j,n as M,q as N,rt as xe,t as Se,w as Ce,y as we}from"./gl-Bpe_geWa.js";import{At as Te,M as Ee,Mt as P,P as De,Z as Oe,a as ke,d as Ae,i as je,j as F,l as Me,n as Ne,r as Pe,t as I,u as Fe}from"./PlayerPalette-T7TtXm_f.js";import"./UserSettingModal-DaOKxPKL.js";import{n as Ie}from"./Format-Dhp90E0J.js";import{a as Le,c as Re,d as ze,i as Be,l as Ve,n as He,o as Ue,r as We,s as Ge,t as Ke,u as L}from"./ReplayCamera-CI_oEv1Y.js";import{i as R}from"./WorkerClient-Da838M4f.js";import{a as z,o as B}from"./StillCardBackdrop-YgyG6QjJ.js";import{n as qe,t as Je}from"./RenderSettings-CIuiuZ8e.js";function Ye(e){let t=new Uint8Array(e.width()*e.height());for(let n=0;n<t.length;n++)t[n]=e.terrainByte(n);return t}var Xe=[.5,1,2,4,8,16,32],Ze=b(`images/PlayIconWhite.svg`),Qe=b(`images/PauseIconWhite.svg`),$e=b(`images/SwordIconWhite.svg`),et=b(`images/FastForwardIconSolidWhite.svg`),tt=b(`images/ExportIconWhite.svg`),nt=b(`images/SettingIconWhite.svg`),rt=b(`images/FullscreenIconWhite.svg`),it=b(`images/ExitFullscreenIconWhite.svg`),at=b(`images/ExitIconWhite.svg`);function V(e){let t=Math.floor(Math.max(0,e)/10),n=t%60,r=Math.floor(t/60)%60,i=Math.floor(t/3600),a=e=>String(e).padStart(2,`0`);return i>0?`${i}:${a(r)}:${a(n)}`:`${r}:${a(n)}`}function ot(e,t,n){return n&&t!==null?Math.max(e,t):e}function H(e,t,n,r=!1){return y`<button
    class="p-1 rounded-md cursor-pointer hover:bg-white/10 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed"
    title=${t}
    aria-label=${t}
    ?disabled=${r}
    @click=${n}
  >
    <img src=${e} alt="" width="20" height="20" />
  </button>`}function U(){return H(at,c(`user_setting.exit_game_label`),()=>window.location.href=se())}var W=class extends S{constructor(){super(),this.frame=0,this.tick=0,this.loaded=0,this.total=0,this.playing=!1,this.speed=1,this.exporting=!1,this.canContinue=!0,this.speedMenuOpen=!1,this.exportMenuOpen=!1,this.isFullscreen=document.fullscreenElement!==null,this.showFullscreen=document.fullscreenEnabled&&!me.isOnGamePortal()&&!l(),x(this,()=>w(document,`fullscreenchange`,()=>this.isFullscreen=document.fullscreenElement!==null))}createRenderRoot(){return this}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0}))}onTimelineInput(e){if(this.exporting)return;let t=e.target,n=Math.min(Number(t.value),this.loaded-1);n!==Number(t.value)&&(t.value=String(n)),this.emit(`replay-seek`,n)}toggleSpeedMenu(){this.exporting||(this.exportMenuOpen=!1,this.speedMenuOpen=!this.speedMenuOpen)}toggleExportMenu(){this.exporting?this.emit(`replay-cancel-export`):(this.speedMenuOpen=!1,this.exportMenuOpen=!this.exportMenuOpen)}setSpeed(e){this.exporting||(this.speedMenuOpen=!1,this.emit(`replay-speed`,e))}selectExportFormat(e){this.exporting||(this.exportMenuOpen=!1,this.emit(`replay-export`,e))}openMenu(){this.exporting||(this.speedMenuOpen=!1,this.exportMenuOpen=!1,this.emit(`replay-menu`))}toggleFullscreen(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(e=>console.warn(`replay viewer: fullscreen`,e))}render(){let e=Math.max(0,this.frame),t=Math.max(1,this.total-1),n=Math.min(100,Math.max(0,this.loaded-1)/t*100),r=Math.min(100,e/t*100),i=this.tick+(this.total-1-e);return y`
      <div
        class="absolute left-0 right-0 bottom-0 flex items-center gap-4 px-4 py-2 hud-panel"
        @contextmenu=${e=>e.preventDefault()}
      >
        <div class="relative flex-1 h-4 flex items-center">
          <div
            class="absolute inset-x-0 h-1.5 rounded-full bg-white/10 overflow-hidden pointer-events-none"
          >
            <div
              class="absolute inset-y-0 left-0 bg-zinc-400/60 transition-[width] duration-700 ease-out"
              style=${`width: ${n}%`}
            ></div>
            <div
              class="absolute inset-y-0 left-0 bg-sky-400"
              style=${`width: ${r}%`}
            ></div>
          </div>
          <input
            type="range"
            class="relative w-full h-4 m-0 appearance-none bg-transparent cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sky-400 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-sky-400"
            min="0"
            max=${Math.max(0,this.total-1)}
            .value=${String(e)}
            aria-label=${c(`replay_viewer.timeline`)}
            ?disabled=${this.exporting}
            @input=${this.onTimelineInput}
          />
        </div>
        <span class="tabular-nums text-sm text-white/80">
          ${V(this.tick)} / ${V(i)}
        </span>
        <div class="relative flex items-center gap-3">
          ${H(this.playing?Qe:Ze,c(this.playing?`replay_viewer.pause`:`replay_viewer.play`),()=>this.emit(`replay-toggle-play`),this.exporting)}
          ${H(et,c(`replay_panel.replay_speed`),()=>this.toggleSpeedMenu(),this.exporting)}
          ${H(tt,c(this.exporting?`replay_viewer.export_cancel`:`replay_viewer.export`),()=>this.toggleExportMenu())}
          ${this.canContinue?H($e,c(`replay_viewer.continue_from_here`),()=>{this.exporting||this.emit(`replay-continue`)},this.exporting):T}
          ${H(nt,c(`user_setting.game_menu_title`),()=>this.openMenu(),this.exporting)}
          ${this.showFullscreen?H(this.isFullscreen?it:rt,c(this.isFullscreen?`fullscreen.exit`:`fullscreen.enter`),()=>this.toggleFullscreen()):T}
          ${U()}
          ${this.speedMenuOpen?this.renderSpeedMenu():T}
          ${this.exportMenuOpen?this.renderExportMenu():T}
        </div>
      </div>
    `}renderSpeedMenu(){return y`
      <div class="absolute bottom-full right-0 mb-4 p-2 hud-panel rounded-lg">
        <div class="mb-2 text-white" translate="no">
          ${c(`replay_panel.replay_speed`)}
        </div>
        <div class="grid grid-cols-4 gap-2">
          ${Xe.map(e=>y`<button
                class="py-0.5 px-1 text-sm text-white rounded-sm border transition border-gray-500 hover:border-gray-200 ${e===this.speed?`bg-malibu-blue`:``}"
                @click=${()=>this.setSpeed(e)}
              >
                ×${e}
              </button>`)}
        </div>
      </div>
    `}renderExportMenu(){return y`
      <div
        class="absolute bottom-full right-0 mb-4 p-2 min-w-48 hud-panel rounded-lg"
      >
        <div class="mb-2 text-white" translate="no">
          ${c(`replay_viewer.export`)}
        </div>
        <div class="flex flex-col gap-1.5">
          ${We.map(e=>y`<button
                data-export-format=${e}
                class="py-1 px-2 text-left text-sm text-white rounded-sm border transition border-gray-500 hover:border-gray-200 cursor-pointer"
                ?disabled=${this.exporting}
                @click=${()=>this.selectExportFormat(e)}
              >
                ${c(`replay_viewer.export_${e}`)}
              </button>`)}
        </div>
      </div>
    `}};h([u({type:Number})],W.prototype,`frame`,void 0),h([u({type:Number})],W.prototype,`tick`,void 0),h([u({type:Number})],W.prototype,`loaded`,void 0),h([u({type:Number})],W.prototype,`total`,void 0),h([u({type:Boolean})],W.prototype,`playing`,void 0),h([u({type:Number})],W.prototype,`speed`,void 0),h([u({type:Boolean})],W.prototype,`exporting`,void 0),h([u({type:Boolean})],W.prototype,`canContinue`,void 0),h([_()],W.prototype,`speedMenuOpen`,void 0),h([_()],W.prototype,`exportMenuOpen`,void 0),h([_()],W.prototype,`isFullscreen`,void 0),W=h([e(`replay-controls`)],W);var G=class extends S{constructor(...e){super(...e),this.tick=0,this.players=[],this.initialPlayerID=``,this.open=!1,this.selectedPlayerID=``,this.selectedDifficulty=C.Medium,this.searchQuery=``,this.loading=!1,this.error=``}createRenderRoot(){return this}willUpdate(e){if(e.has(`open`)?this.open?this.initialPlayerID&&(this.selectedPlayerID=this.initialPlayerID):this.searchQuery=``:e.has(`initialPlayerID`)&&this.initialPlayerID&&(this.selectedPlayerID=this.initialPlayerID),this.players.length===0)this.selectedPlayerID=``;else if(!this.selectedPlayerID||!this.players.some(e=>e.id===this.selectedPlayerID)){let e=this.players.find(e=>e.id===this.initialPlayerID);this.selectedPlayerID=e?e.id:this.players[0].id}}renderFlag(e){return e?e.includes(`/`)||e.includes(`.svg`)?y`<img
        src=${b(e)}
        alt=""
        class="w-5 h-3.5 object-cover rounded-xs shrink-0"
      />`:y`<span class="text-base shrink-0">${e}</span>`:T}close(){this.open=!1,this.loading=!1,this.error=``,this.searchQuery=``,this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}async handleConfirm(){this.selectedPlayerID&&!this.loading&&(this.loading=!0,this.error=``,this.dispatchEvent(new CustomEvent(`continue`,{detail:{playerID:this.selectedPlayerID,difficulty:this.selectedDifficulty},bubbles:!0,composed:!0})))}setLoading(e,t=``){this.loading=e,this.error=t}render(){if(!this.open)return T;let e=V(this.tick);return y`
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
        @click=${e=>{e.target===e.currentTarget&&this.close()}}
      >
        <div
          class="relative w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl shadow-2xl p-6 flex flex-col gap-5 text-white"
        >
          <!-- Header -->
          <div
            class="flex items-center justify-between border-b border-white/10 pb-4"
          >
            <div>
              <h2 class="text-xl font-bold tracking-tight text-white">
                ${c(`replay_viewer.continue_modal_title`)}
              </h2>
              <p class="text-xs text-zinc-400 mt-1">
                ${c(`replay_viewer.continue_modal_desc`)}
              </p>
            </div>
            <button
              class="text-zinc-400 hover:text-white transition p-1.5 rounded-lg hover:bg-white/10"
              @click=${this.close}
              aria-label=${c(`common.close`)}
            >
              ✕
            </button>
          </div>

          <!-- Time Info -->
          <div
            class="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-sm"
          >
            <span class="text-zinc-400">
              ${c(`replay_viewer.game_time`)}
            </span>
            <span
              class="font-mono text-xs px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30"
            >
              ${e}
            </span>
          </div>

          <!-- Player Selection -->
          <div class="flex flex-col gap-2">
            <div class="flex items-center justify-between">
              <label class="text-sm font-semibold text-zinc-200">
                ${c(`replay_viewer.select_player`)}
              </label>
              ${this.players.length>5?y`
                      <input
                        type="text"
                        class="px-2.5 py-1 text-xs bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-hidden focus:border-sky-400"
                        placeholder=${c(`replay_viewer.search_players`)}
                        .value=${this.searchQuery}
                        @input=${e=>this.searchQuery=e.target.value}
                      />
                    `:T}
            </div>

            <div
              class="max-h-56 overflow-y-auto space-y-1.5 pr-1 border border-white/5 rounded-xl p-1 bg-black/20"
            >
              ${(()=>{let e=this.searchQuery.trim().toLowerCase(),t=e?this.players.filter(t=>t.name.toLowerCase().includes(e)):this.players;return t.length===0?y`
                    <div class="text-xs text-zinc-400 text-center py-4">
                      ${c(`replay_viewer.no_players_found`)}
                    </div>
                  `:t.map(e=>{let t=e.id===this.selectedPlayerID;return y`
                    <button
                      type="button"
                      class="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-left transition border ${t?`bg-sky-500/20 border-sky-400 text-white`:`bg-white/5 border-transparent text-zinc-300 hover:bg-white/10`}"
                      @click=${()=>this.selectedPlayerID=e.id}
                      ?disabled=${this.loading}
                    >
                      <div class="flex items-center gap-2.5 truncate">
                        ${this.renderFlag(e.flag)}
                        <span class="font-medium truncate">${e.name}</span>
                      </div>
                      <div
                        class="text-xs text-zinc-400 flex items-center gap-3 shrink-0"
                      >
                        <span>
                          ${c(`replay_viewer.player_stats_troops`,{troops:Ie(e.troops)})}
                        </span>
                        <span>
                          ${c(`replay_viewer.player_stats_control`,{percent:`${(e.controlPercent??0).toFixed(1)}%`})}
                        </span>
                      </div>
                    </button>
                  `})})()}
            </div>
          </div>

          <!-- Bot Difficulty Selection -->
          <div class="flex flex-col gap-2">
            <label class="text-sm font-semibold text-zinc-200">
              ${c(`replay_viewer.bot_difficulty`)}
            </label>
            <div class="grid grid-cols-4 gap-2">
              ${[C.Easy,C.Medium,C.Hard,C.Impossible].map(e=>y`
                  <button
                    type="button"
                    class="py-1.5 px-2 text-xs font-medium rounded-lg border transition text-center ${this.selectedDifficulty===e?`bg-sky-500 border-sky-400 text-white`:`bg-white/5 border-transparent text-zinc-400 hover:bg-white/10 hover:text-white`}"
                    @click=${()=>this.selectedDifficulty=e}
                    ?disabled=${this.loading}
                  >
                    ${c(`difficulty.${e.toLowerCase()}`)}
                  </button>
                `)}
            </div>
          </div>

          ${this.error?y`<div
                  class="text-xs text-red-400 bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg"
                >
                  ${this.error}
                </div>`:T}

          <!-- Actions -->
          <div class="flex items-center justify-end gap-3 pt-2">
            <button
              class="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition rounded-xl hover:bg-white/10"
              @click=${this.close}
            >
              ${c(`replay_viewer.cancel`)}
            </button>
            <button
              class="px-5 py-2 text-sm font-semibold text-white bg-sky-500 hover:bg-sky-400 active:bg-sky-600 transition rounded-xl shadow-lg shadow-sky-500/20 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              @click=${this.handleConfirm}
              ?disabled=${this.loading||!this.selectedPlayerID}
            >
              ${this.loading?y`
                      <div
                        class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                      ></div>
                      <span
                        >${c(`replay_viewer.preparing_game`)}</span
                      >
                    `:y`<span
                      >${c(`replay_viewer.play_now`)}</span
                    >`}
            </button>
          </div>
        </div>
      </div>
    `}};h([u({type:Number})],G.prototype,`tick`,void 0),h([u({type:Array})],G.prototype,`players`,void 0),h([u({type:String})],G.prototype,`initialPlayerID`,void 0),h([u({type:Boolean})],G.prototype,`open`,void 0),h([_()],G.prototype,`selectedPlayerID`,void 0),h([_()],G.prototype,`selectedDifficulty`,void 0),h([_()],G.prototype,`searchQuery`,void 0),h([_()],G.prototype,`loading`,void 0),h([_()],G.prototype,`error`,void 0),G=h([e(`continue-game-modal`)],G);function st(e){return ne(ie.parse(e.info))}async function ct(){let{default:e}=await d(async()=>{let{default:e}=await import(`./ReplayProcessor.worker-evZkbyt1.js`);return{default:e}},[],import.meta.url);return new e}function lt(e,t,n=ct,r=R){let i=[],a=!1,o=()=>{a=!0;for(let e of i)e.terminate();i=[]},s=e=>{a||(o(),t.onError(e,!1))},c=async e=>{let t=await e();return a?t.terminate():i.push(t),t};return Promise.all([c(n),c(r)]).then(([n,r])=>{if(a)return;n.addEventListener(`message`,e=>{if(a)return;let n=e.data;switch(n.type){case`progress`:t.onProgress(n.percent);break;case`start`:t.onStart(n.base);break;case`append`:t.onAppend(n.append);break;case`done`:o(),t.onDone();break;case`error`:o(),t.onError(n.message,n.desync)}}),n.addEventListener(`error`,e=>s(e.message||`the replay worker failed`)),r.addEventListener(`error`,e=>s(e.message||`the engine worker failed`));let i=new MessageChannel,c={type:`connect`,port:i.port1};r.postMessage(c,[i.port1]);let l={record:e,cdnBase:ue(),engine:i.port2};n.postMessage(l,[i.port2])},e=>s(e instanceof Error?e.message:String(e))),{cancel:o}}async function ut(e,t,n,r,i,a=R,o,s){if(o?.aborted)throw o.reason??new DOMException(`The operation was aborted.`,`AbortError`);if(!e.info||!(`config`in e.info))throw Error(`Game record is missing start configuration`);let c=m({...e}).turns,l=st(e),u=s??new ae(e=>b(`maps/${e}`)),d=await de(u,l.config.gameMap,l.config.gameMapSize);if(o?.aborted)throw o.reason??new DOMException(`The operation was aborted.`,`AbortError`);let f=await a();if(o?.aborted)throw f.terminate(),o.reason??new DOMException(`The operation was aborted.`,`AbortError`);return new Promise((e,a)=>{let s=w(o,`abort`,()=>{f.terminate(),a(o?.reason??new DOMException(`The operation was aborted.`,`AbortError`))},{once:!0});f.addEventListener(`message`,t=>{let n=t.data;n.type===`extract_snapshot_result`?(s(),f.terminate(),e({snapshot:n.snapshot,gameStartInfo:n.gameStartInfo,tick:n.tick})):n.type===`extract_snapshot_error`&&(s(),f.terminate(),a(Error(n.error)))}),f.addEventListener(`error`,e=>{s(),f.terminate(),a(Error(e.message||`the worker failed`))});let u={type:`extract_snapshot`,gameStartInfo:l,turns:c,map:d,targetTick:t,chosenPlayerID:n,localClientID:r,difficulty:i,newGameID:g()};f.postMessage(u,le(d))})}function dt(e,t,n,r,i){let a=new Float32Array(I*8*6*4);for(let e of n){let n=e.clientID===null?void 0:r.get(e.clientID)?.effects;ke(a,e.smallID,e=>Ne(i,n,e),t)}e.updateEffectPalette(a)}function ft(e,t){return new Map([...e].map(([e,n])=>[e,j(n,t,`other`)]))}function pt(e,t=new Map,n=new z(qe(`default`))){let r=new Float32Array(I*2*4),i=new Float32Array(I*4),a=new Uint8Array(I*1024),o=new Map,s=[];for(let c of e){let e=(c.clientID===null?void 0:t.get(c.clientID))??{},l=n.territoryColor({id:()=>c.id,type:()=>A(c.playerType),team:()=>c.team}),{territory:u,border:d,pattern:f}=Ce(n,l,e,c.team,!1);Pe(r,c.smallID,u,d),je(i,a,c.smallID,f),e.skin?.url!==void 0&&o.set(c.smallID,b(e.skin.url));let p=e.flag??c.flag;s.push({...c,flag:p===void 0?void 0:b(p),crown:e.crown===void 0?void 0:b(e.crown.url),verified:e.verified===!0,color:u.toHex()})}return{palette:r,patternMeta:i,patternData:a,players:s,skins:o}}var mt=class{constructor(e,t,n,r){this.players=e,this.userSettings=n,this.spirals=r,this.cosmetics=new Map,this.drawn=0,this.view=null,this.equipped=new Map((t.players??[]).flatMap(e=>e.cosmetics===void 0?[]:[[e.clientID,e.cosmetics]])),this.resolve()}get palette(){return this._palette}attach(e){this.view=e,e.initSkinAtlas([...this.skinUrls()]);let t=this._palette;e.addPlayers(t.players,t.palette,t.patternMeta,t.patternData),this.drawn=this.players.length,this.applySkins(),this.applyEffects(),ce().then(()=>this.applyEffects(),()=>{})}addAppended(e){let t=this.view;if(t===null||this.players.length===this.drawn)return;this.resolve();let n=this._palette.players.slice(this.drawn);this.drawn=this.players.length;let r=this._palette;t.addPlayers(n,r.palette,r.patternMeta,r.patternData),this.applySkins(),this.applyEffects(),e.addPlayers(n)}restyle(e){let t=this.view;if(t===null)return;this.resolve();let n=this._palette;t.updatePlayerCosmetics(n.players,n.palette,n.patternMeta,n.patternData),this.applySkins(),this.applyEffects(),e.restyle(n.players)}resolve(){this.cosmetics=ft(this.equipped,this.userSettings.graphicsOverrides().cosmetics??{}),B.reset(),this._palette=pt(this.players,this.cosmetics,B.current())}skinUrls(){return new Set([...this.equipped.values()].flatMap(e=>e.skin?.url===void 0?[]:[b(e.skin.url)]))}applySkins(){let e=this.view;for(let t of this.players)t.clientID!==null&&this.equipped.get(t.clientID)?.skin?.url&&e.setPlayerSkin(t.smallID,this._palette.skins.get(t.smallID)??null)}applyEffects(){let e=v();e!==null&&this.view!==null&&dt(this.view,this.spirals,this.players,this.cosmetics,e)}},K=class{constructor(e,t){this.state=e,this.game=t}id(){return this.state.id}owner(){return this.game.playerBySmallID(this.state.ownerID)}type(){return this.state.unitType}level(){return this.state.level}troops(){return this.state.troops}hasHealth(){return this.state.health!==null}health(){return this.state.health??0}targetTile(){return this.state.targetTile??void 0}isActive(){return this.state.isActive}isUnderConstruction(){return this.state.underConstruction}missileTimerQueue(){return this.state.missileTimerQueue}tile(){return this.state.pos}},ht=class{constructor(e,t){this.game=e,this.info=t,this.ownUnits=[]}get state(){return this.game.sync(),this.current}id(){return this.info.id}smallID(){return this.info.smallID}clientID(){return this.info.clientID}name(){return this.info.name}displayName(){return this.info.displayName}clanTag(){return this.info.clanTag}isLobbyCreator(){return this.info.isLobbyCreator}type(){return A(this.info.playerType)}team(){return this.info.team}flag(){return this.info.flag}territoryColor(){return n(this.info.color??`#808080`)}nameLocation(){let e=this.game.nameOf(this.info.id);return e===void 0||e.size===0?void 0:e}get cosmetics(){return{...this.info.flag===void 0?{}:{flag:this.info.flag},...this.info.crown===void 0?{}:{crown:{url:this.info.crown}}}}isPlayer(){return!0}isAlive(){return this.state?.isAlive??!1}hasSpawned(){return this.state?.hasSpawned??!1}isTraitor(){return this.state?.isTraitor??!1}getTraitorRemainingTicks(){return this.state?.traitorRemainingTicks??0}isDisconnected(){return this.state?.isDisconnected??!1}inDoomsdayClock(){return this.state?.inDoomsdayClock??!1}isDecaying(){return this.state?.isDecaying??!1}markedDoomsdayClockTick(){return this.state?.markedDoomsdayClockTick??0}isRequestingAllianceWith(e){return(this.state?.outgoingAllianceRequests??[]).includes(e.id())}hasEmbargoAgainst(e){return(this.state?.embargoes??[]).includes(e.smallID())}hasEmbargo(e){return this.hasEmbargoAgainst(e)||e.hasEmbargoAgainst(this)}outgoingEmojis(){return this.game.showEmojis()?this.state?.outgoingEmojis??[]:[]}outgoingAttacks(){return this.state?.outgoingAttacks??[]}incomingAttacks(){return this.state?.incomingAttacks??[]}alliances(){return this.state?.alliances??[]}targets(){return(this.state?.targets??[]).flatMap(e=>{let t=this.game.playerBySmallID(e);return t===void 0?[]:[t]})}transitiveTargets(){return[this,...this.allies()].flatMap(e=>e.targets())}numTilesOwned(){return this.state?.tilesOwned??0}gold(){return BigInt(Math.round(this.state?.gold??0))}goldEarned(){return this.state?.goldEarned??0}tradeGold(){return this.state?.tradeGold??0}trainGold(){return this.state?.trainGold??0}piracyGold(){return this.state?.piracyGold??0}troops(){return this.state?.troops??0}betrayals(){return this.state?.betrayals??0}totalUnitLevels(e){return this.units(e).filter(e=>!e.isUnderConstruction()).reduce((e,t)=>e+t.level(),0)}units(...e){return this.game.sync(),e.length===0?this.ownUnits:this.ownUnits.filter(t=>e.includes(t.type()))}allies(){return(this.state?.allies??[]).flatMap(e=>{let t=this.game.playerBySmallID(e);return t===void 0?[]:[t]})}isAlliedWith(e){return(this.state?.allies??[]).includes(e.smallID())}isOnSameTeam(e){return this.info.team!==null&&this.info.team===e.team()}isFriendly(e){return this.isAlliedWith(e)||this.isOnSameTeam(e)}profile(){return Promise.resolve({relations:{},alliances:[...this.state?.allies??[]]})}},gt=class{constructor(e,t,n,r,i,a){this._config=t,this.mapWidth=n,this.mapHeight=r,this.startLandTiles=i,this.terrain=a,this.bySmallID=new Map,this.order=[],this.frame=null,this.stale=!1,this.spawnPhase=!0,this.focus=null,this.showEmojis=()=>!0,this.startTick=()=>null,this.pending=new Map,this.landTiles=i,this.addPlayers(e)}addPlayers(e){for(let t of e){if(this.bySmallID.has(t.smallID))continue;let e=new ht(this,t);this.bySmallID.set(t.smallID,e),this.order.push(e)}this.stale=!0}update(e,t,n,r,i=!1){this.frame=e,this.terrain=t,this.landTiles=this.startLandTiles+n,this.spawnPhase=r,this.stale=!0,i&&this.pending.clear();for(let[t,n]of Object.entries(e.miscUpdates??{})){if(n.length===0)continue;let e=P[t];if(typeof e!=`number`)continue;let r=this.pending.get(e);r===void 0?this.pending.set(e,[...n]):r.push(...n)}}sync(){let e=this.frame;if(this.stale&&e!==null){this.stale=!1;for(let t of this.order)t.current=e.players.get(t.smallID()),t.ownUnits=[];for(let t of e.units.values()){if(!t.isActive)continue;let e=this.bySmallID.get(t.ownerID);e!==void 0&&e.ownUnits.push(new K(t,this))}}}restyle(e){for(let t of e){let e=this.bySmallID.get(t.smallID);e!==void 0&&(e.info=t)}}nameOf(e){return this.frame?.names.get(e)}config(){return this._config}ticks(){return this.frame?.tick??0}myPlayer(){return this.focus}myClientID(){return this.focus?.clientID()??null}playerCardOf(e){return{card:void 0}}inSpawnPhase(){return this.spawnPhase}ticksSinceStart(){let e=this.startTick();return this.spawnPhase||e===null?0:Math.max(0,this.ticks()-e)}unit(e){let t=this.frame?.units.get(e);return t===void 0?void 0:new K(t,this)}updatesSinceLastTick(){let e={};for(let t of Object.values(P))typeof t==`number`&&(e[t]=[]);for(let[t,n]of this.pending)e[t]=n;return this.pending.clear(),e}endHudTick(){this.pending.clear()}playerViews(){return this.order}playerBySmallID(e){return this.bySmallID.get(e)}player(e){return this.order.find(t=>t.id()===e)}units(...e){this.sync();let t=this.order.flatMap(e=>e.ownUnits);return e.length===0?t:t.filter(t=>e.includes(t.type()))}numTilesWithFallout(){return this.frame?.falloutTiles??0}numLandTiles(){return this.landTiles}teamClanTag(e){let t=new Set(this.order.filter(t=>t.team()===e&&t.clanTag()!==null).map(e=>e.clanTag()));return t.size===1?[...t][0]:null}width(){return this.mapWidth}height(){return this.mapHeight}x(e){return e%this.mapWidth}y(e){return Math.floor(e/this.mapWidth)}ref(e,t){return t*this.mapWidth+e}isValidCoord(e,t){return e>=0&&t>=0&&e<this.mapWidth&&t<this.mapHeight}isLand(e){return!!(this.terrain[e]&128)}owner(e){let t=(this.frame?.tileState[e]??0)&Te;return(t===0?void 0:this.bySmallID.get(t))??{isPlayer:()=>!1}}asGameView(){return this}},_t=class{constructor(e,t,n,r){this.impacts=n,this.sink=r,this.applied=-1,this.layers=e.filter(e=>e.nukeable===!0),this.masks=this.layers.map(()=>new Uint8Array(t))}advance(e){if(this.layers.length===0)return;let t=this.firstAt(e),n=this.firstAt(e+1);this.mark(t,n),this.applied=n}seek(e){if(this.layers.length===0)return;let t=this.firstAt(e+1);this.applied>=0&&t>=this.applied?this.mark(this.applied,t):this.layers.forEach((e,n)=>{let r=this.masks[n];r.fill(0);for(let n=0;n<t;n++)for(let t of q(e,this.impacts[n]))r[t]=1;this.sink.setLayerDestroyedMask(e.id,r)}),this.applied=t}mark(e,t){for(let n=e;n<t;n++)for(let e of this.layers){let t=q(e,this.impacts[n]);t.length>0&&this.sink.markLayerTilesDestroyed(e.id,t)}}firstAt(e){let t=0,n=this.impacts.length;for(;t<n;){let r=t+n>>>1;this.impacts[r].tick<e?t=r+1:n=r}return t}};function q(e,t){return e.placement===`water`?t.water:t.land}var J=class extends S{constructor(...e){super(...e),this.gameID=``,this.status=`loading`,this.progress={phase:`fetching`,percent:0},this.error=``,this.classicFallback=!1}createRenderRoot(){return this}render(){return y`
      <div
        class="absolute inset-0 flex items-center justify-center p-4 pointer-events-none"
      >
        <div
          class="pointer-events-auto w-full max-w-sm flex flex-col items-center gap-4 p-6 rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl shadow-2xl text-center text-white"
        >
          ${this.status===`loading`?y`${Y()}
                  <h2 class="text-lg font-bold text-white">
                    ${c(`replay_viewer.loading`)}
                  </h2>`:T}
          ${this.status===`processing`?this.renderProgress():T}
          ${this.status===`error`?this.renderError():T}
          ${this.classicFallback?y`<div class="w-full flex flex-col gap-2 pt-2">
                  <o-button
                    width="block"
                    size="sm"
                    translationKey="replay_viewer.watch_classic"
                    @click=${()=>window.location.assign(o(this.gameID))}
                  ></o-button>
                </div>`:T}
        </div>
      </div>
      <div class="absolute bottom-0 right-0 p-2 hud-panel rounded-tl-lg">
        ${U()}
      </div>
    `}renderProgress(){let{phase:e,percent:t}=this.progress,n=e===`fetching`?c(`replay_viewer.processing_fetching`):c(`replay_viewer.processing_simulating`,{percent:String(Math.round(t))});return y`
      ${Y()}
      <h2 class="text-lg font-bold text-white">
        ${c(`replay_viewer.processing`)}
      </h2>
      <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          class="h-full rounded-full bg-malibu-blue shadow-malibu-blue-pill transition-[width] duration-500 ease-out"
          style=${`width: ${e===`simulating`?t:0}%`}
        ></div>
      </div>
      <p class="text-sm text-white/60 tabular-nums">${n}</p>
    `}renderError(){return y`
      <div
        class="w-14 h-14 rounded-full border border-red-500/50 bg-red-500/10 flex items-center justify-center text-2xl font-bold text-red-300"
        aria-hidden="true"
      >
        !
      </div>
      <p role="alert" class="text-sm font-medium text-red-300">${this.error}</p>
    `}};h([u()],J.prototype,`gameID`,void 0),h([u()],J.prototype,`status`,void 0),h([u({attribute:!1})],J.prototype,`progress`,void 0),h([u()],J.prototype,`error`,void 0),h([u({type:Boolean})],J.prototype,`classicFallback`,void 0),J=h([e(`replay-status`)],J);function Y(){return y`
    <div
      class="w-14 h-14 rounded-full border border-malibu-blue/40 bg-malibu-blue/10 flex items-center justify-center"
    >
      <div
        class="w-7 h-7 border-[3px] border-white/20 border-t-white rounded-full animate-spin"
      ></div>
    </div>
  `}var X=128,vt=class{constructor(e){this.base=e,this.landChange=0,this.touched=new Set,this.bytes=e.slice()}set(e,t){this.landChange+=((t&X)>>7)-((this.bytes[e]&X)>>7),this.bytes[e]=t}apply(e){if(e.changedTerrain!==null){for(let t of e.changedTerrain)this.set(t,e.terrain.get(t)),this.touched.add(t);return e.changedTerrain}let t=new Set;for(let n of this.touched){let r=e.terrain.get(n)??this.base[n];this.bytes[n]!==r&&(this.set(n,r),t.add(n))}this.touched.clear();for(let[n,r]of e.terrain)this.touched.add(n),this.bytes[n]!==r&&(this.set(n,r),t.add(n));return[...t]}},yt=1.0015,bt=[`player`];function Z(e){let t=Je();return Ae(t,e.graphicsOverrides()),t}async function xt(e,t){let n=e.base.gameStartInfo,r=new ge(n.config,!0,!1,!0);return{config:r,playback:await ze.open(e,D,{allianceDuration:r.allianceDuration(),doomsdayClockWarnTicks:r.doomsdayClockConfig().warnSeconds*10})}}var Q=class extends Error{constructor(e){super(`the replay could not be read`),this.reason=e}},$=class extends S{constructor(){super(),this.gameID=``,this.follow=null,this.status=`loading`,this.error=``,this.progress={phase:`fetching`,percent:0},this.classicFallback=!1,this.growing=!1,this.partial=!1,this.gameLength=null,this.stoppedEarly=``,this.continueModalOpen=!1,this.continuePlayers=[],this.continueInitialPlayerID=``,this.continueRequestCount=0,this.continueAbortController=null,this.record=null,this.unverified=!1,this.unverifiedNotice=!1,this.processing=null,this.base=null,this.fromStore=!1,this.applying=Promise.resolve(),this.adapter=null,this.addAppendedPlayers=null,this.restyle=null,this.hudTimer=null,this.hudBus=new oe,this.focusName=``,this.frame=0,this.tick=0,this.playing=!1,this.speed=1,this.exporting=!1,this.exportAbort=null,this.playback=null,this.appearance=null,this.drawNow=null,this.view=null,this.camera=null,this.gestures=null,this.rafId=null,this.abort=new AbortController,x(this,()=>pe(w(window,`keydown`,e=>this.onKey(e)),w(globalThis,`${a}:${ee}`,()=>this.restyle?.())))}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.open()}disconnectedCallback(){super.disconnectedCallback(),this.continueAbortController?.abort(),this.continueAbortController=null,this.abort.abort(),this.cancelExport(),this.processing?.cancel(),this.rafId!==null&&cancelAnimationFrame(this.rafId),this.hudTimer!==null&&clearInterval(this.hudTimer),this.playback?.pause(),this.view?.dispose(),this.restyle=null}async open(){this.partial=!1;let e=await L.get(this.gameID);if(this.abort.signal.aborted)return;if(e!==void 0){if(this.fromStore=!0,await this.load(e)!==`unreadable`)return;this.fromStore=!1,L.remove(this.gameID)}this.status=`processing`,this.progress={phase:`fetching`,percent:0};let t=await s(this.gameID);if(this.abort.signal.aborted)return;switch(t.kind){case`not_found`:this.fail(c(`replay_viewer.unavailable_not_found`));return;case`unreachable`:this.fail(c(`replay_viewer.unavailable_unreachable`));return;case`other_build`:{let e=await fe(this.gameID);if(this.abort.signal.aborted)return;if(e!==null){window.location.assign(e);return}this.fail(c(`replay_viewer.unavailable_other_build`));return}}let n=t.record;this.record=n,this.gameLength=n.info.num_turns,this.unverified=!p(n),this.unverifiedNotice=this.unverified,this.progress={phase:`simulating`,percent:0},this.processing=lt(n,{onProgress:e=>{this.progress={phase:`simulating`,percent:e}},onStart:e=>{this.base=e},onAppend:e=>this.receive(e),onDone:()=>{this.processing=null,this.receive(`done`)},onError:(e,t)=>{this.processing=null,console.error(`replay viewer: processing failed:`,e),this.stopProcessing(c(t?`replay_viewer.unavailable_desync`:`replay_viewer.unavailable_failed`))}})}receive(e){this.applying=this.applying.then(async()=>{if(this.abort.signal.aborted||this.status===`error`)return;if(e!==`done`){if(this.playback===null){let t={base:this.base,append:e};if(await this.load(t)!==`ready`)return}else try{this.playback.append(e),this.addAppendedPlayers?.()}catch(e){this.reportError(e);return}}let t=e===`done`;this.growing=!t,this.playback!==null&&(this.playback.live=!t,t&&!this.unverified&&this.store(this.playback)),this.requestUpdate()})}stopProcessing(e){this.applying=this.applying.then(()=>{this.abort.signal.aborted||this.status===`error`||(this.playback===null||this.status!==`ready`?this.fail(e):(this.growing=!1,this.partial=!0,this.playback.live=!1,this.stoppedEarly=e))})}store(e){return L.put(this.gameID,e.data())}fail(e){this.growing=!1,this.playback!==null&&(this.playback.live=!1),this.playback?.pause(),this.playing=!1,this.status=`error`,this.error=e,this.classicFallback=!0,this.processing?.cancel(),this.processing=null}async load(e){this.status=`loading`,this.classicFallback=!1,this.error=``;try{await this.start(e)}catch(e){return this.fromStore&&e instanceof Q?(console.warn(`replay viewer: stored replay unreadable:`,e.reason),`unreadable`):(this.reportError(e),`failed`)}return this.error===``?(this.status=`ready`,`ready`):`failed`}reportError(e,t=!1){console.error(`replay viewer:`,e),t&&this.fromStore&&L.remove(this.gameID),this.fail(c(`replay_viewer.load_failed`))}async start(e){let t=new r,{config:n,playback:i}=await xt(e,t).catch(e=>{throw new Q(e)});if(this.abort.signal.aborted)return;let a=i.header,o=a.gameStartInfo,[s]=await Promise.all([te(o.config.gameMap,o.config.gameMapSize),M()]);if(this.abort.signal.aborted)return;let c=s.gameMap;if(c.width()!==a.mapWidth||c.height()!==a.mapHeight)throw new Q(Error(`map ${o.config.gameMap} is ${c.width()}x${c.height()}, the replay ${a.mapWidth}x${a.mapHeight}`));let l=new mt(a.players,o,t,i.frameBuilder);this.appearance=l;let u=new vt(Ye(c)),d=new gt(l.palette.players,n,a.mapWidth,a.mapHeight,a.numLandTiles,u.bytes);this.adapter=d;let f=()=>t.emojis();if(d.showEmojis=f,d.startTick=()=>a.spawnPhaseEnd?.startTick??null,i.frameBuilder.showEmojis=f,await this.updateComplete,this.abort.signal.aborted)return;let p=this.querySelector(`canvas`),{view:m,draw:h}=this.createRenderer(p,a,u,l.palette,n,t);new ve(m,s,t,o.config.gameMap,o.config.gameMapSize,re,this.abort.signal).init();let g=document.getElementById(`game-settings`);if(g!==null){let e=s.layers??[],t=(e,t)=>m.setLayerVisible(e,t),n=(e,t)=>m.setLayerAlpha(e,t);g.mapLayers=e,g.onLayerVisibilityChange=t,g.onLayerAlphaChange=n,this.abort.signal.addEventListener(`abort`,()=>{g.mapLayers===e&&(g.mapLayers=[]),g.onLayerVisibilityChange===t&&(g.onLayerVisibilityChange=null),g.onLayerAlphaChange===n&&(g.onLayerAlphaChange=null)})}l.attach(m),this.view=m,this.addAppendedPlayers=()=>l.addAppended(d),this.restyle=()=>{be(m.getSettings(),Z(t)),m.rebuildTerrain(),l.restyle(d)};let _=new He(a.mapWidth,a.mapHeight);_.fit(p.clientWidth,p.clientHeight),this.camera=_,this.gestures=new Ke(_);let v=new _t(s.layers??[],a.mapWidth*a.mapHeight,a.nukeImpacts,m);if(this.bindPlayback(i,m,u,v,d),this.playback=i,m.onContextRestored=()=>{l.attach(m),i.refresh()},await i.seek(0),this.abort.signal.aborted)return;let y=null;this.drawNow=()=>{m.flushTileDrip(),m.setCameraState(_.x,_.y,_.zoom*F()),h(performance.now())};let b=e=>{_.step(y===null?0:e-y),y=e,this.exporting||(i.tick(e),m.setCameraState(_.x,_.y,_.zoom*F()),h(e)),this.rafId=requestAnimationFrame(b)};this.rafId=requestAnimationFrame(b),this.attachHud(d,p,_,m,s.nations.length,o.visibleAt)}bindPlayback(e,t,n,r,i){let a=e.header.mapWidth;e.onFrame=(e,o,s)=>{let c=n.apply(s);if(c.length>0){let{rects:e,bytes:r}=Fe(c,a,e=>n.bytes[e]);t.applyTerrainRects(e,r)}o?r.seek(e.tick):r.advance(e.tick),Me(t,e),o&&t.updateNames(e.names,e.players,!0,e.playerStatus),o&&this.querySelector(`player-stats`)?.seeked(),this.tick=e.tick,i.update(s,n.bytes,n.landChange,e.inSpawnPhase,o)},e.onChange=()=>{this.frame=e.frame,this.playing=e.playing,this.speed=e.speed},e.onError=(e,t)=>this.reportError(e,t)}createRenderer(e,t,n,r,i,a){let o=null,s;try{s=new Se(e,{mapWidth:t.mapWidth,mapHeight:t.mapHeight,unitTypes:[...Oe],players:[],maxPlayers:1024},()=>n.bytes.slice(),r.palette,i,Z(a),e=>(o=e,0),()=>{o=null})}catch(e){throw e instanceof Ee&&De(e.glStatus),e}return{view:s,draw:e=>{let t=o;o=null,t?.(e)}}}attachHud(e,t,n,r,a,o){new _e(this.hudBus,r).init(),this.hudBus.on(xe,e=>{(!this.exporting||e.paused)&&(e.paused?this.playback?.pause():this.playback?.play())});let s=this.querySelector(`settings-modal`);s!==null&&(s.eventBus=this.hudBus,s.gameConfig=e.config().gameConfig(),s.mapNationCount=a,s.visibleAt=o,s.init());let c={screenToWorldCoordinates:(e,r)=>{let i=t.getBoundingClientRect(),a=n.worldAt(e-i.left,r-i.top,i.width,i.height);return new E(Math.floor(a.x),Math.floor(a.y))}};e.focus=he(e.playerViews(),this.follow,e=>e.type()===i.Human),this.focusName=e.focus?.displayName()??``;let l=this.follow!==null&&e.focus?.clientID()===this.follow,u=()=>{if(!l)return;let t=e.focus?.nameLocation();t!==void 0&&(l=!1,n.goTo(t.x,t.y))};this.hudBus.on(N,t=>{let r=e.player(t.player.id());if(r===void 0)return;l=!1,e.focus=r,this.focusName=r.displayName();let i=r.nameLocation();i!==void 0&&n.goTo(i.x,i.y)});let d=this.querySelector(`events-display`);d!==null&&(d.game=e.asGameView(),d.eventBus=this.hudBus,d.init());let f=this.querySelector(`player-info-overlay`);f!==null&&(f.game=e.asGameView(),f.eventBus=this.hudBus,f.transform=c,f.init()),u(),this.hudTimer=window.setInterval(()=>{u(),this.querySelector(`player-stats`)?.refresh(),f?.tick(),d?.tick(),e.endHudTick()},1e3)}onKey(e){if(this.continueModalOpen||this.settingsOpen())return;if(e.key===`Escape`&&this.exporting){e.preventDefault(),this.cancelExport();return}let t=this.playback;if(t===null||this.status!==`ready`||this.exporting)return;let n=e.target;(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement)&&n.closest(`replay-controls`)===null||(e.code===`Space`?(e.preventDefault(),this.togglePlay()):e.code===`ArrowRight`?(e.preventDefault(),t.seek(t.frame+(e.shiftKey?100:1))):e.code===`ArrowLeft`&&(e.preventDefault(),t.seek(t.frame-(e.shiftKey?100:1))))}settingsOpen(){if(this.querySelector(`settings-modal`)?.open)return!0;let e=document.getElementById(`game-settings`);return e?.isOpen?.()===!0||e?.isGraphicsPanelOpen?.()===!0}onPointerDown(e){if(this.exporting)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId);let n=t.getBoundingClientRect();this.gestures?.down(e.pointerId,e.clientX-n.left,e.clientY-n.top)}onPointerMove(e){if(this.exporting)return;let t=this.gestures;this.status===`ready`&&t?.active===!1&&this.hudBus.emit(new k(e.clientX,e.clientY));let n=e.currentTarget.getBoundingClientRect();t?.move(e.pointerId,e.clientX-n.left,e.clientY-n.top,n.width,n.height)}onPointerUp(e){this.gestures?.up(e.pointerId)}onWheel(e){if(e.preventDefault(),this.exporting)return;let t=e.currentTarget.getBoundingClientRect();this.camera?.zoomAt(e.clientX-t.left,e.clientY-t.top,yt**+-e.deltaY,t.width,t.height)}onDoubleClick(e){if(this.exporting)return;let t=e.currentTarget;this.camera?.fit(t.clientWidth,t.clientHeight)}togglePlay(){let e=this.playback;e===null||this.exporting||(e.playing?e.pause():e.play())}openMenu(){this.exporting||this.hudBus.emit(new ye(!0,!0,!this.playing))}cancelExport(){this.exportAbort!==null&&(this.exportAbort.abort(),this.exportAbort=null)}async exportReplay(e){let n=this.playback;if(n===null||this.exporting)return;if(this.growing||this.partial){t(c(`replay_viewer.export_incomplete`),`red`);return}this.exporting=!0;let r=new AbortController;this.exportAbort=r;let i=w(this.abort.signal,`abort`,()=>r.abort(),{once:!0});(e===`mp4`||e===`webm`)&&t(c(`replay_viewer.export_tab_warning`),`green`,5e3);let a=this.tick;try{let t,i;switch(e){case`png`:{let e=this.querySelector(`canvas`);if(e===null)throw Error(`missing replay canvas`);t=await Re(e,()=>this.drawNow?.());break}case`mp4`:case`webm`:{let a=this.querySelector(`canvas`);if(a===null)throw Error(`missing replay canvas`);let o=n.playing,s=Math.max(0,n.frame);n.pause();try{let o=e===`mp4`,s=await Ve({canvas:a,totalFrames:n.totalFrames,maxFrames:o?null:120,fps:o?10:30,preferredFormat:o?`mp4`:`webm`,signal:r.signal,seekAndDraw:async e=>{if(await n.seek(e),n.frame!==e)throw Error(`failed to seek to frame ${e} (at ${n.frame})`);this.view?.flushTileDrip(),this.drawNow?.()}});t=s.blob,i=s.ext}finally{this.abort.signal.aborted||(await n.seek(s),this.drawNow?.(),o&&!this.settingsOpen()&&!this.continueModalOpen&&n.play())}break}case`json`:t=await Ge(this.gameID,n.data());break;case`csv`:t=await Ue(n.data(),D,{players:this.appearance?.palette.players??n.header.players,signal:r.signal})}!this.abort.signal.aborted&&!r.signal.aborted&&Be(t,Le(this.gameID,e,a,i))}catch(e){if(this.abort.signal.aborted||r.signal.aborted)return;console.error(`replay viewer: export failed:`,e),t(c(`replay_viewer.export_failed`),`red`)}finally{i(),this.exportAbort===r&&(this.exportAbort=null),this.exporting=!1}}openContinueModal(){if(this.exporting)return;let e=this.playback;e!==null&&e.playing&&e.pause();let t=this.adapter,n=[];if(t){t.sync();let e=t.inSpawnPhase(),r=t.numLandTiles();n=t.playerViews().filter(t=>(e||t.isAlive())&&t.type()!==i.Bot).map(e=>{let t=e.numTilesOwned(),n=r>0?t/r*100:0;return{id:e.id(),name:e.displayName()||e.name(),smallID:e.smallID(),flag:e.flag(),troops:e.troops(),tiles:t,controlPercent:n}})}this.continuePlayers=n;let r=t?.focus?.id();this.continueInitialPlayerID=n.find(e=>e.id===r)?.id??n[0]?.id??``,this.continueAbortController?.abort(),this.continueAbortController=null,this.continueRequestCount++,this.continueModalOpen=!0}closeContinueModal(){this.continueAbortController?.abort(),this.continueAbortController=null,this.continueRequestCount++,this.continueModalOpen=!1}async handleContinueGame(e){let t=new AbortController;this.continueAbortController=t;let n=this.continueRequestCount,r=this.querySelector(`continue-game-modal`);r?.setLoading(!0);try{let i=this.record;if(!i){let e=await s(this.gameID);if(this.continueRequestCount!==n)return;if(e.kind===`record`)this.record=e.record,i=e.record;else{r?.setLoading(!1,c(`replay_viewer.unavailable_failed`));return}}let a=f(),{snapshot:o,gameStartInfo:l}=await ut(i,this.tick,e.detail.playerID,a,e.detail.difficulty,void 0,t.signal);if(this.continueRequestCount!==n)return;let u=new CustomEvent(`join-lobby`,{detail:{gameID:l.gameID,gameStartInfo:l,source:`singleplayer`,snapshot:o},bubbles:!0,composed:!0,cancelable:!0});if(document.dispatchEvent(u),u.defaultPrevented){r?.setLoading(!1,c(`replay_viewer.continue_failed`));return}this.closeContinueModal(),this.remove()}catch(e){if(this.continueRequestCount!==n)return;console.error(`replay viewer: continue game failed:`,e),r?.setLoading(!1,c(`replay_viewer.continue_failed`))}}render(){let e=this.playback?.totalFrames??0;return y`
      <!-- Stays below the game's modals (z-[9999] and up) like the game
        does, so the settings menu shows on top. -->
      <div class="fixed inset-0 z-[9000] bg-black text-white select-none">
        <canvas class="absolute inset-0 w-full h-full"></canvas>
        <div
          class="absolute inset-0 touch-none cursor-grab active:cursor-grabbing"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerUp}
          @wheel=${this.onWheel}
          @dblclick=${this.onDoubleClick}
        ></div>
        <!-- Top HUD: matches index.html so the info card centers at top on lg+
          and shifts/narrows to clear the leaderboard instead of covering it. -->
        <div
          class="contents lg:fixed lg:top-0 lg:inset-x-0 lg:z-[1] lg:grid lg:grid-cols-[minmax(max-content,1fr)_minmax(0,max-content)_minmax(max-content,1fr)] lg:items-start lg:pointer-events-none"
        >
          ${this.status===`ready`?this.renderStats():T}
          <player-info-overlay
            class="lg:col-start-2 lg:min-w-0"
          ></player-info-overlay>
        </div>
        ${this.status===`ready`&&this.stoppedEarly!==``?this.renderStoppedEarly(e):T}
        ${this.status===`ready`&&this.stoppedEarly===``&&this.unverifiedNotice?this.renderUnverified():T}
        <!-- Always in the DOM, like the overlay: attachHud wires it up while
          the replay is still loading. Its content is w-96 from 1200px up,
          so it widens with it there instead of spilling off the right. -->
        <events-display
          class="absolute right-3 bottom-20 w-80 max-w-[40vw] min-[1200px]:w-96 ${this.status===`ready`?``:`hidden`}"
        ></events-display>
        ${this.status===`ready`?y`<replay-controls
                .frame=${this.frame}
                .tick=${this.tick}
                .loaded=${e}
                .total=${ot(e,this.gameLength,this.growing)}
                .playing=${this.playing}
                .speed=${this.speed}
                .exporting=${this.exporting}
                .canContinue=${!this.exporting}
                @replay-toggle-play=${()=>this.togglePlay()}
                @replay-seek=${e=>{this.exporting||this.playback?.seek(e.detail)}}
                @replay-speed=${e=>{this.exporting||this.playback?.setSpeed(e.detail)}}
                @replay-export=${e=>void this.exportReplay(e.detail)}
                @replay-cancel-export=${()=>this.cancelExport()}
                @replay-menu=${()=>this.openMenu()}
                @replay-continue=${()=>this.openContinueModal()}
              ></replay-controls>`:y`<replay-status
                .gameID=${this.gameID}
                .status=${this.status}
                .progress=${this.progress}
                .error=${this.error}
                .classicFallback=${this.classicFallback}
              ></replay-status>`}
        <settings-modal></settings-modal>
        <continue-game-modal
          .open=${this.continueModalOpen}
          .tick=${this.tick}
          .players=${this.continuePlayers}
          .initialPlayerID=${this.continueInitialPlayerID}
          @close=${()=>this.closeContinueModal()}
          @continue=${e=>void this.handleContinueGame(e)}
        ></continue-game-modal>
      </div>
    `}renderStoppedEarly(e){let t=this.tick+(e-1-this.frame);return y`
      <div
        class="absolute top-3 left-1/2 -translate-x-1/2 z-[2] w-[min(28rem,calc(100vw-2rem))] flex items-start gap-3 p-3 rounded-xl border border-red-500/40 bg-black/75 backdrop-blur-sm text-sm"
      >
        <div class="flex-1 flex flex-col gap-2">
          <p role="alert" class="font-medium text-red-300">
            ${this.stoppedEarly}
          </p>
          <p class="text-white/70">
            ${c(`replay_viewer.partial`,{time:V(t)})}
          </p>
          <o-button
            width="block"
            size="sm"
            translationKey="replay_viewer.watch_classic"
            @click=${()=>window.location.assign(o(this.gameID))}
          ></o-button>
        </div>
        <button
          class="px-1 text-lg leading-none text-white/60 hover:text-white cursor-pointer"
          aria-label=${c(`common.close`)}
          @click=${()=>this.stoppedEarly=``}
        >
          ×
        </button>
      </div>
    `}renderUnverified(){return y`
      <div
        class="absolute top-3 left-1/2 -translate-x-1/2 z-[2] w-[min(28rem,calc(100vw-2rem))] flex items-start gap-3 p-3 rounded-xl border border-amber-400/40 bg-black/75 backdrop-blur-sm text-sm"
      >
        <p role="status" class="flex-1 text-amber-200">
          ${c(`replay_viewer.unverified`)}
        </p>
        <button
          class="px-1 text-lg leading-none text-white/60 hover:text-white cursor-pointer"
          aria-label=${c(`common.close`)}
          @click=${()=>this.unverifiedNotice=!1}
        >
          ×
        </button>
      </div>
    `}renderStats(){let e=c(`leaderboard.settings`),t=()=>this.querySelector(`column-picker`);return y`
      <aside
        class="max-lg:absolute max-lg:top-0 max-lg:left-0 lg:col-start-1 lg:justify-self-start lg:pointer-events-auto flex flex-col gap-2 max-h-[calc(100vh-80px)] overflow-y-auto p-2 hud-panel rounded-br-lg text-white max-[400px]:w-full max-[400px]:rounded-none"
        @columns-menu=${e=>t()?.toggleAt(e.detail.x,e.detail.y,e.detail.header)}
        @columns-changed=${()=>this.querySelector(`player-stats`)?.refresh()}
      >
        <div class="flex justify-end">
          <button
            type="button"
            class="${we} aria-expanded:bg-white/15 aria-expanded:text-white"
            data-column-menu-button
            aria-haspopup="dialog"
            aria-expanded="false"
            aria-label=${e}
            title=${e}
            @mousedown=${e=>e.preventDefault()}
            @click=${e=>t()?.openFrom(e.currentTarget)}
            @keydown=${O}
            @keyup=${O}
          >
            <of-icon name="columns" size="20"></of-icon>
          </button>
        </div>
        <column-picker class="hidden" .tables=${bt}></column-picker>
        <player-stats
          class="block min-w-0"
          .game=${this.adapter?.asGameView()??null}
          .visible=${!0}
          .speed=${this.speed}
          .eventBus=${this.hudBus}
        ></player-stats>
        ${this.focusName===``?T:y`<span class="text-xs text-white/70"
                >${c(`replay_viewer.following`,{name:this.focusName})}</span
              >`}
      </aside>
    `}};h([u()],$.prototype,`gameID`,void 0),h([u({attribute:!1})],$.prototype,`follow`,void 0),h([_()],$.prototype,`status`,void 0),h([_()],$.prototype,`error`,void 0),h([_()],$.prototype,`progress`,void 0),h([_()],$.prototype,`classicFallback`,void 0),h([_()],$.prototype,`growing`,void 0),h([_()],$.prototype,`gameLength`,void 0),h([_()],$.prototype,`stoppedEarly`,void 0),h([_()],$.prototype,`continueModalOpen`,void 0),h([_()],$.prototype,`continuePlayers`,void 0),h([_()],$.prototype,`continueInitialPlayerID`,void 0),h([_()],$.prototype,`unverifiedNotice`,void 0),h([_()],$.prototype,`focusName`,void 0),h([_()],$.prototype,`frame`,void 0),h([_()],$.prototype,`tick`,void 0),h([_()],$.prototype,`playing`,void 0),h([_()],$.prototype,`speed`,void 0),h([_()],$.prototype,`exporting`,void 0),$=h([e(`replay-viewer`)],$);export{$ as ReplayViewer};