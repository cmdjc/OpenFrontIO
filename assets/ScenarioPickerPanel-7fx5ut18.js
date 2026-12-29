import{$s as e,Al as t,Df as n,Fu as r,Kl as i,Ku as a,Nf as o,Pf as s,Qs as c,Xs as ee,Ys as l,Zs as u,_f as d,ac as f,ec as p,gf as m,ic as h,iu as g,nc as _,nf as v,ru as y,xf as b,yf as x}from"./index-BP5UytV8.js";import"./Difficulties-D2tUIoj2.js";import{n as te,o as S,s as C}from"./ScenarioPicker-BNIPLQU4.js";import"./MapPicker-CgIrqIMt.js";import{i as w,m as ne,p as T}from"./ScenarioEntry-BtvAPwwv.js";import{t as E}from"./FlagUrl-B6rNRBGX.js";var D={[m.Easy]:50,[m.Medium]:75,[m.Hard]:100,[m.Impossible]:125},O=new Set([m.Medium,m.Hard]),k=class extends p{constructor(...e){super(...e),this.difficultyKey=``,this.disabled=!1}createRenderRoot(){return this}render(){if(this.disabled)return _;let e=this.difficultyKey,t=D[e];if(t===void 0)return _;let n=this.difficultyKey.toLowerCase(),r=t===100?i(`difficulty.info_troops_same`):i(`difficulty.info_troops`,{percent:t});return f`<div
      data-difficulty-info
      class="group/difficulty-info pointer-events-none absolute inset-x-2 top-2 z-10 flex justify-end hover:z-20 focus-within:z-20"
      @click=${e=>e.stopPropagation()}
    >
      <button
        type="button"
        aria-label=${i(`difficulty.info_label`)}
        class="pointer-events-auto flex h-6 w-6 cursor-help items-center justify-center rounded-full bg-black/55 text-xs font-black text-white/80 ring-1 ring-white/20 opacity-0 transition-opacity duration-200 hover:bg-black/80 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 group-hover/difficulty-card:opacity-100 pointer-coarse:opacity-100"
      >
        ?
      </button>
      <div
        role="tooltip"
        class="pointer-events-none absolute right-0 top-8 hidden w-max max-w-full flex-col gap-1 whitespace-normal rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-left text-xs normal-case tracking-normal text-white/90 shadow-xl group-hover/difficulty-info:flex group-focus-within/difficulty-info:flex"
      >
        <div>
          ${i(`difficulty.info`,{smarts:i(`difficulty.info_smarts_${n}`),troops:r})}
        </div>
        ${O.has(e)?f`<div class="text-white/60">
                ${i(`difficulty.info_note_${n}`)}
              </div>`:_}
      </div>
    </div>`}};l([c({type:String})],k.prototype,`difficultyKey`,void 0),l([c({type:Boolean})],k.prototype,`disabled`,void 0),k=l([e(`difficulty-info`)],k);var A=class extends p{constructor(...e){super(...e),this.value=0,this.min=0,this.max=400,this.step=1,this.labelKey=``,this.disabledKey=``,this.defaultValue=void 0,this.defaultLabelKey=``,this.isEditing=!1}createRenderRoot(){return this}dispatchValueChange(){this.dispatchEvent(new CustomEvent(`value-changed`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleSliderInput(e){let t=e.target;this.value=t.valueAsNumber}handleSliderChange(e){let t=e.target;this.value=t.valueAsNumber,this.dispatchValueChange()}handleNumberInput(e){let t=e.target.valueAsNumber;isNaN(t)&&(t=this.min),t<this.min&&(t=this.min),t>this.max&&(t=this.max),this.value=t}handleNumberComplete(){this.dispatchValueChange()}handleNumberKeyDown(e){e.key===`Enter`&&(this.isEditing=!1,this.handleNumberComplete())}enableEditing(){this.isEditing=!0,this.updateComplete.then(()=>this.numberInput?.focus())}render(){let e=this.max===this.min?0:(this.value-this.min)/(this.max-this.min)*100;return f`
      <div
        class="flex flex-col items-center justify-center gap-1 w-full text-center"
      >
        <input
          type="range"
          .min=${this.min}
          .max=${this.max}
          .step=${this.step}
          .valueAsNumber=${this.value}
          style="background: linear-gradient(to right, var(--color-malibu-blue) 0%, var(--color-malibu-blue) ${e}%, rgba(255, 255, 255, 0.15) ${e}%, rgba(255, 255, 255, 0.15) 100%); background-size: 100% 6px; background-repeat: no-repeat; background-position: center; border-radius: 9999px;"
          class="w-full h-6 p-0 m-0 bg-transparent appearance-none cursor-pointer focus:outline-none 
                 [&::-webkit-slider-runnable-track]:w-full [&::-webkit-slider-runnable-track]:h-[6px] [&::-webkit-slider-runnable-track]:cursor-pointer [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:transition-colors
                 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-malibu-blue [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:-mt-[6px] [&::-webkit-slider-thumb]:shadow-[var(--shadow-malibu-blue-ring-sm)] [&::-webkit-slider-thumb]:transition-all active:[&::-webkit-slider-thumb]:scale-110 active:[&::-webkit-slider-thumb]:shadow-[var(--shadow-malibu-blue-ring-lg)]
                 [&::-moz-range-track]:w-full [&::-moz-range-track]:h-[6px] [&::-moz-range-track]:cursor-pointer [&::-moz-range-track]:bg-transparent [&::-moz-range-track]:rounded-full [&::-moz-range-track]:transition-colors
                 [&::-moz-range-thumb]:h-[18px] [&::-moz-range-thumb]:w-[18px] [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-malibu-blue [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-[var(--shadow-malibu-blue-ring-sm)] [&::-moz-range-thumb]:transition-all active:[&::-moz-range-thumb]:scale-110 active:[&::-moz-range-thumb]:shadow-[var(--shadow-malibu-blue-ring-lg)]"
          @input=${this.handleSliderInput}
          @change=${this.handleSliderChange}
        />
        <div
          class="text-xs uppercase font-bold tracking-wider text-center w-full leading-tight mb-1 flex flex-col items-center ${this.value>0?`text-white`:`text-white/60`}"
        >
          <span>${this.labelKey?i(this.labelKey):``}</span>
          ${this.isEditing?f`<input
                  type="number"
                  .min=${this.min}
                  .max=${this.max}
                  .valueAsNumber=${this.value}
                  class="w-[60px] bg-black/60 text-white border border-white/20 text-center rounded text-sm p-1 leading-none font-bold font-inherit mt-1 focus:outline-none focus:border-blue-500"
                  @input=${this.handleNumberInput}
                  @blur=${()=>{this.isEditing=!1,this.handleNumberComplete()}}
                  @keydown=${this.handleNumberKeyDown}
                />`:f`<span
                  class="cursor-pointer min-w-[60px] inline-block text-center text-sm font-bold select-none hover:text-white transition-colors mt-1 ${this.value>0?`text-white`:`text-white/60`}"
                  role="button"
                  tabindex="0"
                  @click=${this.enableEditing}
                  @keydown=${e=>{(e.key===`Enter`||e.key===` `)&&(this.enableEditing(),e.preventDefault())}}
                >
                  ${this.value===0&&this.disabledKey?i(this.disabledKey):this.defaultValue!==void 0&&this.value===this.defaultValue&&this.defaultLabelKey?f`${this.value}
                            <span class="text-white/40 uppercase"
                              >(${i(this.defaultLabelKey)})</span
                            >`:this.value}
                </span>`}
        </div>
      </div>
    `}};l([c({type:Number})],A.prototype,`value`,void 0),l([c({type:Number})],A.prototype,`min`,void 0),l([c({type:Number})],A.prototype,`max`,void 0),l([c({type:Number})],A.prototype,`step`,void 0),l([c({type:String})],A.prototype,`labelKey`,void 0),l([c({type:String})],A.prototype,`disabledKey`,void 0),l([c({type:Number})],A.prototype,`defaultValue`,void 0),l([c({type:String})],A.prototype,`defaultLabelKey`,void 0),l([u()],A.prototype,`isEditing`,void 0),l([ee(`input[type='number']`)],A.prototype,`numberInput`,void 0),A=l([e(`fluent-slider`)],A);var j=`bg-malibu-blue/20 border-malibu-blue/50 shadow-[var(--shadow-malibu-blue)]`,M=`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`,N=`w-full rounded-xl border transition-all duration-200 opacity-30 grayscale cursor-not-allowed bg-white/5 border-white/5`;function P(e,t=``){return`w-full rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 ${t} ${e?j:M}`}var F=`text-xs uppercase font-bold tracking-wider leading-tight break-words hyphens-auto`,I=Object.entries(m).filter(([e])=>isNaN(Number(e))),L=[2,3,4,5,6,7,n,o,d,b];function R(e){return e?`text-white`:`text-white/60`}function z(e,t,n,r){return f`
    <button
      class="${P(t,r)} flex items-center justify-center"
      @click=${n}
    >
      <span class="${F} ${R(t)}">
        ${e}
      </span>
    </button>
  `}function B(e,t,n,r,i,a=`space-y-6`,o){return f`
    <section class=${a}>
      ${oe(e,t,n,r,o)}
      ${i}
    </section>
  `}var V=[{type:s.City,translationKey:`unit_type.city`},{type:s.DefensePost,translationKey:`unit_type.defense_post`},{type:s.Port,translationKey:`unit_type.port`},{type:s.Warship,translationKey:`unit_type.warship`},{type:s.Destroyer,translationKey:`unit_type.destroyer`},{type:s.Battleship,translationKey:`unit_type.battleship`},{type:s.Artillery,translationKey:`unit_type.artillery`},{type:s.TransportShip,translationKey:`unit_type.boat`},{type:s.MissileSilo,translationKey:`unit_type.missile_silo`},{type:s.SAMLauncher,translationKey:`unit_type.sam_launcher`},{type:s.AtomBomb,translationKey:`unit_type.atom_bomb`},{type:s.HydrogenBomb,translationKey:`unit_type.hydrogen_bomb`},{type:s.MIRV,translationKey:`unit_type.mirv`},{type:s.Factory,translationKey:`unit_type.factory`},{type:s.LandArtillery,translationKey:`unit_type.land_artillery`},{type:s.CoastalBattery,translationKey:`unit_type.coastal_battery`}],H=h`<path
  d="M21.731 2.269a2.625 2.625 0 00-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 000-3.712zM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 00-1.32 2.214l-.8 2.685a.75.75 0 00.933.933l2.685-.8a5.25 5.25 0 002.214-1.32L19.513 8.2z"
/>`,U=h`<path
  fill-rule="evenodd"
  d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
  clip-rule="evenodd"
/>`,re=h`<path
  d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.886V4.533zM12.75 20.636A8.214 8.214 0 0118 18.75c.966 0 1.89.166 2.75.47a.75.75 0 001-.708V4.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.103z"
/>`,ie=h`<path
  fill-rule="evenodd"
  d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
  clip-rule="evenodd"
/>`,ae=h`<path
  fill-rule="evenodd"
  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zM7.5 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z"
  clip-rule="evenodd"
/>`;function oe(e,t,n,r,a){return f`
    <div class="flex items-center gap-4 pb-2 border-b border-white/10">
      <div
        class="w-8 h-8 rounded-lg flex items-center justify-center ${n} ${t}"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="w-5 h-5"
        >
          ${e}
        </svg>
      </div>
      <h3 class="text-lg font-bold text-white uppercase tracking-wider">
        ${i(r)}
      </h3>
      ${a?f`<div class="ml-auto">${a}</div>`:null}
    </div>
  `}var W=class extends p{constructor(...e){super(...e),this.sectionGapClass=`space-y-6`,this.locked=!1,this.mapSearchQuery=``,this.advancedExpanded=!1,this.toggleAdvanced=()=>{this.advancedExpanded=!this.advancedExpanded},this.handleMapSearchInput=e=>{let t=e.target;this.mapSearchQuery=t.value},this.clearMapSearch=()=>{this.mapSearchQuery=``},this.handleSelectMap=e=>{this.emit(`map-selected`,{map:e})},this.handleSelectRandom=()=>{this.emit(`random-map-selected`,{})},this.handleDifficultySelect=e=>{this.emit(`difficulty-selected`,{difficulty:e})},this.handleDoomsdayClockSpeedChange=e=>{let t=e.target.value;this.emit(`doomsday-clock-speed-selected`,{speed:t})},this.handleGameModeSelect=e=>{this.emit(`game-mode-selected`,{mode:e})},this.handleTeamCountSelect=e=>{this.emit(`team-count-selected`,{count:e})},this.handleOptionToggle=e=>{this.emit(`option-toggle-changed`,{labelKey:e.labelKey,checked:!e.checked})},this.handleBotsChanged=e=>{let t=e;this.emit(`bots-changed`,t.detail)},this.handleNationsChanged=e=>{let t=e;this.emit(`nations-changed`,t.detail)},this.handleHostCheatToggle=e=>{this.emit(`host-cheat-toggle-changed`,{labelKey:e.labelKey,checked:!e.checked})},this.handleUnitToggle=(e,t)=>{this.emit(`unit-toggle-changed`,{unit:e,checked:t})}}createRenderRoot(){return this}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}renderAdvancedToggle(){let e=this.advancedExpanded;return f`<button
      type="button"
      aria-expanded=${e}
      data-advanced-settings-toggle
      @click=${this.toggleAdvanced}
      class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?`bg-malibu-blue/20 border-malibu-blue/50`:M}"
    >
      <svg
        class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${e?`rotate-90`:``}"
        viewBox="0 0 12 12"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M4 2l5 4-5 4z" />
      </svg>
      ${i(`game_settings.advanced_settings`)}
    </button>`}showCustomMap(){this.mapSearchQuery=``,this.querySelector(`map-picker`)?.showCustomTab()}renderOptionToggle(e){return e.hidden?f``:e.doomsdayClockSpeed===void 0?z(i(e.labelKey),e.checked,()=>this.handleOptionToggle(e),`p-4 text-center`):this.renderDoomsdayClockToggle(e)}renderDoomsdayClockToggle(e){let t=e.doomsdayClockSpeed;return f`
      <div
        class="${P(e.checked,`p-4 flex flex-col items-center justify-center gap-2 text-center`)}"
        @click=${()=>this.handleOptionToggle(e)}
      >
        <span class="${F} ${R(e.checked)}">
          ${i(e.labelKey)}
        </span>
        ${e.checked?f`
                <select
                  class="bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-white text-xs"
                  @click=${e=>e.stopPropagation()}
                  @change=${this.handleDoomsdayClockSpeedChange}
                >
                  ${a.map(e=>f`
                      <option value=${e} ?selected=${t===e}>
                        ${i(`doomsday_clock_speed.${e}`)}
                      </option>
                    `)}
                </select>
              `:_}
      </div>
    `}renderUnitTypeOptions(e){return V.map(({type:t,translationKey:n})=>{let r=!e.includes(t);return f`
        <button
          class="${P(r,`p-4 text-center`)}"
          aria-pressed=${r}
          @click=${()=>this.handleUnitToggle(t,r)}
        >
          <span class="${F} ${R(r)}">
            ${i(n)}
          </span>
        </button>
      `})}renderMapSearchInput(){return f`<div class="relative">
      <input
        type="text"
        placeholder="${i(`map_component.search_maps`)}"
        .value=${this.mapSearchQuery}
        @input=${this.handleMapSearchInput}
        class="w-48 px-3 py-1.5 pl-8 pr-7 rounded-lg text-sm bg-transparent border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-malibu-blue/50 transition-all"
      />
      <svg
        class="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
          clip-rule="evenodd"
        />
      </svg>
      ${this.mapSearchQuery?f`<button
              type="button"
              @click=${this.clearMapSearch}
              class="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
            >
              <svg class="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                <path
                  d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
                />
              </svg>
            </button>`:null}
    </div>`}render(){if(!this.settings)return _;let e=this.settings,t=`${this.sectionGapClass} ${this.locked?`opacity-60`:``}`;return f`
      <div class=${this.sectionGapClass}>
        <div class=${t} ?inert=${this.locked}>
          ${B(H,`text-aquarius`,`bg-malibu-blue/20`,`map.map`,f`<map-picker
              .selectedMap=${e.map.selected}
              .useRandomMap=${e.map.useRandom}
              .randomMapDivider=${e.map.randomMapDivider??!1}
              .showMedals=${e.map.showMedals??!1}
              .mapWins=${e.map.mapWins??new Map}
              .onSelectMap=${this.handleSelectMap}
              .onSelectRandom=${this.handleSelectRandom}
              .customTab=${e.map.customTab}
              .searchQuery=${this.mapSearchQuery}
            ></map-picker>`,void 0,this.renderMapSearchInput())}
          ${B(U,`text-green-400`,`bg-green-500/20`,`difficulty.difficulty`,f`
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${I.map(([t,n])=>{let r=e.difficulty.selected===n,a=e.difficulty.disabled;return f`
                    <div class="group/difficulty-card relative">
                      <button
                        ?disabled=${a}
                        @click=${()=>!a&&this.handleDifficultySelect(n)}
                        class="${a?`${N} flex flex-col items-center p-4 gap-3 h-full`:P(r,`flex flex-col items-center p-4 gap-3 h-full`)}"
                      >
                        <difficulty-display
                          .difficultyKey=${t}
                          class="transform scale-125 origin-center ${a?`pointer-events-none`:``}"
                        ></difficulty-display>
                        <span
                          class="${F} text-center mt-1 text-white"
                        >
                          ${i(`difficulty.${t.toLowerCase()}`)}
                        </span>
                      </button>
                      <difficulty-info
                        .difficultyKey=${t}
                        .disabled=${a}
                      ></difficulty-info>
                    </div>
                  `})}
              </div>
            `)}
          ${B(re,`text-purple-400`,`bg-purple-500/20`,`host_modal.mode`,f`
              <div class="grid grid-cols-2 gap-4">
                ${[x.FFA,x.Team].map(t=>{let n=e.gameMode.selected===t;return f`
                    <button
                      class="${P(n,`py-6 text-center`)}"
                      @click=${()=>this.handleGameModeSelect(t)}
                    >
                      <span
                        class="text-sm font-bold text-white uppercase tracking-widest"
                      >
                        ${t===x.FFA?i(`game_mode.ffa`):i(`game_mode.teams`)}
                      </span>
                    </button>
                  `})}
              </div>
            `)}
          ${e.gameMode.selected===x.FFA?_:f`
                  <section class="space-y-6">
                    <div
                      class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 pl-2"
                    >
                      ${i(`host_modal.team_count`)}
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
                      ${L.map(t=>{let n=e.teamCount.selected===t;return f`
                          <button
                            class="${P(n,`px-4 py-3 text-center`)}"
                            @click=${()=>this.handleTeamCountSelect(t)}
                          >
                            <span class="${F} text-white">
                              ${typeof t==`string`?i(t===`Humans Vs Nations`?`public_lobby.teams_hvn`:`host_modal.teams_${t}`):i(`public_lobby.teams`,{num:t})}
                            </span>
                          </button>
                        `})}
                    </div>
                  </section>
                `}
        </div>
        ${this.renderAdvancedToggle()}
        ${this.advancedExpanded?f`<div class=${t} ?inert=${this.locked}>
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div
                    class="col-span-2 rounded-xl p-4 flex flex-col justify-center border transition-all duration-200 ${e.options.bots.value>0?j:M}"
                  >
                    <fluent-slider
                      min="0"
                      max=${v}
                      step="1"
                      .value=${e.options.bots.value}
                      labelKey=${e.options.bots.labelKey}
                      disabledKey=${e.options.bots.disabledKey}
                      @value-changed=${this.handleBotsChanged}
                    ></fluent-slider>
                    <div role="status" aria-live="polite">
                      ${e.options.bots.value>400?f`<p
                              class="mt-2 text-xs text-amber-300 text-center"
                            >
                              ${i(`game_settings.bots_high_warning`)}
                            </p>`:_}
                    </div>
                  </div>

                  ${e.options.nations&&!e.options.nations.hidden?f`<div
                          class="col-span-2 rounded-xl p-4 flex flex-col justify-center border transition-all duration-200 ${e.options.nations.value>0?j:M}"
                        >
                          <fluent-slider
                            min="0"
                            max="400"
                            step="1"
                            .value=${e.options.nations.value}
                            .defaultValue=${e.options.nations.defaultValue}
                            defaultLabelKey="common.map_default"
                            labelKey=${e.options.nations.labelKey}
                            disabledKey=${e.options.nations.disabledKey}
                            @value-changed=${this.handleNationsChanged}
                          ></fluent-slider>
                        </div>`:_}
                  ${e.options.toggles.map(e=>this.renderOptionToggle(e))}
                  ${e.options.inputCards}
                </div>
                ${e.hostCheats?.visible?B(ie,`text-yellow-400`,`bg-yellow-500/20`,e.hostCheats.titleKey,f`
                          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            ${e.hostCheats.toggles.map(e=>z(i(e.labelKey),e.checked,()=>this.handleHostCheatToggle(e),`p-4 text-center`))}
                            ${e.hostCheats.inputCards}
                          </div>
                        `):_}
                ${B(ae,`text-teal-400`,`bg-teal-500/20`,e.unitTypes.titleKey,f`
                    <div
                      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                    >
                      ${this.renderUnitTypeOptions(e.unitTypes.disabledUnits)}
                    </div>
                  `,`space-y-6 pb-6`)}
              </div>`:_}
      </div>
    `}};l([c({attribute:!1})],W.prototype,`settings`,void 0),l([c({attribute:!1})],W.prototype,`sectionGapClass`,void 0),l([c({type:Boolean})],W.prototype,`locked`,void 0),l([u()],W.prototype,`mapSearchQuery`,void 0),l([u()],W.prototype,`advancedExpanded`,void 0),W=l([e(`game-config-settings`)],W);var se=`bg-malibu-blue/20 border-malibu-blue/50 shadow-[var(--shadow-malibu-blue)]`,ce=`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`,G=`w-full text-center rounded bg-black/60 text-white text-sm font-bold border border-white/20 focus:outline-none focus:border-malibu-blue p-1 my-1`,K=`text-xs uppercase font-bold tracking-wider leading-tight break-words hyphens-auto`;function q(e,t=``){return`w-full h-full rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 relative overflow-hidden ${t} ${e?se:ce}`}var J=384,Y=16,X=class extends p{constructor(...e){super(...e),this.presets=[],this.selectedName=``,this.disabled=!1,this.nameInput=``,this.open=!1,this.popoverLeft=0,this.popoverWidth=J,this.stopListening=null,this.onResize=()=>{this.open&&this.place()},this.onOutside=e=>{this.contains(e.target)||this.setOpen(!1)},this.onKeyDown=e=>{if(e.key!==`Escape`||!this.open)return;e.preventDefault(),e.stopPropagation();let t=this.contains(document.activeElement);this.setOpen(!1),t&&this.updateComplete.then(()=>this.querySelector(`[data-test-preset-toggle]`)?.focus())}}createRenderRoot(){return this}disconnectedCallback(){this.setOpen(!1),super.disconnectedCallback()}setOpen(e){e&&this.place(),this.open=e,this.stopListening?.(),this.stopListening=e?y(g(window,`resize`,this.onResize),g(document,`pointerdown`,this.onOutside,!0),g(window,`keydown`,this.onKeyDown,!0)):null}place(){let e=this.closest(`[slot="header"]`)?.getBoundingClientRect(),t=e?.left??0,n=e?.right??window.innerWidth,r=this.getBoundingClientRect(),i=Math.max(0,Math.min(J,n-t-32)),a=Math.max(t+Y,Math.min(r.right-i,n-Y-i));this.popoverLeft=a-r.left,this.popoverWidth=i}willUpdate(e){e.has(`selectedName`)&&!this.selectedName&&(this.nameInput=``)}handleSelectChange(e){let t=e.target.value;this.selectedName=t,t&&(this.nameInput=t),this.dispatchEvent(new CustomEvent(`preset-select`,{detail:t,bubbles:!0,composed:!0}))}handleLoad(){let e=this.selectedName.trim();e&&!this.disabled&&(this.setOpen(!1),this.dispatchEvent(new CustomEvent(`preset-load`,{detail:e,bubbles:!0,composed:!0})))}handleDelete(){let e=this.selectedName.trim();e&&!this.disabled&&this.dispatchEvent(new CustomEvent(`preset-delete`,{detail:e,bubbles:!0,composed:!0}))}handleNameInput(e){let t=e.target;this.nameInput=t.value}handleKeyDown(e){e.key===`Enter`&&(e.preventDefault(),this.handleSave())}handleSave(){let e=this.nameInput.trim().slice(0,50);e&&!this.disabled&&this.dispatchEvent(new CustomEvent(`preset-save`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.open;return f`
      <div class="relative shrink-0">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded=${e}
          data-test-preset-toggle
          @click=${()=>this.setOpen(!this.open)}
          class="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${e?`bg-malibu-blue/20 border-malibu-blue/50 text-white`:`border-white/10 bg-white/5 hover:bg-white/10 text-white/60`}"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-4 h-4 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z"
            />
            <path
              d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z"
            />
          </svg>
          <span
            class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
            >${i(`lobby_config.preset.title`)}</span
          >
        </button>

        ${e?f`<div
                role="dialog"
                aria-label=${i(`lobby_config.preset.title`)}
                style="left: ${this.popoverLeft}px; width: ${this.popoverWidth}px"
                class="absolute top-[calc(100%+8px)] z-50 rounded-xl border border-white/15 bg-zinc-900 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.55)] ${this.disabled?`opacity-60`:``}"
              >
                ${this.renderControls()}
              </div>`:null}
      </div>
    `}renderControls(){let e=this.presets.length>0,t=!this.disabled&&!!this.selectedName,n=!this.disabled&&!!this.nameInput.trim();return f`
      <div class="flex flex-col gap-4">
        <!-- Load / Delete Existing Preset -->
        <div class="flex flex-col gap-2">
          <label
            class="text-xs uppercase font-bold tracking-wider text-white/60"
          >
            ${i(`lobby_config.preset.select_label`)}
          </label>
          <div class="flex gap-2 items-center">
            <select
              data-test-preset-select
              class="flex-1 min-w-0 bg-black/60 border border-white/20 rounded-xl px-3 py-2 text-white text-sm font-semibold focus:outline-none focus:border-malibu-blue disabled:opacity-50 transition-colors"
              .value=${this.selectedName}
              @change=${this.handleSelectChange}
              ?disabled=${this.disabled||!e}
            >
              <option value="">
                ${i(e?`lobby_config.preset.select`:`lobby_config.preset.no_presets`)}
              </option>
              ${this.presets.map(e=>f`
                  <option
                    value=${e.name}
                    ?selected=${e.name===this.selectedName}
                  >
                    ${e.name}
                  </option>
                `)}
            </select>
            <o-button
              data-test-preset-load-btn
              title=${i(`lobby_config.preset.load`)}
              variant="primary"
              size="sm"
              ?disable=${!t}
              @click=${this.handleLoad}
            ></o-button>
            <o-button
              data-test-preset-delete-btn
              title=${i(`lobby_config.preset.delete`)}
              variant="danger"
              size="sm"
              ?disable=${!t}
              @click=${this.handleDelete}
            ></o-button>
          </div>
        </div>

        <!-- Save Current Configuration -->
        <div class="flex flex-col gap-2">
          <label
            class="text-xs uppercase font-bold tracking-wider text-white/60"
          >
            ${i(`lobby_config.preset.save_label`)}
          </label>
          <div class="flex gap-2 items-center">
            <input
              data-test-preset-name-input
              type="text"
              maxlength=${50}
              placeholder=${i(`lobby_config.preset.placeholder`)}
              .value=${this.nameInput}
              @input=${this.handleNameInput}
              @keydown=${this.handleKeyDown}
              class="flex-1 min-w-0 bg-black/60 border border-white/20 rounded-xl px-3 py-2 text-white text-sm font-semibold placeholder:text-white/40 focus:outline-none focus:border-malibu-blue disabled:opacity-50 transition-colors"
              ?disabled=${this.disabled}
            />
            <o-button
              data-test-preset-save-btn
              title=${i(`lobby_config.preset.save`)}
              variant="secondary"
              size="sm"
              ?disable=${!n}
              @click=${this.handleSave}
            ></o-button>
          </div>
        </div>
      </div>
    `}};l([c({type:Array})],X.prototype,`presets`,void 0),l([c({type:String})],X.prototype,`selectedName`,void 0),l([c({type:Boolean})],X.prototype,`disabled`,void 0),l([u()],X.prototype,`nameInput`,void 0),l([u()],X.prototype,`open`,void 0),l([u()],X.prototype,`popoverLeft`,void 0),l([u()],X.prototype,`popoverWidth`,void 0),X=l([e(`lobby-preset-controls`)],X);var Z=class extends p{constructor(...e){super(...e),this.labelKey=``,this.checked=!1,this.inputType=`number`,this.handleCardClick=()=>{this.emitToggle()}}createRenderRoot(){return this}updated(e){if(e.has(`checked`)&&e.get(`checked`)===!1&&this.checked){let e=this.querySelector(`input`);e?.focus(),e?.select()}}toOptionalNumber(e){if(typeof e==`number`)return Number.isFinite(e)?e:void 0;if(typeof e==`string`){let t=e.trim();if(!t)return;let n=Number(t);return Number.isFinite(n)?n:void 0}}resolveValueOnEnable(){let e=this.inputValue;if(e==null||e===``)return this.defaultInputValue;if(this.minValidOnEnable===void 0)return e;let t=this.toOptionalNumber(e);return t===void 0||t<this.minValidOnEnable?this.defaultInputValue:t}emitToggle(){let e=!this.checked,t=e?this.resolveValueOnEnable():void 0;this.onToggle?.(e,t)}render(){return f`
      <div class="${q(this.checked)}">
        <button
          type="button"
          aria-pressed=${this.checked}
          @click=${this.handleCardClick}
          class="w-full h-full p-3 flex flex-col items-center justify-between gap-2 focus:outline-none"
        >
          <div
            class="w-5 h-5 rounded border flex items-center justify-center transition-colors mt-1 ${this.checked?`bg-blue-500 border-blue-500`:`border-white/20 bg-white/5`}"
          >
            ${this.checked?f`<svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-3 w-3 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>`:``}
          </div>

          ${this.checked?f`<div class="h-[30px] my-1"></div>`:f`<div class="h-[2px] w-4 rounded my-3 bg-white/10"></div>`}

          <span
            class="${K} text-center ${this.checked?`text-white`:`text-white/60`}"
          >
            ${i(this.labelKey)}
          </span>
        </button>

        <!-- Keep the input permanently mounted and just hide it when unchecked.
             Rendering it conditionally (\${checked ? input : nothing}) inserts a
             fresh input on enable, and focusing a just-inserted input forces
             several ms of layout/paint per frame. CSS-hiding an always-present
             input avoids that. -->
        <div
          class="absolute left-3 right-3 top-1/2 -translate-y-1/2 z-10 ${this.checked?``:`hidden`}"
        >
          <input
            type=${this.inputType}
            id=${this.inputId??_}
            min=${this.inputMin??_}
            max=${this.inputMax??_}
            step=${this.inputStep??_}
            .value=${String(this.inputValue??``)}
            class=${G}
            aria-label=${this.inputAriaLabel??_}
            placeholder=${this.inputPlaceholder??_}
            @input=${this.onInput}
            @change=${this.onChange}
            @keydown=${this.onKeyDown}
          />
          ${this.checked&&this.zeroLabel!==void 0&&this.toOptionalNumber(this.inputValue)===0?f`<div
                  class="pointer-events-none absolute left-0 right-0 top-full mt-0.5 text-center text-[10px] leading-none text-white/70"
                >
                  ${this.zeroLabel}
                </div>`:_}
        </div>
      </div>
    `}};l([c({attribute:!1})],Z.prototype,`labelKey`,void 0),l([c({type:Boolean,attribute:!1})],Z.prototype,`checked`,void 0),l([c({attribute:!1})],Z.prototype,`inputId`,void 0),l([c({attribute:!1})],Z.prototype,`inputType`,void 0),l([c({attribute:!1})],Z.prototype,`inputMin`,void 0),l([c({attribute:!1})],Z.prototype,`inputMax`,void 0),l([c({attribute:!1})],Z.prototype,`inputStep`,void 0),l([c({attribute:!1})],Z.prototype,`inputValue`,void 0),l([c({attribute:!1})],Z.prototype,`inputAriaLabel`,void 0),l([c({attribute:!1})],Z.prototype,`inputPlaceholder`,void 0),l([c({attribute:!1})],Z.prototype,`zeroLabel`,void 0),l([c({attribute:!1})],Z.prototype,`defaultInputValue`,void 0),l([c({attribute:!1})],Z.prototype,`minValidOnEnable`,void 0),l([c({attribute:!1})],Z.prototype,`onToggle`,void 0),l([c({attribute:!1})],Z.prototype,`onInput`,void 0),l([c({attribute:!1})],Z.prototype,`onChange`,void 0),l([c({attribute:!1})],Z.prototype,`onKeyDown`,void 0),Z=l([e(`toggle-input-card`)],Z);var Q=class extends p{constructor(...e){super(...e),this.busy=!1,this.selected=null,this.subscribed=null,this.workshop=r(),this.workshopLoad=0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.workshop!==null&&this.loadWorkshop(this.workshop)}disconnectedCallback(){super.disconnectedCallback(),this.workshopLoad++}async loadWorkshop(e){let t=++this.workshopLoad;this.subscribed=`loading`;let n=await C(e,`map`);t===this.workshopLoad&&(this.subscribed=n)}browse(){this.dispatchEvent(new CustomEvent(`open-scenario-browser`,{detail:`maps`,bubbles:!0,composed:!0}))}pick(e){this.dispatchEvent(new CustomEvent(`custom-map-pick`,{detail:e,bubbles:!0,composed:!0}))}renderStatus(e){let{entry:t,download:n}=e;return n===`loading`?f`<div class="flex items-center gap-2 text-sm text-white/50">
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${i(`custom_maps.downloading`)}
      </div>`:typeof n==`string`?f`<div class="flex items-center gap-3">
        <div class="flex-1 text-sm text-red-400" data-custom-map-error>
          ${i(S(n))}
        </div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
          data-retry-custom-map
          ?disabled=${this.busy}
          @click=${()=>this.pick(t)}
        >
          ${i(`scenario_picker.retry`)}
        </button>
      </div>`:null}renderSelected(e){let{entry:t}=e;return f`<div
      class="flex flex-col gap-2 rounded-lg border border-malibu-blue/50 bg-malibu-blue/20 p-3"
      data-custom-map-id=${t.id}
    >
      <div class="flex items-center gap-3">${T(t)}</div>
      ${this.renderStatus(e)}
    </div>`}message(e){return f`<div class="text-sm text-white/50">${i(e)}</div>`}renderWorkshopEntry(e){return f`<li>
      <button
        type="button"
        class=${w}
        data-workshop-map-id=${e.id}
        ?disabled=${this.busy}
        @click=${()=>this.pick(e)}
      >
        ${T(e)}
      </button>
    </li>`}renderWorkshop(e){let t=this.subscribed;return f`<div class="flex flex-col gap-2" data-workshop-maps>
      <h4
        class="text-xs font-bold text-white/40 uppercase tracking-widest pl-2"
      >
        ${i(`scenario_picker.workshop`)}
      </h4>
      ${t===null||t===`loading`?this.message(`scenario_picker.loading`):t===`request_failed`?f`<div class="text-sm text-red-400">
                  ${i(S(t))}
                </div>
                <button
                  type="button"
                  class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
                  data-retry-workshop
                  @click=${()=>void this.loadWorkshop(e)}
                >
                  ${i(`scenario_picker.retry`)}
                </button>`:t.length===0?this.message(`custom_maps.workshop_empty`):f`<ul class="flex flex-col gap-2">
                  ${t.map(e=>this.renderWorkshopEntry(e))}
                </ul>`}
      <button
        type="button"
        class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
        data-workshop-browse
        @click=${()=>void e.open()}
      >
        ${i(`scenario_picker.workshop_browse`)}
      </button>
    </div>`}render(){return f`<div class="flex flex-col gap-4 mb-4">
      ${this.selected===null?null:this.renderSelected(this.selected)}
      <button
        type="button"
        class="self-start px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
        data-browse-maps
        ?disabled=${this.busy}
        @click=${this.browse}
      >
        ${i(`custom_maps.browse`)}
      </button>
      ${this.workshop===null?null:this.renderWorkshop(this.workshop)}
    </div>`}};l([c({type:Boolean})],Q.prototype,`busy`,void 0),l([c({attribute:!1})],Q.prototype,`selected`,void 0),l([u()],Q.prototype,`subscribed`,void 0),Q=l([e(`custom-map-list`)],Q);var $=class extends p{constructor(...e){super(...e),this.busy=!1,this.lobby=!1,this.expanded=!1,this.subscribed=null,this.workshop=r(),this.workshopLoad=0,this.selected=null,this.nationID=null,this.pick=0,this.generation=0}createRenderRoot(){return this}reset(){this.pick++,this.generation++,this.expanded=!1,this.subscribed=null,this.selected=null,this.nationID=null}hasPick(){return this.selected!==null}preselect(e){this.expanded||this.expand(),this.select(e)}toggle(){this.expanded?this.expanded=!1:this.expand()}expand(){this.expanded=!0,this.workshop!==null&&this.loadWorkshop(this.workshop)}browse(){this.dispatchEvent(new CustomEvent(`open-scenario-browser`,{detail:`scenarios`,bubbles:!0,composed:!0}))}async loadWorkshop(e){let t=this.generation,n=++this.workshopLoad;this.subscribed=`loading`;let r=await C(e,`scenario`);t===this.generation&&n===this.workshopLoad&&(this.subscribed=r)}async select(e){let t=++this.pick;this.selected={entry:e,download:`loading`},this.nationID=null;let n=await te(e.id);t===this.pick&&(this.selected={entry:e,download:n},typeof n!=`string`&&(this.lobby?this.choose(n):n.nations.length===1&&(this.nationID=n.nations[0].id)))}back(){this.pick++,this.selected=null,this.nationID=null}selection(){if(!this.expanded||this.selected===null)return null;let{download:e}=this.selected;return typeof e==`string`||this.nationID===null?`pending`:{bundle:e.bundle,nationID:this.nationID}}updated(e){this.lobby||(e.has(`expanded`)||e.has(`selected`)||e.has(`nationID`))&&this.dispatchEvent(new CustomEvent(`scenario-selection`,{detail:this.selection(),bubbles:!0,composed:!0}))}choose(e){this.dispatchEvent(new CustomEvent(`choose-scenario`,{detail:e,bubbles:!0,composed:!0}))}errorText(e){return f`<div class="text-sm text-red-400" data-scenario-error>
      ${i(S(e))}
    </div>`}message(e){return f`<div class="text-sm text-white/50">${i(e)}</div>`}renderEntry(e){return f`<li>
      <button
        type="button"
        class=${w}
        data-scenario-id=${e.id}
        ?disabled=${this.busy}
        @click=${()=>void this.select(e)}
      >
        ${T(e)}
      </button>
    </li>`}renderList(e,t){return e.length===0?this.message(t):f`<ul class="flex flex-col gap-2">
      ${e.map(e=>this.renderEntry(e))}
    </ul>`}renderWorkshop(e){let t=this.subscribed;return f`<div class="flex flex-col gap-2" data-workshop-scenarios>
      <h4
        class="text-xs font-bold text-white/40 uppercase tracking-widest pl-2"
      >
        ${i(`scenario_picker.workshop`)}
      </h4>
      ${t===null||t===`loading`?this.message(`scenario_picker.loading`):t===`request_failed`?f`${this.errorText(t)}
                <button
                  type="button"
                  class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
                  data-retry-workshop
                  @click=${()=>void this.loadWorkshop(e)}
                >
                  ${i(`scenario_picker.retry`)}
                </button>`:this.renderList(t,`scenario_picker.workshop_empty`)}
      <button
        type="button"
        class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
        data-workshop-browse
        @click=${()=>void e.open()}
      >
        ${i(`scenario_picker.workshop_browse`)}
      </button>
    </div>`}renderNations(e){return f`<div class="flex flex-col gap-3">
      <div
        class="text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${i(`scenario_picker.pick_nation`)}
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        ${e.nations.map(e=>f`<button
              type="button"
              class="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm text-white text-left transition-colors ${this.nationID===e.id?`bg-blue-600/40 border-blue-400`:`bg-white/5 border-white/10 hover:bg-white/10`}"
              aria-pressed=${this.nationID===e.id}
              data-nation-id=${e.id}
              @click=${()=>this.nationID=e.id}
            >
              ${E(e.flag)===null?null:f`<img
                      class="w-6 h-4 shrink-0 object-cover rounded-sm"
                      src=${E(e.flag)}
                      alt=""
                    />`}
              <span class="truncate">${e.name}</span>
              ${e.team===null?null:f`<span class="ml-auto shrink-0 text-xs text-white/60">
                      ${t(e.team)}
                    </span>`}
            </button>`)}
      </div>
    </div>`}renderLobbyChoice(e){return f`<div class="text-sm text-white/70">
      ${i(`scenario_picker.playable_nations`,{count:e.nations.length})}
    </div>`}renderSelected(){let e=this.selected;if(e===null)return null;let{entry:t,download:n}=e,r;return r=n===`loading`?f`<div class="flex items-center gap-2 text-sm text-white/50">
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${i(`scenario_picker.downloading`)}
      </div>`:typeof n==`string`?f`<div class="flex items-center gap-3">
        <div class="flex-1">${this.errorText(n)}</div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
          data-retry-scenario
          @click=${()=>void this.select(t)}
        >
          ${i(`scenario_picker.retry`)}
        </button>
      </div>`:this.lobby?this.renderLobbyChoice(n):this.renderNations(n),f`<div
      class="flex flex-col gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-selected-scenario
    >
      <div class="flex items-start gap-3">
        ${ne(t,`w-28 h-20`)}
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white">${t.name}</div>
          <div class="text-xs text-white/60 whitespace-pre-line">
            ${t.description}
          </div>
        </div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
          data-scenario-back
          ?disabled=${this.busy}
          @click=${this.back}
        >
          ${i(`common.back`)}
        </button>
      </div>
      ${r}
    </div>`}render(){let e=this.expanded;return f`<div class="w-full">
      <button
        type="button"
        aria-expanded=${e}
        data-scenarios-toggle
        @click=${this.toggle}
        class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <svg
          class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${e?`rotate-90`:``}"
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M4 2l5 4-5 4z" />
        </svg>
        ${i(`scenario_picker.title`)}
      </button>
      ${e?f`<div class="mt-4 flex flex-col gap-4">
              ${this.selected===null?f`<button
                        type="button"
                        class="self-start px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        data-browse-scenarios
                        ?disabled=${this.busy}
                        @click=${this.browse}
                      >
                        ${i(`scenario_picker.browse`)}
                      </button>
                      ${this.workshop===null?null:this.renderWorkshop(this.workshop)}`:this.renderSelected()}
            </div>`:null}
    </div>`}};l([c({type:Boolean})],$.prototype,`busy`,void 0),l([c({type:Boolean})],$.prototype,`lobby`,void 0),l([u()],$.prototype,`expanded`,void 0),l([u()],$.prototype,`subscribed`,void 0),l([u()],$.prototype,`selected`,void 0),l([u()],$.prototype,`nationID`,void 0),$=l([e(`scenario-picker-panel`)],$);export{G as n,q as r,K as t};