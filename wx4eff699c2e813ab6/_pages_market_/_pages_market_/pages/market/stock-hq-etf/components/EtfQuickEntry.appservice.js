$gwx7_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_79 || [];
function gz$gwx7_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_79=true;
var x=['./pages/market/stock-hq-etf/components/EtfQuickEntry.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_79_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-etf/components/EtfQuickEntry.wxml'] = [$gwx7_XC_79, './pages/market/stock-hq-etf/components/EtfQuickEntry.wxml'];else __wxAppCode__['pages/market/stock-hq-etf/components/EtfQuickEntry.wxml'] = $gwx7_XC_79( './pages/market/stock-hq-etf/components/EtfQuickEntry.wxml' );
	;__wxRoute = "pages/market/stock-hq-etf/components/EtfQuickEntry";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-etf/components/EtfQuickEntry.js";define("pages/market/stock-hq-etf/components/EtfQuickEntry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-etf/components/EtfQuickEntry"],{b9eb:function(e,t,n){var c=n("f5cf");n.n(c).a},d298:function(e,t,n){n.r(t);var c=n("9051"),o=n("aa06"),a={inject:["IS_ZXG","isLite"],data:function(){return{ShellTypeEnum:c.d,entryList:o.b,theme:"light",isLite:!0,isZxgSecondLevelPage:!1}},created:function(){},methods:{handleClick:function(e){if(c.e.report("hq.etf.etf_quick_entry_".concat(e.id,"_click")),e.pathLiteMp)c.e.routeTo({url:e.pathLiteMp});else if(e.externalUrl){var t=this.formateExternalUrl(e.externalUrl);c.e.openExtraWebview(t,{})}},formateExternalUrl:function(e){return e.indexOf("?")>0?"".concat(e,"&lite=1"):"".concat(e,"?lite=1")}}},r=(n("b9eb"),n("2877")),i=Object(r.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"62ddc249",null);t.default=i.exports},f5cf:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-etf/components/EtfQuickEntry-create-component",{"/pages/market/stock-hq-etf/components/EtfQuickEntry-create-component":function(e,t,n){n("543d").createComponent(n("d298"))}},[["/pages/market/stock-hq-etf/components/EtfQuickEntry-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-etf/components/EtfQuickEntry.js'});require("pages/market/stock-hq-etf/components/EtfQuickEntry.js");