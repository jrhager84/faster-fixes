(function(){function e(e,t,n,r){let i=null;return()=>(i??=new Promise(i=>{let a=e.createElement(`script`);a.src=t,a.async=!0,n&&(a.nonce=n),a.addEventListener(`load`,()=>i(r(e.defaultView))),a.addEventListener(`error`,()=>i(null)),e.head.appendChild(a)}).catch(()=>null),i)}function t(e,t){return`https://app.siteproofr.com/widget/1.7.1-sp.1/${t}`}function n(e){let t=e?.FasterFixesAttachments;return typeof t==`object`&&t&&`createAttachmentTray`in t&&typeof t.createAttachmentTray==`function`?t:null}function r(r,i,a){return e(r,t(i,`attachments.iife.js`),a,n)}function i(e){let t=e?.FasterFixesConversation;return typeof t==`object`&&t&&`createConversationPanel`in t&&typeof t.createConversationPanel==`function`?t:null}function a(n,r,a){return e(n,t(r,`conversation.iife.js`),a,i)}function o(e){let t=e?.FasterFixesReviewerFilter;return typeof t==`object`&&t&&`createReviewerFilterPanel`in t&&typeof t.createReviewerFilterPanel==`function`?t:null}function s(n,r,i){return e(n,t(r,`reviewer-filter.iife.js`),i,o)}let c=[`bottom-right`,`bottom-left`,`top-right`,`top-left`,`middle-right`,`middle-left`],l={new:`#ef4444`,in_progress:`#f59e0b`,resolved:`#22c55e`,closed:`#6b7280`},u=[[`year`,365*86400],[`month`,30*86400],[`day`,86400],[`hour`,3600],[`minute`,60]];function d(e,t){let n=(t.getTime()-e.getTime())/1e3;for(let[e,t]of u){let r=Math.floor(n/t);if(r>=1)return`${r} ${e}${r===1?``:`s`} ago`}return`just now`}function f(e){let t=Math.floor(e/60),n=e%60;return t===0?`${n} s`:n===0?`${t} min`:`${t} min ${n} s`}let p={submitButton:`Submit`,cancelButton:`Cancel`,textareaPlaceholder:`Describe the issue...`,successMessage:`Feedback sent`,closeButton:`Close`,retryButton:`Retry`,errorMessage:`Something went wrong`,deleteConfirm:`Delete this feedback?`,deleteButton:`Delete`,editButton:`Edit`,saveButton:`Save`,showResolved:`Show resolved`,hideResolved:`Hide resolved`,feedbackListTitle:`Feedback`,emptyList:`No feedback on this page`,startFeedback:`Start feedback`,exitFeedbackMode:`Exit feedback mode`,showFeedbackList:`Show feedback list`,hideFeedbackList:`Hide feedback list`,showReviewerFilter:`Choose whose feedback to show`,hideReviewerFilter:`Close reviewer filter`,reviewerFilterTitle:`Show feedback from`,reviewerFilterEveryone:`Everyone`,reviewerFilterOnlyMe:`Only me`,reviewerFilterYou:`you`,showMarkers:`Show markers`,hideMarkers:`Hide markers`,annotationHint:`Click an element, or drag to select an area.`,brandingLink:`Powered by FasterFixes`,pinAriaLabel:e=>`Feedback: ${e}`,visitorName:`Your name`,visibleToEveryone:`Visible to the team and to anyone visiting this site.`,visibleToTeam:`Visible to the team only.`,openFeedbackRefused:`Feedback cannot be sent right now. Try again later.`,recordingIncluded:e=>e>=30?`Includes the last minute on this page.`:`Includes the last ${e===1?`second`:`${e} seconds`} on this page.`,narratedStart:`Record with your voice`,narratedConsent:`The page as displayed and your voice are recorded and sent to the team. What you type in fields is never captured.`,narratedLimits:e=>`Up to ${e===1?`1 minute`:`${e} minutes`}. You can discard it before sending.`,narratedStartButton:`Start recording`,narratedMicrophonePromptTitle:`Allow the microphone`,narratedMicrophonePrompt:`Your browser is asking. A recording needs your voice.`,narratedStatus:`Recording the page and your voice`,narratedStop:`Stop recording`,narratedDiscard:`Discard recording`,narratedDiscardConfirm:`Discard?`,narratedTimeLeft:e=>`${e} s left`,narratedResumed:`Recording resumed.`,narratedMicrophonePaused:`Microphone paused. Answer your browser to continue.`,narratedReadyTitle:`Recording ready`,narratedStoppedTitle:`Recording stopped`,narratedUnsentTitle:`A recording was not sent`,narratedStoppedAtLimit:`It stopped at the limit.`,narratedStoppedOnPageLoad:`It stopped when the page changed and could not continue.`,narratedDuration:f,narratedFallbackTitle:e=>`Recording, ${e}`,narratedNotePlaceholder:`Add a note (optional)`,narratedSendButton:`Send`,narratedSendCapturedButton:`Send what was captured`,narratedDiscardButton:`Discard`,narratedRecordAgain:`Record again`,narratedSending:e=>`Sending recording, ${e}%`,narratedKeepPageOpen:`Keep this page open until it is sent.`,narratedSent:`Recording sent.`,narratedSendFailedTitle:`The recording could not be sent`,narratedKeptLocally:`It is kept on this device for 24 hours.`,narratedPlanRefused:`This site can no longer receive recordings.`,narratedMicrophoneRefusedTitle:`The microphone is off`,narratedMicrophoneRefused:`A recording needs your voice. Allow the microphone for this site in your browser, or leave a written comment.`,narratedUnavailableTitle:`Recording is unavailable here`,narratedUnavailable:`This site does not allow the microphone. You can leave a written comment.`,narratedCommentInstead:`Comment on an element`,attachFiles:`Attach files`,removeAttachment:e=>`Remove ${e}`,attachmentUploading:`Uploading…`,attachmentLimitReached:`You can attach up to 5 files.`,attachmentTypeRefused:e=>`${e} was not added. This file type is not supported.`,attachmentTooLarge:e=>`${e} was not added. Files other than images must be 4 MB or less.`,attachmentFailed:e=>`${e} could not be added.`,attachmentResizing:`Resizing…`,attachmentResized:(e,t)=>`${e} was resized from ${t} to fit the 4 MB limit.`,attachmentGifTooLarge:e=>`${e} was not added. GIF files must be 4 MB or less.`,attachmentResizeFailed:e=>`${e} was not added. This image could not be resized.`,conversationTitle:`Your feedback`,recordingVoice:`Voice of the recording`,recordingVoiceFailed:`The voice could not be played.`,transcriptNote:`Transcribed automatically`,statusNew:`New`,statusInProgress:`In Progress`,statusResolved:`Resolved`,statusArchived:`Archived`,repliesTitle:`Replies`,noReplies:`No replies yet.`,repliesLoading:`Loading replies…`,repliesFailed:`The replies could not be loaded.`,replyTime:e=>d(e,new Date),replyPlaceholder:`Write a reply`,sendReply:`Send reply`,replyFailed:`Your reply was not sent. Try again.`,openAttachmentImage:e=>`Open ${e}`,downloadAttachment:`Download`,feedbackUnavailable:`This feedback is no longer available.`},m=`ff_reviewer_token`,h=`ff_token`,g=`ff_feedback`,_=[`token`,`accesstoken`,`refreshtoken`,`idtoken`,`key`,`apikey`,`secret`,`clientsecret`,`password`,`passwd`,`pwd`,`auth`,`authorization`,`bearer`,`session`,`sessionid`,`sid`,`signature`,`sig`,`email`,`jwt`];var v=class{apiKey;apiOrigin;constructor(e){this.apiKey=e.apiKey,this.apiOrigin=(e.apiOrigin??`https://www.faster-fixes.com`).replace(/\/$/,``)}headers(e){let t={"X-API-Key":this.apiKey};return e&&(t[`X-Reviewer-Token`]=e),t}async send(e,t){let n=await fetch(`${this.apiOrigin}${e}`,t);if(!n.ok){let e=await n.json().catch(()=>null);throw x(n.status,e)}return n}async request(e,t){let n=await this.send(e,t);if(n.status!==204)return n.json()}async getConfig(e){return this.request(`/api/v1/widget/config`,{method:`GET`,headers:this.headers(e)})}async getVisitorAccess(){let e=new URLSearchParams({project:this.apiKey}).toString();return this.request(`/api/v1/widget/visitor?${e}`,{method:`GET`})}async createReviewer(e,t){return this.request(`/api/v1/widget/reviewer`,{method:`POST`,headers:{...this.headers(t),"Content-Type":`application/json`},body:JSON.stringify({name:e})})}async getFeedback(e,t){let n=t?`?${new URLSearchParams({url:t}).toString()}`:``;return this.request(`/api/v1/feedback${n}`,{method:`GET`,headers:this.headers(e)})}async createFeedback(e,t,n){let r=new FormData;return r.append(`data`,JSON.stringify(e)),n&&r.append(`screenshot`,n,`screenshot.png`),this.request(`/api/v1/feedback`,{method:`POST`,headers:this.headers(t),body:r})}async updateFeedback(e,t,n){return this.request(`/api/v1/feedback/${e}`,{method:`PUT`,headers:{...this.headers(n),"Content-Type":`application/json`},body:JSON.stringify(t)})}async deleteFeedback(e,t){return this.request(`/api/v1/feedback/${e}`,{method:`DELETE`,headers:this.headers(t)})}async attachScreenshot(e,t,n){let r=new FormData;r.append(`screenshot`,t,`screenshot.png`),await this.request(`/api/v1/feedback/${e}/screenshot`,{method:`PUT`,headers:this.headers(n),body:r})}async attachRecording(e,t,n,r){let i=new FormData;i.append(`recording`,t,`recording.gz`),i.append(`durationMs`,String(n.durationMs)),i.append(`formatVersion`,String(n.formatVersion)),await this.request(`/api/v1/feedback/${e}/recording`,{method:`PUT`,headers:this.headers(r),body:i})}async uploadAttachment({file:e,filename:t,contentType:n},r){let i=new FormData;return i.append(`file`,e.slice(0,e.size,n),t),this.request(`/api/v1/feedback/attachments`,{method:`POST`,headers:this.headers(r),body:i})}async getReplies(e,t){return this.request(`/api/v1/feedback/${encodeURIComponent(e)}/replies`,{method:`GET`,headers:this.headers(t)})}async getRecordingAudio(e,t){return(await this.send(`/api/v1/feedback/${encodeURIComponent(e)}/audio`,{method:`GET`,headers:this.headers(t)})).blob()}async createReply(e,t,n){return this.request(`/api/v1/feedback/${encodeURIComponent(e)}/replies`,{method:`POST`,headers:{...this.headers(n),"Content-Type":`application/json`},body:JSON.stringify(t)})}sendNarratedRecording({recordingId:e,data:t,events:n,audio:r},i,{onProgress:a}={}){let o=new FormData;o.append(`data`,JSON.stringify(t)),o.append(`events`,n,`events.gz`),r.forEach((e,t)=>{o.append(`audio`,e,`audio-${t}`)});let s=new URLSearchParams({recordingId:e}).toString(),c=`${this.apiOrigin}/api/v1/feedback/narrated-recording?${s}`;return new Promise(e=>{let t=new XMLHttpRequest;t.open(`POST`,c);for(let[e,n]of Object.entries(this.headers(i)))t.setRequestHeader(e,n);a&&(t.upload.onprogress=e=>{e.lengthComputable&&e.total>0&&a(e.loaded/e.total)}),t.onload=()=>e(b(t)),t.onerror=()=>e({outcome:`failed`,status:0}),t.onabort=()=>e({outcome:`failed`,status:0}),t.ontimeout=()=>e({outcome:`failed`,status:0}),t.send(o)})}};function y(e){try{return JSON.parse(e)}catch{return null}}function b(e){let t=y(e.responseText);return e.status===200||e.status===201?typeof t==`object`&&t&&`id`in t?{outcome:`sent`,feedback:t}:{outcome:`failed`,status:e.status}:e.status===403&&typeof t==`object`&&t&&`code`in t&&t.code===`RESOURCE_LIMIT_EXCEEDED`?{outcome:`plan-refused`}:{outcome:`failed`,status:e.status}}function x(e,t){return typeof t!=`object`||!t?new S(e,`Request failed`):new S(e,`error`in t&&typeof t.error==`string`?t.error:`Request failed`,`details`in t?t.details:void 0)}var S=class extends Error{constructor(e,t,n){super(t),this.status=e,this.details=n,this.name=`ApiError`}};let C=[...new Map(Object.entries({"image/png":[`png`],"image/jpeg":[`jpg`,`jpeg`],"image/webp":[`webp`],"image/gif":[`gif`],"application/pdf":[`pdf`],"text/plain":[`txt`,`log`],"text/csv":[`csv`],"application/json":[`json`],"application/vnd.openxmlformats-officedocument.wordprocessingml.document":[`docx`],"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":[`xlsx`],"application/vnd.openxmlformats-officedocument.presentationml.presentation":[`pptx`]}).flatMap(([e,t])=>t.map(t=>[t,e]))).keys()].map(e=>`.${e}`).join(`,`);function w(e){return e.toLowerCase().replace(/[_-]/g,``)}let T=new Set(_.map(w));function E(e){return T.has(w(e))}function D(e){try{let t=typeof window<`u`?window.location.href:void 0,n=new URL(e,t),r=[...n.searchParams.keys()],i=!1;for(let e of r)E(e)&&(n.searchParams.set(e,`[redacted]`),i=!0);return i?n.toString():e}catch{return e}}let O=[`log`,`info`,`warn`,`error`,`debug`];function k(e){let t=e.maxEntries??50,n=e.maxMessageBytes??2048,r=null;try{r=new URL(e.apiOrigin).host}catch{r=null}let i=[],a=[],o=new Set;function s(e){o.forEach(t=>{try{t(e)}catch{}})}function c(e){i.push(e),i.length>t&&i.shift(),s({stream:`console`,entry:e})}function l(e,n,r,i){try{let o={method:e,url:D(n),status:r,duration:Date.now()-i,timestamp:i};a.push(o),a.length>t&&a.shift(),s({stream:`network`,entry:o})}catch{}}function u(e){if(!r)return!1;try{return new URL(e,window.location.href).host===r}catch{return!1}}let d=!1,f=console,p=new Map,m=null,h=null,g=null,_=new WeakMap;function v(){if(!(d||typeof window>`u`)){d=!0;for(let e of O){let t=f[e];typeof t==`function`&&(p.set(e,t),f[e]=(...r)=>{try{c({level:e,message:A(r,n),timestamp:Date.now()})}catch{}t.apply(console,r)})}if(typeof window.fetch==`function`){m=window.fetch;let e=m;window.fetch=function(...t){let[n,r]=t,i=Date.now(),a=(r?.method??(n instanceof Request?n.method:`GET`)).toUpperCase(),o=n instanceof Request?n.url:String(n),s=e.apply(window,t);return u(o)||s.then(e=>l(a,o,e.status,i),()=>l(a,o,0,i)),s}}if(typeof XMLHttpRequest<`u`){h=XMLHttpRequest.prototype.open,g=XMLHttpRequest.prototype.send;let e=h,t=g;XMLHttpRequest.prototype.open=function(t,n,...r){return _.set(this,{method:String(t).toUpperCase(),url:String(n)}),e.apply(this,[t,n,...r])},XMLHttpRequest.prototype.send=function(...e){let n=_.get(this);if(n&&!u(n.url)){let e=Date.now();this.addEventListener(`loadend`,()=>{l(n.method,n.url,this.status,e)})}return t.apply(this,e)}}}}function y(){if(d){d=!1;for(let[e,t]of p)f[e]=t;p.clear(),m&&=(window.fetch=m,null),h&&=(XMLHttpRequest.prototype.open=h,null),g&&=(XMLHttpRequest.prototype.send=g,null)}}function b(){return{console:i.slice(),network:a.slice()}}function x(){i.length=0,a.length=0}function S(e){return o.add(e),()=>{o.delete(e)}}return{start:v,stop:y,snapshot:b,reset:x,subscribe:S}}function A(e,t){let n=e.map(j).join(` `);return n.length<=t?n:`${n.slice(0,t)}… [truncated]`}function j(e){if(typeof e==`string`)return e;if(e===null)return`null`;if(e===void 0)return`undefined`;if(e instanceof Error)return`${e.name}: ${e.message}`;if(typeof e==`function`)return`[Function]`;if(typeof e==`number`||typeof e==`boolean`||typeof e==`bigint`||typeof e==`symbol`)return String(e);try{let t=new WeakSet;return JSON.stringify(e,(e,n)=>{if(typeof n==`bigint`)return n.toString();if(typeof n==`function`)return`[Function]`;if(typeof n==`object`&&n){if(t.has(n))return`[Circular]`;if(t.add(n),typeof Node<`u`&&n instanceof Node)return`[${n.nodeName}]`}return n})??`[Unserializable]`}catch{return`[Unserializable]`}}function M(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function N(e){return e===null?!0:typeof e==`number`?Number.isFinite(e):typeof e==`string`||typeof e==`boolean`}function P(e){let t=[];if(!M(e))return t.push({kind:`not-an-object`,message:`customMetadata must be a plain object; it was ignored.`}),{customMetadata:{},warnings:t};let n=[],r=new Set;for(let[i,a]of Object.entries(e)){if(!N(a)){t.push({kind:`value-dropped`,key:i,message:`customMetadata "${i}" was dropped: values must be a string, a finite number, a boolean or null.`});continue}if(n.length>=50){t.push({kind:`too-many-keys`,key:i,message:`customMetadata "${i}" was dropped: at most 50 keys are kept.`});continue}let e=i;if(e.length>40&&(e=e.slice(0,40),t.push({kind:`key-truncated`,key:i,message:`customMetadata key "${i}" was truncated to 40 characters.`})),r.has(e)){t.push({kind:`duplicate-key`,key:i,message:`customMetadata "${i}" was dropped: its truncated key "${e}" is already used.`});continue}let o=a;typeof o==`string`&&o.length>500&&(o=o.slice(0,500),t.push({kind:`value-truncated`,key:i,message:`customMetadata "${i}" value was truncated to 500 characters.`})),E(i)&&t.push({kind:`sensitive-key`,key:i,message:`customMetadata "${i}" looks sensitive; it is sent unredacted and shown to your team and in mirrored Issues.`}),r.add(e),n.push([e,o])}return{customMetadata:Object.fromEntries(n),warnings:t}}let F=/^([^?#]*)(?:\?([^#]*))?(.*)$/s;function I(e){try{return decodeURIComponent(e.replace(/\+/g,` `))}catch{return e}}function L(e){return e.split(`&`).map(e=>{let[t=``,...n]=e.split(`=`);return{pair:e,name:I(t),value:n.join(`=`)}})}function R(e,t){let n=F.exec(e)?.[2],r=n&&L(n).find(e=>e.name===t);return r?I(r.value):null}function z(e,...t){let[,n,r,i]=F.exec(e)??[];if(!r)return e;let a=L(r),o=a.filter(e=>!t.includes(e.name));if(o.length===a.length)return e;let s=o.map(e=>e.pair).join(`&`);return`${n}${s?`?${s}`:``}${i}`}function ee(){if(typeof window>`u`)return null;let e=window.location.href,t=R(e,h);return t?(te(t),window.history.replaceState(window.history.state,``,z(e,h)),t):B()}function te(e){try{localStorage.setItem(m,e)}catch{}}function B(){try{return localStorage.getItem(m)}catch{return null}}function V(e){try{return document.querySelectorAll(e).length===1}catch{return!1}}function ne(e){return!!(e.startsWith(`_`)||/[_-][a-z0-9]{5,}$/i.test(e)||e.startsWith(`[`)||e.includes(`:[`))}function H(e){return e.includes(`:`)}function re(e){if(!(e instanceof HTMLElement))return!0;let t=e.getBoundingClientRect();if(t.width===0&&t.height===0)return!1;let n=window.getComputedStyle(e);return n.display!==`none`&&n.visibility!==`hidden`}function ie(e){let t=[],n=e;for(;n&&n!==document.documentElement;){let e=n.tagName.toLowerCase();if(n.id&&!H(n.id)){t.unshift(`#${CSS.escape(n.id)}`);break}let r=n.parentElement;if(r){let t=n.tagName,i=Array.from(r.children).filter(e=>e.tagName===t);if(i.length>1){let t=i.indexOf(n)+1;e+=`:nth-of-type(${t})`}}t.unshift(e),n=r}return t.join(` > `)}function ae(e){let t={},n=e.getAttribute(`data-testid`);if(n){let e=`[data-testid="${CSS.escape(n)}"]`;V(e)&&(t.dataTestId=e)}if(e.id&&!H(e.id)){let n=`#${CSS.escape(e.id)}`;V(n)&&(t.id=n)}let r=e.getAttribute(`name`);if(r&&/^(input|textarea|select)$/i.test(e.tagName)){let n=e.tagName.toLowerCase(),i=e.getAttribute(`type`),a=`${n}[name="${CSS.escape(r)}"]${i?`[type="${CSS.escape(i)}"]`:``}`;V(a)&&(t.name=a)}let i=e.getAttribute(`placeholder`);if(i&&/^(input|textarea)$/i.test(e.tagName)){let n=`${e.tagName.toLowerCase()}[placeholder="${CSS.escape(i)}"]`;V(n)&&(t.placeholder=n)}let a=e.getAttribute(`aria-label`);if(a){let n=`${e.tagName.toLowerCase()}[aria-label="${CSS.escape(a)}"]`;V(n)&&(t.ariaLabel=n)}let o=Array.from(e.classList).filter(e=>!ne(e));if(o.length>0){let n=`${e.tagName.toLowerCase()}${o.map(e=>`.${CSS.escape(e)}`).join(``)}`;V(n)&&(t.stableClasses=n)}return t.nthOfType=ie(e),{best:t.dataTestId??t.id??t.name??t.placeholder??t.ariaLabel??t.stableClasses??t.nthOfType,strategies:t}}function U(e,t){let n=null;function r(e){try{let t=Array.from(document.querySelectorAll(e));return t.length===0?null:(t.find(re)??null)||(n??=t[0]??null,null)}catch{return null}}if(e){let t=r(e);if(t)return t}if(!t)return n;let i=[t.dataTestId,t.id,t.name,t.placeholder,t.ariaLabel,t.stableClasses,t.nthOfType];for(let t of i){if(!t||t===e)continue;let n=r(t);if(n)return n}return n}function oe(e){let t=e.tagName.toLowerCase(),n=e.getAttribute(`aria-label`)??e.placeholder??e.getAttribute(`alt`)??e.getAttribute(`title`)??e.textContent.trim().slice(0,50),r=e.getAttribute(`type`),i=e.getAttribute(`role`),a=t;return r&&t===`input`&&(a+=`[type="${r}"]`),i&&(a+=`[role="${i}"]`),n&&(a+=` "${n}"`),a}function se(e,t=200){let n=[],r=e.previousElementSibling?.textContent.trim();r&&n.push(r);let i=e.textContent.trim();i&&n.push(i);let a=e.nextElementSibling?.textContent.trim();a&&n.push(a);let o=n.join(` | `);return o.length>t?`${o.slice(0,t)}...`:o}function ce(e){let t=Object.keys(e).find(e=>e.startsWith(`__reactFiber$`));return t?Reflect.get(e,t)??null:null}function le(e){if(typeof e!=`function`&&(typeof e!=`object`||!e))return null;let t=e;return t.displayName??t.name??t.render?.displayName??t.render?.name??null}function ue(e){try{let t=ce(e);if(!t)return null;let n=[],r=0;for(;t&&r<30;){let e=le(t.type);e&&!e.startsWith(`_`)&&n.unshift(`<${e}>`),t=t.return??null,r++}return n.length>0?n.join(` `):null}catch{return null}}function de(e){let t=e.fileName??``;if(!t)return null;let n=t.replace(/^webpack-internal:\/\/\//,``).replace(/^\(rsc\)\//,``).replace(/^\.\//,``);return e.lineNumber?`${n}:${e.lineNumber}`:n}function fe(e){try{let t=ce(e);if(!t)return null;let n=0;for(;t&&n<10;){let e=t._debugSource?de(t._debugSource):null;if(e)return e;t=t.return??null,n++}return null}catch{return null}}function pe(e,t){return{elementDescription:oe(e),reactComponentPath:ue(e),sourceFile:fe(e),nearbyText:se(e),selectors:t}}function me(){if(typeof window>`u`)return{browserName:`Unknown`,browserVersion:`0`,os:`Unknown`,viewportWidth:0,viewportHeight:0};let e=navigator.userAgent,t=he(e);return{browserName:t,browserVersion:ge(e,t),os:_e(e,navigator.maxTouchPoints),viewportWidth:window.innerWidth,viewportHeight:window.innerHeight}}function he(e){return e.includes(`Firefox`)?`Firefox`:e.includes(`Edg/`)?`Edge`:e.includes(`Chrome`)&&!e.includes(`Edg/`)?`Chrome`:e.includes(`Safari`)&&!e.includes(`Chrome`)?`Safari`:e.includes(`Opera`)||e.includes(`OPR`)?`Opera`:`Unknown`}function ge(e,t){let n={Firefox:/Firefox\/([\d.]+)/,Edge:/Edg\/([\d.]+)/,Chrome:/Chrome\/([\d.]+)/,Safari:/Version\/([\d.]+)/,Opera:/(?:Opera|OPR)\/([\d.]+)/}[t];return n?e.match(n)?.[1]??`0`:`0`}function _e(e,t){return e.includes(`Windows`)?`Windows`:e.includes(`Android`)?`Android`:/iPhone|iPad|iPod/.test(e)||e.includes(`Macintosh`)&&t>1?`iOS`:e.includes(`Mac OS`)?`macOS`:e.includes(`Linux`)?`Linux`:`Unknown`}function W({config:e,client:t,identity:n,load:r}){let i=t.uploadAttachment?.bind(t);return e.attachmentsOffered!==!0||!i||!r?null:{load:r,upload(e){let{token:t}=n;return t?i(e,t):Promise.reject(Error(`No reviewer identity yet`))},holds:()=>n.token===null}}function ve(e){return`${e}/5`}function ye({config:e,client:t,load:n}){return e.conversationOffered===!0&&typeof t.getReplies==`function`&&typeof t.createReply==`function`&&n?n:null}let be=[`isVisible`,`feedbackItems`,`showPins`];function G(e,t){return be.every(n=>Object.is(e[n],t[n]))}function K(){let e=new Set;return{subscribe(t){return e.add(t),()=>{e.delete(t)}},notify(){[...e].forEach(e=>e())},clear(){e.clear()}}}function xe(e){let t=e,n=K();return{get current(){return t},set(e){let r={...t,...e};G(t,r)||(t=r,n.notify())},subscribe:n.subscribe,clear:n.clear}}function q(){return{show:()=>void 0,hide:()=>void 0,isVisible:!1,startAnnotation:()=>void 0,feedbackItems:[],togglePins:()=>void 0,showPins:!0,subscribe:()=>()=>void 0,destroy:()=>void 0}}let Se=[];function Ce(){let e=null,t=!0,n=!1,r=!0,i=!1,a=null,o=K(),s=()=>({isVisible:c.isVisible,feedbackItems:c.feedbackItems,showPins:c.showPins}),c={show(){i||(t=!0,e?.show())},hide(){i||(t=!1,n=!1,e?.hide())},startAnnotation(){i||(t=!0,e?e.startAnnotation():n=!0)},get isVisible(){return e?.isVisible??!1},get feedbackItems(){return e?.feedbackItems??Se},togglePins(){i||(e?e.togglePins():(r=!r,o.notify()))},get showPins(){return e?.showPins??r},subscribe:o.subscribe,destroy(){i||(i=!0,o.clear(),a?.(),a=null,e?.destroy(),e=null)}};return{widget:c,attach(c){if(i||e){c.destroy();return}let l=s();e=c,t||c.hide(),n&&c.startAnnotation(),c.showPins!==r&&c.togglePins(),a=c.subscribe(o.notify),G(l,s())||o.notify()},get destroyed(){return i}}}function J(e,t,n){return Math.min(Math.max(e,t),n)}function we(e,t){return e.width<=0||e.height<=0?null:{x:J((t.x-e.left)/e.width,0,1),y:J((t.y-e.top)/e.height,0,1)}}function Te(e){let t=e.ownerDocument.defaultView;return t&&e instanceof t.HTMLElement?t.getComputedStyle(e).position:`static`}function Ee(e,t=Te){let n=e.ownerDocument.documentElement;for(let r=e;r&&r!==n;r=r.parentElement){let e=t(r);if(e===`fixed`||e===`sticky`)return e}return`normal`}function De(e,t,n){return{mode:e===`normal`?`document`:`viewport`,targetKind:e,documentPoint:{x:t.x+n.x,y:t.y+n.y},viewportPoint:t}}function Oe(e){return e&&typeof e==`object`?e:null}function ke(e){if(!e||typeof e!=`object`)return;let t=e;return typeof t.x==`number`&&typeof t.y==`number`?{x:t.x,y:t.y}:void 0}function Ae(e){return e===`normal`||e===`fixed`||e===`sticky`?e:void 0}function je(e){let t=Oe(e)?.pinAnchor,n=ke(t);return n?{x:J(n.x,0,1),y:J(n.y,0,1)}:null}function Me(e){let t=Oe(e)?.pinPlacement;if(!t||typeof t!=`object`)return null;let n=t,r=n.mode;return r!==`document`&&r!==`viewport`?null:{mode:r,documentPoint:ke(n.documentPoint),viewportPoint:ke(n.viewportPoint),targetKind:Ae(n.targetKind)}}function Ne(e,t){return e+280>t&&e>t/2?`left`:`right`}function Pe(e,{rect:t,readTargetKind:n},r){if(t.width===0&&t.height===0)return null;let i=je(e),a=Me(e),o=a?.targetKind??n(),s=a?.mode??(o===`normal`?`document`:`viewport`),c=i?t.left+t.width*i.x:t.left+t.width,l=i?t.top+t.height*i.y:t.top,u=J(c,14/2,r.width-14/2),d=Ne(u,r.width),f=l;return!i&&f+24/2>r.height&&(f=t.top+t.height-24/2),s===`viewport`&&(f=J(f,24/2,r.height-24/2)),s===`document`?{mode:s,top:f+r.scrollY,left:u+r.scrollX,side:d}:{mode:s,top:f,left:u,side:d}}function Fe(e,t,n){if(t)return Pe(e.metadata,t,n);if(Oe(e.metadata)?.selectors||e.clickX==null||e.clickY==null)return null;let r=Me(e.metadata);return r?.mode===`document`&&r.documentPoint?{mode:`document`,top:r.documentPoint.y,left:r.documentPoint.x,side:Ne(r.documentPoint.x-n.scrollX,n.width)}:{mode:`viewport`,top:e.clickY,left:e.clickX,side:Ne(e.clickX,n.width)}}function Ie(e,t){return Math.hypot(t.x-e.x,t.y-e.y)>=6}function Le(e,t,n){let r=J(Math.min(e,t),0,n),i=J(Math.max(e,t),0,n),a=Math.min(Math.max(i-r,8),n);return{start:J(r,0,n-a),length:a}}function Re(e,t,n){let r=Le(e.x,t.x,n.width),i=Le(e.y,t.y,n.height);return{left:r.start,top:i.start,width:r.length,height:i.length}}function ze(e){return e.target instanceof Element&&e.target.closest(`[data-ff-widget]`)!==null}function Be(e){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation()}function Ve(e){let t=new AbortController,n={capture:!0,signal:t.signal};e.addEventListener(`click`,e=>{Be(e),t.abort()},n),e.addEventListener(`pointerdown`,()=>t.abort(),n)}function He(e,{overlay:t,areaFrame:n,hint:r},{onSelect:i,onSelectArea:a,onCancel:o}){let s=e.defaultView??window,c=null,l=``,u=null,d=!1;function f(){t.hidden=!0}function p(){r.hidden=!0}function m(e){if(e.pointerType===`touch`||u?.dragging||ze(e)){p();return}r.hidden=!1;let{width:t,height:n}=r.getBoundingClientRect(),i=e.clientX+16,a=e.clientY+16;Object.assign(r.style,{left:`${i+t>s.innerWidth?e.clientX-16-t:i}px`,top:`${a+n>s.innerHeight?e.clientY-16-n:a}px`})}function h(e){e.relatedTarget===null&&p()}function g(e){if(u?.dragging)return;if(ze(e)||!(e.target instanceof Element)){f();return}let n=e.target.getBoundingClientRect();Object.assign(t.style,{top:`${n.top}px`,left:`${n.left}px`,width:`${n.width}px`,height:`${n.height}px`}),t.hidden=!1}function _(e,t){return Re(t.point,{x:e.clientX,y:e.clientY},{width:s.innerWidth,height:s.innerHeight})}function v(e){let t=d;if(d=!1,ze(e)||!(e.target instanceof Element)||(Be(e),t))return;if(u?.discarded){u=null;return}let n=u?.target??e.target;u=null,i(n,{x:e.clientX,y:e.clientY})}function y(e){ze(e)||Be(e)}function b(e){if(d=ze(e),d){u=null;return}Be(e),e.pointerType===`touch`&&p(),!(!(e.target instanceof Element)||e.button!==0)&&(u={pointerId:e.pointerId,target:e.target,point:{x:e.clientX,y:e.clientY},canDrag:e.pointerType!==`touch`,dragging:!1,discarded:!1})}function x(e){if(m(e),!(!u?.canDrag||e.pointerId!==u.pointerId)&&!u.discarded){if(!u.dragging){if(!Ie(u.point,{x:e.clientX,y:e.clientY}))return;u.dragging=!0,f(),p()}n.draw(_(e,u))}}function S(e){if(e.pointerId!==u?.pointerId)return;if(u.discarded){Be(e);return}if(!u.dragging)return;Be(e);let t=_(e,u);u=null,Ve(s),a(t)}function C(e){p(),e.pointerId===u?.pointerId&&(u.dragging&&n.hide(),u=null)}function w(e){if(e.key===`Escape`){if(!u?.dragging){o();return}Be(e),n.hide(),u.dragging=!1,u.discarded=!0}}function T(e){ze(e)||e.type===`wheel`&&!u?.dragging||e.preventDefault()}return{start(){if(c)return;c=new AbortController;let t={capture:!0,signal:c.signal};e.addEventListener(`mousemove`,g,t),s.addEventListener(`click`,v,t),s.addEventListener(`mousedown`,y,t),s.addEventListener(`pointerdown`,b,t),s.addEventListener(`pointermove`,x,t),s.addEventListener(`pointerup`,S,t),s.addEventListener(`pointercancel`,C,t),e.addEventListener(`pointerout`,h,t),e.addEventListener(`selectstart`,T,t),e.addEventListener(`dragstart`,T,t),s.addEventListener(`wheel`,T,{...t,passive:!1}),e.addEventListener(`keydown`,w,t),l=e.body.style.cursor,e.body.style.cursor=`crosshair`},stop(){c&&(c.abort(),c=null,u?.dragging&&n.hide(),u=null,d=!1,e.body.style.cursor=l,f(),p())}}}let Ue=`data-ff-widget`;function We(e,t,n){return e.elementsFromPoint(t,n).find(e=>!e.closest(`[${Ue}]`))}function Ge(e,t){let n=e;for(;n&&!n.contains(t);)n=n.parentElement;return n}function Ke(e,t){let n=e.getBoundingClientRect();return n.left<=t.left+1&&n.top<=t.top+1&&n.right>=t.left+t.width-1&&n.bottom>=t.top+t.height-1}function qe(e,t){let{body:n}=e,r=t.left+Math.max(t.width-1,0),i=t.top+Math.max(t.height-1,0),a=[We(e,t.left,t.top),We(e,r,t.top),We(e,t.left,i),We(e,r,i)],o=null;for(let e of a)e&&(o=o?Ge(o,e):e);if(!o||!n.contains(o))return n;for(;o!==n&&!Ke(o,t);)o=o.parentElement??n;return o}let Je=Math.min,Ye=Math.max,Xe=Math.round,Ze=Math.floor,Qe=e=>({x:e,y:e}),$e={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function et(e,t,n){return Ye(e,Je(t,n))}function tt(e,t){return typeof e==`function`?e(t):e}function nt(e){return e.split(`-`)[0]}function rt(e){return e.split(`-`)[1]}function it(e){return e===`x`?`y`:`x`}function at(e){return e===`y`?`height`:`width`}function ot(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function st(e){return it(ot(e))}function ct(e,t,n){n===void 0&&(n=!1);let r=rt(e),i=st(e),a=at(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=_t(o)),[o,_t(o)]}function lt(e){let t=_t(e);return[ut(e),t,ut(t)]}function ut(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}let dt=[`left`,`right`],ft=[`right`,`left`],pt=[`top`,`bottom`],mt=[`bottom`,`top`];function ht(e,t,n){switch(e){case`top`:case`bottom`:return n?t?ft:dt:t?dt:ft;case`left`:case`right`:return t?pt:mt;default:return[]}}function gt(e,t,n,r){let i=rt(e),a=ht(nt(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(ut)))),a}function _t(e){let t=nt(e);return $e[t]+e.slice(t.length)}function vt(e){return{top:0,right:0,bottom:0,left:0,...e}}function yt(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:vt(e)}function bt(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function xt(e,t,n){let{reference:r,floating:i}=e,a=ot(t),o=st(t),s=at(o),c=nt(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}switch(rt(t)){case`start`:p[o]-=f*(n&&l?-1:1);break;case`end`:p[o]+=f*(n&&l?-1:1);break}return p}async function St(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=tt(t,e),p=yt(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=bt(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=bt(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}let Ct=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:St},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=xt(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<50&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=xt(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},wt=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=tt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=nt(r),_=ot(o),v=nt(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[_t(o)]:lt(o)),x=p!==`none`;!d&&x&&b.push(...gt(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=ct(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(!(u===`alignment`&&_!==ot(t))||T.every(e=>ot(e.placement)===_?e.overflows[0]>0:!0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=ot(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o;break}if(r!==n)return{reset:{placement:n}}}return{}}}},Tt=new Set([`left`,`top`]);async function Et(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=nt(n),s=rt(n),c=ot(n)===`y`,l=Tt.has(o)?-1:1,u=a&&c?-1:1,d=tt(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}let Dt=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await Et(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},Ot=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=tt(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=ot(nt(i)),p=it(f),m=u[p],h=u[f];if(o){let e=p===`y`?`top`:`left`,t=p===`y`?`bottom`:`right`,n=m+d[e],r=m-d[t];m=et(n,m,r)}if(s){let e=f===`y`?`top`:`left`,t=f===`y`?`bottom`:`right`,n=h+d[e],r=h-d[t];h=et(n,h,r)}let g=c.fn({...t,[p]:m,[f]:h});return{...g,data:{x:g.x-n,y:g.y-r,enabled:{[p]:o,[f]:s}}}}}};function kt(){return typeof window<`u`}function At(e){return Mt(e)?(e.nodeName||``).toLowerCase():`#document`}function Y(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function jt(e){return((Mt(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function Mt(e){return kt()?e instanceof Node||e instanceof Y(e).Node:!1}function X(e){return kt()?e instanceof Element||e instanceof Y(e).Element:!1}function Nt(e){return kt()?e instanceof HTMLElement||e instanceof Y(e).HTMLElement:!1}function Pt(e){return!kt()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof Y(e).ShadowRoot}function Ft(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=Z(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function It(e){return/^(table|td|th)$/.test(At(e))}function Lt(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}let Rt=/transform|translate|scale|rotate|perspective|filter/,zt=/paint|layout|strict|content/,Bt=e=>!!e&&e!==`none`,Vt;function Ht(e){let t=X(e)?Z(e):e;return Bt(t.transform)||Bt(t.translate)||Bt(t.scale)||Bt(t.rotate)||Bt(t.perspective)||!Wt()&&(Bt(t.backdropFilter)||Bt(t.filter))||Rt.test(t.willChange||``)||zt.test(t.contain||``)}function Ut(e){let t=qt(e);for(;Nt(t)&&!Gt(t);){if(Ht(t))return t;if(Lt(t))return null;t=qt(t)}return null}function Wt(){return Vt??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),Vt}function Gt(e){return/^(html|body|#document)$/.test(At(e))}function Z(e){return Y(e).getComputedStyle(e)}function Kt(e){return X(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function qt(e){if(At(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||Pt(e)&&e.host||jt(e);return Pt(t)?t.host:t}function Jt(e){let t=qt(e);return Gt(t)?e.ownerDocument?e.ownerDocument.body:e.body:Nt(t)&&Ft(t)?t:Jt(t)}function Yt(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=Jt(e),i=r===e.ownerDocument?.body,a=Y(r);if(i){let e=Xt(a);return t.concat(a,a.visualViewport||[],Ft(r)?r:[],e&&n?Yt(e):[])}else return t.concat(r,Yt(r,[],n))}function Xt(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Zt(e){let t=Z(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=Nt(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=Xe(n)!==a||Xe(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Qt(e){return X(e)?e:e.contextElement}function $t(e){let t=Qt(e);if(!Nt(t))return Qe(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=Zt(t),o=(a?Xe(n.width):n.width)/r,s=(a?Xe(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}let en=Qe(0);function tn(e){let t=Y(e);return!Wt()||!t.visualViewport?en:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function nn(e,t,n){return t===void 0&&(t=!1),!n||t&&n!==Y(e)?!1:t}function rn(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Qt(e),o=Qe(1);t&&(r?X(r)&&(o=$t(r)):o=$t(e));let s=nn(a,n,r)?tn(a):Qe(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a){let e=Y(a),t=r&&X(r)?Y(r):r,n=e,i=Xt(n);for(;i&&r&&t!==n;){let e=$t(i),t=i.getBoundingClientRect(),r=Z(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=Y(i),i=Xt(n)}}return bt({width:u,height:d,x:c,y:l})}function an(e,t){let n=Kt(e).scrollLeft;return t?t.left+n:rn(jt(e)).left+n}function on(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-an(e,n),y:n.top+t.scrollTop}}function sn(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=jt(r),s=t?Lt(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=Qe(1),u=Qe(0),d=Nt(r);if((d||!d&&!a)&&((At(r)!==`body`||Ft(o))&&(c=Kt(r)),d)){let e=rn(r);l=$t(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?on(o,c):Qe(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function cn(e){return Array.from(e.getClientRects())}function ln(e){let t=jt(e),n=Kt(e),r=e.ownerDocument.body,i=Ye(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),a=Ye(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight),o=-n.scrollLeft+an(e),s=-n.scrollTop;return Z(r).direction===`rtl`&&(o+=Ye(t.clientWidth,r.clientWidth)-i),{width:i,height:a,x:o,y:s}}function un(e,t){let n=Y(e),r=jt(e),i=n.visualViewport,a=r.clientWidth,o=r.clientHeight,s=0,c=0;if(i){a=i.width,o=i.height;let e=Wt();(!e||e&&t===`fixed`)&&(s=i.offsetLeft,c=i.offsetTop)}let l=an(r);if(l<=0){let e=r.ownerDocument,t=e.body,n=getComputedStyle(t),i=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,o=Math.abs(r.clientWidth-t.clientWidth-i);o<=25&&(a-=o)}else l<=25&&(a+=l);return{width:a,height:o,x:s,y:c}}function dn(e,t){let n=rn(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=Nt(e)?$t(e):Qe(1);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function fn(e,t,n){let r;if(t===`viewport`)r=un(e,n);else if(t===`document`)r=ln(jt(e));else if(X(t))r=dn(t,n);else{let n=tn(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return bt(r)}function pn(e,t){let n=qt(e);return n===t||!X(n)||Gt(n)?!1:Z(n).position===`fixed`||pn(n,t)}function mn(e,t){let n=t.get(e);if(n)return n;let r=Yt(e,[],!1).filter(e=>X(e)&&At(e)!==`body`),i=null,a=Z(e).position===`fixed`,o=a?qt(e):e;for(;X(o)&&!Gt(o);){let t=Z(o),n=Ht(o);!n&&t.position===`fixed`&&(i=null),(a?!n&&!i:!n&&t.position===`static`&&i&&(i.position===`absolute`||i.position===`fixed`)||Ft(o)&&!n&&pn(e,o))?r=r.filter(e=>e!==o):i=t,o=qt(o)}return t.set(e,r),r}function hn(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Lt(t)?[]:mn(t,this._c):[].concat(n),r],o=fn(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=fn(t,a[e],i);s=Ye(n.top,s),c=Je(n.right,c),l=Je(n.bottom,l),u=Ye(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function gn(e){let{width:t,height:n}=Zt(e);return{width:t,height:n}}function _n(e,t,n){let r=Nt(t),i=jt(t),a=n===`fixed`,o=rn(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=Qe(0);function l(){c.x=an(i)}if(r||!r&&!a)if((At(t)!==`body`||Ft(i))&&(s=Kt(t)),r){let e=rn(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}else i&&l();a&&!r&&i&&l();let u=i&&!r&&!a?on(i,s):Qe(0);return{x:o.left+s.scrollLeft-c.x-u.x,y:o.top+s.scrollTop-c.y-u.y,width:o.width,height:o.height}}function vn(e){return Z(e).position===`static`}function yn(e,t){if(!Nt(e)||Z(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return jt(e)===n&&(n=n.ownerDocument.body),n}function bn(e,t){let n=Y(e);if(Lt(e))return n;if(!Nt(e)){let t=qt(e);for(;t&&!Gt(t);){if(X(t)&&!vn(t))return t;t=qt(t)}return n}let r=yn(e,t);for(;r&&It(r)&&vn(r);)r=yn(r,t);return r&&Gt(r)&&vn(r)&&!Ht(r)?n:r||Ut(e)||n}let xn=async function(e){let t=this.getOffsetParent||bn,n=this.getDimensions,r=await n(e.floating);return{reference:_n(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function Sn(e){return Z(e).direction===`rtl`}let Cn={convertOffsetParentRelativeRectToViewportRelativeRect:sn,getDocumentElement:jt,getClippingRect:hn,getOffsetParent:bn,getElementRects:xn,getClientRects:cn,getDimensions:gn,getScale:$t,isElement:X,isRTL:Sn};function wn(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Tn(e,t){let n=null,r,i=jt(e);function a(){var e;clearTimeout(r),(e=n)==null||e.disconnect(),n=null}function o(s,c){s===void 0&&(s=!1),c===void 0&&(c=1),a();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(s||t(),!f||!p)return;let m=Ze(d),h=Ze(i.clientWidth-(u+f)),g=Ze(i.clientHeight-(d+p)),_=Ze(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:Ye(0,Je(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(n!==c){if(!y)return o();n?o(!1,n):r=setTimeout(()=>{o(!1,1e-7)},1e3)}n===1&&!wn(l,e.getBoundingClientRect())&&o(),y=!1}try{n=new IntersectionObserver(b,{...v,root:i.ownerDocument})}catch{n=new IntersectionObserver(b,v)}n.observe(e)}return o(!0),a}function En(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Qt(e),u=i||a?[...l?Yt(l):[],...t?Yt(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n,{passive:!0}),a&&e.addEventListener(`resize`,n)});let d=l&&s?Tn(l,n):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?rn(e):null;c&&g();function g(){let t=rn(e);h&&!wn(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}let Dn=Dt,On=Ot,kn=wt,An=(e,t,n)=>{let r=new Map,i={platform:Cn,...n},a={...i.platform,_c:r};return Ct(e,t,{...i,platform:a})};function jn(e,t,n=`area`){let r=e.createElement(`div`);r.className=`area`,r.setAttribute(`part`,n),r.hidden=!0,t.appendChild(r);let i=null;function a({left:e,top:t,width:n,height:i}){Object.assign(r.style,{left:`${e}px`,top:`${t}px`,width:`${n}px`,height:`${i}px`}),r.hidden=!1}function o(){i?.(),i=null}function s(e,t){o(),i=En(e,r,()=>{a(t(e.getBoundingClientRect()))})}return{element:r,draw(e){o(),a(e)},follow(e,t){let n=e.getBoundingClientRect(),r=t.left-n.left,i=t.top-n.top;s(e,e=>({left:e.left+r,top:e.top+i,width:t.width,height:t.height}))},track:s,hide(){o(),r.hidden=!0}}}function Mn(e){return e<1e3?`${e} B`:e<999500?`${Math.round(e/1e3)} KB`:`${(e/1e6).toFixed(1)} MB`}function Nn(e){let t=e.lastIndexOf(`.`);return t===-1?``:e.slice(t+1,t+5).toUpperCase()}let Pn=`http://www.w3.org/2000/svg`,Fn={message:[[`path`,{d:`M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`}]],eye:[[`path`,{d:`M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],eyeOff:[[`path`,{d:`M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94`}],[`path`,{d:`M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19`}],[`line`,{x1:`1`,y1:`1`,x2:`23`,y2:`23`}],[`path`,{d:`M14.12 14.12a3 3 0 1 1-4.24-4.24`}]],list:[[`line`,{x1:`8`,y1:`6`,x2:`21`,y2:`6`}],[`line`,{x1:`8`,y1:`12`,x2:`21`,y2:`12`}],[`line`,{x1:`8`,y1:`18`,x2:`21`,y2:`18`}],[`line`,{x1:`3`,y1:`6`,x2:`3.01`,y2:`6`}],[`line`,{x1:`3`,y1:`12`,x2:`3.01`,y2:`12`}],[`line`,{x1:`3`,y1:`18`,x2:`3.01`,y2:`18`}]],users:[[`path`,{d:`M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}],[`path`,{d:`M23 21v-2a4 4 0 0 0-3-3.87`}],[`path`,{d:`M16 3.13a4 4 0 0 1 0 7.75`}]],mic:[[`path`,{d:`M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z`}],[`path`,{d:`M19 10v2a7 7 0 0 1-14 0v-2`}],[`line`,{x1:`12`,y1:`19`,x2:`12`,y2:`22`}]],stop:[[`path`,{d:`M7 7h10v10H7z`}]],paperclip:[[`path`,{d:`M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5`}]],close:[[`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}],[`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`}]]};function Q(e,t,n,{filled:r=!1}={}){let i=e.createElementNS(Pn,`svg`);for(let[e,t]of Object.entries({width:String(n),height:String(n),viewBox:`0 0 24 24`,fill:r?`currentColor`:`none`,stroke:r?`none`:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`}))i.setAttribute(e,t);for(let[n,r]of Fn[t]){let t=e.createElementNS(Pn,n);for(let[e,n]of Object.entries(r))t.setAttribute(e,n);i.appendChild(t)}return i}function In(e,t,n,{labels:r,onRemove:i}){t.replaceChildren(...n.map(t=>{let n=e.createElement(`li`),a=i?null:e.createElement(`a`),o=a??n;o.className=`attachment-chip`;let s=e.createElement(`span`);s.className=`attachment-thumb attachment-ext`,s.textContent=Nn(t.filename);let c=e.createElement(`span`);c.className=`attachment-name`,c.textContent=t.filename,c.title=t.filename;let l=e.createElement(`span`);if(l.className=`attachment-size`,l.textContent=Mn(t.size),o.append(s,c,l),a)a.href=t.url,a.target=`_blank`,a.rel=`noopener noreferrer`,n.append(a);else if(i){let n=e.createElement(`button`);n.type=`button`,n.className=`attachment-remove`,n.setAttribute(`aria-label`,r.removeAttachment(t.filename)),n.append(Q(e,`close`,12)),n.addEventListener(`click`,()=>i(t)),o.append(n)}return n}))}function Ln(e){return e.trim().replace(/\s+/g,` `)}function Rn(e){let t=Ln(e);return t.length>=1&&t.length<=50}function zn(e=crypto){let t=e.getRandomValues(new Uint8Array(24));return Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)}function Bn({comment:e,name:t,nameAsked:n}){return e.trim()===``?!1:!n||Rn(t)}function Vn(e){return e instanceof S&&(e.status===429||e.status===403)}function Hn({token:e,client:t,storage:n,makeSecret:r=zn}){let i=e,a=null;return{get token(){return i},name:``,async ensure(e){if(i)return i;let{createReviewer:o}=t;if(!o)throw Error(`Reviewer creation not offered`);a??=r(),await o.call(t,Ln(e),a),i=a;try{n().setItem(m,a)}catch{}return i}}}function Un(e,t,{sharedReview:n,id:r}){let i=e.createElement(`div`);i.className=`visitor-name`;let a=e.createElement(`input`);a.type=`text`,a.className=`textarea visitor-name-input`,a.setAttribute(`part`,`name-input`),a.required=!0,a.maxLength=50,a.autocomplete=`name`,a.placeholder=t.visitorName,a.setAttribute(`aria-label`,t.visitorName);let o=e.createElement(`p`);return o.className=`visitor-readers`,o.id=r,o.textContent=n?t.visibleToEveryone:t.visibleToTeam,a.setAttribute(`aria-describedby`,r),i.append(a,o),{element:i,input:a}}function Wn(e,t){return En(e,t,()=>{An(e,t,{strategy:`fixed`,placement:`bottom`,middleware:[Dn(12),kn(),On({padding:8,crossAxis:!0})]}).then(({x:e,y:n})=>{t.style.left=`${e}px`,t.style.top=`${n}px`})})}function Gn(e,t,n){return En(e,t,()=>{An(e,t,{strategy:`fixed`,placement:n,middleware:[Dn(12),kn(),On({padding:8})]}).then(({x:e,y:n})=>{t.style.left=`${e}px`,t.style.top=`${n}px`})})}function $(e,t,n){let r=e.createElement(`button`);return r.type=`button`,r.className=`action action-${n}`,r.textContent=t,r}function Kn(e,t,n,{onSubmit:r,onClose:i},a=null,o=null){let s=e.createElement(`div`);s.className=`popover`,s.setAttribute(`part`,`popover`);let c=e.createElement(`div`),l=e.createElement(`textarea`);l.className=`textarea`,l.setAttribute(`part`,`textarea`),l.placeholder=n.textareaPlaceholder,l.setAttribute(`aria-label`,n.textareaPlaceholder);let u=e.createElement(`p`);u.className=`recording-included`;let d=e.createElement(`div`);d.className=`actions`;let f=$(e,n.cancelButton,`secondary`),p=$(e,n.submitButton,`primary`);d.append(f,p);let{element:m,input:h}=Un(e,n,{sharedReview:o?.sharedReview??!1,id:`ff-visitor-readers`});c.append(l,d);let g=null,_=null,v=e.createElement(`p`);v.className=`error-message`;let y=e.createElement(`input`);y.type=`file`,y.multiple=!0,y.accept=C,y.hidden=!0;let b=e.createElement(`button`);b.type=`button`,b.className=`attach`,b.setAttribute(`aria-label`,n.attachFiles),b.title=n.attachFiles;let x=e.createElement(`span`);b.append(Q(e,`paperclip`,14),x),a&&d.prepend(y,b);function S(){return a?(_??=a.load().then(r=>(g=r?.createAttachmentTray({document:e,container:t,labels:n,upload:a.upload,holds:a.holds,createRemoveIcon:()=>Q(e,`close`,12),onChange:F})??null,g)),_):Promise.resolve(null)}async function w(e){let t=await S(),r=e[e.length-1];if(!(!N||!r)){if(!t){v.textContent=n.attachmentFailed(r.name),l.after(v);return}t.element.isConnected||l.after(t.element),t.add(e)}}let T=e.createElement(`div`);T.setAttribute(`role`,`alert`);let E=e.createElement(`p`);E.className=`error-message`;let D=e.createElement(`div`);D.className=`actions actions-start`;let O=$(e,n.retryButton,`primary`),k=$(e,n.cancelButton,`secondary`);D.append(O,k),T.append(E,D),s.append(c,T);let A=null,j=null,M=!1,N=!1,P=!1;function F(){l.disabled=M,h.disabled=M,f.disabled=M,b.disabled=M,x.textContent=ve(g?.count??0),p.disabled=M||!Bn({comment:l.value,name:h.value,nameAsked:P})||(g?.busy??!1),p.setAttribute(`aria-busy`,String(M))}function I(e){c.hidden=e!==null,T.hidden=e===null,E.textContent=e??``}function L(){A?.(),A=null,j!==null&&clearTimeout(j),j=null,s.remove(),s.classList.remove(`fading`),N=!1,M=!1,g?.clear(),v.remove()}function R(){N&&(L(),i())}async function z(){let e=l.value.trim();if(M||g?.busy||!Bn({comment:e,name:h.value,nameAsked:P}))return;M=!0,I(null),F();let t=null;async function i(){try{return await g?.uploadHeld()??[]}catch(e){throw t=e,e}}try{await r(e,i)}catch(e){if(!N||(M=!1,F(),e===t))return;I(e instanceof Error?e.message:n.errorMessage),O.focus();return}N&&(A?.(),A=null,s.classList.add(`fading`),j=setTimeout(R,200))}return l.addEventListener(`input`,F),h.addEventListener(`input`,()=>{o&&(o.identity.name=h.value),F()}),h.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),z())}),f.addEventListener(`click`,R),k.addEventListener(`click`,R),p.addEventListener(`click`,()=>void z()),O.addEventListener(`click`,()=>void z()),b.addEventListener(`click`,()=>{y.click(),S()}),y.addEventListener(`change`,()=>{let e=Array.from(y.files??[]);y.value=``,v.remove(),w(e)}),s.addEventListener(`keydown`,e=>{e.key===`Escape`&&R()}),{open(e){L(),N=!0,l.value=``,P=o!==null&&o.identity.token===null,P&&o?(h.value=o.identity.name,d.before(m)):m.remove(),u.remove(),I(null),F(),t.appendChild(s),A=Wn(e,s),l.focus()},showRecordingIncluded(e){if(!N)return;let t=Math.max(1,Math.round(e/1e3));u.textContent=n.recordingIncluded(t),d.before(u)},close:L}}async function qn({identity:e,uploadAttachments:t,createFeedback:n}){return n(await e.ensure(e.name),await t())}function Jn(e){return e.own!==!1}function Yn(e,{panelOffered:t,sharedReplies:n}){return t&&(e.own===!0||n&&e.own===!1)}let Xn=[100,300,600,1200,2500];function Zn(e){return l[e]??l.new}function Qn(e){let t=[...e].sort((e,t)=>e.createdAt.localeCompare(t.createdAt));return new Map(t.map((e,t)=>[e.id,t+1]))}function $n(e){return e.selector!=null||e.clickX!=null||e.clickY!=null||!!e.metadata?.selectors}function er(e){let t=e.metadata?.selectors;return!e.selector&&!t?null:U(e.selector,t)}function tr(e,t){let n=(e&&typeof e==`object`?e:null)?.selection?.area,r=je(e);return!r||typeof n?.width!=`number`||typeof n.height!=`number`?null:{left:t.left+t.width*r.x,top:t.top+t.height*r.y,width:n.width,height:n.height}}function nr(e,t){if(!t){e.hidden=!0;return}let n=t.getBoundingClientRect();Object.assign(e.style,{top:`${n.top}px`,left:`${n.left}px`,width:`${n.width}px`,height:`${n.height}px`}),e.hidden=!1}function rr(e,t,n,r,i,a){let o=e.createElement(`div`);o.className=`pins`,t.appendChild(o);let s=[],c=null,l=[],u=null;function d(){let e={width:window.innerWidth,height:window.innerHeight,scrollX:window.scrollX,scrollY:window.scrollY};for(let{item:t,element:n}of s){let r=er(t),i=Fe(t,r&&{rect:r.getBoundingClientRect(),readTargetKind:()=>Ee(r)},e);n.hidden=i===null,i&&(n.dataset.ffPinMode=i.mode,n.dataset.ffPinSide=i.side,n.style.position=i.mode===`document`?`absolute`:`fixed`,n.style.top=`${i.top}px`,n.style.left=`${i.left}px`)}}function f(){l.forEach(clearTimeout),l=[],u!==null&&window.cancelAnimationFrame(u),u=null}function p(e){return s.find(({element:t})=>t===e)?.item??null}let m=!1;function h(e){let t=e?er(e):null,n=e&&t?tr(e.metadata,t.getBoundingClientRect()):null;if(m=n!==null,e&&t&&n){nr(r,null),i.track(t,t=>tr(e.metadata,t)??n);return}i.hide(),nr(r,t)}function g(){h(c)}function _(){let t=e.createElement(`button`);t.type=`button`,t.className=`pin`,t.setAttribute(`part`,`pin`);let n=e.createElement(`span`);n.className=`pin-dot`;let r=e.createElement(`span`);r.className=`pin-label`;let i=e.createElement(`span`);i.className=`pin-number`;let o=e.createElement(`span`);return o.className=`pin-excerpt`,r.append(i,o),t.append(n,r),t.addEventListener(`mouseenter`,()=>{let e=p(t);e&&h(e)}),t.addEventListener(`mouseleave`,g),t.addEventListener(`click`,()=>{let e=p(t);e&&a(e,t)}),t}function v(e,t,r=0){e.dataset.ffPinId=t.id,e.style.setProperty(`--ff-pin-color`,Zn(t.status));let[i,a]=e.querySelectorAll(`.pin-number, .pin-excerpt`);return i&&(i.textContent=`#${r}`),a&&(a.textContent=t.comment),e.setAttribute(`aria-label`,n.pinAriaLabel(t.comment.slice(0,50))),e.classList.toggle(`pin-active`,t.id===c?.id),e}let y=new AbortController;window.addEventListener(`resize`,d,{passive:!0,signal:y.signal}),window.addEventListener(`load`,d,{signal:y.signal}),window.addEventListener(`scroll`,()=>{c&&!m&&g()},{passive:!0,signal:y.signal});let b=new MutationObserver(d);return b.observe(e.body,{childList:!0}),{render(e,t=e,n){f();let r=new Map(s.map(({item:e,element:t})=>[e.id,t])),i=Qn(t);s=e.map(e=>({item:e,element:v(r.get(e.id)??_(),e,i.get(e.id))}));for(let{item:e,element:t}of s){let r=n?.get(e.reviewer.id);r&&t.style.setProperty(`--ff-reviewer-color`,r)}o.replaceChildren(...s.map(({element:e})=>e)),g(),d(),u=window.requestAnimationFrame(d),l=Xn.map(e=>setTimeout(d,e))},pinOf(e){let t=s.find(({item:t})=>t.id===e)?.element;return t&&!t.hidden?t:null},setColoredByReviewer(e){o.toggleAttribute(`data-by-reviewer`,e)},setShown(e){o.hidden=!e,e||h(null)},setActive(e){c=e;for(let t of s)t.element.classList.toggle(`pin-active`,t.item.id===e?.id);g()},destroy(){f(),y.abort(),b.disconnect(),i.hide(),o.remove()}}}function ir(e,t){return t?e:e.filter(e=>e.status!==`resolved`&&e.status!==`closed`)}function ar(e,t){if(e.comment||!e.narratedRecording)return e.comment;let n=Math.round(e.narratedRecording.durationMs/1e3);return t.narratedFallbackTitle(t.narratedDuration(n))}function or(e){try{let{pathname:t,search:n}=new URL(e);return`${t}${n}`}catch{return e}}function sr(e,{labels:t,position:n,branding:r,filterSummary:i},{onSelect:a}){let o=e.createElement(`div`);o.className=`list`,o.setAttribute(`part`,`list`),o.setAttribute(`role`,`region`),o.setAttribute(`aria-label`,t.feedbackListTitle),o.dataset.from=n.includes(`right`)?`right`:`left`,o.hidden=!0;let s=e.createElement(`div`);s.className=`list-header`;let c=e.createElement(`span`);c.className=`list-title`,c.textContent=t.feedbackListTitle;let l=e.createElement(`button`);l.type=`button`,l.className=`list-toggle`,s.append(c,l);let u=e.createElement(`ul`);u.className=`list-rows`;let d=e.createElement(`p`);if(d.className=`list-empty`,d.textContent=t.emptyList,o.append(s),i&&(o.append(i),i.addEventListener(`click`,()=>{i.hidden&&l.focus()})),o.append(u,d),r){let n=e.createElement(`div`);n.className=`list-footer`;let r=e.createElement(`a`);r.href=`https://faster-fixes.com?ref=widget`,r.target=`_blank`,r.rel=`noopener noreferrer`,r.textContent=t.brandingLink,n.appendChild(r),o.appendChild(n)}let f=[],p=!1,m=!1,h=null;function g(n){let r=e.createElement(`li`),o=e.createElement(`button`);o.type=`button`,o.className=`list-item`,o.setAttribute(`part`,`list-item`),o.dataset.ffFeedbackId=n.id;let s=e.createElement(`span`);s.className=`status-dot`,s.style.backgroundColor=Zn(n.status),s.dataset.status=n.status;let c=e.createElement(`span`);c.className=`list-item-text`;let l=e.createElement(`span`);l.className=`list-item-comment`,l.textContent=ar(n,t);let u=e.createElement(`span`);if(u.className=`list-item-page`,u.textContent=or(n.pageUrl),i){let e=n.own?t.reviewerFilterYou:n.reviewer.name;u.prepend(`${e} · `)}return c.append(l,u),o.append(s,c),o.addEventListener(`click`,()=>a(n)),r.appendChild(o),r}function _(e){return Array.from(u.querySelectorAll(`button.list-item`)).find(t=>t.dataset.ffFeedbackId===e)}function v(){l.textContent=p?t.hideResolved:t.showResolved,l.setAttribute(`aria-pressed`,String(p));let e=u.getRootNode().activeElement,n=e instanceof HTMLElement&&u.contains(e)?e.dataset.ffFeedbackId:void 0,r=ir(f,p);u.replaceChildren(...r.map(g)),u.hidden=r.length===0,d.hidden=r.length>0,n&&_(n)?.focus()}function y(){h!==null&&clearTimeout(h),h=null}function b(){y(),m=!1,o.hidden=!0,o.classList.remove(`closing`)}return l.addEventListener(`click`,()=>{p=!p,v()}),v(),{element:o,setOpen(e){e!==m&&(y(),m=e,o.classList.toggle(`closing`,!e),e?o.hidden=!1:h=setTimeout(b,150))},close:b,get isOpen(){return m},render(e){f=e,v()},focusRow(e){(_(e)??l).focus()}}}function cr(){try{return process.env.NODE_ENV!==`production`}catch{return!1}}function lr(e,t){cr()&&(t===void 0?console.warn(`[faster-fixes] ${e}`):console.warn(`[faster-fixes] ${e}`,t))}function ur(e){if(e===void 0)return;let t=e;if(typeof e==`function`)try{t=e()}catch(e){lr(`customMetadata threw; the Feedback was sent without it.`,e);return}let{customMetadata:n,warnings:r}=P(t);for(let e of r)lr(e.message);return Object.keys(n).length>0?n:void 0}function dr(e,{ask:t,revert:n,onConfirm:r}){let i,a=!1;function o(){clearTimeout(i),i=void 0,a&&(a=!1,n())}return e.addEventListener(`click`,()=>{if(a){o(),r();return}a=!0,t(),i=setTimeout(o,3e3)}),{reset:o}}let fr=new Set([`narrated-ready`,`narrated-sending`,`narrated-send-failed`]);function pr(e){return e===`unsent`||e===`stoppedOnPageLoad`||e===`sendResumed`}function mr(e){return Math.max(1,Math.round(e/60))}function hr(e,t,n,{onClose:r,onStart:i,onSend:a,onNoteChange:o,onDiscard:s,onRecordAgain:c,onCommentInstead:l,onRetryMicrophone:u},d=null){let f=e.createElement(`div`);f.className=`card`,f.setAttribute(`role`,`dialog`);let p=`ff-narrated-card-title`;f.setAttribute(`aria-labelledby`,p),f.hidden=!0,f.tabIndex=-1;let m=null,h=!1,g=e.createElement(`textarea`);g.className=`textarea card-note`,g.placeholder=t.narratedNotePlaceholder,g.setAttribute(`aria-label`,t.narratedNotePlaceholder),g.rows=3,g.addEventListener(`input`,()=>o(g.value.trim()));let{element:_,input:v}=Un(e,t,{sharedReview:d?.sharedReview??!1,id:`ff-narrated-visitor-readers`}),y=null;function b(){return x()&&!Rn(v.value)}function x(){return d!==null&&d.identity.token===null}v.addEventListener(`input`,()=>{d&&(d.identity.name=v.value),y&&(y.disabled=b())}),v.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),y&&!y.disabled&&y.click())});let S=e.createElement(`div`);S.className=`card-progress`,S.setAttribute(`role`,`progressbar`),S.setAttribute(`aria-valuemin`,`0`),S.setAttribute(`aria-valuemax`,`100`);let C=e.createElement(`div`);C.className=`card-progress-fill`,S.append(C);let w=e.createElement(`p`);w.className=`card-text card-progress-text`,w.setAttribute(`aria-live`,`polite`);function T(e){let n=Math.min(100,Math.max(0,Math.round(e*100)));S.setAttribute(`aria-valuenow`,String(n)),C.style.width=`${n}%`;let r=t.narratedSending(n);S.setAttribute(`aria-label`,r),w.textContent=r}f.addEventListener(`keydown`,e=>{e.key===`Escape`&&(m&&fr.has(m)&&!h||r())});function E(t,n,r){let i=$(e,t,n);return i.addEventListener(`click`,r),i}function D(){let e=E(t.narratedStartButton,`primary`,i);return{title:t.narratedStart,lines:[t.narratedConsent,t.narratedLimits(mr(n))],actions:[E(t.cancelButton,`secondary`,r),e],focus:e}}function O(){let e=E(t.cancelButton,`secondary`,r);return{title:t.narratedMicrophonePromptTitle,lines:[t.narratedMicrophonePrompt],actions:[e],focus:e}}function k(){let n=$(e,t.narratedDiscardButton,`secondary`);return dr(n,{ask:()=>n.textContent=t.narratedDiscardConfirm,revert:()=>n.textContent=t.narratedDiscardButton,onConfirm:s}),n}function A({durationMs:n,how:i},o=!1){let s=k(),l=pr(i),u=E(i===`stoppedOnPageLoad`?t.narratedSendCapturedButton:t.narratedSendButton,`primary`,()=>a(g.value.trim())),f=l?[E(t.closeButton,`secondary`,r),s,u]:[s,E(t.narratedRecordAgain,`secondary`,c),u];for(let e of f)e.disabled=o;g.disabled=o;let p=x();p&&d&&(v.value=d.identity.name),v.disabled=o,u.disabled=o||b(),y=u;let m=p?[g,_]:[g],h=p&&b()?v:u,C={stopped:t.narratedReadyTitle,atLimit:t.narratedStoppedTitle,unsent:t.narratedUnsentTitle,stoppedOnPageLoad:t.narratedStoppedTitle,sendResumed:t.narratedReadyTitle}[i],D=[t.narratedDuration(Math.round(n/1e3))];if(i===`atLimit`&&D.unshift(t.narratedStoppedAtLimit),i===`stoppedOnPageLoad`&&D.unshift(t.narratedStoppedOnPageLoad),!o)return{title:C,lines:D,body:m,actions:f,focus:h};T(0);let O=e.createElement(`p`);return O.className=`card-text`,O.textContent=t.narratedKeepPageOpen,{title:C,lines:D,body:[...m,S,w,O],actions:f,focus:h}}function j(){let e=E(t.closeButton,`secondary`,r);return{title:t.narratedSent,lines:[],actions:[e],focus:e}}function M({refused:e}){let n=E(t.retryButton,`primary`,()=>a(g.value.trim()));return{title:t.narratedSendFailedTitle,lines:e?[t.openFeedbackRefused,t.narratedKeptLocally]:[t.narratedKeptLocally],actions:[k(),n],focus:n}}function N(){let e=E(t.narratedDiscardButton,`primary`,r);return{title:t.narratedSendFailedTitle,lines:[t.narratedPlanRefused],actions:[e],focus:e}}function P(){let e=E(t.retryButton,`primary`,u);return{title:t.narratedMicrophoneRefusedTitle,lines:[t.narratedMicrophoneRefused],actions:[E(t.closeButton,`secondary`,r),E(t.narratedCommentInstead,`secondary`,l),e],focus:e}}function F(){let e=E(t.narratedCommentInstead,`primary`,l);return{title:t.narratedUnavailableTitle,lines:[t.narratedUnavailable],actions:[E(t.closeButton,`secondary`,r),e],focus:e}}let I={"narrated-intro":D,"narrated-prompt":O,"narrated-ready":e=>A(e),"narrated-sending":e=>A(e,!0),"narrated-sent":j,"narrated-send-failed":M,"narrated-plan-refused":N,"narrated-microphone-refused":P,"narrated-unavailable":F};return{element:f,show(t,n={durationMs:0,how:`stopped`},r=!0){fr.has(t)||(g.value=``),n.note!==void 0&&(g.value=n.note),m=t,h=t===`narrated-ready`&&pr(n.how);let i=I[t](n),a=e.createElement(`p`);a.className=`card-title`,a.id=p,a.textContent=i.title;let o=i.lines.map(t=>{let n=e.createElement(`p`);return n.className=`card-text`,n.textContent=t,n}),s=e.createElement(`div`);return s.className=`actions`,s.append(...i.actions),t!==`narrated-ready`&&(y=null),f.replaceChildren(a,...o,...i.body??[],s),f.hidden=!1,r&&(i.focus.disabled?f.focus():i.focus.focus()),[i.title,...i.lines].map(e=>/[.?]$/.test(e)?e:`${e}.`).join(` `)},setProgress:T,close(){g.value=``,m=null,f.hidden=!0,f.replaceChildren()}}}let gr=/Android|iPhone|iPad|iPod/;function _r(e,t){return gr.test(e)?!0:e.includes(`Macintosh`)&&t>1}function vr(e){return{isSecureContext:e.isSecureContext,hasMediaRecorder:`MediaRecorder`in e,hasCompressionStream:`CompressionStream`in e,hasIndexedDb:`indexedDB`in e,userAgent:e.navigator.userAgent,maxTouchPoints:e.navigator.maxTouchPoints}}function yr(e){return e.isSecureContext&&e.hasMediaRecorder&&e.hasCompressionStream&&e.hasIndexedDb&&!_r(e.userAgent,e.maxTouchPoints)}function br(e){let t=e.narratedRecordingMaxDurationSeconds;return e.narratedRecordingOffered!==!0||typeof t!=`number`||t<=0?null:{maxDurationSeconds:t}}function xr({enabled:e,client:t,browser:n}){return e&&typeof t.sendNarratedRecording==`function`&&yr(n)}function Sr({config:e,...t}){return xr(t)?br(e):null}function Cr(e){try{return e.localStorage}catch{return null}}function wr(e){try{let t=Cr(e);return t!==null&&t.getItem(`fasterfixes-narrated-recording-waiting`)!==null}catch{return!1}}function Tr(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function Er(e,t,{onStop:n,onDiscard:r}){let i=e.createElement(`div`);i.className=`pill`,i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,t.narratedStatus),i.hidden=!0;let a=e.createElement(`span`);a.className=`pill-dot`,a.setAttribute(`aria-hidden`,`true`);let o=e.createElement(`span`);o.className=`pill-time`;let s=e.createElement(`button`);s.type=`button`,s.className=`control pill-stop`,s.setAttribute(`aria-label`,t.narratedStop),s.append(Q(e,`stop`,14,{filled:!0})),s.addEventListener(`click`,n);let c=e.createElement(`button`);c.type=`button`,c.className=`control pill-discard`;function l(){c.setAttribute(`aria-label`,t.narratedDiscard),c.replaceChildren(Q(e,`close`,14))}l();let u=dr(c,{ask(){c.setAttribute(`aria-label`,t.narratedDiscardConfirm),c.textContent=t.narratedDiscardConfirm},revert:l,onConfirm:r});i.append(a,o,s,c);let d=e.createElement(`div`);d.className=`pill-time-left`,d.hidden=!0;let f=e.createElement(`span`);f.className=`sr-only`,f.setAttribute(`role`,`status`);let p,m=null;return{element:i,timeLeft:d,status:f,show(e,n,r){let a=()=>{let r=Date.now();o.textContent=Tr(r-e);let i=n();m&&r>=m.until&&(m=null);let a=i===null?m?.text:t.narratedTimeLeft(i);d.hidden=a===void 0,d.classList.toggle(`is-notice`,i===null),a!==void 0&&(d.textContent=a)};a(),clearInterval(p),p=setInterval(a,250),i.hidden=!1,f.textContent=t.narratedStatus,r&&s.focus()},announce(e){f.textContent=e},notify(e,t=!1){m={text:e,until:t?1/0:Date.now()+4e3},f.textContent=e},hide(){m=null,clearInterval(p),p=void 0,u.reset(),i.hidden=!0,d.hidden=!0,f.textContent=``}}}async function Dr({identity:e,send:t}){let n;try{n=await e.ensure(e.name)}catch(e){return{outcome:`failed`,status:e instanceof S?e.status:0}}return t(n)}function Or(e){return e.outcome===`failed`&&(e.status===429||e.status===403)}function kr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}let Ar;function jr(){let e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Mr(e){let t=-1;Ar||=jr();for(let n=0;n<e.length;n++)t=Ar[(t^e[n])&255]^t>>>8;return t^-1}function Nr(e){let t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===112&&e[n-2]===72&&e[n-1]===89&&e[n]===115)return n-3;return 0}function Pr(e,t,n=!1){let r=new Uint8Array(13);t*=39.3701,r[0]=112,r[1]=72,r[2]=89,r[3]=115,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;let i=Mr(r),a=new Uint8Array(4);if(a[0]=i>>>24,a[1]=i>>>16,a[2]=i>>>8,a[3]=i&255,n){let t=Nr(e);return e.set(r,t),e.set(a,t+13),e}else{let t=new Uint8Array(4);t[0]=0,t[1]=0,t[2]=0,t[3]=9;let n=new Uint8Array(54);return n.set(e,0),n.set(t,33),n.set(r,37),n.set(a,50),n}}let Fr=`[modern-screenshot]`,Ir=typeof window<`u`,Lr=Ir&&`Worker`in window,Rr=Ir&&`atob`in window;Ir&&`btoa`in window;let zr=Ir?window.navigator?.userAgent:``,Br=zr.includes(`Chrome`),Vr=zr.includes(`AppleWebKit`)&&!Br,Hr=zr.includes(`Firefox`),Ur=e=>e&&`__CONTEXT__`in e,Wr=e=>e.constructor.name===`CSSFontFaceRule`,Gr=e=>e.constructor.name===`CSSImportRule`,Kr=e=>e.constructor.name===`CSSLayerBlockRule`,qr=e=>e.nodeType===1,Jr=e=>typeof e.className==`object`,Yr=e=>e.tagName===`image`,Xr=e=>e.tagName===`use`,Zr=e=>qr(e)&&e.style!==void 0&&!Jr(e),Qr=e=>e.nodeType===8,$r=e=>e.nodeType===3,ei=e=>e.tagName===`IMG`,ti=e=>e.tagName===`VIDEO`,ni=e=>e.tagName===`CANVAS`,ri=e=>e.tagName===`TEXTAREA`,ii=e=>e.tagName===`INPUT`,ai=e=>e.tagName===`STYLE`,oi=e=>e.tagName===`SCRIPT`,si=e=>e.tagName===`SELECT`,ci=e=>e.tagName===`SLOT`,li=e=>e.tagName===`IFRAME`,ui=(...e)=>console.warn(Fr,...e);function di(e){let t=e?.createElement?.(`canvas`);return t&&(t.height=t.width=1),!!t&&`toDataURL`in t&&!!t.toDataURL(`image/webp`).includes(`image/webp`)}let fi=e=>e.startsWith(`data:`);function pi(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Ir&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Ir)return e;let n=mi().implementation.createHTMLDocument(),r=n.createElement(`base`),i=n.createElement(`a`);return n.head.appendChild(r),n.body.appendChild(i),t&&(r.href=t),i.href=e,i.href}function mi(e){return(e&&qr(e)?e?.ownerDocument:e)??window.document}let hi=`http://www.w3.org/2000/svg`;function gi(e,t,n){let r=mi(n).createElementNS(hi,`svg`);return r.setAttributeNS(null,`width`,e.toString()),r.setAttributeNS(null,`height`,t.toString()),r.setAttributeNS(null,`viewBox`,`0 0 ${e} ${t}`),r}function _i(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,``)),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function vi(e,t=`image/png`,n=1){try{return await new Promise((r,i)=>{e.toBlob(e=>{e?r(e):i(Error(`Blob is null`))},t,n)})}catch(r){if(Rr)return yi(e.toDataURL(t,n));throw r}}function yi(e){let[t,n]=e.split(`,`),r=t.match(/data:(.+);/)?.[1]??void 0,i=window.atob(n),a=i.length,o=new Uint8Array(a);for(let e=0;e<a;e+=1)o[e]=i.charCodeAt(e);return new Blob([o],{type:r})}function bi(e,t){return new Promise((n,r)=>{let i=new FileReader;i.onload=()=>n(i.result),i.onerror=()=>r(i.error),i.onabort=()=>r(Error(`Failed read blob to ${t}`)),t===`dataUrl`?i.readAsDataURL(e):t===`arrayBuffer`&&i.readAsArrayBuffer(e)})}let xi=e=>bi(e,`dataUrl`),Si=e=>bi(e,`arrayBuffer`);function Ci(e,t){let n=mi(t).createElement(`img`);return n.decoding=`sync`,n.loading=`eager`,n.src=e,n}function wi(e,t){return new Promise(n=>{let{timeout:r,ownerDocument:i,onError:a,onWarn:o}=t??{},s=typeof e==`string`?Ci(e,mi(i)):e,c=null,l=null;function u(){n(s),c&&clearTimeout(c),l?.()}if(r&&(c=setTimeout(u,r)),ti(s)){let e=s.currentSrc||s.src;if(!e)return s.poster?wi(s.poster,t).then(n):u();if(s.readyState>=2)return u();let r=u,i=t=>{o?.(`Failed video load`,e,t),a?.(t),u()};l=()=>{s.removeEventListener(`loadeddata`,r),s.removeEventListener(`error`,i)},s.addEventListener(`loadeddata`,r,{once:!0}),s.addEventListener(`error`,i,{once:!0})}else{let e=Yr(s)?s.href.baseVal:s.currentSrc||s.src;if(!e)return u();let t=async()=>{if(ei(s)&&`decode`in s)try{await s.decode()}catch(t){o?.(`Failed to decode image, trying to render anyway`,s.dataset.originalSrc||e,t)}u()},n=t=>{o?.(`Failed image load`,s.dataset.originalSrc||e,t),u()};if(ei(s)&&s.complete)return t();l=()=>{s.removeEventListener(`load`,t),s.removeEventListener(`error`,n)},s.addEventListener(`load`,t,{once:!0}),s.addEventListener(`error`,n,{once:!0})}})}async function Ti(e,t){Zr(e)&&(ei(e)||ti(e)?await wi(e,t):await Promise.all([`img`,`video`].flatMap(n=>Array.from(e.querySelectorAll(n)).map(e=>wi(e,t)))))}let Ei=function(){let e=0,t=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(e+=1,`u${t()}${e}`)}();function Di(e){return e?.split(`,`).map(e=>e.trim().replace(/"|'/g,``).toLowerCase()).filter(Boolean)}let Oi=0;function ki(e){let t=`${Fr}[#${Oi}]`;return Oi++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...t)=>e&&ui(...t)}}function Ai(e){return{cache:e?`no-cache`:`force-cache`}}async function ji(e,t){return Ur(e)?e:Mi(e,{...t,autoDestruct:!0})}async function Mi(e,t){let{scale:n=1,workerUrl:r,workerNumber:i=1}=t||{},a=!!t?.debug,o=t?.features??!0,s=e.ownerDocument??(Ir?window.document:void 0),c=e.ownerDocument?.defaultView??(Ir?window:void 0),l=new Map,u={width:0,height:0,quality:1,type:`image/png`,scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:Ai(t?.fetch?.bypassingCache),placeholderImage:`data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`,bypassingCache:!1,...t?.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:i,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:ki(a),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:Ni(s),svgDefsElement:s?.createElementNS(hi,`defs`),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:Lr&&r&&i?i:0})].map(()=>{try{let e=new Worker(r);return e.onmessage=async e=>{let{url:t,result:n}=e.data;n?l.get(t)?.resolve?.(n):l.get(t)?.reject?.(Error(`Error receiving message from worker: ${t}`))},e.onmessageerror=e=>{let{url:t}=e.data;l.get(t)?.reject?.(Error(`Error receiving message from worker: ${t}`))},e}catch(e){return u.log.warn(`Failed to new Worker`,e),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[di(s)&&`image/webp`,`image/svg+xml`,`image/*`,`*/*`].filter(Boolean).join(`,`)};q=0.8`,requests:l,drawImageCount:0,tasks:[],features:o,isEnable:e=>e===`restoreScrollPosition`?typeof o==`boolean`?!1:o[e]??!1:typeof o==`boolean`?o:o[e]??!0,shadowRoots:[]};u.log.time(`wait until load`),await Ti(e,{timeout:u.timeout,onWarn:u.log.warn}),u.log.timeEnd(`wait until load`);let{width:d,height:f}=Pi(e,u);return u.width=d,u.height=f,u}function Ni(e){if(!e)return;let t=e.createElement(`style`),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function Pi(e,t){let{width:n,height:r}=t;if(qr(e)&&(!n||!r)){let t=e.getBoundingClientRect();n=n||t.width||Number(e.getAttribute(`width`))||0,r=r||t.height||Number(e.getAttribute(`height`))||0}return{width:n,height:r}}async function Fi(e,t){let{log:n,timeout:r,drawImageCount:i,drawImageInterval:a}=t;n.time(`image to canvas`);let o=await wi(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=Ii(e.ownerDocument,t),l=()=>{try{c?.drawImage(o,0,0,s.width,s.height)}catch(e){t.log.warn(`Failed to drawImage`,e)}};if(l(),t.isEnable(`fixSvgXmlDecode`))for(let e=0;e<i;e++)await new Promise(t=>{setTimeout(()=>{c?.clearRect(0,0,s.width,s.height),l(),t()},e+a)});return t.drawImageCount=0,n.timeEnd(`image to canvas`),s}function Ii(e,t){let{width:n,height:r,scale:i,backgroundColor:a,maximumCanvasSize:o}=t,s=e.createElement(`canvas`);s.width=Math.floor(n*i),s.height=Math.floor(r*i),s.style.width=`${n}px`,s.style.height=`${r}px`,o&&(s.width>o||s.height>o)&&(s.width>o&&s.height>o?s.width>s.height?(s.height*=o/s.width,s.width=o):(s.width*=o/s.height,s.height=o):s.width>o?(s.height*=o/s.width,s.width=o):(s.width*=o/s.height,s.height=o));let c=s.getContext(`2d`);return c&&a&&(c.fillStyle=a,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function Li(e,t){if(e.ownerDocument)try{let t=e.toDataURL();if(t!==`data:,`)return Ci(t,e.ownerDocument)}catch(e){t.log.warn(`Failed to clone canvas`,e)}let n=e.cloneNode(!1),r=e.getContext(`2d`),i=n.getContext(`2d`);try{return r&&i&&i.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(e){t.log.warn(`Failed to clone canvas`,e)}return n}function Ri(e,t){try{if(e?.contentDocument?.body)return ia(e.contentDocument.body,t)}catch(e){t.log.warn(`Failed to clone iframe`,e)}return e.cloneNode(!1)}function zi(e){let t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=``),t.loading===`lazy`&&(t.loading=`eager`),t}async function Bi(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return Ci(e.poster,e.ownerDocument);let n=e.cloneNode(!1);n.crossOrigin=`anonymous`,e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);let r=n.ownerDocument;if(r){let i=!0;if(await wi(n,{onError:()=>i=!1,onWarn:t.log.warn}),!i)return e.poster?Ci(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(e=>{n.addEventListener(`seeked`,e,{once:!0})});let a=r.createElement(`canvas`);a.width=e.offsetWidth,a.height=e.offsetHeight;try{let e=a.getContext(`2d`);e&&e.drawImage(n,0,0,a.width,a.height)}catch(r){return t.log.warn(`Failed to clone video`,r),e.poster?Ci(e.poster,e.ownerDocument):n}return Li(a,t)}return n}function Vi(e,t){return ni(e)?Li(e,t):li(e)?Ri(e,t):ei(e)?zi(e):ti(e)?Bi(e,t):e.cloneNode(!1)}function Hi(e){let t=e.sandbox;if(!t){let{ownerDocument:n}=e;try{n&&(t=n.createElement(`iframe`),t.id=`__SANDBOX__${Ei()}`,t.width=`0`,t.height=`0`,t.style.visibility=`hidden`,t.style.position=`fixed`,n.body.appendChild(t),t.srcdoc=`<!DOCTYPE html><meta charset="UTF-8"><title></title><body>`,e.sandbox=t)}catch(t){e.log.warn(`Failed to getSandBox`,t)}}return t}let Ui=[`width`,`height`,`-webkit-text-fill-color`],Wi=[`stroke`,`fill`];function Gi(e,t,n){let{defaultComputedStyles:r}=n,i=e.nodeName.toLowerCase(),a=Jr(e)&&i!==`svg`,o=a?Wi.map(t=>[t,e.getAttribute(t)]).filter(([,e])=>e!==null):[],s=[a&&`svg`,i,o.map((e,t)=>`${e}=${t}`).join(`,`),t].filter(Boolean).join(`:`);if(r.has(s))return r.get(s);let c=Hi(n)?.contentWindow;if(!c)return new Map;let l=c?.document,u,d;a?(u=l.createElementNS(hi,`svg`),d=u.ownerDocument.createElementNS(u.namespaceURI,i),o.forEach(([e,t])=>{d.setAttributeNS(null,e,t)}),u.appendChild(d)):u=d=l.createElement(i),d.textContent=` `,l.body.appendChild(u);let f=c.getComputedStyle(d,t),p=new Map;for(let e=f.length,t=0;t<e;t++){let e=f.item(t);Ui.includes(e)||p.set(e,f.getPropertyValue(e))}return l.body.removeChild(u),r.set(s,p),p}function Ki(e,t,n){let r=new Map,i=[],a=new Map;if(n)for(let e of n)o(e);else for(let t=e.length,n=0;n<t;n++)o(e.item(n));for(let e=i.length,t=0;t<e;t++)a.get(i[t])?.forEach((e,t)=>r.set(t,e));function o(n){let o=e.getPropertyValue(n),s=e.getPropertyPriority(n),c=n.lastIndexOf(`-`),l=c>-1?n.substring(0,c):void 0;if(l){let e=a.get(l);e||(e=new Map,a.set(l,e)),e.set(n,[o,s])}t.get(n)===o&&!s||(l?i.push(l):r.set(n,[o,s]))}return r}function qi(e,t,n,r){let{ownerWindow:i,includeStyleProperties:a,currentParentNodeStyle:o}=r,s=t.style,c=i.getComputedStyle(e),l=Gi(e,null,r);o?.forEach((e,t)=>{l.delete(t)});let u=Ki(c,l,a);u.delete(`transition-property`),u.delete(`all`),u.delete(`d`),u.delete(`content`),n&&(u.delete(`margin-top`),u.delete(`margin-right`),u.delete(`margin-bottom`),u.delete(`margin-left`),u.delete(`margin-block-start`),u.delete(`margin-block-end`),u.delete(`margin-inline-start`),u.delete(`margin-inline-end`),u.set(`box-sizing`,[`border-box`,``])),u.get(`background-clip`)?.[0]===`text`&&t.classList.add(`______background-clip--text`),Br&&(u.has(`font-kerning`)||u.set(`font-kerning`,[`normal`,``]),(u.get(`overflow-x`)?.[0]===`hidden`||u.get(`overflow-y`)?.[0]===`hidden`)&&u.get(`text-overflow`)?.[0]===`ellipsis`&&e.scrollWidth===e.clientWidth&&u.set(`text-overflow`,[`clip`,``]));for(let e=s.length,t=0;t<e;t++)s.removeProperty(s.item(t));return u.forEach(([e,t],n)=>{s.setProperty(n,e,t)}),u}function Ji(e,t){(ri(e)||ii(e)||si(e))&&t.setAttribute(`value`,e.value)}let Yi=[`::before`,`::after`],Xi=[`::-webkit-scrollbar`,`::-webkit-scrollbar-button`,`::-webkit-scrollbar-thumb`,`::-webkit-scrollbar-track`,`::-webkit-scrollbar-track-piece`,`::-webkit-scrollbar-corner`,`::-webkit-resizer`];function Zi(e,t,n,r,i){let{ownerWindow:a,svgStyleElement:o,svgStyles:s,currentNodeStyle:c}=r;if(!o||!a)return;function l(n){let o=a.getComputedStyle(e,n),l=o.getPropertyValue(`content`);if(!l||l===`none`)return;i?.(l),l=l.replace(/(')|(")|(counter\(.+\))/g,``);let u=[Ei()],d=Gi(e,n,r);c?.forEach((e,t)=>{d.delete(t)});let f=Ki(o,d,r.includeStyleProperties);f.delete(`content`),f.delete(`-webkit-locale`),f.get(`background-clip`)?.[0]===`text`&&t.classList.add(`______background-clip--text`);let p=[`content: '${l}';`];if(f.forEach(([e,t],n)=>{p.push(`${n}: ${e}${t?` !important`:``};`)}),p.length===1)return;try{t.className=[t.className,...u].join(` `)}catch(e){r.log.warn(`Failed to copyPseudoClass`,e);return}let m=p.join(`
  `),h=s.get(m);h||(h=[],s.set(m,h)),h.push(`.${u[0]}${n}`)}Yi.forEach(l),n&&Xi.forEach(l)}let Qi=new Set([`symbol`]);async function $i(e,t,n,r,i){if(qr(n)&&(ai(n)||oi(n))||r.filter&&!r.filter(n))return;Qi.has(t.nodeName)||Qi.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;let a=await ia(n,r,!1,i);r.isEnable(`restoreScrollPosition`)&&ta(e,a),t.appendChild(a)}async function ea(e,t,n,r){let i=e.firstChild;qr(e)&&e.shadowRoot&&(i=e.shadowRoot?.firstChild,n.shadowRoots.push(e.shadowRoot));for(let a=i;a;a=a.nextSibling)if(!Qr(a))if(qr(a)&&ci(a)&&typeof a.assignedNodes==`function`){let i=a.assignedNodes();for(let a=0;a<i.length;a++)await $i(e,t,i[a],n,r)}else await $i(e,t,a,n,r)}function ta(e,t){if(!Zr(e)||!Zr(t))return;let{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;let{transform:i}=t.style,a=new DOMMatrix(i),{a:o,b:s,c,d:l}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=o,a.b=s,a.c=c,a.d=l,t.style.transform=a.toString()}function na(e,t){let{backgroundColor:n,width:r,height:i,style:a}=t,o=e.style;if(n&&o.setProperty(`background-color`,n,`important`),r&&o.setProperty(`width`,`${r}px`,`important`),i&&o.setProperty(`height`,`${i}px`,`important`),a)for(let e in a)o[e]=a[e]}let ra=/^[\w-:]+$/;async function ia(e,t,n=!1,r){let{ownerDocument:i,ownerWindow:a,fontFamilies:o,onCloneEachNode:s}=t;if(i&&$r(e))return r&&/\S/.test(e.data)&&r(e.data),i.createTextNode(e.data);if(i&&a&&qr(e)&&(Zr(e)||Jr(e))){let r=await Vi(e,t);if(t.isEnable(`removeAbnormalAttributes`)){let e=r.getAttributeNames();for(let t=e.length,n=0;n<t;n++){let t=e[n];ra.test(t)||r.removeAttribute(t)}}let i=t.currentNodeStyle=qi(e,r,n,t);n&&na(r,t);let a=!1;if(t.isEnable(`copyScrollbar`)){let t=[i.get(`overflow-x`)?.[0],i.get(`overflow-y`)?.[0]];a=t.includes(`scroll`)||(t.includes(`auto`)||t.includes(`overlay`))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}let c=i.get(`text-transform`)?.[0],l=Di(i.get(`font-family`)?.[0]),u=l?e=>{c===`uppercase`?e=e.toUpperCase():c===`lowercase`?e=e.toLowerCase():c===`capitalize`&&(e=e[0].toUpperCase()+e.substring(1)),l.forEach(t=>{let n=o.get(t);n||o.set(t,n=new Set),e.split(``).forEach(e=>n.add(e))})}:void 0;return Zi(e,r,a,t,u),Ji(e,r),ti(e)||await ea(e,r,t,u),await s?.(r),r}let c=e.cloneNode(!1);return await ea(e,c,t),await s?.(c),c}function aa(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn(`Failed to destroyContext`,t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function oa(e){let{url:t,timeout:n,responseType:r,...i}=e,a=new AbortController,o=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...i}).then(e=>{if(!e.ok)throw Error(`Failed fetch, not 2xx response`,{cause:e});switch(r){case`arrayBuffer`:return e.arrayBuffer();case`dataUrl`:return e.blob().then(xi);default:return e.text()}}).finally(()=>clearTimeout(o))}function sa(e,t){let{url:n,requestType:r=`text`,responseType:i=`text`,imageDom:a}=t,o=n,{timeout:s,acceptOfImage:c,requests:l,fetchFn:u,fetch:{requestInit:d,bypassingCache:f,placeholderImage:p},font:m,workers:h,fontFamilies:g}=e;r===`image`&&(Vr||Hr)&&e.drawImageCount++;let _=l.get(n);if(!_){f&&f instanceof RegExp&&f.test(o)&&(o+=(/\?/.test(o)?`&`:`?`)+new Date().getTime());let t=r.startsWith(`font`)&&m&&m.minify,v=new Set;t&&r.split(`;`)[1].split(`,`).forEach(e=>{g.has(e)&&g.get(e).forEach(e=>v.add(e))});let y=t&&v.size,b={url:o,timeout:s,responseType:y?`arrayBuffer`:i,headers:r===`image`?{accept:c}:void 0,...d};_={type:r,resolve:void 0,reject:void 0,response:null},_.response=(async()=>{if(u&&r===`image`){let e=await u(n);if(e)return e}return!Vr&&n.startsWith(`http`)&&h.length?new Promise((e,t)=>{h[l.size&h.length-1].postMessage({rawUrl:n,...b}),_.resolve=e,_.reject=t}):oa(b)})().catch(t=>{if(l.delete(n),r===`image`&&p)return e.log.warn(`Failed to fetch image base64, trying to use placeholder image`,o),typeof p==`string`?p:p(a);throw t}),l.set(n,_)}return _.response}async function ca(e,t,n,r){if(!la(e))return e;for(let[i,a]of da(e,t))try{let t=await sa(n,{url:a,requestType:r?`image`:`text`,responseType:`dataUrl`});e=e.replace(fa(i),`$1${t}$3`)}catch(e){n.log.warn(`Failed to fetch css data url`,i,e)}return e}function la(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}let ua=/url\((['"]?)([^'"]+?)\1\)/g;function da(e,t){let n=[];return e.replace(ua,(e,r,i)=>(n.push([i,pi(i,t)]),e)),n.filter(([e])=>!fi(e))}function fa(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,`\\$1`);return RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,`g`)}let pa=[`background-image`,`border-image-source`,`-webkit-border-image`,`-webkit-mask-image`,`list-style-image`];function ma(e,t){return pa.map(n=>{let r=e.getPropertyValue(n);return!r||r===`none`?null:((Vr||Hr)&&t.drawImageCount++,ca(r,null,t,!0).then(t=>{!t||r===t||e.setProperty(n,t,e.getPropertyPriority(n))}))}).filter(Boolean)}function ha(e,t){if(ei(e)){let n=e.currentSrc||e.src;if(!fi(n))return[sa(t,{url:n,imageDom:e,requestType:`image`,responseType:`dataUrl`}).then(t=>{t&&(e.srcset=``,e.dataset.originalSrc=n,e.src=t||``)})];(Vr||Hr)&&t.drawImageCount++}else if(Jr(e)&&!fi(e.href.baseVal)){let n=e.href.baseVal;return[sa(t,{url:n,imageDom:e,requestType:`image`,responseType:`dataUrl`}).then(t=>{t&&(e.dataset.originalSrc=n,e.href.baseVal=t||``)})]}return[]}function ga(e,t){let{ownerDocument:n,svgDefsElement:r}=t,i=e.getAttribute(`href`)??e.getAttribute(`xlink:href`);if(!i)return[];let[a,o]=i.split(`#`);if(o){let i=`#${o}`,s=t.shadowRoots.reduce((e,t)=>e??t.querySelector(`svg ${i}`),n?.querySelector(`svg ${i}`));if(a&&e.setAttribute(`href`,i),r?.querySelector(i))return[];if(s)return r?.appendChild(s.cloneNode(!0)),[];if(a)return[sa(t,{url:a,responseType:`text`}).then(e=>{r?.insertAdjacentHTML(`beforeend`,e)})]}return[]}function _a(e,t){let{tasks:n}=t;qr(e)&&((ei(e)||Yr(e))&&n.push(...ha(e,t)),Xr(e)&&n.push(...ga(e,t))),Zr(e)&&n.push(...ma(e.style,t)),e.childNodes.forEach(e=>{_a(e,t)})}async function va(e,t){let{ownerDocument:n,svgStyleElement:r,fontFamilies:i,fontCssTexts:a,tasks:o,font:s}=t;if(!(!n||!r||!i.size))if(s&&s.cssText){let e=wa(s.cssText,t);r.appendChild(n.createTextNode(`${e}
`))}else{let e=Array.from(n.styleSheets).filter(e=>{try{return`cssRules`in e&&!!e.cssRules.length}catch(n){return t.log.warn(`Error while reading CSS rules from ${e.href}`,n),!1}});await Promise.all(e.flatMap(e=>Array.from(e.cssRules).map(async(n,r)=>{if(Gr(n)){let i=r+1,a=n.href,o=``;try{o=await sa(t,{url:a,requestType:`text`,responseType:`text`})}catch(e){t.log.warn(`Error fetch remote css import from ${a}`,e)}let s=o.replace(ua,(e,t,n)=>e.replace(n,pi(n,a)));for(let n of xa(s))try{e.insertRule(n,n.startsWith(`@import`)?i+=1:e.cssRules.length)}catch(e){t.log.warn(`Error inserting rule from remote css import`,{rule:n,error:e})}}})));let s=[];e.forEach(e=>{Ta(e.cssRules,s)}),s.filter(e=>Wr(e)&&la(e.style.getPropertyValue(`src`))&&Di(e.style.getPropertyValue(`font-family`))?.some(e=>i.has(e))).forEach(e=>{let i=e,s=a.get(i.cssText);s?r.appendChild(n.createTextNode(`${s}
`)):o.push(ca(i.cssText,i.parentStyleSheet?i.parentStyleSheet.href:null,t).then(e=>{e=wa(e,t),a.set(i.cssText,e),r.appendChild(n.createTextNode(`${e}
`))}))})}}let ya=/(\/\*[\s\S]*?\*\/)/g,ba=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function xa(e){if(e==null)return[];let t=[],n=e.replace(ya,``);for(;;){let e=ba.exec(n);if(!e)break;t.push(e[0])}n=n.replace(ba,``);let r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,i=RegExp(`((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})`,`gi`);for(;;){let e=r.exec(n);if(e)i.lastIndex=r.lastIndex;else if(e=i.exec(n),e)r.lastIndex=i.lastIndex;else break;t.push(e[0])}return t}let Sa=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ca=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function wa(e,t){let{font:n}=t,r=n?n?.preferredFormat:void 0;return r?e.replace(Ca,e=>{for(;;){let[t,,n]=Sa.exec(e)||[];if(!n)return``;if(n===r)return`src: ${t};`}}):e}function Ta(e,t=[]){for(let n of Array.from(e))Kr(n)?t.push(...Ta(n.cssRules)):`cssRules`in n?Ta(n.cssRules,t):t.push(n);return t}async function Ea(e,t){let n=await ji(e,t);if(qr(n.node)&&Jr(n.node))return n.node;let{ownerDocument:r,log:i,tasks:a,svgStyleElement:o,svgDefsElement:s,svgStyles:c,font:l,progress:u,autoDestruct:d,onCloneNode:f,onEmbedNode:p,onCreateForeignObjectSvg:m}=n;i.time(`clone node`);let h=await ia(n.node,n,!0);if(o&&r){let e=``;c.forEach((t,n)=>{e+=`${t.join(`,
`)} {
  ${n}
}
`}),o.appendChild(r.createTextNode(e))}i.timeEnd(`clone node`),await f?.(h),l!==!1&&qr(h)&&(i.time(`embed web font`),await va(h,n),i.timeEnd(`embed web font`)),i.time(`embed node`),_a(h,n);let g=a.length,_=0,v=async()=>{for(;;){let e=a.pop();if(!e)break;try{await e}catch(e){n.log.warn(`Failed to run task`,e)}u?.(++_,g)}};u?.(_,g),await Promise.all([...Array.from({length:4})].map(v)),i.timeEnd(`embed node`),await p?.(h);let y=Da(h,n);return s&&y.insertBefore(s,y.children[0]),o&&y.insertBefore(o,y.children[0]),d&&aa(n),await m?.(y),y}function Da(e,t){let{width:n,height:r}=t,i=gi(n,r,e.ownerDocument),a=i.ownerDocument.createElementNS(i.namespaceURI,`foreignObject`);return a.setAttributeNS(null,`x`,`0%`),a.setAttributeNS(null,`y`,`0%`),a.setAttributeNS(null,`width`,`100%`),a.setAttributeNS(null,`height`,`100%`),a.append(e),i.appendChild(a),i}async function Oa(e,t){let n=await ji(e,t),r=await Ea(n),i=_i(r,n.isEnable(`removeControlCharacter`));return n.autoDestruct||(n.svgStyleElement=Ni(n.ownerDocument),n.svgDefsElement=n.ownerDocument?.createElementNS(hi,`defs`),n.svgStyles.clear()),await Fi(Ci(i,r.ownerDocument),n)}async function ka(e,t){let n=await ji(e,t),{log:r,type:i,quality:a,dpi:o}=n,s=await Oa(n);r.time(`canvas to blob`);let c=await vi(s,i,a);if([`image/png`,`image/jpeg`].includes(i)&&o){let e=await Si(c.slice(0,33)),t=new Uint8Array(e);return i===`image/png`?t=Pr(t,o):i===`image/jpeg`&&(t=kr(t,o)),r.timeEnd(`canvas to blob`),new Blob([t,c.slice(33)],{type:i})}return r.timeEnd(`canvas to blob`),c}function Aa(e){return e instanceof HTMLVideoElement&&e.readyState<HTMLMediaElement.HAVE_CURRENT_DATA}function ja(e,t,n){if(e instanceof HTMLElement)for(let r of e.querySelectorAll(`[style]`))r.style.position===`fixed`&&(r.style.transform=`translate(${t}px, ${n}px) ${r.style.transform}`.trim())}async function Ma(){let e=document.createElement(`iframe`);e.setAttribute(Ue,``),e.setAttribute(`aria-hidden`,`true`),e.tabIndex=-1,e.width=`0`,e.height=`0`,e.style.cssText=`position: fixed; visibility: hidden; border: 0;`;let t=new Promise(t=>{e.addEventListener(`load`,()=>t(),{once:!0})});e.srcdoc=`<!DOCTYPE html><meta charset="UTF-8"><title></title><body>`,document.body.appendChild(e),await t;let n=e.contentDocument;return n&&!n.querySelector(`body`)&&n.documentElement.appendChild(n.createElement(`body`)),e}async function Na(e={}){let{scrollX:t,scrollY:n,innerWidth:r,innerHeight:i}=window,a=Math.min(window.devicePixelRatio||1,Math.sqrt(16e6/Math.max(1,r*i))),o,s;try{return o=await Ma(),s=await Mi(document.body,{width:r,height:i,scale:a,timeout:3e3,font:e.lightweight?!1:{preferredFormat:`woff2`},style:{transform:`translate(${-t}px, ${-n}px)`},features:{restoreScrollPosition:!0},onCloneNode:e=>ja(e,t,n),filter:e=>e instanceof Element?!(e.hasAttribute(`data-ff-widget`)||e.hasAttribute(`data-ff-block`)||Aa(e)):!0}),e.lightweight||(s.timeout=15e3),s.sandbox=o,await ka(s)}catch(e){return console.warn(`[faster-fixes] screenshot capture failed:`,e),null}finally{s&&aa(s),o?.remove()}}function Pa({document:e,shadow:t,options:n,client:r,reviewer:i,visitor:a,openOrigin:o,loadRecorder:s,offer:c,takesPart:l,host:u}){let d=null,f=!1,p=null,m=null,h=null,g=null,_=`stopped`,v,y=!1,b=!1,x=0,S=!1,C;function w(e){if(d=e,e===null&&(y=!1),e!==`narrated-recording`&&(S=!1,p?.discard(),p=null,m?.stop(),m=null),e!==`narrated-ready`&&e!==`narrated-sending`&&e!==`narrated-send-failed`&&((!pr(_)||e===`narrated-sent`||e===`narrated-plan-refused`)&&h?.kept.erase(),h=null,g=null,_=`stopped`),clearTimeout(C),e&&u.enter(),u.setToolbarHidden(e===`narrated-recording`),e===`narrated-recording`&&p?F.show(p.startedAt,p.timeLeftSeconds,!S):F.hide(),e&&e!==`narrated-recording`){let t=v!==void 0||y,n=P?.show(e,h?{durationMs:h.durationMs,how:_,note:v,refused:b}:void 0,!t);n&&t&&F.announce(n),v=void 0}else P?.close()}async function T(){w(`narrated-prompt`),x+=1;let e=x,t=()=>!f&&e===x&&d===`narrated-prompt`,n=c,i=r.getConfig().then(br,()=>n),a=await(s?.()??null);if(!t())return;if(!a||!n){w(`narrated-unavailable`);return}let{page:o,onDemand:l}=D(a),h=null,g=await a.startNarratedRecording(o,{offer:i,diagnostics:u.diagnostics(),...E(()=>h)});if(g.outcome!==`started`){if(l?.stop(),!t())return;w(g.outcome===`refused`?`narrated-microphone-refused`:`narrated-unavailable`);return}if(!t()){g.capture.discard(),l?.stop();return}h=g.capture,p=h,m=l,w(`narrated-recording`)}function E(e){let t=()=>{let t=e();return t!==null&&p===t};return{onFailure(){t()&&(p=null,w(`narrated-unavailable`))},onLimit(){t()&&k(!0)},onVoiceResumed(){t()&&F.notify(n.labels.narratedResumed)},onVoicePaused(){t()&&F.notify(n.labels.narratedMicrophonePaused,!0)},onStoppedByItself(e){t()&&(p=null,j(e,`stoppedOnPageLoad`,``))}}}function D(e){let t=u.pageRecording(),n=t??e.startRecording();return{page:n,onDemand:n===t?null:n}}function O(e,t){let{page:n,onDemand:r}=D(e),i=null;if(i=t.resume(n,{diagnostics:u.diagnostics(),...E(()=>i)}),!i){r?.stop();return}p=i,m=r,S=!0,w(`narrated-recording`)}async function k(e=!1){let t=p;if(!t)return;p=null;let r=await t.stop();if(!(f||d!==`narrated-recording`)){if(!r){w(`narrated-unavailable`);return}g=n.captureScreenshot?Na():null,h=r,_=e?`atLimit`:`stopped`,w(`narrated-ready`)}}async function A(){if(!P||!wr(window))return;let e=()=>!f&&d===null,t=await(s?.()??null);if(!t||!e())return;let n=await t.readHeldNarratedRecording();if(!(n.outcome===`nothing`||!e())){if(n.outcome===`resume`){O(t,n);return}if(n.outcome===`resumeUpload`&&i.token!==null){y=!0,j(n.take,`sendResumed`,n.note),N(n.note);return}j(n.take,n.outcome===`unsent`&&n.stoppedByItself?`stoppedOnPageLoad`:`unsent`,n.note)}}function j(e,t,n){h=e,_=t,v=n,w(`narrated-ready`)}function M(e){return!f&&d===`narrated-sending`&&h===e}async function N(e){let t=h,a=g;if(!t||d!==`narrated-ready`&&d!==`narrated-send-failed`)return;b=!1,w(`narrated-sending`);let c=await(s?.()??null),l=ur(n.customMetadata),f=c?await Dr({identity:i,send:n=>c.sendNarratedRecording(t,{comment:e,...me(),...l&&{customMetadata:l}},{client:r,reviewerToken:n,onProgress:e=>{M(t)&&P?.setProgress(e)}})}):{outcome:`failed`,status:0};if(M(t)){if(f.outcome===`plan-refused`){w(`narrated-plan-refused`);return}if(f.outcome===`failed`){b=o&&Or(f),w(`narrated-send-failed`);return}w(`narrated-sent`),u.onSent(f.feedback,a),C=setTimeout(()=>{d===`narrated-sent`&&u.exit(`idle`)},2e3)}}let P=l?hr(e,n.labels,c?.maxDurationSeconds??0,{onClose:()=>u.exit(`idle`),onStart:()=>void T(),onSend(e){y=!1,N(e)},onNoteChange:e=>void h?.kept.writeNote(e),onDiscard(){h?.kept.erase(),u.exit(`idle`)},onRecordAgain:()=>w(`narrated-intro`),onCommentInstead:()=>u.exit(`annotating`),onRetryMicrophone:()=>void T()},a):null,F=Er(e,n.labels,{onStop:()=>void k(),onDiscard:()=>u.exit(`idle`)});return{pill:[F.element,F.timeLeft,F.status],card:P?.element??null,open:P&&c?()=>w(`narrated-intro`):null,offerHeld:()=>void A(),hasFocus(){let e=t.activeElement;return e?F.element.contains(e)||!!P?.element.contains(e):!1},leave:()=>w(null),destroy(){f=!0,w(null)}}}function Fa({comment:e,element:t,pinPoint:n,selection:r,diagnosticTrail:i,customMetadata:a}){let o=`area`in r,s=ae(t),{nearbyText:c,...l}=pe(t,s.strategies),u={...l,...!o&&{nearbyText:c},selection:r},d=we(t.getBoundingClientRect(),n);d&&(u.pinAnchor=d,u.pinPlacement=De(Ee(t),n,{x:window.scrollX,y:window.scrollY}));let f=ur(a);return{comment:e,pageUrl:window.location.href,selector:s.best,...!o&&{clickX:n.x,clickY:n.y},metadata:u,diagnosticTrail:i,...me(),...f&&{customMetadata:f}}}function Ia(e){e.hasAttribute(`inert`)&&e.removeAttribute(`inert`),e.getAttribute(`aria-hidden`)===`true`&&e.removeAttribute(`aria-hidden`)}function La(e,t){let n=e.ownerDocument.defaultView??window,r=new AbortController,{signal:i}=r,a=t=>{t.target instanceof Node&&e.contains(t.target)&&t.stopPropagation()};for(let e of[`focusin`,`pointerdown`,`mousedown`])n.addEventListener(e,a,{capture:!0,signal:i});n.addEventListener(`focusout`,t=>{let{relatedTarget:n}=t;n instanceof Node&&e.contains(n)&&t.stopPropagation()},{capture:!0,signal:i});let o=!1;t.addEventListener(`focusout`,e=>{if(o)return;let{target:r,relatedTarget:i}=e;!(r instanceof HTMLElement)||!r.matches(`textarea, input, [contenteditable]`)||i instanceof Node&&t.contains(i)||(o=!0,n.requestAnimationFrame(()=>{o=!1,r.isConnected&&r.offsetParent!==null&&r.focus()}))},{signal:i});let s=new MutationObserver(()=>Ia(e));return s.observe(e,{attributes:!0,attributeFilter:[`inert`,`aria-hidden`]}),Ia(e),()=>{r.abort(),s.disconnect()}}let Ra=`ff_pending_feedback`;function za(e){return e.startsWith(`https://`)||e.startsWith(`http://`)}function Ba(e,t){try{e().setItem(Ra,t)}catch{}}function Va(e){try{let t=e(),n=t.getItem(Ra);return n!==null&&t.removeItem(Ra),n}catch{return null}}function Ha(...e){let t=window.location.href,n=z(t,...e);n!==t&&window.history.replaceState(window.history.state,``,n)}function Ua(e){Ha(h,g);let t=window.location.href;function n(){Ha(h,g);let n=window.location.href;n!==t&&(t=n,e(n))}window.addEventListener(`popstate`,n);let r=setInterval(n,500);return()=>{window.removeEventListener(`popstate`,n),clearInterval(r)}}let Wa=null;function Ga(){let e=R(window.location.href,g);e&&(Wa=e),Ha(g)}function Ka(){let e=Wa;return Wa=null,e}function qa(){return Wa!==null}function Ja(e,{hasPin:t,...n}){return e?Yn(e,n)?`panel`:t?`pin-popover`:`list-popover`:`unavailable`}function Ya(e,t,n,{onSave:r,onDelete:i,onClose:a}){let o=e.createElement(`div`);o.className=`popover`,o.setAttribute(`part`,`popover`),o.dataset.ffPinPopover=``;let s=e.createElement(`div`);s.className=`popover-header`;let c=e.createElement(`span`);c.className=`status-dot`;let l=e.createElement(`span`);l.className=`reviewer`;let u=e.createElement(`button`);u.type=`button`,u.className=`icon-action`,u.setAttribute(`aria-label`,n.closeButton),u.appendChild(Q(e,`close`,14));let d=e.createElement(`div`);d.className=`popover-meta`,d.append(c,l),s.append(d,u);let f=e.createElement(`p`);f.className=`error-message`,f.setAttribute(`role`,`alert`);let p=e.createElement(`div`),m=e.createElement(`p`);m.className=`comment`;let h=e.createElement(`ul`);h.className=`attachment-chips attachment-chips-read`;let g=e.createElement(`div`);g.className=`actions actions-start`;let _=$(e,n.editButton,`secondary`),v=$(e,n.deleteButton,`secondary`);v.classList.add(`action-destructive`),g.append(_,v),p.append(m,h,g);let y=e.createElement(`div`),b=e.createElement(`textarea`);b.className=`textarea`,b.setAttribute(`part`,`textarea`),b.setAttribute(`aria-label`,n.textareaPlaceholder);let x=e.createElement(`div`);x.className=`actions`;let S=$(e,n.cancelButton,`secondary`),C=$(e,n.saveButton,`primary`);x.append(S,C);let w=e.createElement(`ul`);w.className=`attachment-chips`,y.append(b,w,x);let T=e.createElement(`div`),E=e.createElement(`p`);E.className=`comment`,E.textContent=n.deleteConfirm;let D=e.createElement(`div`);D.className=`actions actions-start`;let O=$(e,n.cancelButton,`secondary`),k=$(e,n.deleteButton,`danger`);D.append(O,k),T.append(E,D),o.append(s,f,p,y,T);let A=null,j=null,M=`view`,N=!1,P=!1,F=null,I=null,L=null,R=null,z=[];function ee(){if(!A)return;c.style.backgroundColor=Zn(A.status),c.dataset.status=A.status,l.textContent=A.reviewer.name,m.textContent=ar(A,n);let t=A.attachments??[];In(e,h,t,{labels:n}),In(e,w,t.filter(({id:e})=>!z.includes(e)),{labels:n,onRemove(e){N||(z=[...z,e.id],ee(),b.focus())}}),p.hidden=M!==`view`,g.hidden=!Jn(A),y.hidden=M!==`edit`,T.hidden=M!==`confirm-delete`,f.hidden=F===null,f.textContent=F??``,b.disabled=N,S.disabled=N,C.disabled=N||!B()&&!b.value.trim(),C.setAttribute(`aria-busy`,String(N&&M===`edit`)),O.disabled=N,k.disabled=N,k.setAttribute(`aria-busy`,String(N&&M===`confirm-delete`))}function te(e){M=e,F=null,z=[],ee()}function B(){return!!A?.narratedRecording}function V(){j&&(I=j.follow(o))}function ne(){I?.(),I=null}function H(){ne(),R?.abort(),R=null,L!==null&&clearTimeout(L),L=null,o.classList.remove(`fading`),o.remove(),A=null,j=null,N=!1,P=!1,F=null}function re(){let e=j;ie(),e?.returnFocus()}function ie(){!A||P||(ne(),R?.abort(),R=null,P=!0,o.classList.add(`fading`),L=setTimeout(H,200),a())}async function ae(e){let t=A;if(!(!t||N)){N=!0,F=null,ee();try{await e(t)}catch(e){if(A!==t)return;N=!1,F=e instanceof Error?e.message:n.errorMessage,ee(),I||V();return}A===t&&(N=!1,re())}}function U(){let e=b.value.trim();if(!e&&!B())return;let t=z;ae(n=>r(n,e,t))}function oe(){ne(),ae(i)}return u.addEventListener(`click`,re),_.addEventListener(`click`,()=>{b.value=A?.comment??``;let e=B()?n.narratedNotePlaceholder:n.textareaPlaceholder;b.placeholder=B()?e:``,b.setAttribute(`aria-label`,e),te(`edit`),b.focus()}),v.addEventListener(`click`,()=>{te(`confirm-delete`),O.focus()}),S.addEventListener(`click`,()=>{te(`view`),_.focus()}),O.addEventListener(`click`,()=>{te(`view`),v.focus()}),C.addEventListener(`click`,U),k.addEventListener(`click`,oe),b.addEventListener(`input`,ee),o.addEventListener(`keydown`,e=>{e.key!==`Escape`||N||re()}),{open(n,r){H(),A=n,j=r,te(`view`),t.appendChild(o),V(),R=new AbortController,e.addEventListener(`mousedown`,e=>{!ze(e)&&!N&&ie()},{capture:!0,signal:R.signal}),(Jn(n)?_:u).focus()},dismiss:ie,sync(e){if(!A||N||P)return;let t=A,n=e.find(e=>e.id===t.id);if(!n){H(),a();return}A=n,ee()},close:H,get itemId(){return P?null:A?.id??null},get hasFocus(){return o.contains(t.activeElement)}}}async function Xa(e){try{await e()}catch(t){if(t instanceof S)return;await e().catch(()=>void 0)}}let Za=`20px`,Qa={"bottom-right":{bottom:Za,right:Za},"bottom-left":{bottom:Za,left:Za},"top-right":{top:Za,right:Za},"top-left":{top:Za,left:Za},"middle-right":{top:`50%`,right:Za,transform:`translateY(-50%)`},"middle-left":{top:`50%`,left:Za,transform:`translateY(-50%)`}};async function $a(e,t,n=15e3){let r,i=e?await Promise.race([e.catch(()=>null),new Promise(e=>{r=setTimeout(()=>e(null),n)})]):null;return clearTimeout(r),i||t({lightweight:!0}).catch(()=>null)}function eo(e,t,n=window){let{left:r,top:i,width:a,height:o}=e.getBoundingClientRect();return{viewport:{width:n.innerWidth,height:n.innerHeight},element:{left:r,top:i,width:a,height:o},click:{x:t.x,y:t.y}}}function to(e,t=window){return{viewport:{width:t.innerWidth,height:t.innerHeight},area:{...e}}}let no=`
  :host {
    all: initial;
    display: contents;
    ${Object.entries({"--ff-accent":`#02527E`,"--ff-background":`#1c1c1c`,"--ff-foreground":`#e4e4e7`,"--ff-radius":`8px`,"--ff-font-family":`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,"--ff-z-index":`2147483647`}).map(([e,t])=>`${e}: ${t};`).join(`
    `)}
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  .stack {
    position: fixed;
    z-index: var(--ff-z-index);
    display: flex;
    gap: 8px;
    font-family: var(--ff-font-family);
    color: var(--ff-foreground);
    pointer-events: auto;
  }

  .toolbar {
    position: relative;
    display: flex;
    width: 40px;
    height: 40px;
    border-radius: 20px;
    background-color: var(--ff-accent);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    animation: ff-button-pop 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    transition:
      height 0.28s cubic-bezier(0.22, 1, 0.36, 1),
      border-radius 0.22s ease,
      transform 0.16s ease;
  }

  .toolbar[data-state="expanded"] {
    height: 112px;
    border-radius: 24px;
  }

  .toolbar[data-controls="4"][data-state="expanded"] {
    height: 148px;
  }

  .toolbar[data-state="collapsed"]:hover {
    transform: scale(1.05);
  }

  /* A class that sets display would otherwise beat the UA rule for hidden. */
  [hidden] {
    display: none !important;
  }

  .button {
    all: initial;
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: #fff;
    cursor: pointer;
    transition:
      opacity 150ms ease,
      transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .button[data-visible="false"] {
    opacity: 0;
    pointer-events: none;
    transform: scale(0.72);
  }

  .button:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .button svg,
  .control svg {
    display: block;
  }

  .controls {
    position: absolute;
    inset: 4px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    transition:
      opacity 150ms ease,
      transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
      filter 220ms ease;
  }

  .controls[data-visible="false"] {
    opacity: 0;
    pointer-events: none;
    filter: blur(6px);
    transform: scale(0.72) translateY(6px);
  }

  .control {
    all: initial;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.15);
    color: #fff;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .control:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }

  .control-pressed {
    background-color: rgba(0, 0, 0, 0.25);
  }

  .control:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 1px;
  }

  .overlay,
  .area,
  .highlight {
    position: fixed;
    z-index: calc(var(--ff-z-index) - 2);
    border: 2px solid var(--ff-accent);
    border-radius: 4px;
    background-color: color-mix(in srgb, var(--ff-accent) 10%, transparent);
    pointer-events: none;
  }

  /* Not on .area: its rectangle tracks the pointer while dragging. */
  .overlay {
    transition: all 0.1s ease;
  }

  /* Above the rectangles, below the toolbar and popovers. Placed by script. */
  .hint {
    position: fixed;
    z-index: calc(var(--ff-z-index) - 1);
    max-width: 240px;
    padding: 6px 8px;
    border-radius: calc(var(--ff-radius) - 2px);
    background: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.28);
    font: 500 12px/1.3 var(--ff-font-family);
    pointer-events: none;
  }

  /* Positioned at the anchor: the translate puts the dot's centre on it. */
  .pin {
    all: initial;
    position: absolute;
    z-index: calc(var(--ff-z-index) - 1);
    display: flex;
    align-items: center;
    gap: 6px;
    box-sizing: border-box;
    height: 24px;
    border-radius: 999px;
    font-family: var(--ff-font-family);
    font-size: 12px;
    font-weight: 600;
    line-height: 1;
    color: var(--ff-foreground);
    cursor: pointer;
    pointer-events: auto;
    transform: translate(-${14/2}px, -50%);
  }

  .pin[data-ff-pin-side="left"] {
    flex-direction: row-reverse;
    transform: translate(calc(-100% + ${14/2}px), -50%);
  }

  .pin:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .pin-dot {
    position: relative;
    flex: none;
    width: 14px;
    height: 14px;
    border: 2px solid #fff;
    border-radius: 50%;
    background-color: var(--ff-pin-color);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  }

  .pin-dot::after {
    content: "";
    position: absolute;
    inset: -2px;
    border: 2px solid var(--ff-pin-color);
    border-radius: 50%;
    animation: ff-pin-pulse 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
  }

  .pin-label {
    display: flex;
    align-items: center;
    height: 24px;
    padding: 0 8px;
    border: 1px solid color-mix(in srgb, var(--ff-pin-color) 60%, transparent);
    border-radius: 999px;
    background-color: var(--ff-background);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
    white-space: nowrap;
  }

  .pin-number {
    color: var(--ff-pin-color);
    font-variant-numeric: tabular-nums;
  }

  .pin-excerpt {
    max-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: 400;
    opacity: 0;
    transition: max-width 0.2s ease, margin-left 0.2s ease, opacity 0.2s ease;
  }

  .pin:hover .pin-excerpt,
  .pin:focus-visible .pin-excerpt,
  .pin-active .pin-excerpt {
    max-width: 240px;
    margin-left: 6px;
    opacity: 1;
  }

  .pin-active .pin-label {
    border-color: var(--ff-pin-color);
  }

  @keyframes ff-pin-pulse {
    75%, 100% { transform: scale(2.4); opacity: 0; }
  }

  .popover {
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--ff-z-index);
    width: 320px;
    padding: 16px;
    border-radius: var(--ff-radius);
    background-color: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    font: 14px/1.4 var(--ff-font-family);
    pointer-events: auto;
  }

  .popover.fading {
    animation: ff-popover-fadeout 200ms ease-in forwards;
  }

  .popover-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }

  .popover-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .status-dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .reviewer {
    overflow: hidden;
    color: #71717a;
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .icon-action {
    all: initial;
    display: flex;
    padding: 4px;
    border-radius: calc(var(--ff-radius) - 2px);
    color: #a1a1aa;
    cursor: pointer;
  }

  .icon-action:hover {
    color: var(--ff-foreground);
  }

  .icon-action:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .comment {
    margin: 0 0 10px;
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .attachment-chips {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 8px 0 0;
    padding: 0;
    list-style: none;
  }

  .attachment-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 4px 6px;
    border: 1px solid #3f3f46;
    border-radius: calc(var(--ff-radius) - 2px);
    font-size: 12px;
  }

  .attachment-thumb {
    flex: none;
    width: 24px;
    height: 24px;
    border-radius: 4px;
    object-fit: cover;
  }

  .attachment-ext {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #3f3f46;
    color: #d4d4d8;
    font: 700 8px/1 var(--ff-font-family);
  }

  .attachment-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .attachment-size {
    flex: none;
    color: #71717a;
  }

  .attachment-remove {
    all: initial;
    display: flex;
    flex: none;
    padding: 2px;
    border-radius: 4px;
    color: #a1a1aa;
    cursor: pointer;
  }

  .attachment-remove:hover {
    color: var(--ff-foreground);
  }

  .attachment-remove:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  a.attachment-chip {
    color: inherit;
    text-decoration: none;
  }

  a.attachment-chip:hover .attachment-name {
    text-decoration: underline;
  }

  a.attachment-chip:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .attachment-chips-read {
    margin: 0 0 10px;
  }

  .attachment-chips:empty {
    display: none;
  }

  .textarea {
    all: initial;
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-height: 80px;
    padding: 8px;
    border: 1px solid #3f3f46;
    border-radius: calc(var(--ff-radius) - 2px);
    background-color: #27272a;
    color: var(--ff-foreground);
    font: 14px/1.4 var(--ff-font-family);
    resize: vertical;
    white-space: pre-wrap;
  }

  .textarea:focus {
    border-color: var(--ff-accent);
  }

  .textarea::placeholder {
    color: #71717a;
  }

  /* The name a visitor of an Open origin gives with their first Feedback. */
  .visitor-name {
    margin-top: 8px;
  }

  .visitor-name-input {
    min-height: 0;
    resize: none;
  }

  .visitor-readers {
    margin: 6px 0 0;
    color: #71717a;
    font-size: 12px;
  }

  .recording-included {
    margin: 8px 0 0;
    color: #71717a;
    font-size: 12px;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 8px;
  }

  .attach {
    all: initial;
    display: flex;
    align-items: center;
    gap: 4px;
    margin-right: auto;
    padding: 4px 6px;
    border-radius: calc(var(--ff-radius) - 2px);
    color: #a1a1aa;
    font: 12px/1 var(--ff-font-family);
    cursor: pointer;
  }

  .attach:hover {
    color: var(--ff-foreground);
  }

  .attach:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .attach:disabled {
    cursor: default;
    opacity: 0.5;
  }

  .actions-start {
    justify-content: flex-start;
  }

  .action {
    all: initial;
    padding: 6px 14px;
    border-radius: calc(var(--ff-radius) - 2px);
    font: 500 13px/1.4 var(--ff-font-family);
    cursor: pointer;
    transition: opacity 0.15s ease;
  }

  .action:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .action:disabled {
    opacity: 0.6;
    cursor: default;
  }

  .action-primary {
    background-color: var(--ff-accent);
    color: #fff;
  }

  .action-secondary {
    background-color: transparent;
    color: #a1a1aa;
  }

  .action-danger {
    background-color: #dc2626;
    color: #fff;
  }

  .action-destructive {
    color: #dc2626;
  }

  .error-message {
    margin: 0 0 8px;
    color: #dc2626;
    font-size: 13px;
  }

  /* The neutral line of a link whose Feedback cannot be shown, beside the toolbar. */
  .notice {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 6px 6px 12px;
    border-radius: var(--ff-radius);
    background-color: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    font: 13px/1.4 var(--ff-font-family);
    white-space: nowrap;
  }

  /* The narrated Recording flow, beside the toolbar. */
  .card {
    width: 300px;
    padding: 14px;
    border-radius: var(--ff-radius);
    background-color: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    font: 14px/1.4 var(--ff-font-family);
    pointer-events: auto;
  }

  /* Stands in the toolbar's place while a narrated Recording runs. */
  .pill {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 40px;
    padding: 10px 4px 4px;
    border-radius: 20px;
    background-color: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    font: 500 11px/1 var(--ff-font-family);
    font-variant-numeric: tabular-nums;
  }

  .pill-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #ef4444;
    animation: ff-recording-pulse 1.4s ease-in-out infinite;
  }

  /* Beside the pill in the last seconds, in a warning colour. */
  .pill-time-left {
    padding: 6px 8px;
    border-radius: calc(var(--ff-radius) - 2px);
    background-color: var(--ff-background);
    color: #fbbf24;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.28);
    font: 500 12px/1.3 var(--ff-font-family);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  /* A passing line, such as the voice recorded again after a page load. */
  .pill-time-left.is-notice {
    color: var(--ff-foreground);
  }

  .pill-stop {
    color: var(--ff-foreground);
  }

  /* Widens to hold "Discard?" while it asks. */
  .pill-discard {
    width: auto;
    min-width: 32px;
    color: var(--ff-foreground);
    font: 500 11px/1 var(--ff-font-family);
    white-space: nowrap;
  }

  .pill-stop:focus-visible,
  .pill-discard:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 1px;
  }

  /* Read by a screen reader, never seen. */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  @keyframes ff-recording-pulse {
    50% { opacity: 0.35; }
  }

  @media (prefers-reduced-motion: reduce) {
    .pill-dot {
      animation: none;
    }
  }

  /* Translated labels may not fit on one row. */
  .card .actions {
    flex-wrap: wrap;
  }

  .card-title {
    margin: 0 0 6px;
    font-weight: 600;
  }

  .card-text {
    margin: 0 0 10px;
    color: #a1a1aa;
    font-size: 13px;
  }

  .card-note {
    min-height: 64px;
    margin-bottom: 10px;
  }

  .card-note:disabled {
    opacity: 0.6;
  }

  .card-progress {
    height: 4px;
    margin-bottom: 6px;
    overflow: hidden;
    border-radius: 2px;
    background-color: #3f3f46;
  }

  .card-progress-fill {
    width: 0;
    height: 100%;
    background-color: var(--ff-accent);
    transition: width 0.2s ease-out;
  }

  .card-progress-text {
    font-variant-numeric: tabular-nums;
  }

  @media (prefers-reduced-motion: reduce) {
    .card-progress-fill {
      transition: none;
    }
  }

  .list {
    display: flex;
    flex-direction: column;
    width: 320px;
    max-height: 320px;
    overflow: hidden;
    border-radius: var(--ff-radius);
    background-color: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    font: 13px/1.4 var(--ff-font-family);
    animation: 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .list[data-from="right"] {
    animation-name: ff-list-slide-left;
  }

  .list[data-from="left"] {
    animation-name: ff-list-slide-right;
  }

  .list.closing {
    animation: 150ms ease-in forwards;
  }

  .list.closing[data-from="right"] {
    animation-name: ff-list-exit-left;
  }

  .list.closing[data-from="left"] {
    animation-name: ff-list-exit-right;
  }

  .list-header {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    border-bottom: 1px solid #3f3f46;
  }

  .list-title {
    font-weight: 600;
  }

  .list-toggle {
    all: initial;
    padding: 2px 8px;
    border-radius: calc(var(--ff-radius) - 2px);
    color: inherit;
    font: 11px/1.4 var(--ff-font-family);
    text-decoration: underline;
    cursor: pointer;
  }

  .list-toggle:focus-visible,
  .list-footer a:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .list-rows {
    flex: 1 1 auto;
    margin: 0;
    padding: 0;
    overflow-y: auto;
    list-style: none;
  }

  .list-item {
    all: initial;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 10px 14px;
    border-bottom: 1px solid #3f3f46;
    box-sizing: border-box;
    color: var(--ff-foreground);
    font: 13px/1.4 var(--ff-font-family);
    cursor: pointer;
    transition: background-color 0.1s ease;
  }

  .list-item:hover {
    background-color: rgba(255, 255, 255, 0.05);
  }

  .list-item:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: -2px;
  }

  .list-item-text {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }

  .list-item-comment,
  .list-item-page {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .list-item-page {
    color: #71717a;
    font-size: 11px;
  }

  .list-empty {
    margin: 0;
    padding: 20px 14px;
    color: #71717a;
    text-align: center;
  }

  .list-footer {
    flex: none;
    padding: 6px 14px;
    border-top: 1px solid #3f3f46;
    font-size: 10px;
    text-align: center;
  }

  .list-footer a {
    color: #71717a;
    text-decoration: none;
  }

  .tooltip {
    position: absolute;
    top: 50%;
    width: max-content;
    max-width: 180px;
    padding: 6px 8px;
    border-radius: calc(var(--ff-radius) - 2px);
    background: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.28);
    font: 500 12px/1.2 var(--ff-font-family);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      opacity 130ms ease,
      transform 130ms ease,
      visibility 130ms ease;
    transition-delay: 650ms;
  }

  .tooltip[data-side="left"] {
    right: calc(100% + 10px);
    transform: translate(4px, -50%) scale(0.96);
  }

  .tooltip[data-side="right"] {
    left: calc(100% + 10px);
    transform: translate(-4px, -50%) scale(0.96);
  }

  .button:hover .tooltip,
  .button:focus-visible .tooltip,
  .control:hover .tooltip,
  .control:focus-visible .tooltip {
    opacity: 1;
    visibility: visible;
    transform: translate(0, -50%) scale(1);
  }

  @keyframes ff-button-pop {
    from { transform: scale(0.6); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }

  @keyframes ff-list-slide-left {
    from { transform: translateX(12px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes ff-list-slide-right {
    from { transform: translateX(-12px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes ff-list-exit-left {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(12px); opacity: 0; }
  }

  @keyframes ff-list-exit-right {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(-12px); opacity: 0; }
  }

  @keyframes ff-popover-fadeout {
    from { transform: translateY(0); opacity: 1; }
    to { transform: translateY(8px); opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .toolbar,
    .button,
    .controls,
    .list-item,
    .overlay,
    .pin-excerpt,
    .popover.fading,
    .tooltip {
      animation: none;
      transition-duration: 1ms;
    }

    /* Without its animation the pulse ring would sit still around the dot. */
    .pin-dot::after {
      display: none;
    }

    /* The list's exit animation is timed, so it is shortened rather than removed. */
    .list,
    .list.closing {
      animation-duration: 1ms;
    }
  }
`;function ro(e){return/[;{}]/.test(e)?``:`:host { --ff-accent: ${e}; }`}function io(e){return e.includes(`right`)?`left`:`right`}function ao(e,t,n){let r=e.createElement(`span`);return r.className=`tooltip`,r.dataset.side=n,r.setAttribute(`aria-hidden`,`true`),r.textContent=t,r}function oo(e,t,n,r,i){let a=e.createElement(`button`);a.type=`button`,a.className=`control`,a.addEventListener(`click`,i);let o=ao(e,t,r);a.append(Q(e,n,16),o);function s(t,n){a.setAttribute(`aria-label`,t),o.textContent=t,a.firstChild?.replaceWith(Q(e,n,16))}return a.setAttribute(`aria-label`,t),{control:a,setContent:s}}function so(e,{labels:t,position:n},{onStart:r,onExit:i,onTogglePins:a,onToggleList:o,onNarrate:s,onToggleFilter:c}){let l=io(n),u=e.createElement(`div`);u.className=`toolbar`,u.setAttribute(`part`,`button`);let d=e.createElement(`button`);d.type=`button`,d.className=`button`,d.setAttribute(`aria-label`,t.startFeedback),d.appendChild(Q(e,`message`,18)),d.appendChild(ao(e,t.startFeedback,l)),d.addEventListener(`click`,r);let f=e.createElement(`div`);f.className=`controls`;let p=oo(e,t.exitFeedbackMode,`close`,l,i),m=oo(e,t.hideMarkers,`eye`,l,a),h=oo(e,t.showFeedbackList,`list`,l,o),g=s?oo(e,t.narratedStart,`mic`,l,s).control:null,_=c?oo(e,t.showReviewerFilter,`users`,l,c):null;_&&(_.control.hidden=!0);let v=_?.control??null,y=(n.includes(`top`)?[p.control,h.control,v,m.control,g]:[g,h.control,v,m.control,p.control]).filter(e=>e!==null);f.append(...y);function b(){let e=y.filter(e=>!e.hidden).length;e>3?u.dataset.controls=String(e):delete u.dataset.controls}b(),u.append(d,f);function x(e){u.dataset.state=e?`expanded`:`collapsed`;for(let[t,n]of[[d,!e],[f,e]])t.dataset.visible=String(n),t.inert=!n,t.setAttribute(`aria-hidden`,String(!n))}return x(!1),{element:u,setActive(e){let t=u.getRootNode(),n=t instanceof ShadowRoot&&u.contains(t.activeElement);x(e),n&&(e?p.control:d).focus()},focus(){(u.dataset.state===`expanded`?p.control:d).focus()},setPinsShown(e){m.setContent(e?t.hideMarkers:t.showMarkers,e?`eye`:`eyeOff`),m.control.classList.toggle(`control-pressed`,!e)},setFilter({offered:e,names:n,open:r}){if(!_)return;let i=r?t.hideReviewerFilter:t.showReviewerFilter;_.setContent(n?`${i} (${n})`:i,`users`),_.control.hidden=!e,_.control.setAttribute(`aria-expanded`,String(r)),_.control.classList.toggle(`control-pressed`,r),u.toggleAttribute(`data-filtered`,n!==``),b()},setListShown(e){h.setContent(e?t.hideFeedbackList:t.showFeedbackList,`list`),h.control.setAttribute(`aria-expanded`,String(e)),h.control.classList.toggle(`control-pressed`,e)}}}function co(e,t,n){let r=e.createElement(`div`);r.className=`notice`,r.setAttribute(`part`,`notice`),r.hidden=!0;let i=e.createElement(`span`);i.textContent=t.feedbackUnavailable;let a=e.createElement(`button`);a.type=`button`,a.className=`icon-action`,a.setAttribute(`aria-label`,t.closeButton),a.appendChild(Q(e,`close`,14)),r.append(i,a);let o=e.createElement(`span`);o.className=`sr-only`,o.setAttribute(`role`,`status`);function s(){r.hidden=!0,o.textContent=``}return a.addEventListener(`click`,()=>{s(),n()}),{element:r,status:o,show(){r.hidden=!1,o.textContent=t.feedbackUnavailable},hide:s}}let lo=()=>window.sessionStorage,uo=()=>window.localStorage;function fo(e,t){return e.pageUrl===t&&$n(e)&&e.status!==`resolved`&&e.status!==`closed`}function po(e){return e.includes(`bottom`)?`flex-end`:e.includes(`top`)?`flex-start`:`center`}function mo(e,t){Object.assign(e.style,Qa[t]),e.style.flexDirection=t.includes(`right`)?`row-reverse`:`row`,e.style.alignItems=po(t)}function ho({options:e,client:t,reviewer:n,sharedReview:r,sharedReplies:i,openOrigin:a,branding:o,loadRecorder:s,narratedRecording:c,narratedTakesPart:l,attachments:u,loadConversation:d,reviewerFilterModule:f}){let p=document.createElement(`div`);p.setAttribute(Ue,``);let m=n.token===null?{identity:n,sharedReview:r}:null;function h(){let{token:e}=n;if(!e)throw Error(`No reviewer identity yet`);return e}let g=p.attachShadow({mode:`open`}),_=new CSSStyleSheet;_.replaceSync(no);let v=new CSSStyleSheet;v.replaceSync(ro(e.color)),g.adoptedStyleSheets=[_,v];let y=La(p,g),b=null;e.captureDiagnostics&&(b=k({apiOrigin:e.apiOrigin}),b.start());let x=e=>{e.persisted&&b?.reset()};window.addEventListener(`pageshow`,x);let C=null;e.captureRecording&&s?.().then(e=>{e&&!J&&(C=e.startRecording())});let w=`idle`,T=null;function E(e){let t=e!==`narrated`&&G.hasFocus();w=e,e!==`narrated`&&G.leave(),e!==`idle`&&(B(),U(),q.hide()),K.setActive(e===`annotating`||e===`selected`),(e===`idle`||e===`narrated`)&&be(!1),e===`annotating`?ge.start():ge.stop(),e!==`selected`&&(T=null,_e.close(),O.hide(),C?.resume()),t&&K.focus()}let D=document.createElement(`div`);D.className=`overlay`,D.setAttribute(`part`,`overlay`),D.hidden=!0;let O=jn(document,g),A=document.createElement(`div`);A.className=`hint`,A.setAttribute(`part`,`hint`),A.setAttribute(`aria-hidden`,`true`),A.textContent=e.labels.annotationHint,A.hidden=!0;let j=document.createElement(`div`);j.className=`highlight`,j.hidden=!0,g.appendChild(j);let M=rr(document,g,e.labels,j,jn(document,g,`area pin-area`),(e,t)=>{if(R.itemId===e.id){R.dismiss();return}if(H?.itemId===e.id){H.dismiss();return}w===`selected`&&E(`annotating`),ae(e,()=>ee(e,t))}),N=xe({isVisible:!0,feedbackItems:[],showPins:!0}),P=f?.createReviewerFilterPanel({document,container:g,labels:e.labels,position:e.position,storage:uo,onChange:()=>F(N.current.feedbackItems)})??null;function F(e){let t=P?.apply(e)??e,n=e=>fo(e,window.location.href),r=e.filter(n),i=t===e?r:t.filter(n);M.render(i,r,P?.colors),R.sync([...i,...t.filter(e=>e.narratedRecording)]),H?.sync(e),W.render(t),ye(),N.set({feedbackItems:e})}async function I(e,n,r){await t.updateFeedback(e.id,r.length>0?{comment:n,removeAttachments:r}:{comment:n},h()),!J&&(F(N.current.feedbackItems.map(t=>t.id===e.id?{...t,comment:n,attachments:t.attachments?.filter(({id:e})=>!r.includes(e))}:t)),ce())}async function L(e){await t.deleteFeedback(e.id,h()),!J&&(F(N.current.feedbackItems.filter(({id:t})=>t!==e.id)),ce())}let R=Ya(document,g,e.labels,{onSave:I,onDelete:L,onClose(){z=!1,M.setActive(null)}}),z=!1;function ee(e,t){U(),q.hide(),R.open(e,{follow:e=>Wn(t,e),returnFocus:()=>t.focus()}),z=!1,M.setActive(e)}function te(t){U(),q.hide();let n=e.position.includes(`right`)?`left`:`right`;R.open(t,{follow:e=>Gn(W.element,e,n),returnFocus:()=>{W.isOpen&&W.focusRow(t.id)}}),z=!0,M.setActive(null)}function B(){R.close(),z=!1,M.setActive(null)}let V=i?t.getRecordingAudio:void 0,ne={panelOffered:d!==null,sharedReplies:i},H=null,re=0;async function ie(e,t){try{return await t}catch(t){throw t instanceof S&&t.status===404&&H?.itemId===e&&(H.dismiss(),q.show()),t}}function ae(n,r){let i=Yn(n,ne)?d:null;if(!i){r();return}let a=++re;i().then(i=>{if(!(J||a!==re)){if(!i){r();return}H??=i.createConversationPanel({document,container:g,labels:e.labels,position:e.position,toolbar:K.element,createCloseIcon:()=>Q(document,`close`,14),loadReplies:async e=>{let{getReplies:n}=t;return n?ie(e,n.call(t,e,h())):{replies:[]}},loadVoice:V?e=>V.call(t,e,h()):null,sendReply:async(e,n)=>{let{createReply:r}=t;if(!r)throw Error(`Replies are not offered`);return ie(e,r.call(t,e,n,h()))},uploadAttachment:u?.upload??null,createRemoveIcon:()=>Q(document,`close`,12),saveFeedback:I,deleteFeedback:L,renderAttachmentChips:In,onClose:()=>M.setActive(null),onGone(){M.setActive(null),q.show()}}),B(),be(!1),q.hide(),H.open(n,()=>{((N.current.showPins?M.pinOf(n.id):null)??K).focus()}),M.setActive(n.pageUrl===window.location.href?n:null)}})}function U(){re++,H?.itemId&&(H.close(),M.setActive(null))}let oe=!1,se=[];async function ce(){try{let{feedback:e}=n.token||r?await t.getFeedback(n.token):{feedback:[]};if(J)return;if(F(e),!oe){oe=!0;let e=Va(lo),t=Ka();t?ue(t):le(e)}}catch{J||Ka()}}function le(e){let t=N.current.feedbackItems.find(({id:t})=>t===e);t&&se.push(setTimeout(()=>{fe(t),se.push(setTimeout(()=>de(t),200))},100))}function ue(e){let t=N.current.feedbackItems.find(t=>t.id===e);t&&P?.reveal(t)&&F(N.current.feedbackItems);let n=()=>N.current.showPins?M.pinOf(e):null,r=Ja(t,{...ne,hasPin:N.current.showPins&&t!==void 0&&fo(t,window.location.href)});if(!t||r===`unavailable`){q.show();return}let i=()=>{be(!0),te(t)};if(r===`list-popover`){i();return}t.pageUrl===window.location.href&&de(t),se.push(setTimeout(()=>{let e=n(),a=()=>e?ee(t,e):i();r===`panel`?ae(t,a):a()},100))}function de(e){er(e)?.scrollIntoView({behavior:`smooth`,block:`center`})}function fe(e){let t=N.current.showPins?M.pinOf(e.id):null;ae(e,()=>{if(t){ee(e,t);return}if(N.current.showPins&&W.isOpen&&fo(e,window.location.href)){te(e);return}U(),R.close(),q.hide(),M.setActive(e)})}async function pe(e,n){let r=await $a(n,Na);if(r)try{await t.attachScreenshot(e,r,h()),J||ce()}catch(e){console.warn(`[faster-fixes] screenshot upload failed:`,e)}}function me(e,n){let{attachRecording:r}=t;r&&Xa(()=>r.call(t,e,n.file,{durationMs:n.durationMs,formatVersion:n.formatVersion},h()))}function he(n,r,i,a){let o=t.attachRecording?C?.take()??null:null;E(`selected`),T={element:n,pinPoint:r,geometry:i,screenshot:e.captureScreenshot?Na():null,recording:o},_e.open(a),o?.then(e=>{e&&T?.recording===o&&_e.showRecordingIncluded(e.durationMs)})}let ge=He(document,{overlay:D,areaFrame:O,hint:A},{onSelect(e,t){he(e,t,eo(e,t),e)},onSelectArea(e){let t=qe(document,e),n=to(e);he(t,{x:e.left,y:e.top},n,O.element),O.follow(t,e)},onCancel(){!R.hasFocus&&!H?.hasFocus&&E(`idle`)}}),_e=Kn(document,g,e.labels,{async onSubmit(r,i){if(!T)return;let{screenshot:o}=T,s=Fa({comment:r,element:T.element,pinPoint:T.pinPoint,selection:T.geometry,diagnosticTrail:b?.snapshot(),customMetadata:e.customMetadata}),c=await T.recording,l;try{l=await qn({identity:n,uploadAttachments:i,createFeedback:(e,n)=>t.createFeedback({...s,...c&&{recordingFollows:!0},...n.length>0&&{attachments:n}},e)})}catch(t){throw a&&Vn(t)?Error(e.labels.openFeedbackRefused):t}o&&pe(l.id,o),c&&me(l.id,c),!J&&(P?.reveal(l),F([...N.current.feedbackItems,l]),ce())},onClose(){w===`selected`&&E(`idle`)}},u,m),W=sr(document,{labels:e.labels,position:e.position,branding:o,filterSummary:P?.summary??null},{onSelect(e){if(e.narratedRecording){if(R.itemId===e.id){R.dismiss();return}if(H?.itemId===e.id){H.dismiss();return}w===`selected`&&E(`annotating`),ae(e,()=>te(e));return}if(e.pageUrl!==window.location.href){if(!za(e.pageUrl))return;Ba(lo,e.id),window.location.href=e.pageUrl;return}w===`selected`&&E(`annotating`),de(e),fe(e)}});function ve(e){!P||e===P.isOpen||(e&&(be(!1),U(),q.hide()),P.setOpen(e),ye())}function ye(){if(!P)return;let{offered:e,names:t}=P;e||P.setOpen(!1);let n=P.isOpen;K.setFilter({offered:e,names:t,open:n}),M.setColoredByReviewer(n||t!==``)}function be(e){ve(!1),!e&&z&&B(),e&&(U(),q.hide()),W.setOpen(e),K.setListShown(e)}let G=Pa({document,shadow:g,options:e,client:t,reviewer:n,visitor:m,openOrigin:a,loadRecorder:s,offer:c,takesPart:l,host:{enter:()=>E(`narrated`),exit:E,setToolbarHidden(e){K.element.hidden=e},pageRecording:()=>C,diagnostics:()=>b,onSent(e,t){t&&pe(e.id,t),P?.reveal(e),F([...N.current.feedbackItems.filter(({id:t})=>t!==e.id),e]),ce()}}}),K=so(document,e,{onStart:()=>E(`annotating`),onExit:()=>E(`idle`),onTogglePins:we,onToggleList:()=>be(!W.isOpen),...G.open&&{onNarrate:G.open},...P&&{onToggleFilter:()=>ve(!P.isOpen)}});K.setListShown(!1);let q=co(document,e.labels,()=>K.focus()),Se=document.createElement(`div`);Se.className=`stack`,mo(Se,e.position),Se.append(...G.pill,K.element,q.element,W.element),P&&Se.append(P.element),G.card&&Se.append(G.card),g.append(D,A,Se,q.status);let Ce=Ua(()=>{B(),F(N.current.feedbackItems)}),J=!1;document.body.appendChild(p),ce(),G.offerHeld();function we(){let e=!N.current.showPins;e||B(),M.setShown(e),K.setPinsShown(e),N.set({showPins:e})}function Te(){J||N.current.isVisible||(document.body.appendChild(p),N.set({isVisible:!0}))}return{show:Te,hide(){J||!N.current.isVisible||(E(`idle`),B(),U(),q.hide(),W.close(),p.remove(),N.set({isVisible:!1}))},get isVisible(){return N.current.isVisible},startAnnotation(){J||(Te(),E(`annotating`))},get feedbackItems(){return N.current.feedbackItems},togglePins(){J||we()},get showPins(){return N.current.showPins},subscribe:N.subscribe,destroy(){J||(J=!0,N.clear(),N.set({isVisible:!1}),G.destroy(),E(`idle`),B(),U(),W.close(),b?.stop(),C?.stop(),window.removeEventListener(`pageshow`,x),b=null,Ce(),se.forEach(clearTimeout),M.destroy(),y(),p.remove())}}}function go(e={}){let t={...p};for(let n of Object.keys(p)){let r=e[n];typeof r==typeof p[n]&&Object.assign(t,{[n]:r})}return t}function _o(e){return c.some(t=>t===e)}function vo(e){let{projectId:t}=e;if(typeof t!=`string`||t.trim()===``)return{option:`projectId`,message:"`projectId` must be a non-empty string."}}function yo(e){let{position:t,labels:n,customMetadata:r}=e;if(t!==void 0&&!_o(t))return{option:`position`,message:`\`position\` must be one of ${c.join(`, `)}. Received ${JSON.stringify(t)}.`};if(n!==void 0&&(typeof n!=`object`||!n||Array.isArray(n)))return{option:`labels`,message:"`labels` must be an object."};if(r!==void 0&&typeof r!=`function`&&(typeof r!=`object`||!r||Array.isArray(r)))return{option:`customMetadata`,message:"`customMetadata` must be an object or a function."}}function bo(e){return typeof e==`object`&&e?e:{}}function xo(e){cr()&&console.error(`[faster-fixes] Invalid option ${e.message}`)}function So(e){return{apiOrigin:e.apiOrigin??`https://www.faster-fixes.com`,color:e.color??`#02527E`,position:e.position??`bottom-right`,labels:go(e.labels),captureDiagnostics:e.captureDiagnostics??!0,captureRecording:e.captureRecording??!0,captureScreenshot:e.captureScreenshot??!0,narratedRecording:e.narratedRecording??!0,reviewerFilter:e.reviewerFilter??!1,customMetadata:e.customMetadata}}function Co(e){let t=bo(e),n=vo(t)??yo(t);if(n)return xo(n),{valid:!1,...n};let r=t;return{valid:!0,options:{projectId:r.projectId,...So(r)}}}function wo(e){let t=bo(e),n=yo(t);return n?(xo(n),{valid:!1,...n}):{valid:!0,options:So(t)}}function To(e,t){return t?.enabled!==!0||t.reviewer===`deactivated`?null:e&&t.reviewer!==`unknown`?{reviewerToken:e}:t.openOrigin===!0?{reviewerToken:null}:null}async function Eo(e,t){try{if(t){let n=await e.getConfig(t),r=To(t,n);return r&&{config:n,...r}}if(!e.getVisitorAccess)return null;let n=await e.getVisitorAccess();if(!n.open)return null;let r=To(null,n.config);return r&&{config:n.config,...r}}catch{return null}}function Do(e){let{client:t,config:n,loadRecorder:r,loadAttachments:i,loadConversation:a}=e,o=wo(e),s=To(e.reviewerToken,n);if(!o.valid||typeof document>`u`||!s)return q();let{reviewerToken:c}=s,l=Hn({token:c,client:t,storage:()=>window.localStorage}),u={enabled:o.options.narratedRecording,client:t,browser:vr(window)};return ho({options:o.options,client:t,reviewer:l,sharedReview:n.sharedReview===!0,sharedReplies:n.sharedReplies===!0,openOrigin:n.openOrigin===!0,branding:n.branding,reviewerFilterModule:o.options.reviewerFilter?e.reviewerFilterModule??null:null,loadRecorder:r,narratedRecording:Sr({...u,config:n}),narratedTakesPart:xr(u),attachments:W({config:n,client:t,identity:l,load:i}),loadConversation:ye({config:n,client:t,load:a})})}function Oo(e){let t=e.getAttribute(`data-project-id`);if(t===null)return null;let n={projectId:t},r=e.getAttribute(`data-api-origin`);r!==null&&(n.apiOrigin=r);let i=e.getAttribute(`data-color`);i!==null&&(n.color=i);let a=e.getAttribute(`data-position`);a!==null&&(n.position=a);let o=e.getAttribute(`data-capture-diagnostics`);o!==null&&(n.captureDiagnostics=o.trim()!==`false`);let s=e.getAttribute(`data-capture-recording`);s!==null&&(n.captureRecording=s.trim()!==`false`);let c=e.getAttribute(`data-capture-screenshot`);c!==null&&(n.captureScreenshot=c.trim()!==`false`);let l=e.getAttribute(`data-narrated-recording`);l!==null&&(n.narratedRecording=l.trim()!==`false`);let u=e.getAttribute(`data-reviewer-filter`);return u!==null&&(n.reviewerFilter=u.trim()!==`false`),n}function ko(e){return e.currentScript||(Array.from(e.getElementsByTagName(`script`)).find(e=>e.getAttribute(`src`)?.split(/[?#]/)[0]?.endsWith(`widget.iife.js`))??null)}function Ao(e){return e.readyState===`loading`?new Promise(t=>{e.addEventListener(`DOMContentLoaded`,()=>t(),{once:!0})}):Promise.resolve()}let jo=null;function Mo(e){return Promise.race([e,new Promise(e=>setTimeout(e,3e3,null))])}function No(e,{loadRecorder:t,loadAttachments:n,loadConversation:r,loadReviewerFilter:i}){let a=Co(e);if(!a.valid)return q();Ga();let o=ee(),{projectId:s,...c}=a.options,l=new v({apiKey:s,apiOrigin:c.apiOrigin}),u=Ce(),d=()=>{c.captureRecording&&t(),qa()&&r(),c.reviewerFilter&&i()};return o&&d(),Promise.all([Eo(l,o),Ao(document)]).then(async([e])=>!e||u.destroyed?null:(o||d(),{started:e,reviewerFilterModule:c.reviewerFilter?await Mo(i()):null})).then(e=>{if(!e||u.destroyed)return;let{started:i,reviewerFilterModule:a}=e;u.attach(Do({...c,client:l,reviewerToken:i.reviewerToken,config:i.config,loadRecorder:t,loadAttachments:n,loadConversation:r,reviewerFilterModule:a}))}).catch(()=>{}),u.widget}function Po(e,t){return jo?.destroy(),jo=No(e,t),jo}function Fo(e){return t(e,`recorder.iife.js`)}function Io(e){let t=e?.FasterFixesRecorder;return typeof t==`object`&&t&&`startRecording`in t&&typeof t.startRecording==`function`?t:null}function Lo(t,n,r){return e(t,n,r,Io)}let Ro=window,zo=Ro.FasterFixes,Bo=ko(document),Vo=(Bo instanceof HTMLScriptElement?Bo.nonce:void 0)??``,Ho={loadRecorder:Lo(document,Fo(`1.7.1`),Vo),loadAttachments:r(document,`1.7.1`,Vo),loadConversation:a(document,`1.7.1`,Vo),loadReviewerFilter:s(document,`1.7.1`,Vo)},Uo={init(e){return Uo.instance?.destroy(),zo?.instance?.destroy(),Uo.instance=Po(e,Ho),Uo.instance}};Ro.FasterFixes=Uo;let Wo=Bo?Oo(Bo):null;Wo&&Uo.init(Wo)})();