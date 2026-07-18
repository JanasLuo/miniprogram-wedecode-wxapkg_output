/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx31 || [];
__WXML_GLOBAL__.ops_set.$gwx31=z;
__WXML_GLOBAL__.ops_init.$gwx31=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx31();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/debug/static/_debug-const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={docInfo:[{name:"代码规范",url:"/pages/webview/webview?url=https%3A%2F%2Fgithub.com%2Fyuche%2Fjavascript"},{name:"小程序开发指南",url:"/pages/webview/webview?url=https%3A%2F%2Fdevelopers.weixin.qq.com%2Febook%3Faction%3Dget_post_info%26token%3D935589521%26volumn%3D1%26lang%3Dzh_CN%26book%3Dminiprogram%26docid%3D0008aeea9a8978ab0086a685851c0a"},{name:"灵犀SDK",url:"/pages/webview/webview?url=http%3A%2F%2Flx.docs.sankuai.com"},{name:"小程序项目架构分析",url:"/pages/webview/webview?url=https%3A%2F%2Fwiki.maoyan.com%2Fpages%2Fviewpage.action%3FpageId%3D34310517"},{name:"微信小程序诡异现象汇总",url:"/pages/webview/webview?url=https%3A%2F%2Fwiki.maoyan.com%2Fpages%2Fviewpage.action%3FpageId%3D6360438"}],itemInfo:{common:{name:"常用入口",icon:"https://obj.pipi.cn/festatic/common/image/629be3f485f8fd29644b9d249716664c.png"},location:{name:"当前页面",icon:"https://obj.pipi.cn/festatic/common/image/483516acb46ca298724e3cf312de4b9d.png"},custom:{name:"小程序页面",icon:"https://obj.pipi.cn/festatic/common/image/4b5182d5dbdca502612f3fa4284a5fca.png"},h5:{name:"H5页面",icon:"https://obj.pipi.cn/festatic/common/image/03a7c26b8a7a29ef4765e14a31279f37.png"},link:{name:"带首页返回链接",icon:"https://obj.pipi.cn/festatic/common/image/bfa05359f67ec1be974be86b57d90802.png"},userinfo:{name:"用户信息",icon:"https://obj.pipi.cn/festatic/common/image/0a5fceae67ea24369e912e8727201142.png"},storage:{name:"缓存信息",icon:"https://obj.pipi.cn/festatic/common/image/34dea73544dfbcd90551fddc912d116d.png"},userIdLogin:{name:"userId登录",icon:"https://obj.pipi.cn/festatic/common/image/9a5c259458e7164047baab00b3645f1c.png"},system:{name:"系统信息",icon:"https://obj.pipi.cn/festatic/common/image/72e4952cfed4b9ece341703357a6c93a.png"},swimlane:{name:"添加泳道",icon:"https://obj.pipi.cn/festatic/common/image/00bd21b0852998f8108d95212de0f031.png"},coverage:{name:"代码覆盖率",icon:"https://obj.pipi.cn/festatic/common/image/4ce740582306803c346647be6406fcd5.png"},doc:{name:"文档中心",icon:"https://obj.pipi.cn/festatic/common/image/946284f01269c3ee47d9edd8c0d8c585.png"}},defaultIcons:{arrowIcon:"https://s0.pipi.cn/wxapp/images/arrow-right.png",closeIcon:"https://s0.pipi.cn/wxapp/images/close.png"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/debug/static/_debug-const.js'});