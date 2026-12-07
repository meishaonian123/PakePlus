import{d as h,c as e,o as xt,a as _t,m as Et,r as Tt,b as St,e as Pt}from"./@vue-BiTowS61.js";import{d as Nt,m as Ct,u as Yt,s as U,r as J}from"./lodash-es-BthXnJZS.js";import{k as I}from"./classnames-CyBFz2oS.js";import{l as j}from"./@jiaminghi-CQWFdXGm.js";let Lt="dv-";function Al(o){Lt=o}function F(o,l=!0){return`${l?".":""}${Lt||""}${o}`}function w(o){return F(o,!1)}function Bt(o,l){const i=F(l);return`.__STYLED__ {${o.toString()}}`.replaceAll(".__STYLED__",i)}function f(o){return l=>{const i=document.createElement("style"),d=$=>{i.innerHTML=Bt(l,$),document.querySelector("head").appendChild(i)},u=()=>document.querySelector("head").removeChild(i);return $=>{const a=o,t=F($,!1);return h({setup(n,{slots:r}){return xt(()=>{d($)}),_t(()=>{u()}),()=>e(a,Et(n,{class:t}),{default:()=>{var s;return[(s=r==null?void 0:r.default)==null?void 0:s.call(r)]}})}})}}}f.span=f((o,{slots:l})=>e("span",o,[l==null?void 0:l.default()]));f.div=f((o,{slots:l})=>e("div",o,[l==null?void 0:l.default()]));f.img=f(o=>e("img",o,null));f.svg=f((o,{slots:l})=>e("svg",o,[l==null?void 0:l.default()]));function zt(o,l){const i=new MutationObserver(l);return i.observe(o,{attributes:!0,attributeFilter:["class","style"],attributeOldValue:!0}),i}function Rt(o,l){const{clientWidth:i=0,clientHeight:d=0}=o||{};o?(!i||!d)&&console.warn("DataV: Component width or height is 0px, rendering abnormality may occur!"):console.warn("DataV: Failed to get dom node, component rendering may be abnormal!"),l.width=i,l.height=d}function g(){const o=Tt(),l=[],i=St({width:0,height:0}),d=()=>{Rt(o.value,i)},u=Nt(d,100);return xt(()=>{d();const $=zt(o.value,u);window.addEventListener("resize",u),l.push(()=>{$.disconnect()},()=>{window.removeEventListener("resize",u)})}),_t(()=>{l.forEach($=>$())}),{domRef:o,domSize:i}}function m(o){const l=o;return l.install=function(i){i.component(l.displayName||l.name,o)},o}const Ot=o=>o,At=(o,l)=>{const i=Math.abs(o[0]-l[0]),d=Math.abs(o[1]-l[1]);return Math.sqrt(Math.pow(i,2)+Math.pow(d,2))};function S(o,l=[]){return Ct(o,l)}function v(){return{color:{type:Ot(Array),default:()=>[]},backgroundColor:{type:String,default:"transparent"}}}function k(o,l=[]){return Ct(o,l)}const x=f.div`
  position: relative;
  width: 100%;
  height: 100%;
`("border-box"),_=f.div`
  position: relative;
  width: 100%;
  height: 100%;
`("border-box-content"),Gt=["#4fd2dd","#235fa7"],It=["left-top","right-top","left-bottom","right-bottom"],K=f.svg`
  position: absolute;
  display: block;
}
.__STYLED__.right-top {
  right: 0px;
  transform: rotateY(180deg);
}
.__STYLED__.left-bottom {
  bottom: 0px;
  transform: rotateX(180deg);
}
.__STYLED__.right-bottom {
  right: 0px;
  bottom: 0px;
  transform: rotateX(180deg) rotateY(180deg);
`("border"),Gl=m(h({name:"BorderBox1",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$}=o,{width:a,height:t}=d,n=k(Gt,u);return e(x,{class:w("border-box-1"),ref:r=>i.value=r.$el},{default:()=>[e(K,{width:a,height:t},{default:()=>[e("polygon",{fill:$,points:`10, 27 10, ${t-27} 13, ${t-24} 13, ${t-21} 24, ${t-11} 38, ${t-11}
                41, ${t-8} 73, ${t-8} 75, ${t-10} 81, ${t-10} 85, ${t-6}
                ${a-85}, ${t-6} ${a-81}, ${t-10} ${a-75}, ${t-10}
                ${a-73}, ${t-8} ${a-41}, ${t-8} ${a-38}, ${t-11}
                ${a-24}, ${t-11} ${a-13}, ${t-21} ${a-13}, ${t-24}
                ${a-10}, ${t-27} ${a-10}, 27 ${a-13}, 25 ${a-13}, 21
                ${a-24}, 11 ${a-38}, 11 ${a-41}, 8 ${a-73}, 8 ${a-75}, 10
                ${a-81}, 10 ${a-85}, 6 85, 6 81, 10 75, 10 73, 8 41, 8 38, 11 24, 11 13, 21 13, 24`},null)]}),It.map(r=>e(K,{key:r,width:"150",height:"150",class:r},{default:()=>[e("polygon",{fill:n[0],points:"6,66 6,18 12,12 18,12 24,6 27,6 30,9 36,9 39,6 84,6 81,9 75,9 73.2,7 40.8,7 37.8,10.2 24,10.2 12,21 12,24 9,27 9,51 7.8,54 7.8,63"},[e("animate",{attributeName:"fill",values:`${n[0]};${n[1]};${n[0]}`,dur:"0.5s",begin:"0s",repeatCount:"indefinite"},null)]),e("polygon",{fill:n[1],points:"27.6,4.8 38.4,4.8 35.4,7.8 30.6,7.8"},[e("animate",{attributeName:"fill",values:`${n[1]};${n[0]};${n[1]}`,dur:"0.5s",begin:"0s",repeatCount:"indefinite"},null)]),e("polygon",{fill:n[0],points:"9,54 9,63 7.2,66 7.2,75 7.8,78 7.8,110 8.4,110 8.4,66 9.6,66 9.6,54"},[e("animate",{attributeName:"fill",values:`${n[0]};${n[1]};transparent`,dur:"1s",begin:"0s",repeatCount:"indefinite"},null)])]})),e(_,null,{default:()=>{var r;return[(r=l.default)==null?void 0:r.call(l)]}})]})}}})),Ft=["#fff","rgba(255, 255, 255, 0.6)"],Qt=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
}
.__STYLED__ > polyline {
  fill: none;
  stroke-width: 1;
`("border-svg-container"),Il=m(h({name:"BorderBox2",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$}=o,{width:a,height:t}=d,n=k(Ft,u);return e(x,{class:w("border-box-2"),ref:r=>i.value=r.$el},{default:()=>[e(Qt,{width:a,height:t},{default:()=>[e("polygon",{fill:$,points:`7, 7 ${a-7}, 7 ${a-7}, ${t-7} 7, ${t-7}`},null),e("polyline",{stroke:n[0],points:`2, 2 ${a-2} ,2 ${a-2}, ${t-2} 2, ${t-2} 2, 2`},null),e("polyline",{stroke:n[1],points:`6, 6 ${a-6}, 6 ${a-6}, ${t-6} 6, ${t-6} 6, 6`},null),e("circle",{fill:n[0],cx:"11",cy:"11",r:"1"},null),e("circle",{fill:n[0],cx:a-11,cy:"11",r:"1"},null),e("circle",{fill:n[0],cx:a-11,cy:t-11,r:"1"},null),e("circle",{fill:n[0],cx:"11",cy:t-11,r:"1"},null)]}),e(_,null,{default:()=>{var r;return[e("slot",null,[(r=l.default)==null?void 0:r.call(l)])]}})]})}}})),Wt=["#2862b7","#2862b7"],Xt=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
}
.__STYLED__ > polyline {
  fill: none;
}
.__STYLED__ .stroke-width-1 {
  stroke-width: 1;
}
.__STYLED__ .stroke-width-3 {
  stroke-width: 3;
`("border-svg-container"),Fl=m(h({name:"BorderBox3",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$}=o,{width:a,height:t}=d,n=k(Wt,u);return e(x,{class:w("border-box-3"),ref:r=>i.value=r.$el},{default:()=>[e(Xt,{width:a,height:t},{default:()=>[e("polygon",{fill:$,points:`23, 23 ${a-24}, 23 ${a-24}, ${t-24} 23, ${t-24}`},null),e("polyline",{class:"stroke-width-3",stroke:n[0],points:`4, 4 ${a-22} ,4 ${a-22}, ${t-22} 4, ${t-22} 4, 4`},null),e("polyline",{class:"stroke-width-1",stroke:n[1],points:`10, 10 ${a-16}, 10 ${a-16}, ${t-16} 10, ${t-16} 10, 10`},null),e("polyline",{class:"stroke-width-1",stroke:n[1],points:`16, 16 ${a-10}, 16 ${a-10}, ${t-10} 16, ${t-10} 16, 16`},null),e("polyline",{class:"stroke-width-1",stroke:n[1],points:`22, 22 ${a-4}, 22 ${a-4}, ${t-4} 22, ${t-4} 22, 22`},null)]}),e(_,null,{default:()=>{var r;return[e("slot",null,[(r=l.default)==null?void 0:r.call(l)])]}})]})}}}));var Vt=Object.defineProperty,qt=Object.defineProperties,Ht=Object.getOwnPropertyDescriptors,Z=Object.getOwnPropertySymbols,Ut=Object.prototype.hasOwnProperty,Jt=Object.prototype.propertyIsEnumerable,tt=(o,l,i)=>l in o?Vt(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,Kt=(o,l)=>{for(var i in l||(l={}))Ut.call(l,i)&&tt(o,i,l[i]);if(Z)for(var i of Z(l))Jt.call(l,i)&&tt(o,i,l[i]);return o},Zt=(o,l)=>qt(o,Ht(l));const te=["red","rgba(0,0,255,0.8)"],ee=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
}
.__STYLED__ > polyline {
  fill: none;
}
.__STYLED__.reverse {
  transform: rotate(180deg);
}
.__STYLED__ .stroke-width1 {
  stroke-width: 1;
}
.__STYLED__ .stroke-width3 {
  stroke-width: 3px;
  stroke-linecap: round;
`("border-svg-container"),le=()=>Zt(Kt({},v()),{reverse:{type:Boolean,default:!1}}),Ql=m(h({name:"BorderBox4",props:le(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$,reverse:a}=o,{width:t,height:n}=d,r=k(te,u);return e(x,{class:w("border-box-4"),ref:s=>i.value=s.$el},{default:()=>[e(ee,{class:I({reverse:a}),width:t,height:n},{default:()=>[e("polygon",{fill:$,points:`${t-15}, 22 170, 22 150, 7 40, 7 28, 21 32, 24
                16, 42 16, ${n-32} 41, ${n-7} ${t-15}, ${n-7}`},null),e("polyline",{class:"stroke-width1",stroke:r[0],points:`145, ${n-5} 40, ${n-5} 10, ${n-35} 10, 40 40, 5 150, 5 170, 20 ${t-15}, 20`},null),e("polyline",{stroke:r[1],class:"stroke-width1",points:`245, ${n-1} 36, ${n-1} 14, ${n-23} 14, ${n-100}`},null),e("polyline",{class:"stroke-width3",stroke:r[0],points:`7, ${n-40} 7, ${n-75}`},null),e("polyline",{class:"stroke-width3",stroke:r[0],points:"28, 24 13, 41 13, 64"},null),e("polyline",{class:"stroke-width1",stroke:r[0],points:"5, 45 5, 140"},null),e("polyline",{class:"stroke-width1",stroke:r[1],points:"14, 75 14, 180"},null),e("polyline",{class:"stroke-width1",stroke:r[1],points:"55, 11 147, 11 167, 26 250, 26"},null),e("polyline",{class:"stroke-width3",stroke:r[1],points:"158, 5 173, 16"},null),e("polyline",{class:"stroke-width3",style:{strokeDasharray:"100 250"},stroke:r[0],points:`200, 17 ${t-10}, 17`},null),e("polyline",{class:"stroke-width1",style:{strokeDasharray:"80 270"},stroke:r[1],points:`385, 17 ${t-10}, 17`},null)]}),e(_,null,{default:()=>{var s;return[e("slot",null,[(s=l.default)==null?void 0:s.call(l)])]}})]})}}}));var re=Object.defineProperty,oe=Object.defineProperties,ne=Object.getOwnPropertyDescriptors,et=Object.getOwnPropertySymbols,ie=Object.prototype.hasOwnProperty,ae=Object.prototype.propertyIsEnumerable,lt=(o,l,i)=>l in o?re(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,se=(o,l)=>{for(var i in l||(l={}))ie.call(l,i)&&lt(o,i,l[i]);if(et)for(var i of et(l))ae.call(l,i)&&lt(o,i,l[i]);return o},ue=(o,l)=>oe(o,ne(l));const de=["rgba(255, 255, 255, 0.35)","rgba(255, 255, 255, 0.20)"],$e=f.svg`
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
}
.__STYLED__ > polyline {
  fill: none;
}
.__STYLED__.reverse {
  transform: rotate(180deg);
}
.__STYLED__ .stroke-width1 {
  stroke-width: 1;
}
.__STYLED__ .stroke-width2 {
  stroke-width: 2px;
}
.__STYLED__ .stroke-width5 {
  stroke-width: 5px;
`("border-svg-container"),pe=()=>ue(se({},v()),{reverse:{type:Boolean,default:!1}}),Wl=m(h({name:"BorderBox5",props:pe(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$,reverse:a}=o,{width:t,height:n}=d,r=k(de,u);return e(x,{class:w("border-box-5"),ref:s=>i.value=s.$el},{default:()=>[e($e,{class:I({reverse:a}),width:t,height:n},{default:()=>[e("polygon",{fill:$,points:`
                  10, 22 ${t-22}, 22 ${t-22}, ${n-86} ${t-84}, ${n-24} 10, ${n-24}`},null),e("polyline",{class:"stroke-width1",stroke:r[0],points:`8, 5 ${t-5}, 5 ${t-5}, ${n-100}
                  ${t-100}, ${n-5} 8, ${n-5} 8, 5`},null),e("polyline",{class:"stroke-width1",stroke:r[1],points:`3, 5 ${t-20}, 5 ${t-20}, ${n-60}
                  ${t-74}, ${n-5} 3, ${n-5} 3, 5`},null),e("polyline",{class:"stroke-width5",stroke:r[1],points:`50, 13 ${t-35}, 13`},null),e("polyline",{class:"stroke-width2",stroke:r[1],points:`15, 20 ${t-35}, 20`},null),e("polyline",{class:"stroke-width2",stroke:r[1],points:`15, ${n-20} ${t-110}, ${n-20}`},null),e("polyline",{class:"stroke-width5",stroke:r[1],points:`15, ${n-13} ${t-110}, ${n-13}`},null)]}),e(_,null,{default:()=>{var s;return[e("slot",null,[(s=l.default)==null?void 0:s.call(l)])]}})]})}}})),fe=["rgba(255, 255, 255, 0.35)","gray"],ce=f.svg`
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
}
.__STYLED__ > polyline {
  fill: none;
  stroke-width: 1;
`("border-svg-container"),Xl=m(h({name:"BorderBox6",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$}=o,{width:a,height:t}=d,n=k(fe,u);return e(x,{class:w("border-box-6"),ref:r=>i.value=r.$el},{default:()=>[e(ce,{width:a,height:t},{default:()=>[e("polygon",{fill:$,points:`
              9, 7 ${a-9}, 7 ${a-9}, ${t-7} 9, ${t-7}`},null),e("circle",{fill:n[1],cx:"5",cy:"5",r:"2"},null),e("circle",{fill:n[1],cx:a-5,cy:"5",r:"2"},null),e("circle",{fill:n[1],cx:a-5,cy:t-5,r:"2"},null),e("circle",{fill:n[1],cx:"5",cy:t-5,r:"2"},null),e("polyline",{stroke:n[0],points:`10, 4 ${a-10}, 4`},null),e("polyline",{stroke:n[0],points:`10, ${t-4} ${a-10}, ${t-4}`},null),e("polyline",{stroke:n[0],points:`5, 70 5, ${t-70}`},null),e("polyline",{stroke:n[0],points:`${a-5}, 70 ${a-5}, ${t-70}`},null),e("polyline",{stroke:n[0],points:"3, 10, 3, 50"},null),e("polyline",{stroke:n[0],points:"7, 30 7, 80"},null),e("polyline",{stroke:n[0],points:`${a-3}, 10 ${a-3}, 50`},null),e("polyline",{stroke:n[0],points:`${a-7}, 30 ${a-7}, 80`},null),e("polyline",{stroke:n[0],points:`3, ${t-10} 3, ${t-50}`},null),e("polyline",{stroke:n[0],points:`7, ${t-30} 7, ${t-80}`},null),e("polyline",{stroke:n[0],points:`${a-3}, ${t-10} ${a-3}, ${t-50}`},null),e("polyline",{stroke:n[0],points:`${a-7}, ${t-30} ${a-7}, ${t-80}`},null)]}),e(_,null,{default:()=>{var r;return[e("slot",null,[(r=l.default)==null?void 0:r.call(l)])]}})]})}}})),he=["rgba(128,128,128,0.3)","rgba(128,128,128,0.5)"],me=f.svg`
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
}
.__STYLED__ > polyline {
  fill: none;
  stroke-linecap: round;
}
.__STYLED__ .stroke-width2 {
  stroke-width: 2px;
}
.__STYLED__ .stroke-width5 {
  stroke-width: 5px;
`("border-svg-container"),Vl=m(h({name:"BorderBox7",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$}=o,{width:a,height:t}=d,n=k(he,u);return e(x,{class:w("border-box-7"),ref:r=>i.value=r.$el,style:{boxShadow:`inset 0 0 40px ${n[0]}`,border:`1px solid ${n[0]}`,backgroundColor:$}},{default:()=>[e(me,{width:a,height:t},{default:()=>[e("polyline",{class:"stroke-width2",stroke:n[0],points:"0, 25 0, 0 25, 0"},null),e("polyline",{class:"stroke-width2",stroke:n[0],points:`${a-25}, 0 ${a}, 0 ${a}, 25`},null),e("polyline",{class:"stroke-width2",stroke:n[0],points:`${a-25}, ${t} ${a}, ${t} ${a}, ${t-25}`},null),e("polyline",{class:"stroke-width2",stroke:n[0],points:`0, ${t-25} 0, ${t} 25, ${t}`},null),e("polyline",{class:"stroke-width5",stroke:n[1],points:"0, 10 0, 0 10, 0"},null),e("polyline",{class:"stroke-width5",stroke:n[1],points:`${a-10}, 0 ${a}, 0 ${a}, 10`},null),e("polyline",{class:"stroke-width5",stroke:n[1],points:`${a-10}, ${t} ${a}, ${t} ${a}, ${t-10}`},null),e("polyline",{class:"stroke-width5",stroke:n[1],points:`0, ${t-10} 0, ${t} 10, ${t}`},null)]}),e(_,null,{default:()=>{var r;return[e("slot",null,[(r=l.default)==null?void 0:r.call(l)])]}})]})}}}));function P(){return Pt(St({id:Yt("datav_uuid")}))}var ge=Object.defineProperty,ye=Object.defineProperties,be=Object.getOwnPropertyDescriptors,rt=Object.getOwnPropertySymbols,we=Object.prototype.hasOwnProperty,ve=Object.prototype.propertyIsEnumerable,ot=(o,l,i)=>l in o?ge(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,ke=(o,l)=>{for(var i in l||(l={}))we.call(l,i)&&ot(o,i,l[i]);if(rt)for(var i of rt(l))ve.call(l,i)&&ot(o,i,l[i]);return o},xe=(o,l)=>ye(o,be(l));const _e=["#235fa7","#4fd2dd"],Se=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0px;
  top: 0px;
`("border-svg-container"),Ce=()=>xe(ke({},v()),{dur:{type:Number,default:3},reverse:{type:Boolean,default:!1}}),ql=m(h({name:"BorderBox8",props:Ce(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g(),u=P();return()=>{const{color:$,backgroundColor:a,dur:t,reverse:n}=o,{width:r,height:s}=d,p=k(_e,$),c=`border-box-8-path-${u.id}`,b=`border-box-8-gradient-${u.id}`,q=`border-box-8-mask-${u.id}`,H=n?`M 2.5, 2.5 L 2.5, ${s-2.5} L ${r-2.5}, ${s-2.5} L ${r-2.5}, 2.5 L 2.5, 2.5`:`M2.5, 2.5 L${r-2.5}, 2.5 L${r-2.5}, ${s-2.5} L2.5, ${s-2.5} L2.5, 2.5`;return e(x,{class:w("border-box-8"),ref:M=>i.value=M.$el},{default:()=>[e(Se,{width:r,height:s},{default:()=>[e("defs",null,[e("path",{id:c,d:H,fill:"transparent"},null),e("radialGradient",{id:b,cx:"50%",cy:"50%",r:"50%"},[e("stop",{offset:"0%","stop-color":"#fff","stop-opacity":"1"},null),e("stop",{offset:"100%","stop-color":"#fff","stop-opacity":"0"},null)]),e("mask",{id:q},[e("circle",{cx:"0",cy:"0",r:"150",fill:`url(#${b})`},[e("animateMotion",{dur:`${t}s`,path:H,rotate:"auto",repeatCount:"indefinite"},null)])])]),e("polygon",{fill:a,points:`5, 5 ${r-5}, 5 ${r-5} ${s-5} 5, ${s-5}`},null),e("use",{stroke:p[0],"stroke-width":"1","xlink:href":`#${c}`},null),e("use",{stroke:p[1],"stroke-width":"3","xlink:href":`#${c}`,mask:`url(#${q})`},[e("animate",{attributeName:"stroke-dasharray",from:`0, ${length}`,to:`${length}, 0`,dur:`${t}s`,repeatCount:"indefinite"},null)])]}),e(_,null,{default:()=>{var M;return[e("slot",null,[(M=l.default)==null?void 0:M.call(l)])]}})]})}}})),Le=["#11eefd","#0078d2"],Oe=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0px;
  top: 0px;
`("border-svg-container"),Hl=m(h({name:"BorderBox9",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g(),u=P();return()=>{const{color:$,backgroundColor:a}=o,{width:t,height:n}=d,r=k(Le,$),s=`border-box-9-gradient-${u.id}`,p=`border-box-9-mask-${u.id}`;return e(x,{class:w("border-box-9"),ref:c=>i.value=c.$el},{default:()=>[e(Oe,{width:t,height:n},{default:()=>[e("defs",null,[e("linearGradient",{id:s,x1:"0%",y1:"0%",x2:"100%",y2:"100%"},[e("animate",{attributeName:"x1",values:"0%;100%;0%",dur:"10s",begin:"0s",repeatCount:"indefinite"},null),e("animate",{attributeName:"x2",values:"100%;0%;100%",dur:"10s",begin:"0s",repeatCount:"indefinite"},null),e("stop",{offset:"0%","stop-color":r[0]},[e("animate",{attributeName:"stop-color",values:`${r[0]};${r[1]};${r[0]}`,dur:"10s",begin:"0s",repeatCount:"indefinite"},null)]),e("stop",{offset:"100%","stop-color":r[1]},[e("animate",{attributeName:"stop-color",values:`${r[1]};${r[0]};${r[1]}`,dur:"10s",begin:"0s",repeatCount:"indefinite"},null)])]),e("mask",{id:p},[e("polyline",{stroke:"#fff","stroke-width":"3",fill:"transparent",points:`8, ${n*.4} 8, 3, ${t*.4+7}, 3`},null),e("polyline",{fill:"#fff",points:`
                      8, ${n*.15} 8, 3, ${t*.1+7}, 3
                      ${t*.1}, 8 14, 8 14, ${n*.15-7}
                    `},null),e("polyline",{stroke:"#fff","stroke-width":"3",fill:"transparent",points:`${t*.5}, 3 ${t-3}, 3, ${t-3}, ${n*.25}`},null),e("polyline",{fill:"#fff",points:`
                      ${t*.52}, 3 ${t*.58}, 3
                      ${t*.58-7}, 9 ${t*.52+7}, 9
                    `},null),e("polyline",{fill:"#fff",points:`
                      ${t*.9}, 3 ${t-3}, 3 ${t-3}, ${n*.1}
                      ${t-9}, ${n*.1-7} ${t-9}, 9 ${t*.9+7}, 9
                    `},null),e("polyline",{stroke:"#fff","stroke-width":"3",fill:"transparent",points:`8, ${n*.5} 8, ${n-3} ${t*.3+7}, ${n-3}`},null),e("polyline",{fill:"#fff",points:`
                      8, ${n*.55} 8, ${n*.7}
                      2, ${n*.7-7} 2, ${n*.55+7}
                    `},null),e("polyline",{stroke:"#fff","stroke-width":"3",fill:"transparent",points:`${t*.35}, ${n-3} ${t-3}, ${n-3} ${t-3}, ${n*.35}`},null),e("polyline",{fill:"#fff",points:`
                      ${t*.92}, ${n-3} ${t-3}, ${n-3} ${t-3}, ${n*.8} ${t-9}, ${n*.8+7} ${t-9}, ${n-9} ${t*.92+7}, ${n-9}`},null)])]),e("polygon",{fill:a,points:`
                  15, 9 ${t*.1+1}, 9 ${t*.1+4}, 6 ${t*.52+2}, 6
                  ${t*.52+6}, 10 ${t*.58-7}, 10 ${t*.58-2}, 6
                  ${t*.9+2}, 6 ${t*.9+6}, 10 ${t-10}, 10 ${t-10}, ${n*.1-6}
                  ${t-6}, ${n*.1-1} ${t-6}, ${n*.8+1} ${t-10}, ${n*.8+6}
                  ${t-10}, ${n-10} ${t*.92+7}, ${n-10}  ${t*.92+2}, ${n-6}
                  11, ${n-6} 11, ${n*.15-2} 15, ${n*.15-7}
                `},null),e("rect",{x:"0",y:"0",width:t,height:n,fill:`url(#${s})`,mask:`url(#${p})`},null)]}),e(_,null,{default:()=>{var c;return[e("slot",null,[(c=l.default)==null?void 0:c.call(l)])]}})]})}}})),De=["#1d48c4","#d3e1f8"],je=["left-top","right-top","left-bottom","right-bottom"],nt=f.svg`
  position: absolute;
  display: block;
}
.__STYLED__.right-top {
  right: 0px;
  transform: rotateY(180deg);
}
.__STYLED__.left-bottom {
  bottom: 0px;
  transform: rotateX(180deg);
}
.__STYLED__.right-bottom {
  right: 0px;
  bottom: 0px;
  transform: rotateX(180deg) rotateY(180deg);
`("border-svg-container"),Ul=m(h({name:"BorderBox10",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{width:u,height:$}=d,{backgroundColor:a,color:t}=o,n=k(De,t);return e(x,{class:w("border-box-10"),ref:r=>i.value=r.$el,style:{boxShadow:`inset 0 0 25px 3px ${n[0]}`}},{default:()=>[e(nt,{width:u,height:$},{default:()=>[e("polygon",{fill:a,points:`
                  4, 0 ${u-4}, 0 ${u}, 4 ${u}, ${$-4} ${u-4}, ${$}
                  4, ${$} 0, ${$-4} 0, 4
                `},null)]}),je.map(r=>e(nt,{width:"150px",height:"150px",key:r,class:r},{default:()=>[e("polygon",{fill:n[1],points:"40, 0 5, 0 0, 5 0, 16 3, 19 3, 7 7, 3 35, 3"},null)]})),e(_,null,{default:()=>{var r;return[e("slot",null,[(r=l.default)==null?void 0:r.call(l)])]}})]})}}}));var Me=Object.defineProperty,Ee=Object.defineProperties,Te=Object.getOwnPropertyDescriptors,it=Object.getOwnPropertySymbols,Pe=Object.prototype.hasOwnProperty,Ne=Object.prototype.propertyIsEnumerable,at=(o,l,i)=>l in o?Me(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,Ye=(o,l)=>{for(var i in l||(l={}))Pe.call(l,i)&&at(o,i,l[i]);if(it)for(var i of it(l))Ne.call(l,i)&&at(o,i,l[i]);return o},Be=(o,l)=>Ee(o,Te(l));const st=["#8aaafb","#1f33a2"],ze=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
}
.__STYLED__ > polyline {
  fill: none;
  stroke-width: 1;
`("border-svg-container"),Re=()=>Be(Ye({},v()),{titleWidth:{type:Number,default:250},title:{type:String,default:""}}),Jl=m(h({name:"BorderBox11",props:Re(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g(),u=P();return()=>{const{color:$,backgroundColor:a,titleWidth:t,title:n}=o,{width:r,height:s}=d,p=k(st,$),c=`border-box-11-filterId-${u}`;return e(x,{class:w("border-box-11"),ref:b=>i.value=b.$el},{default:()=>[e(ze,{width:r,height:s},{default:()=>[e("defs",null,[e("filter",{id:c,height:"150%",width:"150%",x:"-25%",y:"-25%"},[e("feMorphology",{operator:"dilate",radius:"2",in:"SourceAlpha",result:"thicken"},null),e("feGaussianBlur",{in:"thicken",stdDeviation:"3",result:"blurred"},null),e("feFlood",{"flood-color":p[1],result:"glowColor"},null),e("feComposite",{in:"glowColor",in2:"blurred",operator:"in",result:"softGlowColored"},null),e("feMerge",null,[e("feMergeNode",{in:"softGlowColored"},null),e("feMergeNode",{in:"SourceGraphic"},null)])])]),e("polygon",{fill:a,points:`
                  20, 32 ${r*.5-t/2}, 32 ${r*.5-t/2+20}, 53
                  ${r*.5+t/2-20}, 53 ${r*.5+t/2}, 32
                  ${r-20}, 32 ${r-8}, 48 ${r-8}, ${s-25} ${r-20}, ${s-8}
                  20, ${s-8} 8, ${s-25} 8, 50
                `},null),e("polyline",{stroke:p[0],filter:`url(#${c})`,points:`
                  ${(r-t)/2}, 30
                  20, 30 7, 50 7, ${50+(s-167)/2}
                  13, ${55+(s-167)/2} 13, ${135+(s-167)/2}
                  7, ${140+(s-167)/2} 7, ${s-27}
                  20, ${s-7} ${r-20}, ${s-7} ${r-7}, ${s-27}
                  ${r-7}, ${140+(s-167)/2} ${r-13}, ${135+(s-167)/2}
                  ${r-13}, ${55+(s-167)/2} ${r-7}, ${50+(s-167)/2}
                  ${r-7}, 50 ${r-20}, 30 ${(r+t)/2}, 30
                  ${(r+t)/2-20}, 7 ${(r-t)/2+20}, 7
                  ${(r-t)/2}, 30 ${(r-t)/2+20}, 52
                  ${(r+t)/2-20}, 52 ${(r+t)/2}, 30
                `},null),e("polygon",{stroke:p[0],fill:"transparent",points:`
                  ${(r+t)/2-5}, 30 ${(r+t)/2-21}, 11
                  ${(r+t)/2-27}, 11 ${(r+t)/2-8}, 34
                `},null),e("polygon",{stroke:p[0],fill:"transparent",points:`
                  ${(r-t)/2+5}, 30 ${(r-t)/2+22}, 49
                  ${(r-t)/2+28}, 49 ${(r-t)/2+8}, 26
                `},null),e("polygon",{stroke:p[0],fill:j.fade(p[1]||st[1],30),filter:`url(#${c})`,points:`
                  ${(r+t)/2-11}, 37 ${(r+t)/2-32}, 11
                  ${(r-t)/2+23}, 11 ${(r-t)/2+11}, 23
                  ${(r-t)/2+33}, 49 ${(r+t)/2-22}, 49
                `},null),e("polygon",{filter:`url(#${c})`,fill:p[0],opacity:"1",points:`
                  ${(r-t)/2-10}, 37 ${(r-t)/2-31}, 37
                  ${(r-t)/2-25}, 46 ${(r-t)/2-4}, 46
                `},[e("animate",{attributeName:"opacity",values:"1;0.7;1",dur:"2s",begin:"0s",repeatCount:"indefinite"},null)]),e("polygon",{filter:`url(#${c})`,fill:p[0],opacity:"0.7",points:`
                  ${(r-t)/2-40}, 37 ${(r-t)/2-61}, 37
                  ${(r-t)/2-55}, 46 ${(r-t)/2-34}, 46
                `},[e("animate",{attributeName:"opacity",values:"0.7;0.4;0.7",dur:"2s",begin:"0s",repeatCount:"indefinite"},null)]),e("polygon",{filter:`url(#${c})`,fill:p[0],opacity:"0.5",points:`
                  ${(r-t)/2-70}, 37 ${(r-t)/2-91}, 37
                  ${(r-t)/2-85}, 46 ${(r-t)/2-64}, 46
                `},[e("animate",{attributeName:"opacity",values:"0.5;0.2;0.5",dur:"2s",begin:"0s",repeatCount:"indefinite"},null)]),e("polygon",{filter:`url(#${c})`,fill:p[0],opacity:"1",points:`
                  ${(r+t)/2+30}, 37 ${(r+t)/2+9}, 37
                  ${(r+t)/2+3}, 46 ${(r+t)/2+24}, 46
                `},[e("animate",{attributeName:"opacity",values:"1;0.7;1",dur:"2s",begin:"0s",repeatCount:"indefinite"},null)]),e("polygon",{filter:`url(#${c})`,fill:p[0],opacity:"0.7",points:`
                  ${(r+t)/2+60}, 37 ${(r+t)/2+39}, 37
                  ${(r+t)/2+33}, 46 ${(r+t)/2+54}, 46
                `},[e("animate",{attributeName:"opacity",values:"0.7;0.4;0.7",dur:"2s",begin:"0s",repeatCount:"indefinite"},null)]),e("polygon",{filter:`url(#${c})`,fill:p[0],opacity:"0.5",points:`
                  ${(r+t)/2+90}, 37 ${(r+t)/2+69}, 37
                  ${(r+t)/2+63}, 46 ${(r+t)/2+84}, 46
                `},[e("animate",{attributeName:"opacity",values:"0.5;0.2;0.5",dur:"2s",begin:"0s",repeatCount:"indefinite"},null)]),e("text",{class:"dv-border-box-11-title",x:`${r/2}`,y:"32",fill:"#fff","font-size":"18","text-anchor":"middle","dominant-baseline":"middle"},[n]),e("polygon",{fill:p[0],filter:`url(#${c})`,points:`
                  7, ${53+(s-167)/2} 11, ${57+(s-167)/2}
                  11, ${133+(s-167)/2} 7, ${137+(s-167)/2}
                `},null),e("polygon",{fill:p[0],filter:`url(#${c})`,points:`
                  ${r-7}, ${53+(s-167)/2} ${r-11}, ${57+(s-167)/2}
                  ${r-11}, ${133+(s-167)/2} ${r-7}, ${137+(s-167)/2}
                `},null)]}),e(_,null,{default:()=>{var b;return[e("slot",null,[(b=l.default)==null?void 0:b.call(l)])]}})]})}}})),O=["#2e6099","#7ce7fd"],Ae=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
`("border-svg-container"),Kl=m(h({name:"BorderBox12",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g(),u=P();return()=>{const{color:$,backgroundColor:a}=o,{width:t,height:n}=d,r=k(O,$),s=`border-box-12-filterId-${u}`;return e(x,{class:w("border-box-12"),ref:p=>i.value=p.$el},{default:()=>[e(Ae,{width:t,height:n},{default:()=>[e("defs",null,[e("filter",{id:s,height:"150%",width:"150%",x:"-25%",y:"-25%"},[e("feMorphology",{operator:"dilate",radius:"1",in:"SourceAlpha",result:"thicken"},null),e("feGaussianBlur",{in:"thicken",stdDeviation:"2",result:"blurred"},null),e("feFlood",{"flood-color":j.fade(r[1]||O[1],70),result:"glowColor"},[e("animate",{attributeName:"flood-color",values:`
                        ${j.fade(r[1]||O[1],70)};
                        ${j.fade(r[1]||O[1],30)};
                        ${j.fade(r[1]||O[1],70)};
                      `,dur:"3s",begin:"0s",repeatCount:"indefinite"},null)]),e("feComposite",{in:"glowColor",in2:"blurred",operator:"in",result:"softGlowColored"},null),e("feMerge",null,[e("feMergeNode",{in:"softGlowColored"},null),e("feMergeNode",{in:"SourceGraphic"},null)])])]),t&&n&&e("path",{fill:a,"stroke-width":"2",stroke:r[0],d:`
                    M15 5 L ${t-15} 5 Q ${t-5} 5, ${t-5} 15
                    L ${t-5} ${n-15} Q ${t-5} ${n-5}, ${t-15} ${n-5}
                    L 15, ${n-5} Q 5 ${n-5} 5 ${n-15} L 5 15
                    Q 5 5 15 5
                  `},null),e("path",{"stroke-width":"2",fill:"transparent","stroke-linecap":"round",filter:`url(#${s})`,stroke:r[1],d:"M 20 5 L 15 5 Q 5 5 5 15 L 5 20"},null),e("path",{"stroke-width":"2",fill:"transparent","stroke-linecap":"round",filter:`url(#${s})`,stroke:r[1],d:`M ${t-20} 5 L ${t-15} 5 Q ${t-5} 5 ${t-5} 15 L ${t-5} 20`},null),e("path",{"stroke-width":"2",fill:"transparent","stroke-linecap":"round",filter:`url(#${s})`,stroke:r[1],d:`
                  M ${t-20} ${n-5} L ${t-15} ${n-5}
                  Q ${t-5} ${n-5} ${t-5} ${n-15}
                  L ${t-5} ${n-20}
                `},null),e("path",{"stroke-width":"2",fill:"transparent","stroke-linecap":"round",filter:`url(#${s})`,stroke:r[1],d:`
                  M 20 ${n-5} L 15 ${n-5}
                  Q 5 ${n-5} 5 ${n-15}
                  L 5 ${n-20}
                `},null)]}),e(_,null,{default:()=>{var p;return[e("slot",null,[(p=l.default)==null?void 0:p.call(l)])]}})]})}}})),Ge=["#6586ec","#2cf7fe"],Ie=f.svg`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
`("border-svg-container"),Zl=m(h({name:"BorderBox13",props:v(),setup(o,{slots:l}){const{domRef:i,domSize:d}=g();return()=>{const{color:u,backgroundColor:$}=o,{width:a,height:t}=d,n=k(Ge,u);return e(x,{class:w("border-box-13"),ref:r=>i.value=r.$el},{default:()=>[e(Ie,{width:a,height:t},{default:()=>[e("path",{fill:$,stroke:n[0],d:`
                  M 5 20 L 5 10 L 12 3  L 60 3 L 68 10
                  L ${a-20} 10 L ${a-5} 25
                  L ${a-5} ${t-5} L 20 ${t-5}
                  L 5 ${t-20} L 5 20
                `},null),e("path",{fill:"transparent","stroke-width":"3","stroke-linecap":"round","stroke-dasharray":"10, 5",stroke:n[0],d:"M 16 9 L 61 9"},null),e("path",{fill:"transparent",stroke:n[1],d:"M 5 20 L 5 10 L 12 3  L 60 3 L 68 10"},null),e("path",{fill:"transparent",stroke:n[1],d:`M ${a-5} ${t-30} L ${a-5} ${t-5} L ${a-30} ${t-5}`},null)]}),e(_,null,{default:()=>{var r;return[e("slot",null,[(r=l.default)==null?void 0:r.call(l)])]}})]})}}}));function C(){return{color:{type:Ot(Array),default:()=>[]}}}function Q(){return{reverse:{type:Boolean,default:!1}}}function W(o){return{duration:{type:Number,default:o}}}function Fe({width:o,height:l,rowPoints:i,rowCount:d}){const u=o/(i+1),$=l/(d+1);return new Array(d).fill(0).map((a,t)=>new Array(i).fill(0).map((n,r)=>[u*(r+1),$*(t+1)])).reduce((a,t)=>[...a,...t],[])}const Qe=["#fff","#0de7c2"],B=200,z=50,X=20,We=4,y=2.5,ut=y/2,V=Fe({width:B,height:z,rowPoints:X,rowCount:We}),L=V[X*2-1],D=V[X*2-3],Xe=f.div`
  width: 100%;
  height: 100%;
}
.__STYLED__ svg {
  transform-origin: left top;
`("decoration-1"),tr=m(h({name:"Decoration1",props:C(),setup(o){const{domRef:l,domSize:i}=g();return()=>{const{color:d}=o,{width:u,height:$}=i,a=S(Qe,d),t={transform:`scale(${u/B},${$/z})`};return e(Xe,{ref:n=>l.value=n.$el},{default:()=>[e("svg",{width:B,height:z,style:t},[V.map(([n,r],s)=>{const p=n-ut,c=r-ut;return Math.random()>.6?e("rect",{key:s,x:p,y:c,width:y,height:y,fill:a[0]},[Math.random()>.6&&e("animate",{attributeName:"fill",values:`${a[0]};transparent`,dur:"1s",begin:Math.random()*2,repeatCount:"indefinite"},null)]):null}),e("rect",{fill:a[1],x:L[0]-y,y:L[1]-y,width:y*2,height:y*2},[e("animate",{attributeName:"width",values:`0;${y*2}`,dur:"2s",repeatCount:"indefinite"},null),e("animate",{attributeName:"height",values:`0;${y*2}`,dur:"2s",repeatCount:"indefinite"},null),e("animate",{attributeName:"x",values:`${L[0]};${L[0]-y}`,dur:"2s",repeatCount:"indefinite"},null),e("animate",{attributeName:"y",values:`${L[1]};${L[1]-y}`,dur:"2s",repeatCount:"indefinite"},null)]),e("rect",{fill:a[1],x:D[0]-y,y:D[1]-y,width:y*2,height:y*2},[e("animate",{attributeName:"width",values:"0;40;0",dur:"2s",repeatCount:"indefinite"},null),e("animate",{attributeName:"x",values:`${D[0]};${D[0]-40};${D[0]}`,dur:"2s",repeatCount:"indefinite"},null)])])]})}}}));var Ve=Object.defineProperty,dt=Object.getOwnPropertySymbols,qe=Object.prototype.hasOwnProperty,He=Object.prototype.propertyIsEnumerable,$t=(o,l,i)=>l in o?Ve(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,N=(o,l)=>{for(var i in l||(l={}))qe.call(l,i)&&$t(o,i,l[i]);if(dt)for(var i of dt(l))He.call(l,i)&&$t(o,i,l[i]);return o};const Ue=["#3faacb","#fff"];function Je(){return N(N(N({},C()),Q()),W(6))}function Ke(o,l,i){return o?{width:1,height:i,x:l/2,y:0}:{width:l,height:1,x:0,y:i/2}}const Ze=f.div`
  display: flex;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
`("decoration-2"),er=m(h({name:"Decoration2",props:Je(),setup(o){const{domRef:l,domSize:i}=g();return()=>{const{width:d,height:u}=i,{color:$,reverse:a,duration:t}=o,n=S(Ue,$),{x:r,y:s,width:p,height:c}=Ke(a,d,u);return e(Ze,{ref:b=>l.value=b.$el},{default:()=>[e("svg",{width:d,height:u},[e("rect",{x:r,y:s,width:p,height:c,fill:n[0]},[e("animate",{attributeName:a?"height":"width",from:"0",to:a?u:d,dur:`${t}s`,calcMode:"spline",keyTimes:"0;1",keySplines:".42,0,.58,1",repeatCount:"indefinite"},null)]),e("rect",{x:r,y:s,width:"1",height:"1",fill:n[1]},[e("animate",{attributeName:a?"y":"x",from:"0",to:a?u:d,dur:`${t}s`,calcMode:"spline",keyTimes:"0;1",keySplines:"0.42,0,0.58,1",repeatCount:"indefinite"},null)])])]})}}}));function tl({width:o,height:l,rowPoints:i,rowCount:d}){const u=o/(i+1),$=l/(d+1);return new Array(d).fill(0).map((a,t)=>new Array(i).fill(0).map((n,r)=>[u*(r+1),$*(t+1)])).reduce((a,t)=>[...a,...t],[])}const el=["#7acaec","transparent"],R=300,A=35,ll=25,rl=2,G=7,pt=G/2,ol=tl({width:R,height:A,rowPoints:ll,rowCount:rl}),nl=f.div`
  width: 100%;
  height: 100%;
}
.__STYLED__ svg {
  transform-origin: left top;
`("decoration-3"),lr=m(h({name:"Decoration3",props:C(),setup(o){const{domRef:l,domSize:i}=g();return()=>{const{width:d,height:u}=i,{color:$}=o,a=S(el,$);return e(nl,{ref:t=>l.value=t.$el},{default:()=>[e("svg",{width:R,height:A,style:{transform:`scale(${d/R},${u/A})`}},[ol.map(([t,n],r)=>{const s=t-pt,p=n-pt;return Math.random()>.6?e("rect",{key:r,x:s,y:p,width:G,height:G,fill:a[0]},[Math.random()>.6&&e("animate",{attributeName:"fill",values:a.join(";"),dur:`${Math.random()+1}s`,begin:Math.random()*2,repeatCount:"indefinite"},null)]):null})])]})}}}));var il=Object.defineProperty,ft=Object.getOwnPropertySymbols,al=Object.prototype.hasOwnProperty,sl=Object.prototype.propertyIsEnumerable,ct=(o,l,i)=>l in o?il(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,Y=(o,l)=>{for(var i in l||(l={}))al.call(l,i)&&ct(o,i,l[i]);if(ft)for(var i of ft(l))sl.call(l,i)&&ct(o,i,l[i]);return o};function ul(){return Y(Y(Y({},C()),Q()),W(3))}const dl=["rgba(255, 255, 255, 0.3)","rgba(255, 255, 255, 0.3)"],$l=f.div`
  position: relative;
  width: 100%;
  height: 100%;
`("decoration-4"),pl=f.div`
  display: flex;
  overflow: hidden;
  position: absolute;
  flex: 1;
}
.__STYLED__.normal {
  animation: ani-height ease-in-out infinite;
  left: 50%;
  margin-left: -2px;
}
.__STYLED__.reverse {
  animation: ani-width ease-in-out infinite;
  top: 50%;
  margin-top: -2px;
}
@keyframes ani-height {
  0% {
    height: 0%;
  }
  70% {
    height: 100%;
  }
  100% {
    height: 100%;
  }
}
@keyframes ani-width {
  0% {
    width: 0%;
  }
  70% {
    width: 100%;
  }
  100% {
    width: 100%;
  }
`("decoration-content"),rr=m(h({name:"Decoration4",props:ul(),setup(o){const{domRef:l,domSize:i}=g();return()=>{const{width:d,height:u}=i,{color:$,reverse:a,duration:t}=o,n=S(dl,$),r=a?d:5,s=a?5:u,p={width:`${r}px`,height:`${s}px`,animationDuration:`${t}s`},c=a?`0, 2.5 ${d}, 2.5`:`2.5, 0 2.5, ${u}`;return e($l,{ref:b=>l.value=b.$el},{default:()=>[e(pl,{class:I(a?"reverse":"normal"),style:p},{default:()=>[e("svg",{width:r,height:s},[e("polyline",{stroke:n[0],points:c},null),e("polyline",{class:"bold-line",stroke:n[1],"stroke-width":"3","stroke-dasharray":"20, 80","stroke-dashoffset":"-30",points:c},null)])]})]})}}}));var fl=Object.defineProperty,ht=Object.getOwnPropertySymbols,cl=Object.prototype.hasOwnProperty,hl=Object.prototype.propertyIsEnumerable,mt=(o,l,i)=>l in o?fl(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,gt=(o,l)=>{for(var i in l||(l={}))cl.call(l,i)&&mt(o,i,l[i]);if(ht)for(var i of ht(l))hl.call(l,i)&&mt(o,i,l[i]);return o};const ml=["#3f96a5","#3f96a5"];function gl(){return gt(gt({},C()),W(1.2))}function yt(o){return new Array(o.length-1).fill(0).map((l,i)=>At(o[i],o[i+1]))}function yl(o,l){const i=[[0,l*.2],[o*.18,l*.2],[o*.2,l*.4],[o*.25,l*.4],[o*.27,l*.6],[o*.72,l*.6],[o*.75,l*.4],[o*.8,l*.4],[o*.82,l*.2],[o,l*.2]],d=[[o*.3,l*.8],[o*.7,l*.8]];return{line1Sum:U(yt(i)),line2Sum:U(yt(d)),line1Point:i.map(u=>u.join(",")).join(" "),line2Point:d.map(u=>u.join(",")).join(" ")}}const bl=f.div`
  width: 100%;
  height: 100%;
`("decoration-5"),or=m(h({name:"Decoration5",props:gl(),setup(o){const{domRef:l,domSize:i}=g();return()=>{const{width:d,height:u}=i,{color:$,duration:a}=o,t=S(ml,$),{line1Sum:n,line2Sum:r,line1Point:s,line2Point:p}=yl(d,u);return e(bl,{ref:c=>l.value=c.$el},{default:()=>[e("svg",{width:d,height:u},[e("polyline",{fill:"transparent",stroke:t[0],"stroke-width":"3",points:s},[e("animate",{attributeName:"stroke-dasharray",attributeType:"XML",from:`0, ${n/2}, 0, ${n/2}`,to:`0, 0, ${n}, 0`,dur:`${a}s`,begin:"0s",calcMode:"spline",keyTimes:"0;1",keySplines:"0.4,1,0.49,0.98",repeatCount:"indefinite"},null)]),e("polyline",{fill:"transparent",stroke:t[1],"stroke-width":"2",points:p},[e("animate",{attributeName:"stroke-dasharray",attributeType:"XML",from:`0, ${r/2}, 0, ${r/2}`,to:`0, 0, ${r}, 0`,dur:`${a}s`,begin:"0s",calcMode:"spline",keyTimes:"0;1",keySplines:".4,1,.49,.98",repeatCount:"indefinite"},null)])])]})}}})),wl=["#7acaec","#7acaec"],Dt=300,jt=35,vl=1,kl=40,Mt=7,xl=Mt/2,_l=f.div`
  width: 100%;
  height: 100%;
}
.__STYLED__ .svg-origin {
  transform-origin: left top;
`("decoration-6");function Sl({width:o,height:l,rowPoints:i,rowCount:d}){const u=o/(i+1),$=l/(d+1),a=new Array(d).fill(0).map((s,p)=>new Array(i).fill(0).map((c,b)=>[u*(b+1),$*(p+1)])).reduce((s,p)=>[...s,...p],[]),t=new Array(d*i).fill(0).map(()=>Math.random()>.8?J(.7*l,l):J(.2*l,.5*l)),n=new Array(d*i).fill(0).map((s,p)=>t[p]*Math.random()),r=new Array(d*i).fill(0).map(()=>Math.random()+1.5);return{points:a,heights:t,minHeights:n,randoms:r}}const{points:Cl,heights:E,minHeights:T,randoms:bt}=Sl({width:Dt,height:jt,rowPoints:kl,rowCount:vl}),nr=m(h({name:"Decoration6",props:C(),setup(o){const{domRef:l,domSize:i}=g();return()=>{const{width:d,height:u}=i,{color:$}=o,a=S(wl,$),t={transform:`scale(${d/Dt},${u/jt})`},n=()=>a[Math.random()>.5?0:1];return e(_l,{ref:r=>l.value=r.$el},{default:()=>[e("svg",{class:"svg-origin",width:d,height:u,style:t},[Cl.map(([r,s],p)=>e("rect",{key:`rect${p}`,fill:n(),x:r-xl,y:s-E[p],width:Mt,height:E[p]},[e("animate",{attributeName:"y",values:`${s-T[p]/2};${s-E[p]/2};${s-T[p]/2}`,dur:bt[p],keyTimes:"0;0.5;1",calcMode:"spline",keySplines:"0.42,0,0.58,1;0.42,0,0.58,1",begin:"0s",repeatCount:"indefinite"},null),e("animate",{attributeName:"height",values:`${T[p]};${E[p]};${T[p]}`,dur:bt[p],keyTimes:"0;0.5;1",calcMode:"spline",keySplines:"0.42,0,0.58,1;0.42,0,0.58,1",begin:"0s",repeatCount:"indefinite"},null)]))])]})}}})),Ll=f.div`
  display: flex;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
`("decoration-7"),Ol=["#1dc1f5","#1dc1f5"],ir=m(h({name:"Decoration7",props:C(),setup(o,{slots:l}){const{domRef:i}=g();return()=>{const{color:d}=o,u=S(Ol,d);return e(Ll,{ref:$=>i.value=$.$el},{default:()=>{var $;return[e("svg",{width:"21px",height:"20px"},[e("polyline",{"stroke-width":"4",fill:"transparent",stroke:u[0],points:"10, 0 19, 10 10, 20"},null),e("polyline",{"stroke-width":"2",fill:"transparent",stroke:u[1],points:"2, 0 11, 10 2, 20"},null)]),($=l.default)==null?void 0:$.call(l),e("svg",{width:"21px",height:"20px"},[e("polyline",{"stroke-width":"4",fill:"transparent",stroke:u[0],points:"11, 0 2, 10 11, 20"},null),e("polyline",{"stroke-width":"2",fill:"transparent",stroke:u[1],points:"19, 0 10, 10 19, 20"},null)])]}})}}}));var Dl=Object.defineProperty,wt=Object.getOwnPropertySymbols,jl=Object.prototype.hasOwnProperty,Ml=Object.prototype.propertyIsEnumerable,vt=(o,l,i)=>l in o?Dl(o,l,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[l]=i,kt=(o,l)=>{for(var i in l||(l={}))jl.call(l,i)&&vt(o,i,l[i]);if(wt)for(var i of wt(l))Ml.call(l,i)&&vt(o,i,l[i]);return o};const El=["#3f96a5","#3f96a5"];function Tl(){return kt(kt({},C()),Q())}const Pl=f.div`
  display: flex;
  width: 100%;
  height: 100%;
`("decoration-8"),ar=m(h({name:"Decoration8",props:Tl(),setup(o){const{domRef:l,domSize:i}=g();return()=>{const{color:d,reverse:u}=o,{width:$,height:a}=i,t=r=>u?$-r:r,n=S(El,d);return e(Pl,{ref:r=>l.value=r.$el},{default:()=>[e("svg",{width:$,height:a},[e("polyline",{stroke:n[0],"stroke-width":"2",fill:"transparent",points:`${t(0)}, 0 ${t(30)}, ${a/2}`},null),e("polyline",{stroke:n[0],"stroke-width":"2",fill:"transparent",points:`${t(20)}, 0 ${t(50)}, ${a/2} ${t($)}, ${a/2}`},null),e("polyline",{stroke:n[1],fill:"transparent","stroke-width":"3",points:`${t(0)}, ${a-3}, ${t(200)}, ${a-3}`},null)])]})}}})),Nl=f.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.__STYLED__ .loading-tip {
  font-size: 15px;
`("loading"),sr=m(h({name:"Loading",setup(o,{slots:l}){return()=>e(Nl,null,{default:()=>{var i;return[e("svg",{width:"50px",height:"50px"},[e("circle",{cx:"25",cy:"25",r:"20",fill:"transparent","stroke-width":"3","stroke-dasharray":"31.415, 31.415",stroke:"#02bcfe","stroke-linecap":"round"},[e("animateTransform",{attributeName:"transform",type:"rotate",values:"0, 25 25;360, 25 25",dur:"1.5s",repeatCount:"indefinite"},null),e("animate",{attributeName:"stroke",values:"#02bcfe;#3be6cb;#02bcfe",dur:"3s",repeatCount:"indefinite"},null)]),e("circle",{cx:"25",cy:"25",r:"10",fill:"transparent","stroke-width":"3","stroke-dasharray":"15.7, 15.7",stroke:"#3be6cb","stroke-linecap":"round"},[e("animateTransform",{attributeName:"transform",type:"rotate",values:"360, 25 25;0, 25 25",dur:"1.5s",repeatCount:"indefinite"},null),e("animate",{attributeName:"stroke",values:"#3be6cb;#02bcfe;#3be6cb",dur:"3s",repeatCount:"indefinite"},null)])]),e("div",{class:"loading-tip"},[(i=l.default)==null?void 0:i.call(l)])]}})}}));export{Al as $,er as A,ir as C,Gl as D,Fl as E,Il as F,Ql as G,tr as I,Jl as J,Kl as R,Hl as U,ql as W,nr as Y,Wl as a,Xl as b,Vl as c,Ul as d,Zl as e,rr as f,or as g,sr as h,lr as j,ar as q};
