import{t as e}from"./rolldown-runtime.Ctuvb7eO.mjs";import{A as t,D as n,L as r,M as i,N as a,O as o,P as s,R as c,_ as l,a as u,c as d,g as f,i as p,j as m,k as h,l as g,o as _,s as v,w as y,y as b,z as x}from"./react.CoSa5zik.mjs";import{C as S,R as C,W as w,a as T,f as E,n as D,r as O,t as k}from"./motion.BGre1bkO.mjs";import{A,At as j,C as M,Ct as N,D as P,Dt as F,E as ee,Et as te,F as I,G as L,K as R,L as z,M as ne,Mt as re,O as ie,Ot as ae,S as oe,St as se,T as ce,Tt as le,U as B,W as V,Z as ue,_t as H,a as U,bt as de,ct as fe,f as pe,ft as me,gt as he,h as ge,i as W,it as _e,j as ve,k as ye,kt as be,lt as xe,m as Se,mt as Ce,n as we,o as G,s as Te,v as Ee,wt as K,xt as De}from"./framer.CmssEtNn.mjs";import{i as Oe,n as ke,r as Ae,t as je}from"./shared-lib.DQ1qyUjN.mjs";import{i as Me,n as Ne,r as Pe,t as Fe}from"./CZm_OeNEw.DEjdzjRW.mjs";import{i as Ie,n as Le,r as Re,t as ze}from"./M7eGGuVo2.lfiBqt2n.mjs";import{a as Be,i as Ve,n as He,o as Ue,r as We,t as Ge}from"./XiwmsdpiU.uJ7as6Yh.mjs";import{i as Ke,n as qe,r as Je,t as Ye}from"./b_QmvtzJS.BcaaQE1m.mjs";import{n as Xe,t as Ze}from"./Phosphor.D_iZWVnm.mjs";import{n as Qe,t as $e}from"./Wt4XK6WYf.BItmgQlm.mjs";import{n as et,t as tt}from"./MediaDistortLens.BkMtE9Ba.mjs";import{a as nt,c as rt,i as it,n as at,o as ot,r as st,s as ct,t as lt}from"./Z3W_zZ_Cr.DK7W-URf.mjs";import{a as ut,c as dt,i as ft,n as pt,o as mt,r as ht,s as gt,t as _t}from"./NglmOw_iX.B4XGnl7c.mjs";import{i as vt,n as yt,r as bt,t as xt}from"./KBHJuVDfj.C2z59GhU.mjs";import{n as St,t as Ct}from"./Utils-FINc.Cb_9SDyd.mjs";import{n as wt,t as Tt}from"./WWmi9N8Ds.CC4qieaW.mjs";import{n as Et,t as Dt}from"./yzm79PlsZ.tVWITlJQ.mjs";import{n as Ot,t as kt}from"./Carousel_3D_1.BWmmzfdx.mjs";import{n as At,t as jt}from"./Text_Opacity_Letters_4.fi7dtcCW.mjs";import{i as Mt,r as Nt}from"./qOQe0xwFx.CgZlbBu5.mjs";import{n as Pt,r as Ft}from"./augiA20Il.CtwNZQqY.mjs";function It({text:e,speed:t,delay:n,font:r,userSelect:a,color:o,alignment:c,tag:l,loop:u,stagger:f}){let p=l,m=e.split(`, `).map(e=>e.replace(/\s+/g,` `).trim()),[h,_]=s(0),y=(Lt-t+1)/Lt*5,b=n*1e3,x=y*1e3,C=ce.current()===ce.canvas,[w,T]=s(!0);return i(()=>{let e=w?x/3+b:x+b,t=setInterval(()=>{T(!1),h<m.length-1?_(e=>e+1):u&&_(0)},e);return()=>clearInterval(t)},[h,u,w]),g(`div`,{style:{userSelect:a?`auto`:`none`,position:`relative`,display:`flex`,flexDirection:`row`,overflow:`visible`,justifyContent:c===`center`?`center`:c===`right`?`flex-end`:`flex-start`},children:[d(p,{"aria-hidden":!0,style:{fontSize:`24px`,...r,marginBlockStart:`0px`,marginBlockEnd:`0px`,pointerEvents:`none`,opacity:0,whiteSpace:`pre-wrap`,width:`100%`,textAlign:c},children:m.reduce((e,t)=>t.length>e.length?t:e)}),C&&d(p,{style:{fontSize:`24px`,...r,color:o,marginBlockStart:`0px`,marginBlockEnd:`0px`,whiteSpace:`pre-wrap`,position:`absolute`,top:0,left:0,width:`100%`,textAlign:c},children:m[0]}),!C&&d(v,{children:m.map((e,t)=>{let n=0,i=e.split(/(\s+|\b)/).map(e=>({text:e,chars:e.split(``).map(e=>({char:e,originalIndex:n++}))}));return console.log(i),d(`div`,{style:{position:`absolute`,top:0,left:0,overflow:`visible`,width:`100%`,textAlign:c},children:d(D,{mode:`sync`,children:h===t&&d(`div`,{style:{display:`flex`,flexWrap:`wrap`,width:`100%`,justifyContent:c===`center`?`center`:c===`right`?`flex-end`:`flex-start`,gap:0},children:i.map((t,n)=>d(`div`,{style:{display:`inline-flex`,flexWrap:`nowrap`,whiteSpace:`pre`,overflow:`hidden`},children:t.chars.map(({char:t,originalIndex:n})=>{let i=n/(e.length-1),a=y*.3*i,s=y*.4*i,c=y*.3*i,l={initial:{transform:`translate(0px, 150%)`,transition:{...Rt,duration:y/2,delay:a*f}},animate:{transform:`translate(0px, 0px)`,transition:{...Rt,duration:y/2,delay:s*f}},exit:{transform:`translate(0px, -150%)`,transition:{...Rt,duration:y/2,delay:c*f}}};return d(S.div,{variants:l,initial:w?!1:`initial`,animate:w?!1:`animate`,exit:`exit`,style:{display:`inline-block`},children:d(p,{style:{fontSize:`24px`,...r,color:o,marginBlockStart:`0px`,marginBlockEnd:`0px`,opacity:1},children:t})},e+n)})},n))})})},t)})})]})}var Lt,Rt,zt=e((()=>{_(),y(),ue(),k(),Lt=20,Rt={ease:[.11,.72,0,1]},It.displayName=`Staggered Cycle`,ne(It,{text:{type:G.String,title:`Text`,defaultValue:`DESIGNER, DEVELOPER`,description:`Divide the words with a comma (,) if you want to display them separately.`},speed:{type:G.Number,title:`Speed`,defaultValue:Lt/2,min:1,max:Lt},delay:{type:G.Number,title:`Delay`,defaultValue:1,min:0,max:10,unit:`s`},stagger:{title:`Stagger`,description:`The delay between each word.`,type:G.Number,defaultValue:.5,step:.1,min:0,max:1},font:{title:`Font`,type:G.Font,controls:`extended`},alignment:{type:G.Enum,displaySegmentedControl:!0,title:`Alignment`,defaultValue:`left`,options:[`left`,`center`,`right`],optionTitles:[`Left`,`Center`,`Right`]},userSelect:{title:`User Select`,type:G.Boolean,defaultValue:!1},color:{title:`Color`,type:G.Color,defaultValue:`#ffffff`},tag:{type:G.Enum,title:`Tag`,defaultValue:`p`,displaySegmentedControl:!0,segmentedControlDirection:`horizontal`,options:[`h1`,`h2`,`h3`,`p`],optionTitles:[`H1`,`H2`,`H3`,`P`]},loop:{title:`Loop`,type:G.Boolean,defaultValue:!0,description:`More components at [Framer University](https://frameruni.link/cc).`}})}));function Bt(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en=e((()=>{_(),ue(),k(),y(),rt(),Vt=B(ct),Ht=[`pzbnDBwPq`,`XhFppLi6G`,`tazXGxX9W`],Ut=`framer-VHZG1`,Wt={pzbnDBwPq:`framer-v-vlxrsn`,tazXGxX9W:`framer-v-11od0z3`,XhFppLi6G:`framer-v-es17xb`},Gt={delay:.1,duration:.6,ease:[.44,0,.56,1],type:`tween`},Kt=e=>typeof e==`object`&&e&&typeof e.src==`string`?e:typeof e==`string`?{src:e}:void 0,qt=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},Jt=S.create(a),Yt={"Variant 3":`tazXGxX9W`,Default:`pzbnDBwPq`,Video:`XhFppLi6G`},Xt=({height:e,id:t,logo:n,width:r,...i})=>({...i,SXjjKopWL:n??i.SXjjKopWL??{pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg 540w`},variant:Yt[i.variant]??i.variant??`pzbnDBwPq`}),Zt=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),Qt=be(f(function(e,t){let r=n(null),i=t??r,a=b(),{activeLocale:o,setLocale:s}=de();xe();let{style:c,className:l,layoutId:u,variant:f,SXjjKopWL:p,...m}=Xt(e),{baseVariant:h,classNames:g,clearLoadingGesture:_,gestureHandlers:v,gestureVariant:y,isLoading:x,setGestureState:C,setVariant:w,variants:T}=ae({cycleOrder:Ht,defaultVariant:`pzbnDBwPq`,ref:i,variant:f,variantClassNames:Wt}),E=Zt(e,T),D=I(Ut);return d(O,{id:u??a,children:d(Jt,{animate:T,initial:!1,children:d(qt,{value:Gt,children:d(S.div,{...m,...v,className:I(D,`framer-vlxrsn`,l,g),"data-framer-name":`Default`,layoutDependency:E,layoutId:`pzbnDBwPq`,ref:i,style:{borderBottomLeftRadius:10,borderBottomRightRadius:10,borderTopLeftRadius:10,borderTopRightRadius:10,...c},...Bt({tazXGxX9W:{"data-framer-name":`Variant 3`},XhFppLi6G:{"data-framer-name":`Video`}},h,y),children:d(S.div,{className:`framer-1jq1w35`,"data-framer-name":`Text`,layoutDependency:E,layoutId:`masVcJTNG`,children:d(W,{children:d(A,{className:`framer-5sg2vg-container`,"data-code-component-plugin-id":`84d4c1`,isAuthoredByUser:!0,layoutDependency:E,layoutId:`iEDDoSeMz-container`,nodeId:`iEDDoSeMz`,rendersWithMotion:!0,scopeId:`AawETByDZ`,children:d(ct,{altText:`Theme-aware image`,darkThemeColor:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(13, 13, 13))`,height:`100%`,id:`iEDDoSeMz`,image:Kt(p),layoutId:`iEDDoSeMz`,lightThemeColor:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(13, 13, 13))`,objectFit:`cover`,style:{height:`100%`,width:`100%`},width:`100%`,...Bt({XhFppLi6G:{darkThemeColor:`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(217, 217, 217))`,image:void 0,lightThemeColor:`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(217, 217, 217))`}},h,y)})})})})})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-VHZG1.framer-qvmqgf, .framer-VHZG1 .framer-qvmqgf { display: block; }`,`.framer-VHZG1.framer-vlxrsn { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 357px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 532px; will-change: var(--framer-will-change-override, transform); }`,`.framer-VHZG1 .framer-1jq1w35 { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 0px; justify-content: center; overflow: visible; padding: 0px; position: relative; user-select: none; width: 40%; z-index: 1; }`,`.framer-VHZG1 .framer-5sg2vg-container { aspect-ratio: 1.3522727272727273 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 378px); position: relative; width: 240%; }`,`.framer-VHZG1.framer-v-es17xb.framer-vlxrsn, .framer-VHZG1.framer-v-11od0z3.framer-vlxrsn { aspect-ratio: 1.4883720930232558 / 1; height: var(--framer-aspect-ratio-supported, 357px); }`],`framer-VHZG1`),$t=Qt,Qt.displayName=`Client Card 5`,Qt.defaultProps={height:357,width:532},ne(Qt,{variant:{options:[`pzbnDBwPq`,`XhFppLi6G`,`tazXGxX9W`],optionTitles:[`Default`,`Video`,`Variant 3`],title:`Variant`,type:G.Enum},SXjjKopWL:{__defaultAssetReference:`data:framer/asset-reference,C1YzixcAIU2aQpNYOJx8Z9DyEls.svg?originalFilename=client_groww.svg&width=540&height=540`,title:`Logo`,type:G.ResponsiveImage}}),ve(Qt,[{explicitInter:!0,fonts:[]},...Vt],{supportsExplicitInterCodegen:!0})}));function tn(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn=e((()=>{_(),ue(),k(),y(),Ke(),nn=B(Je),rn=j(Se),an=R(Je),on=[`XU7jB4EZ4`,`DtdJaL7go`,`GiWfKNN1a`],sn=`framer-SltxG`,cn={DtdJaL7go:`framer-v-wsd2pb`,GiWfKNN1a:`framer-v-n8zd9l`,XU7jB4EZ4:`framer-v-1nfhvue`},ln={delay:.1,duration:.6,ease:[.44,0,.56,1],type:`tween`},un=e=>typeof e==`object`&&e&&typeof e.src==`string`?e:typeof e==`string`?{src:e}:void 0,dn=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},fn=S.create(a),pn={"Variant 3":`GiWfKNN1a`,Default:`XU7jB4EZ4`,Video:`DtdJaL7go`},mn=({file:e,height:t,id:n,image:r,logo:i,width:a,...o})=>({...o,SXjjKopWL:i??o.SXjjKopWL??{alt:``,pixelHeight:87,pixelWidth:230,src:`/mirror-assets/framerusercontent.com/images/liDp6RqOmZpoiyriU2da9i9ZRNM__59bf1dd5d3.png`},variant:pn[o.variant]??o.variant??`XU7jB4EZ4`,vH_Dks4GI:e??o.vH_Dks4GI,VypX2yAlC:r??o.VypX2yAlC??{pixelHeight:1200,pixelWidth:1200,src:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200`,srcSet:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200 512w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=1024&width=1200&height=1200 1024w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?width=1200&height=1200 1200w`}}),hn=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),gn=be(f(function(e,t){let r=n(null),i=t??r,a=b(),{activeLocale:o,setLocale:s}=de(),c=xe(),{style:l,className:u,layoutId:f,variant:p,VypX2yAlC:m,SXjjKopWL:h,vH_Dks4GI:_,...v}=mn(e),{baseVariant:y,classNames:x,clearLoadingGesture:C,gestureHandlers:w,gestureVariant:T,isLoading:E,setGestureState:D,setVariant:k,variants:j}=ae({cycleOrder:on,defaultVariant:`XU7jB4EZ4`,ref:i,variant:p,variantClassNames:cn}),M=hn(e,j),N=I(sn),P=()=>y===`DtdJaL7go`,F=()=>y===`GiWfKNN1a`;return d(O,{id:f??a,children:d(fn,{animate:j,initial:!1,children:d(dn,{value:ln,children:g(S.div,{...v,...w,className:I(N,`framer-1nfhvue`,u,x),"data-framer-name":`Default`,layoutDependency:M,layoutId:`XU7jB4EZ4`,ref:i,style:{borderBottomLeftRadius:10,borderBottomRightRadius:10,borderTopLeftRadius:10,borderTopRightRadius:10,...l},...tn({DtdJaL7go:{"data-framer-name":`Video`},GiWfKNN1a:{"data-framer-name":`Variant 3`}},y,T),children:[P()&&d(W,{children:d(A,{className:`framer-198omiv-container`,isAuthoredByUser:!0,isModuleExternal:!0,layoutDependency:M,layoutId:`Nt8TafK1H-container`,nodeId:`Nt8TafK1H`,rendersWithMotion:!0,scopeId:`aKezh3Y2L`,children:d(Je,{backgroundColor:`rgba(0, 0, 0, 0)`,borderRadius:0,bottomLeftRadius:0,bottomRightRadius:0,controls:!1,height:`100%`,id:`Nt8TafK1H`,isMixedBorderRadius:!1,layoutId:`Nt8TafK1H`,loop:!0,muted:!0,objectFit:`cover`,playing:!0,posterEnabled:!0,srcFile:_,srcType:`Upload`,srcUrl:`https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,startTime:0,style:{height:`100%`,width:`100%`},topLeftRadius:0,topRightRadius:0,volume:25,width:`100%`})})}),F()&&d(rn,{__framer__adjustPosition:!1,__framer__offset:0,__framer__parallaxTransformEnabled:!0,__framer__speed:133,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:1200,pixelWidth:1200,...un(m),positionX:`center`,positionY:`center`},className:`framer-1syylxw`,draggable:`false`,layoutDependency:M,layoutId:`VGFCnoCRn`,style:{filter:`brightness(1)`,WebkitFilter:`brightness(1)`},...tn({GiWfKNN1a:{background:{alt:``,fit:`fill`,loading:L((c?.y||0)+0),pixelHeight:1200,pixelWidth:1200,sizes:c?.width||`100vw`,...un(m),positionX:`center`,positionY:`center`}}},y,T)}),d(S.div,{className:`framer-1038u56`,"data-framer-name":`Text`,layoutDependency:M,layoutId:`qIlvO7pbQ`,children:d(Se,{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-25)/2+0+0)+0+0),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 0.98)`,...un(h),positionX:`center`,positionY:`center`},className:`framer-1hwkc6h`,"data-framer-name":`675d4cbc10e6dcb01229787c Cairo Logo Black 2`,fitImageDimension:`height`,layoutDependency:M,layoutId:`b7RVpFQjB`,...tn({GiWfKNN1a:{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-25)/2+0+0)+0+0),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 0.4)`,...un(h),positionX:`center`,positionY:`center`}}},y,T)})})]})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-SltxG.framer-kavdh8, .framer-SltxG .framer-kavdh8 { display: block; }`,`.framer-SltxG.framer-1nfhvue { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 215px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 320px; will-change: var(--framer-will-change-override, transform); }`,`.framer-SltxG .framer-198omiv-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,`.framer-SltxG .framer-1syylxw { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,`.framer-SltxG .framer-1038u56 { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; user-select: none; width: 40%; z-index: 1; }`,`.framer-SltxG .framer-1hwkc6h { flex: none; height: auto; overflow: visible; position: relative; width: 245%; }`,`.framer-SltxG.framer-v-n8zd9l .framer-1hwkc6h { width: 100%; }`],`framer-SltxG`),_n=gn,gn.displayName=`Client Card 6`,gn.defaultProps={height:215,width:320},ne(gn,{variant:{options:[`XU7jB4EZ4`,`DtdJaL7go`,`GiWfKNN1a`],optionTitles:[`Default`,`Video`,`Variant 3`],title:`Variant`,type:G.Enum},VypX2yAlC:{__defaultAssetReference:`data:framer/asset-reference,LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?originalFilename=418b82bd-5063-4a2a-8c5a-5fb14b62764b.jpeg&preferredSize=auto`,title:`Image`,type:G.ResponsiveImage},SXjjKopWL:{__defaultAssetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`,__vekterDefault:{alt:``,assetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`},title:`Logo`,type:G.ResponsiveImage},vH_Dks4GI:an?.srcFile&&{...an.srcFile,__defaultAssetReference:``,description:void 0,hidden:void 0,title:`File`}}),ve(gn,[{explicitInter:!0,fonts:[]},...nn],{supportsExplicitInterCodegen:!0})}));function yn(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn=e((()=>{_(),ue(),k(),y(),Ke(),bn=B(Je),xn=R(Je),Sn=[`Xg5WLC8KZ`,`ZI9DC5Q6A`,`BoQ8ae4yg`],Cn=`framer-MKDfZ`,wn={BoQ8ae4yg:`framer-v-wv5hhf`,Xg5WLC8KZ:`framer-v-1889wv0`,ZI9DC5Q6A:`framer-v-q1pe3l`},Tn={delay:.1,duration:.6,ease:[.44,0,.56,1],type:`tween`},En=e=>typeof e==`object`&&e&&typeof e.src==`string`?e:typeof e==`string`?{src:e}:void 0,Dn=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},On=S.create(a),kn={"Variant 3":`BoQ8ae4yg`,Default:`Xg5WLC8KZ`,Video:`ZI9DC5Q6A`},An=({file:e,height:t,id:n,image:r,logo:i,width:a,...o})=>({...o,SXjjKopWL:i??o.SXjjKopWL??{alt:``,pixelHeight:87,pixelWidth:230,src:`/mirror-assets/framerusercontent.com/images/liDp6RqOmZpoiyriU2da9i9ZRNM__59bf1dd5d3.png`},variant:kn[o.variant]??o.variant??`Xg5WLC8KZ`,vH_Dks4GI:e??o.vH_Dks4GI,VypX2yAlC:r??o.VypX2yAlC??{pixelHeight:1200,pixelWidth:1200,src:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200`,srcSet:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200 512w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=1024&width=1200&height=1200 1024w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?width=1200&height=1200 1200w`}}),jn=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),Mn=be(f(function(e,t){let r=n(null),i=t??r,a=b(),{activeLocale:o,setLocale:s}=de(),c=xe(),{style:l,className:u,layoutId:f,variant:p,VypX2yAlC:m,SXjjKopWL:h,vH_Dks4GI:_,...v}=An(e),{baseVariant:y,classNames:x,clearLoadingGesture:C,gestureHandlers:w,gestureVariant:T,isLoading:E,setGestureState:D,setVariant:k,variants:j}=ae({cycleOrder:Sn,defaultVariant:`Xg5WLC8KZ`,ref:i,variant:p,variantClassNames:wn}),M=jn(e,j),N=I(Cn),P=()=>y===`ZI9DC5Q6A`,F=()=>y===`BoQ8ae4yg`;return d(O,{id:f??a,children:d(On,{animate:j,initial:!1,children:d(Dn,{value:Tn,children:g(S.div,{...v,...w,className:I(N,`framer-1889wv0`,u,x),"data-framer-name":`Default`,layoutDependency:M,layoutId:`Xg5WLC8KZ`,ref:i,style:{borderBottomLeftRadius:10,borderBottomRightRadius:10,borderTopLeftRadius:10,borderTopRightRadius:10,...l},...yn({BoQ8ae4yg:{"data-framer-name":`Variant 3`},ZI9DC5Q6A:{"data-framer-name":`Video`}},y,T),children:[P()&&d(W,{children:d(A,{className:`framer-4t1dpy-container`,isAuthoredByUser:!0,isModuleExternal:!0,layoutDependency:M,layoutId:`Hw9td2147-container`,nodeId:`Hw9td2147`,rendersWithMotion:!0,scopeId:`COJABFloN`,children:d(Je,{backgroundColor:`rgba(0, 0, 0, 0)`,borderRadius:0,bottomLeftRadius:0,bottomRightRadius:0,controls:!1,height:`100%`,id:`Hw9td2147`,isMixedBorderRadius:!1,layoutId:`Hw9td2147`,loop:!0,muted:!0,objectFit:`cover`,playing:!0,posterEnabled:!0,srcFile:_,srcType:`Upload`,srcUrl:`https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,startTime:0,style:{height:`100%`,width:`100%`},topLeftRadius:0,topRightRadius:0,volume:25,width:`100%`})})}),F()&&d(Se,{background:{alt:``,fit:`fill`,pixelHeight:1200,pixelWidth:1200,...En(m),positionX:`center`,positionY:`center`},className:`framer-ofq7hn`,draggable:`false`,layoutDependency:M,layoutId:`sGEqRmWIk`,style:{filter:`brightness(1)`,WebkitFilter:`brightness(1)`},...yn({BoQ8ae4yg:{background:{alt:``,fit:`fill`,loading:L((c?.y||0)+0),pixelHeight:1200,pixelWidth:1200,sizes:c?.width||`100vw`,...En(m),positionX:`center`,positionY:`center`}}},y,T)}),d(S.div,{className:`framer-1evxil0`,"data-framer-name":`Text`,layoutDependency:M,layoutId:`Ho7ucUFag`,children:d(Se,{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-25)/2+0+0)+0+0),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 1.25)`,...En(h),positionX:`center`,positionY:`center`},className:`framer-nt9kfp`,"data-framer-name":`675d4cbc10e6dcb01229787c Cairo Logo Black 2`,fitImageDimension:`height`,layoutDependency:M,layoutId:`LHWQNCzj0`,...yn({BoQ8ae4yg:{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-25)/2+0+0)+0+0),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} / 2)`,...En(h),positionX:`center`,positionY:`center`}},ZI9DC5Q6A:{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-25)/2+0+0)+0+0),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 1)`,...En(h),positionX:`center`,positionY:`center`}}},y,T)})})]})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-MKDfZ.framer-sby2mo, .framer-MKDfZ .framer-sby2mo { display: block; }`,`.framer-MKDfZ.framer-1889wv0 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 215px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 320px; will-change: var(--framer-will-change-override, transform); }`,`.framer-MKDfZ .framer-4t1dpy-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,`.framer-MKDfZ .framer-ofq7hn { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,`.framer-MKDfZ .framer-1evxil0 { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; user-select: none; width: 50%; z-index: 1; }`,`.framer-MKDfZ .framer-nt9kfp { flex: none; height: auto; overflow: visible; position: relative; width: 250%; }`,`.framer-MKDfZ.framer-v-q1pe3l .framer-1evxil0 { width: 40%; }`,`.framer-MKDfZ.framer-v-wv5hhf .framer-nt9kfp { width: 100%; }`],`framer-MKDfZ`),Nn=Mn,Mn.displayName=`Client Card 3`,Mn.defaultProps={height:215,width:320},ne(Mn,{variant:{options:[`Xg5WLC8KZ`,`ZI9DC5Q6A`,`BoQ8ae4yg`],optionTitles:[`Default`,`Video`,`Variant 3`],title:`Variant`,type:G.Enum},VypX2yAlC:{__defaultAssetReference:`data:framer/asset-reference,LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?originalFilename=418b82bd-5063-4a2a-8c5a-5fb14b62764b.jpeg&preferredSize=auto`,title:`Image`,type:G.ResponsiveImage},SXjjKopWL:{__defaultAssetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`,__vekterDefault:{alt:``,assetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`},title:`Logo`,type:G.ResponsiveImage},vH_Dks4GI:xn?.srcFile&&{...xn.srcFile,__defaultAssetReference:``,description:void 0,hidden:void 0,title:`File`}}),ve(Mn,[{explicitInter:!0,fonts:[]},...bn],{supportsExplicitInterCodegen:!0})}));function Fn(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn=e((()=>{_(),ue(),k(),y(),Xe(),vt(),In=B(Ze),Ln=R(Ze),Rn={c2TxawLWq:{hover:!0},fXYPriPjb:{hover:!0},Gb2BLvYEa:{hover:!0},K6okXtnEX:{hover:!0},PFJTTsN0p:{hover:!0},s2OFCNYyX:{hover:!0},SOCBxS6bJ:{hover:!0},Y8TUleOK2:{hover:!0},Zl91MPuCj:{hover:!0}},zn=[`Y8TUleOK2`,`KanFvzW9o`,`btCsNWo1p`,`K6okXtnEX`,`SOCBxS6bJ`,`Zl91MPuCj`,`c2TxawLWq`,`s2OFCNYyX`,`Gb2BLvYEa`,`PFJTTsN0p`,`fXYPriPjb`],Bn=`framer-kI4LS`,Vn={btCsNWo1p:`framer-v-1gi5t5l`,c2TxawLWq:`framer-v-1bc6a5a`,fXYPriPjb:`framer-v-xj88wl`,Gb2BLvYEa:`framer-v-13jmb8t`,K6okXtnEX:`framer-v-qdonlp`,KanFvzW9o:`framer-v-2sic1k`,PFJTTsN0p:`framer-v-wxvts`,s2OFCNYyX:`framer-v-2nayas`,SOCBxS6bJ:`framer-v-1jubaj0`,Y8TUleOK2:`framer-v-1v096ay`,Zl91MPuCj:`framer-v-1j0naan`},Hn={damping:60,delay:0,mass:1,stiffness:500,type:`spring`},Un={effect:{opacity:.001,rotate:0,scale:1.2,skewX:0,skewY:0,x:0,y:10},repeat:!1,startDelay:0,threshold:0,tokenization:`character`,transition:{delay:.05,duration:.3,ease:[.44,0,.56,1],type:`tween`},trigger:`onInView`,type:`appear`},Wn=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},Gn=S.create(a),Kn={"Desktop - New Tab":`s2OFCNYyX`,"Desktop-White New Tab":`SOCBxS6bJ`,"Link- White":`Zl91MPuCj`,"Link-Default":`fXYPriPjb`,"Mobile - New Tab":`PFJTTsN0p`,"Mobile-White New Tab":`c2TxawLWq`,"Tablet - New Tab":`Gb2BLvYEa`,Desktop:`Y8TUleOK2`,LINK:`K6okXtnEX`,Mobile:`btCsNWo1p`,Tablet:`KanFvzW9o`},qn=({color:e,height:t,icon:n,id:r,link:i,newTab:a,title:o,titleHover:s,width:c,...l})=>({...l,avVFjwr_8:o??l.avVFjwr_8??`WORK`,eqkivNDgL:e??l.eqkivNDgL??`var(--token-633663d4-6135-4d2d-a328-8707c8a7d2dc, rgb(255, 60, 0))`,JuK7M5nzE:i??l.JuK7M5nzE,NcibIrZBg:n??l.NcibIrZBg??`ArrowRight`,uKTtRpbhS:a??l.uKTtRpbhS,variant:Kn[l.variant]??l.variant??`Y8TUleOK2`,VNczDV5_T:s??l.VNczDV5_T??`WORK`}),Jn=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),Yn=be(f(function(e,t){let r=n(null),i=t??r,o=b(),{activeLocale:s,setLocale:c}=de();xe();let{style:l,className:u,layoutId:f,variant:p,avVFjwr_8:m,JuK7M5nzE:h,NcibIrZBg:_,VNczDV5_T:v,eqkivNDgL:y,uKTtRpbhS:x,...C}=qn(e),{baseVariant:w,classNames:T,clearLoadingGesture:E,gestureHandlers:D,gestureVariant:k,isLoading:j,setGestureState:M,setVariant:N,variants:P}=ae({cycleOrder:zn,defaultVariant:`Y8TUleOK2`,enabledGestures:Rn,ref:i,variant:p,variantClassNames:Vn}),F=Jn(e,P),ee=I(Bn,xt),te=()=>![`KanFvzW9o`,`btCsNWo1p`].includes(w),L=()=>!([`SOCBxS6bJ-hover`,`c2TxawLWq-hover`].includes(k)||[`SOCBxS6bJ`,`c2TxawLWq`].includes(w));return d(O,{id:f??o,children:d(Gn,{animate:P,initial:!1,children:d(Wn,{value:Hn,children:d(Ee,{href:h,motionChild:!0,nodeId:`Y8TUleOK2`,openInNewTab:x,scopeId:`fE9vPATsO`,smoothScroll:!0,...Fn({c2TxawLWq:{openInNewTab:!0},fXYPriPjb:{openInNewTab:!1},Gb2BLvYEa:{openInNewTab:!0},K6okXtnEX:{openInNewTab:!0},PFJTTsN0p:{openInNewTab:!0},s2OFCNYyX:{openInNewTab:!0},SOCBxS6bJ:{openInNewTab:!0},Zl91MPuCj:{openInNewTab:!0}},w,k),children:g(S.a,{...C,...D,className:`${I(ee,`framer-1v096ay`,u,T)} framer-poiihi`,"data-framer-name":`Desktop`,layoutDependency:F,layoutId:`Y8TUleOK2`,ref:i,style:{...l},...Fn({"c2TxawLWq-hover":{"data-framer-name":void 0},"fXYPriPjb-hover":{"data-framer-name":void 0},"Gb2BLvYEa-hover":{"data-framer-name":void 0},"K6okXtnEX-hover":{"data-framer-name":void 0},"PFJTTsN0p-hover":{"data-framer-name":void 0},"s2OFCNYyX-hover":{"data-framer-name":void 0},"SOCBxS6bJ-hover":{"data-framer-name":void 0},"Y8TUleOK2-hover":{"data-framer-name":void 0},"Zl91MPuCj-hover":{"data-framer-name":void 0},btCsNWo1p:{"data-framer-name":`Mobile`},c2TxawLWq:{"data-framer-name":`Mobile-White New Tab`},fXYPriPjb:{"data-framer-name":`Link-Default`},Gb2BLvYEa:{"data-framer-name":`Tablet - New Tab`},K6okXtnEX:{"data-framer-name":`LINK`},KanFvzW9o:{"data-framer-name":`Tablet`},PFJTTsN0p:{"data-framer-name":`Mobile - New Tab`},s2OFCNYyX:{"data-framer-name":`Desktop - New Tab`},SOCBxS6bJ:{"data-framer-name":`Desktop-White New Tab`},Zl91MPuCj:{"data-framer-name":`Link- White`}},w,k),children:[te()&&d(S.div,{className:`framer-1xydhb5`,layoutDependency:F,layoutId:`iRc4P4VkI`,style:{backgroundColor:y,opacity:1},variants:{"c2TxawLWq-hover":{opacity:1},"K6okXtnEX-hover":{opacity:1},"SOCBxS6bJ-hover":{opacity:1},"Y8TUleOK2-hover":{opacity:1},c2TxawLWq:{opacity:0},fXYPriPjb:{opacity:1},Gb2BLvYEa:{opacity:1},PFJTTsN0p:{opacity:1},s2OFCNYyX:{opacity:1},SOCBxS6bJ:{opacity:0},Zl91MPuCj:{opacity:1}}}),L()&&d(W,{children:d(A,{className:`framer-lfov1z-container`,isAuthoredByUser:!0,isModuleExternal:!0,layoutDependency:F,layoutId:`tn3CAgGiL-container`,nodeId:`tn3CAgGiL`,rendersWithMotion:!0,scopeId:`fE9vPATsO`,style:{rotate:90},variants:{"fXYPriPjb-hover":{rotate:0},"Gb2BLvYEa-hover":{rotate:0},"K6okXtnEX-hover":{rotate:0},"PFJTTsN0p-hover":{rotate:0},"s2OFCNYyX-hover":{rotate:0},"Y8TUleOK2-hover":{rotate:0},"Zl91MPuCj-hover":{rotate:0},btCsNWo1p:{rotate:0},KanFvzW9o:{rotate:0}},children:d(Ze,{color:y,height:`100%`,iconSearch:`House`,iconSelection:_,id:`tn3CAgGiL`,layoutId:`tn3CAgGiL`,mirrored:!1,selectByList:!0,style:{height:`100%`,width:`100%`},weight:`regular`,width:`100%`,...Fn({"fXYPriPjb-hover":{color:`var(--token-dd3bc34b-f5c1-47d1-a245-8a68554e705e, rgb(0, 0, 0))`},"Gb2BLvYEa-hover":{color:`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"K6okXtnEX-hover":{color:`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"PFJTTsN0p-hover":{color:`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"s2OFCNYyX-hover":{color:`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"Y8TUleOK2-hover":{color:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`},"Zl91MPuCj-hover":{color:`var(--token-dd3bc34b-f5c1-47d1-a245-8a68554e705e, rgb(0, 0, 0))`},fXYPriPjb:{iconSelection:`ArrowUpRight`},K6okXtnEX:{iconSelection:`ArrowUpRight`},PFJTTsN0p:{color:`var(--token-633663d4-6135-4d2d-a328-8707c8a7d2dc, rgb(255, 60, 0))`},Zl91MPuCj:{iconSelection:`ArrowUpRight`}},w,k)})})}),d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247)))`},children:`WORK`})}),className:`framer-fjvqcy`,effect:Un,fonts:[`Inter`],layoutDependency:F,layoutId:`m7x_RVwSe`,style:{"--extracted-1of0zx5":`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`,"--framer-link-text-color":`rgb(0, 153, 255)`,"--framer-link-text-decoration":`underline`},text:m,variants:{"c2TxawLWq-hover":{"--extracted-1of0zx5":`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`},"fXYPriPjb-hover":{"--extracted-1of0zx5":`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`},"Gb2BLvYEa-hover":{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"K6okXtnEX-hover":{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"PFJTTsN0p-hover":{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"s2OFCNYyX-hover":{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},"SOCBxS6bJ-hover":{"--extracted-1of0zx5":`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`},"Zl91MPuCj-hover":{"--extracted-1of0zx5":`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`},c2TxawLWq:{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},fXYPriPjb:{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},SOCBxS6bJ:{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`},Zl91MPuCj:{"--extracted-1of0zx5":`var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255))`}},verticalAlignment:`top`,withExternalLayout:!0,...Fn({"c2TxawLWq-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247)))`},children:`WORK`})})},"fXYPriPjb-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247)))`},children:`WORK`})})},"Gb2BLvYEa-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})}),text:v},"K6okXtnEX-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})})},"PFJTTsN0p-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})}),text:v},"s2OFCNYyX-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})}),text:v},"SOCBxS6bJ-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247)))`},children:`WORK`})})},"Zl91MPuCj-hover":{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247)))`},children:`WORK`})})},btCsNWo1p:{children:d(a,{children:d(S.h2,{style:{"--font-selector":`RlI7SW50ZXJEaXNwbGF5`,"--framer-font-family":`"Inter Display", "Inter Display Placeholder", sans-serif`,"--framer-font-size":`42px`,"--framer-text-color":`var(--extracted-1of0zx5, var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247)))`},children:`WORK`})}),fonts:[`FR;InterDisplay`]},c2TxawLWq:{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})})},fXYPriPjb:{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})})},KanFvzW9o:{children:d(a,{children:d(S.h2,{style:{"--font-selector":`RlI7SW50ZXJEaXNwbGF5`,"--framer-font-family":`"Inter Display", "Inter Display Placeholder", sans-serif`,"--framer-font-size":`50px`,"--framer-text-color":`var(--extracted-1of0zx5, var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247)))`},children:`WORK`})}),fonts:[`FR;InterDisplay`]},SOCBxS6bJ:{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})})},Zl91MPuCj:{children:d(a,{children:d(S.h2,{className:`framer-styles-preset-9coj1e`,"data-styles-preset":`KBHJuVDfj`,style:{"--framer-text-color":`var(--extracted-1of0zx5, var(--token-51170b41-dbf0-44c9-9f71-6387b73e409d, rgb(255, 255, 255)))`},children:`WORK`})})}},w,k)})]})})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-kI4LS.framer-poiihi, .framer-kI4LS .framer-poiihi { display: block; }`,`.framer-kI4LS.framer-1v096ay { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 72px; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: 522px; }`,`.framer-kI4LS .framer-1xydhb5 { bottom: 0px; flex: none; left: -1px; overflow: visible; position: absolute; top: 0px; width: 1px; z-index: 1; }`,`.framer-kI4LS .framer-lfov1z-container { flex: none; height: 48px; position: absolute; right: -48px; top: -48px; width: 48px; z-index: 1; }`,`.framer-kI4LS .framer-fjvqcy { flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 1; }`,`.framer-kI4LS.framer-v-2sic1k.framer-1v096ay { cursor: unset; gap: unset; height: min-content; justify-content: space-between; }`,`.framer-kI4LS.framer-v-2sic1k .framer-lfov1z-container { order: 2; position: relative; right: unset; top: unset; }`,`.framer-kI4LS.framer-v-2sic1k .framer-fjvqcy, .framer-kI4LS.framer-v-1gi5t5l .framer-fjvqcy { order: 0; }`,`.framer-kI4LS.framer-v-1gi5t5l.framer-1v096ay { cursor: unset; gap: unset; height: min-content; justify-content: space-between; width: 437px; }`,`.framer-kI4LS.framer-v-1gi5t5l .framer-lfov1z-container { height: 30px; order: 2; position: relative; right: unset; top: unset; width: 30px; }`,`.framer-kI4LS.framer-v-qdonlp.framer-1v096ay, .framer-kI4LS.framer-v-1j0naan.framer-1v096ay, .framer-kI4LS.framer-v-xj88wl.framer-1v096ay { height: 14px; width: 80px; }`,`.framer-kI4LS.framer-v-qdonlp .framer-lfov1z-container, .framer-kI4LS.framer-v-1j0naan .framer-lfov1z-container, .framer-kI4LS.framer-v-xj88wl .framer-lfov1z-container { height: 14px; right: -14px; top: -14px; width: 14px; }`,`.framer-kI4LS.framer-v-1jubaj0.framer-1v096ay { height: 42px; overflow: visible; }`,`.framer-kI4LS.framer-v-1bc6a5a.framer-1v096ay { height: 20px; overflow: visible; width: 240px; }`,`.framer-kI4LS.framer-v-13jmb8t.framer-1v096ay { height: 48px; }`,`.framer-kI4LS.framer-v-wxvts.framer-1v096ay { height: 42px; width: 272px; }`,`.framer-kI4LS.framer-v-1v096ay.hover .framer-1xydhb5, .framer-kI4LS.framer-v-qdonlp.hover .framer-1xydhb5, .framer-kI4LS.framer-v-1jubaj0.hover .framer-1xydhb5, .framer-kI4LS.framer-v-1j0naan.hover .framer-1xydhb5, .framer-kI4LS.framer-v-1bc6a5a.hover .framer-1xydhb5, .framer-kI4LS.framer-v-2nayas.hover .framer-1xydhb5, .framer-kI4LS.framer-v-13jmb8t.hover .framer-1xydhb5, .framer-kI4LS.framer-v-wxvts.hover .framer-1xydhb5, .framer-kI4LS.framer-v-xj88wl.hover .framer-1xydhb5 { left: 0px; right: 0px; width: unset; }`,`.framer-kI4LS.framer-v-1v096ay.hover .framer-lfov1z-container { right: 24px; top: calc(50.649350649350666% - 48px / 2); }`,`.framer-kI4LS.framer-v-qdonlp.hover .framer-lfov1z-container { right: 0px; top: 0px; }`,`.framer-kI4LS.framer-v-1jubaj0.hover.framer-1v096ay { overflow: hidden; }`,`.framer-kI4LS.framer-v-1j0naan.hover .framer-lfov1z-container, .framer-kI4LS.framer-v-xj88wl.hover .framer-lfov1z-container { right: 0px; top: calc(50.00000000000002% - 14px / 2); }`,`.framer-kI4LS.framer-v-2nayas.hover .framer-lfov1z-container { right: 24px; top: calc(50.00000000000002% - 48px / 2); }`,`.framer-kI4LS.framer-v-13jmb8t.hover .framer-lfov1z-container, .framer-kI4LS.framer-v-wxvts.hover .framer-lfov1z-container { height: 24px; right: 24px; top: calc(50.00000000000002% - 24px / 2); width: 24px; }`,...yt],`framer-kI4LS`),Xn=Yn,Yn.displayName=`Menu Link 5`,Yn.defaultProps={height:72,width:522},ne(Yn,{variant:{options:[`Y8TUleOK2`,`KanFvzW9o`,`btCsNWo1p`,`K6okXtnEX`,`SOCBxS6bJ`,`Zl91MPuCj`,`c2TxawLWq`,`s2OFCNYyX`,`Gb2BLvYEa`,`PFJTTsN0p`,`fXYPriPjb`],optionTitles:[`Desktop`,`Tablet`,`Mobile`,`LINK`,`Desktop-White New Tab`,`Link- White`,`Mobile-White New Tab`,`Desktop - New Tab`,`Tablet - New Tab`,`Mobile - New Tab`,`Link-Default`],title:`Variant`,type:G.Enum},avVFjwr_8:{defaultValue:`WORK`,displayTextArea:!1,title:`Title`,type:G.String},JuK7M5nzE:{title:`Link`,type:G.Link},NcibIrZBg:Ln?.iconSelection&&{...Ln.iconSelection,defaultValue:`ArrowRight`,description:void 0,hidden:void 0,title:`Icon`},VNczDV5_T:{defaultValue:`WORK`,displayTextArea:!1,title:`Title Hover`,type:G.String},eqkivNDgL:{defaultValue:`var(--token-633663d4-6135-4d2d-a328-8707c8a7d2dc, rgb(255, 60, 0)) /* {"name":"Orange50"} */`,title:`Color`,type:G.Color},uKTtRpbhS:{defaultValue:!1,title:`New Tab`,type:G.Boolean}}),ve(Yn,[{explicitInter:!0,fonts:[{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`/mirror-assets/framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`/mirror-assets/framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+1F00-1FFF`,url:`/mirror-assets/framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0370-03FF`,url:`/mirror-assets/framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`/mirror-assets/framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`/mirror-assets/framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`/mirror-assets/framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`/mirror-assets/framerusercontent.com/assets/2uIBiALfCHVpWbHqRMZutfT7giU.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`/mirror-assets/framerusercontent.com/assets/Zwfz6xbVe5pmcWRJRgBDHnMkOkI.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+1F00-1FFF`,url:`/mirror-assets/framerusercontent.com/assets/U9LaDDmbRhzX3sB8g8glTy5feTE.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0370-03FF`,url:`/mirror-assets/framerusercontent.com/assets/tVew2LzXJ1t7QfxP1gdTIdj2o0g.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`/mirror-assets/framerusercontent.com/assets/DF7bjCRmStYPqSb945lAlMfCCVQ.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`/mirror-assets/framerusercontent.com/assets/bHYNJqzTyl2lqvmMiRRS6Y16Es.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`/mirror-assets/framerusercontent.com/assets/vebZUMjGyKkYsfcY73iwWTzLNag.woff2`,weight:`400`}]},...In,...V(bt)],{supportsExplicitInterCodegen:!0})}));function Qn(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,r=4294967295*Math.random()|0;return(ss[255&e]+ss[e>>8&255]+ss[e>>16&255]+ss[e>>24&255]+`-`+ss[255&t]+ss[t>>8&255]+`-`+ss[t>>16&15|64]+ss[t>>24&255]+`-`+ss[63&n|128]+ss[n>>8&255]+`-`+ss[n>>16&255]+ss[n>>24&255]+ss[255&r]+ss[r>>8&255]+ss[r>>16&255]+ss[r>>24&255]).toLowerCase()}function q(e,t,n){return Math.max(t,Math.min(n,e))}function $n(e,t,n){return(1-n)*e+n*t}function er(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function tr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error(`Invalid component type.`)}}function nr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ir(){let e=rr(`canvas`);return e.style.display=`block`,e}function ar(e){e in fs||(fs[e]=!0)}function or(){let e={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(e,t,n){return!1!==this.enabled&&t!==n&&t&&n?(this.spaces[t].transfer===qo&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===qo&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b)),e):e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Uo?Ko:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Go]:{primaries:t,whitePoint:r,transfer:Ko,toXYZ:ps,fromXYZ:ms,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Wo},outputColorSpaceConfig:{drawingBufferColorSpace:Wo}},[Wo]:{primaries:t,whitePoint:r,transfer:qo,toXYZ:ps,fromXYZ:ms,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Wo}}}),e}function sr(e){return e<.04045?.0773993808*e:(.9478672986*e+.0521327014)**2.4}function cr(e){return e<.0031308?12.92*e:1.055*e**.41666-.055}function lr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_s.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:{}}function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Us.fromArray(e,a);let o=i.x*Math.abs(Us.x)+i.y*Math.abs(Us.y)+i.z*Math.abs(Us.z),s=t.dot(Us),c=n.dot(Us),l=r.dot(Us);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}function dr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+6*(t-e)*(2/3-n):e}function fr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_l),e.getVertexPosition(c,vl),e.getVertexPosition(l,yl);let u=function(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Cl.copy(s),Cl.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Cl);return l<n.near||l>n.far?null:{distance:l,point:Cl.clone(),object:e}}(e,t,n,r,_l,vl,yl,Sl);if(u){let e=new Y;Uc.getBarycoord(Sl,_l,vl,yl,e),i&&(u.uv=Uc.getInterpolatedAttribute(i,s,c,l,e,new us)),a&&(u.uv1=Uc.getInterpolatedAttribute(a,s,c,l,e,new us)),o&&(u.normal=Uc.getInterpolatedAttribute(o,s,c,l,e,new Y),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Y,materialIndex:0};Uc.getNormal(_l,vl,yl,t.normal),u.face=t,u.barycoord=e}return u}function pr(e){let t={};for(let n in e)for(let r in t[n]={},e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?t[n][r]=null:t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}return t}function mr(e){let t={};for(let n=0;n<e.length;n++){let r=pr(e[n]);for(let e in r)t[e]=r[e]}return t}function hr(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:!0===t.isXRRenderTarget?t.texture.colorSpace:hs.workingColorSpace}function gr(){return performance.now()}function _r(e,t,n,r){let i=function(e){switch(e){case qa:case Ja:return{byteLength:1,components:1};case Xa:case Ya:case eo:return{byteLength:2,components:1};case to:case no:return{byteLength:2,components:4};case Qa:case Za:case $a:return{byteLength:4,components:1};case io:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case 1021:case 1024:return e*t;case 1025:return e*t*2;case 1028:case co:return e*t/i.components*i.byteLength;case 1030:case lo:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case ao:case uo:return e*t*4/i.components*i.byteLength;case fo:case po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mo:case ho:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _o:case yo:return Math.max(e,16)*Math.max(t,8)/4;case go:case vo:return Math.max(e,8)*Math.max(t,8)/2;case bo:case xo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case So:case Co:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Ro:case zo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case Bo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Vo:case Ho:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vr(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){!0!==t&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yr(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);s=e.UNSIGNED_BYTE}return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}function br(e,t,n,r,i,a,o){let s=new qc(0),c,l,u=!0===a?0:1,d=null,f=0,p=null;function m(e){let r=!0===e.isScene?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(cu,hr(e)),r.buffers.color.setClear(cu.r,cu.g,cu.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),u=t,h(s,u)},getClearAlpha:function(){return u},setClearAlpha:function(e){u=e,h(s,u)},render:function(t){let n=!1,i=m(t);i===null?h(s,u):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===La)?(l===void 0&&(l=new wl(new Tl(1,1,1),new Dl({name:`BackgroundCubeMaterial`,uniforms:pr(su.backgroundCube.uniforms),vertexShader:su.backgroundCube.vertexShader,fragmentShader:su.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,`envMap`,{get:function(){return this.uniforms.envMap.value}}),i.update(l)),lu.copy(n.backgroundRotation),lu.x*=-1,lu.y*=-1,lu.z*=-1,r.isCubeTexture&&!1===r.isRenderTargetTexture&&(lu.y*=-1,lu.z*=-1),l.material.uniforms.envMap.value=r,l.material.uniforms.flipEnvMap.value=r.isCubeTexture&&!1===r.isRenderTargetTexture?-1:1,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(uu.makeRotationFromEuler(lu)),l.material.toneMapped=hs.getTransfer(r.colorSpace)!==qo,d===r&&f===r.version&&p===e.toneMapping||(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):r&&r.isTexture&&(c===void 0&&(c=new wl(new Yl(2,2),new Dl({name:`BackgroundMaterial`,uniforms:pr(su.background.uniforms),vertexShader:su.background.vertexShader,fragmentShader:su.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,`map`,{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=r,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hs.getTransfer(r.colorSpace)!==qo,!0===r.matrixAutoUpdate&&r.updateMatrix(),c.material.uniforms.uvTransform.value.copy(r.matrix),d===r&&f===r.version&&p===e.toneMapping||(c.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function xr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){!0===s?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i){let a=!0===i.wireframe,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=l(e.createVertexArray()),s[a]=c),c}(h,c,i);a!==v&&(a=v,s(a.object)),_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g),_&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===Za;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){for(let e in h(),r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Sr(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Cr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(o=s);let c=!0===n.logarithmicDepthBuffer,l=!0===n.reverseDepthBuffer&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(!0===t.has(`EXT_texture_filter_anisotropic`)){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===ao||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===eo&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==qa&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==$a&&!i)},precision:o,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function wr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Wl,s=new J,c={value:null,needsUpdate:!1};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,!0!==i||l===null){let t=r+4*a,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):function(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}();else{let e=a?0:r,t=4*e,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}}}function Tr(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=Fa:t===304&&(e.mapping=Ia),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Il(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}function Er(e,t,n){let r=new ws(e,t,n);return r.texture.mapping=La,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Dr(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Or(){return new Dl({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function kr(){return new Dl({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ar(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jr(e){let t=new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===Fa||a===Ia;if(o||s){let a=t.get(i),c=a===void 0?0:a.texture.pmremVersion;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return n===null&&(n=new Cu(e)),a=o?n.fromEquirectangular(i,a):n.fromCubemap(i,a),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),a.texture;if(a!==void 0)return a.texture;{let c=i.image;return o&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(n===null&&(n=new Cu(e)),a=o?n.fromEquirectangular(i):n.fromCubemap(i),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),i.addEventListener(`dispose`,r),a.texture):null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Mr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ar(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Nr(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;for(let e in s.index!==null&&t.remove(s.index),s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),!0===s.isInstancedBufferGeometry&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{if(i===void 0)return;{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}}let s=new(nr(n)?rl:nl)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return!0===i[t.id]||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function Pr(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Fr(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,r,i){switch(t.calls++,r){case e.TRIANGLES:t.triangles+=n/3*i;break;case e.LINES:t.lines+=n/2*i;break;case e.LINE_STRIP:t.lines+=i*(n-1);break;case e.LINE_LOOP:t.lines+=i*n;break;case e.POINTS:t.points+=i*n}}}}function Ir(e,t,n){let r=new WeakMap,i=new Ss;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;!0===e&&(f=1),!0===n&&(f=2),!0===a&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ts(h,p,m,u);g.type=$a,g.needsUpdate=!0;let _=4*f;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;!0===e&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),!0===n&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),!0===a&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new us(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(!0===a.isInstancedMesh&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Lr(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(!1===o.hasEventListener(`dispose`,a)&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}function Rr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ku[i];if(a===void 0&&(a=new Float32Array(i),ku[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Br(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vr(e,t){let n=Au[t];n===void 0&&(n=new Int32Array(t),Au[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Hr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ur(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zr(n,t))return;e.uniform2fv(this.addr,t),Br(n,t)}}function Wr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zr(n,t))return;e.uniform3fv(this.addr,t),Br(n,t)}}function Gr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zr(n,t))return;e.uniform4fv(this.addr,t),Br(n,t)}}function Kr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Br(n,t)}else{if(zr(n,r))return;Nu.set(r),e.uniformMatrix2fv(this.addr,!1,Nu),Br(n,r)}}function qr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Br(n,t)}else{if(zr(n,r))return;Mu.set(r),e.uniformMatrix3fv(this.addr,!1,Mu),Br(n,r)}}function Jr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Br(n,t)}else{if(zr(n,r))return;ju.set(r),e.uniformMatrix4fv(this.addr,!1,ju),Br(n,r)}}function Yr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zr(n,t))return;e.uniform2iv(this.addr,t),Br(n,t)}}function Zr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zr(n,t))return;e.uniform3iv(this.addr,t),Br(n,t)}}function Qr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zr(n,t))return;e.uniform4iv(this.addr,t),Br(n,t)}}function $r(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ei(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zr(n,t))return;e.uniform2uiv(this.addr,t),Br(n,t)}}function ti(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zr(n,t))return;e.uniform3uiv(this.addr,t),Br(n,t)}}function ni(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zr(n,t))return;e.uniform4uiv(this.addr,t),Br(n,t)}}function ri(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(Tu.compareFunction=515,a=Tu):a=wu,n.setTexture2D(t||a,i)}function ii(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Du,i)}function ai(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ou,i)}function oi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eu,i)}function si(e,t){e.uniform1fv(this.addr,t)}function ci(e,t){let n=Rr(t,this.size,2);e.uniform2fv(this.addr,n)}function li(e,t){let n=Rr(t,this.size,3);e.uniform3fv(this.addr,n)}function ui(e,t){let n=Rr(t,this.size,4);e.uniform4fv(this.addr,n)}function di(e,t){let n=Rr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fi(e,t){let n=Rr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pi(e,t){let n=Rr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mi(e,t){e.uniform1iv(this.addr,t)}function hi(e,t){e.uniform2iv(this.addr,t)}function gi(e,t){e.uniform3iv(this.addr,t)}function _i(e,t){e.uniform4iv(this.addr,t)}function vi(e,t){e.uniform1uiv(this.addr,t)}function yi(e,t){e.uniform2uiv(this.addr,t)}function bi(e,t){e.uniform3uiv(this.addr,t)}function xi(e,t){e.uniform4uiv(this.addr,t)}function Si(e,t,n){let r=this.cache,i=t.length,a=Vr(n,i);zr(r,a)||(e.uniform1iv(this.addr,a),Br(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||wu,a[e])}function Ci(e,t,n){let r=this.cache,i=t.length,a=Vr(n,i);zr(r,a)||(e.uniform1iv(this.addr,a),Br(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Du,a[e])}function wi(e,t,n){let r=this.cache,i=t.length,a=Vr(n,i);zr(r,a)||(e.uniform1iv(this.addr,a),Br(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ou,a[e])}function Ti(e,t,n){let r=this.cache,i=t.length,a=Vr(n,i);zr(r,a)||(e.uniform1iv(this.addr,a),Br(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eu,a[e])}function Ei(e,t){e.seq.push(t),e.map[t.id]=t}function Di(e,t,n){let r=e.name,i=r.length;for(Lu.lastIndex=0;;){let a=Lu.exec(r),o=Lu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ei(n,l===void 0?new Pu(s,e,t):new Fu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Iu(s),Ei(n,e)),n=e}}}function Oi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function ki(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}function Ai(e,t){let n=function(e){hs._getMatrix(Bu,hs.workingColorSpace,e);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(hs.getTransfer(e)){case Ko:return[t,`LinearTransferOETF`];case qo:return[t,`sRGBTransferOETF`];default:return[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`\treturn ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function ji(e,t){let n;switch(t){case 1:default:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Mi(){return hs.getLuminanceCoefficients(Vu),[`float luminance( const in vec3 rgb ) {`,`\tconst vec3 weights = vec3( ${Vu.x.toFixed(4)}, ${Vu.y.toFixed(4)}, ${Vu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ni(e){return e!==``}function Pi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ii(e){return e.replace(Hu,Li)}function Li(e,t){let n=X[t];if(n===void 0){let e=Uu.get(t);if(e===void 0)throw Error(`Can not resolve #include <`+t+`>`);n=X[e]}return Ii(n)}function Ri(e){return e.replace(Wu,zi)}function zi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Bi(e){let t=`precision ${e.precision} float;\n\tprecision ${e.precision} int;\n\tprecision ${e.precision} sampler2D;\n\tprecision ${e.precision} samplerCube;\n\tprecision ${e.precision} sampler3D;\n\tprecision ${e.precision} sampler2DArray;\n\tprecision ${e.precision} sampler2DShadow;\n\tprecision ${e.precision} samplerCubeShadow;\n\tprecision ${e.precision} sampler2DArrayShadow;\n\tprecision ${e.precision} isampler2D;\n\tprecision ${e.precision} isampler3D;\n\tprecision ${e.precision} isamplerCube;\n\tprecision ${e.precision} isampler2DArray;\n\tprecision ${e.precision} usampler2D;\n\tprecision ${e.precision} usampler3D;\n\tprecision ${e.precision} usamplerCube;\n\tprecision ${e.precision} usampler2DArray;\n\t`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Vi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}(n),l=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case Fa:case Ia:t=`ENVMAP_TYPE_CUBE`;break;case La:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),u=function(e){let t=`ENVMAP_MODE_REFLECTION`;return e.envMap&&e.envMapMode===Ia&&(t=`ENVMAP_MODE_REFRACTION`),t}(n),d=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ni).join(`
`)}(n),m=function(e){let t=[];for(let n in e){let r=e[n];!1!==r&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ni).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ni).join(`
`),_.length>0&&(_+=`
`)):(g=[Bi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&!1===n.flatShading?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ni).join(`
`),_=[Bi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:ji(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,Ai(`linearToOutputTexel`,n.outputColorSpace),Mi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ni).join(`
`)),o=Ii(o),o=Pi(o,n),o=Fi(o,n),s=Ii(s),s=Pi(s,n),s=Fi(s,n),o=Ri(o),s=Ri(s),!0!==n.isRawShaderMaterial&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===rs?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===rs?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Oi(i,i.VERTEX_SHADER,y),S=Oi(i,i.FRAGMENT_SHADER,b);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h).trim(),r=i.getShaderInfoLog(x).trim(),a=i.getShaderInfoLog(S).trim(),o=!0,s=!0;!1===i.getProgramParameter(h,i.LINK_STATUS)?(o=!1,typeof e.debug.onShaderError==`function`?e.debug.onShaderError(i,h,x,S):(ki(i,x,`vertex`),ki(i,S,`fragment`))):n!==``||r!==``&&a!==``||(s=!1),s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:g},fragmentShader:{log:a,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ru(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w,T;i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?!0===n.morphTargets&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h),this.getUniforms=function(){return w===void 0&&C(this),w},this.getAttributes=function(){return T===void 0&&C(this),T};let E=!1===n.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===E&&(E=i.getProgramParameter(h,37297)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=zu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}function Hi(e,t,n,r,i,a,o){let s=new pc,c=new Ku,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===La?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),a.precision);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E,D,O,k,A=0;if(y.morphAttributes.position!==void 0&&(A=1),y.morphAttributes.normal!==void 0&&(A=2),y.morphAttributes.color!==void 0&&(A=3),C){let e=su[C];E=e.vertexShader,D=e.fragmentShader}else E=a.vertexShader,D=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),k=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=!0===_.isInstancedMesh,P=!0===_.isBatchedMesh,F=!!a.map,ee=!!a.matcap,te=!!x,I=!!a.aoMap,L=!!a.lightMap,R=!!a.bumpMap,z=!!a.normalMap,ne=!!a.displacementMap,re=!!a.emissiveMap,ie=!!a.metalnessMap,ae=!!a.roughnessMap,oe=a.anisotropy>0,se=a.clearcoat>0,ce=a.dispersion>0,le=a.iridescence>0,B=a.sheen>0,V=a.transmission>0,ue=oe&&!!a.anisotropyMap,H=se&&!!a.clearcoatMap,U=se&&!!a.clearcoatNormalMap,de=se&&!!a.clearcoatRoughnessMap,fe=le&&!!a.iridescenceMap,pe=le&&!!a.iridescenceThicknessMap,me=B&&!!a.sheenColorMap,he=B&&!!a.sheenRoughnessMap,ge=!!a.specularMap,W=!!a.specularColorMap,_e=!!a.specularIntensityMap,ve=V&&!!a.transmissionMap,ye=V&&!!a.thicknessMap,be=!!a.gradientMap,xe=!!a.alphaMap,Se=a.alphaTest>0,Ce=!!a.alphaHash,we=!!a.extensions,G=0;a.toneMapped&&(j!==null&&!0!==j.isXRRenderTarget||(G=e.toneMapping));let Te={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:E,fragmentShader:D,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:!0===a.isRawShaderMaterial,glslVersion:a.glslVersion,precision:p,batching:P,batchingColor:P&&_._colorsTexture!==null,instancing:N,instancingColor:N&&_.instanceColor!==null,instancingMorph:N&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:!0===j.isXRRenderTarget?j.texture.colorSpace:Go,alphaToCoverage:!!a.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:I,lightMap:L,bumpMap:R,normalMap:z,displacementMap:f&&ne,emissiveMap:re,normalMapObjectSpace:z&&a.normalMapType===1,normalMapTangentSpace:z&&a.normalMapType===0,metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:ue,clearcoat:se,clearcoatMap:H,clearcoatNormalMap:U,clearcoatRoughnessMap:de,dispersion:ce,iridescence:le,iridescenceMap:fe,iridescenceThicknessMap:pe,sheen:B,sheenColorMap:me,sheenRoughnessMap:he,specularMap:ge,specularColorMap:W,specularIntensityMap:_e,transmission:V,transmissionMap:ve,thicknessMap:ye,gradientMap:be,opaque:!1===a.transparent&&a.blending===1&&!1===a.alphaToCoverage,alphaMap:xe,alphaTest:Se,alphaHash:Ce,combine:a.combine,mapUv:F&&h(a.map.channel),aoMapUv:I&&h(a.aoMap.channel),lightMapUv:L&&h(a.lightMap.channel),bumpMapUv:R&&h(a.bumpMap.channel),normalMapUv:z&&h(a.normalMap.channel),displacementMapUv:ne&&h(a.displacementMap.channel),emissiveMapUv:re&&h(a.emissiveMap.channel),metalnessMapUv:ie&&h(a.metalnessMap.channel),roughnessMapUv:ae&&h(a.roughnessMap.channel),anisotropyMapUv:ue&&h(a.anisotropyMap.channel),clearcoatMapUv:H&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:U&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:he&&h(a.sheenRoughnessMap.channel),specularMapUv:ge&&h(a.specularMap.channel),specularColorMapUv:W&&h(a.specularColorMap.channel),specularIntensityMapUv:_e&&h(a.specularIntensityMap.channel),transmissionMapUv:ve&&h(a.transmissionMap.channel),thicknessMapUv:ye&&h(a.thicknessMap.channel),alphaMapUv:xe&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(z||oe),vertexColors:a.vertexColors,vertexAlphas:!0===a.vertexColors&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:!0===_.isPoints&&!!y.attributes.uv&&(F||xe),fog:!!v,useFog:!0===a.fog,fogExp2:!!v&&v.isFogExp2,flatShading:!0===a.flatShading,sizeAttenuation:!0===a.sizeAttenuation,logarithmicDepthBuffer:d,reverseDepthBuffer:M,skinning:!0===_.isSkinnedMesh,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:A,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:G,decodeVideoTexture:F&&!0===a.map.isVideoTexture&&hs.getTransfer(a.map.colorSpace)===qo,decodeVideoTextureEmissive:re&&!0===a.emissiveMap.isVideoTexture&&hs.getTransfer(a.emissiveMap.colorSpace)===qo,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:we&&!0===a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(we&&!0===a.extensions.multiDraw||P)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return!1===t.isRawShaderMaterial&&(function(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}(n,t),function(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=su[t];n=El.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Vi(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function Ui(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Wi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ki(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):!0===o.transparent?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):!0===o.transparent?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Wi),r.length>1&&r.sort(t||Gi),i.length>1&&i.sort(t||Gi)}}}function qi(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ki,e.set(t,[i])):n>=r.length?(i=new Ki,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Ji(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new Y,color:new qc};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new qc,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new qc,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new qc,groundColor:new qc};break;case`RectAreaLight`:n={color:new qc,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function Yi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Xi(e){let t=new Ji,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new us};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new us,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new nc,o=new nc;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Yi);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(.5*y.width,0,0),e.halfHeight.set(0,.5*y.height,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(!0===e.has(`OES_texture_float_linear`)?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;y.directionalLength===c&&y.pointLength===l&&y.spotLength===u&&y.rectAreaLength===d&&y.hemiLength===f&&y.numDirectionalShadows===p&&y.numPointShadows===m&&y.numSpotShadows===h&&y.numSpotMaps===g&&y.numLightProbes===v||(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Ju++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(.5*f.width,0,0),e.halfHeight.set(0,.5*f.height,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function Zi(e){let t=new Xi(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function Qi(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zi(e),t.set(n,[a])):r>=i.length?(a=new Zi(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function $i(e,t,n){let r=new ql,i=new us,a=new us,o=new Ss,s=new Xl({depthPacking:3201}),c=new Zl,l={},u=n.maxTextureSize,d={[oa]:1,[sa]:0,[ca]:2},f=new Dl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new us},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fl;m.setAttribute(`position`,new tl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new wl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ws(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=!0===r.isPointLight?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=!0===r.isPointLight?c:s,e.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}return a.visible=n.visible,a.wireframe=n.wireframe,a.side=i===3?n.shadowSide===null?n.side:n.shadowSide:n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===r.isPointLight&&!0===a.isMeshDistanceMaterial&&(e.properties.get(a).light=r),a}function b(n,i,a,o,s){if(!1===n.visible)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){for(let t in e.target.removeEventListener(`dispose`,x),l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}this.render=function(t,n,s){if(!1===g.enabled||!1===g.autoUpdate&&!1===g.needsUpdate||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0||!1===d.autoUpdate&&!1===d.needsUpdate)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||!0===p||!0===m){let e=this.type===3?{}:{minFilter:Va,magFilter:Va};d.map!==null&&d.map.dispose(),d.map=new ws(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}!0!==d.isPointLightShadow&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)}}function ea(e,t){let n=new function(){let t=!1,n=new Ss,r=null,i=new Ss(0,0,0,0);return{setMask:function(n){r===n||t||(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){!0===s&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),!1===i.equals(n)&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i===t||n||(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Yu[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n===r||t||(e.stencilMask(r),n=r)},setFunc:function(t,n,o){r===t&&i===n&&a===o||(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){o===t&&s===n&&c===r||(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new qc(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),ee=new Ss().fromArray(P),te=new Ss().fromArray(F);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};function R(t){!0!==s[t]&&(e.enable(t),s[t]=!0)}function z(t){!1!==s[t]&&(e.disable(t),s[t]=!1)}L[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),R(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),R(e.CULL_FACE),ie(0);let ne={[la]:e.FUNC_ADD,[ua]:e.FUNC_SUBTRACT,[da]:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let re={[fa]:e.ZERO,[pa]:e.ONE,[ma]:e.SRC_COLOR,[ga]:e.SRC_ALPHA,[Sa]:e.SRC_ALPHA_SATURATE,[ba]:e.DST_COLOR,[va]:e.DST_ALPHA,[ha]:e.ONE_MINUS_SRC_COLOR,[_a]:e.ONE_MINUS_SRC_ALPHA,[xa]:e.ONE_MINUS_DST_COLOR,[ya]:e.ONE_MINUS_DST_ALPHA,[Ca]:e.CONSTANT_COLOR,[wa]:e.ONE_MINUS_CONSTANT_COLOR,[Ta]:e.CONSTANT_ALPHA,[Ea]:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t!==0){if(!1===f&&(R(e.BLEND),f=!0),t===5)a||=n,o||=r,s||=i,n===m&&a===_||(e.blendEquationSeparate(ne[n],ne[a]),m=n,_=a),r===h&&i===g&&o===v&&s===y||(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),h=r,g=i,v=o,y=s),!1!==c.equals(b)&&l===x||(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1;else if(t!==p||u!==S){if(m===la&&_===la||(e.blendEquation(e.FUNC_ADD),m=la,_=la),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else !0===f&&(z(e.BLEND),f=!1)}function ae(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function oe(t){t===0?z(e.CULL_FACE):(R(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function se(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),E===n&&D===r||(e.polygonOffset(n,r),E=n,D=r)):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:R,disable:z,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){r=l.get(n),r===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):R(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&!1===t.transparent?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),!0===t.alphaToCoverage?R(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:se,setScissorTest:function(t){t?R(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+O-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),i.type===t&&i.texture===n||(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch{}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch{}},texImage2D:function(){try{e.texImage2D(...arguments)}catch{}},texImage3D:function(){try{e.texImage3D(...arguments)}catch{}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch{}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch{}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch{}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch{}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch{}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch{}},scissor:function(t){!1===ee.equals(t)&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){!1===te.equals(t)&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},M=null,N={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new qc(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ta(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=c!==void 0&&/OculusBrowser/g.test(c.userAgent),u=new us,d=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):rr(`canvas`)}function g(e,t,n){let r=1,i=ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),o}return e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o=!1){if(n!==null&&e[n]!==void 0)return e[n];let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?Ko:hs.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===qo?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return s!==e.R16F&&s!==e.R32F&&s!==e.RG16F&&s!==e.RG32F&&s!==e.RGBA16F&&s!==e.RGBA32F||t.get(`EXT_color_buffer_float`),s}function x(t,n){let r;return t?n===null||n===Qa||n===ro?r=e.DEPTH24_STENCIL8:n===$a?r=e.DEPTH32F_STENCIL8:n===Xa&&(r=e.DEPTH24_STENCIL8):n===null||n===Qa||n===ro?r=e.DEPTH_COMPONENT24:n===$a?r=e.DEPTH_COMPONENT32F:n===Xa&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return!0===_(e)||e.isFramebufferTexture&&e.minFilter!==Va&&e.minFilter!==Wa?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source;delete p.get(i)[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),!1===t.isRenderTargetTexture&&t.version>0&&a.__version!==t.version){let e=t.image;if(e!==null&&!1!==e.complete)return void N(a,t,i)}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[Ra]:e.REPEAT,[za]:e.CLAMP_TO_EDGE,[Ba]:e.MIRRORED_REPEAT},k={[Va]:e.NEAREST,[Ha]:e.NEAREST_MIPMAP_NEAREST,[Ua]:e.NEAREST_MIPMAP_LINEAR,[Wa]:e.LINEAR,[Ga]:e.LINEAR_MIPMAP_NEAREST,[Ka]:e.LINEAR_MIPMAP_LINEAR},A={[Yo]:e.NEVER,[ns]:e.ALWAYS,[Xo]:e.LESS,[Qo]:e.LEQUAL,[Zo]:e.EQUAL,[ts]:e.GEQUAL,[$o]:e.GREATER,[es]:e.NOTEQUAL};function j(n,a){if(a.type===$a&&!1===t.has(`OES_texture_float_linear`)&&(a.magFilter===Wa||a.magFilter===Ga||a.magFilter===Ua||a.magFilter===Ka||a.minFilter===Wa||a.minFilter===Ga||a.minFilter===Ua||a.minFilter),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),n!==e.TEXTURE_3D&&n!==e.TEXTURE_2D_ARRAY||e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),!0===t.has(`EXT_texture_filter_anisotropic`)){if(a.magFilter===Va||a.minFilter!==Ua&&a.minFilter!==Ka||a.type===$a&&!1===t.has(`OES_texture_float_linear`))return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function N(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=M(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||!0===l){n.activeTexture(e.TEXTURE0+s);let t=hs.getPrimaries(hs.workingColorSpace),r=o.colorSpace===Uo?null:hs.getPrimaries(o.colorSpace),f=o.colorSpace===Uo||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=g(o.image,!1,i.maxTextureSize);p=z(o,p);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),y,C=b(o.internalFormat,m,h,o.colorSpace,o.isVideoTexture);j(c,o);let w=o.mipmaps,T=!0!==o.isVideoTexture,E=d.__version===void 0||!0===l,D=u.dataReady,O=S(o,p);if(o.isDepthTexture)C=x(o.format===so,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,C,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,C,p.width,p.height,0,m,h,null));else if(o.isDataTexture)if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,C,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)y=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,y.width,y.height,m,h,y.data):n.texImage2D(e.TEXTURE_2D,t,C,y.width,y.height,0,m,h,y.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,C,p.width,p.height),D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,m,h,p.data)):n.texImage2D(e.TEXTURE_2D,0,C,p.width,p.height,0,m,h,p.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,C,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(y=w[t],o.format!==ao){if(m!==null)if(T){if(D)if(o.layerUpdates.size>0){let r=_r(y.width,y.height,o.format,o.type);for(let i of o.layerUpdates){let a=y.data.subarray(i*r/y.data.BYTES_PER_ELEMENT,(i+1)*r/y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,y.width,y.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,y.width,y.height,p.depth,m,y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,C,y.width,y.height,p.depth,0,y.data,0,0)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,y.width,y.height,p.depth,m,h,y.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,C,y.width,y.height,p.depth,0,m,h,y.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,C,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)y=w[t],o.format===ao?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,y.width,y.height,m,h,y.data):n.texImage2D(e.TEXTURE_2D,t,C,y.width,y.height,0,m,h,y.data):m!==null&&(T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,y.width,y.height,m,y.data):n.compressedTexImage2D(e.TEXTURE_2D,t,C,y.width,y.height,0,y.data))}else if(o.isDataArrayTexture)if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,C,p.width,p.height,p.depth),D)if(o.layerUpdates.size>0){let t=_r(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,h,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,C,p.width,p.height,p.depth,0,m,h,p.data);else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,C,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):n.texImage3D(e.TEXTURE_3D,0,C,p.width,p.height,p.depth,0,m,h,p.data);else if(o.isFramebufferTexture){if(E)if(T)n.texStorage2D(e.TEXTURE_2D,O,C,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,C,t,r,0,m,h,null),t>>=1,r>>=1}}else if(w.length>0){if(T&&E){let t=ne(w[0]);n.texStorage2D(e.TEXTURE_2D,O,C,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)y=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,y):n.texImage2D(e.TEXTURE_2D,t,C,m,h,y);o.generateMipmaps=!1}else if(T){if(E){let t=ne(p);n.texStorage2D(e.TEXTURE_2D,O,C,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,p)}else n.texImage2D(e.TEXTURE_2D,0,C,m,h,p);_(o)&&v(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,L(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=L(n);R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.colorSpace),d=L(n);r&&!1===R(n)?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(t){let i=r.get(t),a=!0===t.isWebGLCubeRenderTarget;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);(function(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!i.depthTexture||!i.depthTexture.isDepthTexture)throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),D(i.depthTexture,0);let o=a.__webglTexture,c=L(i);if(i.depthTexture.format===oo)R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else{if(i.depthTexture.format!==so)throw Error(`Unknown depthTexture format`);R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0)}})(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),F(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),F(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let te=[],I=[];function L(e){return Math.min(i.maxSamples,e.samples)}function R(e){let n=r.get(e);return e.samples>0&&!0===t.has(`WEBGL_multisampled_render_to_texture`)&&!1!==n.__useRenderToTexture}function z(e,t){let n=e.colorSpace;return e.format,e.type,!0===e.isCompressedTexture||!0===e.isVideoTexture||n!==Go&&n!==Uo&&hs.getTransfer(n),t}function ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=E;return i.maxTextures,E+=1,e},this.resetTextureUnits=function(){E=0},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?N(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?N(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=M(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||!0===c){n.activeTexture(e.TEXTURE0+s);let t=hs.getPrimaries(hs.workingColorSpace),r=o.colorSpace===Uo?null:hs.getPrimaries(o.colorSpace),d=o.colorSpace===Uo||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)m[e]=f||p?p?o.image[e].image:o.image[e]:g(o.image[e],!0,i.maxCubemapSize),m[e]=z(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.colorSpace),w=!0!==o.isVideoTexture,T=u.__version===void 0||!0===c,E=l.dataReady,D,O=S(o,h);if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,C,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];o.format===ao?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y!==null&&(w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data))}}}else{if(D=o.mipmaps,w&&T){D.length>0&&O++;let t=ne(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<D.length;r++){let i=D[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=!0===t.isWebGLCubeRenderTarget,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&!1===R(t)){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.colorSpace,!0===t.isXRRenderTarget),u=L(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),F(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a);n.bindTexture(e.TEXTURE_2D,o.__webglTexture),j(e.TEXTURE_2D,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),_(a)&&v(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(!1===R(t)){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),!0===l&&(te.length=0,I.length=0,te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&!1===t.resolveDepthBuffer&&(te.push(c),I.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,I)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&!1===t.resolveDepthBuffer&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=P,this.useMultisampledRTT=R}function na(e,t){return{convert:function(n,r=``){let i,a=hs.getTransfer(r);if(n===qa)return e.UNSIGNED_BYTE;if(n===to)return e.UNSIGNED_SHORT_4_4_4_4;if(n===no)return e.UNSIGNED_SHORT_5_5_5_1;if(n===io)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===Ja)return e.BYTE;if(n===Ya)return e.SHORT;if(n===Xa)return e.UNSIGNED_SHORT;if(n===Za)return e.INT;if(n===Qa)return e.UNSIGNED_INT;if(n===$a)return e.FLOAT;if(n===eo)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===ao)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===oo)return e.DEPTH_COMPONENT;if(n===so)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===co)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===lo)return e.RG_INTEGER;if(n===uo)return e.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===ho)if(a===qo){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i===null)return null;if(n===fo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get(`WEBGL_compressed_texture_s3tc`),i===null)return null;if(n===fo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===go||n===_o||n===vo||n===yo){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i===null)return null;if(n===go)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===bo||n===xo||n===So){if(i=t.get(`WEBGL_compressed_texture_etc`),i===null)return null;if(n===bo||n===xo)return a===qo?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===So)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(n===Co||n===wo||n===To||n===Eo||n===Do||n===Oo||n===ko||n===Ao||n===jo||n===Mo||n===No||n===Po||n===Fo||n===Io){if(i=t.get(`WEBGL_compressed_texture_astc`),i===null)return null;if(n===Co)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return a===qo?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Lo||n===Ro||n===zo){if(i=t.get(`EXT_texture_compression_bptc`),i===null)return null;if(n===Lo)return a===qo?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===Bo||n===Vo||n===Ho){if(i=t.get(`EXT_texture_compression_rgtc`),i===null)return null;if(n===Lo)return i.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===ro?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}function ra(e,t){function n(e,t){!0===e.matrixAutoUpdate&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Qu.copy(o),Qu.x*=-1,Qu.y*=-1,Qu.z*=-1,a.isCubeTexture&&!1===a.isRenderTargetTexture&&(Qu.y*=-1,Qu.z*=-1),e.envMapRotation.value.setFromMatrix4($u.makeRotationFromEuler(Qu)),e.flipEnvMap.value=a.isCubeTexture&&!1===a.isRenderTargetTexture?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=.5*i,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ia(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(!1===e.equals(i))return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture,t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;r>0&&(n+=16-r),e.__size=n,e.__cache={}}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return 0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(!0===c(i,t,r,a)){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,J,ds,fs,ps,ms,hs,gs,_s,vs,ys,bs,xs,Ss,Cs,ws,Ts,Es,Ds,Y,Os,ks,As,js,Ms,Ns,Ps,Fs,Is,Ls,Rs,zs,Bs,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Qs,$s,ec,tc,nc,rc,ic,ac,oc,sc,cc,lc,uc,dc,fc,pc,mc,hc,gc,_c,vc,yc,bc,xc,Sc,Cc,wc,Tc,Ec,Dc,Oc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc,$c,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,Dl,Ol,kl,Al,jl,Ml,Nl,Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,X,Z,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,Du,Ou,ku,Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td=e((()=>{r(),aa=`174`,oa=0,sa=1,ca=2,la=100,ua=101,da=102,fa=200,pa=201,ma=202,ha=203,ga=204,_a=205,va=206,ya=207,ba=208,xa=209,Sa=210,Ca=211,wa=212,Ta=213,Ea=214,Da=0,Oa=1,ka=2,Aa=3,ja=4,Ma=5,Na=6,Pa=7,Fa=301,Ia=302,La=306,Ra=1e3,za=1001,Ba=1002,Va=1003,Ha=1004,Ua=1005,Wa=1006,Ga=1007,Ka=1008,qa=1009,Ja=1010,Ya=1011,Xa=1012,Za=1013,Qa=1014,$a=1015,eo=1016,to=1017,no=1018,ro=1020,io=35902,ao=1023,oo=1026,so=1027,co=1029,lo=1031,uo=1033,fo=33776,po=33777,mo=33778,ho=33779,go=35840,_o=35841,vo=35842,yo=35843,bo=36196,xo=37492,So=37496,Co=37808,wo=37809,To=37810,Eo=37811,Do=37812,Oo=37813,ko=37814,Ao=37815,jo=37816,Mo=37817,No=37818,Po=37819,Fo=37820,Io=37821,Lo=36492,Ro=36494,zo=36495,Bo=36284,Vo=36285,Ho=36286,Uo=``,Wo=`srgb`,Go=`srgb-linear`,Ko=`linear`,qo=`srgb`,Jo=7680,Yo=512,Xo=513,Zo=514,Qo=515,$o=516,es=517,ts=518,ns=519,rs=`300 es`,is=2e3,as=2001,os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ss=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cs=Math.PI/180,ls=180/Math.PI,us=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},J=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ds.makeScale(e,t)),this}rotate(e){return this.premultiply(ds.makeRotation(-e)),this}translate(e,t){return this.premultiply(ds.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ds=new J,fs={},ps=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ms=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hs=or(),_s=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=rr(`canvas`)),gs.width=e.width,gs.height=e.height;let n=gs.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gs}return t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=255*sr(i[e]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(255*sr(t[e]/255)):t[e]=sr(t[e]);return{data:t,width:e.width,height:e.height}}return e}},vs=0,ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,`id`,{value:vs++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){!0===e&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lr(r[t].image)):e.push(lr(r[t]))}else e=lr(r);n.url=e}return t||(e.images[this.uuid]=n),n}},bs=0,xs=class e extends os{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=1001,i=1001,a=1006,o=1008,s=1023,c=1009,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,`id`,{value:bs++}),this.uuid=Qn(),this.name=``,this.source=new ys(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new us(0,0),this.repeat=new us(1,1),this.center=new us(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x-=Math.floor(e.x);break;case za:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y-=Math.floor(e.y);break;case za:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){!0===e&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){!0===e&&this.pmremVersion++}},xs.DEFAULT_IMAGE=null,xs.DEFAULT_MAPPING=300,xs.DEFAULT_ANISOTROPY=1,Ss=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this.w=q(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this.w=q(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cs=class extends os{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ss(0,0,e,t),this.scissorTest=!1,this.viewport=new Ss(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wa,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new xs(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},ws=class extends Cs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends xs{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Va,this.minFilter=Va,this.wrapR=za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Es=class extends xs{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Va,this.minFilter=Va,this.wrapR=za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ds=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)return e[t+0]=s,e[t+1]=c,e[t+2]=l,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=m);if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p}return!0===t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(q(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ks.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ks.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Os.copy(this).projectOnVector(e),this.sub(Os)}reflect(e){return this.sub(Os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Os=new Y,ks=new Ds,As=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ms.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ms.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ms.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(!0===t&&r!==void 0&&!0!==e.isInstancedMesh)for(let t=0,n=r.count;t<n;t++)!0===e.isMesh?e.getVertexPosition(t,Ms):Ms.fromBufferAttribute(r,t),Ms.applyMatrix4(e.matrixWorld),this.expandByPoint(Ms);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ms),Ms.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Vs.subVectors(this.max,Bs),Ps.subVectors(e.a,Bs),Fs.subVectors(e.b,Bs),Is.subVectors(e.c,Bs),Ls.subVectors(Fs,Ps),Rs.subVectors(Is,Fs),zs.subVectors(Ps,Is);let t=[0,-Ls.z,Ls.y,0,-Rs.z,Rs.y,0,-zs.z,zs.y,Ls.z,0,-Ls.x,Rs.z,0,-Rs.x,zs.z,0,-zs.x,-Ls.y,Ls.x,0,-Rs.y,Rs.x,0,-zs.y,zs.x,0];return!!ur(t,Ps,Fs,Is,Vs)&&(t=[1,0,0,0,1,0,0,0,1],!!ur(t,Ps,Fs,Is,Vs)&&(Hs.crossVectors(Ls,Rs),t=[Hs.x,Hs.y,Hs.z],ur(t,Ps,Fs,Is,Vs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ms).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(js)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},js=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ms=new Y,Ns=new As,Ps=new Y,Fs=new Y,Is=new Y,Ls=new Y,Rs=new Y,zs=new Y,Bs=new Y,Vs=new Y,Hs=new Y,Us=new Y,Ws=new As,Gs=new Y,Ks=new Y,qs=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ws.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=.5*(e-this.radius);this.center.addScaledVector(Gs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(!0===this.center.equals(e.center)?this.radius=Math.max(this.radius,e.radius):(Ks.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Ks)),this.expandByPoint(Gs.copy(e.center).sub(Ks))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Js=new Y,Ys=new Y,Xs=new Y,Zs=new Y,Qs=new Y,$s=new Y,ec=new Y,tc=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Js)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Js.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Js.copy(this.origin).addScaledVector(this.direction,t),Js.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ys.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(Ys);let i=.5*e.distanceTo(t),a=-this.direction.dot(Xs),o=Zs.dot(this.direction),s=-Zs.dot(Xs),c=Zs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ys).addScaledVector(Xs,d),f}intersectSphere(e,t){Js.subVectors(e.center,this.origin);let n=Js.dot(this.direction),r=Js.dot(Js)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r?null:((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r?null:((o>n||n!=n)&&(n=o),(s<r||r!=r)&&(r=s),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Js)!==null}intersectTriangle(e,t,n,r,i){Qs.subVectors(t,e),$s.subVectors(n,e),ec.crossVectors(Qs,$s);let a,o=this.direction.dot(ec);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Zs.subVectors(this.origin,e);let s=a*this.direction.dot($s.crossVectors(Zs,$s));if(s<0)return null;let c=a*this.direction.dot(Qs.cross(Zs));if(c<0||s+c>o)return null;let l=-a*Zs.dot(ec);return l<0?null:this.at(l/o,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nc=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/rc.setFromMatrixColumn(e,0).length(),i=1/rc.setFromMatrixColumn(e,1).length(),a=1/rc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ac,e,oc)}lookAt(e,t,n){let r=this.elements;return lc.subVectors(e,t),lc.lengthSq()===0&&(lc.z=1),lc.normalize(),sc.crossVectors(n,lc),sc.lengthSq()===0&&(Math.abs(n.z)===1?lc.x+=1e-4:lc.z+=1e-4,lc.normalize(),sc.crossVectors(n,lc)),sc.normalize(),cc.crossVectors(lc,sc),r[0]=sc.x,r[4]=cc.x,r[8]=lc.x,r[1]=sc.y,r[5]=cc.y,r[9]=lc.y,r[2]=sc.z,r[6]=cc.z,r[10]=lc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+e[7]*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+e[11]*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+e[15]*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=rc.set(r[0],r[1],r[2]).length(),a=rc.set(r[4],r[5],r[6]).length(),o=rc.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ic.copy(this);let s=1/i,c=1/a,l=1/o;return ic.elements[0]*=s,ic.elements[1]*=s,ic.elements[2]*=s,ic.elements[4]*=c,ic.elements[5]*=c,ic.elements[6]*=c,ic.elements[8]*=l,ic.elements[9]*=l,ic.elements[10]*=l,t.setFromRotationMatrix(ic),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=2e3){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===is)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else{if(o!==as)throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);f=-a/(a-i),p=-a*i/(a-i)}return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===is)p=(a+i)*u,m=-2*u;else{if(o!==as)throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);p=i*u,m=-1*u}return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rc=new Y,ic=new nc,ac=new Y(0,0,0),oc=new Y(1,1,1),sc=new Y,cc=new Y,lc=new Y,uc=new nc,dc=new Ds,fc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-q(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(q(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0)}return this._order=t,!0===n&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},fc.DEFAULT_ORDER=`XYZ`,pc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mc=0,hc=new Y,gc=new Ds,_c=new nc,vc=new Y,yc=new Y,bc=new Y,xc=new Ds,Sc=new Y(1,0,0),Cc=new Y(0,1,0),wc=new Y(0,0,1),Tc={type:`added`},Ec={type:`removed`},Dc={type:`childadded`,child:null},Oc={type:`childremoved`,child:null},kc=class e extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,`id`,{value:mc++}),this.uuid=Qn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new fc,r=new Ds,i=new Y(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nc},normalMatrix:{value:new J}}),this.matrix=new nc,this.matrixWorld=new nc,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gc.setFromAxisAngle(e,t),this.quaternion.multiply(gc),this}rotateOnWorldAxis(e,t){return gc.setFromAxisAngle(e,t),this.quaternion.premultiply(gc),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(Cc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(Cc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_c.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vc.copy(e):vc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_c.lookAt(yc,vc,this.up):_c.lookAt(vc,yc,this.up),this.quaternion.setFromRotationMatrix(_c),r&&(_c.extractRotation(r.matrixWorld),gc.setFromRotationMatrix(_c),this.quaternion.premultiply(gc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this||e&&e.isObject3D&&(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ec),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_c.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_c.multiply(e.parent.matrixWorld)),e.applyMatrix4(_c),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,e,bc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,xc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(!1===this.visible)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(!0===e&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),!0===t){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),!0===this.castShadow&&(r.castShadow=!0),!0===this.receiveShadow&&(r.receiveShadow=!0),!1===this.visible&&(r.visible=!1),!1===this.frustumCulled&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),!0===t)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}},kc.DEFAULT_UP=new Y(0,1,0),kc.DEFAULT_MATRIX_AUTO_UPDATE=!0,kc.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,Ac=new Y,jc=new Y,Mc=new Y,Nc=new Y,Pc=new Y,Fc=new Y,Ic=new Y,Lc=new Y,Rc=new Y,zc=new Y,Bc=new Ss,Vc=new Ss,Hc=new Ss,Uc=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ac.subVectors(e,t),r.cross(Ac);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ac.subVectors(r,t),jc.subVectors(n,t),Mc.subVectors(e,t);let a=Ac.dot(Ac),o=Ac.dot(jc),s=Ac.dot(Mc),c=jc.dot(jc),l=jc.dot(Mc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Nc)!==null&&Nc.x>=0&&Nc.y>=0&&Nc.x+Nc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Nc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Nc.x),s.addScaledVector(a,Nc.y),s.addScaledVector(o,Nc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Bc.setScalar(0),Vc.setScalar(0),Hc.setScalar(0),Bc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,n),Hc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Bc,i.x),a.addScaledVector(Vc,i.y),a.addScaledVector(Hc,i.z),a}static isFrontFacing(e,t,n,r){return Ac.subVectors(n,t),jc.subVectors(e,t),Ac.cross(jc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ac.subVectors(this.c,this.b),jc.subVectors(this.a,this.b),.5*Ac.cross(jc).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Pc.subVectors(r,n),Fc.subVectors(i,n),Lc.subVectors(e,n);let s=Pc.dot(Lc),c=Fc.dot(Lc);if(s<=0&&c<=0)return t.copy(n);Rc.subVectors(e,r);let l=Pc.dot(Rc),u=Fc.dot(Rc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Pc,a);zc.subVectors(e,i);let f=Pc.dot(zc),p=Fc.dot(zc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Fc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ic.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ic,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Pc,a).addScaledVector(Fc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gc={h:0,s:0,l:0},Kc={h:0,s:0,l:0},qc=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wo){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,hs.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=hs.workingColorSpace){return this.r=e,this.g=t,this.b=n,hs.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=hs.workingColorSpace){var i;if(e=(e%(i=1)+i)%i,t=q(t,0,1),n=q(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=dr(i,r,e+1/3),this.g=dr(i,r,e),this.b=dr(i,r,e-1/3)}return hs.toWorkingColorSpace(this,r),this}setStyle(e,t=Wo){let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let e,r=n[1],i=n[2];switch(r){case`rgb`:case`rgba`:if(e=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return e[4],this.setRGB(Math.min(255,parseInt(e[1],10))/255,Math.min(255,parseInt(e[2],10))/255,Math.min(255,parseInt(e[3],10))/255,t);if(e=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return e[4],this.setRGB(Math.min(100,parseInt(e[1],10))/100,Math.min(100,parseInt(e[2],10))/100,Math.min(100,parseInt(e[3],10))/100,t);break;case`hsl`:case`hsla`:if(e=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))return e[4],this.setHSL(parseFloat(e[1])/360,parseFloat(e[2])/100,parseFloat(e[3])/100,t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let e=n[1],r=e.length;if(r===3)return this.setRGB(parseInt(e.charAt(0),16)/15,parseInt(e.charAt(1),16)/15,parseInt(e.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(e,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wo){let n=Wc[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wo){return hs.fromWorkingColorSpace(Jc.copy(this),e),65536*Math.round(q(255*Jc.r,0,255))+256*Math.round(q(255*Jc.g,0,255))+Math.round(q(255*Jc.b,0,255))}getHexString(e=Wo){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hs.workingColorSpace){hs.fromWorkingColorSpace(Jc.copy(this),t);let n=Jc.r,r=Jc.g,i=Jc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hs.workingColorSpace){return hs.fromWorkingColorSpace(Jc.copy(this),t),e.r=Jc.r,e.g=Jc.g,e.b=Jc.b,e}getStyle(e=Wo){hs.fromWorkingColorSpace(Jc.copy(this),e);let t=Jc.r,n=Jc.g,r=Jc.b;return e===Wo?`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Gc),this.setHSL(Gc.h+e,Gc.s+t,Gc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gc),e.getHSL(Kc);let n=$n(Gc.h,Kc.h,t),r=$n(Gc.s,Kc.s,t),i=$n(Gc.l,Kc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jc=new qc,qc.NAMES=Wc,Yc=0,Xc=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,`id`,{value:Yc++}),this.uuid=Qn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=la,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qc(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let r=this[t];r!==void 0&&(r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==la&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jo&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){!0===e&&this.version++}onBuild(){}},Zc=class extends Xc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new qc(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qc=new Y,$c=new us,el=0,tl=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,`id`,{value:el++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=$a,this.version=0}onUploadCallback(){}set needsUpdate(e){!0===e&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$c.fromBufferAttribute(this,t),$c.applyMatrix3(e),this.setXY(t,$c.x,$c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qc.fromBufferAttribute(this,t),Qc.applyMatrix3(e),this.setXYZ(t,Qc.x,Qc.y,Qc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qc.fromBufferAttribute(this,t),Qc.applyMatrix4(e),this.setXYZ(t,Qc.x,Qc.y,Qc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qc.fromBufferAttribute(this,t),Qc.applyNormalMatrix(e),this.setXYZ(t,Qc.x,Qc.y,Qc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qc.fromBufferAttribute(this,t),Qc.transformDirection(e),this.setXYZ(t,Qc.x,Qc.y,Qc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=er(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tr(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=tr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=tr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=tr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tr(t,this.array),n=tr(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=tr(t,this.array),n=tr(n,this.array),r=tr(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=tr(t,this.array),n=tr(n,this.array),r=tr(r,this.array),i=tr(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},nl=class extends tl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rl=class extends tl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},il=class extends tl{constructor(e,t,n){super(new Float32Array(e),t,n)}},al=0,ol=new nc,sl=new kc,cl=new Y,ll=new As,ul=new As,dl=new Y,fl=class e extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,`id`,{value:al++}),this.uuid=Qn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nr(e)?rl:nl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ol.makeRotationFromQuaternion(e),this.applyMatrix4(ol),this}rotateX(e){return ol.makeRotationX(e),this.applyMatrix4(ol),this}rotateY(e){return ol.makeRotationY(e),this.applyMatrix4(ol),this}rotateZ(e){return ol.makeRotationZ(e),this.applyMatrix4(ol),this}translate(e,t,n){return ol.makeTranslation(e,t,n),this.applyMatrix4(ol),this}scale(e,t,n){return ol.makeScale(e,t,n),this.applyMatrix4(ol),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cl).negate(),this.translate(cl.x,cl.y,cl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new il(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length,t.count,t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ll.setFromBufferAttribute(n),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,ll.min),this.boundingBox.expandByPoint(dl),dl.addVectors(this.boundingBox.max,ll.max),this.boundingBox.expandByPoint(dl)):(this.boundingBox.expandByPoint(ll.min),this.boundingBox.expandByPoint(ll.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(ll.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ul.setFromBufferAttribute(n),this.morphTargetsRelative?(dl.addVectors(ll.min,ul.min),ll.expandByPoint(dl),dl.addVectors(ll.max,ul.max),ll.expandByPoint(dl)):(ll.expandByPoint(ul.min),ll.expandByPoint(ul.max))}ll.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dl.fromBufferAttribute(a,t),o&&(cl.fromBufferAttribute(e,t),dl.add(cl)),r=Math.max(r,n.distanceToSquared(dl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=t.position,r=t.normal,i=t.uv;!1===this.hasAttribute(`tangent`)&&this.setAttribute(`tangent`,new tl(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let c=new Y,l=new Y,u=new Y,d=new us,f=new us,p=new us,m=new Y,h=new Y;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start;for(let t=r,i=r+n.count;t<i;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new Y,y=new Y,b=new Y,x=new Y;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start;for(let t=r,i=r+n.count;t<i;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new tl(new Float32Array(3*t.count),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dl.fromBufferAttribute(e,t),dl.normalize(),e.setXYZ(t,dl.x,dl.y,dl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tl(a,r,i)}if(this.index===null)return this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},pl=new nc,ml=new tc,hl=new qs,gl=new Y,_l=new Y,vl=new Y,yl=new Y,bl=new Y,xl=new Y,Sl=new Y,Cl=new Y,wl=class extends kc{constructor(e=new fl,t=new Zc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){xl.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(bl.fromBufferAttribute(s,e),a?xl.addScaledVector(bl,r):xl.addScaledVector(bl.sub(t),r))}t.add(xl)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(i),ml.copy(e.ray).recast(e.near),!1===hl.containsPoint(ml.origin)&&(ml.intersectSphere(hl,gl)===null||ml.origin.distanceToSquared(gl)>(e.far-e.near)**2))return;pl.copy(i).invert(),ml.copy(e.ray).applyMatrix4(pl),n.boundingBox!==null&&!1===ml.intersectsBox(n.boundingBox)||this._computeIntersections(e,t,ml)}}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex];for(let i=Math.max(s.start,f.start),a=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));i<a;i+=3)r=fr(this,p,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);i<s;i+=3)r=fr(this,a,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)),r&&(r.faceIndex=Math.floor(i/3),t.push(r));else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex];for(let i=Math.max(o.start,f.start),a=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));i<a;i+=3)r=fr(this,p,e,n,c,l,u,i,i+1,i+2),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);i<o;i+=3)r=fr(this,a,e,n,c,l,u,i,i+1,i+2),r&&(r.faceIndex=Math.floor(i/3),t.push(r))}},Tl=class e extends fl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new il(c,3)),this.setAttribute(`normal`,new il(l,3)),this.setAttribute(`uv`,new il(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},El={clone:pr,merge:mr},Dl=class extends Xc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);for(let n in t.glslVersion=this.glslVersion,t.uniforms={},this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)!0===this.extensions[e]&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ol=class extends kc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nc,this.projectionMatrix=new nc,this.projectionMatrixInverse=new nc,this.coordinateSystem=is}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kl=new Y,Al=new us,jl=new us,Ml=class extends Ol{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ls*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*cs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ls*Math.atan(Math.tan(.5*cs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kl.x,kl.y).multiplyScalar(-e/kl.z),kl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kl.x,kl.y).multiplyScalar(-e/kl.z)}getViewSize(e,t){return this.getViewBounds(e,Al,jl),t.subVectors(jl,Al)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*cs*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nl=-90,Pl=class extends kc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ml(Nl,1,e,t);r.layers=this.layers,this.add(r);let i=new Ml(Nl,1,e,t);i.layers=this.layers,this.add(i);let a=new Ml(Nl,1,e,t);a.layers=this.layers,this.add(a);let o=new Ml(Nl,1,e,t);o.layers=this.layers,this.add(o);let s=new Ml(Nl,1,e,t);s.layers=this.layers,this.add(s);let c=new Ml(Nl,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else{if(e!==as)throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1)}for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fl=class extends xs{constructor(e,t,n,r,i,a,o,s,c,l){super(e=e===void 0?[]:e,t=t===void 0?Fa:t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends ws{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1};this.texture=new Fl([n,n,n,n,n,n],t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?Wa:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Tl(5,5,5),i=new Dl({name:`CubemapFromEquirect`,uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new wl(r,i),o=t.minFilter;return t.minFilter===Ka&&(t.minFilter=Wa),new Pl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ll=class extends kc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Rl={type:`move`},zl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ll,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ll,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ll,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position),s=.02,l=.005;c.inputState.pinching&&o>s+l?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=s-l&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ll;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bl=class extends kc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fc,this.environmentIntensity=1,this.environmentRotation=new fc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vl=new Y,Hl=new Y,Ul=new J,Wl=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vl.subVectors(n,t).cross(Hl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ul.getNormalMatrix(e),r=this.coplanarPoint(Vl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gl=new qs,Kl=new Y,ql=class{constructor(e=new Wl,t=new Wl,n=new Wl,r=new Wl,i=new Wl,a=new Wl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===is)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else{if(t!==as)throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);n[5].setComponents(o,u,m,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gl)}intersectsSprite(e){return Gl.center.set(0,0,0),Gl.radius=.7071067811865476,Gl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Kl.x=r.normal.x>0?e.max.x:e.min.x,Kl.y=r.normal.y>0?e.max.y:e.min.y,Kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jl=class extends xs{constructor(e,t,n,r,i,a,o,s,c,l=1026){if(l!==oo&&l!==so)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===oo&&(n=Qa),n===void 0&&l===so&&(n=ro),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?Va:o,this.minFilter=s===void 0?Va:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yl=class e extends fl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new il(p,3)),this.setAttribute(`normal`,new il(m,3)),this.setAttribute(`uv`,new il(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Xl=class extends Xc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zl=class extends Xc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ql={enabled:!1,files:{},add:function(e,t){!1!==this.enabled&&(this.files[e]=t)},get:function(e){if(!1!==this.enabled)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let r=this,i,a=!1,o=0,s=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){s++,!1===a&&r.onStart!==void 0&&r.onStart(e,o,s),a=!0},this.itemEnd=function(e){o++,r.onProgress!==void 0&&r.onProgress(e,o,s),o===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return i?i(e):e},this.setURLModifier=function(e){return i=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},eu=new $l,tu=class{constructor(e){this.manager=e===void 0?eu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},tu.DEFAULT_MATERIAL_NAME=`__DEFAULT`,nu=class extends tu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ql.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=rr(`img`);function s(){l(),Ql.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},ru=class extends tu{constructor(e){super(e)}load(e,t,n,r){let i=new xs,a=new nu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},iu=class extends Ol{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},au=class extends Ml{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},ou=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gr(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=gr();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:aa}})),x!==void 0&&(x.__THREE__||=aa),X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new qc(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new us(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qc(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qc(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new qc(16777215)},opacity:{value:1},center:{value:new us(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},su={basic:{uniforms:mr([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:mr([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new qc(0)}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:mr([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new qc(0)},specular:{value:new qc(1118481)},shininess:{value:30}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:mr([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new qc(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:mr([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new qc(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:mr([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:mr([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:mr([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:mr([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:mr([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:mr([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distanceRGBA:{uniforms:mr([Z.common,Z.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distanceRGBA_vert,fragmentShader:X.distanceRGBA_frag},shadow:{uniforms:mr([Z.lights,Z.fog,{color:{value:new qc(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}},su.physical={uniforms:mr([su.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new us(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new qc(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new us},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new qc(0)},specularColor:{value:new qc(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new us},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},cu={r:0,b:0,g:0},lu=new fc,uu=new nc,du=[.125,.215,.35,.446,.526,.582],fu=20,pu=new iu,mu=new qc,hu=null,gu=0,_u=0,vu=!1,yu=(1+Math.sqrt(5))/2,bu=1/yu,xu=[new Y(-yu,bu,0),new Y(yu,bu,0),new Y(-bu,0,yu),new Y(bu,0,yu),new Y(0,yu,-bu),new Y(0,yu,bu),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Su=new Y,Cu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Su}=i;hu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Or(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hu,gu,_u),this._renderer.xr.enabled=vu,e.scissorTest=!1,Dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fa||e.mapping===Ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),_u=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wa,minFilter:Wa,generateMipmaps:!1,type:eo,format:ao,colorSpace:Go,depthBuffer:!1},r=Er(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Er(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-4+1+du.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-4?s=du[o-e+4-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new fl;h.setAttribute(`position`,new tl(f,3)),h.setAttribute(`uv`,new tl(p,2)),h.setAttribute(`faceIndex`,new tl(m,1)),t.push(h),i>4&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(fu),i=new Y(0,1,0);return new Dl({name:`SphericalGaussianBlur`,defines:{n:fu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new wl(this._lodPlanes[0],e);this._renderer.compile(t,pu)}_sceneToCubeUV(e,t,n,r,i){let a=new Ml(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(mu),c.toneMapping=0,c.autoClear=!1;let d=new Zc({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new wl(new Tl,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(mu),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Dr(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Fa||e.mapping===Ia;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=kr()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===e.isRenderTargetTexture?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Or());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new wl(this._lodPlanes[0],i);i.uniforms.envMap.value=e;let o=this._cubeSize;Dr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,pu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=xu[(r-t-1)%xu.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial,l=new wl(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):fu,h=[],g=0;for(let e=0;e<fu;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Dr(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,pu)}},wu=new xs,Tu=new Jl(1,1),Eu=new Ts,Du=new Es,Ou=new Fl,ku=[],Au=[],ju=new Float32Array(16),Mu=new Float32Array(9),Nu=new Float32Array(4),Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Hr;case 35664:return Ur;case 35665:return Wr;case 35666:return Gr;case 35674:return Kr;case 35675:return qr;case 35676:return Jr;case 5124:case 35670:return Yr;case 35667:case 35671:return Xr;case 35668:case 35672:return Zr;case 35669:case 35673:return Qr;case 5125:return $r;case 36294:return ei;case 36295:return ti;case 36296:return ni;case 35678:case 36198:case 36298:case 36306:case 35682:return ri;case 35679:case 36299:case 36307:return ii;case 35680:case 36300:case 36308:case 36293:return ai;case 36289:case 36303:case 36311:case 36292:return oi}}(t.type)}},Fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return si;case 35664:return ci;case 35665:return li;case 35666:return ui;case 35674:return di;case 35675:return fi;case 35676:return pi;case 5124:case 35670:return mi;case 35667:case 35671:return hi;case 35668:case 35672:return gi;case 35669:case 35673:return _i;case 5125:return vi;case 36294:return yi;case 36295:return bi;case 36296:return xi;case 35678:case 36198:case 36298:case 36306:case 35682:return Si;case 35679:case 36299:case 36307:return Ci;case 35680:case 36300:case 36308:case 36293:return wi;case 36289:case 36303:case 36311:case 36292:return Ti}}(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Lu=/(\w+)(\])?(\[|\.)?/g,Ru=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Di(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];!1!==o.needsUpdate&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}},zu=0,Bu=new J,Vu=new Y,Hu=/^[ \t]*#include +<([\w\d./]+)>/gm,Uu=new Map,Wu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,Gu=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return!1===a.has(r)&&(a.add(r),r.usedTimes++),!1===a.has(i)&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=Gu++,this.code=e,this.usedTimes=0}},Ju=0,Yu={[Da]:1,[ka]:6,[ja]:7,[Aa]:5,[Oa]:0,[Na]:2,[Pa]:4,[Ma]:3},Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new xs;e.properties.get(r).__webglTexture=t.texture,t.depthNear===n.depthNear&&t.depthFar===n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dl({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wl(new Yl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends os{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=new Xu,h=t.getContextAttributes(),g=null,_=null,v=[],y=[],b=new us,x=null,S=new Ml;S.viewport=new Ss;let C=new Ml;C.viewport=new Ss;let w=[S,C],T=new au,E=null,D=null;function O(e){let t=y.indexOf(e.inputSource);if(t===-1)return;let n=v[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){r.removeEventListener(`select`,O),r.removeEventListener(`selectstart`,O),r.removeEventListener(`selectend`,O),r.removeEventListener(`squeeze`,O),r.removeEventListener(`squeezestart`,O),r.removeEventListener(`squeezeend`,O),r.removeEventListener(`end`,k),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<v.length;e++){let t=y[e];t!==null&&(y[e]=null,v[e].disconnect(t))}E=null,D=null,m.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,_=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:`sessionend`})}function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=y.indexOf(n);r>=0&&(y[r]=null,v[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=y.indexOf(n);if(r===-1){for(let e=0;e<v.length;e++){if(e>=y.length){y.push(n),r=e;break}if(y[e]===null){y[e]=n,r=e;break}}if(r===-1)break}let i=v[r];i&&i.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=v[e];return t===void 0&&(t=new zl,v[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=v[e];return t===void 0&&(t=new zl,v[e]=t),t.getGripSpace()},this.getHand=function(e){let t=v[e];return t===void 0&&(t=new zl,v[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting},this.setReferenceSpaceType=function(e){o=e,n.isPresenting},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(g=e.getRenderTarget(),r.addEventListener(`select`,O),r.addEventListener(`selectstart`,O),r.addEventListener(`selectend`,O),r.addEventListener(`squeeze`,O),r.addEventListener(`squeezestart`,O),r.addEventListener(`squeezeend`,O),r.addEventListener(`end`,k),r.addEventListener(`inputsourceschange`,A),!0!==h.xrCompatible&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),typeof XRWebGLBinding<`u`&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;h.depth&&(o=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=h.stencil?so:oo,a=h.stencil?ro:Qa);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ws(d.textureWidth,d.textureHeight,{format:ao,type:qa,depthTexture:new Jl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:!1===d.ignoreDepthValues,resolveStencilBuffer:!1===d.ignoreDepthValues})}else{let n={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ws(f.framebufferWidth,f.framebufferHeight,{format:ao,type:qa,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:!1===f.ignoreDepthValues,resolveStencilBuffer:!1===f.ignoreDepthValues})}_.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let j=new Y,M=new Y;function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;m.texture!==null&&(m.depthNear>0&&(t=m.depthNear),m.depthFar>0&&(n=m.depthFar)),T.near=C.near=S.near=t,T.far=C.far=S.far=n,E===T.near&&D===T.far||(r.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far),S.layers.mask=2|e.layers.mask,C.layers.mask=4|e.layers.mask,T.layers.mask=S.layers.mask|C.layers.mask;let i=e.parent,a=T.cameras;N(T,i);for(let e=0;e<a.length;e++)N(a[e],i);a.length===2?function(e,t,n){j.setFromMatrixPosition(t.matrixWorld),M.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(M),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=2*ls*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,T,i)},this.getCamera=function(){return T},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)};let P=null,F=new vr;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let n=!1;t.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(_,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(_))}let o=w[r];o===void 0&&(o=new Ml,o.layers.enable(r),o.viewport=new Ss,w[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(T.matrix.copy(o.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),!0===n&&T.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&u){let n=u.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&m.init(e,n,r.renderState)}}for(let e=0;e<v.length;e++){let t=y[e],n=v[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Qu=new fc,$u=new nc,ed=class{constructor(e={}){let{canvas:t=ir(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wo,this.toneMapping=0,this.toneMappingExposure=1;let y=this,b=!1,x=0,S=0,C=null,w=-1,T=null,E=new Ss,D=new Ss,O=null,k=new qc(0),A=0,j=t.width,M=t.height,N=1,P=null,F=null,ee=new Ss(0,0,j,M),te=new Ss(0,0,j,M),I=!1,L=new ql,R=!1,z=!1;this.transmissionResolutionScale=1;let ne=new nc,re=new nc,ie=new Y,ae=new Ss,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ce(){return C===null?N:1}let le,B,V,ue,H,U,de,fe,pe,me,he,ge,W,_e,ve,ye,be,xe,Se,Ce,we,G,Te,Ee,K=n;function De(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r${aa}`),t.addEventListener(`webglcontextlost`,Ae,!1),t.addEventListener(`webglcontextrestored`,je,!1),t.addEventListener(`webglcontextcreationerror`,Me,!1),K===null){let t=`webgl2`;if(K=De(t,e),K===null)throw De(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw e}function Oe(){le=new Mr(K),le.init(),G=new na(K,le),B=new Cr(K,le,e,G),V=new ea(K,le),B.reverseDepthBuffer&&d&&V.buffers.depth.setReversed(!0),ue=new Fr(K),H=new Ui,U=new ta(K,le,V,H,B,G,ue),de=new Tr(y),fe=new jr(y),pe=new yr(K),Te=new xr(K,pe),me=new Nr(K,pe,ue,Te),he=new Lr(K,me,pe,ue),Se=new Ir(K,B,U),ye=new wr(H),ge=new Hi(y,de,fe,le,B,Te,ye),W=new ra(y,H),_e=new qi,ve=new Qi(le),xe=new br(y,de,fe,V,he,f,s),be=new $i(y,he,B),Ee=new ia(K,ue,B,V),Ce=new Sr(K,le,ue),we=new Pr(K,le,ue),ue.programs=ge.programs,y.capabilities=B,y.extensions=le,y.properties=H,y.renderLists=_e,y.shadowMap=be,y.state=V,y.info=ue}Oe();let ke=new Zu(y,K);function Ae(e){e.preventDefault(),b=!0}function je(){b=!1;let e=ue.autoReset,t=be.enabled,n=be.autoUpdate,r=be.needsUpdate,i=be.type;Oe(),ue.autoReset=e,be.enabled=t,be.autoUpdate=n,be.needsUpdate=r,be.type=i}function Me(e){}function Ne(e){let t=e.target;t.removeEventListener(`dispose`,Ne),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ge.releaseProgram(e)}),e.isShaderMaterial&&ge.releaseShaderCache(e))})(e),H.remove(e)}(t)}function Pe(e,t,n){!0===e.transparent&&e.side===2&&!1===e.forceSinglePass?(e.side=1,e.needsUpdate=!0,We(e,t,n),e.side=0,e.needsUpdate=!0,We(e,t,n),e.side=2):We(e,t,n)}this.xr=ke,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let e=le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(j,M,!1))},this.getSize=function(e){return e.set(j,M)},this.setSize=function(e,n,r=!0){ke.isPresenting||(j=e,M=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),!0===r&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(j*N,M*N).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,M=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(ee)},this.setViewport=function(e,t,n,r){e.isVector4?ee.set(e.x,e.y,e.z,e.w):ee.set(e,t,n,r),V.viewport(E.copy(ee).multiplyScalar(N).round())},this.getScissor=function(e){return e.copy(te)},this.setScissor=function(e,t,n,r){e.isVector4?te.set(e.x,e.y,e.z,e.w):te.set(e,t,n,r),V.scissor(D.copy(te).multiplyScalar(N).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(e){V.setScissorTest(I=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){F=e},this.getClearColor=function(e){return e.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===uo||t===lo||t===co}if(e){let e=C.texture.type,t=e===qa||e===Qa||e===Xa||e===ro||e===to||e===no,n=xe.getClearColor(),r=xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,K.clearBufferuiv(K.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,K.clearBufferiv(K.COLOR,0,m))}else r|=K.COLOR_BUFFER_BIT}t&&(r|=K.DEPTH_BUFFER_BIT),n&&(r|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ae,!1),t.removeEventListener(`webglcontextrestored`,je,!1),t.removeEventListener(`webglcontextcreationerror`,Me,!1),xe.dispose(),_e.dispose(),ve.dispose(),H.dispose(),de.dispose(),fe.dispose(),he.dispose(),Te.dispose(),Ee.dispose(),ge.dispose(),ke.dispose(),ke.removeEventListener(`sessionstart`,Ie),ke.removeEventListener(`sessionend`,Le),Re.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=oe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){!0!==t.isScene&&(t=oe),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:!0===C.isXRRenderTarget?C.texture.colorSpace:Go,c=(r.isMeshStandardMaterial?fe:de).get(r.envMap||o),l=!0===r.vertexColors&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C!==null&&!0!==C.isXRRenderTarget||(m=y.toneMapping));let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=H.get(r),b=g.state.lights;if(!0===R&&(!0===z||e!==T)){let t=e===T&&r.id===w;ye.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||v.outputColorSpace!==s||i.isBatchedMesh&&!1===v.batching?x=!0:i.isBatchedMesh||!0!==v.batching?i.isBatchedMesh&&!0===v.batchingColor&&i.colorTexture===null||i.isBatchedMesh&&!1===v.batchingColor&&i.colorTexture!==null||i.isInstancedMesh&&!1===v.instancing?x=!0:i.isInstancedMesh||!0!==v.instancing?i.isSkinnedMesh&&!1===v.skinning?x=!0:i.isSkinnedMesh||!0!==v.skinning?i.isInstancedMesh&&!0===v.instancingColor&&i.instanceColor===null||i.isInstancedMesh&&!1===v.instancingColor&&i.instanceColor!==null||i.isInstancedMesh&&!0===v.instancingMorph&&i.morphTexture===null||i.isInstancedMesh&&!1===v.instancingMorph&&i.morphTexture!==null||v.envMap!==c||!0===r.fog&&v.fog!==a?x=!0:v.numClippingPlanes===void 0||v.numClippingPlanes===ye.numPlanes&&v.numIntersection===ye.numIntersection?(v.vertexAlphas!==l||v.vertexTangents!==u||v.morphTargets!==d||v.morphNormals!==f||v.morphColors!==p||v.toneMapping!==m||v.morphTargetsCount!==_)&&(x=!0):x=!0:x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;!0===x&&(S=We(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(V.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){V.buffers.depth.getReversed()?(ne.copy(e.projectionMatrix),function(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}(ne),function(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=1-t[14])}(ne),k.setValue(K,`projectionMatrix`,ne)):k.setValue(K,`projectionMatrix`,e.projectionMatrix),k.setValue(K,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(K,ie.setFromMatrixPosition(e.matrixWorld)),B.logarithmicDepthBuffer&&k.setValue(K,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(K,`isOrthographic`,!0===e.isOrthographicCamera),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(K,i,`bindMatrix`),k.setOptional(K,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(K,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(k.setOptional(K,i,`batchingTexture`),k.setValue(K,`batchingTexture`,i._matricesTexture,U),k.setOptional(K,i,`batchingIdTexture`),k.setValue(K,`batchingIdTexture`,i._indirectTexture,U),k.setOptional(K,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(K,`batchingColorTexture`,i._colorsTexture,U));let j=n.morphAttributes;j.position===void 0&&j.normal===void 0&&j.color===void 0||Se.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(K,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&!1===c.isRenderTargetTexture?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(K,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&(F=O,(P=A).ambientLightColor.needsUpdate=F,P.lightProbe.needsUpdate=F,P.directionalLights.needsUpdate=F,P.directionalLightShadows.needsUpdate=F,P.pointLights.needsUpdate=F,P.pointLightShadows.needsUpdate=F,P.spotLights.needsUpdate=F,P.spotLightShadows.needsUpdate=F,P.rectAreaLights.needsUpdate=F,P.hemisphereLights.needsUpdate=F),a&&!0===r.fog&&W.refreshFogUniforms(A,a),W.refreshMaterialUniforms(A,r,N,M,g.state.transmissionRenderTarget[e.id]),Ru.upload(K,Ge(v),A,U));var P,F;if(r.isShaderMaterial&&!0===r.uniformsNeedUpdate&&(Ru.upload(K,Ge(v),A,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(K,`center`,i.center),k.setValue(K,`modelViewMatrix`,i.modelViewMatrix),k.setValue(K,`normalMatrix`,i.normalMatrix),k.setValue(K,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ee.update(n,S),Ee.bind(n,S)}}return S}(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(!0===r.wireframe){if(c=me.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;let h;Te.setup(i,r,s,n,c);let _=Ce;if(c!==null&&(h=pe.get(c),_=we,_.setIndex(h)),i.isMesh)!0===r.wireframe?(V.setLineWidth(r.wireframeLinewidth*ce()),_.setMode(K.LINES)):_.setMode(K.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ce()),i.isLineSegments?_.setMode(K.LINES):i.isLineLoop?_.setMode(K.LINE_LOOP):_.setMode(K.LINE_STRIP)}else i.isPoints?_.setMode(K.POINTS):i.isSprite&&_.setMode(K.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)ar(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),_.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(le.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pe.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(K,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),g=ve.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Pe(a,n,e),r.add(a)}else Pe(t,n,e),r.add(t)}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){H.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Fe=null;function Ie(){Re.stop()}function Le(){Re.start()}let Re=new vr;function ze(e,t,n,r){if(!1===e.visible)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)!0===e.autoUpdate&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||L.intersectsSprite(e)){r&&ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(re);let t=he.update(e),i=e.material;i.visible&&h.push(e,t,i,n,ae.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||L.intersectsObject(e))){let t=he.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ae.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ae.copy(e.boundingSphere.center)),ae.applyMatrix4(e.matrixWorld).applyMatrix4(re)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,ae.z,o)}}else i.visible&&h.push(e,t,i,n,ae.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ze(i[e],t,n,r)}function Be(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),!0===R&&ye.setGlobalState(y.clippingPlanes,n),r&&V.viewport(E.copy(r)),i.length>0&&He(i,t,n),a.length>0&&He(a,t,n),o.length>0&&He(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Ve(e,t,n,r){if((!0===n.isScene?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new ws(1,1,{generateMipmaps:!0,type:le.has(`EXT_color_buffer_half_float`)||le.has(`EXT_color_buffer_float`)?eo:qa,minFilter:Ka,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:hs.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(k),A=y.getClearAlpha(),A<1&&y.setClearColor(16777215,.5),y.clear(),se&&xe.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),!0===R&&ye.setGlobalState(y.clippingPlanes,r),He(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),!1===le.has(`WEBGL_multisampled_render_to_texture`)){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,Ue(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}!0===e&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(k,A),l!==void 0&&(r.viewport=l),y.toneMapping=c}function He(e,t,n){let r=!0===t.isScene?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&Ue(o,t,n,s,c,l)}}function Ue(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),!0===i.transparent&&i.side===2&&!1===i.forceSinglePass?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function We(e,t,n){!0!==t.isScene&&(t=oe);let r=H.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=ge.getParameters(e,i.state,a,t,n),c=ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?fe:de).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ne),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return Ke(e,s),u}else s.uniforms=ge.getUniforms(e),e.onBeforeCompile(s,y),u=ge.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(e.isShaderMaterial||e.isRawShaderMaterial)&&!0!==e.clipping||(d.clippingPlanes=ye.uniform),Ke(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&!0===e.lights}(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function Ge(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ru.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ke(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}Re.setAnimationLoop(function(e){Fe&&Fe(e)}),typeof self<`u`&&Re.setContext(self),this.setAnimationLoop=function(e){Fe=e,ke.setAnimationLoop(e),e===null?Re.stop():Re.start()},ke.addEventListener(`sessionstart`,Ie),ke.addEventListener(`sessionend`,Le),this.render=function(e,t){if(t!==void 0&&!0!==t.isCamera||!0===b)return;if(!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),t.parent===null&&!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),!0===ke.enabled&&!0===ke.isPresenting&&(!0===ke.cameraAutoUpdate&&ke.updateCamera(t),t=ke.getCamera()),!0===e.isScene&&e.onBeforeRender(y,e,t,C),g=ve.get(e,v.length),g.init(t),v.push(g),re.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),L.setFromProjectionMatrix(re),z=this.localClippingEnabled,R=ye.init(this.clippingPlanes,z),h=_e.get(e,_.length),h.init(),_.push(h),!0===ke.enabled&&!0===ke.isPresenting){let e=y.xr.getDepthSensingMesh();e!==null&&ze(e,t,-1/0,y.sortObjects)}ze(e,t,0,y.sortObjects),h.finish(),!0===y.sortObjects&&h.sort(P,F),se=!1===ke.enabled||!1===ke.isPresenting||!1===ke.hasDepthSensing(),se&&xe.addToRenderList(h,e),this.info.render.frame++,!0===R&&ye.beginShadows();let n=g.state.shadowsArray;be.render(n,e,t),!0===R&&ye.endShadows(),!0===this.info.autoReset&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)Ve(r,i,e,n[t]);se&&xe.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Be(h,e,r,r.viewport)}}else i.length>0&&Ve(r,i,e,t),se&&xe.render(e),Be(h,e,t);C!==null&&S===0&&(U.updateMultisampleRenderTarget(C),U.updateRenderTargetMipmap(C)),!0===e.isScene&&e.onAfterRender(y,e,t),Te.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],!0===R&&ye.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=n;let r=H.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||!0===le.has(`WEBGL_multisampled_render_to_texture`)&&(r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let qe=K.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=H.get(e);if(s.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(K.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(s.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&!1===U.useMultisampledRTT(e)?H.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(ee).multiplyScalar(N).floor(),D.copy(te).multiplyScalar(N).floor(),O=I;if(n!==0&&(i=qe),V.bindFramebuffer(K.FRAMEBUFFER,i)&&r&&V.drawBuffers(e,i),V.viewport(E),V.scissor(D),V.setScissorTest(O),a){let r=H.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=H.get(e.texture),i=t;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,n,i)}else if(e!==null&&n!==0){let t=H.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!e||!e.isWebGLRenderTarget)return;let s=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){V.bindFramebuffer(K.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!B.textureFormatReadable(s)||!B.textureTypeReadable(c))return;t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&K.readPixels(t,n,r,i,G.convert(s),G.convert(c),a)}finally{let e=C===null?null:H.get(C).__webglFramebuffer;V.bindFramebuffer(K.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!e||!e.isWebGLRenderTarget)throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!B.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!B.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(K.FRAMEBUFFER,s);let e=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,e),K.bufferData(K.PIXEL_PACK_BUFFER,a.byteLength,K.STREAM_READ),K.readPixels(t,n,r,i,G.convert(c),G.convert(l),0);let o=C===null?null:H.get(C).__webglFramebuffer;V.bindFramebuffer(K.FRAMEBUFFER,o);let u=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await function(e,t,n){return new Promise(function(r,i){setTimeout(function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}},n)})}(K,u,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,e),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,a),K.deleteBuffer(e),K.deleteSync(u),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){!0!==e.isTexture&&(ar(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),K.copyTexSubImage2D(K.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()};let Je=K.createFramebuffer(),Ye=K.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){let o,s,c,l,u,d,f,p,m;!0!==e.isTexture&&(ar(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],a=arguments[3]||0,n=null),a===null&&(i===0?a=0:(ar(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=G.convert(t.format),_=G.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=K.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=K.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,t.unpackAlignment);let y=K.getParameter(K.UNPACK_ROW_LENGTH),b=K.getParameter(K.UNPACK_IMAGE_HEIGHT),x=K.getParameter(K.UNPACK_SKIP_PIXELS),S=K.getParameter(K.UNPACK_SKIP_ROWS),C=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,l),K.pixelStorei(K.UNPACK_SKIP_ROWS,u),K.pixelStorei(K.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(K.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),K.blitFramebuffer(l,u,o,s,f,p,o,s,K.DEPTH_BUFFER_BIT,K.NEAREST);V.bindFramebuffer(K.READ_FRAMEBUFFER,null),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(K.READ_FRAMEBUFFER,Je),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ye);for(let e=0;e<c;e++)w?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,n.__webglTexture,i),T?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,r.__webglTexture,a),i===0?T?K.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):K.copyTexSubImage2D(v,a,f,p,l,u,o,s):K.blitFramebuffer(l,u,o,s,f,p,o,s,K.COLOR_BUFFER_BIT,K.NEAREST);V.bindFramebuffer(K.READ_FRAMEBUFFER,null),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?K.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h);K.pixelStorei(K.UNPACK_ROW_LENGTH,y),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,b),K.pixelStorei(K.UNPACK_SKIP_PIXELS,x),K.pixelStorei(K.UNPACK_SKIP_ROWS,S),K.pixelStorei(K.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&K.generateMipmap(v),V.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return!0!==e.isTexture&&(ar(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),ar(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,V.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=hs._getDrawingBufferColorSpace(e),t.unpackColorSpace=hs._getUnpackColorSpace()}}}));function nd(e){let{imageBase:t,imageHover:r,borderRadius:a=10,radius:o=100,blur:c=.5,circleBoost:l=.5,texture:u=.5,timeSpeed:f=5,hover:p,preview:h=!1}=e;if(!(t&&t.src))return d(`div`,{style:{height:`100%`,width:`100%`,position:`relative`,borderRadius:a},children:d(`div`,{style:{height:`100%`,width:`100%`,position:`relative`,display:`flex`,justifyContent:`center`,alignItems:`center`},children:d(St,{style:{position:`relative`,width:`100%`,height:`100%`,minWidth:0,minHeight:0},title:`Liquid Mask Effect`,description:`Add a base image to create stunning liquid mask effects with gooey animations`})})});let _=n(null),v=n(null),y=n(null),b=n(null),[S,T]=s(!1);i(()=>{let e=()=>{let e=x!==void 0&&x.matchMedia?x.matchMedia(`(pointer: coarse)`).matches:!1,t=x!==void 0&&x.matchMedia?x.matchMedia(`(max-width: 768px)`).matches:!1;T(e||t)};return e(),x.addEventListener(`resize`,e),()=>x.removeEventListener(`resize`,e)},[]);let D=C(1),[O,k]=s(()=>({stiffness:170,damping:26,mass:1})),A=w(1,O),j=n(null),M=n(p?.scale??1.2);i(()=>{M.current=Math.max(1,Math.min(3,p?.scale??1.2))},[p?.scale]),i(()=>{let e=p?.transition||{};if(e&&e.type===`spring`)if(typeof e.stiffness==`number`||typeof e.damping==`number`||typeof e.mass==`number`)k({stiffness:typeof e.stiffness==`number`?e.stiffness:170,damping:typeof e.damping==`number`?e.damping:26,mass:typeof e.mass==`number`?e.mass:1,restDelta:typeof e.restDelta==`number`?e.restDelta:void 0,restSpeed:typeof e.restSpeed==`number`?e.restSpeed:void 0});else{let t=Math.max(0,Math.min(1,e.bounce??0)),n=Math.max(.05,e.duration??.5),r=1-.85*t,i=Math.max(50,Math.min(700,200/n));k({stiffness:i,damping:2*Math.sqrt(i*1)*r,mass:1})}},[p?.transition]),i(()=>{let e=e=>{let t=Math.max(1,Math.min(3,e)),n=v.current;n&&(n.style.transform=`scale(${t})`,n.style.transformOrigin=`50% 50%`,n.style.willChange=`transform`),b.current&&b.current.u_hoverScale&&(b.current.u_hoverScale.value=t)},t=D.on(`change`,e),n=A.on(`change`,e);return e(1),()=>{t?.(),n?.()}},[D,A]);let N=m(e=>{let t=Math.max(1,Math.min(3,e)),n=p?.transition||{};j.current&&typeof j.current.stop==`function`&&(j.current.stop(),j.current=null),n&&n.type===`spring`?A.set(t):n&&n.type===`tween`?j.current=E(D,t,{duration:typeof n.duration==`number`?n.duration:.5,delay:typeof n.delay==`number`?n.delay:0,ease:n.ease}):j.current=E(D,t,{duration:.25,ease:[.44,0,.56,1]})},[p?.transition,D,A]),[P,F]=s({radius:o,blur:c,circleBoost:l,texture:u,timeSpeed:f,preview:h});i(()=>{let e=setTimeout(()=>{F({radius:o,blur:c,circleBoost:l,texture:u,timeSpeed:f,preview:h})},100);return()=>clearTimeout(e)},[o,c,l,u,f,h]);let ee=m(e=>10+(e-10)*(190/990),[]),te=m(e=>.2+e*2.8,[]),I=m(e=>.5+e*3.5,[]),L=m(e=>e*.1,[]),R=m(e=>({freq:2+e*12,strength:e*3,size:1-e*.7}),[]);return i(()=>{if(S)return;let e=_.current,t=v.current,n=y.current;if(!e||!t||!n)return;let i=!1,a=new Bl,o=new ed({canvas:e,alpha:!0,antialias:!0});o.setPixelRatio(Math.min(x.devicePixelRatio,2));let s=Math.max(n.clientWidth,300),c=Math.max(n.clientHeight,200);o.setSize(s,c);let l=new Ml((()=>180*(2*Math.atan(n.clientHeight/2/800))/Math.PI)(),s/c,1,5e3);l.position.set(0,0,800);let u=new ru,d=r?.src||`/random-assets/blue-profile-image.png`,f=u.load(d,()=>{if(f.image){let e=f.image.width/f.image.height;h.u_hoverImageAspect.value=e,i&&o.render(a,l)}});Wo&&(f.colorSpace=Wo),f.minFilter=Wa;let m=R(P.texture),h={u_time:{value:0},u_mouse:{value:new us(.5,.5)},u_progress:{value:0},u_planeRes:{value:new us(1,1)},u_radius:{value:ee(P.radius)},u_blur:{value:te(P.blur)},u_circleBoost:{value:I(P.circleBoost)},u_noiseFreq:{value:m.freq},u_noiseStrength:{value:m.strength},u_noiseSize:{value:m.size},u_timeSpeed:{value:L(P.timeSpeed)},u_hoverScale:{value:1},u_hoverImage:{value:f},u_hoverImageAspect:{value:1},u_containerAspect:{value:1},u_windowSize:{value:new us(x.innerWidth,x.innerHeight)},u_containerOffset:{value:new us(0,0)}};b.current=h;let g=new Yl(1,1,1,1),C=new Dl({uniforms:h,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_progress;
      uniform vec2 u_planeRes;
      uniform float u_radius;
      uniform float u_blur;
      uniform float u_circleBoost;
      uniform float u_noiseFreq;
      uniform float u_noiseStrength;
      uniform float u_noiseSize;
      uniform float u_timeSpeed;
      uniform sampler2D u_hoverImage;
      uniform float u_hoverScale;
      uniform float u_hoverImageAspect;
      uniform float u_containerAspect;
      uniform vec2 u_windowSize;
      uniform vec2 u_containerOffset;

              // Simplex noise 3D from https://github.com/ashima/webgl-noise
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
      float snoise(vec3 v) {
        const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
        const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
        // First corner
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);

        // Other corners
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min( g.xyz, l.zxy );
        vec3 i2 = max( g.xyz, l.zxy );

        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy; // 2.0*C.x = 1/3 = C.y
        vec3 x3 = x0 - D.yyy;      // -1.0 + 3.0 * C.x = -0.5 = -D.y

        // Permutations
        i = mod289(i);
        vec4 p = permute( permute( permute(
                   i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
                 + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
                 + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

        // Gradients: 7x7 points over a square, mapped onto an octahedron.
        float n_ = 0.142857142857; // 1.0/7.0
        vec3  ns = n_ * D.wyz - D.xzx;

        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  // mod(p,7*7)

        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_ );

        vec4 x = x_ *ns.x + ns.yyyy;
        vec4 y = y_ *ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);

        vec4 b0 = vec4( x.xy, y.xy );
        vec4 b1 = vec4( x.zw, y.zw );

        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));

        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

        vec3 p0 = vec3(a0.xy,h.x);
        vec3 p1 = vec3(a0.zw,h.y);
        vec3 p2 = vec3(a1.xy,h.z);
        vec3 p3 = vec3(a1.zw,h.w);

        // Normalise gradients
        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
        p0 *= norm.x;
        p1 *= norm.y;
        p2 *= norm.z;
        p3 *= norm.w;

        // Mix final noise value
        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                      dot(p2,x2), dot(p3,x3) ) );
      }

      // Pixel-based circle implementation
      float circle_pixel(vec2 pixelPos, vec2 mousePixel, float radiusPixels, float blurriness, vec2 resolution){
        float dist = length(pixelPos - mousePixel);
        return 1.0 - smoothstep(
          radiusPixels - (radiusPixels * blurriness),
          radiusPixels + (radiusPixels * blurriness),
          dist
        );
      }

      void main() {
        vec2 uv = vUv;

        // Convert UV coordinates to pixel coordinates
        vec2 pixelPos = uv * u_planeRes;
        vec2 mousePixel = u_mouse * u_planeRes;

        // Convert radius from normalized to pixels (u_radius is now in pixels)
        float radiusPixels = u_radius;

        // Window-relative noise coordinates for consistent grain size across component sizes
        // Convert UV to absolute window coordinates, then normalize by window size
        vec2 windowCoord = (uv * u_planeRes + u_containerOffset) / u_windowSize;
        
        // Apply time speed to ALL time-based movement
        float offx = windowCoord.x + (u_time * u_timeSpeed * 0.1) + sin(windowCoord.y + u_time * u_timeSpeed * 0.1);
        float offy = windowCoord.y - cos(u_time * u_timeSpeed * 0.001) * 0.01;
        
        // Apply noise size scaling for user control over grain size
        float effectiveNoiseFreq = u_noiseFreq / u_noiseSize;
        
        // Apply time speed to multiple noise layers for more dramatic effect
        float n1 = snoise(vec3(offx * effectiveNoiseFreq, offy * effectiveNoiseFreq, u_time * u_timeSpeed)) - 1.0;
        float n2 = snoise(vec3(offx * effectiveNoiseFreq * 0.5, offy * effectiveNoiseFreq * 0.5, u_time * u_timeSpeed * 0.7)) - 1.0;
        float n = (n1 + n2 * 0.5) * 0.7;

        // Pixel-based circle calculation
        float c = circle_pixel(pixelPos, mousePixel, radiusPixels, u_blur, u_planeRes) * u_circleBoost * u_progress;
        float finalMask = smoothstep(0.4, 0.5, (n * u_noiseStrength) + pow(c, 2.0));

        // Responsive UV mapping for hover image (maintains aspect ratio like object-fit: cover)
        vec2 responsiveUV = uv;
        
        // Ensure we're not getting NaN or invalid values
        if (u_hoverImageAspect > 0.0 && u_containerAspect > 0.0) {
            if (u_hoverImageAspect > u_containerAspect) {
              // Image is wider than container - scale to fit height
              float scale = u_containerAspect / u_hoverImageAspect;
              responsiveUV.x = (uv.x - 0.5) * scale + 0.5;
            } else {
              // Image is taller than container - scale to fit width
              float scale = u_hoverImageAspect / u_containerAspect;
              responsiveUV.y = (uv.y - 0.5) * scale + 0.5;
            }
        } else {
            // Fallback to original UV if aspect ratios are invalid
            responsiveUV = uv;
        }

        // Sample the hover image with responsive UV mapping and apply the mask
        responsiveUV = (responsiveUV - vec2(0.5)) / max(u_hoverScale, 1.0) + vec2(0.5);
        vec4 hoverColor = texture2D(u_hoverImage, responsiveUV);
        
        // Output the hover image with mask applied as alpha
        gl_FragColor = vec4(hoverColor.rgb, hoverColor.a * finalMask);
      }
    `,transparent:!0}),w=new wl(g,C);a.add(w);let T=new us,E=new us,D=()=>{let e=Math.max(n.clientWidth,2),t=Math.max(n.clientHeight,2);T.set(e,t),E.set(0,0),w.position.set(0,0,0),w.scale.set(e,t,1),o.setSize(e,t,!1),l.aspect=e/t,l.updateProjectionMatrix(),l.position.z=800,l.lookAt(0,0,0),h.u_planeRes.value.set(e,t),h.u_windowSize.value.set(x.innerWidth,x.innerHeight);let r=n.getBoundingClientRect();h.u_containerOffset.value.set(r.left,r.top);let s=e/t;if(h.u_containerAspect.value=s,f.image){let e=f.image.width/f.image.height;h.u_hoverImageAspect.value=e}i&&o.render(a,l)};D();let O=0,k=0,A=new ou,j=()=>{let e=ce.current()===ce.canvas,t=n.getBoundingClientRect().top<x.innerHeight&&n.getBoundingClientRect().bottom>0;return e&&P.preview||!e&&t},F=()=>{if(!j()){i=!1;return}i=!0,k=requestAnimationFrame(F),h.u_time.value+=A.getDelta(),h.u_blur.value=te(P.blur),h.u_circleBoost.value=I(P.circleBoost);let e=R(P.texture);h.u_noiseFreq.value=e.freq,h.u_noiseStrength.value=e.strength,h.u_noiseSize.value=e.size,h.u_timeSpeed.value=L(P.timeSpeed),ce.current()===ce.canvas&&P.preview?(O=1,h.u_mouse.value.set(.5,.5),h.u_radius.value=ee(P.radius),h.u_noiseFreq.value=e.freq*1.25):(h.u_radius.value=ee(P.radius),h.u_noiseStrength.value=e.strength),h.u_progress.value+=(O-h.u_progress.value)*.08,o.render(a,l)};j()&&F();let z=null,ne=()=>{z||=setTimeout(()=>{D(),i&&o.render(a,l),z=null},100)},re=new ResizeObserver(e=>{e.forEach(e=>{let{width:t,height:n}=e.contentRect;(t!==T.x||n!==T.y)&&D()}),ne()});re.observe(n),x.addEventListener(`resize`,ne);let ie=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&!i&&j()&&F()})},{root:null,rootMargin:`50px`,threshold:.01});ie.observe(n);let ae=e=>{if(ce.current()===ce.canvas&&P.preview)return;!i&&j()&&F();let t=n.getBoundingClientRect(),r=(e.clientX-t.left)/t.width,a=1-(e.clientY-t.top)/t.height;h.u_mouse.value.set(Math.max(0,Math.min(1,r)),Math.max(0,Math.min(1,a)))},oe=()=>{ce.current()===ce.canvas&&P.preview||(O=1,p&&p.enabled&&N(M.current),!i&&j()&&F())},se=()=>{ce.current()===ce.canvas&&P.preview||(O=0,p&&p.enabled&&N(1))};return n.addEventListener(`mousemove`,ae),n.addEventListener(`mouseenter`,oe),n.addEventListener(`mouseleave`,se),()=>{k&&cancelAnimationFrame(k),re.disconnect(),ie.disconnect(),x.removeEventListener(`resize`,ne),z&&clearTimeout(z),n.removeEventListener(`mousemove`,ae),n.removeEventListener(`mouseenter`,oe),n.removeEventListener(`mouseleave`,se),g.dispose(),C.dispose(),o.dispose()}},[P.radius,P.blur,P.circleBoost,P.texture,P.timeSpeed,P.preview,t?.positionX,t?.positionY,r?.positionX,r?.positionY,ee,te,I,R,L,S]),g(`div`,{ref:y,style:{width:`100%`,height:`100%`,position:`relative`,display:`flex`,alignItems:`center`,justifyContent:`center`,borderRadius:a,overflow:`clip`,...e.style},children:[d(`figure`,{style:{width:`100%`,height:`100%`,maxWidth:`100%`,flex:`0 0 auto`,margin:0,padding:0,position:`absolute`,zIndex:1},children:d(`img`,{ref:v,src:t?.src,srcSet:t?.srcSet,alt:t?.alt||`Base image`,draggable:!1,style:{width:`100%`,height:`100%`,objectFit:`cover`,objectPosition:`${t?.positionX||`50%`} ${t?.positionY||`50%`}`,margin:0,padding:0,userSelect:`none`,pointerEvents:`none`}})}),!S&&d(`canvas`,{ref:_,id:`stage`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,zIndex:3,pointerEvents:`none`,opacity:1,minWidth:`100%`,minHeight:`100%`,maxWidth:`100%`,maxHeight:`100%`}})]})}var rd=e((()=>{r(),_(),y(),k(),td(),ue(),Ct(),ne(nd,{preview:{type:G.Boolean,title:`Preview`,defaultValue:!1,enabledTitle:`On`,disabledTitle:`Off`},imageBase:{type:G.ResponsiveImage,title:`Base`},imageHover:{type:G.ResponsiveImage,title:`Hover`},borderRadius:{type:G.Number,title:`Radius`,min:0,max:100,step:1,defaultValue:10,unit:`px`},radius:{type:G.Number,title:`Size`,min:10,max:1e3,step:10,defaultValue:100,unit:`px`},blur:{type:G.Number,title:`Interaction`,min:0,max:1,step:.01,defaultValue:.5,unit:``},circleBoost:{type:G.Number,title:`Boost`,min:0,max:1,step:.01,defaultValue:.5,unit:``},texture:{type:G.Number,title:`Texture`,min:0,max:1,step:.1,defaultValue:.5,unit:``},timeSpeed:{type:G.Number,title:`Speed`,min:0,max:10,step:.5,defaultValue:5,unit:``},hover:{type:G.Object,title:`Hover`,description:`More components at [Framer University](https://frameruni.link/cc).`,controls:{enabled:{type:G.Boolean,title:`Enabled`,defaultValue:!1,enabledTitle:`On`,disabledTitle:`Off`},scale:{type:G.Number,title:`Scale`,min:1,max:3,step:.1,defaultValue:1.2,unit:`x`,hidden:e=>!e.enabled},transition:{type:G.Transition,title:`Transition`,defaultValue:{type:`tween`,duration:.5,ease:[.44,0,.56,1],delay:0},hidden:e=>!e.enabled}}}}),nd.displayName=`Liquid Mask`})),id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd=e((()=>{_(),ue(),k(),y(),rd(),id=B(nd),ad=`framer-pnbHu`,od={An8lKCLOv:`framer-v-1jd4iix`},sd={bounce:.2,delay:0,duration:.4,type:`spring`},cd=e=>typeof e==`object`&&e&&typeof e.src==`string`?e:typeof e==`string`?{src:e}:void 0,ld=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},ud=S.create(a),dd=({base:e,boost:t,height:n,hover:r,id:i,interaction:a,radius:o,size:s,speed:c,texture:l,title:u,width:d,year:f,...p})=>({...p,B53B5PCt3:o??p.B53B5PCt3??8,dKPOCxaVp:a??p.dKPOCxaVp??.35,dphVkv7vH:t??p.dphVkv7vH??.95,ETbvoMQCU:r??p.ETbvoMQCU??{pixelHeight:2480,pixelWidth:1984,src:`https://framerusercontent.com/images/JhsiuIE3BDiqeb03HrC6zefFAas.png?scale-down-to=512&width=1984&height=2480`,srcSet:`https://framerusercontent.com/images/JhsiuIE3BDiqeb03HrC6zefFAas.png?scale-down-to=1024&width=1984&height=2480 819w,https://framerusercontent.com/images/JhsiuIE3BDiqeb03HrC6zefFAas.png?scale-down-to=2048&width=1984&height=2480 1638w,https://framerusercontent.com/images/JhsiuIE3BDiqeb03HrC6zefFAas.png?width=1984&height=2480 1984w`},gDMKdRxl4:s??p.gDMKdRxl4??500,N4S3R3EKh:c??p.N4S3R3EKh??4.5,Qykma69F0:f??p.Qykma69F0??`2022`,WX3UOGajS:l??p.WX3UOGajS??.5,X1CbIyRMd:u??p.X1CbIyRMd??`Website design, Development`,ZCsAtdIZF:e??p.ZCsAtdIZF??{pixelHeight:2480,pixelWidth:1984,src:`https://framerusercontent.com/images/AtfNQfYeHwPV1wCOqd4ZmRSBexw.png?scale-down-to=512&width=1984&height=2480`,srcSet:`https://framerusercontent.com/images/AtfNQfYeHwPV1wCOqd4ZmRSBexw.png?scale-down-to=1024&width=1984&height=2480 819w,https://framerusercontent.com/images/AtfNQfYeHwPV1wCOqd4ZmRSBexw.png?scale-down-to=2048&width=1984&height=2480 1638w,https://framerusercontent.com/images/AtfNQfYeHwPV1wCOqd4ZmRSBexw.png?width=1984&height=2480 1984w`}}),fd=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),pd=be(f(function(e,t){let r=n(null),i=t??r,o=b(),{activeLocale:s,setLocale:c}=de();xe();let{style:l,className:u,layoutId:f,variant:p,X1CbIyRMd:m,Qykma69F0:h,ZCsAtdIZF:_,ETbvoMQCU:v,B53B5PCt3:y,gDMKdRxl4:x,dKPOCxaVp:C,dphVkv7vH:w,WX3UOGajS:T,N4S3R3EKh:E,...D}=dd(e),{baseVariant:k,classNames:j,clearLoadingGesture:M,gestureHandlers:N,gestureVariant:P,isLoading:F,setGestureState:ee,setVariant:te,variants:L}=ae({defaultVariant:`An8lKCLOv`,ref:i,variant:p,variantClassNames:od}),R=fd(e,L),z=I(ad);return d(O,{id:f??o,children:d(ud,{animate:L,initial:!1,children:d(ld,{value:sd,children:g(S.div,{...D,...N,className:I(z,`framer-1jd4iix`,u,j),"data-framer-name":`Variant 1`,layoutDependency:R,layoutId:`An8lKCLOv`,ref:i,style:{...l},children:[d(W,{children:d(A,{className:`framer-7pj3c-container`,isAuthoredByUser:!0,isModuleExternal:!0,layoutDependency:R,layoutId:`NMkV4GwXi-container`,nodeId:`NMkV4GwXi`,rendersWithMotion:!0,scopeId:`I3YV0COxa`,children:d(nd,{blur:C,borderRadius:y,circleBoost:w,height:`100%`,hover:{enabled:!0,scale:1.1,transition:{bounce:0,delay:0,duration:.8,type:`spring`}},id:`NMkV4GwXi`,imageBase:cd(_),imageHover:cd(v),layoutId:`NMkV4GwXi`,preview:!0,radius:x,style:{height:`100%`,width:`100%`},texture:T,timeSpeed:E,width:`100%`})})}),g(S.div,{className:`framer-69kums`,"data-framer-name":`Info`,layoutDependency:R,layoutId:`r6EvuRaMo`,children:[g(S.div,{className:`framer-12hweq0`,"data-framer-name":`Content`,layoutDependency:R,layoutId:`uuli49EY7`,children:[d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(S.p,{style:{"--font-selector":`RlI7SW50ZXJEaXNwbGF5`,"--framer-font-family":`"Inter Display", "Inter Display Placeholder", sans-serif`,"--framer-text-color":`var(--extracted-r6o4lv, var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255)))`},children:`Website design, Development`})}),className:`framer-8b1qr`,fonts:[`FR;InterDisplay`],layoutDependency:R,layoutId:`M1W_w3PCN`,style:{"--extracted-r6o4lv":`var(--token-20608b9f-0145-4a1e-b971-ee948ebbb015, rgb(255, 255, 255))`,"--framer-link-text-color":`rgb(0, 153, 255)`,"--framer-link-text-decoration":`underline`},text:m,verticalAlignment:`top`,withExternalLayout:!0}),d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(S.p,{style:{"--font-selector":`RlI7SW50ZXJEaXNwbGF5`,"--framer-font-family":`"Inter Display", "Inter Display Placeholder", sans-serif`,"--framer-text-color":`var(--extracted-r6o4lv, var(--token-82b5832e-a0cf-4abf-84b4-daf77b132a71, rgb(81, 86, 90)))`},children:`2022`})}),className:`framer-1hsfiva`,fonts:[`FR;InterDisplay`],layoutDependency:R,layoutId:`V6z62vpYZ`,style:{"--extracted-r6o4lv":`var(--token-82b5832e-a0cf-4abf-84b4-daf77b132a71, rgb(81, 86, 90))`,"--framer-link-text-color":`rgb(0, 153, 255)`,"--framer-link-text-decoration":`underline`},text:h,verticalAlignment:`top`,withExternalLayout:!0})]}),d(S.div,{className:`framer-f2bmyo`,"data-framer-name":`Line`,layoutDependency:R,layoutId:`BScOLl_lr`,style:{backgroundColor:`var(--token-82b5832e-a0cf-4abf-84b4-daf77b132a71, rgb(81, 86, 90))`}})]})]})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-pnbHu.framer-dzawam, .framer-pnbHu .framer-dzawam { display: block; }`,`.framer-pnbHu.framer-1jd4iix { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,`.framer-pnbHu .framer-7pj3c-container { flex: none; height: 390px; position: relative; width: 300px; }`,`.framer-pnbHu .framer-69kums { align-content: center; align-items: center; align-self: stretch; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: auto; }`,`.framer-pnbHu .framer-12hweq0 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: hidden; padding: 0px; position: relative; width: 300px; z-index: 4; }`,`.framer-pnbHu .framer-8b1qr, .framer-pnbHu .framer-1hsfiva { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,`.framer-pnbHu .framer-f2bmyo { flex: none; height: 1px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`],`framer-pnbHu`),md=pd,pd.displayName=`Card`,pd.defaultProps={height:450,width:300},ne(pd,{X1CbIyRMd:{defaultValue:`Website design, Development`,displayTextArea:!1,title:`Title`,type:G.String},Qykma69F0:{defaultValue:`2022`,displayTextArea:!1,title:`Year`,type:G.String},ZCsAtdIZF:{__defaultAssetReference:`data:framer/asset-reference,AtfNQfYeHwPV1wCOqd4ZmRSBexw.png?originalFilename=image.png&preferredSize=auto`,title:`Base`,type:G.ResponsiveImage},ETbvoMQCU:{__defaultAssetReference:`data:framer/asset-reference,JhsiuIE3BDiqeb03HrC6zefFAas.png?originalFilename=image.png&preferredSize=auto`,title:`Hover`,type:G.ResponsiveImage},B53B5PCt3:{defaultValue:8,max:100,min:0,step:1,title:`Radius`,type:G.Number},gDMKdRxl4:{defaultValue:500,max:1e3,min:10,step:10,title:`Size`,type:G.Number},dKPOCxaVp:{defaultValue:.35,max:1,min:0,step:.01,title:`Interaction`,type:G.Number},dphVkv7vH:{defaultValue:.95,max:1,min:0,step:.01,title:`Boost`,type:G.Number},WX3UOGajS:{defaultValue:.5,max:1,min:0,step:.1,title:`Texture`,type:G.Number},N4S3R3EKh:{defaultValue:4.5,max:10,min:0,step:.5,title:`Speed`,type:G.Number}}),ve(pd,[{explicitInter:!0,fonts:[{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`/mirror-assets/framerusercontent.com/assets/2uIBiALfCHVpWbHqRMZutfT7giU.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`/mirror-assets/framerusercontent.com/assets/Zwfz6xbVe5pmcWRJRgBDHnMkOkI.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+1F00-1FFF`,url:`/mirror-assets/framerusercontent.com/assets/U9LaDDmbRhzX3sB8g8glTy5feTE.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0370-03FF`,url:`/mirror-assets/framerusercontent.com/assets/tVew2LzXJ1t7QfxP1gdTIdj2o0g.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`/mirror-assets/framerusercontent.com/assets/DF7bjCRmStYPqSb945lAlMfCCVQ.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`/mirror-assets/framerusercontent.com/assets/bHYNJqzTyl2lqvmMiRRS6Y16Es.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`/mirror-assets/framerusercontent.com/assets/vebZUMjGyKkYsfcY73iwWTzLNag.woff2`,weight:`400`}]},...id],{supportsExplicitInterCodegen:!0})}));function gd(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var _d,vd,yd,bd,xd,Sd,Cd,wd,Td,Ed,Dd,Od,kd,Ad,jd=e((()=>{_(),ue(),k(),y(),Ke(),_d=B(Je),vd=R(Je),yd=[`I47H8BErC`,`ofFDKHKv0`,`crTznHrn7`],bd=`framer-NStpE`,xd={crTznHrn7:`framer-v-dpmqvo`,I47H8BErC:`framer-v-bsa5bo`,ofFDKHKv0:`framer-v-umk9q3`},Sd={delay:.1,duration:.6,ease:[.44,0,.56,1],type:`tween`},Cd=e=>typeof e==`object`&&e&&typeof e.src==`string`?e:typeof e==`string`?{src:e}:void 0,wd=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},Td=S.create(a),Ed={"Variant 3":`crTznHrn7`,Default:`I47H8BErC`,Video:`ofFDKHKv0`},Dd=({file:e,height:t,id:n,image:r,logo:i,width:a,...o})=>({...o,SXjjKopWL:i??o.SXjjKopWL??{alt:``,pixelHeight:87,pixelWidth:230,src:`/mirror-assets/framerusercontent.com/images/liDp6RqOmZpoiyriU2da9i9ZRNM__59bf1dd5d3.png`},variant:Ed[o.variant]??o.variant??`I47H8BErC`,vH_Dks4GI:e??o.vH_Dks4GI,VypX2yAlC:r??o.VypX2yAlC??{pixelHeight:1200,pixelWidth:1200,src:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200`,srcSet:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200 512w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=1024&width=1200&height=1200 1024w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?width=1200&height=1200 1200w`}}),Od=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),kd=be(f(function(e,t){let r=n(null),i=t??r,a=b(),{activeLocale:o,setLocale:s}=de(),c=xe(),{style:l,className:u,layoutId:f,variant:p,VypX2yAlC:m,SXjjKopWL:h,vH_Dks4GI:_,...v}=Dd(e),{baseVariant:y,classNames:x,clearLoadingGesture:C,gestureHandlers:w,gestureVariant:T,isLoading:E,setGestureState:D,setVariant:k,variants:j}=ae({cycleOrder:yd,defaultVariant:`I47H8BErC`,ref:i,variant:p,variantClassNames:xd}),M=Od(e,j),N=I(bd),P=()=>y===`ofFDKHKv0`,F=()=>y===`crTznHrn7`;return d(O,{id:f??a,children:d(Td,{animate:j,initial:!1,children:d(wd,{value:Sd,children:g(S.div,{...v,...w,className:I(N,`framer-bsa5bo`,u,x),"data-framer-name":`Default`,layoutDependency:M,layoutId:`I47H8BErC`,ref:i,style:{borderBottomLeftRadius:10,borderBottomRightRadius:10,borderTopLeftRadius:10,borderTopRightRadius:10,...l},...gd({crTznHrn7:{"data-framer-name":`Variant 3`},ofFDKHKv0:{"data-framer-name":`Video`}},y,T),children:[P()&&d(W,{children:d(A,{className:`framer-g69bb5-container`,isAuthoredByUser:!0,isModuleExternal:!0,layoutDependency:M,layoutId:`Xk9CqLqBE-container`,nodeId:`Xk9CqLqBE`,rendersWithMotion:!0,scopeId:`SbmZygs_6`,children:d(Je,{backgroundColor:`rgba(0, 0, 0, 0)`,borderRadius:0,bottomLeftRadius:0,bottomRightRadius:0,controls:!1,height:`100%`,id:`Xk9CqLqBE`,isMixedBorderRadius:!1,layoutId:`Xk9CqLqBE`,loop:!0,muted:!0,objectFit:`cover`,playing:!0,posterEnabled:!0,srcFile:_,srcType:`Upload`,srcUrl:`https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,startTime:0,style:{height:`100%`,width:`100%`},topLeftRadius:0,topRightRadius:0,volume:25,width:`100%`})})}),F()&&d(Se,{background:{alt:``,fit:`fill`,pixelHeight:1200,pixelWidth:1200,...Cd(m),positionX:`center`,positionY:`center`},className:`framer-1pc25j8`,draggable:`false`,layoutDependency:M,layoutId:`zmEboEVok`,style:{filter:`brightness(1)`,WebkitFilter:`brightness(1)`},...gd({crTznHrn7:{background:{alt:``,fit:`fill`,loading:L((c?.y||0)+0),pixelHeight:1200,pixelWidth:1200,sizes:c?.width||`100vw`,...Cd(m),positionX:`center`,positionY:`center`}}},y,T)}),d(S.div,{className:`framer-1guyd7a`,"data-framer-name":`Text`,layoutDependency:M,layoutId:`oh02drDWy`,children:d(Se,{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-31)/2+0+0)+0+0),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 1)`,...Cd(h),positionX:`center`,positionY:`center`},className:`framer-d8cjjf`,"data-framer-name":`675d4cbc10e6dcb01229787c Cairo Logo Black 2`,fitImageDimension:`height`,layoutDependency:M,layoutId:`vyJrR8eK1`,...gd({crTznHrn7:{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-31)/2+0+0)+0+0),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 0.4)`,...Cd(h),positionX:`center`,positionY:`center`}}},y,T)})})]})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-NStpE.framer-1p9yluf, .framer-NStpE .framer-1p9yluf { display: block; }`,`.framer-NStpE.framer-bsa5bo { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 215px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 320px; will-change: var(--framer-will-change-override, transform); }`,`.framer-NStpE .framer-g69bb5-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,`.framer-NStpE .framer-1pc25j8 { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,`.framer-NStpE .framer-1guyd7a { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; user-select: none; width: 40%; z-index: 1; }`,`.framer-NStpE .framer-d8cjjf { flex: none; height: auto; overflow: visible; position: relative; width: 250%; }`,`.framer-NStpE.framer-v-dpmqvo .framer-d8cjjf { width: 100%; }`],`framer-NStpE`),Ad=kd,kd.displayName=`Client Card 2`,kd.defaultProps={height:215,width:320},ne(kd,{variant:{options:[`I47H8BErC`,`ofFDKHKv0`,`crTznHrn7`],optionTitles:[`Default`,`Video`,`Variant 3`],title:`Variant`,type:G.Enum},VypX2yAlC:{__defaultAssetReference:`data:framer/asset-reference,LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?originalFilename=418b82bd-5063-4a2a-8c5a-5fb14b62764b.jpeg&preferredSize=auto`,title:`Image`,type:G.ResponsiveImage},SXjjKopWL:{__defaultAssetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`,__vekterDefault:{alt:``,assetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`},title:`Logo`,type:G.ResponsiveImage},vH_Dks4GI:vd?.srcFile&&{...vd.srcFile,__defaultAssetReference:``,description:void 0,hidden:void 0,title:`File`}}),ve(kd,[{explicitInter:!0,fonts:[]},..._d],{supportsExplicitInterCodegen:!0})}));function Md(e){let t=Te({state:Object.freeze({...e})}),n=e=>{typeof e==`function`&&(e=e(t.state)),t.state=Object.freeze({...t.state,...e})},r=typeof e==`object`?Object.freeze({...e}):e,a=new Set,o=e=>{typeof e==`function`&&(e=e(r)),r=typeof e==`object`?Object.freeze({...r,...e}):e,a.forEach(e=>e(r))};function c(){let[e,c]=s(r);return i(()=>(a.add(c),()=>a.delete(c)),[]),se()===!0?(se(),[t.state,n]):[e,o]}return c}var Nd=e((()=>{y(),ue()})),Pd=e((()=>{Nd()})),Fd,Id=e((()=>{r(),_(),ue(),Pd(),Fd=({title:e,description:t,containerStyle:n})=>g(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,textAlign:`center`,justifyContent:`center`,backgroundColor:`rgba(136, 85, 255, 0.1)`,overflow:`hidden`,...n},children:[d(`span`,{role:`img`,"aria-label":`icon`,style:{fontSize:`32px`},children:`✨`}),g(`div`,{style:{maxWidth:`240px`},children:[d(`h1`,{style:{fontSize:11,color:`#96F`,fontWeight:600},children:e}),d(`p`,{style:{fontSize:11,color:`rgba(153, 102, 255, 0.7)`,lineHeight:1.5},children:t})]})]}),G.Object,G.Color,G.Number,G.Number,G.Number,G.Enum,G.Number,Md({initialLimit:void 0,initialOffset:void 0,limit:void 0,offset:void 0,totalItems:void 0,page:1,searchQuery:``,totalPages:void 0})})),Ld=e((()=>{Id()}));function Rd(e){let{style:t,draggingOptions:{withDragging:n,withSnapBack:r,transition:a},rotationOptions:{withRotationLimitX:c,withRotationLimitY:l,maxX:u,maxY:f,minX:p,minY:m},perspectiveOptions:{withPerspective:h,perspectiveValue:g},sensitivity:_}=e,v=Array.isArray(e.children)?e.children[0]:e.children;if(!v||v.length===0)return d(Fd,{title:`Set Up the Component`,description:`Connect a frame to the component.`,containerStyle:{...e.style,width:`400px`,height:`200px`,borderRadius:e.borderRadius}});let[y,b]=s(!1),T=C(0),E=C(0),D=n?a:{duration:0},O=w(T,D),k=w(E,D),[A,j]=s({x:0,y:0}),[M,N]=s({clientX:0,clientY:0});i(()=>{let e=e=>{y&&e.preventDefault();let t=e.type.startsWith(`touch`),i=t?e.touches[0].clientX:e.clientX,a=t?e.touches[0].clientY:e.clientY,{innerWidth:o,innerHeight:s}=x,d,h;if(n)if(y){let e=i-M.clientX,t=(a-M.clientY)/(10/_),n=-e/(10/_);d=A.x-t,h=A.y-n}else r?(d=0,h=0):(d=T.get(),h=E.get());else{let e=_/10,t=(a/s-.5)*e,n=(i/o-.5)*e;d=-t*180,h=n*180}c&&(d=Math.max(-p,Math.min(u,d))),l&&(h=Math.max(-m,Math.min(f,h))),T.set(d),E.set(h)};return x.addEventListener(`mousemove`,e),x.addEventListener(`touchmove`,e),()=>{x.removeEventListener(`mousemove`,e),x.removeEventListener(`touchmove`,e)}},[y,n,r,c,l,u,f,_]),i(()=>{!y&&n&&r&&(T.set(0),E.set(0))},[y]);let P=e=>{let t=e.type.startsWith(`touch`),n=t?e.touches[0].clientX:e.clientX,r=t?e.touches[0].clientY:e.clientY;b(!0),j({x:T.get(),y:E.get()}),N({clientX:n,clientY:r})},F=()=>b(!1),ee=o(v,{style:{...v.props.style,transformStyle:`preserve-3d`}});return d(S.div,{onPanStart:P,onPanEnd:F,onTouchStart:P,onTouchEnd:F,style:{...t,rotateX:O,rotateY:k,transformStyle:`preserve-3d`,transformPerspective:h?g:void 0,userSelect:`none`,touchAction:`none`},children:ee})}var zd=e((()=>{r(),_(),ue(),y(),k(),Ld(),Rd.displayName=`3D Look`,ne(Rd,{children:{title:`Element`,type:G.ComponentInstance},sensitivity:{title:`Sensitivity`,type:G.Number,defaultValue:2,step:1,displayStepper:!0,min:1,max:10},draggingOptions:{type:G.Object,title:`Dragging`,controls:{withDragging:{title:`Enable`,type:G.Boolean,defaultValue:!1},transition:{title:`Transition`,type:G.Transition,defaultValue:{type:`spring`,stiffness:600,damping:100},hidden(e){return!e.withDragging}},withSnapBack:{title:`Snap Back`,type:G.Boolean,defaultValue:!1,hidden(e){return!e.withDragging}}}},rotationOptions:{type:G.Object,title:`Rota. Limit`,controls:{withRotationLimitX:{title:`Limit X`,type:G.Boolean,defaultValue:!1},maxX:{title:`Max X`,type:G.Number,defaultValue:90,step:1,displayStepper:!0,min:0,max:void 0,hidden(e){return!e.withRotationLimitX}},minX:{title:`Min X`,type:G.Number,defaultValue:90,step:1,displayStepper:!0,min:0,max:void 0,hidden(e){return!e.withRotationLimitX}},withRotationLimitY:{title:`Limit Y`,type:G.Boolean,defaultValue:!1},maxY:{title:`Max Y`,type:G.Number,defaultValue:90,step:1,displayStepper:!0,min:0,max:void 0,hidden(e){return!e.withRotationLimitY}},minY:{title:`Min Y`,type:G.Number,defaultValue:90,step:1,displayStepper:!0,min:0,max:void 0,hidden(e){return!e.withRotationLimitY}}}},perspectiveOptions:{type:G.Object,title:`Perspective`,description:`Need help with the component? Watch [this video](https://youtu.be/WdMR737ptFs).
More components at [Framer University](https://frameruni.link/cc).`,controls:{withPerspective:{title:`Enable`,type:G.Boolean,defaultValue:!1},perspectiveValue:{title:`Value`,type:G.Number,defaultValue:1200,step:100,min:500,max:5e3,hidden(e){return!e.withPerspective}}}}})}));function Bd(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,Xd,Zd,Qd,$d,ef,tf,nf,rf,af=e((()=>{_(),ue(),k(),y(),zd(),Vd=j(Se),Hd=j(S.div),Ud=B(Rd),Wd=[`WLfnuBdGV`,`Y5R9Cah3u`],Gd=`framer-LU8Bx`,Kd={WLfnuBdGV:`framer-v-slvrun`,Y5R9Cah3u:`framer-v-1q5f6u7`},qd={damping:60,delay:0,mass:1,stiffness:500,type:`spring`},Jd={delay:0,duration:20,ease:[0,0,1,1],type:`tween`},Yd={opacity:1,rotate:0,rotateX:0,rotateY:360,scale:1,skewX:0,skewY:0,x:0,y:0},Xd=(e,t)=>`translate(-50%, -50%) ${t}`,Zd=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},Qd=S.create(a),$d={Default:`WLfnuBdGV`,Variant:`Y5R9Cah3u`},ef=({height:e,id:t,width:n,...r})=>({...r,variant:$d[r.variant]??r.variant??`WLfnuBdGV`}),tf=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),nf=be(f(function(e,t){let r=n(null),i=t??r,a=b(),{activeLocale:o,setLocale:s}=de();xe();let{style:c,className:l,layoutId:u,variant:f,...p}=ef(e),{baseVariant:m,classNames:h,clearLoadingGesture:_,gestureHandlers:v,gestureVariant:y,isLoading:x,setGestureState:C,setVariant:w,variants:T}=ae({cycleOrder:Wd,defaultVariant:`WLfnuBdGV`,ref:i,variant:f,variantClassNames:Kd}),E=tf(e,T),D=I(Gd);return d(O,{id:u??a,children:d(Qd,{animate:T,initial:!1,children:d(Zd,{value:qd,children:d(S.div,{...p,...v,className:I(D,`framer-slvrun`,l,h),"data-framer-name":`Default`,layoutDependency:E,layoutId:`WLfnuBdGV`,ref:i,style:{...c},...Bd({Y5R9Cah3u:{"data-framer-name":void 0}},m,y),children:d(W,{children:d(A,{className:`framer-1nxjlk3-container`,isAuthoredByUser:!0,isModuleExternal:!0,layoutDependency:E,layoutId:`EB0Nl5BaO-container`,nodeId:`EB0Nl5BaO`,rendersWithMotion:!0,scopeId:`vE19yTI8h`,children:d(Rd,{draggingOptions:{transition:{damping:100,delay:0,mass:1,stiffness:600,type:`spring`},withDragging:!1,withSnapBack:!1},height:`100%`,id:`EB0Nl5BaO`,layoutId:`EB0Nl5BaO`,perspectiveOptions:{perspectiveValue:900,withPerspective:!0},rotationOptions:{maxX:0,maxY:90,minX:90,minY:90,withRotationLimitX:!1,withRotationLimitY:!1},sensitivity:7,width:`100%`,children:d(S.div,{className:`framer-1qxl7va`,"data-framer-name":`3D Carousel`,layoutDependency:E,layoutId:`CWAI7X8CX`,children:g(Hd,{__framer__loop:Yd,__framer__loopEffectEnabled:!0,__framer__loopPauseOffscreen:!0,__framer__loopRepeatDelay:0,__framer__loopRepeatType:`loop`,__framer__loopTransition:Jd,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,className:`framer-1ct43ay`,"data-framer-name":`Videos`,layoutDependency:E,layoutId:`aOkcltih4`,style:{rotate:-20,rotateX:-20,rotateY:-5,scale:.8},children:[d(S.div,{className:`framer-1ituir4`,"data-framer-name":`SPACER`,layoutDependency:E,layoutId:`xj8op29pB`,style:{originX:0}}),d(S.div,{className:`framer-lljukc`,"data-framer-name":`Videp Wrap`,layoutDependency:E,layoutId:`YxHuAQIZi`,style:{originX:0},children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450 800w`},className:`framer-sfoppi`,layoutDependency:E,layoutId:`DuWiYkal8`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-15ys6qp`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`Kbv1HMY0O`,style:{originX:0,rotateY:30},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450 800w`},className:`framer-lm172c`,layoutDependency:E,layoutId:`qMps8sfgO`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-j0zf85`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`CfvBOGxpU`,style:{originX:0,rotateY:60},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450 800w`},className:`framer-1r755e8`,layoutDependency:E,layoutId:`qIm9Pu98n`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-btkmbq`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`ON6V2fay5`,style:{originX:0,rotateY:90},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450 800w`},className:`framer-7wq2e7`,layoutDependency:E,layoutId:`IdGD6i_r0`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-cteujp`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`PWGX71Di6`,style:{originX:0,rotateY:120},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450 800w`},className:`framer-ngqgkq`,layoutDependency:E,layoutId:`QbHFWwLhy`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-cy758l`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`JTsfu6K4b`,style:{originX:0,rotateY:150},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450 800w`},className:`framer-1614x21`,layoutDependency:E,layoutId:`lxLwAbGQh`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-vyjxoh`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`kdyjZPzNv`,style:{originX:0,rotateY:180},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450 800w`},className:`framer-9aq06r`,layoutDependency:E,layoutId:`gjv2KhREN`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-1u5kzh1`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`XjG52_vHj`,style:{originX:0,rotateY:210},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450 800w`},className:`framer-vgsc85`,layoutDependency:E,layoutId:`WdXx_FOUm`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-ow0eg4`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`VMQoK9yRH`,style:{originX:0,rotateY:240},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450 800w`},className:`framer-pf8whg`,layoutDependency:E,layoutId:`IQ02YVqOp`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-1wjsbt1`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`h2BX3bYsP`,style:{originX:0,rotateY:270},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450 800w`},className:`framer-1cl0c9v`,layoutDependency:E,layoutId:`Z34Lv9YEJ`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-18usl3s`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`Z8nTrwVpG`,style:{originX:0,rotateY:300},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/6qGdTq8puqkHpldfoScDeWyzbu0.webp?width=800&height=450 800w`},className:`framer-1bqif45`,layoutDependency:E,layoutId:`Z1ZoPk7aH`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})}),d(S.div,{className:`framer-wabjgu`,"data-framer-name":`Video Wrap`,layoutDependency:E,layoutId:`dxWmVwLLU`,style:{originX:0,rotateY:330},transformTemplate:Xd,children:d(Vd,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:40,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,background:{alt:``,fit:`fill`,pixelHeight:450,pixelWidth:800,sizes:`360px`,src:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450`,srcSet:`https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?scale-down-to=512&width=800&height=450 512w,https://framerusercontent.com/images/EaQLQw0NIVo5ob6PPmiA6PeN84E.webp?width=800&height=450 800w`},className:`framer-14fquq0`,layoutDependency:E,layoutId:`gCrinaOX1`,style:{borderBottomLeftRadius:8,borderBottomRightRadius:8,borderTopLeftRadius:8,borderTopRightRadius:8}})})]})})})})})})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-LU8Bx.framer-10bqswe, .framer-LU8Bx .framer-10bqswe { display: block; }`,`.framer-LU8Bx.framer-slvrun { align-content: center; align-items: center; cursor: grab; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,`.framer-LU8Bx .framer-1nxjlk3-container { flex: none; height: auto; position: relative; width: auto; }`,`.framer-LU8Bx .framer-1qxl7va { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; transform-style: preserve-3d; width: min-content; }`,`.framer-LU8Bx .framer-1ct43ay { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; transform-style: preserve-3d; width: min-content; }`,`.framer-LU8Bx .framer-1ituir4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 190px; justify-content: center; overflow: hidden; padding: 0px 0px 0px 24px; position: relative; width: 354px; }`,`.framer-LU8Bx .framer-lljukc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 0px 0px 24px; position: relative; width: 464px; z-index: 1; }`,`.framer-LU8Bx .framer-sfoppi, .framer-LU8Bx .framer-lm172c, .framer-LU8Bx .framer-1r755e8, .framer-LU8Bx .framer-7wq2e7, .framer-LU8Bx .framer-ngqgkq, .framer-LU8Bx .framer-1614x21, .framer-LU8Bx .framer-9aq06r, .framer-LU8Bx .framer-vgsc85, .framer-LU8Bx .framer-pf8whg, .framer-LU8Bx .framer-1cl0c9v, .framer-LU8Bx .framer-1bqif45, .framer-LU8Bx .framer-14fquq0 { aspect-ratio: 1.736842105263158 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 207px); position: relative; width: 360px; }`,`.framer-LU8Bx .framer-15ys6qp, .framer-LU8Bx .framer-j0zf85, .framer-LU8Bx .framer-btkmbq, .framer-LU8Bx .framer-cteujp, .framer-LU8Bx .framer-cy758l, .framer-LU8Bx .framer-vyjxoh, .framer-LU8Bx .framer-1u5kzh1, .framer-LU8Bx .framer-ow0eg4, .framer-LU8Bx .framer-1wjsbt1, .framer-LU8Bx .framer-18usl3s, .framer-LU8Bx .framer-wabjgu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; left: 75%; overflow: hidden; padding: 0px 0px 0px 24px; position: absolute; top: 50%; width: min-content; z-index: 1; }`,`.framer-LU8Bx.framer-v-1q5f6u7.framer-slvrun { gap: 0px; width: 718px; }`],`framer-LU8Bx`),rf=nf,nf.displayName=`3D Carousel`,nf.defaultProps={height:207,width:828},ne(nf,{variant:{options:[`WLfnuBdGV`,`Y5R9Cah3u`],optionTitles:[`Default`,`Variant`],title:`Variant`,type:G.Enum}}),ve(nf,[{explicitInter:!0,fonts:[]},...Ud],{supportsExplicitInterCodegen:!0})}));function of(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf=e((()=>{_(),ue(),k(),y(),Ie(),sf=re(j(ie)),cf=[`t8pr5F_9S`,`t7BMuIVeF`],lf=`framer-vWTXD`,uf={t7BMuIVeF:`framer-v-4eh13y`,t8pr5F_9S:`framer-v-dl7gzg`},df={damping:60,delay:0,mass:1,stiffness:300,type:`spring`},ff={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{bounce:.2,delay:.1,duration:.4,type:`spring`},x:0,y:0},pf={opacity:1,rotate:0,rotateX:90,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0},mf=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},hf=S.create(a),gf={Appear:`t7BMuIVeF`,Normal:`t8pr5F_9S`},_f=({height:e,id:t,title1:n,title2:r,title3:i,title4:a,width:o,...s})=>({...s,DTbD9rT1W:i??s.DTbD9rT1W??`Strategy`,L7I1r5V52:r??s.L7I1r5V52??`Branding`,UVsRBS2xZ:a??s.UVsRBS2xZ??`Web Design`,variant:gf[s.variant]??s.variant??`t8pr5F_9S`,Y0AFFcDc9:n??s.Y0AFFcDc9??`Art Direction`}),vf=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),yf=be(f(function(e,t){let r=n(null),i=t??r,o=b(),{activeLocale:s,setLocale:c}=de();xe();let{style:l,className:u,layoutId:f,variant:p,Y0AFFcDc9:m,L7I1r5V52:h,DTbD9rT1W:_,UVsRBS2xZ:v,...y}=_f(e),{baseVariant:x,classNames:C,clearLoadingGesture:w,gestureHandlers:T,gestureVariant:E,isLoading:D,setGestureState:k,setVariant:A,variants:j}=ae({cycleOrder:cf,defaultVariant:`t8pr5F_9S`,ref:i,variant:p,variantClassNames:uf}),M=vf(e,j),{activeVariantCallback:P,delay:F}=fe(x);N(x,{default:P(async(...e)=>{await F(()=>A(`t7BMuIVeF`),4400)})});let ee=I(lf,ze);return d(O,{id:f??o,children:d(hf,{animate:j,initial:!1,children:d(mf,{value:df,children:g(S.div,{...y,...T,className:I(ee,`framer-dl7gzg`,u,C),"data-framer-name":`Normal`,"data-highlight":!0,layoutDependency:M,layoutId:`t8pr5F_9S`,ref:i,style:{...l},...of({t7BMuIVeF:{"data-framer-name":`Appear`}},x,E),children:[d(S.div,{className:`framer-1r8gcjv`,"data-framer-name":`BG`,layoutDependency:M,layoutId:`yW5ZUu8Va`,style:{backgroundColor:`var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(140, 255, 46))`,opacity:0},variants:{t7BMuIVeF:{opacity:1}}}),d(sf,{__fromCanvasComponent:!0,children:d(a,{children:d(S.p,{className:`framer-styles-preset-xqvkem`,"data-styles-preset":`M7eGGuVo2`,style:{"--framer-text-color":`var(--extracted-r6o4lv, var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13)))`},children:`Art Direction`})}),className:`framer-t0335o`,"data-framer-appear-id":`t0335o`,"data-framer-name":`Text 1`,fonts:[`Inter`],layoutDependency:M,layoutId:`PejQmHCTI`,style:{"--extracted-r6o4lv":`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13))`,"--framer-paragraph-spacing":`0px`},text:m,verticalAlignment:`top`,withExternalLayout:!0,...of({t7BMuIVeF:{__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,animate:ff,initial:pf,optimized:!0}},x,E)}),d(sf,{__fromCanvasComponent:!0,children:d(a,{children:d(S.p,{className:`framer-styles-preset-xqvkem`,"data-styles-preset":`M7eGGuVo2`,style:{"--framer-text-color":`var(--extracted-r6o4lv, var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13)))`},children:`Branding`})}),className:`framer-1khakjl`,"data-framer-appear-id":`1khakjl`,"data-framer-name":`Text 2`,fonts:[`Inter`],layoutDependency:M,layoutId:`QNpRMjncN`,style:{"--extracted-r6o4lv":`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13))`,"--framer-paragraph-spacing":`0px`},text:h,verticalAlignment:`top`,withExternalLayout:!0,...of({t7BMuIVeF:{__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,animate:ff,initial:pf,optimized:!0}},x,E)}),d(sf,{__fromCanvasComponent:!0,children:d(a,{children:d(S.p,{className:`framer-styles-preset-xqvkem`,"data-styles-preset":`M7eGGuVo2`,style:{"--framer-text-color":`var(--extracted-r6o4lv, var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13)))`},children:`Strategy`})}),className:`framer-1fvl0m6`,"data-framer-appear-id":`1fvl0m6`,"data-framer-name":`Text 3`,fonts:[`Inter`],layoutDependency:M,layoutId:`a1BXUTXJL`,style:{"--extracted-r6o4lv":`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13))`,"--framer-paragraph-spacing":`0px`},text:_,verticalAlignment:`top`,withExternalLayout:!0,...of({t7BMuIVeF:{__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,animate:ff,initial:pf,optimized:!0}},x,E)}),d(sf,{__fromCanvasComponent:!0,children:d(a,{children:d(S.p,{className:`framer-styles-preset-xqvkem`,"data-styles-preset":`M7eGGuVo2`,style:{"--framer-text-color":`var(--extracted-r6o4lv, var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13)))`},children:`Web Design`})}),className:`framer-16pk6gf`,"data-framer-appear-id":`16pk6gf`,"data-framer-name":`Text 4`,fonts:[`Inter`],layoutDependency:M,layoutId:`Pop47DPFI`,style:{"--extracted-r6o4lv":`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(13, 13, 13))`,"--framer-paragraph-spacing":`0px`},text:v,verticalAlignment:`top`,withExternalLayout:!0,...of({t7BMuIVeF:{__perspectiveFX:!1,__smartComponentFX:!0,__targetOpacity:1,animate:ff,initial:pf,optimized:!0}},x,E)})]})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-vWTXD.framer-c4hksg, .framer-vWTXD .framer-c4hksg { display: block; }`,`.framer-vWTXD.framer-dl7gzg { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 300px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1440px; }`,`.framer-vWTXD .framer-1r8gcjv { flex: none; height: 1px; left: calc(50.00000000000002% - 100% / 2); overflow: visible; position: absolute; top: calc(50.00000000000002% - 1px / 2); width: 100%; }`,`.framer-vWTXD .framer-t0335o, .framer-vWTXD .framer-1khakjl, .framer-vWTXD .framer-1fvl0m6, .framer-vWTXD .framer-16pk6gf { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,`.framer-vWTXD.framer-v-4eh13y .framer-1r8gcjv { height: 24px; top: calc(50.00000000000002% - 24px / 2); }`,...Le],`framer-vWTXD`),bf=yf,yf.displayName=`Animated Banner 2`,yf.defaultProps={height:17,width:1440},ne(yf,{variant:{options:[`t8pr5F_9S`,`t7BMuIVeF`],optionTitles:[`Normal`,`Appear`],title:`Variant`,type:G.Enum},Y0AFFcDc9:{defaultValue:`Art Direction`,displayTextArea:!1,title:`Title 1`,type:G.String},L7I1r5V52:{defaultValue:`Branding`,displayTextArea:!1,title:`Title 2`,type:G.String},DTbD9rT1W:{defaultValue:`Strategy`,displayTextArea:!1,title:`Title 3`,type:G.String},UVsRBS2xZ:{defaultValue:`Web Design`,displayTextArea:!1,title:`Title 4`,type:G.String}}),ve(yf,[{explicitInter:!0,fonts:[{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`/mirror-assets/framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`/mirror-assets/framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+1F00-1FFF`,url:`/mirror-assets/framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0370-03FF`,url:`/mirror-assets/framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`/mirror-assets/framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`/mirror-assets/framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`/mirror-assets/framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,weight:`400`}]},...V(Re)],{supportsExplicitInterCodegen:!0})}));function Sf(e,...t){let n={};return t?.forEach(t=>t&&Object.assign(n,e[t])),n}var Cf,wf,Tf,Ef,Df,Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf=e((()=>{_(),ue(),k(),y(),Ke(),rt(),Cf=B(Je),wf=B(ct),Tf=R(Je),Ef=[`a2lPJYToP`,`XzN3xv6_2`,`f7A0zgx62`,`VFd_SXHGr`],Df=`framer-WFSNT`,Of={a2lPJYToP:`framer-v-320dce`,f7A0zgx62:`framer-v-u27j7b`,VFd_SXHGr:`framer-v-2mcqa`,XzN3xv6_2:`framer-v-13evu3f`},kf={delay:.1,duration:.6,ease:[.44,0,.56,1],type:`tween`},Af=e=>typeof e==`object`&&e&&typeof e.src==`string`?e:typeof e==`string`?{src:e}:void 0,jf=(e,t)=>{if(!(!e||typeof e!=`object`))return{...e,alt:t}},Mf=({value:e,children:n})=>{let r=h(T),i=e??r.transition,a=t(()=>({...r,transition:i}),[JSON.stringify(i)]);return d(T.Provider,{value:a,children:n})},Nf=S.create(a),Pf={"Variant 3":`f7A0zgx62`,"Variant 4":`VFd_SXHGr`,Default:`a2lPJYToP`,Video:`XzN3xv6_2`},Ff=({file:e,height:t,id:n,image:r,logo:i,width:a,...o})=>({...o,SXjjKopWL:i??o.SXjjKopWL??{alt:``,pixelHeight:87,pixelWidth:230,src:`/mirror-assets/framerusercontent.com/images/liDp6RqOmZpoiyriU2da9i9ZRNM__59bf1dd5d3.png`},variant:Pf[o.variant]??o.variant??`a2lPJYToP`,vH_Dks4GI:e??o.vH_Dks4GI,VypX2yAlC:r??o.VypX2yAlC??{pixelHeight:1200,pixelWidth:1200,src:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200`,srcSet:`https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=512&width=1200&height=1200 512w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?scale-down-to=1024&width=1200&height=1200 1024w,https://framerusercontent.com/images/LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?width=1200&height=1200 1200w`}}),If=(e,t)=>e.layoutDependency?t.join(`-`)+e.layoutDependency:t.join(`-`),Lf=be(f(function(e,t){let r=n(null),i=t??r,a=b(),{activeLocale:o,setLocale:s}=de(),c=xe(),{style:l,className:u,layoutId:f,variant:p,VypX2yAlC:m,SXjjKopWL:h,vH_Dks4GI:_,...v}=Ff(e),{baseVariant:y,classNames:x,clearLoadingGesture:C,gestureHandlers:w,gestureVariant:T,isLoading:E,setGestureState:D,setVariant:k,variants:j}=ae({cycleOrder:Ef,defaultVariant:`a2lPJYToP`,ref:i,variant:p,variantClassNames:Of}),M=If(e,j),N=I(Df),P=()=>y===`XzN3xv6_2`,F=()=>!![`f7A0zgx62`,`VFd_SXHGr`].includes(y);return d(O,{id:f??a,children:d(Nf,{animate:j,initial:!1,children:d(Mf,{value:kf,children:g(S.div,{...v,...w,className:I(N,`framer-320dce`,u,x),"data-framer-name":`Default`,layoutDependency:M,layoutId:`a2lPJYToP`,ref:i,style:{borderBottomLeftRadius:10,borderBottomRightRadius:10,borderTopLeftRadius:10,borderTopRightRadius:10,...l},...Sf({f7A0zgx62:{"data-framer-name":`Variant 3`},VFd_SXHGr:{"data-framer-name":`Variant 4`},XzN3xv6_2:{"data-framer-name":`Video`}},y,T),children:[P()&&d(W,{children:d(A,{className:`framer-l7htb-container`,isAuthoredByUser:!0,isModuleExternal:!0,layoutDependency:M,layoutId:`E0H3TZOcO-container`,nodeId:`E0H3TZOcO`,rendersWithMotion:!0,scopeId:`ypnpAVb6D`,children:d(Je,{backgroundColor:`rgba(0, 0, 0, 0)`,borderRadius:0,bottomLeftRadius:0,bottomRightRadius:0,controls:!1,height:`100%`,id:`E0H3TZOcO`,isMixedBorderRadius:!1,layoutId:`E0H3TZOcO`,loop:!0,muted:!0,objectFit:`cover`,playing:!0,posterEnabled:!0,srcFile:_,srcType:`Upload`,srcUrl:`https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,startTime:0,style:{height:`100%`,width:`100%`},topLeftRadius:0,topRightRadius:0,volume:25,width:`100%`})})}),F()&&d(Se,{background:{alt:``,fit:`fill`,pixelHeight:1200,pixelWidth:1200,...Af(m),positionX:`center`,positionY:`center`},className:`framer-1v8xtk5`,draggable:`false`,layoutDependency:M,layoutId:`jiXW6w47n`,style:{filter:`brightness(1)`,WebkitFilter:`brightness(1)`},...Sf({f7A0zgx62:{background:{alt:``,fit:`fill`,loading:L((c?.y||0)+0),pixelHeight:1200,pixelWidth:1200,sizes:c?.width||`100vw`,...Af(m),positionX:`center`,positionY:`center`}},VFd_SXHGr:{background:{alt:``,fit:`fill`,loading:L((c?.y||0)+0),pixelHeight:1200,pixelWidth:1200,sizes:c?.width||`100vw`,...Af(m),positionX:`center`,positionY:`center`}}},y,T)}),g(S.div,{className:`framer-1eqp8he`,"data-framer-name":`Text`,layoutDependency:M,layoutId:`i_uyuzC6s`,children:[d(W,{children:d(A,{className:`framer-rnonnb-container`,"data-code-component-plugin-id":`84d4c1`,isAuthoredByUser:!0,layoutDependency:M,layoutId:`YZ8X7PMmU-container`,nodeId:`YZ8X7PMmU`,rendersWithMotion:!0,scopeId:`ypnpAVb6D`,children:d(ct,{darkThemeColor:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(13, 13, 13))`,height:`100%`,id:`YZ8X7PMmU`,image:jf({pixelHeight:1e3,pixelWidth:1e3,src:`/mirror-assets/framerusercontent.com/images/uoIzoIXHRvLyoPG1Y0sKJh6gEs__d37fda1879.png`,srcSet:`/mirror-assets/framerusercontent.com/images/uoIzoIXHRvLyoPG1Y0sKJh6gEs__d37fda1879.png 512w,/mirror-assets/framerusercontent.com/images/uoIzoIXHRvLyoPG1Y0sKJh6gEs__d37fda1879.png 1000w`},``),layoutId:`YZ8X7PMmU`,lightThemeColor:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(13, 13, 13))`,objectFit:`contain`,style:{height:`100%`,width:`100%`},width:`100%`})})}),d(Se,{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-603)/2+0+0)+0+578),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 0.552)`,...Af(h),positionX:`center`,positionY:`center`},className:`framer-1ypc253`,"data-framer-name":`675d4cbc10e6dcb01229787c Cairo Logo Black 2`,fitImageDimension:`height`,layoutDependency:M,layoutId:`oQwl0zN62`,...Sf({f7A0zgx62:{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-603)/2+0+0)+0+578),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 0.4)`,...Af(h),positionX:`center`,positionY:`center`}},VFd_SXHGr:{background:{alt:``,fit:`fit`,intrinsicHeight:43.5,intrinsicWidth:115,loading:L((c?.y||0)+0+(((c?.height||215)-0-603)/2+0+0)+0+578),pixelHeight:87,pixelWidth:230,sizes:`calc(${c?.width||`100vw`} * 0.6)`,...Af(h),positionX:`center`,positionY:`center`}}},y,T)})]})]})})})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-WFSNT.framer-1vrddvt, .framer-WFSNT .framer-1vrddvt { display: block; }`,`.framer-WFSNT.framer-320dce { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 215px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 320px; will-change: var(--framer-will-change-override, transform); }`,`.framer-WFSNT .framer-l7htb-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,`.framer-WFSNT .framer-1v8xtk5 { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,`.framer-WFSNT .framer-1eqp8he { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; user-select: none; width: 40%; z-index: 1; }`,`.framer-WFSNT .framer-rnonnb-container { aspect-ratio: 1.3522727272727273 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 568px); position: relative; width: 600%; }`,`.framer-WFSNT .framer-1ypc253 { flex: none; height: auto; overflow: visible; position: relative; width: 138%; }`,`.framer-WFSNT.framer-v-u27j7b .framer-1ypc253 { width: 100%; }`,`.framer-WFSNT.framer-v-2mcqa .framer-1ypc253 { width: 150%; }`],`framer-WFSNT`),Rf=Lf,Lf.displayName=`Client Card 4`,Lf.defaultProps={height:215,width:320},ne(Lf,{variant:{options:[`a2lPJYToP`,`XzN3xv6_2`,`f7A0zgx62`,`VFd_SXHGr`],optionTitles:[`Default`,`Video`,`Variant 3`,`Variant 4`],title:`Variant`,type:G.Enum},VypX2yAlC:{__defaultAssetReference:`data:framer/asset-reference,LoV9BSvvjJosyi5ofeYweCCDrw.jpeg?originalFilename=418b82bd-5063-4a2a-8c5a-5fb14b62764b.jpeg&preferredSize=auto`,title:`Image`,type:G.ResponsiveImage},SXjjKopWL:{__defaultAssetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`,__vekterDefault:{alt:``,assetReference:`data:framer/asset-reference,liDp6RqOmZpoiyriU2da9i9ZRNM.png?originalFilename=675d4cbc10e6dcb01229787c_Cairo+Logo+Black+2.png&preferredSize=auto`},title:`Logo`,type:G.ResponsiveImage},vH_Dks4GI:Tf?.srcFile&&{...Tf.srcFile,__defaultAssetReference:``,description:void 0,hidden:void 0,title:`File`}}),ve(Lf,[{explicitInter:!0,fonts:[]},...Cf,...wf],{supportsExplicitInterCodegen:!0})}));function Bf(e){let{videoFile:t=`https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,autoPlay:r=!1,muted:a=!0,loop:o=!1,seekBarColor:c=`#0099FF`,seekBarBackground:u=`#333333`,seekBarHeight:f=4,seekBarPosition:p=`bottom`,borderRadius:h=8}=e,_=n(null),v=n(null),[y,b]=s(0),[S,C]=s(0),[w,T]=s(!1),[E,D]=s(`rgba(0,0,0,0.2)`),[O,k]=s(null),[A,j]=s(!1),[M,N]=s(!1),[P,F]=s(!0),ee=n(null),te=H(),I=m(()=>{_.current&&!A&&l(()=>b(_.current.currentTime))},[A]),L=m(()=>{l(()=>N(!0))},[]),R=m(()=>{l(()=>N(!1))},[]),z=m(()=>{_.current&&l(()=>C(_.current.duration))},[]),ne=m(e=>{if(!_.current||!S)return;let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*S;_.current.currentTime=n,l(()=>{b(n)})},[S]),re=m(()=>{_.current&&(_.current.paused?_.current.play():_.current.pause(),F(!0))},[]);i(()=>{if(te)return;let e=()=>{F(!0),ee.current&&x.clearTimeout(ee.current),M&&(ee.current=x.setTimeout(()=>{F(!1)},1800))};if(v.current){let t=v.current;return t.addEventListener(`mousemove`,e),()=>t.removeEventListener(`mousemove`,e)}},[M,te]),m(()=>{!v.current||te||(w?document.exitFullscreen&&document.exitFullscreen():v.current.requestFullscreen&&v.current.requestFullscreen())},[w,te]),i(()=>{if(te||x===void 0)return;let e=e=>{(e.key===`Escape`||e.key===`Esc`)&&(w?document.exitFullscreen&&document.exitFullscreen():v.current&&(v.current.style.display=`none`))};return x.addEventListener(`keydown`,e),()=>x.removeEventListener(`keydown`,e)},[w,te]),i(()=>{if(te)return;let e=()=>{l(()=>T(!!document.fullscreenElement))};return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[te]),i(()=>{if(!_.current||x===void 0||te||!t)return;let e=_.current,n=()=>{let t=document.createElement(`canvas`);t.width=160,t.height=90;let n=t.getContext(`2d`);n&&(n.drawImage(e,0,0,t.width,t.height),k(t.toDataURL()))};e.readyState>=2?n():e.addEventListener(`loadeddata`,n,{once:!0})},[t,te]),i(()=>{if(!O||x===void 0||!x.ColorThief)return;let e=new x.Image;e.crossOrigin=`Anonymous`,e.src=O,e.onload=()=>{try{let[t,n,r]=new x.ColorThief().getColor(e);D(`rgba(${t},${n},${r},0.6)`)}catch{}}},[O]),i(()=>{if(x!==void 0){let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=e}}},[]);let ie=S>0?y/S*100:0,ae={position:p===`overlay`?`absolute`:`relative`,bottom:p===`overlay`?`60px`:`auto`,top:p===`top`?`0`:`auto`,left:0,right:0,height:`${f}px`,backgroundColor:u,cursor:`pointer`,zIndex:10};return te?d(`div`,{style:{position:`relative`,width:`100%`,height:`100%`,backgroundColor:`#000`,borderRadius:h,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:d(`div`,{style:{color:`#fff`,fontSize:`18px`},children:`Video Player`})}):g(`div`,{ref:v,style:{position:`relative`,width:`100%`,height:`100%`,backgroundColor:`#000`,borderRadius:h,overflow:`hidden`,boxShadow:`0 0 48px 8px ${E}, 0 0 0 1px rgba(0,0,0,0.03)`},children:[d(`video`,{ref:_,src:t,autoPlay:r,muted:a,loop:o,onTimeUpdate:I,onLoadedMetadata:z,onPlay:L,onPause:R,style:{width:`100%`,height:`100%`,objectFit:`contain`,cursor:`pointer`},onClick:re}),P&&d(`div`,{style:{pointerEvents:`none`,position:`absolute`,top:`50%`,left:`50%`,transform:`translate(-50%,-50%)`,zIndex:32,opacity:1,transition:`opacity 0.15s`},children:M?g(`svg`,{width:64,height:64,viewBox:`0 0 64 64`,fill:`none`,children:[d(`circle`,{cx:32,cy:32,r:32,fill:`rgba(0,0,0,0.5)`}),d(`rect`,{x:22,y:20,width:8,height:24,rx:2,fill:`white`}),d(`rect`,{x:34,y:20,width:8,height:24,rx:2,fill:`white`})]}):g(`svg`,{width:64,height:64,viewBox:`0 0 64 64`,fill:`none`,children:[d(`circle`,{cx:32,cy:32,r:32,fill:`rgba(0,0,0,0.5)`}),d(`polygon`,{points:`26,20 48,32 26,44`,fill:`white`})]})}),d(`div`,{style:{...ae,position:`absolute`,bottom:p===`bottom`?0:p===`overlay`?`60px`:`auto`,top:p===`top`?0:`auto`,left:0,right:0},onClick:ne,children:d(`div`,{style:{height:`100%`,width:`${ie}%`,backgroundColor:c,transition:A?`none`:`width 0.1s ease`}})})]})}var Vf=e((()=>{if(r(),_(),y(),ue(),x!==void 0)if(x.ColorThief)x.ColorThief;else{let e=document.createElement(`script`);e.src=`https://cdnjs.cloudflare.com/ajax/libs/color-thief/2.3.2/color-thief.umd.js`,e.async=!0,e.onload=()=>{x.ColorThief},document.head.appendChild(e)}ne(Bf,{videoFile:{type:G.File,allowedFileTypes:[`mp4`,`webm`,`mov`]},autoPlay:{type:G.Boolean,title:`Auto Play`,defaultValue:!1},muted:{type:G.Boolean,title:`Muted`,defaultValue:!0},loop:{type:G.Boolean,title:`Loop`,defaultValue:!1},seekBarColor:{type:G.Color,title:`Seek Bar Color`,defaultValue:`#0099FF`},seekBarBackground:{type:G.Color,title:`Seek Bar Background`,defaultValue:`#333333`},seekBarHeight:{type:G.Number,title:`Seek Bar Height`,defaultValue:4,min:2,max:20,step:1,unit:`px`},seekBarPosition:{type:G.Enum,title:`Seek Bar Position`,options:[`bottom`,`top`,`overlay`],optionTitles:[`Bottom`,`Top`,`Overlay`],defaultValue:`bottom`},borderRadius:{type:G.Number,title:`Border Radius`,defaultValue:8,min:0,max:32,step:1,unit:`px`}})})),Hf,Uf,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,Dp,Op,kp,Ap,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,Vp,Q,Hp,Up,Wp,Gp,Kp,qp,Jp,Yp,Xp,Zp,Qp,$p,em,tm,nm,rm,im,am,om,$,sm,cm,lm,um,dm,fm,pm,mm,hm,gm;e((()=>{_(),ue(),k(),y(),u(),zt(),et(),Oe(),Ke(),en(),vn(),ft(),qe(),ot(),Pn(),Zn(),hd(),pt(),st(),ke(),jd(),af(),xf(),Qe(),wt(),He(),zf(),Dt(),at(),Ot(),At(),Vf(),Nt(),Me(),dt(),Ue(),Pt(),Hf=B(It),Uf=re(S.div),Wf=B(Bf),Gf=B(tt),Kf=re(ie),qf=B(Ge),Jf=B(Xn),Yf=re(U),Xf=B(jt),Zf=B($e),Qf=B(je),$f=j(S.div),ep=B(Et),tp=B(Tt),np=B(ht),rp=B(_t),ip=B(kt),ap=B($t),op=B(nt),sp=j(U),cp=B(lt),lp=B(_n),up=B(Rf),dp=B(Nn),fp=B(Ad),pp=B(Je),mp=B(Ae),hp=B(Ye),gp={TARYGz5CA:`(max-width: 809.98px)`,uQRrO6hCw:`(min-width: 810px) and (max-width: 1199.98px)`,WQLkyLRf1:`(min-width: 1200px)`},_p=()=>typeof document<`u`,vp=[],yp=`framer-7Svkv`,bp={TARYGz5CA:`framer-v-12a2gtg`,uQRrO6hCw:`framer-v-1tqphhv`,WQLkyLRf1:`framer-v-72rtr7`},xp=(e,t,n)=>e&&t?`position`:n,Sp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{damping:60,delay:4.3,mass:1,stiffness:300,type:`spring`},x:0,y:0},Cp={opacity:.001,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:45},wp={bounce:.2,delay:0,duration:.6,type:`spring`},Tp={opacity:0,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:wp,x:0,y:0},Ep={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:wp,x:0,y:0},Dp={opacity:0,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0},Op=(e,t)=>`translate(-50%, -50%) ${t}`,kp=()=>document.querySelector(`#template-overlay`)??document.querySelector(`#overlay`)??document.body,Ap={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{delay:2.9,duration:1.4,ease:[.96,-.02,.38,1.01],type:`tween`},x:0,y:0},jp={opacity:.001,rotate:0,rotateX:0,rotateY:0,scale:.3,skewX:0,skewY:0,x:400,y:-400},Mp=({children:e,blockDocumentScrolling:t,dismissWithEsc:n,enabled:r=!0})=>{let[i,a]=K({blockDocumentScrolling:t,dismissWithEsc:r&&n});return e({hide:()=>a(!1),show:()=>a(!0),toggle:()=>a(!i),visible:r&&i})},Np={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{damping:60,delay:4,mass:1,stiffness:200,type:`spring`},x:0,y:0},Pp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:-4e3,y:0},Fp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{delay:0,duration:2.8,ease:[.69,0,.05,.98],type:`tween`},x:0,y:0},Ip={opacity:.001,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:-520},Lp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{delay:2.9,duration:1.4,ease:[.95,-.02,.38,1],type:`tween`},x:0,y:0},Rp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:.6,skewX:0,skewY:0,x:0,y:-350},zp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{bounce:.2,delay:3,duration:2.5,type:`spring`},x:0,y:0},Bp={opacity:.9,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:-1440,y:0},Vp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:-3e3,y:0},Q=(...e)=>{for(let t of e)if(t&&typeof t==`string`)return t},Hp={damping:30,delay:0,mass:1,stiffness:200,type:`spring`},Up={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transformPerspective:1200,transition:Hp,x:0,y:0},Wp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transformPerspective:1200,x:-96,y:0},Gp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transformPerspective:500,transition:Hp,x:0,y:0},Kp={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transformPerspective:500,x:-96,y:0},qp={opacity:.001,rotate:0,rotateX:0,rotateY:0,scale:.3,skewX:0,skewY:0,x:0,y:270},Jp={opacity:.001,rotate:0,scale:1.2,skewX:0,skewY:0,x:0,y:10},Yp={effect:Jp,repeat:!1,startDelay:0,threshold:0,tokenization:`character`,transition:{delay:.05,duration:.3,ease:[.44,0,.56,1],type:`tween`},trigger:`onInView`,type:`appear`},Xp={effect:Jp,repeat:!1,startDelay:0,threshold:0,tokenization:`line`,transition:{delay:.15,duration:.5,ease:[.44,0,.56,1],type:`tween`},trigger:`onInView`,type:`appear`},Zp={opacity:1,rotate:-45,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0},Qp={delay:0,duration:.4,ease:[.44,0,.56,1],type:`tween`},$p=e=>typeof e==`object`&&e&&typeof e.src==`string`?e.src:typeof e==`string`?e:void 0,em=e=>typeof e==`object`&&e&&typeof e.src==`string`?e:typeof e==`string`?{src:e}:void 0,tm=()=>({from:{alias:`b2ty3HN3m`,data:Mt,type:`Collection`},limit:{type:`LiteralValue`,value:6},orderBy:[{collection:`b2ty3HN3m`,name:`nWGsIqAb2`,type:`Identifier`}],select:[{collection:`b2ty3HN3m`,name:`PaLGDVV0Z`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`Ak8hpUkis`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`ePveuLXb2`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`GoMV7FgAu`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`id`,type:`Identifier`}]}),nm=()=>({from:{alias:`b2ty3HN3m`,data:Mt,type:`Collection`},limit:{type:`LiteralValue`,value:8},orderBy:[{collection:`b2ty3HN3m`,name:`nWGsIqAb2`,type:`Identifier`}],select:[{collection:`b2ty3HN3m`,name:`PaLGDVV0Z`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`Ak8hpUkis`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`ePveuLXb2`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`GoMV7FgAu`,type:`Identifier`},{collection:`b2ty3HN3m`,name:`id`,type:`Identifier`}]}),rm=({query:e,pageSize:t,children:n})=>n(le(e)),im=()=>({from:{alias:`rbN91C5rb`,data:Mt,type:`Collection`},limit:{type:`LiteralValue`,value:2},orderBy:[{collection:`rbN91C5rb`,name:`nWGsIqAb2`,type:`Identifier`}],select:[{collection:`rbN91C5rb`,name:`PaLGDVV0Z`,type:`Identifier`},{collection:`rbN91C5rb`,name:`Ak8hpUkis`,type:`Identifier`},{collection:`rbN91C5rb`,name:`ePveuLXb2`,type:`Identifier`},{collection:`rbN91C5rb`,name:`GoMV7FgAu`,type:`Identifier`},{collection:`rbN91C5rb`,name:`id`,type:`Identifier`}],where:{arguments:[{collection:`rbN91C5rb`,name:`nWGsIqAb2`,type:`Identifier`},{type:`LiteralValue`,value:`g`}],functionName:`STARTS_WITH`,type:`FunctionCall`}}),am={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{delay:.2,duration:.8,ease:[.44,0,.56,1],type:`tween`},x:0,y:0},om={opacity:.001,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0},$=(e,t)=>{if(!(!e||typeof e!=`object`))return{...e,alt:t}},sm={opacity:.1,rotate:0,rotateX:0,rotateY:0,scale:.3,skewX:0,skewY:0,x:370,y:-370},cm={L:`WQLkyLRf1`,M:`uQRrO6hCw`,S:`TARYGz5CA`},lm=({value:e})=>he()?null:d(`style`,{dangerouslySetInnerHTML:{__html:e},"data-framer-html-style":``}),um=({height:e,id:t,width:n,...r})=>({...r,variant:cm[r.variant]??r.variant??`WQLkyLRf1`}),dm={damping:60,delay:0,mass:1,stiffness:500,type:`spring`},fm={alignment:`center`,component:Ye,offset:{x:0,y:0},placement:`bottom`,transition:dm,variant:`qgumi_CDY`},pm={alignment:`center`,component:Ye,offset:{x:0,y:0},placement:`bottom`,transition:dm,variant:`wkAA1R7YC`},mm=be(f(function(e,r){let i=n(null),o=r??i,s=b(),{activeLocale:c,setLocale:l}=de(),u=xe(),{style:f,className:m,layoutId:_,variant:y,...x}=um(e);De(t(()=>Ft({},c),[c]));let[C,w]=Ce(y,gp,!1),{activeVariantCallback:E,delay:k}=fe(void 0),A=({overlay:e})=>E(async(...t)=>{e.toggle()}),j=I(yp,ut,Fe,We),N=()=>_p()?C!==`TARYGz5CA`:!0,L=h(pe)?.isLayoutTemplate,R=xp(L,!!h(T)?.transition?.layout),z=te(`MHiTKHdUJ`),ne=n(null),re=()=>!_p()||C===`uQRrO6hCw`;F();let ae=()=>!!(!_p()||[`uQRrO6hCw`,`TARYGz5CA`].includes(C)),se=()=>_p()?![`uQRrO6hCw`,`TARYGz5CA`].includes(C):!0,ce=()=>!_p()||C===`TARYGz5CA`,le=()=>_p()?C!==`uQRrO6hCw`:!0,B=n(null),V=te(`qkDPHMqEp`),ue=n(null),H=te(`ndMQqDddh`),he=te(`Akqac5cyd`),_e=n(null);return me({"1azdmuu":pm,"8zvybv":fm}),d(pe.Provider,{value:{activeVariantId:C,humanReadableVariantMap:cm,primaryVariantId:`WQLkyLRf1`,variantClassNames:bp},children:g(O,{id:_??s,children:[d(lm,{value:`html body { background: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(0, 0, 0)); }`}),g(S.div,{...x,className:I(j,`framer-72rtr7`,m),"data-selection":!0,ref:o,style:{...f},children:[N()&&g(S.section,{className:`framer-dhlfab hidden-12a2gtg`,"data-framer-name":`Hero`,id:z,layout:R,ref:ne,children:[g(`div`,{className:`framer-ty36tk`,"data-framer-name":`Top`,children:[d(`div`,{className:`framer-1n3iqg8`,children:d(`div`,{className:`framer-18oifnp`,children:d(`div`,{className:`framer-1d93kbt`,"data-framer-name":`Text wrap`,children:d(`div`,{className:`framer-192ztss`,"data-framer-name":`Text`,children:d(`div`,{className:`framer-fh3t4j`,children:g(Uf,{animate:Sp,className:`framer-gr659c`,"data-framer-appear-id":`gr659c`,"data-framer-name":`Words`,initial:Cp,optimized:!0,children:[d(`div`,{className:`framer-1hf8hpn`,"data-framer-name":`Word`,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{children:d(a,{children:d(`h2`,{className:`framer-styles-preset-1vzxrm8`,"data-styles-preset":`FMyzaPwKH`,children:`DESIGN`})})}},children:d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h2`,{className:`framer-styles-preset-1vzxrm8`,"data-styles-preset":`FMyzaPwKH`,children:`DESIGN STUDIO`})}),className:`framer-1i1h9xa`,fonts:[`Inter`],verticalAlignment:`top`,withExternalLayout:!0})})}),re()&&d(`div`,{className:`framer-9gqeqr hidden-72rtr7`,"data-framer-name":`Word`,children:d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h2`,{className:`framer-styles-preset-1vzxrm8`,"data-styles-preset":`FMyzaPwKH`,children:`STUDIO`})}),className:`framer-8vqb1w`,fonts:[`Inter`],verticalAlignment:`top`,withExternalLayout:!0})}),d(`div`,{className:`framer-150beml`,"data-framer-name":`Word`,children:d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h2`,{className:`framer-styles-preset-1vzxrm8`,"data-styles-preset":`FMyzaPwKH`,children:`FOR TIMELESS`})}),className:`framer-1kwhc0z`,fonts:[`Inter`],verticalAlignment:`top`,withExternalLayout:!0})}),d(`div`,{className:`framer-1p1h39j`,children:d(W,{children:d(U,{className:`framer-1yug8ap-container`,isAuthoredByUser:!0,isModuleExternal:!0,nodeId:`JsQTtH8DP`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{font:{fontFamily:`"Inter", "Inter Placeholder", sans-serif`,fontSize:`48px`,fontStyle:`normal`,fontWeight:400,letterSpacing:`0em`,lineHeight:`1em`},text:`UI/UX., STRATEGY., MOTION., BRANDING.`}},children:d(It,{alignment:`left`,color:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(224, 224, 224))`,delay:.5,font:{fontFamily:`"Inter Display", "Inter Display Placeholder", sans-serif`,fontSize:`64px`,fontStyle:`normal`,fontWeight:400,letterSpacing:`0em`,lineHeight:`1em`,textAlign:`left`},height:`100%`,id:`JsQTtH8DP`,layoutId:`JsQTtH8DP`,loop:!0,speed:15,stagger:.7,style:{width:`100%`},tag:`h2`,text:`AI DESIGN., STRATEGY., MOTION., BRANDING.`,userSelect:!1,width:`100%`})})})})})]})})})})})}),d(Mp,{blockDocumentScrolling:!0,dismissWithEsc:!0,children:e=>d(v,{children:g(S.div,{className:`framer-ajhxcq`,"data-framer-name":`Reel`,id:`ajhxcq`,onTap:A({overlay:e}),children:[d(D,{children:e.visible&&d(v,{children:p(d(ge,{triggerId:`ajhxcq`,children:g(ee,{children:[d(S.div,{animate:{opacity:1,transition:{delay:0,duration:0,ease:[.5,0,.88,.77],type:`tween`}},className:I(j,`framer-gul5pu`),"data-framer-portal-id":`ajhxcq`,exit:{opacity:0,transition:{delay:0,duration:0,ease:[.12,.23,.5,1],type:`tween`}},initial:{opacity:0},onTap:()=>e.hide()},`Trb0vbelU`),d(S.div,{animate:Ep,className:I(j,`framer-169szll`),"data-framer-name":`BG`,"data-framer-portal-id":`ajhxcq`,exit:Tp,initial:Dp}),d(S.div,{animate:Ep,className:I(j,`framer-nqfrei`),"data-border":!0,"data-framer-name":`Container`,"data-framer-portal-id":`ajhxcq`,exit:Tp,initial:Dp,transformTemplate:Op,children:d(W,{children:d(U,{className:`framer-iu275e-container`,"data-code-component-plugin-id":`84d4c1`,isAuthoredByUser:!0,nodeId:`MghaXoyB5`,scopeId:`augiA20Il`,children:d(Bf,{autoPlay:!0,borderRadius:16,height:`100%`,id:`MghaXoyB5`,layoutId:`MghaXoyB5`,loop:!0,muted:!1,seekBarBackground:`rgba(247, 247, 247, 0.5)`,seekBarColor:`var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(140, 255, 46))`,seekBarHeight:2,seekBarPosition:`bottom`,style:{height:`100%`,width:`100%`},videoFile:`https://framerusercontent.com/assets/hoU9bSmUGEjaK9kpWAwG4KVttx0.mp4`,width:`100%`})})})})]})}),kp())})}),d(Uf,{animate:Ap,className:`framer-1nlyelk`,"data-framer-appear-id":`1nlyelk`,initial:jp,optimized:!0,children:d(W,{children:d(U,{className:`framer-1qpokpl-container`,"data-code-component-plugin-id":`84d4c1`,"data-framer-cursor":`8zvybv`,isAuthoredByUser:!0,isModuleExternal:!0,nodeId:`ITuAC277y`,scopeId:`augiA20Il`,children:d(tt,{autoPlay:!0,background:`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(217, 217, 217))`,gridHoverMultiplier:1,gridMouseRadius:.12,gridRelaxation:.9,gridResolution:32,gridStrength:0,height:`100%`,id:`ITuAC277y`,imageSrc:`https://framerusercontent.com/images/Ij0AW25YmzFtv1px8O0MbujtL6k.png?width=1920&height=1080`,layoutId:`ITuAC277y`,lerpFactor:.05,loop:!0,maskRadius:.25,maskSpeed:.8,mediaType:`video`,muted:!0,playbackRate:1,radiusLerpSpeed:.1,style:{height:`100%`,width:`100%`},turbulenceIntensity:.085,videoFile:`/mirror-assets/framerusercontent.com/assets/XdaP4mXx7Td8ORB6tm0VlNEQ40.mp4`,videoSourceType:`upload`,videoUrl:`https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`,width:`100%`})})})})]})})})]}),g(`div`,{className:`framer-1jn9ae6`,"data-framer-name":`Bottom`,children:[d(Uf,{animate:Np,className:`framer-1snsm42`,"data-framer-appear-id":`1snsm42`,"data-framer-name":`Line`,initial:Pp,optimized:!0}),g(Uf,{animate:Fp,className:`framer-2xxdw2`,"data-framer-appear-id":`2xxdw2`,"data-framer-name":`Title`,initial:Ip,optimized:!0,children:[d(Kf,{__fromCanvasComponent:!0,animate:Lp,children:d(a,{children:d(`h1`,{style:{"--font-selector":`RlI7SW50ZXJEaXNwbGF5`,"--framer-font-family":`"Inter Display", "Inter Display Placeholder", sans-serif`,"--framer-font-open-type-features":`'cv01' on, 'cv09' on, 'cv02' on, 'cv03' on, 'cv04' on, 'cv12' on, 'cv10' on, 'cv05' on, 'cv07' on, 'cv06' on, 'cv08' on, 'ss02' on, 'ss01' on, 'ss07' on, 'cv13' on`,"--framer-font-size":`208.8848009397964px`,"--framer-letter-spacing":`0px`,"--framer-line-height":`100%`,"--framer-text-color":`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(255, 255, 255))`},children:`meanwhile`})}),className:`framer-1nbr0fn`,"data-framer-appear-id":`1nbr0fn`,"data-framer-name":`Text`,fonts:[`FR;InterDisplay`],initial:Rp,optimized:!0,verticalAlignment:`top`,viewBox:`0 0 1200 209`,withExternalLayout:!0}),d(Uf,{animate:zp,className:`framer-icxlw2`,"data-framer-appear-id":`icxlw2`,"data-framer-name":`Loader`,initial:Bp,optimized:!0,children:d(`div`,{className:`framer-19mjztk`,"data-framer-name":`Filler`})})]}),d(Uf,{animate:Np,className:`framer-1oqrrs3`,"data-framer-appear-id":`1oqrrs3`,"data-framer-name":`Line`,initial:Vp,optimized:!0})]}),d(`div`,{className:`framer-c1ymmg`,children:d(W,{height:46,width:`max(${u?.width||`100vw`}, 1px)`,children:d(U,{className:`framer-rv8m3f-container`,nodeId:`t6LFZpgCz`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{variant:Q(`kQZZjN_Db`)}},children:d(Ge,{height:`100%`,Hq7BZwPem:``,id:`t6LFZpgCz`,layoutId:`t6LFZpgCz`,NHubkDs7R:`Jakarta - Indonesia`,pWoyTVtQ4:`Powered by AI-enhanced workflows`,style:{width:`100%`},variant:Q(`XFF72MIUC`),width:`100%`})})})})})]}),d(S.section,{className:`framer-1ax983m`,"data-framer-name":`About`,layout:R,children:g(`div`,{className:`framer-iysrdq`,"data-framer-name":`Content`,children:[d(`div`,{className:`framer-11cyxu9`,children:g(`nav`,{className:`framer-k53vmv`,"data-framer-name":`Menu`,children:[d(P,{links:[{href:{webPageId:`TMUEGlXDC`},implicitPathVariables:void 0},{href:{webPageId:`TMUEGlXDC`},implicitPathVariables:void 0},{href:{webPageId:`TMUEGlXDC`},implicitPathVariables:void 0}],children:e=>d(M,{breakpoint:C,overrides:{TARYGz5CA:{width:`max(${u?.width||`100vw`} - 20px, 1px)`},uQRrO6hCw:{width:`calc(max(${u?.width||`100vw`} - 48px, 1px) - 4px)`}},children:d(W,{height:72,width:`calc(max((${u?.width||`100vw`} - 48px) / 2, 1px) - 24px)`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{animate:Gp,initial:Kp,style:{transformPerspective:500}}},children:d(Yf,{animate:Up,className:`framer-1vk1dnu-container`,"data-framer-appear-id":`1vk1dnu`,"data-framer-name":`Work`,initial:Wp,name:`Work`,nodeId:`KyEyYx3Ey`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{transformPerspective:1200},children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{JuK7M5nzE:e[2],variant:Q(`btCsNWo1p`)},uQRrO6hCw:{JuK7M5nzE:e[1],variant:Q(`KanFvzW9o`)}},children:d(Xn,{avVFjwr_8:`WORK`,eqkivNDgL:`var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(140, 255, 46))`,height:`100%`,id:`KyEyYx3Ey`,JuK7M5nzE:e[0],layoutId:`KyEyYx3Ey`,name:`Work`,NcibIrZBg:`ArrowRight`,style:{width:`100%`},uKTtRpbhS:!1,variant:Q(`Y8TUleOK2`),VNczDV5_T:`work`,width:`100%`})})})})})})}),d(P,{links:[{href:{webPageId:`SaiU4ZJpa`},implicitPathVariables:void 0},{href:{webPageId:`SaiU4ZJpa`},implicitPathVariables:void 0},{href:{webPageId:`SaiU4ZJpa`},implicitPathVariables:void 0}],children:e=>d(M,{breakpoint:C,overrides:{TARYGz5CA:{width:`max(${u?.width||`100vw`} - 20px, 1px)`},uQRrO6hCw:{width:`calc(max(${u?.width||`100vw`} - 48px, 1px) - 4px)`}},children:d(W,{height:72,width:`calc(max((${u?.width||`100vw`} - 48px) / 2, 1px) - 24px)`,children:d(Yf,{animate:Up,className:`framer-16p8vg2-container`,"data-framer-appear-id":`16p8vg2`,initial:Wp,nodeId:`JvSPgHwZB`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{transformPerspective:1200},children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{JuK7M5nzE:e[2],variant:Q(`btCsNWo1p`)},uQRrO6hCw:{JuK7M5nzE:e[1],variant:Q(`KanFvzW9o`)}},children:d(Xn,{avVFjwr_8:`ABOUT`,eqkivNDgL:`var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(140, 255, 46))`,height:`100%`,id:`JvSPgHwZB`,JuK7M5nzE:e[0],layoutId:`JvSPgHwZB`,NcibIrZBg:`ArrowRight`,style:{width:`100%`},uKTtRpbhS:!1,variant:Q(`Y8TUleOK2`),VNczDV5_T:`work`,width:`100%`})})})})})}),d(P,{links:[{href:{webPageId:`FRPiVJAm_`},implicitPathVariables:void 0},{href:{webPageId:`FRPiVJAm_`},implicitPathVariables:void 0},{href:{webPageId:`FRPiVJAm_`},implicitPathVariables:void 0}],children:e=>d(M,{breakpoint:C,overrides:{TARYGz5CA:{width:`max(${u?.width||`100vw`} - 20px, 1px)`},uQRrO6hCw:{width:`calc(max(${u?.width||`100vw`} - 48px, 1px) - 4px)`}},children:d(W,{height:72,width:`calc(max((${u?.width||`100vw`} - 48px) / 2, 1px) - 24px)`,children:d(Yf,{animate:Up,className:`framer-19hcfgg-container`,"data-framer-appear-id":`19hcfgg`,initial:Wp,nodeId:`Zg7dMc0DI`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{transformPerspective:1200},children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{JuK7M5nzE:e[2],variant:Q(`btCsNWo1p`)},uQRrO6hCw:{JuK7M5nzE:e[1],variant:Q(`KanFvzW9o`)}},children:d(Xn,{avVFjwr_8:`SERVICES`,eqkivNDgL:`var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(140, 255, 46))`,height:`100%`,id:`Zg7dMc0DI`,JuK7M5nzE:e[0],layoutId:`Zg7dMc0DI`,NcibIrZBg:`ArrowRight`,style:{width:`100%`},uKTtRpbhS:!1,variant:Q(`Y8TUleOK2`),VNczDV5_T:`WORK`,width:`100%`})})})})})}),d(P,{links:[{href:{webPageId:`ntQfmYJAr`},implicitPathVariables:void 0},{href:{webPageId:`ntQfmYJAr`},implicitPathVariables:void 0},{href:{webPageId:`ntQfmYJAr`},implicitPathVariables:void 0}],children:e=>d(M,{breakpoint:C,overrides:{TARYGz5CA:{width:`max(${u?.width||`100vw`} - 20px, 1px)`},uQRrO6hCw:{width:`calc(max(${u?.width||`100vw`} - 48px, 1px) - 4px)`}},children:d(W,{height:72,width:`calc(max((${u?.width||`100vw`} - 48px) / 2, 1px) - 24px)`,children:d(Yf,{animate:Up,className:`framer-sszsg5-container`,"data-framer-appear-id":`sszsg5`,initial:Wp,nodeId:`ebbkdomSH`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{transformPerspective:1200},children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{JuK7M5nzE:e[2],variant:Q(`btCsNWo1p`)},uQRrO6hCw:{JuK7M5nzE:e[1],variant:Q(`KanFvzW9o`)}},children:d(Xn,{avVFjwr_8:`CONTACT`,eqkivNDgL:`var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(140, 255, 46))`,height:`100%`,id:`ebbkdomSH`,JuK7M5nzE:e[0],layoutId:`ebbkdomSH`,NcibIrZBg:`ArrowRight`,style:{width:`100%`},uKTtRpbhS:!1,variant:Q(`Y8TUleOK2`),VNczDV5_T:`WORK`,width:`100%`})})})})})})]})}),d(`div`,{className:`framer-1rl8hlq`,"data-framer-name":`Content`,children:g(`div`,{className:`framer-1v555c3`,"data-framer-name":`Heading`,children:[d(W,{children:d(U,{className:`framer-1txrjgb-container`,isAuthoredByUser:!0,nodeId:`bUmjt827K`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{fontSize:30,lineHeight:32},uQRrO6hCw:{fontSize:30,lineHeight:30}},children:d(jt,{activeColor:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(13, 13, 13))`,duration:3,easing:`easeInOut`,fontFamily:`inter display`,fontSize:40,fontWeight:`400`,height:`100%`,id:`bUmjt827K`,inactiveColor:`var(--token-af1df47b-ea84-448e-bdf0-a5ce0f875a59, rgb(115, 115, 115))`,layoutId:`bUmjt827K`,letterSpacing:0,lineHeight:40,paragraphAlign:`flex-start`,style:{maxWidth:`100%`,width:`100%`},text:`We're an AI-first design and development studio based in Indonesia. We design and build AI products, UI/UX interfaces and digital experiences for startups and companies across Indonesia and the US. From AI product interfaces and conversational UIs to dashboards and no-code builds — supported by AI-enhanced workflows that move faster without compromising craft.`,transitionStartIndex:0,width:`100%`})})})}),d(P,{links:[{href:{webPageId:`SaiU4ZJpa`},implicitPathVariables:void 0},{href:{webPageId:`SaiU4ZJpa`},implicitPathVariables:void 0},{href:{webPageId:`SaiU4ZJpa`},implicitPathVariables:void 0}],children:e=>d(W,{height:48,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{animate:Ap,initial:qp,optimized:!0}},children:d(Yf,{className:`framer-1ajmrvo-container`,"data-framer-appear-id":`1ajmrvo`,nodeId:`Fv0lw2fWK`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{JQPbxOZrF:e[2],variant:Q(`TM6f2ytrb`)},uQRrO6hCw:{JQPbxOZrF:e[1]}},children:d($e,{CSyo3aTPk:!1,Gh9QOfeLM:`About US`,height:`100%`,id:`Fv0lw2fWK`,JQPbxOZrF:e[0],layoutId:`Fv0lw2fWK`,variant:Q(`iJrMk7HF5`),vZZm_o9LA:!1,width:`100%`})})})})})})]})})]})}),g(S.section,{className:`framer-7ma1j6`,"data-framer-name":`Work`,layout:R,children:[d(W,{height:46,width:u?.width||`100vw`,children:d(U,{className:`framer-tjjepc-container`,nodeId:`XfhgclTzR`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{Hq7BZwPem:``,variant:Q(`kQZZjN_Db`)},uQRrO6hCw:{variant:Q(`kQZZjN_Db`)}},children:d(Ge,{height:`100%`,Hq7BZwPem:`(CAD® — 03)`,id:`XfhgclTzR`,layoutId:`XfhgclTzR`,NHubkDs7R:`Digital Showcase`,pWoyTVtQ4:`© Featured Projects`,style:{width:`100%`},variant:Q(`XFF72MIUC`),width:`100%`})})})}),g(`div`,{className:`framer-nioezp`,"data-framer-name":`Container`,children:[g(`div`,{className:`framer-1iqzdbj`,"data-framer-name":`Top`,children:[d(W,{height:250,width:u?.width||`100vw`,children:d(U,{className:`framer-19mrkgn-container`,nodeId:`YpgrrxUtY`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`mURiTOP2G`)},uQRrO6hCw:{variant:Q(`bkXk11oSP`)}},children:d(je,{bO6IhWfEy:`featured works© `,height:`100%`,id:`YpgrrxUtY`,layoutId:`YpgrrxUtY`,style:{width:`100%`},variant:Q(`XkAD5dcWw`),width:`100%`,xigbTPCJ6:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`})})})}),d(`div`,{className:`framer-hrs0gc`,"data-framer-name":`Line`})]}),d(`div`,{className:`framer-18reak`,children:d(`div`,{className:`framer-62qbuw`,children:d(we,{children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{query:nm()},uQRrO6hCw:{query:nm()}},children:d(rm,{query:tm(),children:(e,t,n)=>d(v,{children:e?.map(({Ak8hpUkis:e,ePveuLXb2:t,GoMV7FgAu:n,id:r,PaLGDVV0Z:i},o)=>(i??=``,e??=``,t??=``,d(O,{id:`b2ty3HN3m-${r}`,children:d(oe.Provider,{value:{PaLGDVV0Z:i},children:d(Ee,{href:{pathVariables:{PaLGDVV0Z:i},webPageId:`AQdzOvSwE`},motionChild:!0,nodeId:`N50o5Cwb7`,openInNewTab:!1,scopeId:`augiA20Il`,children:g(S.a,{className:`framer-1lfswo framer-lux5qc`,children:[g(`div`,{className:`framer-1xcv0fb`,children:[g(`div`,{className:`framer-t1w6l5`,"data-framer-name":`text`,children:[d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h4`,{className:`framer-styles-preset-p2sl1o`,"data-styles-preset":`CZm_OeNEw`,children:`Bolt`})}),className:`framer-1d1we3i`,"data-framer-name":`Title`,effect:Yp,fonts:[`Inter`],text:e,verticalAlignment:`top`,withExternalLayout:!0}),d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h6`,{className:`framer-styles-preset-5i8emc`,"data-styles-preset":`tb6OyQMXK`,children:`sonder-goods`})}),className:`framer-1v17aec`,"data-framer-name":`Services`,effect:Xp,fonts:[`Inter`],text:t,verticalAlignment:`top`,withExternalLayout:!0})]}),d($f,{__framer__animate:{transition:Qp},__framer__animateOnce:!0,__framer__enter:Zp,__framer__styleAppearEffectEnabled:!0,__framer__threshold:.5,__perspectiveFX:!1,__targetOpacity:1,className:`framer-227wem`,children:ae()&&d(M,{breakpoint:C,overrides:{TARYGz5CA:{svg:`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 45 45"><path d="M 22.5 45 C 10.074 45 0 34.926 0 22.5 C 0 10.074 10.074 0 22.5 0 C 34.926 0 45 10.074 45 22.5 C 45 34.926 34.926 45 22.5 45 Z" fill="var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(237, 75, 57)) /* {&quot;name&quot;:&quot;main primary&quot;} */"></path><path d="M 0.201 11.869 C 0.33 11.998 0.505 12.07 0.688 12.07 C 0.87 12.07 1.045 11.998 1.174 11.869 L 10.695 2.347 L 10.695 9.438 C 10.695 9.529 10.712 9.618 10.747 9.702 C 10.782 9.785 10.832 9.861 10.896 9.925 C 10.96 9.989 11.036 10.039 11.119 10.074 C 11.203 10.108 11.292 10.126 11.383 10.126 C 11.473 10.126 11.562 10.108 11.646 10.074 C 11.729 10.039 11.805 9.989 11.869 9.925 C 11.933 9.861 11.983 9.785 12.018 9.702 C 12.053 9.618 12.07 9.529 12.07 9.438 L 12.07 0.688 C 12.07 0.598 12.053 0.508 12.018 0.425 C 11.984 0.341 11.933 0.265 11.869 0.201 C 11.805 0.138 11.729 0.087 11.646 0.052 C 11.562 0.018 11.473 0 11.383 0 L 2.632 0 C 2.45 0 2.275 0.073 2.146 0.202 C 2.017 0.331 1.944 0.505 1.944 0.688 C 1.944 0.87 2.017 1.045 2.146 1.174 C 2.275 1.303 2.45 1.376 2.632 1.376 L 9.723 1.375 L 0.201 10.897 C 0.072 11.026 0 11.201 0 11.383 C 0 11.565 0.072 11.74 0.201 11.869 Z" transform="translate(16.965 16.965) rotate(45 6 6)" fill="var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(217, 217, 217)) /* {&quot;name&quot;:&quot;main w&quot;} */"></path></svg>`,svgContentId:9218305569},uQRrO6hCw:{svg:`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 45 45"><path d="M 22.5 45 C 10.074 45 0 34.926 0 22.5 C 0 10.074 10.074 0 22.5 0 C 34.926 0 45 10.074 45 22.5 C 45 34.926 34.926 45 22.5 45 Z" fill="var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(237, 75, 57)) /* {&quot;name&quot;:&quot;main primary&quot;} */"></path><path d="M 0.201 11.869 C 0.33 11.998 0.505 12.07 0.688 12.07 C 0.87 12.07 1.045 11.998 1.174 11.869 L 10.695 2.347 L 10.695 9.438 C 10.695 9.529 10.712 9.618 10.747 9.702 C 10.782 9.785 10.832 9.861 10.896 9.925 C 10.96 9.989 11.036 10.039 11.119 10.074 C 11.203 10.108 11.292 10.126 11.383 10.126 C 11.473 10.126 11.562 10.108 11.646 10.074 C 11.729 10.039 11.805 9.989 11.869 9.925 C 11.933 9.861 11.983 9.785 12.018 9.702 C 12.053 9.618 12.07 9.529 12.07 9.438 L 12.07 0.688 C 12.07 0.598 12.053 0.508 12.018 0.425 C 11.984 0.341 11.933 0.265 11.869 0.201 C 11.805 0.138 11.729 0.087 11.646 0.052 C 11.562 0.018 11.473 0 11.383 0 L 2.632 0 C 2.45 0 2.275 0.073 2.146 0.202 C 2.017 0.331 1.944 0.505 1.944 0.688 C 1.944 0.87 2.017 1.045 2.146 1.174 C 2.275 1.303 2.45 1.376 2.632 1.376 L 9.723 1.375 L 0.201 10.897 C 0.072 11.026 0 11.201 0 11.383 C 0 11.565 0.072 11.74 0.201 11.869 Z" transform="translate(16.965 16.965) rotate(45 6 6)" fill="var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(217, 217, 217)) /* {&quot;name&quot;:&quot;main w&quot;} */"></path></svg>`,svgContentId:9218305569}},children:d(ye,{className:`framer-195x03c hidden-72rtr7`,"data-framer-name":`Group 3`,opacity:1,svg:`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 45 45"><path d="M 22.5 45 C 10.074 45 0 34.926 0 22.5 C 0 10.074 10.074 0 22.5 0 C 34.926 0 45 10.074 45 22.5 C 45 34.926 34.926 45 22.5 45 Z" fill="rgb(255, 255, 255)"></path><path d="M 0.201 11.869 C 0.33 11.998 0.505 12.07 0.688 12.07 C 0.87 12.07 1.045 11.998 1.174 11.869 L 10.695 2.347 L 10.695 9.438 C 10.695 9.529 10.712 9.618 10.747 9.702 C 10.782 9.785 10.832 9.861 10.896 9.925 C 10.96 9.989 11.036 10.039 11.119 10.074 C 11.203 10.108 11.292 10.126 11.383 10.126 C 11.473 10.126 11.562 10.108 11.646 10.074 C 11.729 10.039 11.805 9.989 11.869 9.925 C 11.933 9.861 11.983 9.785 12.018 9.702 C 12.053 9.618 12.07 9.529 12.07 9.438 L 12.07 0.688 C 12.07 0.598 12.053 0.508 12.018 0.425 C 11.984 0.341 11.933 0.265 11.869 0.201 C 11.805 0.138 11.729 0.087 11.646 0.052 C 11.562 0.018 11.473 0 11.383 0 L 2.632 0 C 2.45 0 2.275 0.073 2.146 0.202 C 2.017 0.331 1.944 0.505 1.944 0.688 C 1.944 0.87 2.017 1.045 2.146 1.174 C 2.275 1.303 2.45 1.376 2.632 1.376 L 9.723 1.375 L 0.201 10.897 C 0.072 11.026 0 11.201 0 11.383 C 0 11.565 0.072 11.74 0.201 11.869 Z" transform="translate(16.965 16.965) rotate(45 6 6)" fill="var(--token-b27e3547-de99-4c7d-92e6-eee9fef695b5, rgb(13, 13, 13)) /* {&quot;name&quot;:&quot;main line&quot;} */"></path></svg>`,svgContentId:10029386685,withExternalLayout:!0})})})]}),g($f,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-1klr08c`,children:[se()&&d(W,{children:d(U,{className:`framer-22dy18-container hidden-1tqphhv hidden-12a2gtg`,"data-code-component-plugin-id":`84d4c1`,"data-framer-cursor":`1azdmuu`,isAuthoredByUser:!0,isModuleExternal:!0,nodeId:`ikPfLeyEK`,scopeId:`augiA20Il`,children:d(tt,{autoPlay:!0,background:`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(217, 217, 217))`,gridHoverMultiplier:1,gridMouseRadius:.02,gridRelaxation:.8,gridResolution:8,gridStrength:0,height:`100%`,id:`ikPfLeyEK`,imageSrc:$p(n),layoutId:`ikPfLeyEK`,lerpFactor:.05,loop:!0,maskRadius:.25,maskSpeed:.8,mediaType:`image`,muted:!0,playbackRate:1,radiusLerpSpeed:.1,style:{height:`100%`,width:`100%`},turbulenceIntensity:.085,videoFile:`https://framerusercontent.com/assets/ySz8xtQzYnBagfZ0xjRNAYe0qw.mp4`,videoSourceType:`upload`,videoUrl:`https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`,width:`100%`})})}),ae()&&d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:400,width:`max(max(${u?.width||`100vw`}, 50px) - 20px, 1px)`},uQRrO6hCw:{height:500,width:`max(max(${u?.width||`100vw`}, 50px) - 44px, 1px)`}},children:d(W,{children:d(U,{className:`framer-17vtz63-container hidden-72rtr7`,nodeId:`FNtjaPsuU`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`h168Mv4RE`)}},children:d(Et,{height:`100%`,id:`FNtjaPsuU`,layoutId:`FNtjaPsuU`,style:{height:`100%`,width:`100%`},V8Is3GchN:em(n),variant:Q(`ML0f89iXR`),width:`100%`})})})})})]}),ce()&&d(`div`,{className:`framer-s3skcm hidden-72rtr7 hidden-1tqphhv`,"data-framer-name":`Line`})]})})})},r)))})})})})})}),g(`div`,{className:`framer-1lbgz5f`,children:[se()&&d(`div`,{className:`framer-dmggsd hidden-1tqphhv hidden-12a2gtg`,children:d(we,{children:d(rm,{query:im(),children:(e,t,n)=>d(v,{children:e?.map(({Ak8hpUkis:e,ePveuLXb2:t,GoMV7FgAu:n,id:r,PaLGDVV0Z:i},o)=>(i??=``,e??=``,t??=``,d(O,{id:`rbN91C5rb-${r}`,children:d(oe.Provider,{value:{PaLGDVV0Z:i},children:d(Ee,{href:{pathVariables:{PaLGDVV0Z:i},webPageId:`AQdzOvSwE`},motionChild:!0,nodeId:`D83Wu8EN5`,openInNewTab:!1,scopeId:`augiA20Il`,children:g(S.a,{className:`framer-3kvwju framer-lux5qc`,children:[d(`div`,{className:`framer-1e1kg6g`,children:g(`div`,{className:`framer-1wc25mh`,"data-framer-name":`text`,children:[d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h4`,{className:`framer-styles-preset-p2sl1o`,"data-styles-preset":`CZm_OeNEw`,children:`Bolt`})}),className:`framer-1hr9cy5`,"data-framer-name":`Title`,effect:Yp,fonts:[`Inter`],text:e,verticalAlignment:`top`,withExternalLayout:!0}),d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h6`,{className:`framer-styles-preset-5i8emc`,"data-styles-preset":`tb6OyQMXK`,children:`sonder-goods`})}),className:`framer-16xdd6i`,"data-framer-name":`Services`,effect:Xp,fonts:[`Inter`],text:t,verticalAlignment:`top`,withExternalLayout:!0})]})}),d($f,{__framer__spring:{damping:60,delay:0,duration:.3,ease:[.44,0,.56,1],mass:1,stiffness:217,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:.8,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-1gs93qh`,children:d(W,{children:d(U,{className:`framer-1u950ra-container`,"data-code-component-plugin-id":`84d4c1`,"data-framer-cursor":`1azdmuu`,isAuthoredByUser:!0,isModuleExternal:!0,nodeId:`auJtMioq5`,scopeId:`augiA20Il`,children:d(tt,{autoPlay:!0,background:`var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(217, 217, 217))`,gridHoverMultiplier:1,gridMouseRadius:.12,gridRelaxation:.9,gridResolution:32,gridStrength:0,height:`100%`,id:`auJtMioq5`,imageSrc:$p(n),layoutId:`auJtMioq5`,lerpFactor:.05,loop:!0,maskRadius:.25,maskSpeed:.8,mediaType:`image`,muted:!0,playbackRate:1,radiusLerpSpeed:.15,style:{height:`100%`,width:`100%`},turbulenceIntensity:.085,videoFile:`https://framerusercontent.com/assets/ySz8xtQzYnBagfZ0xjRNAYe0qw.mp4`,videoSourceType:`upload`,videoUrl:`https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`,width:`100%`})})})})]})})})},r)))})})})}),d(P,{links:[{href:{webPageId:`TMUEGlXDC`},implicitPathVariables:void 0},{href:{webPageId:`TMUEGlXDC`},implicitPathVariables:void 0},{href:{webPageId:`TMUEGlXDC`},implicitPathVariables:void 0}],children:e=>d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:210,width:u?.width||`100vw`},uQRrO6hCw:{height:340,width:u?.width||`100vw`}},children:d(W,{height:1426,width:`max(${u?.width||`100vw`} / 4, 1px)`,children:d(U,{className:`framer-lk9h5n-container`,nodeId:`Hx02PtZoa`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{PxgvdKZZf:e[2],variant:Q(`bBgtVsIs3`)},uQRrO6hCw:{PxgvdKZZf:e[1],variant:Q(`bHf_6n59s`)}},children:d(Tt,{height:`100%`,id:`Hx02PtZoa`,layoutId:`Hx02PtZoa`,PxgvdKZZf:e[0],style:{height:`100%`,width:`100%`},variant:Q(`CzI6s8JpY`),width:`100%`})})})})})})]})]})]}),g(S.section,{className:`framer-ywystf`,"data-framer-name":`Services`,layout:R,children:[d(W,{height:46,width:u?.width||`100vw`,children:d(U,{className:`framer-17yesjc-container`,nodeId:`QHJIkFW3i`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{Hq7BZwPem:``,variant:Q(`kQZZjN_Db`)},uQRrO6hCw:{variant:Q(`kQZZjN_Db`)}},children:d(Ge,{height:`100%`,Hq7BZwPem:`(CAD® — 04)`,id:`QHJIkFW3i`,layoutId:`QHJIkFW3i`,NHubkDs7R:`Digital Execution`,pWoyTVtQ4:`© Services`,style:{width:`100%`},variant:Q(`XFF72MIUC`),width:`100%`})})})}),g(`div`,{className:`framer-1t6jcw3`,"data-framer-name":`Top`,children:[d(W,{height:250,width:u?.width||`100vw`,children:d(U,{className:`framer-1du06cx-container`,nodeId:`jn7_SV4QJ`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`mURiTOP2G`)},uQRrO6hCw:{variant:Q(`bkXk11oSP`)}},children:d(je,{bO6IhWfEy:`services© `,height:`100%`,id:`jn7_SV4QJ`,layoutId:`jn7_SV4QJ`,style:{width:`100%`},variant:Q(`XkAD5dcWw`),width:`100%`,xigbTPCJ6:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`})})})}),d(`div`,{className:`framer-wgmk6y`,"data-framer-name":`Line`})]}),g(`div`,{className:`framer-wadrs7`,children:[ae()&&d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:1604,width:`calc(${u?.width||`100vw`} - 20px)`},uQRrO6hCw:{height:1604,width:`calc(${u?.width||`100vw`} - 48px)`}},children:d(W,{children:d(U,{className:`framer-y7uph4-container hidden-72rtr7`,nodeId:`T_D5h89qb`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{RIs4WggH8:`Video Ads & Motion Content`,variant:Q(`shDs9XFyT`),zQQWzO1tU:`Web`},uQRrO6hCw:{RIs4WggH8:`Video Ads & Motion Content`,variant:Q(`CESPVkUGH`),zQQWzO1tU:`Web`}},children:d(ht,{height:`100%`,id:`T_D5h89qb`,layoutId:`T_D5h89qb`,RIs4WggH8:`Motion`,style:{width:`100%`},variant:Q(`BAfocHfDc`),WGSDZB7Fd:`Brand Design`,width:`100%`,YPOJCl6ee:`UI/UX`,zQQWzO1tU:`Web Development`})})})})}),se()&&g(`div`,{className:`framer-1jprvnt hidden-1tqphhv hidden-12a2gtg`,"data-framer-name":`Lists`,children:[d(W,{height:221,width:u?.width||`100vw`,children:d(Yf,{animate:am,className:`framer-6iau91-container`,"data-framer-appear-id":`6iau91`,initial:om,nodeId:`Y7am94LBm`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(_t,{eOtHOzF0f:`Product Design`,Et3xTcuqo:`Identity Design`,GuTmvlMbQ:`Strategy-led brand identities built with clarity and consistency. AI-supported research and exploration help us test directions faster while keeping creative decisions intentional.`,height:`100%`,Hg3q_ZzW_:`Brand Design`,id:`Y7am94LBm`,j5gTDGx7i:`Packaging`,layoutId:`Y7am94LBm`,style:{width:`100%`},t5sDfbJk8:`Brand Assets`,variant:Q(`N5iOOyMCu`),width:`100%`})})}),d(P,{links:[{href:{webPageId:`uB4opPeoe`},implicitPathVariables:void 0},{href:{webPageId:`f3F2QpYnZ`},implicitPathVariables:void 0}],children:e=>d(W,{height:221,width:u?.width||`100vw`,children:d(Yf,{animate:am,className:`framer-8dgr37-container`,"data-framer-appear-id":`8dgr37`,initial:om,nodeId:`UDNb8F6RT`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(_t,{eOtHOzF0f:`Short-Form Video Creation`,Et3xTcuqo:`AI Video Ads`,GuTmvlMbQ:`Performance-driven video content created using modern production pipelines. AI-assisted workflows support faster iteration, scalable output, and platform-native formats without losing visual quality.`,height:`100%`,Hg3q_ZzW_:`Video Ads & Motion Content`,id:`UDNb8F6RT`,j5gTDGx7i:`Product Demo & Explainer Videos`,kDny23RpD:e[0],layoutId:`UDNb8F6RT`,OpehLkovb:e[1],style:{width:`100%`},t5sDfbJk8:`AI UGC-Style Video Ads`,variant:Q(`N5iOOyMCu`),width:`100%`})})})}),d(P,{links:[{href:{webPageId:`i9jzccae9`},implicitPathVariables:void 0}],children:e=>d(W,{height:221,width:u?.width||`100vw`,children:d(Yf,{animate:am,className:`framer-1e6047l-container`,"data-framer-appear-id":`1e6047l`,initial:om,nodeId:`Om1PL577j`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(_t,{eOtHOzF0f:`UI/UX Design`,Et3xTcuqo:`User Research`,GuTmvlMbQ:`User-first digital experiences designed through research, structure, and iteration. AI-assisted analysis and prototyping help refine flows, validate ideas, and accelerate design cycles.`,height:`100%`,Hg3q_ZzW_:`UI/UX`,id:`Om1PL577j`,j5gTDGx7i:`Prototyping`,layoutId:`Om1PL577j`,obPwdNvab:e[0],style:{width:`100%`},t5sDfbJk8:`Micro Interaction`,variant:Q(`N5iOOyMCu`),width:`100%`})})})}),d(W,{height:221,width:u?.width||`100vw`,children:d(Yf,{animate:am,className:`framer-k68jj1-container`,"data-framer-appear-id":`k68jj1`,initial:om,nodeId:`nrXSIKrR9`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(_t,{eOtHOzF0f:`App Development`,Et3xTcuqo:`Website Development`,GuTmvlMbQ:`High-performance websites and applications built for clarity and interaction. AI-enhanced development workflows support faster builds, smarter optimisation, and scalable digital systems.`,height:`100%`,Hg3q_ZzW_:`Web`,id:`nrXSIKrR9`,j5gTDGx7i:`E- commerce`,layoutId:`nrXSIKrR9`,style:{width:`100%`},t5sDfbJk8:`Interactive Design`,variant:Q(`N5iOOyMCu`),width:`100%`})})})]}),d(`div`,{className:`framer-ux0ov5`,children:d(P,{links:[{href:{webPageId:`FRPiVJAm_`},implicitPathVariables:void 0},{href:{webPageId:`FRPiVJAm_`},implicitPathVariables:void 0},{href:{webPageId:`FRPiVJAm_`},implicitPathVariables:void 0}],children:e=>d(W,{height:48,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{animate:Ap,initial:qp,optimized:!0}},children:d(Yf,{className:`framer-x5680d-container`,"data-framer-appear-id":`x5680d`,nodeId:`ucNjDBRaV`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{JQPbxOZrF:e[2],variant:Q(`TM6f2ytrb`)},uQRrO6hCw:{JQPbxOZrF:e[1]}},children:d($e,{CSyo3aTPk:!1,Gh9QOfeLM:`Explore Services`,height:`100%`,id:`ucNjDBRaV`,JQPbxOZrF:e[0],layoutId:`ucNjDBRaV`,variant:Q(`iJrMk7HF5`),vZZm_o9LA:!1,width:`100%`})})})})})})})]})]}),g(S.section,{className:`framer-11323od`,"data-framer-name":`AI LABS`,layout:R,children:[d(W,{height:46,width:u?.width||`100vw`,children:d(U,{className:`framer-7lm6qh-container`,nodeId:`aI3nOfsdu`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{Hq7BZwPem:``,variant:Q(`kQZZjN_Db`)},uQRrO6hCw:{variant:Q(`kQZZjN_Db`)}},children:d(Ge,{height:`100%`,Hq7BZwPem:`(CAD® — 05)`,id:`aI3nOfsdu`,layoutId:`aI3nOfsdu`,NHubkDs7R:`Modern Intelligence`,pWoyTVtQ4:`© AI Labs`,style:{width:`100%`},variant:Q(`XFF72MIUC`),width:`100%`})})})}),g(`div`,{className:`framer-1tqh0cb`,"data-framer-name":`Container`,children:[g(`div`,{className:`framer-c7sxng`,"data-framer-name":`Top`,children:[d(W,{height:250,width:u?.width||`100vw`,children:d(U,{className:`framer-1c1x4gi-container`,nodeId:`cy4HXLtFL`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`mURiTOP2G`)},uQRrO6hCw:{variant:Q(`bkXk11oSP`)}},children:d(je,{bO6IhWfEy:`creative AI labs© `,height:`100%`,id:`cy4HXLtFL`,layoutId:`cy4HXLtFL`,style:{width:`100%`},variant:Q(`XkAD5dcWw`),width:`100%`,xigbTPCJ6:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`})})})}),d(`div`,{className:`framer-1al6299`,"data-framer-name":`Line`})]}),g(`div`,{className:`framer-1j6rg96`,"data-framer-name":`Hero`,children:[g(`div`,{className:`framer-qrxjfh`,children:[N()&&d(W,{children:d(U,{className:`framer-18gt9zy-container hidden-12a2gtg`,isAuthoredByUser:!0,nodeId:`stwX7vNGw`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{imageHeight:138,imageWidth:280,translateZ:317}},children:d(kt,{borderRadius:8,height:`100%`,id:`stwX7vNGw`,imageHeight:189,imageWidth:341,items:[{altText:`AI assisted creative exploration for design`,mediaType:`video`,video:`/mirror-assets/framerusercontent.com/assets/XDgwAJjR9S6XWNDVgpKHtnno9T0.mp4`},{altText:`AI enhanced workflows for digital design`,image:`/mirror-assets/framerusercontent.com/images/qVzORwPuPkQefyEz4Y8zKGHAmHA__beecfb0987.webp`,mediaType:`image`},{altText:`AI driven experimentation in creative processes`,mediaType:`video`,video:`/mirror-assets/framerusercontent.com/assets/RlKTJ9ZnR8JDTSsKouGyT4pIlxQ.mp4`},{altText:`AI supported design and development workflows`,image:`/mirror-assets/framerusercontent.com/images/NVm2sNks47WS8GWV2xvQiZVzmc__beecfb0987.webp`,mediaType:`image`},{altText:`AI tools integrated into creative studio processes`,mediaType:`video`,video:`/mirror-assets/framerusercontent.com/assets/P08dNtnQGOatSwxaWZIHpBqk.mp4`},{altText:`AI assisted design research and exploration`,image:`/mirror-assets/framerusercontent.com/images/9TQWGGP9B2SkuTvIY58XszgHo9Q__beecfb0987.webp`,mediaType:`image`}],layoutId:`stwX7vNGw`,pauseOnHover:!0,rotateSpeed:60,scrollSpeed:.6,showBackface:!0,style:{height:`100%`,width:`100%`},translateZ:400,width:`100%`})})})}),ce()&&d(W,{children:d(U,{className:`framer-mdbiad-container hidden-72rtr7 hidden-1tqphhv`,isAuthoredByUser:!0,nodeId:`u55QOPVkW`,scopeId:`augiA20Il`,children:d(kt,{borderRadius:7,height:`100%`,id:`u55QOPVkW`,imageHeight:116,imageWidth:200,items:[{altText:`AI enhanced workflows for digital design`,mediaType:`video`,video:`/mirror-assets/framerusercontent.com/assets/4hBvPkxeg1TaOBltUHDMHxxn0.mp4`},{altText:`AI assisted creative exploration for design`,image:`/mirror-assets/framerusercontent.com/images/NyuhduTsWma0ZPuzBw4Sbmwivic__e0df6cb384.webp`,mediaType:`image`},{altText:`AI driven experimentation in creative processes`,mediaType:`video`,video:`/mirror-assets/framerusercontent.com/assets/LHaqUZaphExsrcSfcv0mBHyQ.mp4`},{altText:`AI supported design and development workflows`,image:`/mirror-assets/framerusercontent.com/images/Z4zyvgz20rIzUKoSe2ovcZADLXw__ed9b2ad94d.webp`,mediaType:`image`},{altText:`AI tools integrated into creative studio processes`,mediaType:`video`,video:`/mirror-assets/framerusercontent.com/assets/njBqLDGSUOrwgNevMRigxLDFQHw.mp4`},{altText:`AI assisted design research and exploration`,image:`/mirror-assets/framerusercontent.com/images/2YGtjo0dsKTEFaJWVCuDLGk0eAE__ed9b2ad94d.webp`,mediaType:`image`}],layoutId:`u55QOPVkW`,pauseOnHover:!0,rotateSpeed:60,scrollSpeed:.6,showBackface:!0,style:{height:`100%`,width:`100%`},translateZ:199,width:`100%`})})})]}),d(`div`,{className:`framer-o2muj8`,children:g(`div`,{className:`framer-6tmci0`,"data-framer-name":`Heading`,children:[d(W,{children:d(U,{className:`framer-1848yrm-container`,isAuthoredByUser:!0,nodeId:`tT2pb4tTl`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{fontSize:30,lineHeight:30,paragraphAlign:`flex-start`},uQRrO6hCw:{fontSize:30,lineHeight:30,style:{width:`100%`}}},children:d(jt,{activeColor:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(13, 13, 13))`,duration:3,easing:`easeInOut`,fontFamily:`inter display`,fontSize:40,fontWeight:`400`,height:`100%`,id:`tT2pb4tTl`,inactiveColor:`var(--token-af1df47b-ea84-448e-bdf0-a5ce0f875a59, rgb(115, 115, 115))`,layoutId:`tT2pb4tTl`,letterSpacing:0,lineHeight:40,paragraphAlign:`center`,style:{maxWidth:`100%`,width:`100%`},text:`Our Lab is where we explore AI-driven workflows, emerging tools, and modern creative production methods. From testing AI video ads and content systems to experimenting with new design and development approaches, this is where ideas are validated before being applied to real client work.`,transitionStartIndex:0,width:`100%`})})})}),d(P,{links:[{href:{webPageId:`PVTdjHVai`},implicitPathVariables:void 0},{href:{webPageId:`PVTdjHVai`},implicitPathVariables:void 0},{href:{webPageId:`PVTdjHVai`},implicitPathVariables:void 0}],children:e=>d(W,{height:48,children:d(U,{className:`framer-1ug54fm-container`,nodeId:`S6QTad1PT`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{JQPbxOZrF:e[2],variant:Q(`TM6f2ytrb`)},uQRrO6hCw:{JQPbxOZrF:e[1]}},children:d($e,{CSyo3aTPk:!1,Gh9QOfeLM:`Inside AI Labs`,height:`100%`,id:`S6QTad1PT`,JQPbxOZrF:e[0],layoutId:`S6QTad1PT`,variant:Q(`iJrMk7HF5`),vZZm_o9LA:!1,width:`100%`})})})})})]})})]})]})]}),le()&&g(S.section,{className:`framer-1390c7e hidden-1tqphhv`,"data-framer-name":`clients`,layout:R,children:[d(W,{height:46,width:u?.width||`100vw`,children:d(U,{className:`framer-1bhtlar-container`,nodeId:`wGpl0KdgI`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{Hq7BZwPem:``,variant:Q(`kQZZjN_Db`)}},children:d(Ge,{height:`100%`,Hq7BZwPem:`(CAD® — 06)`,id:`wGpl0KdgI`,layoutId:`wGpl0KdgI`,NHubkDs7R:`Brand Partners`,pWoyTVtQ4:`© Clients`,style:{width:`100%`},variant:Q(`XFF72MIUC`),width:`100%`})})})}),d(`div`,{className:`framer-7nw8gs`,"data-framer-name":`Client Content`,children:g(`div`,{className:`framer-aw0pws`,"data-framer-name":`Scroll Animation Section`,children:[d(W,{height:250,width:u?.width||`100vw`,children:d(U,{className:`framer-1i5d9wo-container`,nodeId:`xBmXjinw5`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`mURiTOP2G`)}},children:d(je,{bO6IhWfEy:`clients©  `,height:`100%`,id:`xBmXjinw5`,layoutId:`xBmXjinw5`,style:{width:`100%`},variant:Q(`XkAD5dcWw`),width:`100%`,xigbTPCJ6:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`})})})}),g(`div`,{className:`framer-uhiquf`,"data-framer-name":`Sticky`,children:[N()&&d(`div`,{className:`framer-yo1wig hidden-12a2gtg`,"data-framer-name":`Content`,children:g($f,{__framer__spring:{bounce:0,damping:50,delay:0,duration:1,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:.1,stiffness:200,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:240}},{ref:B,target:{opacity:1,rotate:0,rotateX:0,rotateY:-180,scale:1,skewX:0,skewY:0,x:0,y:-200}}],__framer__transformTrigger:`onScrollTarget`,__framer__transformViewportThreshold:1,__perspectiveFX:!1,__targetOpacity:1,className:`framer-zc56pd`,"data-framer-name":`3D Space`,style:{rotateY:90,transformPerspective:1200},children:[d(`div`,{className:`framer-nubgww`,"data-framer-name":`1`,children:d(W,{height:311,width:`420px`,children:d(U,{className:`framer-1qmwz19-container`,nodeId:`h9tmL6gKx`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d($t,{height:`100%`,id:`h9tmL6gKx`,layoutId:`h9tmL6gKx`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/0plTiAnUv21Biz4otyCA4Xhgbvc__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/0plTiAnUv21Biz4otyCA4Xhgbvc__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/0plTiAnUv21Biz4otyCA4Xhgbvc__7d1eb95317.svg 540w`},`Google technology company logo`),variant:Q(`pzbnDBwPq`),width:`100%`})})})}),d(S.div,{className:`framer-o6wfn3`,"data-framer-name":`2`,style:{rotateY:45},children:d(W,{height:311,width:`420px`,children:d(U,{className:`framer-1yykzln-container`,nodeId:`eJOob7WuE`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d($t,{height:`100%`,id:`eJOob7WuE`,layoutId:`eJOob7WuE`,style:{height:`100%`,width:`100%`},variant:Q(`pzbnDBwPq`),width:`100%`})})})}),d(S.div,{className:`framer-lpbbuk`,"data-framer-name":`3`,style:{rotateY:90},children:d(W,{height:311,width:`420px`,children:d(U,{className:`framer-1ihlcpm-container`,nodeId:`K5wL7QR5Y`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d($t,{height:`100%`,id:`K5wL7QR5Y`,layoutId:`K5wL7QR5Y`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg 540w`},`Cult fitness and wellness brand logo`),variant:Q(`pzbnDBwPq`),width:`100%`})})})}),d(S.div,{className:`framer-1lhrha6`,"data-framer-name":`4`,style:{rotateY:135},children:d(W,{height:311,width:`420px`,children:d(U,{className:`framer-1piis0v-container`,nodeId:`T5bFVSD8o`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d($t,{height:`100%`,id:`T5bFVSD8o`,layoutId:`T5bFVSD8o`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg 540w`},`Amazon Prime Video streaming platform logo`),variant:Q(`pzbnDBwPq`),width:`100%`})})})}),d(S.div,{className:`framer-yt13h4`,"data-framer-name":`5`,style:{rotateY:180},children:d(W,{height:311,width:`420px`,children:d(U,{className:`framer-15a3dom-container`,nodeId:`pckhglsWk`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d($t,{height:`100%`,id:`pckhglsWk`,layoutId:`pckhglsWk`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg 540w`},`Xiaomi consumer electronics brand logo`),variant:Q(`pzbnDBwPq`),width:`100%`})})})})]})}),ce()&&g(`div`,{className:`framer-104ks9w hidden-72rtr7`,"data-framer-name":`Content`,children:[d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-gj77t4-container`,nodeId:`UcDaxQLWL`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`UcDaxQLWL`,layoutId:`UcDaxQLWL`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-seejr3-container`,nodeId:`aLP18N0NA`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`aLP18N0NA`,layoutId:`aLP18N0NA`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-36sqqn-container`,nodeId:`gkdJoDAiB`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`gkdJoDAiB`,layoutId:`gkdJoDAiB`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/6c8ebCk1CPUUqN7mJqdTIro1vf8__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/6c8ebCk1CPUUqN7mJqdTIro1vf8__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/6c8ebCk1CPUUqN7mJqdTIro1vf8__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-177hdmh-container`,nodeId:`fBC1wsiur`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`fBC1wsiur`,layoutId:`fBC1wsiur`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/nBgZK7Qk4IzhjOsxyGkPy8Do4__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/nBgZK7Qk4IzhjOsxyGkPy8Do4__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/nBgZK7Qk4IzhjOsxyGkPy8Do4__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-16wxizc-container`,nodeId:`tUBDxUknP`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`tUBDxUknP`,layoutId:`tUBDxUknP`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/1WklWAqgQysFGJts2QMbDBVxdV8__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/1WklWAqgQysFGJts2QMbDBVxdV8__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/1WklWAqgQysFGJts2QMbDBVxdV8__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-1i6w1zm-container`,nodeId:`bJUlzuhMb`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`bJUlzuhMb`,layoutId:`bJUlzuhMb`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/NCKXFw71XpwIRUkb7CkI8cEXCXc__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/NCKXFw71XpwIRUkb7CkI8cEXCXc__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/NCKXFw71XpwIRUkb7CkI8cEXCXc__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-wksxlq-container`,nodeId:`cIb37jOPg`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`cIb37jOPg`,layoutId:`cIb37jOPg`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{TARYGz5CA:{height:180,width:`max((${u?.width||`100vw`} - 30px) / 2, 50px)`}},children:d(W,{children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-yt0396-container`,nodeId:`cbiz23OHY`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`cbiz23OHY`,layoutId:`cbiz23OHY`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg 540w`},``),style:{width:`100%`},width:`100%`})})})})]})]}),N()&&d(`div`,{className:`framer-n0cvq4 hidden-12a2gtg`,"data-framer-name":`Trigger`,id:V,ref:B}),ce()&&d(`div`,{className:`framer-10n1gmo hidden-72rtr7`,"data-framer-name":`Line`})]})})]}),g(S.section,{className:`framer-1o57vge`,"data-framer-name":`awards`,layout:R,children:[d(W,{height:46,width:u?.width||`100vw`,children:d(U,{className:`framer-spzito-container`,nodeId:`yLrEAukrm`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{Hq7BZwPem:``,variant:Q(`kQZZjN_Db`)},uQRrO6hCw:{variant:Q(`kQZZjN_Db`)}},children:d(Ge,{height:`100%`,Hq7BZwPem:`(CAD® — 07)`,id:`yLrEAukrm`,layoutId:`yLrEAukrm`,NHubkDs7R:`How We Work`,pWoyTVtQ4:`© Principles`,style:{width:`100%`},variant:Q(`XFF72MIUC`),width:`100%`})})})}),g(`div`,{className:`framer-119mquo`,"data-framer-name":`Container`,children:[g(`div`,{className:`framer-1uwarsg`,"data-framer-name":`Top`,children:[d(W,{height:250,width:u?.width||`100vw`,children:d(U,{className:`framer-1v43hem-container`,nodeId:`kbZ7xfr7f`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`mURiTOP2G`)},uQRrO6hCw:{variant:Q(`bkXk11oSP`)}},children:d(je,{bO6IhWfEy:`principles© `,height:`100%`,id:`kbZ7xfr7f`,layoutId:`kbZ7xfr7f`,style:{width:`100%`},variant:Q(`XkAD5dcWw`),width:`100%`,xigbTPCJ6:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`})})})}),d(`div`,{className:`framer-89vbhk`,"data-border":!0,"data-framer-name":`Line`})]}),g(`div`,{className:`framer-ep1szp`,"data-framer-name":`Mentors`,children:[d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-lj3wyx-container`,nodeId:`iY9SrwBY5`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EDiscovery%20first%3C%2Ftext%3E%3C%2Fsvg%3E`},`Discovery first`),height:`100%`,id:`iY9SrwBY5`,layoutId:`iY9SrwBY5`,MgQPVhhoq:`01`,style:{width:`100%`},uwbvo2wQ5:`Strategy-led Design`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-10mzqyn`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-4yj7d2-container`,nodeId:`JrbeXbRkG`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3ESpeed%20%2B%20craft%3C%2Ftext%3E%3C%2Fsvg%3E`},`Speed + craft`),height:`100%`,id:`JrbeXbRkG`,layoutId:`JrbeXbRkG`,MgQPVhhoq:`02`,style:{width:`100%`},uwbvo2wQ5:`AI-assisted Workflow`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-n74bmt`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-11ir7yu-container`,nodeId:`slG5BDx8_`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EUser-led%20clarity%3C%2Ftext%3E%3C%2Fsvg%3E`},`User-led clarity`),variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EFast%20%2B%20stable%3C%2Ftext%3E%3C%2Fsvg%3E`},`Fast + stable`),height:`100%`,id:`slG5BDx8_`,layoutId:`slG5BDx8_`,MgQPVhhoq:`03`,style:{width:`100%`},uwbvo2wQ5:`UI/UX Craft`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-qqtbn9`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-1c51veg-container`,nodeId:`zQTWrh7W3`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EMotion%20with%20purpose%3C%2Ftext%3E%3C%2Fsvg%3E`},`Motion with purpose`),height:`100%`,id:`zQTWrh7W3`,layoutId:`zQTWrh7W3`,MgQPVhhoq:`04`,style:{width:`100%`},uwbvo2wQ5:`Web Performance`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-135euyk`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-1isg0lq-container`,nodeId:`Ud3TCMnYK`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EOne%20visual%20system%3C%2Ftext%3E%3C%2Fsvg%3E`},`One visual system`),height:`100%`,id:`Ud3TCMnYK`,layoutId:`Ud3TCMnYK`,MgQPVhhoq:`05`,style:{width:`100%`},uwbvo2wQ5:`Motion Systems`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-1h496uj`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-13sp2m4-container`,nodeId:`KBLCGBBId`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EBuilt%20to%20scale%3C%2Ftext%3E%3C%2Fsvg%3E`},`Built to scale`),height:`100%`,id:`KBLCGBBId`,layoutId:`KBLCGBBId`,MgQPVhhoq:`06`,style:{width:`100%`},uwbvo2wQ5:`Brand Consistency`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-1bt3d5c`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-1tgp60h-container`,nodeId:`fdxSPllEY`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3ETransparent%20rhythm%3C%2Ftext%3E%3C%2Fsvg%3E`},`Transparent rhythm`),height:`100%`,id:`fdxSPllEY`,layoutId:`fdxSPllEY`,MgQPVhhoq:`07`,style:{width:`100%`},uwbvo2wQ5:`Scalable Delivery`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-1ymgj1l`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-fwdr5h-container`,"data-framer-name":`Laura`,name:`Laura`,nodeId:`XysX44sAz`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EMeasure%20%2B%20improve%3C%2Ftext%3E%3C%2Fsvg%3E`},`Measure + improve`),height:`100%`,id:`XysX44sAz`,layoutId:`XysX44sAz`,MgQPVhhoq:`08`,name:`Laura`,style:{width:`100%`},uwbvo2wQ5:`Client Collaboration`,variant:Q(`b5XHjfOba`),width:`100%`})})})}),d(`div`,{className:`framer-14eh8b0`,"data-border":!0,"data-framer-name":`Line`}),d(W,{height:56,width:u?.width||`100vw`,children:d(U,{className:`framer-1jq9ugx-container`,nodeId:`Ntfle5zeX`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{variant:Q(`XLtv5QtVC`)},uQRrO6hCw:{variant:Q(`PhSw4F4wh`)}},children:d(lt,{B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20rx%3D%22200%22%20fill%3D%22%230d0d0d%22%2F%3E%3Ctext%20x%3D%22200%22%20y%3D%22205%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ffffff%22%20font-family%3D%22Inter%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22600%22%20letter-spacing%3D%22-1%22%3EDiscovery%20first%3C%2Ftext%3E%3C%2Fsvg%3E`},`Discovery first`),height:`100%`,id:`Ntfle5zeX`,layoutId:`Ntfle5zeX`,MgQPVhhoq:`09`,style:{width:`100%`},uwbvo2wQ5:`Continuous Optimization`,variant:Q(`b5XHjfOba`),width:`100%`})})})})]})]})]}),re()&&g(S.section,{className:`framer-kjjtdr hidden-72rtr7 hidden-12a2gtg`,"data-framer-name":`clients`,layout:R,children:[d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:u?.width||`100vw`}},children:d(W,{height:46,children:d(U,{className:`framer-1apdgo8-container`,nodeId:`exmZUcQAk`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{variant:Q(`kQZZjN_Db`)}},children:d(Ge,{height:`100%`,Hq7BZwPem:`(CAD® — 06)`,id:`exmZUcQAk`,layoutId:`exmZUcQAk`,NHubkDs7R:`Design Thinking`,pWoyTVtQ4:`© Clients`,style:{width:`100%`},variant:Q(`XFF72MIUC`),width:`100%`})})})})}),d(`div`,{className:`framer-h99w0x`,"data-framer-name":`Client Content`,children:g(`div`,{className:`framer-ga4y4`,"data-framer-name":`Scroll Animation Section`,children:[d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:u?.width||`100vw`}},children:d(W,{height:250,children:d(U,{className:`framer-1o2kjg1-container`,nodeId:`LCmdsKLln`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{uQRrO6hCw:{variant:Q(`bkXk11oSP`)}},children:d(je,{bO6IhWfEy:`clients©  `,height:`100%`,id:`LCmdsKLln`,layoutId:`LCmdsKLln`,style:{width:`100%`},variant:Q(`XkAD5dcWw`),width:`100%`,xigbTPCJ6:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`})})})})}),g(`div`,{className:`framer-a7uwrk`,"data-framer-name":`Sticky`,children:[le()&&d(`div`,{className:`framer-19797hz hidden-1tqphhv`,"data-framer-name":`Content`,children:g($f,{__framer__spring:{bounce:0,damping:50,delay:0,duration:1,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:.1,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:240}},{ref:ue,target:{opacity:1,rotate:0,rotateX:0,rotateY:-180,scale:1,skewX:0,skewY:0,x:0,y:-200}}],__framer__transformTrigger:`onScrollTarget`,__framer__transformViewportThreshold:1,__perspectiveFX:!1,__targetOpacity:1,className:`framer-13edby4`,"data-framer-name":`3D Space`,style:{rotateY:90,transformPerspective:1200},children:[d(`div`,{className:`framer-1pek5gi`,"data-framer-name":`1`,children:d(W,{height:215,width:`320px`,children:d(U,{className:`framer-1l5n8a3-container`,nodeId:`rb0EVe5X5`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d(_n,{height:`100%`,id:`rb0EVe5X5`,layoutId:`rb0EVe5X5`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:193,pixelWidth:664,src:`/mirror-assets/framerusercontent.com/images/dYGboScTnY2GZTxfHzgwvnfS1qA__0c3129d71a.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/dYGboScTnY2GZTxfHzgwvnfS1qA__0c3129d71a.svg 512w,/mirror-assets/framerusercontent.com/images/dYGboScTnY2GZTxfHzgwvnfS1qA__0c3129d71a.svg 664w`},``),variant:Q(`GiWfKNN1a`),vH_Dks4GI:`https://framerusercontent.com/assets/0JJbhXKcjGkCjZWZIrpidiFQ3w.mp4`,VypX2yAlC:$({pixelHeight:1080,pixelWidth:1920,src:`/mirror-assets/framerusercontent.com/images/GS6qdIvcDyxC2VdegRcrkO5fTk__ed9b2ad94d.png`,srcSet:`/mirror-assets/framerusercontent.com/images/GS6qdIvcDyxC2VdegRcrkO5fTk__ed9b2ad94d.png 512w,/mirror-assets/framerusercontent.com/images/GS6qdIvcDyxC2VdegRcrkO5fTk__ed9b2ad94d.png 1024w,/mirror-assets/framerusercontent.com/images/GS6qdIvcDyxC2VdegRcrkO5fTk__ed9b2ad94d.png 1920w`},`Woman Back Pose`),width:`100%`})})})}),d(S.div,{className:`framer-1ohzidq`,"data-framer-name":`2`,style:{rotateY:45},children:d(W,{height:215,width:`320px`,children:d(U,{className:`framer-1xg12t1-container`,nodeId:`H0qvQfYKC`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d($t,{height:`100%`,id:`H0qvQfYKC`,layoutId:`H0qvQfYKC`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:193,pixelWidth:664,src:`/mirror-assets/framerusercontent.com/images/nWeDdhyzv2ODtUevfgMBJvE3u4s__0c3129d71a.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/nWeDdhyzv2ODtUevfgMBJvE3u4s__0c3129d71a.svg 512w,/mirror-assets/framerusercontent.com/images/nWeDdhyzv2ODtUevfgMBJvE3u4s__0c3129d71a.svg 664w`},``),variant:Q(`tazXGxX9W`),width:`100%`})})})}),d(S.div,{className:`framer-pxvu1s`,"data-framer-name":`3`,style:{rotateY:90},children:d(W,{height:215,width:`320px`,children:d(U,{className:`framer-4g49t7-container`,nodeId:`shf85evn6`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d(Rf,{height:`100%`,id:`shf85evn6`,layoutId:`shf85evn6`,style:{height:`100%`,width:`100%`},variant:Q(`f7A0zgx62`),VypX2yAlC:$({pixelHeight:930,pixelWidth:1920,src:`/mirror-assets/framerusercontent.com/images/PKBU8zLbQ56qWzoq4RBjjREoI__7c85600e10.webp`,srcSet:`/mirror-assets/framerusercontent.com/images/PKBU8zLbQ56qWzoq4RBjjREoI__7c85600e10.webp 512w,/mirror-assets/framerusercontent.com/images/PKBU8zLbQ56qWzoq4RBjjREoI__7c85600e10.webp 1024w,/mirror-assets/framerusercontent.com/images/PKBU8zLbQ56qWzoq4RBjjREoI__7c85600e10.webp 1920w`},`Woman Sofa`),width:`100%`})})})}),d(S.div,{className:`framer-rrnozr`,"data-framer-name":`4`,style:{rotateY:135},children:d(W,{height:215,width:`320px`,children:d(U,{className:`framer-gh4umz-container`,nodeId:`CR0AtrrmO`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d(Nn,{height:`100%`,id:`CR0AtrrmO`,layoutId:`CR0AtrrmO`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:193,pixelWidth:664,src:`/mirror-assets/framerusercontent.com/images/Uzd63HRI6DFRHdNRbu1Bv3sibM__0c3129d71a.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/Uzd63HRI6DFRHdNRbu1Bv3sibM__0c3129d71a.svg 512w,/mirror-assets/framerusercontent.com/images/Uzd63HRI6DFRHdNRbu1Bv3sibM__0c3129d71a.svg 664w`},``),variant:Q(`BoQ8ae4yg`),vH_Dks4GI:`https://framerusercontent.com/assets/bxWMtRCo9rbYjfmkGsRhhBM84.mp4`,VypX2yAlC:$({pixelHeight:1080,pixelWidth:1920,src:`/mirror-assets/framerusercontent.com/images/JcnvZd5tcuxHrIciTzZ55TWHhQI__ed9b2ad94d.webp`,srcSet:`/mirror-assets/framerusercontent.com/images/JcnvZd5tcuxHrIciTzZ55TWHhQI__ed9b2ad94d.webp 512w,/mirror-assets/framerusercontent.com/images/JcnvZd5tcuxHrIciTzZ55TWHhQI__ed9b2ad94d.webp 1024w,/mirror-assets/framerusercontent.com/images/JcnvZd5tcuxHrIciTzZ55TWHhQI__ed9b2ad94d.webp 1920w`},`Pool Area`),width:`100%`})})})}),d(S.div,{className:`framer-1cztmxc`,"data-framer-name":`5`,style:{rotateY:180},children:d(W,{height:215,width:`320px`,children:d(U,{className:`framer-1o7yzmv-container`,nodeId:`APEfSFq5B`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{rotateY:-90},children:d(Ad,{height:`100%`,id:`APEfSFq5B`,layoutId:`APEfSFq5B`,style:{height:`100%`,width:`100%`},SXjjKopWL:$({pixelHeight:193,pixelWidth:664,src:`/mirror-assets/framerusercontent.com/images/tiK4Q8Sk7G7nCU4kfbBtPtllBM__0c3129d71a.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/tiK4Q8Sk7G7nCU4kfbBtPtllBM__0c3129d71a.svg 512w,/mirror-assets/framerusercontent.com/images/tiK4Q8Sk7G7nCU4kfbBtPtllBM__0c3129d71a.svg 664w`},``),variant:Q(`crTznHrn7`),VypX2yAlC:$({pixelHeight:1080,pixelWidth:1920,src:`/mirror-assets/framerusercontent.com/images/nnflEIKMvwMvVGYVxkTrh2qNSG0__ed9b2ad94d.webp`,srcSet:`/mirror-assets/framerusercontent.com/images/nnflEIKMvwMvVGYVxkTrh2qNSG0__ed9b2ad94d.webp 512w,/mirror-assets/framerusercontent.com/images/nnflEIKMvwMvVGYVxkTrh2qNSG0__ed9b2ad94d.webp 1024w,/mirror-assets/framerusercontent.com/images/nnflEIKMvwMvVGYVxkTrh2qNSG0__ed9b2ad94d.webp 1920w`},`Pool Area`),width:`100%`})})})})]})}),g(`div`,{className:`framer-14j28or`,"data-framer-name":`Content`,children:[d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-1f2vt2e-container`,nodeId:`WpjR1xcfJ`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`WpjR1xcfJ`,layoutId:`WpjR1xcfJ`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/nBgZK7Qk4IzhjOsxyGkPy8Do4__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/nBgZK7Qk4IzhjOsxyGkPy8Do4__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/nBgZK7Qk4IzhjOsxyGkPy8Do4__7d1eb95317.svg 540w`},`Google technology company logo`),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-1q1f5aa-container`,nodeId:`kJuhzLf5v`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`kJuhzLf5v`,layoutId:`kJuhzLf5v`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/C1YzixcAIU2aQpNYOJx8Z9DyEls__7d1eb95317.svg 540w`},`Groww stock trading platform logo`),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-6a9xdu-container`,nodeId:`KByp_KcMO`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`KByp_KcMO`,layoutId:`KByp_KcMO`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/OfhJOpiaCFawtbgiDTqD4GtgI__7d1eb95317.svg 540w`},`Cult fitness and wellness brand logo`),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-m3rrko-container`,nodeId:`dbl705I_R`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`dbl705I_R`,layoutId:`dbl705I_R`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/NCKXFw71XpwIRUkb7CkI8cEXCXc__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/NCKXFw71XpwIRUkb7CkI8cEXCXc__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/NCKXFw71XpwIRUkb7CkI8cEXCXc__7d1eb95317.svg 540w`},`Arovalis essential oils brand logo`),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-t0ucsd-container`,nodeId:`J9JQAsofT`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`J9JQAsofT`,layoutId:`J9JQAsofT`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/ILe5k9mcGzjHHkRR727RF8Vrqc0__7d1eb95317.svg 540w`},`Xiaomi consumer electronics brand logo`),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-rxfzd5-container`,nodeId:`A0PSu76uO`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`A0PSu76uO`,layoutId:`A0PSu76uO`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/1WklWAqgQysFGJts2QMbDBVxdV8__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/1WklWAqgQysFGJts2QMbDBVxdV8__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/1WklWAqgQysFGJts2QMbDBVxdV8__7d1eb95317.svg 540w`},`POCO smartphone brand logo`),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-1thlxxx-container`,nodeId:`HOMykARuA`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`HOMykARuA`,layoutId:`HOMykARuA`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/QidFyxlzvo95b5i3y1p24TuoTCc__7d1eb95317.svg 540w`},`Amazon Prime Video streaming platform logo`),style:{width:`100%`},width:`100%`})})})}),d(M,{breakpoint:C,overrides:{uQRrO6hCw:{width:`max((${u?.width||`100vw`} - 70px) / 4, 50px)`}},children:d(W,{height:180,children:d(sp,{__framer__spring:{bounce:.2,damping:60,delay:0,duration:.3,durationBasedSpring:!1,ease:[.44,0,.56,1],mass:1,stagger:0,stiffness:500,type:`spring`},__framer__styleTransformEffectEnabled:!0,__framer__transformTargets:[{target:{opacity:0,rotate:0,rotateX:0,rotateY:0,scale:0,skewX:0,skewY:0,x:0,y:0}},{target:{opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0}}],__framer__transformTrigger:`onInView`,__perspectiveFX:!1,__targetOpacity:1,className:`framer-1p855xe-container`,nodeId:`BPOFbtO9G`,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(nt,{height:`100%`,id:`BPOFbtO9G`,layoutId:`BPOFbtO9G`,n9xon30Rn:$({pixelHeight:540,pixelWidth:540,src:`/mirror-assets/framerusercontent.com/images/oeBSZ90JPAx7fYkEnSi7gr66PY__7d1eb95317.svg`,srcSet:`/mirror-assets/framerusercontent.com/images/oeBSZ90JPAx7fYkEnSi7gr66PY__7d1eb95317.svg 512w,/mirror-assets/framerusercontent.com/images/oeBSZ90JPAx7fYkEnSi7gr66PY__7d1eb95317.svg 540w`},`Slice fintech company logo`),style:{width:`100%`},width:`100%`})})})})]})]}),le()&&d(`div`,{className:`framer-ys2nq8 hidden-1tqphhv`,"data-framer-name":`Trigger`,id:H,ref:ue}),d(`div`,{className:`framer-1iqdxad`,"data-framer-name":`Line`})]})})]}),ce()&&g(S.section,{className:`framer-1ltzz0j hidden-72rtr7 hidden-1tqphhv`,"data-framer-name":`Hero`,id:he,layout:R,ref:_e,children:[g(`div`,{className:`framer-mzv29g`,"data-framer-name":`Top`,children:[d(`div`,{className:`framer-yeyll2`,children:d(`div`,{className:`framer-tr1bel`,children:d(`div`,{className:`framer-ry5mhg`,"data-framer-name":`Text wrap`,children:d(`div`,{className:`framer-p2fqbx`,"data-framer-name":`Text`,children:d(`div`,{className:`framer-1um5d97`,children:g(Uf,{animate:Sp,className:`framer-hp7vem`,"data-framer-appear-id":`hp7vem`,"data-framer-name":`Words`,initial:Cp,optimized:!0,children:[d(`div`,{className:`framer-3o21ae`,"data-framer-name":`Word`,children:d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h2`,{className:`framer-styles-preset-1vzxrm8`,"data-styles-preset":`FMyzaPwKH`,children:`DESIGN`})}),className:`framer-tr5orx`,fonts:[`Inter`],verticalAlignment:`top`,withExternalLayout:!0})}),d(`div`,{className:`framer-kra6ax`,"data-framer-name":`Word`,children:d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h2`,{className:`framer-styles-preset-1vzxrm8`,"data-styles-preset":`FMyzaPwKH`,children:`STUDIO`})}),className:`framer-13s7zif`,fonts:[`Inter`],verticalAlignment:`top`,withExternalLayout:!0})}),d(`div`,{className:`framer-1u12let`,"data-framer-name":`Word`,children:d(ie,{__fromCanvasComponent:!0,children:d(a,{children:d(`h2`,{className:`framer-styles-preset-1vzxrm8`,"data-styles-preset":`FMyzaPwKH`,children:`FOR TIMELESS`})}),className:`framer-z62h4f`,fonts:[`Inter`],verticalAlignment:`top`,withExternalLayout:!0})}),d(`div`,{className:`framer-1iy3a76`,children:d(W,{children:d(U,{className:`framer-pbtp3z-container`,isAuthoredByUser:!0,isModuleExternal:!0,nodeId:`ctH3qd6cv`,scopeId:`augiA20Il`,children:d(It,{alignment:`left`,color:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(224, 224, 224))`,delay:.5,font:{fontFamily:`"Inter", "Inter Placeholder", sans-serif`,fontSize:`42px`,fontStyle:`normal`,fontWeight:400,letterSpacing:`0em`,lineHeight:`1em`},height:`100%`,id:`ctH3qd6cv`,layoutId:`ctH3qd6cv`,loop:!0,speed:15,stagger:.7,tag:`h2`,text:`UI/UX., STRATEGY., MOTION., BRANDING.`,userSelect:!1,width:`100%`})})})})]})})})})})}),d(Mp,{dismissWithEsc:!0,children:e=>d(v,{children:g(S.div,{className:`framer-16xxuiu`,"data-framer-name":`Reel`,id:`16xxuiu`,onTap:A({overlay:e}),children:[d(W,{children:d(Yf,{animate:Ap,className:`framer-1r7diep-container`,"data-framer-appear-id":`1r7diep`,initial:sm,isAuthoredByUser:!0,isModuleExternal:!0,nodeId:`QKjYDk9uu`,optimized:!0,rendersWithMotion:!0,scopeId:`augiA20Il`,children:d(Je,{backgroundColor:`rgba(0, 0, 0, 0)`,borderRadius:12,bottomLeftRadius:12,bottomRightRadius:12,controls:!1,height:`100%`,id:`QKjYDk9uu`,isMixedBorderRadius:!1,layoutId:`QKjYDk9uu`,loop:!0,muted:!0,objectFit:`cover`,playing:!0,poster:`/mirror-assets/framerusercontent.com/images/9eIjAIsl2Q1KkFAMX3cZGv6jiNs__a74fea23be.webp`,posterEnabled:!0,srcFile:`/mirror-assets/framerusercontent.com/assets/fdxRZs6OSTmaKOWymRi9zU9c0.mp4`,srcType:`Upload`,srcUrl:`https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,startTime:0,style:{height:`100%`,width:`100%`},topLeftRadius:12,topRightRadius:12,volume:25,width:`100%`})})}),d(D,{children:e.visible&&d(v,{children:p(d(ge,{triggerId:`16xxuiu`,children:g(ee,{children:[d(S.div,{animate:{opacity:1,transition:{delay:0,duration:0,ease:[.5,0,.88,.77],type:`tween`}},className:I(j,`framer-u2z8u1`),"data-framer-portal-id":`16xxuiu`,exit:{opacity:0,transition:{delay:0,duration:0,ease:[.12,.23,.5,1],type:`tween`}},initial:{opacity:0},onTap:()=>e.hide()},`JQMUF7zdN`),d(S.div,{animate:Ep,className:I(j,`framer-1fwaqxc`),"data-framer-name":`BG`,"data-framer-portal-id":`16xxuiu`,exit:Tp,initial:Dp}),d(S.div,{animate:Ep,className:I(j,`framer-j6qzs9`),"data-border":!0,"data-framer-name":`Container`,"data-framer-portal-id":`16xxuiu`,exit:Tp,initial:Dp,transformTemplate:Op,children:d(W,{children:d(U,{className:`framer-1qofgwg-container`,"data-code-component-plugin-id":`84d4c1`,isAuthoredByUser:!0,nodeId:`syhPUA5XZ`,scopeId:`augiA20Il`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{seekBarPosition:`overlay`}},children:d(Bf,{autoPlay:!0,borderRadius:10,height:`100%`,id:`syhPUA5XZ`,layoutId:`syhPUA5XZ`,loop:!0,muted:!1,seekBarBackground:`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(247, 247, 247))`,seekBarColor:`var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, rgb(140, 255, 46))`,seekBarHeight:2,seekBarPosition:`bottom`,style:{height:`100%`,width:`100%`},videoFile:`https://framerusercontent.com/assets/hoU9bSmUGEjaK9kpWAwG4KVttx0.mp4`,width:`100%`})})})})})]})}),kp())})})]})})})]}),g(`div`,{className:`framer-1c9zchi`,"data-framer-name":`Bottom`,children:[d(Uf,{animate:Np,className:`framer-8jva5v`,"data-framer-appear-id":`8jva5v`,"data-framer-name":`Line`,initial:Pp,optimized:!0}),g(Uf,{animate:Fp,className:`framer-1hz1cxc`,"data-framer-appear-id":`1hz1cxc`,"data-framer-name":`Title`,initial:Ip,optimized:!0,children:[d(Kf,{__fromCanvasComponent:!0,animate:Lp,children:d(a,{children:d(`h1`,{style:{"--font-selector":`RlI7SW50ZXJEaXNwbGF5`,"--framer-font-family":`"Inter Display", "Inter Display Placeholder", sans-serif`,"--framer-font-open-type-features":`'ss01' on, 'ss02' on, 'ss07' on, 'cv01' on, 'cv09' on, 'cv02' on, 'cv03' on, 'cv04' on, 'cv12' on, 'cv10' on, 'cv08' on, 'cv05' on, 'cv07' on, 'cv13' on, 'cv06' on`,"--framer-font-size":`200.4450194426249px`,"--framer-letter-spacing":`0px`,"--framer-line-height":`100%`,"--framer-text-color":`var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, rgb(13, 13, 13))`},children:`meanwhile`})}),className:`framer-1x9xeoh`,"data-framer-appear-id":`1x9xeoh`,"data-framer-name":`Text`,fonts:[`FR;InterDisplay`],initial:Rp,optimized:!0,verticalAlignment:`top`,viewBox:`0 0 1152 200`,withExternalLayout:!0}),d(Uf,{animate:zp,className:`framer-1hwk1ee`,"data-framer-appear-id":`1hwk1ee`,"data-framer-name":`Loader`,initial:Bp,optimized:!0,children:d(`div`,{className:`framer-1yexjlr`,"data-framer-name":`Filler`})})]}),d(Uf,{animate:Np,className:`framer-mv1s0i`,"data-framer-appear-id":`mv1s0i`,"data-framer-name":`Line`,initial:Vp,optimized:!0}),d(`div`,{className:`framer-oc2cro`,children:d(M,{breakpoint:C,overrides:{TARYGz5CA:{width:`max(${u?.width||`100vw`}, 1px)`}},children:d(W,{height:46,children:d(U,{className:`framer-1nqgkes-container`,nodeId:`DsYNfksgq`,scopeId:`augiA20Il`,children:d(Ge,{height:`100%`,Hq7BZwPem:``,id:`DsYNfksgq`,layoutId:`DsYNfksgq`,NHubkDs7R:`Jakarta - Indonesia`,pWoyTVtQ4:`Powered by AI`,style:{width:`100%`},variant:Q(`kQZZjN_Db`),width:`100%`})})})})})]})]}),d(W,{children:d(U,{className:`framer-1loe1so-container`,"data-framer-name":`SCROLL`,isModuleExternal:!0,layout:R,name:`SCROLL`,nodeId:`m7C7Ec_L3`,scopeId:`augiA20Il`,children:d(Ae,{height:`100%`,id:`m7C7Ec_L3`,infinite:!1,intensity:12,layoutId:`m7C7Ec_L3`,name:`SCROLL`,orientation:`vertical`,smooth:!0,width:`100%`})})})]}),d(`div`,{id:`overlay`})]})})}),[`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,`.framer-7Svkv.framer-lux5qc, .framer-7Svkv .framer-lux5qc { display: block; }`,`.framer-7Svkv.framer-72rtr7 { --selection-background-color: var(--token-9811e40b-3ed8-4237-98e5-61535bb22d2f, #ffffff) /* {"name":"White"} */; --selection-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #000000) /* {"name":"Black"} */; align-content: center; align-items: center; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #000000); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1200px; }`,`.framer-7Svkv .framer-dhlfab { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 76px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-ty36tk { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px 0px 0px 24px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1n3iqg8 { align-content: flex-start; align-items: flex-start; align-self: stretch; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: auto; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 73%; }`,`.framer-7Svkv .framer-18oifnp, .framer-7Svkv .framer-tr1bel { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1d93kbt, .framer-7Svkv .framer-ry5mhg { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-192ztss { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-fh3t4j { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,`.framer-7Svkv .framer-gr659c, .framer-7Svkv .framer-hp7vem { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: wrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv .framer-1hf8hpn, .framer-7Svkv .framer-9gqeqr, .framer-7Svkv .framer-150beml, .framer-7Svkv .framer-3o21ae, .framer-7Svkv .framer-kra6ax { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px 12px 0px 0px; position: relative; width: min-content; }`,`.framer-7Svkv .framer-1i1h9xa, .framer-7Svkv .framer-8vqb1w, .framer-7Svkv .framer-1kwhc0z, .framer-7Svkv .framer-tr5orx, .framer-7Svkv .framer-13s7zif, .framer-7Svkv .framer-z62h4f { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,`.framer-7Svkv .framer-1p1h39j { align-content: center; align-items: center; align-self: stretch; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: auto; }`,`.framer-7Svkv .framer-1yug8ap-container { flex: none; height: auto; position: relative; width: 486px; }`,`.framer-7Svkv .framer-ajhxcq { align-content: center; align-items: center; border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; cursor: pointer; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 24px 24px 24px 0px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,`.framer-7Svkv.framer-gul5pu, .framer-7Svkv.framer-u2z8u1 { inset: 0px; position: fixed; user-select: none; z-index: 10; }`,`.framer-7Svkv.framer-169szll { -webkit-backdrop-filter: blur(14px); -webkit-user-select: none; backdrop-filter: blur(14px); background-color: rgba(0, 0, 0, 0.91); bottom: 0px; flex: none; left: 0px; overflow: hidden; pointer-events: none; position: fixed; right: 0px; top: 0px; user-select: none; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,`.framer-7Svkv.framer-nqfrei { --border-bottom-width: 1px; --border-color: var(--token-01c07c7e-a9ae-45ca-a79a-cc49e2fa5e89, rgba(187, 187, 187, 0.2)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; aspect-ratio: 1.7733990147783252 / 1; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex: none; height: var(--framer-aspect-ratio-supported, 113px); left: 50%; overflow: hidden; position: fixed; top: 50%; transform: translate(-50%, -50%); width: 75%; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,`.framer-7Svkv .framer-iu275e-container, .framer-7Svkv .framer-1qofgwg-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }`,`.framer-7Svkv .framer-1nlyelk { aspect-ratio: 1.0933333333333333 / 1; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; flex: 1 0 0px; height: var(--framer-aspect-ratio-supported, 268px); overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv .framer-1qpokpl-container { aspect-ratio: 1.0933333333333333 / 1; bottom: -21px; flex: none; left: 50%; position: absolute; top: -21px; transform: translateX(-50%); width: var(--framer-aspect-ratio-supported, 340px); }`,`.framer-7Svkv .framer-1jn9ae6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1snsm42, .framer-7Svkv .framer-8jva5v { background-color: var(--token-b27e3547-de99-4c7d-92e6-eee9fef695b5, #bababa); flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv .framer-2xxdw2, .framer-7Svkv .framer-1hz1cxc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv .framer-1nbr0fn, .framer-7Svkv .framer-1x9xeoh { --framer-paragraph-spacing: 0px; flex: 1 0 0px; height: auto; position: relative; white-space: pre; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv .framer-icxlw2, .framer-7Svkv .framer-1hwk1ee { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; left: 1440px; overflow: visible; padding: 0px; position: absolute; top: 0px; width: 100%; will-change: var(--framer-will-change-effect-override, transform); z-index: 1; }`,`.framer-7Svkv .framer-19mjztk { background-color: #b1ff21; flex: none; height: 100%; opacity: 0; overflow: hidden; position: relative; width: 100%; z-index: 1; }`,`.framer-7Svkv .framer-1oqrrs3, .framer-7Svkv .framer-mv1s0i { background-color: var(--token-b27e3547-de99-4c7d-92e6-eee9fef695b5, rgba(186, 186, 186, 0.2)); flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv .framer-c1ymmg { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 50px 0px 30px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-rv8m3f-container, .framer-7Svkv .framer-1nqgkes-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,`.framer-7Svkv .framer-1ax983m { align-content: center; align-items: center; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #0d0d0d); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-iysrdq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 160px 24px 80px 24px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-11cyxu9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 50%; }`,`.framer-7Svkv .framer-k53vmv { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 24px 0px 0px; position: relative; width: 1px; z-index: 1; }`,`.framer-7Svkv .framer-1vk1dnu-container, .framer-7Svkv .framer-16p8vg2-container, .framer-7Svkv .framer-19hcfgg-container, .framer-7Svkv .framer-sszsg5-container { flex: none; height: auto; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); z-index: 1; }`,`.framer-7Svkv .framer-1rl8hlq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 52px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 50%; }`,`.framer-7Svkv .framer-1v555c3 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 30px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1txrjgb-container, .framer-7Svkv .framer-1848yrm-container { flex: none; height: auto; max-width: 1000px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1ajmrvo-container, .framer-7Svkv .framer-x5680d-container, .framer-7Svkv .framer-1ug54fm-container, .framer-7Svkv .framer-pbtp3z-container, .framer-7Svkv .framer-1loe1so-container { flex: none; height: auto; position: relative; width: auto; }`,`.framer-7Svkv .framer-7ma1j6 { align-content: flex-start; align-items: flex-start; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #000000); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-tjjepc-container, .framer-7Svkv .framer-19mrkgn-container, .framer-7Svkv .framer-17yesjc-container, .framer-7Svkv .framer-1du06cx-container, .framer-7Svkv .framer-y7uph4-container, .framer-7Svkv .framer-7lm6qh-container, .framer-7Svkv .framer-1c1x4gi-container, .framer-7Svkv .framer-1bhtlar-container, .framer-7Svkv .framer-spzito-container, .framer-7Svkv .framer-1v43hem-container, .framer-7Svkv .framer-lj3wyx-container, .framer-7Svkv .framer-4yj7d2-container, .framer-7Svkv .framer-11ir7yu-container, .framer-7Svkv .framer-1c51veg-container, .framer-7Svkv .framer-1isg0lq-container, .framer-7Svkv .framer-13sp2m4-container, .framer-7Svkv .framer-1tgp60h-container, .framer-7Svkv .framer-fwdr5h-container, .framer-7Svkv .framer-1jq9ugx-container, .framer-7Svkv .framer-1apdgo8-container { flex: none; height: auto; position: relative; width: 100%; }`,`.framer-7Svkv .framer-nioezp { align-content: center; align-items: center; background-color: var(--token-b27e3547-de99-4c7d-92e6-eee9fef695b5, #0d0d0d); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1iqzdbj { align-content: flex-start; align-items: flex-start; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #d9d9d9); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-hrs0gc { background-color: var(--token-01c07c7e-a9ae-45ca-a79a-cc49e2fa5e89, rgba(187, 187, 187, 0.2)); flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; }`,`.framer-7Svkv .framer-18reak { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-62qbuw { display: grid; flex: 3 0 0px; gap: 1px 1px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 1px; z-index: 1; }`,`.framer-7Svkv .framer-1lfswo { align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #d9d9d9); display: flex; flex: none; flex-direction: column; flex-wrap: wrap; gap: 0px; height: min-content; justify-content: center; justify-self: start; overflow: hidden; padding: 60px 22px 22px 22px; position: relative; text-decoration: none; width: 100%; }`,`.framer-7Svkv .framer-1xcv0fb, .framer-7Svkv .framer-1e1kg6g { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 30px 44px 30px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-t1w6l5 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,`.framer-7Svkv .framer-1d1we3i, .framer-7Svkv .framer-1hr9cy5 { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 90%; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1v17aec, .framer-7Svkv .framer-16xdd6i { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,`.framer-7Svkv .framer-227wem { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: wrap; gap: 0px 0px; height: 45px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 45px; }`,`.framer-7Svkv .framer-195x03c { flex: none; height: 45px; position: relative; width: 45px; }`,`.framer-7Svkv .framer-1klr08c { align-content: center; align-items: center; border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,`.framer-7Svkv .framer-22dy18-container { flex: 1 0 0px; height: 60vh; position: relative; width: 1px; }`,`.framer-7Svkv .framer-17vtz63-container, .framer-7Svkv .framer-1u950ra-container { flex: 1 0 0px; height: 50vh; position: relative; width: 1px; }`,`.framer-7Svkv .framer-s3skcm, .framer-7Svkv .framer-wgmk6y, .framer-7Svkv .framer-1al6299, .framer-7Svkv .framer-10n1gmo, .framer-7Svkv .framer-1iqdxad { background-color: var(--token-b27e3547-de99-4c7d-92e6-eee9fef695b5, #0d0d0d); flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1lbgz5f { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px 0px 1px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-dmggsd { display: grid; flex: 3 0 0px; gap: 0px 1px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 1px; z-index: 1; }`,`.framer-7Svkv .framer-3kvwju { align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #d9d9d9); display: flex; flex: none; flex-direction: column; flex-wrap: wrap; height: 100%; justify-content: space-between; justify-self: start; overflow: hidden; padding: 20px 22px 22px 22px; position: relative; text-decoration: none; width: 100%; }`,`.framer-7Svkv .framer-1wc25mh { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 11px; height: min-content; justify-content: flex-start; padding: 40px 0px 0px 0px; position: relative; width: 1px; }`,`.framer-7Svkv .framer-1gs93qh { align-content: center; align-items: center; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,`.framer-7Svkv .framer-lk9h5n-container { align-self: stretch; flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,`.framer-7Svkv .framer-ywystf { align-content: center; align-items: center; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #000000); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 200px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1t6jcw3 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-wadrs7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 67px; height: min-content; justify-content: flex-start; max-width: 100%; overflow: var(--overflow-clip-fallback, clip); padding: 100px 0px 40px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1jprvnt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-6iau91-container, .framer-7Svkv .framer-8dgr37-container, .framer-7Svkv .framer-1e6047l-container, .framer-7Svkv .framer-k68jj1-container { flex: none; height: auto; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv .framer-ux0ov5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 0px 24px; position: relative; width: min-content; }`,`.framer-7Svkv .framer-11323od { align-content: flex-start; align-items: flex-start; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #000000); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 120px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1tqh0cb, .framer-7Svkv .framer-119mquo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-c7sxng { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 0; }`,`.framer-7Svkv .framer-1j6rg96 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 90px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 2; }`,`.framer-7Svkv .framer-qrxjfh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 140px 0px 0px 0px; position: relative; width: 100%; z-index: 2; }`,`.framer-7Svkv .framer-18gt9zy-container { flex: none; height: 400px; position: relative; width: 1200px; z-index: 3; }`,`.framer-7Svkv .framer-mdbiad-container { aspect-ratio: 2.973293768545994 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 167px); position: relative; width: 497px; z-index: 3; }`,`.framer-7Svkv .framer-o2muj8 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 60px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-6tmci0 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,`.framer-7Svkv .framer-1390c7e, .framer-7Svkv .framer-kjjtdr { align-content: center; align-items: center; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #000000); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 160px 0px 0px 0px; position: relative; width: 100%; z-index: 1; }`,`.framer-7Svkv .framer-7nw8gs, .framer-7Svkv .framer-h99w0x { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,`.framer-7Svkv .framer-aw0pws, .framer-7Svkv .framer-ga4y4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,`.framer-7Svkv .framer-1i5d9wo-container, .framer-7Svkv .framer-1o2kjg1-container { flex: none; height: auto; position: relative; width: 100%; z-index: 1; }`,`.framer-7Svkv .framer-uhiquf, .framer-7Svkv .framer-a7uwrk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 36px; height: 100vh; justify-content: center; overflow: visible; padding: 0px; position: sticky; top: 0px; width: 100%; z-index: 1; }`,`.framer-7Svkv .framer-yo1wig { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 50px; height: 1px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-zc56pd, .framer-7Svkv .framer-13edby4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; transform-style: preserve-3d; width: min-content; }`,`.framer-7Svkv .framer-nubgww, .framer-7Svkv .framer-o6wfn3, .framer-7Svkv .framer-lpbbuk, .framer-7Svkv .framer-1lhrha6, .framer-7Svkv .framer-yt13h4, .framer-7Svkv .framer-1pek5gi, .framer-7Svkv .framer-1ohzidq, .framer-7Svkv .framer-pxvu1s, .framer-7Svkv .framer-rrnozr, .framer-7Svkv .framer-1cztmxc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 151px; justify-content: center; overflow: visible; padding: 0px; position: relative; transform-style: preserve-3d; width: 865px; }`,`.framer-7Svkv .framer-1qmwz19-container, .framer-7Svkv .framer-1yykzln-container, .framer-7Svkv .framer-1ihlcpm-container, .framer-7Svkv .framer-1piis0v-container, .framer-7Svkv .framer-15a3dom-container { aspect-ratio: 1.4883720930232558 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 282px); left: -161px; position: absolute; top: -82px; width: 420px; z-index: 1; }`,`.framer-7Svkv .framer-104ks9w { display: grid; flex: none; gap: 10px 10px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: hidden; padding: 60px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-gj77t4-container, .framer-7Svkv .framer-seejr3-container, .framer-7Svkv .framer-36sqqn-container, .framer-7Svkv .framer-177hdmh-container, .framer-7Svkv .framer-16wxizc-container, .framer-7Svkv .framer-1i6w1zm-container, .framer-7Svkv .framer-wksxlq-container, .framer-7Svkv .framer-yt0396-container, .framer-7Svkv .framer-1f2vt2e-container, .framer-7Svkv .framer-1q1f5aa-container, .framer-7Svkv .framer-6a9xdu-container, .framer-7Svkv .framer-m3rrko-container, .framer-7Svkv .framer-t0ucsd-container, .framer-7Svkv .framer-rxfzd5-container, .framer-7Svkv .framer-1thlxxx-container, .framer-7Svkv .framer-1p855xe-container { align-self: start; flex: none; height: 100%; justify-self: start; position: relative; width: 100%; }`,`.framer-7Svkv .framer-n0cvq4, .framer-7Svkv .framer-ys2nq8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1200px; justify-content: flex-end; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1o57vge { align-content: flex-start; align-items: flex-start; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #000000); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1uwarsg { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 30px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-89vbhk, .framer-7Svkv .framer-10mzqyn, .framer-7Svkv .framer-n74bmt, .framer-7Svkv .framer-qqtbn9, .framer-7Svkv .framer-135euyk, .framer-7Svkv .framer-1h496uj, .framer-7Svkv .framer-1bt3d5c, .framer-7Svkv .framer-1ymgj1l, .framer-7Svkv .framer-14eh8b0 { --border-bottom-width: 1px; --border-color: #222222; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; background-color: var(--token-01c07c7e-a9ae-45ca-a79a-cc49e2fa5e89, rgba(187, 187, 187, 0.2)); flex: none; height: 1px; overflow: hidden; position: relative; width: 100%; }`,`.framer-7Svkv .framer-ep1szp { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 100px 0px 100px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-19797hz { align-content: center; align-items: center; display: flex; flex: 510 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 50px; height: 1px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1l5n8a3-container { flex: none; height: 215px; left: calc(-0.1615508885298647% - 320px / 2); position: absolute; top: calc(49.62406015037596% - 215px / 2); width: 320px; z-index: 1; }`,`.framer-7Svkv .framer-1xg12t1-container, .framer-7Svkv .framer-4g49t7-container, .framer-7Svkv .framer-gh4umz-container, .framer-7Svkv .framer-1o7yzmv-container { flex: none; height: 215px; left: -161px; position: absolute; top: -82px; width: 320px; z-index: 1; }`,`.framer-7Svkv .framer-14j28or { display: grid; flex: none; gap: 10px 10px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(4, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: hidden; padding: 60px 20px 0px 20px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1ltzz0j { align-content: center; align-items: center; background-color: var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, #d9d9d9); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 80px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-mzv29g { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px 10px 24px 10px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-yeyll2 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-p2fqbx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 24px 0px 0px 0px; position: relative; width: 90%; }`,`.framer-7Svkv .framer-1um5d97 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,`.framer-7Svkv .framer-1u12let { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,`.framer-7Svkv .framer-1iy3a76 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,`.framer-7Svkv .framer-16xxuiu { align-content: center; align-items: center; border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-end; overflow: hidden; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,`.framer-7Svkv .framer-1r7diep-container { aspect-ratio: 1.0933333333333333 / 1; flex: 1 0 0px; height: var(--framer-aspect-ratio-supported, 183px); position: relative; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }`,`.framer-7Svkv.framer-1fwaqxc { -webkit-backdrop-filter: blur(20px); -webkit-user-select: none; backdrop-filter: blur(20px); background-color: var(--token-01c07c7e-a9ae-45ca-a79a-cc49e2fa5e89, rgba(187, 187, 187, 0.2)); bottom: 0px; flex: none; left: 0px; overflow: hidden; pointer-events: none; position: fixed; right: 0px; top: 0px; user-select: none; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,`.framer-7Svkv.framer-j6qzs9 { --border-bottom-width: 1px; --border-color: var(--token-01c07c7e-a9ae-45ca-a79a-cc49e2fa5e89, rgba(187, 187, 187, 0.2)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; aspect-ratio: 1.7733990147783252 / 1; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex: none; height: var(--framer-aspect-ratio-supported, 113px); left: 50%; overflow: hidden; position: fixed; top: 50%; transform: translate(-50%, -50%); width: 80%; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,`.framer-7Svkv .framer-1c9zchi { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 40px 0px 0px 0px; position: relative; width: 100%; }`,`.framer-7Svkv .framer-1yexjlr { background-color: var(--token-d98a4c00-7e0c-42c7-87be-9d10760cb03b, #ed4b39); flex: none; height: 100%; opacity: 0; overflow: hidden; position: relative; width: 100%; z-index: 1; }`,`.framer-7Svkv .framer-oc2cro { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 20px 0px 0px 0px; position: relative; width: 100%; }`,...mt,...Ne,...Ve,`.framer-7Svkv[data-selection="true"] * ::selection, .framer-7Svkv [data-selection="true"] * ::selection { color: var(--selection-color, none); background-color: var(--selection-background-color, none); }`,`.framer-7Svkv[data-border="true"]::after, .framer-7Svkv [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,`@media (min-width: 810px) and (max-width: 1199.98px) { .framer-7Svkv.framer-72rtr7 { width: 810px; } .framer-7Svkv .framer-dhlfab, .framer-7Svkv .framer-1o2kjg1-container { order: 0; } .framer-7Svkv .framer-ty36tk { gap: unset; justify-content: space-between; padding: 24px 24px 0px 24px; } .framer-7Svkv .framer-1n3iqg8 { flex-direction: row; width: 50%; } .framer-7Svkv .framer-192ztss { width: 90%; } .framer-7Svkv .framer-gr659c { width: 100%; } .framer-7Svkv .framer-1p1h39j { align-self: unset; width: 100%; } .framer-7Svkv .framer-1yug8ap-container { flex: 1 0 0px; width: 1px; } .framer-7Svkv .framer-ajhxcq { justify-content: flex-end; padding: 0px; } .framer-7Svkv.framer-nqfrei { width: 80%; } .framer-7Svkv .framer-1nlyelk { height: var(--framer-aspect-ratio-supported, 348px); } .framer-7Svkv .framer-1qpokpl-container { width: var(--framer-aspect-ratio-supported, 426px); } .framer-7Svkv .framer-1jn9ae6 { gap: 10px; padding: 30px 0px 0px 0px; } .framer-7Svkv .framer-1ax983m, .framer-7Svkv .framer-1iqdxad { order: 1; } .framer-7Svkv .framer-iysrdq { flex-direction: column; gap: 50px; padding: 80px 24px 0px 24px; } .framer-7Svkv .framer-11cyxu9 { gap: 0px; width: 100%; } .framer-7Svkv .framer-k53vmv { padding: 0px 4px 0px 0px; } .framer-7Svkv .framer-1rl8hlq { gap: 80px; justify-content: flex-start; width: 100%; } .framer-7Svkv .framer-1v555c3 { gap: 40px; } .framer-7Svkv .framer-1ajmrvo-container, .framer-7Svkv .framer-x5680d-container { will-change: var(--framer-will-change-effect-override, transform); } .framer-7Svkv .framer-7ma1j6 { order: 2; padding: 130px 0px 0px 0px; } .framer-7Svkv .framer-18reak, .framer-7Svkv .framer-1lbgz5f { flex-direction: column; } .framer-7Svkv .framer-62qbuw { flex: none; grid-template-columns: repeat(1, minmax(50px, 1fr)); width: 100%; } .framer-7Svkv .framer-1lfswo { padding: 50px 22px 22px 22px; } .framer-7Svkv .framer-1xcv0fb { gap: 0px; order: 0; padding: 0px 0px 20px 0px; } .framer-7Svkv .framer-1klr08c { order: 2; } .framer-7Svkv .framer-lk9h5n-container { align-self: unset; flex: none; height: 340px; width: 100%; } .framer-7Svkv .framer-ywystf { order: 3; padding: 130px 0px 60px 0px; } .framer-7Svkv .framer-wadrs7 { gap: 0px; padding: 0px 24px 40px 24px; } .framer-7Svkv .framer-ux0ov5, .framer-7Svkv .framer-qrxjfh { padding: 60px 0px 0px 0px; } .framer-7Svkv .framer-11323od { order: 4; padding: 40px 0px 0px 0px; } .framer-7Svkv .framer-1j6rg96, .framer-7Svkv .framer-1uwarsg { gap: 0px; } .framer-7Svkv .framer-18gt9zy-container { aspect-ratio: 2.973293768545994 / 1; flex: 1 0 0px; height: var(--framer-aspect-ratio-supported, 272px); width: 1px; } .framer-7Svkv .framer-o2muj8 { padding: 80px 0px 0px 24px; } .framer-7Svkv .framer-6tmci0 { padding: 0px 40px 0px 40px; } .framer-7Svkv .framer-1848yrm-container { max-width: unset; } .framer-7Svkv .framer-1o57vge { order: 7; padding: 130px 0px 0px 0px; } .framer-7Svkv .framer-ep1szp { gap: 4px; padding: 100px 0px 40px 0px; } .framer-7Svkv .framer-kjjtdr { order: 5; } .framer-7Svkv .framer-a7uwrk { height: min-content; order: 2; position: relative; top: unset; } .framer-7Svkv .framer-1loe1so-container { order: 9; }}`,`@media (max-width: 809.98px) { .framer-7Svkv.framer-72rtr7 { width: 390px; } .framer-7Svkv .framer-1ax983m, .framer-7Svkv .framer-s3skcm { order: 2; } .framer-7Svkv .framer-iysrdq { flex-direction: column; padding: 80px 10px 10px 10px; } .framer-7Svkv .framer-11cyxu9 { padding: 20px 0px 40px 0px; width: 100%; } .framer-7Svkv .framer-k53vmv { align-content: flex-start; align-items: flex-start; justify-content: flex-start; padding: 0px; } .framer-7Svkv .framer-1rl8hlq { gap: 40px; width: 100%; } .framer-7Svkv .framer-1v555c3 { padding: 16px 12px 0px 0px; } .framer-7Svkv .framer-7ma1j6 { order: 3; } .framer-7Svkv .framer-nioezp { background-color: unset; } .framer-7Svkv .framer-19mrkgn-container, .framer-7Svkv .framer-1du06cx-container, .framer-7Svkv .framer-1c1x4gi-container, .framer-7Svkv .framer-1i5d9wo-container, .framer-7Svkv .framer-1v43hem-container, .framer-7Svkv .framer-1ltzz0j { order: 0; } .framer-7Svkv .framer-hrs0gc { background-color: var(--token-b27e3547-de99-4c7d-92e6-eee9fef695b5, #0d0d0d); order: 1; } .framer-7Svkv .framer-18reak { flex-direction: column; } .framer-7Svkv .framer-62qbuw { flex: none; gap: 0px 0px; grid-template-columns: repeat(1, minmax(50px, 1fr)); order: 0; width: 100%; } .framer-7Svkv .framer-1lfswo { background-color: unset; gap: 0px 0px; padding: 20px 0px 0px 0px; } .framer-7Svkv .framer-1xcv0fb { gap: 0px; order: 0; padding: 0px 10px 0px 10px; } .framer-7Svkv .framer-t1w6l5 { gap: 8px; padding: 20px 0px 0px 0px; } .framer-7Svkv .framer-1klr08c { gap: 0px; order: 1; padding: 10px 10px 50px 10px; } .framer-7Svkv .framer-17vtz63-container { height: 40vh; } .framer-7Svkv .framer-1lbgz5f { flex-direction: column; padding: 20px 0px 1px 0px; } .framer-7Svkv .framer-lk9h5n-container { align-self: unset; flex: none; height: 210px; width: 100%; } .framer-7Svkv .framer-ywystf { order: 4; padding: 100px 0px 0px 0px; } .framer-7Svkv .framer-wgmk6y, .framer-7Svkv .framer-1al6299, .framer-7Svkv .framer-10n1gmo, .framer-7Svkv .framer-89vbhk { order: 1; } .framer-7Svkv .framer-wadrs7 { gap: 18px; padding: 10px 10px 40px 10px; } .framer-7Svkv .framer-ux0ov5 { padding: 30px 0px 0px 0px; } .framer-7Svkv .framer-11323od { order: 5; padding: 100px 0px 0px 0px; } .framer-7Svkv .framer-1j6rg96 { align-content: flex-start; align-items: flex-start; gap: 0px; justify-content: flex-start; padding: 20px 0px 0px 0px; z-index: 0; } .framer-7Svkv .framer-qrxjfh { padding: 35px; z-index: 0; } .framer-7Svkv .framer-o2muj8 { gap: 30px; padding: 20px 0px 0px 10px; } .framer-7Svkv .framer-6tmci0 { align-content: flex-start; align-items: flex-start; gap: 50px; justify-content: flex-start; padding: 0px 12px 0px 0px; } .framer-7Svkv .framer-1390c7e { order: 6; padding: 100px 0px 0px 0px; } .framer-7Svkv .framer-uhiquf { gap: 0px; height: min-content; order: 2; padding: 20px 10px 0px 10px; position: relative; top: unset; } .framer-7Svkv .framer-1o57vge { order: 7; padding: 100px 0px 0px 0px; } .framer-7Svkv .framer-119mquo { padding: 0px 0px 20px 0px; } .framer-7Svkv .framer-1uwarsg { gap: 0px; } .framer-7Svkv .framer-ep1szp { gap: 1px; padding: 80px 0px 0px 0px; } .framer-7Svkv .framer-1r7diep-container { height: var(--framer-aspect-ratio-supported, 338px); } .framer-7Svkv.framer-1fwaqxc { -webkit-backdrop-filter: blur(21px); backdrop-filter: blur(21px); background-color: rgba(0, 0, 0, 0.81); } .framer-7Svkv.framer-j6qzs9 { width: 90%; } .framer-7Svkv .framer-1loe1so-container { order: 9; }}`],`framer-7Svkv`),hm=mm,mm.displayName=`Home`,mm.defaultProps={height:13848,width:1200},ve(mm,[{explicitInter:!0,fonts:[{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`/mirror-assets/framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`/mirror-assets/framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+1F00-1FFF`,url:`/mirror-assets/framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0370-03FF`,url:`/mirror-assets/framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`/mirror-assets/framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`/mirror-assets/framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,weight:`400`},{cssFamilyName:`Inter`,source:`framer`,style:`normal`,uiFamilyName:`Inter`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`/mirror-assets/framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,url:`/mirror-assets/framerusercontent.com/assets/2uIBiALfCHVpWbHqRMZutfT7giU.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,url:`/mirror-assets/framerusercontent.com/assets/Zwfz6xbVe5pmcWRJRgBDHnMkOkI.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+1F00-1FFF`,url:`/mirror-assets/framerusercontent.com/assets/U9LaDDmbRhzX3sB8g8glTy5feTE.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0370-03FF`,url:`/mirror-assets/framerusercontent.com/assets/tVew2LzXJ1t7QfxP1gdTIdj2o0g.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,url:`/mirror-assets/framerusercontent.com/assets/DF7bjCRmStYPqSb945lAlMfCCVQ.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,url:`/mirror-assets/framerusercontent.com/assets/bHYNJqzTyl2lqvmMiRRS6Y16Es.woff2`,weight:`400`},{cssFamilyName:`Inter Display`,source:`framer`,style:`normal`,uiFamilyName:`Inter Display`,unicodeRange:`U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,url:`/mirror-assets/framerusercontent.com/assets/vebZUMjGyKkYsfcY73iwWTzLNag.woff2`,weight:`400`}]},...Hf,...Wf,...Gf,...qf,...Jf,...Xf,...Zf,...Qf,...ep,...tp,...np,...rp,...ip,...ap,...op,...cp,...lp,...up,...dp,...fp,...pp,...mp,...hp,...V(gt),...V(Pe),...V(Be)],{supportsExplicitInterCodegen:!0}),mm.loader={load:(e,t)=>{let n=t.locale,r=_e.get(tm(),n),i=_e.get(nm(),n),a=_e.get(im(),n);return Promise.allSettled([r.preload(),i.preload(),a.preload(),z(bf,{},t),z(Ge,{},t),z(Xn,{},t),z($e,{},t),z(je,{},t),z(Tt,{},t),z(ht,{},t),z(_t,{},t),z(rf,{},t),z($t,{},t),z(nt,{},t),z(it,{},t),z(lt,{},t),z(_n,{},t),z(Rf,{},t),z(Nn,{},t),z(Ad,{},t),(async()=>{let e=await r.readMaybeAsync()??[];return Promise.allSettled(e.flatMap(e=>[z(Et,{},t),z(md,{},t)]))})()])}},gm={exports:{Props:{type:`tsType`,annotations:{framerContractVersion:`1`}},queryParamNames:{type:`variable`,annotations:{framerContractVersion:`1`}},default:{type:`reactComponent`,name:`FrameraugiA20Il`,slots:[],annotations:{framerDisplayContentsDiv:`false`,framerResponsiveScreen:`true`,framerCanvasComponentVariantDetails:`{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"uQRrO6hCw":{"layout":["fixed","auto"]},"TARYGz5CA":{"layout":["fixed","auto"]}}}`,framerIntrinsicWidth:`1200`,framerColorSyntax:`true`,framerScrollSections:`{"MHiTKHdUJ":{"pattern":":MHiTKHdUJ","name":"top"},"qkDPHMqEp":{"pattern":":qkDPHMqEp","name":"images"},"ndMQqDddh":{"pattern":":ndMQqDddh","name":"images"},"Akqac5cyd":{"pattern":":Akqac5cyd","name":"top"}}`,framerContractVersion:`1`,framerAutoSizeImages:`true`,framerIntrinsicHeight:`13848`,framerImmutableVariables:`true`,framerLayoutTemplateFlowEffect:`true`,framerComponentViewportWidth:`true`,framerAcceptsLayoutTemplate:`true`}},__FramerMetadata__:{type:`variable`}}}}))();export{gm as __FramerMetadata__,hm as default,vp as queryParamNames};
//# sourceMappingURL=kq5i3DXpdfgtkmNoszArYFU_pqnecvLbzZSiaHnqxNc.CbNty6n5.mjs.map