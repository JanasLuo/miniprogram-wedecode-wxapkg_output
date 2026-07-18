var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71 || [];
__WXML_GLOBAL__.ops_set.$gwx71=z;
__WXML_GLOBAL__.ops_init.$gwx71=true;
var nv_require=function(){var nnm={"p_./pages/marketing/socialSink/utils/common.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']={};
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']['common'] =f_['./pages/marketing/socialSink/utils/common.wxs'] || nv_require("p_./pages/marketing/socialSink/utils/common.wxs");
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']['common']();

f_['./pages/marketing/socialSink/utils/common.wxs'] = nv_require("p_./pages/marketing/socialSink/utils/common.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_prizeTofixed2 = (function (nv_price){if (nv_isValidPrice(nv_price))return('' + nv_parseFloat(nv_price).nv_toFixed(2)); else return('0.00')});var nv_isValidPrice = (function (nv_price){return(!nv_isNaN(nv_price) && (nv_price > 0 || nv_price === 0 || nv_price === '0'))});var nv_atLeastZero = (function (nv_num){return(nv_num > 0 ? nv_num:0)});var nv_keyAddWrap = (function (nv_keys){if (!nv_keys)return('');;var nv_lens = nv_keys.nv_length;return(nv_keys.nv_slice(0,nv_lens / 2) + '\n' + nv_keys.nv_slice(nv_lens / 2,nv_lens))});nv_module.nv_exports = ({nv_prizeTofixed2:nv_prizeTofixed2,nv_atLeastZero:nv_atLeastZero,nv_keyAddWrap:nv_keyAddWrap,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx71();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/marketing/socialSink/utils/common.wxss'))__COMMON_STYLESHEETS__['./pages/marketing/socialSink/utils/common.wxss']=[".",[1],"gen-flex{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"gen-bkg{background-size:100% auto;background-repeat:no-repeat}\n.",[1],"gen-oneline{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"gen-wrap{white-space:pre-wrap}\n.",[1],"gen-twoline{display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;-webkit-line-clamp:2}\n.",[1],"ellipse{white-space:nowrap;-o-text-overflow:ellipsis}\n.",[1],"ellipse,.",[1],"ellipse2{overflow:hidden;text-overflow:ellipsis}\n.",[1],"ellipse2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.",[1],"bgcover{background-size:cover}\n.",[1],"bgcontain,.",[1],"bgcover{background-position:50%;background-repeat:no-repeat}\n.",[1],"bgcontain{background-size:contain}\n.",[1],"flex-column{-webkit-flex-direction:column;flex-direction:column}\n.",[1],"flex-column,.",[1],"flex-row{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"flex-row,.",[1],"flex-start{-webkit-flex-direction:row;flex-direction:row}\n.",[1],"flex-start{display:-webkit-flex;display:flex;-webkit-justify-content:start;justify-content:start;-webkit-align-items:center;align-items:center}\n.",[1],"wobble-ver-right{-webkit-animation:wobble-ver-right 2s linear infinite both;animation:wobble-ver-right 2s linear infinite both}\n@-webkit-keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}@keyframes wobble-ver-right{0%,to{-webkit-transform:translateY(0) rotate(0);transform:translateY(0) rotate(0);-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n15%{-webkit-transform:translateY(",[0,-30],") rotate(6deg);transform:translateY(",[0,-30],") rotate(6deg)}\n30%{-webkit-transform:translateY(",[0,15],") rotate(-6deg);transform:translateY(",[0,15],") rotate(-6deg)}\n45%{-webkit-transform:translateY(",[0,-15],") rotate(3.6deg);transform:translateY(",[0,-15],") rotate(3.6deg)}\n60%{-webkit-transform:translateY(",[0,9],") rotate(-2.4deg);transform:translateY(",[0,9],") rotate(-2.4deg)}\n75%{-webkit-transform:translateY(",[0,-6],") rotate(1.2deg);transform:translateY(",[0,-6],") rotate(1.2deg)}\n}.",[1],"my-transition{transition:all .5s ease-out}\n.",[1],"gray{-webkit-filter:grayscale(100%) saturate(20%);filter:grayscale(100%) saturate(20%)}\n.",[1],"effect-animation{position:relative;overflow:hidden}\n.",[1],"effect-animation:after{will-change:transform,opacity;position:absolute;content:\x22\x22;opacity:.5;background:#fff;height:200%;width:10%;left:-50%;top:-35%;-webkit-transform:rotate(45deg) translateZ(0);transform:rotate(45deg) translateZ(0);z-index:1;-webkit-animation:effectanm 2s 0s infinite;animation:effectanm 2s 0s infinite}\n@-webkit-keyframes effectanm{50%{-webkit-transform:rotate(45deg) translateZ(0);transform:rotate(45deg) translateZ(0)}\nto{-webkit-transform:rotate(45deg) translate3d(50vw,-50vw,0);transform:rotate(45deg) translate3d(50vw,-50vw,0)}\n}@keyframes effectanm{50%{-webkit-transform:rotate(45deg) translateZ(0);transform:rotate(45deg) translateZ(0)}\nto{-webkit-transform:rotate(45deg) translate3d(50vw,-50vw,0);transform:rotate(45deg) translate3d(50vw,-50vw,0)}\n}",];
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/marketing/socialSink/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/marketing/socialSink/');