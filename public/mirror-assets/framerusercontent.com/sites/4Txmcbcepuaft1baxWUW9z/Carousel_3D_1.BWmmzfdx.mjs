import{t as e}from"./rolldown-runtime.Ctuvb7eO.mjs";import{D as t,L as n,M as r,c as i,l as a,o,w as s,z as c}from"./react.CoSa5zik.mjs";import{M as l,Z as u,o as d}from"./framer.CmssEtNn.mjs";function f(e){let{items:n,imageWidth:o,imageHeight:s,rotateSpeed:l,pauseOnHover:u,translateZ:d,borderRadius:f,showBackface:p,scrollSpeed:m}=e,h=n||[],g=Math.max(h.length,6),_=360/g,v=[...h,...Array.from({length:g-h.length},(e,t)=>({mediaType:`image`,image:`https://picsum.photos/200/120?random=${t+h.length}`,altText:`Image ${t+h.length+1}`}))],y=t(null),b=t(0),x=t(0),S=t(!1);return r(()=>{let e=()=>{x.current=c.pageYOffset/c.innerHeight*360*m};return c.addEventListener(`scroll`,e,{passive:!0}),e(),()=>{c.removeEventListener(`scroll`,e)}},[m]),r(()=>{const section=y.current?.closest(`.framer-11323od`),reducedMotion=section&&matchMedia(`(prefers-reduced-motion: reduce)`);let e,t=performance.now(),n=r=>{if(reducedMotion?.matches){t=r;e=requestAnimationFrame(n);return}let i=(r-t)/1e3;if(!u||!S.current){let e=360/l;b.current+=e*i}t=r;let a=(b.current+x.current)%360;y.current&&(y.current.style.transform=`translate(-50%, -50%) rotateY(${a}deg)`),e=requestAnimationFrame(n)};return e=requestAnimationFrame(n),()=>{e&&cancelAnimationFrame(e)}},[l,u,m]),a(`div`,{style:{width:`100%`,height:`100%`,position:`relative`,perspective:`1000px`,overflow:`hidden`,zIndex:0,pointerEvents:`auto`},children:[i(`style`,{children:`
          .carousel {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            transform-style: preserve-3d;
            transform-origin: center center;
          }

          .carousel figure {
            position: absolute;
            margin: 0;
            top: 50%;
            left: 50%;
            transform-origin: center center;
            overflow: hidden;
            transition: transform 0.5s ease;
            backface-visibility: ${p?`visible`:`hidden`};
          }

          .carousel figure img,
          .carousel figure video {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: all 0.5s ease;
            cursor: pointer;
            backface-visibility: ${p?`visible`:`hidden`};
          }

          .carousel figure img:hover,
          .carousel figure video:hover {
            transform: scale(1.2);
          }
        `}),i(`div`,{ref:y,className:`carousel`,onMouseEnter:()=>{S.current=!0},onMouseLeave:()=>{S.current=!1},children:v.map((e,t)=>{let n=`
            translate(-50%, -50%)
            rotateY(${t*_}deg)
            translateZ(${d}px)
          `,r=e.altText||`carousel-${t+1}`,a=e.mediaType===`video`&&!!e.video;return i(`figure`,{style:{width:o,height:s,transform:n,borderRadius:f},children:a?i(`video`,{...(e.poster?{className:`creative-ai-labs-video`,"data-deferred-src":e.video,poster:e.poster,preload:`none`}:{src:e.video,autoPlay:!0,title:r}),style:{borderRadius:f},muted:!0,loop:!0,playsInline:!0,"aria-label":r}):i(`img`,{src:e.image,alt:r,style:{borderRadius:f}})},t)})})]})}var p=e((()=>{n(),o(),s(),u(),f.defaultProps={width:1200,height:400,items:[{mediaType:`image`,image:`https://picsum.photos/200/120?random=1`,altText:`Gallery image 1`},{mediaType:`image`,image:`https://picsum.photos/200/120?random=2`,altText:`Gallery image 2`},{mediaType:`image`,image:`https://picsum.photos/200/120?random=3`,altText:`Gallery image 3`},{mediaType:`image`,image:`https://picsum.photos/200/120?random=4`,altText:`Gallery image 4`},{mediaType:`image`,image:`https://picsum.photos/200/120?random=5`,altText:`Gallery image 5`},{mediaType:`image`,image:`https://picsum.photos/200/120?random=6`,altText:`Gallery image 6`}],imageWidth:186,imageHeight:116,rotateSpeed:20,scrollSpeed:1,pauseOnHover:!0,translateZ:288,borderRadius:5,showBackface:!0},l(f,{items:{type:d.Array,title:`Cards`,control:{type:d.Object,controls:{mediaType:{type:d.Enum,title:`Type`,options:[`image`,`video`],optionTitles:[`Image`,`Video`],defaultValue:`image`},image:{type:d.Image,title:`Image`,hidden:e=>e.mediaType!==`image`},video:{type:d.File,title:`Video`,allowedFileTypes:[`mp4`,`mov`,`webm`],hidden:e=>e.mediaType!==`video`},altText:{type:d.String,title:`Alt / Label`,placeholder:`Describe this media…`}}},defaultValue:f.defaultProps.items},imageWidth:{type:d.Number,defaultValue:186,min:50,max:400,unit:`px`,title:`Card Width`},imageHeight:{type:d.Number,defaultValue:116,min:50,max:400,unit:`px`,title:`Card Height`},rotateSpeed:{type:d.Number,defaultValue:20,min:1,max:60,unit:`s`,title:`Auto Rotation Speed`},scrollSpeed:{type:d.Number,defaultValue:1,min:0,max:10,step:.1,title:`Scroll Rotation Speed`},pauseOnHover:{type:d.Boolean,defaultValue:!0,title:`Pause Auto Rotation on Hover`},translateZ:{type:d.Number,defaultValue:288,min:100,max:800,unit:`px`,title:`Depth`},borderRadius:{type:d.Number,defaultValue:5,min:0,max:50,unit:`px`,title:`Border Radius`},showBackface:{type:d.Boolean,defaultValue:!0,title:`Show Backface`}})}));export{p as n,f as t};
//# sourceMappingURL=Carousel_3D_1.BWmmzfdx.mjs.map