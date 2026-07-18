$gwx92_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_77 || [];
function gz$gwx92_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_77=true;
var x=['./powerbank/components/timeCard/PriceTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_77_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/timeCard/PriceTip.wxml'] = [$gwx92_XC_77, './powerbank/components/timeCard/PriceTip.wxml'];else __wxAppCode__['powerbank/components/timeCard/PriceTip.wxml'] = $gwx92_XC_77( './powerbank/components/timeCard/PriceTip.wxml' );
	;__wxRoute = "powerbank/components/timeCard/PriceTip";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/timeCard/PriceTip.js";define("powerbank/components/timeCard/PriceTip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();(e.webpackJsonp=e.webpackJsonp||[]).push([["components/timeCard/PriceTip"],{"0702":function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c={name:"PriceTip",props:{priceInfo:{type:Object,default:function(){}}}};n.default=c},"1a4a":function(e,n,t){},5970:function(e,n,t){t.r(n);var c=t("ebbb"),r=t("60e3");for(var o in r)"default"!==o&&function(e){t.d(n,e,(function(){return r[e]}))}(o);t("dc1c");var i=t("f0c5"),a=Object(i.a)(r.default,c.b,c.c,!1,null,"ab3161ce",null,!1,c.a,void 0);n.default=a.exports},"60e3":function(e,n,t){t.r(n);var c=t("0702"),r=t.n(c);for(var o in c)"default"!==o&&function(e){t.d(n,e,(function(){return c[e]}))}(o);n.default=r.a},dc1c:function(e,n,t){var c=t("1a4a");t.n(c).a},ebbb:function(e,n,t){t.d(n,"b",(function(){return c})),t.d(n,"c",(function(){return r})),t.d(n,"a",(function(){}));var c=function(){var e=this,n=e.$createElement,t=(e._self._c,e._f("formatPrice")(e.priceInfo.deduction)),c=e._f("formatPrice")(e.priceInfo.unitPrice),r=e._f("formatPrice")(e.priceInfo.price),o=e._f("formatPrice")(e.priceInfo.originalPrice);e.$mp.data=Object.assign({},{$root:{f0:t,f1:c,f2:r,f3:o}})},r=[]}}]),(e.webpackJsonp=e.webpackJsonp||[]).push(["components/timeCard/PriceTip-create-component",{"components/timeCard/PriceTip-create-component":function(e,n,t){t("543d").createComponent(t("5970"))}},[["components/timeCard/PriceTip-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/timeCard/PriceTip.js'});require("powerbank/components/timeCard/PriceTip.js");