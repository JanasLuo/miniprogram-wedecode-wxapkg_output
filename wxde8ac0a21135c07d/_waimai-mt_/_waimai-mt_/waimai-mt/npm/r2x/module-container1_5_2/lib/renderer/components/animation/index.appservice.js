$gwx65_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_48 || [];
function gz$gwx65_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_48=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_48_1()
var e4T=_n('slot')
_(r,e4T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.wxml'] = [$gwx65_XC_48, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.wxml'] = $gwx65_XC_48( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../mt-app-adaptor.js").Component,e=require("../../../../../../promise-polyfill6_0_2/promise.js"),n=function(){return(n=Object.assign||function(t){for(var e,n=1,a=arguments.length;n<a;n++)for(var i in e=arguments[n])Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t}).apply(this,arguments)};Object.defineProperty(exports,"__esModule",{value:!0});var a=require("./lib/index.js");t({options:{pureDataPattern:/^_/,virtualHost:!0},properties:{styleObject:{type:Object,value:{}},childStyle:{type:null,value:""}},data:{_count:0,_pause:!1,_keyframes:[],_animationDuration:0,_iterations:0},lifetimes:{created:function(){},ready:function(){this.init()},detached:function(){}},pageLifetimes:{show:function(){var t=this;this.setData({_pause:!1},(function(){t.execAnimeOnce()}))},hide:function(){this.setData({_pause:!0})}},methods:{init:function(){var t=this,e=this.properties.styleObject,n=e.animation,a=this.parseDuration(e["animation-duration"]),i=this.parseKeyframes(e["@keyframes-"+n]),r="infinite"===e["animation-iteration-count"]?99999:e["animation-iteration-count"];this.setData({_keyframes:i,_animationDuration:a,_iterations:r},(function(){t.execAnimeOnce()}))},execAnimeOnce:function(){var t=this;return new e((function(e){setTimeout((function(){var n=t.data,a=n._keyframes,i=n._animationDuration;a.forEach((function(t){Object.keys(t||{}).forEach((function(e){/deg$/.test(t[e])&&(t[e]=t[e].replace("deg",""))}))})),t.animate&&t.animate(".m-anime",a,i,(function(){t.setData({_count:t.data._count+1},(function(){!t.data._pause&&t.data._count<t.data._iterations&&t.execAnimeOnce(),e(!0)}))}))}),0)}))},parseDuration:function(t){return 1e3*+t},parseKeyframes:function(t){return Object.keys(t).map((function(e){var i=t[e],r={offset:parseFloat(e)/100};if(i.transform){var o=a.parse(i.transform);r=n(n({},r),o)}return r}))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/animation/index.js");