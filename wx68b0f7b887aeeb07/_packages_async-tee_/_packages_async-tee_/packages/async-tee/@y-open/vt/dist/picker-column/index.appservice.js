$gwx62_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_10 || [];
function gz$gwx62_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_10=true;
var x=['./packages/async-tee/@y-open/vt/dist/picker-column/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-tee/@y-open/vt/dist/picker-column/index.wxml'] = [$gwx62_XC_10, './packages/async-tee/@y-open/vt/dist/picker-column/index.wxml'];else __wxAppCode__['packages/async-tee/@y-open/vt/dist/picker-column/index.wxml'] = $gwx62_XC_10( './packages/async-tee/@y-open/vt/dist/picker-column/index.wxml' );
	;__wxRoute = "packages/async-tee/@y-open/vt/dist/picker-column/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-tee/@y-open/vt/dist/picker-column/index.js";define("packages/async-tee/@y-open/vt/dist/picker-column/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("nW4f",Object.assign({},require("~/v.js").modules,{nW4f:function(t,e,s){s.r(e);var i=s("Zqpg"),n=s("m6kV"),r=s("BZkp"),o=s("1pB4"),h=Object(n.a)("t-picker-column"),a={name:"t-picker-column",mixins:[Object(i.a)({externalClasses:["custom-class","active-class"]})],props:{valueKey:String,className:String,itemHeight:Number,visibleItemCount:Number,initialOptions:{type:Array,default:()=>[]},defaultIndex:{type:Number,default:0}},logicData:()=>({startY:0,offset:0,duration:0,startOffset:0,currentIndex:0,options:[]}),computed:{styles(){var t=this.offset+this.itemHeight*(this.visibleItemCount-1)/2;return{root:"\n        min-height: 264px;\n        transition: transform "+this.duration+"ms;\n        line-height: "+this.itemHeight+"px;\n        transform: translate3d(0, "+t+"px, 0)\n        "}},renderOptions(){var{valueKey:t,options:e=[],currentIndex:s,activeClass:i}=this;return e.map((e,n)=>({text:Object(o.f)(e)&&t in e?e[t]:e,class:h("item",{disabled:e.disabled,selected:n===s})+" "+(n===s?i:"")}))},publicInstance(){return Object(r.i)(this,["$id","getIndex","setIndex","getValue","setValue","getOptions","setOptions"])}},watch:{defaultIndex(t){this.setIndex(t)}},mounted(){var{defaultIndex:t,initialOptions:e}=this;this.currentIndex=t,this.options=e,this.$nextTick(()=>{this.setIndex(t),this.$emit("link",this.publicInstance)})},destroyed(){this.$emit("unlink",this.publicInstance)},methods:{getCount(){return this.options.length},onTouchStart(t){this.startY=t.touches[0].clientY,this.startOffset=this.offset,this.duration=0},onTouchMove(t){var e=t.touches[0].clientY-this.startY;this.offset=Object(r.j)(this.startOffset+e,-this.getCount()*this.itemHeight,this.itemHeight)},onTouchEnd(){if(this.offset!==this.startOffset){this.duration=200;var t=Object(r.j)(Math.round(-this.offset/this.itemHeight),0,this.getCount()-1);this.setIndex(t,!0)}},onClickItem(t){this.setIndex(t,!0)},adjustIndex(t){for(var e=this.getCount(),s=t=Object(r.j)(t,0,e);s<e;s++)if(!this.isDisabled(this.options[s]))return s;for(var i=t-1;i>=0;i--)if(!this.isDisabled(this.options[i]))return i},isDisabled:t=>Object(o.f)(t)&&t.disabled,getIndex(){return this.currentIndex},setIndex(t,e){var s=-(t=this.adjustIndex(t)||0)*this.itemHeight;return t!==this.currentIndex?(this.offset=s,this.currentIndex=t,this.$nextTick(()=>{e&&this.$emit("change",t)}),Promise.resolve()):(this.offset=s,Promise.resolve())},getOptions(){return this.options},setOptions(t){this.options=t},setValue(t){for(var{options:e}=this,s=0;s<e.length;s++)if(e[s]===t)return this.setIndex(s);return Promise.resolve()},getValue(){return this.options[this.currentIndex]}},ud:!0},u=s("9ZMt");e.default=u.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-tee/@y-open/vt/dist/picker-column/index.js'});require("packages/async-tee/@y-open/vt/dist/picker-column/index.js");