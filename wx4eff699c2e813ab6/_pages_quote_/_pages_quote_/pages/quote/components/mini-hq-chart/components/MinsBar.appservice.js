$gwx6_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_14 || [];
function gz$gwx6_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_14=true;
var x=['./pages/quote/components/mini-hq-chart/components/MinsBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/components/MinsBar.wxml'] = [$gwx6_XC_14, './pages/quote/components/mini-hq-chart/components/MinsBar.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/components/MinsBar.wxml'] = $gwx6_XC_14( './pages/quote/components/mini-hq-chart/components/MinsBar.wxml' );
	;__wxRoute = "pages/quote/components/mini-hq-chart/components/MinsBar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/components/mini-hq-chart/components/MinsBar.js";define("pages/quote/components/mini-hq-chart/components/MinsBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/quote/components/mini-hq-chart/components/MinsBar"],{"16cd":function(t,e,o){var c=o("3ba6");o.n(c).a},"3ba6":function(t,e,o){},be18:function(t,e,o){o.r(e);var c=o("57fb"),n=o("e62c"),a={inject:["hqBridge"],props:["market","stockType","landscape","scode"],data:function(){return{formatData:{}}},created:function(){this.symbol=c.g.getSymbol(this.market,this.scode),this.hqBridge.busOn("stock_touch_mins_data_".concat(this.symbol),this.initTouchData)},beforeDestroy:function(){this.hqBridge.busOff("stock_touch_mins_data_".concat(this.symbol),this.initTouchData)},methods:{initTouchData:function(t){var e=t.bottomval,o=t.price,a=t.preClosePrice,i=t.volume,s=t.auction,r={};if(void 0!==s&&s){var u=t.p,m=Object(n.f)(this.stockType,this.market),h=void 0!==t.b1v;r={auction:!0,time:t.bottomval,price:u,zdf:"".concat(u>a?"+":"").concat(((u-a)/a*100).toFixed(2),"%"),zdClass:this.getColorByPrice(+a,+u),volumeMatch:h?"".concat(this.bigNumberToText(t.b1v)).concat(m):"--",volumeUnmatch:h?"".concat(this.bigNumberToText(+t.b2v+ +t.s2v)).concat(m):"--"}}else{var l=+o-a;r={time:e,price:o,zde:"".concat(l>0?"+":"").concat(l.toFixed(t.fixNum)),zdf:"".concat(l>0?"+":"").concat(+a?(100*l/a).toFixed(2):"0.00","%"),zdClass:this.getColorClass(l),volume:this.hackVolume(i),volumeCorner:c.g.isKeChuangStock(this.stockType)||c.g.isChuangYeStock(this.stockType)?e>"15:00"?"固":"竞":""}}this.$scope.setData({formatData:r})},getColorByPrice:function(t,e){return e>t?"red":e<t?"green":"equal"},bigNumberToText:function(t,e,o,c,n){return isNaN(t)||""===t?""===t?"--":t:(o=void 0===o?2:o,c=void 0===c?0:c,e=e||"",(t=(t=parseFloat(t||0))<1e4*(n=void 0===n?1:n)?t.toFixed(c):t>=1e4*n&&t<1e8?"".concat((t/1e4).toFixed(o),"万"):t>=1e8&&t<1e11?"".concat((t/1e8).toFixed(o),"亿"):t>=1e11&&t<1e12?"".concat((t/1e11).toFixed(o),"千亿"):t>=1e12&&t<1e16?"".concat((t/1e12).toFixed(o),"万亿"):"".concat((t/1e16).toFixed(o),"兆"))+(e||""))},getColorClass:function(t){return 0===t?"color-equal":t>0?"color-rise":"color-drop"},hackVolume:function(t){if(c.g.isHKMarket(this.market)&&c.g.isIndex(this.stockType)){var e=1e4*t;return e>=1e11?"".concat((e/1e8).toFixed(2),"亿元"):"".concat(c.g.bigNumberToText(e),"元")}return"".concat(c.g.bigNumberToText(t)).concat(Object(n.f)(this.stockType,this.market))}}},i=(o("16cd"),o("2877")),s=Object(i.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"fd53379c",null);e.default=s.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/quote/components/mini-hq-chart/components/MinsBar-create-component",{"pages/quote/components/mini-hq-chart/components/MinsBar-create-component":function(t,e,o){o("543d").createComponent(o("be18"))}},[["pages/quote/components/mini-hq-chart/components/MinsBar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/components/mini-hq-chart/components/MinsBar.js'});require("pages/quote/components/mini-hq-chart/components/MinsBar.js");