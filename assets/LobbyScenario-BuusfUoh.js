const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WorkerClient-Da838M4f.js","./rolldown-runtime-DRW34idl.js","./index-BP5UytV8.js","./vendor-BC4nIBJN.js","./index-DBSXVz3X.css"])))=>i.map(i=>d[i]);
import{$s as e,A as t,Ci as n,D as r,Du as i,Kl as a,O as o,Qs as s,Ro as c,Si as l,Xa as u,Ys as d,Zs as f,ac as p,au as m,cl as h,ec as g,iu as _,jl as v,nc as y,qs as b,ru as x}from"./index-BP5UytV8.js";import{a as S,i as C,o as w,r as T}from"./SteamLogo-46qwshwC.js";import{a as E,i as D,n as O,t as k}from"./ScenarioBundle-dZPbtOr1.js";import{o as A}from"./ScenariosApi-C9pTg9vj.js";import{o as j}from"./ScenarioPicker-BNIPLQU4.js";function M(){return`${v()}#modal=scenario-editor`}function N(){let e=new URL(M(),window.location.href),t=window.location;e.origin===t.origin&&e.pathname===t.pathname&&e.search===t.search?(history.replaceState(null,``,e.href),t.reload()):t.href=e.href}var P=``,F=`inline-flex items-center gap-1 whitespace-nowrap rounded-sm font-bold underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer`,I=.5,L=class extends g{createRenderRoot(){return this}constructor(){super(),this.placement=`lobby_map`,this.scenarioId=``,this.kind=`map`,this.author=void 0,this.link=!0,this.userMe=!1,this.resolved=!1,this.settings=new i,this.impressionKey=null,this.watching=null,this.seen=null,this.confirming=null,this.onUserMe=e=>{this.userMe=e.detail,this.resolved=!0},this.onScenarioLoaded=()=>this.requestUpdate(),this.openEditor=async()=>{if(this.placement===`end_screen`){this.track(`editor_cta_click`),N();return}if(this.confirming!==null)return;let e=new AbortController;this.confirming=e;let t;try{t=await b(a(`make_your_own.leave_confirm`),void 0,e.signal)}finally{this.confirming=null}t&&this.isConnected&&(this.track(`editor_cta_click`),window.showPage===void 0?window.location.hash=`#modal=scenario-editor`:window.showPage(`page-scenario-editor`))},m(this,()=>{let e=c();return e!==null&&(this.userMe=e.response,this.resolved=!0),this.requestUpdate(),x(_(document,`userMeResponse`,this.onUserMe),()=>this.stopSeen(),()=>this.confirming?.abort())})}variant(){return C(this.userMe,this.settings)}track(e){h().track({event:e,placement:this.placement,variant:this.variant()})}knownAuthor(){if(this.author!==void 0)return this.author;if(this.scenarioId===``)return null;if(n(this.scenarioId,this.onScenarioLoaded)!==void 0)return l(this.scenarioId)??null}updated(){let e=this.querySelector(`[data-make-your-own]`);if(!this.link||!this.resolved||this.variant()===`hidden`||e===null){this.stopSeen();return}let t=`${this.placement}:${this.scenarioId}`;this.impressionKey!==t&&(this.watching?.key!==t||this.watching.credit!==e)&&(this.stopSeen(),typeof IntersectionObserver<`u`&&(this.watching={key:t,credit:e},this.seen=new IntersectionObserver(e=>{e.some(e=>e.intersectionRatio>=I&&e.boundingClientRect.width>0&&e.boundingClientRect.height>0)&&(this.stopSeen(),this.impressionKey=t,this.track(`editor_cta_impression`))},{threshold:I}),this.seen.observe(e)))}stopSeen(){this.seen?.disconnect(),this.seen=null,this.watching=null}renderMade(e){let t=e!==null&&e.trim()!==``,n=a(S(this.kind,t?e:void 0),{author:P}),r=w(n,P);return p`<span data-cta-made
      >${!t||r===null?n:p`${r[0]}${this.renderName(e)}${r[1]}`}</span
    >`}renderName(e){return t(e,`font-bold text-white`)}renderLink(e){let t=p`${a(`make_your_own.link`)}<span
        aria-hidden="true"
        >›</span
      >`;if(e===`open_editor`)return p`<button
        type="button"
        data-cta-trigger
        data-cta-variant=${e}
        class="${F} text-[var(--color-aquarius)]"
        @click=${()=>void this.openEditor()}
      >
        <svg
          class="size-3.5 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z"
          />
        </svg>
        ${t}
      </button>`;let n=`make_your_own_${this.placement}`,i=e===`web_access`?o(n):r(n);return p`<a
      href=${i}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-trigger
      data-cta-variant=${e}
      title=${e===`web_access`?a(`make_your_own.open_on_steam`):y}
      class="${F} text-steam-green"
      @click=${()=>this.track(`editor_cta_click`)}
    >
      ${T()}${t}
    </a>`}render(){if(!this.resolved)return y;let e=this.variant();if(e===`hidden`)return y;let t=this.knownAuthor();return t===void 0?y:p`<p
      class="m-0 text-xs leading-snug text-white/60 text-pretty"
      data-make-your-own
    >
      ${this.renderMade(t)}
      ${this.link?this.renderLink(e):y}
    </p>`}};d([s({type:String})],L.prototype,`placement`,void 0),d([s({type:String})],L.prototype,`scenarioId`,void 0),d([s({type:String})],L.prototype,`kind`,void 0),d([s({attribute:!1})],L.prototype,`author`,void 0),d([s({type:Boolean})],L.prototype,`link`,void 0),d([f()],L.prototype,`userMe`,void 0),d([f()],L.prototype,`resolved`,void 0),L=d([e(`make-your-own-cta`)],L);var R=class extends Error{constructor(e,t){super(t),this.problem=e}},z={current:null},B={current:null};function V(e){return`${e.id}:${e.version}:${e.hash}`}function H(e,t=!1){return W(z,e,t,J)}function U(e,t=!1){return W(B,e,t,Y)}function W(e,t,n,r){let i=V(t);return e.current?.key===i&&!(n&&e.current.failed)?e.current.load:q(e,i,r(t))}function G(e,t){q(z,V(e),X(t,`scenario ${e.id} v${e.version}`))}function K(e,t){q(B,V(e),Promise.resolve(t))}function q(e,t,n){let r={key:t,load:n,failed:!1};return e.current=r,r.load.catch(()=>{r.failed=!0}),r.load}async function J({id:e,version:t,hash:n}){let r=`scenario ${e} v${t}`,i=await A(e,t);if(typeof i==`string`)throw new R(i,`${r}: download failed`);let a;try{a=await E(i,n)}catch(e){throw new R(e instanceof k?e.problem:`malformed`,`${r}: ${String(e)}`)}return X(a,r)}async function Y({id:e,version:t,hash:n}){let r=`map ${e} v${t}`,i=await A(e,t);if(typeof i==`string`)throw new R(i,`${r}: download failed`);try{return await D(i,n)}catch(e){throw new R(e instanceof k?e.problem:`malformed`,`${r}: ${String(e)}`)}}async function X(e,t){let{readSnapshotHeader:n,UnreadableSnapshotError:r}=await u(async()=>{let{readSnapshotHeader:e,UnreadableSnapshotError:t}=await import(`./WorkerClient-Da838M4f.js`).then(e=>e.r);return{readSnapshotHeader:e,UnreadableSnapshotError:t}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),i;try{i=await n(e.snapshot)}catch(e){throw e instanceof r?new R(`format`,`${t}: this build can't read its snapshot: ${String(e)}`):e}try{O(e.header,i)}catch(e){throw e instanceof k?new R(e.problem,`${t}: ${e.message}`):e}return{bundle:e,gameConfig:i.gameConfig}}function Z(e){return e instanceof R?j(e.problem):`scenario_picker.error.start_failed`}function Q(e,t){return{...e,config:{...t,gameType:e.config.gameType}}}export{G as a,K as i,H as n,Q as o,Z as r,U as t};