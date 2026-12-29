const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CosmeticRenderCanvas-Dzv-UHlb.js","./index-BP5UytV8.js","./rolldown-runtime-DRW34idl.js","./vendor-BC4nIBJN.js","./index-DBSXVz3X.css","./loadPreviewMap-Dbxy9Ycu.js","./PlayerPalette-T7TtXm_f.js","./render-settings-DGBCHn5e.js","./RenderSettings-CIuiuZ8e.js","./WebGLFrameBuilder-ACSTJrMu.js"])))=>i.map(i=>d[i]);
import{$s as e,C as t,Co as n,Kl as r,Qs as i,Xa as a,Ya as o,Ys as s,Zs as c,_o as l,ac as u,au as d,bo as f,ec as p,iu as m,nc as h,wo as g,xo as _}from"./index-BP5UytV8.js";import{t as v}from"./TeamPattern-CPjjm1Mw.js";var y=[{name:`Red`,hex:`#eb3333`},{name:`Blue`,hex:`#2962ff`},{name:`Teal`,hex:`#06b6d4`},{name:`Purple`,hex:`#9234ea`},{name:`Yellow`,hex:`#e7b008`},{name:`Orange`,hex:`#ff7f0e`},{name:`Green`,hex:`#41be52`}],b=`default`,x=class extends p{createRenderRoot(){return this}constructor(){super(),this.resolved=null,this.selectedPrimary=b,this.selectedSecondary=b,this.skinPalette=null,this.teamSelected=!1,this.onKeyDown=e=>{e.key===`Escape`&&this.resolved&&(e.stopImmediatePropagation(),e.preventDefault(),this.close())},d(this,()=>m(window,`keydown`,this.onKeyDown,{capture:!0}))}connectedCallback(){super.connectedCallback(),a(()=>import(`./CosmeticRenderCanvas-Dzv-UHlb.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url).catch(e=>console.warn(`Failed to load the cosmetic preview:`,e))}skinPalettes(){if(!this.resolved)return[];if(this.resolved.type===`skin`)return[{name:b,label:r(`territory_patterns.pattern.default`),primaryColor:b,secondaryColor:b}];if(this.resolved.type!==`pattern`)return[];let e=this.resolved.cosmetic,t=l(),n=[],i=new Set;if(this.resolved.colorPalette&&(n.push(this.resolved.colorPalette),i.add(this.resolved.colorPalette.name)),e?.colorPalettes&&t?.colorPalettes)for(let r of e.colorPalettes){if(r.isArchived||i.has(r.name))continue;let e=t.colorPalettes[r.name];e&&(n.push(e),i.add(r.name))}return n.map(e=>({name:e.name,label:o(`territory_patterns.color_palette`,e.name),primaryColor:e.primaryColor,secondaryColor:e.secondaryColor}))}teamSkin(){if(this.resolved?.type!==`pattern`||!this.skinPalette)return null;let e=this.resolved.cosmetic;return e?v({name:e.name,patternData:e.pattern,colorPalette:this.skinPalette}):null}teamPalettes(){if(!this.resolved)return[];let e=this.resolved.type===`pattern`;if(!e&&this.resolved.type!==`skin`)return[];let n=this.teamSkin()?.colorPalette?.secondaryColor;return y.map(i=>({name:i.name,label:r(`team_colors.${i.name.toLowerCase()}`),primaryColor:i.hex,secondaryColor:e?n??t(i.hex).darken(.125).toHex():i.hex}))}updated(e){if(super.updated(e),e.has(`resolved`)&&this.resolved){let e=this.skinPalettes()[0];this.selectedPrimary=e?.primaryColor??b,this.selectedSecondary=e?.secondaryColor??b,this.skinPalette=this.resolved.type===`pattern`?e??null:null,this.teamSelected=!1}}selectPalette(e,t){this.selectedPrimary=e.primaryColor,this.selectedSecondary=e.secondaryColor,this.teamSelected=!t,t&&this.resolved?.type===`pattern`&&(this.skinPalette=e)}get canvasEl(){return this.querySelector(`cosmetic-render-canvas`)}close(){this.resolved=null,this.dispatchEvent(new CustomEvent(`close-preview`,{bubbles:!0}))}customColors(){return this.resolved?this.resolved.type===`skin`?this.selectedPrimary===b?null:[this.selectedPrimary]:this.resolved.type===`pattern`?this.selectedPrimary===b||this.selectedSecondary===b?null:[this.selectedPrimary,this.selectedSecondary]:null:null}renderSwatch(e,t){let n=this.selectedPrimary===e.primaryColor&&this.selectedSecondary===e.secondaryColor,r=n?`ring-2 ring-cyan-400 ring-offset-2 ring-offset-zinc-900 border-white`:``;if(e.primaryColor===b)return u`<button
        type="button"
        title=${e.label}
        aria-label=${e.label}
        aria-pressed=${n?`true`:`false`}
        class="group relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer ${n?`${r} bg-white/25 text-white shadow-sm`:`border-white/30 bg-white/10 text-white/70 hover:bg-white/20 hover:text-white`}"
        @click=${()=>this.selectPalette(e,t)}
      >
        <svg
          class="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>`;let i=e.primaryColor!==e.secondaryColor;return u`<button
      type="button"
      title=${e.label}
      aria-label=${e.label}
      aria-pressed=${n?`true`:`false`}
      class="group relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/40 overflow-hidden transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer ${r}"
      @click=${()=>this.selectPalette(e,t)}
    >
      <div
        class="w-full h-full"
        style=${i?`background-image: linear-gradient(135deg, ${e.primaryColor} 0 calc(50% - 0.5px), rgba(255,255,255,0.55) calc(50% - 0.5px) calc(50% + 0.5px), ${e.secondaryColor} calc(50% + 0.5px) 100%);`:`background-color: ${e.primaryColor};`}
      ></div>
    </button>`}renderPaletteGroup(e,t,n){return t.length===0?h:u`<div class="flex items-center gap-2.5">
      <span class="font-bold text-white/70 whitespace-nowrap"
        >${r(e)}</span
      >
      <div class="flex items-center gap-2.5 p-1.5">
        ${t.map(e=>this.renderSwatch(e,n))}
      </div>
    </div>`}render(){if(!this.resolved)return h;let e=_(this.resolved),t=g(this.resolved),i=this.skinPalettes(),a=this.teamPalettes(),o=i.length+a.length>1,s=this.resolved.cosmetic,c=s?.artist,l=f(s?.aiDisclosed,c);return u`<div
      data-cosmetic-preview-modal
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      @click=${e=>{e.target===e.currentTarget&&this.close()}}
    >
      <div
        class="relative flex flex-col w-full max-w-3xl h-[600px] max-h-[85vh] rounded-2xl bg-zinc-900 border border-white/15 shadow-2xl overflow-hidden"
      >
        <!-- Header -->
        <div
          class="flex items-center justify-between gap-4 px-6 py-3 border-b border-white/10 bg-zinc-900/90"
        >
          <div class="flex items-center gap-3 min-w-0">
            <h2 class="text-lg font-bold text-white tracking-wide truncate">
              ${e}
            </h2>
            <span
              class="rounded-full px-2.5 py-0.5 text-xs font-black uppercase tracking-wider border ${n(this.resolved)}"
            >
              ${t}
            </span>
            ${c||l?u`<div class="flex min-w-0 flex-col items-start gap-y-0.5">
                    ${c?u`<span
                            class="truncate text-xs text-white/60 max-w-full"
                          >
                            ${r(`cosmetics.artist_label`)}
                            <span class="text-white/90 font-medium"
                              >${c}</span
                            >
                          </span>`:h}
                    ${l?u`<span
                            class="truncate text-xs text-white/60 max-w-full"
                          >
                            ${r(l)}
                          </span>`:h}
                  </div>`:h}
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <div
              class="flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/10"
            >
              <button
                type="button"
                aria-label=${r(`user_setting.zoom_out`)}
                title=${r(`user_setting.zoom_out`)}
                class="flex h-7 w-7 items-center justify-center rounded-md text-white/80 hover:bg-white/15 hover:text-white transition active:scale-90 cursor-pointer text-sm font-bold"
                @click=${()=>this.canvasEl?.zoomOut()}
              >
                −
              </button>
              <button
                type="button"
                aria-label=${r(`user_setting.zoom_in`)}
                title=${r(`user_setting.zoom_in`)}
                class="flex h-7 w-7 items-center justify-center rounded-md text-white/80 hover:bg-white/15 hover:text-white transition active:scale-90 cursor-pointer text-sm font-bold"
                @click=${()=>this.canvasEl?.zoomIn()}
              >
                +
              </button>
            </div>
            <button
              type="button"
              aria-label=${r(`common.close`)}
              title=${r(`common.close`)}
              class="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/15 hover:text-white transition-colors"
              @click=${()=>this.close()}
            >
              ✕
            </button>
          </div>
        </div>

        <!-- WebGL Canvas Viewport -->
        <div class="flex-1 p-3 bg-zinc-950/60 min-h-0">
          <cosmetic-render-canvas
            .resolved=${this.resolved}
            .customColors=${this.customColors()}
            .patternData=${this.teamSelected?this.teamSkin()?.patternData??null:null}
            class="block h-full w-full"
          ></cosmetic-render-canvas>
        </div>

        <!-- Skin colors (catalog palettes), team colors (team-game look) and
             the buy action -->
        ${o||this.action!==void 0?u`
                <div
                  class="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 py-2 border-t border-white/10 bg-zinc-900/80"
                >
                  ${o?u`<div
                          class="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-1 text-xs text-white/80 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                          ${this.renderPaletteGroup(`store.preview_skin_colors`,i,!0)}
                          ${this.renderPaletteGroup(`store.preview_team_colors`,a,!1)}
                        </div>`:h}
                  ${this.action===void 0?h:u`<div data-preview-action class="ml-auto w-48">
                          ${this.action}
                        </div>`}
                </div>
              `:h}
      </div>
    </div>`}};s([i({attribute:!1})],x.prototype,`resolved`,void 0),s([i({attribute:!1})],x.prototype,`action`,void 0),s([c()],x.prototype,`selectedPrimary`,void 0),s([c()],x.prototype,`selectedSecondary`,void 0),s([c()],x.prototype,`skinPalette`,void 0),s([c()],x.prototype,`teamSelected`,void 0),x=s([e(`cosmetic-preview-modal`)],x);