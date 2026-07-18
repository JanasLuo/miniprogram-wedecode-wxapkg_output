$gwx6_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_13 || [];
function gz$gwx6_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_13=true;
var x=['./pages/quote/components/mini-hq-chart/components/KlineBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/components/KlineBar.wxml'] = [$gwx6_XC_13, './pages/quote/components/mini-hq-chart/components/KlineBar.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/components/KlineBar.wxml'] = $gwx6_XC_13( './pages/quote/components/mini-hq-chart/components/KlineBar.wxml' );
	;__wxRoute = "pages/quote/components/mini-hq-chart/components/KlineBar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/components/mini-hq-chart/components/KlineBar.js";define("pages/quote/components/mini-hq-chart/components/KlineBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/quote/components/mini-hq-chart/components/KlineBar"],{"4eb1":function(t,o,e){e.r(o);var s=e("57fb"),a=e("e62c"),n={inject:["hqBridge"],props:["market","stockType","scode","landscape"],data:function(){return{formatData:{}}},created:function(){this.symbol=s.g.getSymbol(this.market,this.scode),this.hqBridge.busOn("stock_touch_kline_data_".concat(this.symbol),this.initTouchData)},beforeDestroy:function(){this.hqBridge.busOff("stock_touch_kline_data_".concat(this.symbol),this.initTouchData)},methods:{formatTime:function(t){return t.length<14?t:t.substr(2)},initTouchData:function(t){var o=t.close,e=t.preClose,a=t.open,n=t.high,c=t.low,i=t.volume,r=t.hsl,l=t.fixNum,h=(t.time,t.toplval),u=t.bottomval,m=o-e,p={time:this.formatTime(h||u),jkj:a.toFixed(l),openClass:this.getColorClass(a-e),dqj:o.toFixed(l),closeClass:this.getColorClass(m),zgj:n.toFixed(l),highClass:this.getColorClass(n-e),zdj:c.toFixed(l),lowClass:this.getColorClass(c-e),zde:"".concat(m>0?"+":"").concat(m.toFixed(l)),zdf:"".concat(m>0?"+":"").concat((100*m/Math.abs(e)).toFixed(2),"%"),zdClass:this.getColorClass(m),zdfClass:this.getColorClass(m),volume:this.hackVolume(i),volumeCorner:s.g.isKeChuangStock(this.stockType)||s.g.isChuangYeStock(this.stockType)?"竞":"",zf:"".concat((100*(n-c)/e).toFixed(2),"%"),hsl:isNaN(r)||!s.g.isHSMarket(this.market)&&!s.g.isBJMarket(this.market)||s.g.isIndex(this.stockType)?"":"".concat(r.toFixed(2),"%")};0==+e&&(p.zdf="--",p.zdfClass="color-equal",p.zf="--"),this.$scope.setData({formatData:p})},getColorClass:function(t){return 0===t?"color-equal":t>0?"color-rise":"color-drop"},hackVolume:function(t){if(s.g.isHKMarket(this.market)&&s.g.isIndex(this.stockType)){var o=t;return o>=1e11?"".concat((o/1e8).toFixed(2),"亿元"):"".concat(s.g.bigNumberToText(o),"元")}return"".concat(s.g.bigNumberToText(t)).concat(Object(a.f)(this.stockType,this.market))}}},c=(e("e043"),e("2877")),i=Object(c.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"1ccbb172",null);o.default=i.exports},5866:function(t,o,e){},e043:function(t,o,e){var s=e("5866");e.n(s).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/quote/components/mini-hq-chart/components/KlineBar-create-component",{"pages/quote/components/mini-hq-chart/components/KlineBar-create-component":function(t,o,e){e("543d").createComponent(e("4eb1"))}},[["pages/quote/components/mini-hq-chart/components/KlineBar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/components/mini-hq-chart/components/KlineBar.js'});require("pages/quote/components/mini-hq-chart/components/KlineBar.js");