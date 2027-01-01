(function(){let e=`ff_reviewer_filter`,t=[`#7c3aed`,`#0f766e`,`#be185d`,`#1d4ed8`,`#92400e`,`#4d7c0f`,`#475569`];function n(e){let n=[...e].sort((e,t)=>e.createdAt.localeCompare(t.createdAt)),r=new Map;for(let{reviewer:e,own:i,status:a}of n){let n=r.get(e.id)??{id:e.id,name:e.name,own:!1,openCount:0,color:t[r.size%t.length]??t[0]};n.own||=i===!0,a!==`resolved`&&a!==`closed`&&n.openCount++,r.set(e.id,n)}return[...r.values()].sort((e,t)=>Number(t.own)-Number(e.own)||e.name.localeCompare(t.name))}function r(t){try{let n=JSON.parse(t().getItem(e)??`[]`);return new Set(Array.isArray(n)?n.filter(e=>typeof e==`string`):[])}catch{return new Set}}function i(t,n){try{n.size===0?t().removeItem(e):t().setItem(e,JSON.stringify([...n]))}catch{}}function a(e){let t=r(e),a=t,o=[];function s(n){t=n,i(e,n)}return{get reviewers(){return o},get selection(){return a},apply(e){return o=n(e),a=new Set(o.filter(({id:e})=>t.has(e)).map(({id:e})=>e)),a.size===o.length&&(a=new Set,o.length>1&&s(a)),a.size===0?e:e.filter(({reviewer:e})=>a.has(e.id))},select:s,reveal({reviewer:e}){return a.size>0&&!a.has(e.id)?(s(new Set([...a,e.id])),!0):(a.size===0&&t.has(e.id)&&s(new Set),!1)}}}function o(e,t,n,r){let i=e.createElement(`button`);return i.type=`button`,i.className=t,i.textContent=n,i.addEventListener(`click`,r),i}function s({document:e,container:t,labels:n,position:r,storage:i,onChange:s}){let c=new CSSStyleSheet;c.replaceSync(`
  .toolbar[data-controls="5"][data-state="expanded"] {
    height: 184px;
  }

  /* The Reviewer filter hides someone's Feedback. */
  .toolbar[data-filtered]::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #fbbf24;
    pointer-events: none;
  }

  .pins[data-by-reviewer] .pin-label {
    border-color: #fff;
    background-color: var(--ff-reviewer-color);
    color: #fff;
  }

  .pins[data-by-reviewer] .pin-number {
    color: inherit;
  }

  .list-summary {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    padding: 6px 14px;
    border-bottom: 1px solid #3f3f46;
    font-size: 11px;
  }

  .list-summary span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .reviewers {
    width: 260px;
  }

  .reviewers input {
    flex: none;
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--ff-accent);
  }

  .reviewer-count {
    min-width: 22px;
    padding: 2px 6px;
    border: 1px solid #fff;
    border-radius: 999px;
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    text-align: center;
  }

  .reviewer-shortcuts {
    display: flex;
    flex: none;
    gap: 6px;
    padding: 10px 14px;
    border-bottom: 1px solid #3f3f46;
  }

  .reviewer-shortcut {
    all: initial;
    padding: 4px 10px;
    border: 1px solid #52525b;
    border-radius: 999px;
    color: var(--ff-foreground);
    font: 12px/1.4 var(--ff-font-family);
    cursor: pointer;
  }

  .reviewer-shortcut[aria-pressed="true"] {
    background-color: var(--ff-foreground);
    color: var(--ff-background);
  }

  .reviewer-shortcut:focus-visible,
  .reviewers input:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }
`),t.adoptedStyleSheets=[...t.adoptedStyleSheets,c];let l=a(i);function u(e){l.select(e),s()}let d=()=>u(new Set),f=()=>l.reviewers.find(({own:e})=>e),p=e.createElement(`div`);p.className=`list reviewers`,p.setAttribute(`part`,`reviewers`),p.setAttribute(`role`,`region`),p.setAttribute(`aria-label`,n.reviewerFilterTitle),p.dataset.from=r.includes(`right`)?`right`:`left`,p.hidden=!0;let m=e.createElement(`div`);m.className=`list-header`;let h=e.createElement(`span`);h.className=`list-title`,h.textContent=n.reviewerFilterTitle,m.append(h);let g=o(e,`reviewer-shortcut`,n.reviewerFilterEveryone,d),_=o(e,`reviewer-shortcut`,n.reviewerFilterOnlyMe,()=>{let e=f();e&&u(new Set([e.id]))}),v=e.createElement(`div`);v.className=`reviewer-shortcuts`,v.append(g,_);let y=e.createElement(`ul`);y.className=`list-rows`,p.append(m,v,y);let b=e.createElement(`div`);b.className=`list-summary`,b.hidden=!0;let x=e.createElement(`span`);b.append(x,o(e,`list-toggle`,n.reviewerFilterEveryone,d));function S({id:t,name:r,own:i,openCount:a,color:o}){let s=e.createElement(`input`);s.type=`checkbox`,s.value=t,s.checked=l.selection.has(t),s.addEventListener(`change`,()=>{let e=new Set(l.selection);s.checked?e.add(t):e.delete(t),u(e)});let c=e.createElement(`span`);c.className=`list-item-text`,c.textContent=i?`${r} (${n.reviewerFilterYou})`:r;let d=e.createElement(`span`);d.className=`reviewer-count`,d.style.backgroundColor=o,d.textContent=String(a);let f=e.createElement(`label`);f.className=`list-item`,f.append(s,c,d);let p=e.createElement(`li`);return p.append(f),p}function C(e){return Array.from(y.querySelectorAll(`input`)).find(({value:t})=>t===e)}function w(){let{reviewers:e,selection:t}=l,n=f();g.setAttribute(`aria-pressed`,String(t.size===0)),_.hidden=!n,_.setAttribute(`aria-pressed`,String(n!==void 0&&t.size===1&&t.has(n.id)));let r=p.getRootNode().activeElement,i=r instanceof HTMLInputElement&&y.contains(r)?r.value:void 0;y.replaceChildren(...e.map(S)),i&&C(i)?.focus(),b.hidden=t.size===0,x.textContent=e.filter(({id:e})=>t.has(e)).map(({name:e})=>e).join(`, `)}return{element:p,summary:b,setOpen(e){p.hidden=!e},get isOpen(){return!p.hidden},get offered(){return l.reviewers.length>1},get names(){return x.textContent},get colors(){return new Map(l.reviewers.map(({id:e,color:t})=>[e,t]))},apply(e){let t=l.apply(e);return w(),t},reveal:l.reveal}}Object.assign(window,{FasterFixesReviewerFilter:{createReviewerFilterPanel:s}})})();