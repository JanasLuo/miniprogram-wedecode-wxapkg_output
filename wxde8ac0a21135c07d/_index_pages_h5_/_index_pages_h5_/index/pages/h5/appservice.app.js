/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx13();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("index/pages/h5/h5-common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/interopRequireWildcard").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.showReLoadPage=exports.loadDependentPackage=exports.createH5BaseObj=void 0;var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),s=r(require("../../../npm/@mtfe/mt-weapp-city/index.js")),i=require("../../../utils/util.js"),u=e(require("../../../utils/lx.js")),c=require("../../../utils/load-sub-package.js"),p=require("../../../account/index.js"),d=exports.showReLoadPage={showLoadError:function(){return null}},l=exports.loadDependentPackage=function(e,r,t,n){var a=new i.Defer;return(0,c.loadSubPackage)("promotion-h5").then((function(){var n=require("../../../promotion-h5/pages/h5/h5-common.js").getH5Base;Object.assign(r,n(e,{perf:o.perf,request:o.request,lx:u.default,accountSDK:p,citySDK:s})),t.resolve(),a.resolve("success")})).catch((function(){null==n||n.showLoadError(),a.resolve("error")})),a.promise};exports.createH5BaseObj=function(e,r,o,s){return l(s,e,r,d),{data:{canIUseWebView:!0},onLoad:function(u){var c=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(d.showLoadError=function(){"function"==typeof c.setData&&c.setData({isNetError:!0}),c.init=i.reLoadPage.bind(c,(function(){return l(s,e,r,d)}))},e.packageLoaded){t.next=4;break}return t.next=4,r.promise;case 4:"function"==typeof c.setData&&c.setData(n({},e.data)),(0,i.filterCommonH5Params)(e,o,c),e.onLoad&&e.onLoad.call(c,u);case 7:case"end":return t.stop()}}),a)})))()},onShow:function(){var n=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.packageLoaded){t.next=3;break}return t.next=3,r.promise;case 3:e.onShow&&e.onShow.call(n);case 4:case"end":return t.stop()}}),a)})))()},onHide:function(){var n=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.packageLoaded){t.next=3;break}return t.next=3,r.promise;case 3:e.onHide&&e.onHide.call(n);case 4:case"end":return t.stop()}}),a)})))()}}};
},{isPage:false,isComponent:false,currentFile:'index/pages/h5/h5-common.js'});