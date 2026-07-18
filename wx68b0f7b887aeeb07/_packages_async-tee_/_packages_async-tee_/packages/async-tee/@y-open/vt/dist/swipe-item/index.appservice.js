$gwx62_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_18 || [];
function gz$gwx62_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z(z[0])
Z(z[0])
Z(z[0])
Z(z[0])
Z([a,[1,'t-swiper-item'],[3,' '],[[7],[3,'customClass']]])
Z([[9],[[9],[[9],[[9],[[8],'tap',[[9],[[8],'en',[1,'click']],[[8],'et',[1,'stop']]]],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]],[[8],'touchcancel',[[8],'en',[1,'onTouchEnd']]]])
Z([[7],[3,'itemStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_18=true;
var x=['./packages/async-tee/@y-open/vt/dist/swipe-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_18_1()
var hCE=_mz(z,'view',['bind:touchcancel',0,'bind:touchend',1,'bind:touchmove',1,'bind:touchstart',2,'catch:tap',3,'class',4,'data-t',5,'style',6],[],e,s,gg)
var oDE=_n('slot')
_(hCE,oDE)
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-tee/@y-open/vt/dist/swipe-item/index.wxml'] = [$gwx62_XC_18, './packages/async-tee/@y-open/vt/dist/swipe-item/index.wxml'];else __wxAppCode__['packages/async-tee/@y-open/vt/dist/swipe-item/index.wxml'] = $gwx62_XC_18( './packages/async-tee/@y-open/vt/dist/swipe-item/index.wxml' );
	;__wxRoute = "packages/async-tee/@y-open/vt/dist/swipe-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-tee/@y-open/vt/dist/swipe-item/index.js";define("packages/async-tee/@y-open/vt/dist/swipe-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("0/6i",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"0/6i":function(t,e,i){i.r(e);var s=i("Fcif"),o=i("BZkp"),c=i("wSeO"),r=i("Zqpg"),a={options:{virtualHost:!0},mixins:[Object(r.a)({externalClasses:["custom-class"],relation:Object(c.b)("swipe")})],props:{customStyle:{type:Object,default:()=>({})}},data(){return{size:0,offset:0,vertical:!1,itemStyle:this._getItemStyle()}},created(){["size","vertical","offset","customStyle"].forEach(t=>{this.$watch(t,()=>{this.itemStyle=this._getItemStyle()})})},mounted(){this.hasMounted=!0},methods:{_getItemStyle(){var{size:t,vertical:e}=this,i={};return t&&(i.visibility="visible",i[e?"height":"width"]=t+"px"),this.offset&&(i.transform="translate"+(e?"Y":"X")+"("+this.offset+"px)"),Object(o.k)(Object(s.a)({},this.customStyle||{},i))},click(){this.$emit("click")},onTouchStart(t){this.$emit("touchStart",t)},onTouchMove(t){this.$emit("touchMove",t)},onTouchEnd(t){this.$emit("touchEnd",t)}}},h=i("9ZMt");e.default=h.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-tee/@y-open/vt/dist/swipe-item/index.js'});require("packages/async-tee/@y-open/vt/dist/swipe-item/index.js");