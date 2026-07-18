/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx55 || [];
__WXML_GLOBAL__.ops_set.$gwx55=z;
__WXML_GLOBAL__.ops_init.$gwx55=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx55();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/flightschedule/taroCommon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[4687],{14938:function(n,t,r){r.d(t,{Vi:function(){return e},Tq:function(){return u},I9:function(){return i},Fv:function(){return o},Rp:function(){return c},Ak:function(){return a},HE:function(){return f},lI:function(){return T},cA:function(){return _},gt:function(){return E},MY:function(){return l},Mo:function(){return A},Lg:function(){return p},Bb:function(){return O},Tl:function(){return s},xL:function(){return C},jm:function(){return v}});var e={FAT:"fat",UAT:"uat",PROD:"prod"},u="关注航班",i="上海",o="北京",c={CACHE_KEY:"DETAIL_REFRESH_FROM_LIST_CACHE_KEY",REFRESH:"yes"},a={FLYTO:"飞往",VOYAGE:"的行程",NO_TRIP_TITLE:"航班助手 | 实时关注航班信息"},f="https://pic.c-ctrip.com/AssetCatalog/knr/mix/miniapp/miniapp_share_empty_v2.png",T={FLIGHT_NO:0,CITY:1},_={KEY_FLIGHT_NO:"EMPTY_SEARCH_CACHE_FLIGHT_NO",KEY_CITY:"EMPTY_SEARCH_CACHE_CITY"},E="第一时间获取航班动态信息",l="开启通知",A=["7kQ9U2zpFA1pU86AWbNKnl8A029nwzWuXWCIRKXtaJk"],p={INIT:"init",YES:"yes",NO:"no"},O={BUTTON_OK:"立即订阅",BUTTON_CANCEL:"暂不处理",CONFIRM_TITEL:"订阅提醒",CONFIRM_INFO:"已为您关注航班，开启通知权限后才能为您推送小程序的航班动态提醒"},s={BUTTON_OK:"一键开启",BUTTON_CANCEL:"暂不开启"},C={BUTTON_OK:"一键关注",BUTTON_CANCEL:"暂不关注"},v="REFUSE_REQ_DIALOG"},33713:function(){},64719:function(n,t,r){r.d(t,{StorageSync:function(){return E},get:function(){return s},isFAT:function(){return f},ubtDevTraceWithKeyValue:function(){return O},ubtTrace:function(){return p}});var e=r(92954),u=r.n(e),i=r(14938),o="h5",c=r(32180).window,a=(r(32180).document,function(){return wx.j("3lB"),i.Vi.PROD}),f=function(){wx.j("ce6");var n=a()===i.Vi.FAT;if(T()){if(n)return!0;var t=(c&&c.location||{}).host;return t&&t.includes("fat")}return n},T=function(){wx.j("ULT");return"weapp"===o},_=function(){if(wx.j("BRQ"),void 0!==c){var n=c&&c.navigator.userAgent;return/ctrip/i.test(n)}return!1},E={get:function(n){wx.j("elB");var t=u().getStorageSync(n);if(!t)return null;var r=t||{},e=r.value,i=r.createTime,o=r.timeout;return+new Date-i<o?e:(u().removeStorageSync(n),null)},set:function(n,t,r){wx.j("74y"),r?u().setStorageSync(n,{value:t,timeout:r,createTime:+new Date}):u().setStorageSync(n,t)},remove:function(n){wx.j("Oqu"),u().removeStorageSync(n)}},l=(r(33713),r(33675)),A=r.n(l),p=function(n){wx.j("etc");var t=(wx.j("1Ug"),_()?"_flight_hybird_ctrip":"o_flt_miniprogram_speed"),r={speed:n};A().sendUbtByPage.ubtTrace(t,r)},O=function(n,t){wx.j("ymq"),A().sendUbtByPage.ubtDevTrace(n,t)};function s(n){wx.j("jSw");for(var t=arguments.length,r=new Array(t>1?t-1:0),e=1;e<t;e++)r[e-1]=arguments[e];return n&&r.reduce((function(n,t){return null==n||void 0===n?void 0:n[t]}),n)}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/flightschedule/taroCommon.js'});