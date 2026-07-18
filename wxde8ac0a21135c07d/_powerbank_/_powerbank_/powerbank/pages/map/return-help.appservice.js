$gwx92_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_109 || [];
function gz$gwx92_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'img-help _img data-v-468d9421'])
Z([3,'https://p0.meituan.net/ingee/daa2b0ad0949154ef1ff16345f5b64cd9411.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_109=true;
var x=['./powerbank/pages/map/return-help.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_109_1()
var lQ4=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,lQ4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/pages/map/return-help.wxml'] = [$gwx92_XC_109, './powerbank/pages/map/return-help.wxml'];else __wxAppCode__['powerbank/pages/map/return-help.wxml'] = $gwx92_XC_109( './powerbank/pages/map/return-help.wxml' );
	;__wxRoute = "powerbank/pages/map/return-help";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/pages/map/return-help.js";define("powerbank/pages/map/return-help.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();(e.webpackJsonp=e.webpackJsonp||[]).push([["pages/map/return-help"],{5282:function(e,n,t){t.r(n);var a=t("a600"),r=t("7a23");for(var u in r)"default"!==u&&function(e){t.d(n,e,(function(){return r[e]}))}(u);t("eba6");var o=t("f0c5"),p=Object(o.a)(r.default,a.b,a.c,!1,null,"468d9421",null,!1,a.a,void 0);n.default=p.exports},"59fa":function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var a,r=(a=t("beb0"))&&a.__esModule?a:{default:a},u=t("b194");var o={props:{orderId:{type:[String,Number],default:""}},methods:{gotoAppeal:function(){r.default.sendMC("NEARBY_POI_HELP_MC"),(0,u.jumpOtherMiniApp)("/page_appeal/unableReturn/index?orderId=".concat(this.orderId),"wx36e5bd4ffd2ace4e")}}};n.default=o},"7a23":function(e,n,t){t.r(n);var a=t("59fa"),r=t.n(a);for(var u in a)"default"!==u&&function(e){t.d(n,e,(function(){return a[e]}))}(u);n.default=r.a},9677:function(e,n,t){},a600:function(e,n,t){t.d(n,"b",(function(){return a})),t.d(n,"c",(function(){return r})),t.d(n,"a",(function(){}));var a=function(){var e=this.$createElement;this._self._c},r=[]},eba6:function(e,n,t){var a=t("9677");t.n(a).a}}]),(e.webpackJsonp=e.webpackJsonp||[]).push(["pages/map/return-help-create-component",{"pages/map/return-help-create-component":function(e,n,t){t("543d").createComponent(t("5282"))}},[["pages/map/return-help-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/pages/map/return-help.js'});require("powerbank/pages/map/return-help.js");