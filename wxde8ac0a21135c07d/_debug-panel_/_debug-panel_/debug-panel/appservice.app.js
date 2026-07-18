/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3 || [];
__WXML_GLOBAL__.ops_set.$gwx3=z;
__WXML_GLOBAL__.ops_init.$gwx3=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx3();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("debug-panel/pages/index/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.resources=exports.modules=void 0;exports.modules={pageData:{title:"展示页面栈",url:"/debug-panel/pages/base-info/index?title=pageStackInfo"},globalData:{title:"globalData信息",url:"/debug-panel/pages/base-info/index?title=globalDataInfo"},storageData:{title:"storage信息",url:"/debug-panel/pages/base-info/index?title=storageInfo"},appPerformance:{title:"mtPerf信息",url:"/debug-panel/pages/base-info/index?title=mtPerfInfo"},clearData:{title:"数据清理",list:[{name:"清理本地存储",key:"clearStorage"}]},apiProxy:{permission:["group","hotel_plus"],title:"API环境切换",url:"/dynamic-page/index?scene=api-proxy-v2|debug-panel"},apiTest:{permission:["group"],title:"API压测",url:"/dynamic-page/index?scene=api-test|debug-panel"},tokenChange:{permission:["group","hotel_plus"],title:"用户token切换",list:[{name:"线上",key:"prod"},{name:"线下",key:"dev"}]},dynamicChange:{title:"动态组件环境切换",list:[{name:"production",key:"production"},{name:"staging",key:"staging"}]},openMiniPage:{title:"打开小程序页面",permission:["group","hotel_plus"],url:"/debug-panel/pages/quick-open-page/index"},lxVerify:{title:"灵犀八位验证码",permission:["group"]}},exports.resources={group:{indexPath:"index/pages/mt/mt",webviewPath:"index/pages/h5/h5",appJsonApi:"https://portal-portm.meituan.com/weapp/hotfix/v3/pro/appjson/mtweapp/default"},mmp:{indexPath:"index/pages/mt/mt",webviewPath:"index/pages/h5/h5",appJsonApi:"https://portal-portm.meituan.com/weapp/hotfix/v3/pro/appjson/mtweapp/default"},unknown:{indexPath:"index/pages/mt/mt",webviewPath:"index/pages/h5/h5",appJsonApi:"https://portal-portm.meituan.com/weapp/hotfix/v3/pro/appjson/mtweapp/default"},hotel_plus:{indexPath:"pages/list/index",webviewPath:"pages/h5/index",appJsonApi:"https://portal-portm.sankuai.com/weapp/hotel/appjson"}};
},{isPage:false,isComponent:false,currentFile:'debug-panel/pages/index/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("debug-panel/utils/common-util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").config;e=o.portmToken?0===o.portmToken.indexOf("appmock")?"appmock":"papi":null,module.exports={proxyInfoKey:"$apiPoxyInfo$",getMockMode:function(){return e},setMockMode:function(o){e=o}};
},{isPage:false,isComponent:false,currentFile:'debug-panel/utils/common-util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("debug-panel/utils/mockutils-appmock-api/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,n=getApp();module.exports={startAppMock:function(){return new Promise((function(r,o){(e=t.getStorageSync("MKUnionId"))?r():t.scanCode({success:function(x){var i=x.result;/\/register\?_=0__0&uid=[\w.]+/i.test(i)&&(e=function(){var e=n.globalData;if(e.openId)return e.openId;if(e.uuid)return e.uuid;var t=Date.now();return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){var n=Math.floor(t+16*Math.random()%16);return t=Math.floor(t/16),("x"===e?n:3&n|8).toString(16)}))}(),t.request({url:i,header:{MKUnionId:e},success:function(n){200===n.statusCode&&(t.setStorageSync("MKUnionId",e),r())},fail:function(t){e="",console.error("Mock Register Exception",JSON.stringify(t)),o()}}))},fail:o})})).then((function(){return"appmock|".concat(e)}))},stopAppMock:function(){t.removeStorage({key:"MKUnionId"})}};
},{isPage:false,isComponent:false,currentFile:'debug-panel/utils/mockutils-appmock-api/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("debug-panel/utils/mockutils-papi-api/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),t=require("../common-util.js").proxyInfoKey,n=getApp();function a(e){return o.request({url:"https://portal-portm.sankuai.com/weapp/debug-panel/papi-verify",data:{token:e}}).then((function(e){return!(!e||!e.data||0!==e.data.code)||(console.log("Papi 校验请求失败",e),Promise.reject())})).catch((function(e){console.log("Papi 校验请求失败",e)}))}function i(){var o=n.globalData.envInfo||e.getStorageSync(t),i=o&&o.portmToken;return new Promise((function(o,t){i?a(i).then((function(e){console.log("Portm token: ".concat(i," 校验结果"),e),e?o(i):t("校验失败")})):e.showModal({title:"提示",content:"portm-token已过期，请重新扫码注册",success:function(n){n.confirm&&e.scanCode({success:function(e){var n=e.result;if(console.log("Papi二维码结果",n),/(a.sankuai.com\/api\/set)?user=[a-zA-Z0-9]+/i.test(n)){var i=n.substr(n.indexOf("user")+5);a(i).then((function(e){e?o(i):t()}))}else t()},fail:function(e){console.log("wx scan err",e)}})},fail:t})}))}module.exports={getToken:i,startPapiMock:i,stopPapiMock:function(){o.config.portmToken=""}};
},{isPage:false,isComponent:false,currentFile:'debug-panel/utils/mockutils-papi-api/index.js'});