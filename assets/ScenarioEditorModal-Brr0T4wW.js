import{$s as e,Kl as t,Ks as n,Nt as r,Qr as i,Uf as a,Vf as o,Wn as s,Ys as c,Zr as ee,Zs as l,ac as u,fa as d,ic as f,nc as p,pa as te,ps as m,qs as h,ua as g,vf as ne,wi as re}from"./index-BP5UytV8.js";import"./MapPicker-CgIrqIMt.js";import"./OfIcon-LW-clAj9.js";import{C as ie,T as ae,a as oe,f as _,h as v,n as y,p as se,r as ce,t as le,u as b,w as x,x as S}from"./HeightmapImport-B5u-Hhxp.js";import{E as C,a as ue,b as w,t as T}from"./ScenarioDocument-DtDRgAv9.js";import{C as E,E as D,S as O,_ as k,a as A,i as j,p as M,u as N,w as P}from"./ScenariosApi-C9pTg9vj.js";import{a as F,f as I,h as L,n as R,o as z,r as B,s as V}from"./ScenarioEntry-BtvAPwwv.js";var H=`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius`,U=`inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-1 text-sm text-white transition-colors disabled:opacity-50 ${H}`,W=`${U} bg-white/10 font-medium hover:bg-white/15`,G=`${U} bg-malibu-blue font-semibold hover:bg-aquarius`,K=`grid size-8 shrink-0 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50 ${H}`,q=`h-9 min-w-0 rounded-lg border border-white/10 bg-black/40 px-3 text-sm text-white placeholder-white/50 focus:border-aquarius focus:outline-none`,J=b(f`<path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13 7l4 4" />`),de=b(f`<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />`),fe=[{label:`scenario_editor.size_small`,width:1e3,height:1e3,like:o.Pangaea},{label:`scenario_editor.size_medium`,width:2e3,height:1500,like:o.Iceland},{label:`scenario_editor.size_large`,width:2904,height:1672,like:o.Europe}],Y=28,X=e=>{let n=a.find(t=>t.type===e);return n===void 0?``:t(n.translationKey)},Z=class extends i{constructor(...e){super(...e),this.routerName=`scenario-editor`,this.drafts=[],this.pictures=new Map,this.listed=!1,this.makingNew=!1,this.source=`stock`,this.mapSearch=``,this.file=null,this.listError=``,this.localDrafts=[],this.moving=null,this.renaming=null,this.changing=!1,this.name=``,this.width=O,this.height=O,this.stockMap=``,this.stockSize=null,this.creating=!1,this.createError=``,this.leaving=!1,this.closes=0,this.listing=0}onOpen(){r(`scenario-editor`),this.leaving=!1,this.createError=``,this.listed=!1,this.listDrafts()}onClose(){this.leaving=!1,this.renaming=null,this.makingNew=!1,this.file=null,this.mapSearch=``,this.creating=!1,this.closes++}showsNew(){return this.makingNew||this.listed&&!this.hasList()}hasList(){return this.drafts.length>0||this.localDrafts.length>0||this.listError!==``}async focusOn(e){await this.updateComplete,this.querySelector(e)?.focus()}renderHeaderSlot(){let e=this.showsNew();return ee({title:t(e?`scenario_editor.new_scenario`:`scenario_editor.title`),onBack:()=>{e&&(this.hasList()||!this.listed)?(this.makingNew=!1,this.focusOn(`[data-new-scenario]`)):this.close()},ariaLabel:t(`common.back`),rightContent:e?void 0:u`<button
            type="button"
            class=${G}
            data-new-scenario
            ?disabled=${this.leaving}
            @click=${()=>{this.makingNew=!0,this.focusOn(`[data-source] button[aria-pressed=true]`)}}
          >
            <of-icon name="plus" size="16"></of-icon>
            ${t(`scenario_editor.new_scenario`)}
          </button>`})}async listDrafts(){let e=++this.listing,t=m(),[n,r]=await Promise.all([N(),D.list().catch(e=>(console.error(`scenario editor: listing local drafts failed:`,e),[]))]);if(e!==this.listing||(typeof n==`string`?(this.drafts=[],this.listError=E(n)):(this.drafts=n,this.listError=``),this.localDrafts=r,this.listed=!0,typeof n==`string`))return;let i=m();if(i===null||t!==null&&t!==i)return;let a=await ie(i,n.filter(e=>e.latestVersion===null));e===this.listing&&(this.pictures=a)}async moveDraft(e){if(this.moving===null){this.moving=e;try{let t=await M(e);typeof t==`string`&&n(E(t))}catch(e){console.error(`scenario editor: moving the draft failed:`,e),n(t(`scenario_editor.move_failed`))}finally{this.moving=null}await this.listDrafts()}}async saveRename(){let e=this.renaming;if(e===null||this.changing)return;let r=e.name.trim();if(v(r)){this.changing=!0;try{if(e.local){let t=await D.load(e.id);t===void 0?n(E(`not_found`)):await D.save(e.id,{...t,meta:{...t.meta,name:r}})}else{let t=this.drafts.find(t=>t.id===e.id),i=t===void 0?`not_found`:await k(t,r,ae);if(typeof i==`string`){n(E(i));return}}this.renaming=null}catch(e){console.error(`scenario editor: renaming the draft failed:`,e),n(t(`scenario_editor.rename_failed`));return}finally{this.changing=!1}await this.listDrafts()}}async deleteDraft(e,r){if(!this.changing&&await h(t(`scenario_editor.delete_draft_confirm`,{name:r}),{confirmText:t(`scenario_editor.delete_draft`)})&&!this.changing){this.changing=!0;try{if(e.local)await D.remove(e.id);else{let t=await A(e.id);t===!0?x(e.id):n(E(t))}}catch(e){console.error(`scenario editor: deleting the draft failed:`,e),n(t(`scenario_editor.delete_failed`))}finally{this.changing=!1}await this.listDrafts()}}openDraft(e){this.leaving=!0,window.location.hash=s(e)}async createBlank(){if(!w(this.width,this.height)||!this.draftNameOk())return;let e=C(this.draftName(),this.width,this.height);await this.create(async()=>({doc:e}))}async createFromStock(){let e=a.find(e=>e.type===this.stockMap);e!==void 0&&this.draftNameOk()&&await this.create(async()=>S(this.draftName(),await te(d,e.type,ne.Normal)))}async create(e){if(this.creating||this.leaving)return;this.creating=!0,this.createError=``;let n=this.closes,r=()=>this.closes!==n;try{let{doc:t,files:n}=await e(),i=await j(t.meta);if(typeof i==`string`){r()||(this.createError=E(i));return}P({id:i.id,doc:t,files:n}),this.isModalOpen&&!r()&&this.openDraft(i.id)}catch(e){console.error(`scenario editor: creating the draft failed:`,e),r()||(this.createError=t(`scenario_editor.create_failed`))}finally{r()||(this.creating=!1)}}draftName(){let e=t(`scenario_editor.untitled`);return this.name.trim()||(v(e)?e:`Untitled scenario`)}draftNameOk(){return this.name.trim()===``||v(this.name.trim())}async pickStockMap(e){this.stockMap=e,this.stockSize=null;let t=a.find(t=>t.type===e);if(t!==void 0)try{let{width:n,height:r}=(await g(t.type)).map;this.stockMap===e&&(this.stockSize={width:n,height:r})}catch(e){console.error(`scenario editor: loading the map's manifest failed:`,e)}}async createFromHeightmap(e){if(this.creating||!this.draftNameOk())return;let r=this.draftName(),i=this.closes,a,o=null;try{o=await oe(e);let i=ce(o.width,o.height);if(i===null){n(t(`scenario_editor.import_heightmap_too_small`,{width:o.width,height:o.height,min:100}));return}let{width:s,height:c}=i;a=le(r,s,c,y(o,s,c))}catch(e){console.error(`scenario editor: reading the heightmap failed:`,e),n(t(`scenario_editor.import_heightmap_failed`));return}finally{o?.close()}this.isModalOpen&&this.closes===i&&!this.creating&&await this.create(async()=>({doc:a}))}async createFromFile(e){if(this.creating||!this.draftNameOk())return;let r=this.name.trim()!==``,i=this.draftName(),a=this.closes,o;try{o=ue.parse(JSON.parse(await e.text()))}catch(e){console.error(`scenario editor: reading the scenario file failed:`,e),n(t(`scenario_editor.import_file_failed`));return}this.isModalOpen&&this.closes===a&&!this.creating&&((r||!v(o.meta.name))&&(o={...o,meta:{...o.meta,name:i}}),await this.create(async()=>({doc:o})))}createPicked(){this.source===`stock`?this.createFromStock():this.source===`blank`?this.createBlank():this.file?.kind===`heightmap`?this.createFromHeightmap(this.file.file):this.file?.kind===`scenario`&&this.createFromFile(this.file.file)}renderBody(){return this.showsNew()?this.renderNew():this.renderList()}renderList(){let e=this.drafts.filter(e=>e.latestVersion===null),n=this.drafts.filter(e=>e.latestVersion!==null),r=(e,n,r,i)=>r===0?p:u`<section class="flex flex-col gap-3" data-section=${e}>
            <h2 class="flex items-baseline gap-2 text-base font-semibold">
              ${t(n)}
              <span class="text-sm font-normal text-white/60">${r}</span>
            </h2>
            ${i()}
          </section>`;return u`<div class="flex flex-col gap-6 p-4 text-sm text-white lg:p-6">
      ${this.listError===``?p:u`<p class="text-red-400" data-list-error>${this.listError}</p>`}
      ${this.listed?p:u`<p class="text-white/60">
              ${t(`scenario_editor.loading`)}
            </p>`}
      ${r(`drafts`,`scenario_editor.drafts`,e.length,()=>u`<ul class=${B}>
            ${e.map(e=>this.renderDraft(e))}
          </ul>`)}
      ${r(`published`,`scenario_editor.published_scenarios`,n.length,()=>u`<ul class=${B}>
            ${n.map(e=>this.renderDraft(e))}
          </ul>`)}
      ${r(`local`,`scenario_editor.local_drafts`,this.localDrafts.length,()=>u`<p class="text-white/60">
              ${t(`scenario_editor.local_drafts_hint`)}
            </p>
            <ul class="flex flex-col gap-2">
              ${this.localDrafts.map(e=>this.renderLocalDraft(e))}
            </ul>`)}
    </div>`}renderDraft(e){let n={id:e.id,local:!1},r=e.latestVersion,i=r===null?this.pictures.get(e.id)??null:re(e.id,r);if(this.isRenaming(n))return u`<li class=${R} data-draft=${e.id}>
        ${L(i,z)}
        <div class="flex flex-col gap-2 px-1 pb-1">
          ${this.renderRenameField()}
        </div>
      </li>`;let a=r===null?[e.documentUpdatedAt?t(`scenario_editor.edited`,{when:_(new Date(e.documentUpdatedAt))}):null]:[t(`scenario_editor.version`,{version:r}),I(e)];return u`<li
      class="${R} transition-colors hover:bg-white/10"
      data-draft=${e.id}
    >
      <!-- The button covers the card, and the icons sit over it. -->
      <button
        type="button"
        class="flex min-w-0 flex-col gap-2 text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-aquarius disabled:opacity-50"
        ?disabled=${this.creating||this.leaving||this.changing}
        @click=${()=>this.openDraft(e.id)}
      >
        ${L(i,z)}
        <span
          class="block w-full min-w-0 px-1 pb-1 ${r===null?`pe-18`:``}"
        >
          <span class="block truncate font-semibold">${e.name}</span>
          <span class="block truncate text-[13px] leading-5 text-white/60"
            >${a.filter(e=>e!==null).join(` · `)}</span
          >
        </span>
      </button>
      ${r===null?u`<span class="absolute end-2 bottom-3 z-10 flex">
              ${this.renderDraftActions(n,e.name)}
            </span>`:p}
    </li>`}renderLocalDraft(e){let n={id:e.id,local:!0};return this.isRenaming(n)?u`<li class=${F} data-local-draft=${e.id}>
        <div class="flex min-w-0 flex-1 flex-col gap-2 p-1">
          ${this.renderRenameField()}
        </div>
      </li>`:u`<li
      class="${F} flex-wrap"
      data-local-draft=${e.id}
    >
      ${L(null,V)}
      <div class="min-w-32 flex-1">
        <div class="truncate font-semibold">${e.name}</div>
        ${typeof e.savedAt==`number`?u`<div class="truncate text-[13px] leading-5 text-white/60">
                ${t(`scenario_editor.edited`,{when:_(new Date(e.savedAt))})}
              </div>`:p}
      </div>
      <button
        type="button"
        class=${W}
        ?disabled=${this.moving!==null||this.changing}
        @click=${()=>void this.moveDraft(e.id)}
      >
        ${t(this.moving===e.id?`scenario_editor.moving`:`scenario_editor.move_to_account`)}
      </button>
      <span class="flex">${this.renderDraftActions(n,e.name)}</span>
    </li>`}isRenaming(e){return this.renaming?.id===e.id&&this.renaming.local===e.local}renderDraftActions(e,n){let r=this.changing||this.creating||this.leaving||this.moving!==null,i=t(`scenario_editor.rename_draft`),a=t(`scenario_editor.delete_draft`);return u`<button
        type="button"
        class=${K}
        title=${i}
        aria-label="${i}: ${n}"
        ?disabled=${r}
        data-rename-draft
        @click=${()=>{this.renaming={...e,name:n},this.focusOn(`[data-rename-draft-input]`)}}
      >
        ${J}
      </button>
      <button
        type="button"
        class=${K}
        title=${a}
        aria-label="${a}: ${n}"
        ?disabled=${r}
        data-delete-draft
        @click=${()=>void this.deleteDraft(e,n)}
      >
        ${de}
      </button>`}renderRenameField(){let e=this.renaming?.name??``,n=v(e.trim());return u`<input
        class=${q}
        maxlength="29"
        aria-label=${t(`scenario_editor.name`)}
        aria-invalid=${!n}
        data-rename-draft-input
        .value=${e}
        @input=${e=>{this.renaming!==null&&(this.renaming={...this.renaming,name:e.target.value})}}
        @keydown=${e=>{e.key===`Enter`?this.saveRename():e.key===`Escape`&&(e.stopPropagation(),this.changing||(this.renaming=null))}}
      />
      ${n?p:Q()}
      <span class="flex gap-2">
        <button
          type="button"
          class=${G}
          ?disabled=${!n||this.changing}
          data-save-rename
          @click=${()=>void this.saveRename()}
        >
          ${t(`scenario_editor.save_name`)}
        </button>
        <button
          type="button"
          class=${W}
          ?disabled=${this.changing}
          @click=${()=>this.renaming=null}
        >
          ${t(`common.cancel`)}
        </button>
      </span>`}renderNew(){return u`<div class="flex min-h-full flex-col text-sm text-white">
      <div class="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <div data-source>
          ${se({ariaLabel:t(`scenario_editor.start_from`),value:this.source,onChange:e=>{this.source=e,this.createError=``},options:[{value:`stock`,label:t(`scenario_editor.from_map`)},{value:`blank`,label:t(`scenario_editor.from_blank`)},{value:`file`,label:t(`scenario_editor.from_file`)}]})}
        </div>
        ${this.source===`stock`?this.renderStock():this.source===`blank`?this.renderBlank():this.renderFiles()}
      </div>
      ${this.renderCreateBar()}
    </div>`}picked(){switch(this.source){case`stock`:{if(this.stockMap===``)return{text:t(`scenario_editor.choose_map`),ok:!1};let e=this.stockSize,n=X(this.stockMap);return e===null?{text:n,ok:!1}:w(e.width,e.height)?{text:`${n}, ${e.width} × ${e.height}`,ok:!0}:{text:$(e),ok:!1,problem:!0}}case`blank`:return w(this.width,this.height)?{text:`${this.width} × ${this.height}`,ok:!0}:{text:t(`scenario_editor.size_rule`,{max:T.toLocaleString()}),ok:!1,problem:!0};case`file`:return this.file===null?{text:t(`scenario_editor.choose_file`),ok:!1}:{text:this.file.file.name,ok:!0}}}renderCreateBar(){let e=this.draftNameOk(),n=this.picked(),r=this.creating||this.leaving;return u`<div
      class="sticky bottom-0 z-10 flex flex-col gap-2 border-t border-white/10 bg-[#101218] px-4 py-3 lg:px-6"
    >
      ${this.createError===``?p:u`<p class="text-red-400" data-create-error>
              ${this.createError}
            </p>`}
      ${e?p:Q()}
      ${n.problem?u`<p class="text-red-400" data-picked>${n.text}</p>`:p}
      <div class="flex flex-wrap items-center gap-3">
        <label class="flex min-w-48 flex-1 items-center gap-3">
          <span class="text-white/60"
            >${t(`scenario_editor.name`)}</span
          >
          <input
            class="${q} flex-1"
            maxlength="29"
            placeholder=${t(`scenario_editor.untitled`)}
            aria-invalid=${!e}
            .value=${this.name}
            @input=${e=>this.name=e.target.value}
          />
        </label>
        ${n.problem?p:u`<span
                class="max-w-72 min-w-0 truncate text-white/60"
                title=${n.text}
                data-picked
                >${n.text}</span
              >`}
        <button
          type="button"
          class="${G} max-sm:w-full"
          ?disabled=${!e||!n.ok||r}
          data-create
          @click=${()=>this.createPicked()}
        >
          ${t(r?`scenario_editor.loading`:`scenario_editor.create`)}
        </button>
      </div>
    </div>`}renderStock(){let e=t(`map_component.search_maps`);return u`<input
        type="search"
        class=${q}
        placeholder=${e}
        aria-label=${e}
        .value=${this.mapSearch}
        @input=${e=>this.mapSearch=e.target.value}
      />
      <map-picker
        .selectedMap=${this.stockMap}
        .searchQuery=${this.mapSearch}
        .hideRandom=${!0}
        .unavailable=${pe}
        .onSelectMap=${e=>void this.pickStockMap(e)}
      ></map-picker>`}renderBlank(){let e=(e,n,r)=>u`<label class="flex items-center gap-2">
        <span class="text-white/60">${t(e)}</span>
        <input
          type="number"
          step="4"
          min=${100}
          max=${T}
          class="${q} w-24"
          .value=${String(n)}
          @input=${e=>r(Number(e.target.value))}
        />
      </label>`;return u`<div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        ${fe.map(e=>u`<button
              type="button"
              class="flex flex-col rounded-xl border border-white/10 bg-white/5 p-3 text-left transition-colors hover:bg-white/10 aria-pressed:border-aquarius aria-pressed:bg-malibu-blue/20 ${H}"
              aria-pressed=${this.width===e.width&&this.height===e.height}
              data-size="${e.width}x${e.height}"
              @click=${()=>{this.width=e.width,this.height=e.height}}
            >
              <span class="grid h-24 place-items-center self-stretch">
                <span
                  class="block rounded-xs border border-white/60 bg-white/10"
                  style="width: ${e.width/Y}px; height: ${e.height/Y}px"
                ></span>
              </span>
              <span class="font-semibold">${t(e.label)}</span>
              <span class="text-[13px] leading-5 text-white/60"
                >${e.width} × ${e.height}</span
              >
              <span class="text-[13px] leading-5 text-white/60"
                >${t(`scenario_editor.same_size_as`,{map:X(e.like)})}</span
              >
            </button>`)}
      </div>
      <div class="flex flex-col gap-3">
        <h2 class="font-semibold">
          ${t(`scenario_editor.own_size`)}
        </h2>
        <div class="flex flex-wrap items-center gap-4">
          ${e(`scenario_editor.width`,this.width,e=>this.width=e)}
          ${e(`scenario_editor.height`,this.height,e=>this.height=e)}
        </div>
      </div>`}renderFiles(){let e=(e,n,r,i)=>u`<label
        class="relative flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors hover:bg-white/10 has-focus-visible:outline-2 has-focus-visible:outline-aquarius ${this.file?.kind===e?`border-aquarius bg-malibu-blue/20`:`border-white/10 bg-white/5`}"
      >
        <span class="min-w-0 flex-1">
          <span class="block font-semibold">${t(r)}</span>
          <span class="block text-[13px] leading-5 text-white/60">${i}</span>
        </span>
        <span class=${W} aria-hidden="true"
          >${t(`scenario_editor.browse_files`)}</span
        >
        <input
          type="file"
          accept=${n}
          class="sr-only"
          @change=${t=>{let n=t.target,r=n.files?.[0];n.value=``,r!==void 0&&(this.file={kind:e,file:r})}}
        />
      </label>`;return u`${e(`heightmap`,`image/png`,`scenario_editor.file_heightmap`,t(`scenario_editor.heightmap_hint`,{min:100,max:T.toLocaleString()}))}
    ${e(`scenario`,`.json,application/json`,`scenario_editor.file_scenario`,t(`scenario_editor.file_scenario_hint`))}`}};c([l()],Z.prototype,`drafts`,void 0),c([l()],Z.prototype,`pictures`,void 0),c([l()],Z.prototype,`listed`,void 0),c([l()],Z.prototype,`makingNew`,void 0),c([l()],Z.prototype,`source`,void 0),c([l()],Z.prototype,`mapSearch`,void 0),c([l()],Z.prototype,`file`,void 0),c([l()],Z.prototype,`listError`,void 0),c([l()],Z.prototype,`localDrafts`,void 0),c([l()],Z.prototype,`moving`,void 0),c([l()],Z.prototype,`renaming`,void 0),c([l()],Z.prototype,`changing`,void 0),c([l()],Z.prototype,`name`,void 0),c([l()],Z.prototype,`width`,void 0),c([l()],Z.prototype,`height`,void 0),c([l()],Z.prototype,`stockMap`,void 0),c([l()],Z.prototype,`stockSize`,void 0),c([l()],Z.prototype,`creating`,void 0),c([l()],Z.prototype,`createError`,void 0),c([l()],Z.prototype,`leaving`,void 0),Z=c([e(`scenario-editor-modal`)],Z);var Q=()=>u`<span class="text-sm text-red-400" data-name-invalid>
    ${t(`scenario_editor.name_invalid`)}
  </span>`,$=e=>t(`scenario_editor.stock_too_large`,{width:e.width,height:e.height,max:T.toLocaleString()}),pe=e=>w(e.width,e.height)?null:$(e);export{Z as ScenarioEditorModal};