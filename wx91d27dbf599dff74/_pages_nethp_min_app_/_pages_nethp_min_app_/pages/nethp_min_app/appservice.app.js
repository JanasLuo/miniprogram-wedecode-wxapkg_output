/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/nethp_min_app/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var o=arguments[n];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e},n=require("./report/index.js");exports.default={openCfg:{openPageWhenLoad:!1,openFullMin:!1,hy_entry:"MiniJD_Searchzhida"},statusData:{isFirstShow:!0},data:{isSupportNav:!1,navHeight:0,navBarData:{isCustom:!1,isCustomNavBack:!1,isCustomGoHome:!1,title:"",capsuleType:"miniReturn",backgroundValue:"rgba(255, 255, 255, 0)",navigationBarTextStyle:"white"}},onLoad:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log(444,"互医小程序中间页",o);var i=o.originParams;console.log(444,"互医小程序中间页参数信息",i);var a={query:o.query||"",from_page:o.from_page||""};n.ZwReport.pv(a),this.openCfg=e({},this.openCfg,{openPageWhenLoad:!!o.openPageWhenLoad,openFullMin:!!o.openFullMin,hy_entry:o.hy_entry||"MiniJD_Searchzhida"});var r=o.h5_url,t=o.page_url;this.openCfg.openPageWhenLoad&&this.goNethpMini({h5_url:r,page_url:t})},goNethpMini:function(e){var n=e.h5_url,o=e.page_url,i="hy_entry="+this.openCfg.hy_entry,a=function(){if(o)return o;if(n){var e=n+(n.includes("?")?n.endsWith("?")?"":"&":"?")+i;return"/pages/login/wv-common/wv-common?h5_url="+encodeURIComponent(e)}return"/pages/home/index"}(),r=this,t={appId:"wx86d0797d34f56442",path:a+(a.includes("?")?a.endsWith("?")?"":"&":"?")+i,extraData:{nethpMin:!0},success:function(e){console.log("goOtherMini success",e)},fail:function(e){if(console.log("goOtherMini fail | cancel",e),e&&e.errMsg){if(e.errMsg.includes("fail cancel")){if(console.log(444,"互医小程序中间页 用户点击了取消"),r.openCfg.openPageWhenLoad)return void wx.navigateBack();return}if(e.errMsg.includes("another navigation is in progress"))return void console.log(444,"互医小程序中间页 快速同时点击不处理")}console.log(444,"互医小程序中间页 打开失败"),wx.navigateBack()}};!this.openCfg.openFullMin&&wx.openEmbeddedMiniProgram?wx.openEmbeddedMiniProgram(t):wx.navigateToMiniProgram(t)},goNethpMiniHalf:function(e){var o=e.currentTarget.dataset||{},i=o.h5_url,a=o.page_url,r=o.eid,t=o.eparam,s=void 0===t?"":t;if(console.log(444,"goNethpMiniHalf",o),r){var l={};s.split(",").forEach(function(e){var n=e.split("="),o=n[0]||"",i=n[1]||"";isNaN(Number(i))||(i=Number(i)),o&&(l[o]=i)}),n.ZwReport.click({eid:r,eparam:l})}this.goNethpMini({h5_url:i,page_url:a})},onShow:function(){var e=(this.statusData||{}).isFirstShow;if(console.log(444,"互医小程序中间页 show",e),!e)return e?void 0:this.openCfg.openPageWhenLoad?void wx.navigateBack():this.openCfg.openFullMin?void wx.navigateBack():wx.openEmbeddedMiniProgram?void console.log(444,"互医小程序中间页 半屏关闭"):void wx.navigateBack();this.statusData.isFirstShow=!1},setNavInfo:function(e){}};
},{isPage:false,isComponent:false,currentFile:'pages/nethp_min_app/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/nethp_min_app/report/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReport=void 0;var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var o=arguments[r];for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t])}return e},r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/JDReport/JDReport")),o=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("./stream-constants.js")),t=r.default.init(),n=e({},t,{exposure:function(r){console.log(444,"子午线曝光埋点----",r,r.eid),t.exposure(e({pageId:o.PAGEID},r))},pv:function(r){console.log(444,"子午线pv埋点----",r),t.pv(e({pageId:o.PAGEID},r))},click:function(r){console.log(444,"子午线点击埋点----",r,r.eid),t.click(e({pageId:o.PAGEID},r))}});exports.ZwReport=n;
},{isPage:false,isComponent:false,currentFile:'pages/nethp_min_app/report/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/nethp_min_app/report/stream-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PAGEID="W_jdgwxcx_HomeJG_View";
},{isPage:false,isComponent:false,currentFile:'pages/nethp_min_app/report/stream-constants.js'});