var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11 || [];
__WXML_GLOBAL__.ops_set.$gwx11=z;
__WXML_GLOBAL__.ops_init.$gwx11=true;
var nv_require=function(){var nnm={"m_./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml:preHandle":np_0,"m_./pages/video_channel/index/components/feeds/index.wxml:feedsHandle":np_1,"m_./pages/video_channel/index/components/major-live-video/index.wxml:majorLiveHandle":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml']={};
f_['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml']['preHandle'] =nv_require("m_./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml:preHandle");
function np_0(){var nv_module={nv_exports:{}};var nv_formateDateTime = (function (nv_time){var nv_date = nv_getDate(+(nv_time * 1000));var nv_y = nv_date.nv_getFullYear();var nv_m = nv_date.nv_getMonth() + 1;var nv_d = nv_date.nv_getDate();var nv_h = nv_date.nv_getHours();var nv_mu = nv_date.nv_getMinutes();nv_m = nv_m < 10 ? "0" + nv_m:nv_m;nv_d = nv_d < 10 ? "0" + nv_d:nv_d;nv_h = nv_h < 10 ? "0" + nv_h:nv_h;nv_mu = nv_mu < 10 ? "0" + nv_mu:nv_mu;return(nv_m + '.' + nv_d + ' ' + nv_h + ':' + nv_mu)});nv_module.nv_exports = ({nv_formateDateTime:nv_formateDateTime,});return nv_module.nv_exports;}

f_['./pages/video_channel/index/components/feeds/index.wxml']={};
f_['./pages/video_channel/index/components/feeds/index.wxml']['feedsHandle'] =nv_require("m_./pages/video_channel/index/components/feeds/index.wxml:feedsHandle");
function np_1(){var nv_module={nv_exports:{}};var nv_dealPrice = (function (nv_price){return(('' + Number(nv_price || 0).nv_toFixed(2)).nv_split('.'))});nv_module.nv_exports = ({nv_dealPrice:nv_dealPrice,});return nv_module.nv_exports;}

f_['./pages/video_channel/index/components/major-live-video/index.wxml']={};
f_['./pages/video_channel/index/components/major-live-video/index.wxml']['majorLiveHandle'] =nv_require("m_./pages/video_channel/index/components/major-live-video/index.wxml:majorLiveHandle");
function np_2(){var nv_module={nv_exports:{}};var nv_dealPrice = (function (nv_price){return(Number)(nv_price).nv_toFixed(2)});nv_module.nv_exports = ({nv_dealPrice:nv_dealPrice,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx11();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./common/toast/toast.wxss'))__COMMON_STYLESHEETS__['./common/toast/toast.wxss']=[".",[1],"toast{position:fixed;left:",[0,175],";top:50%;-webkit-transform:translateY(-61.8%);transform:translateY(-61.8%);z-index:9999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;box-sizing:border-box;padding:15px;width:",[0,400],";border-radius:5px;background:rgba(0,0,0,.7)}\n.",[1],"toast.",[1],"active{width:",[0,600],";left:",[0,85],"}\n.",[1],"toast wx-icon{margin-bottom:10px}\n.",[1],"toast wx-text,.",[1],"toast wx-view{word-break:break-all;font-size:14px;color:#fff}\n.",[1],"toast wx-text{width:100%;text-align:center}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/video_channel/styles/common.wxss'))__COMMON_STYLESHEETS__['./pages/video_channel/styles/common.wxss']=["@-webkit-keyframes boundOut{0%{-webkit-transform:scale(1);transform:scale(1)}\n25%{-webkit-transform:scale(.8);transform:scale(.8)}\n50%{-webkit-transform:scale(1);transform:scale(1)}\n75%{-webkit-transform:scale(.8);transform:scale(.8)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes boundOut{0%{-webkit-transform:scale(1);transform:scale(1)}\n25%{-webkit-transform:scale(.8);transform:scale(.8)}\n50%{-webkit-transform:scale(1);transform:scale(1)}\n75%{-webkit-transform:scale(.8);transform:scale(.8)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"img-wrap{position:absolute;top:",[0,16],";left:",[0,16],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;height:",[0,36],";width:",[0,36],";margin-right:",[0,14],";background-color:#fff;border-radius:",[0,36],"}\n.",[1],"img-wrap\x3e.",[1],"img{-webkit-animation:boundOut 1s linear infinite;animation:boundOut 1s linear infinite;width:",[0,20],";height:",[0,20],"}\n.",[1],"ellipse{overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"no-scroll{scrollbar-width:none;-ms-overflow-style:none}\n.",[1],"no-scroll::-webkit-scrollbar{display:none;width:0!important}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/video_channel/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/video_channel/');