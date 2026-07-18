/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49 || [];
__WXML_GLOBAL__.ops_set.$gwx49=z;
__WXML_GLOBAL__.ops_init.$gwx49=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx49();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jump/secondjump/common/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.queryPageParams=void 0;var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var n=arguments[r];for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},r=require("../../../../common/request/request"),n=require("@base/cookie"),t=getApp()||{},o=t.systemInfo||{},a={client:"ios"==o.platform?"apple":"android",clientVersion:t.version||"",build:"",uuid:(0,n.get)("wxapp_openid")||"",osVersion:o.system||"",screen:o.screenWidth+"*"+o.screenHeight||"",networkType:t.networkType||"",partner:"",forcebot:"",d_brand:o.brand||"",d_model:o.model||"",lang:o.language||"",wifiBssid:"",scope:""},i=function(r){return{url:"https://api.m.jd.com"+r.path,channel:"http-direct",data:e({},a,{functionId:r.functionId,appid:"hot_channel",body:JSON.stringify(r.params)})}};exports.queryPageParams=function(e){return e?new Promise(function(n,t){r.request.get(i({path:"/querybychannelcode",functionId:"miniCenterGetQrcode",params:e})).then(function(e){var r=e.body;n(r)}).catch(function(e){console.error(e),t({code:-1,data:null,message:"网络繁忙，请稍候再试"})})}):Promise.resolve({})};
},{isPage:false,isComponent:false,currentFile:'pages/jump/secondjump/common/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jump/secondjump/common/rdReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.clickPtag=function(t,a){t&&e.PtagUtils.addPtag(t,a)},exports.exposePtag=function(e,a){e&&t.ReportManager.addPtagExposure(e,a)};var e=require("../../../../api/Ptag/Ptag_utils"),t=require("../../../../api/Ptag/report_manager");
},{isPage:false,isComponent:false,currentFile:'pages/jump/secondjump/common/rdReport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jump/secondjump/common/stream-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PAGEID="W_jdgwxcx_onlinization",exports.STATUS_EXPO="W_jdgwxcx_onlinizationExpo",exports.HOME_CLICK="W_jdgwxcx_onlinization_home";
},{isPage:false,isComponent:false,currentFile:'pages/jump/secondjump/common/stream-constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jump/secondjump/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.customJumpTo=exports.preCheckEncodeUrl=exports.convertToString=void 0;var t=require("../../../../common/navigator");exports.convertToString=function(t){var o="";try{o=JSON.stringify(t).replace(/,/g,";")}catch(t){console.log(t)}return o},exports.preCheckEncodeUrl=function(t){return t=decodeURIComponent(t),/^3\.cn/.test(t)?"https://"+t:t},exports.customJumpTo=function(o){var e=decodeURIComponent(o);e.startsWith("3.cn")?e="https://"+e:e.startsWith("pages/")&&(e="/"+e),console.log("二跳业务链接: ",e),(0,t.goto)(e)};
},{isPage:false,isComponent:false,currentFile:'pages/jump/secondjump/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jump/secondjump/common/zwReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReport=void 0;var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/JDReport/JDReport")),t=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("./stream-constants")),o=r.default.init(),n=e({},o,{exposure:function(r){o.exposure(e({pageId:t.PAGEID},r))},pv:function(r){o.pv(e({pageId:t.PAGEID},r))},click:function(r){o.click(e({pageId:t.PAGEID},r))}});exports.ZwReport=n;
},{isPage:false,isComponent:false,currentFile:'pages/jump/secondjump/common/zwReport.js'});