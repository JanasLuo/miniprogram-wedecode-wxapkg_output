var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4 || [];
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={"p_./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxml']={};
f_['./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxml']['swipe'] =f_['./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxs'] || nv_require("p_./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxs");
f_['./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxml']['swipe']();
f_['./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxml']['_'] =f_['./npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/common/utils.wxs'] || nv_require("p_./npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/common/utils.wxs");
f_['./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxml']['_']();

f_['./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxs'] = nv_require("p_./sub-package-other/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/swipe-cell/swipe-cell.wxs");
function np_0(){var nv_module={nv_exports:{}};"use strict";var nv_THRESHOLD = 0.3;var nv_MIN_DISTANCE = 10;var nv_owner;var nv_state;var nv_getState = (function (nv_ownerInstance){nv_owner = nv_ownerInstance;nv_state = nv_owner.nv_getState();nv_state.nv_leftWidth = nv_state.nv_leftWidth || 0;nv_state.nv_rightWidth = nv_state.nv_rightWidth || 0;nv_state.nv_offset = nv_state.nv_offset || 0;nv_state.nv_startOffset = nv_state.nv_startOffset || 0;nv_state.nv_opened = nv_state.nv_opened || false});var nv_initRightWidth = (function (nv_newVal,nv_oldVal,nv_ownerInstance){nv_getState(nv_ownerInstance);nv_state.nv_rightWidth = nv_newVal;nv_initOpen(nv_ownerInstance)});var nv_initLeftWidth = (function (nv_newVal,nv_oldVal,nv_ownerInstance){nv_getState(nv_ownerInstance);nv_state.nv_leftWidth = nv_newVal;nv_initOpen(nv_ownerInstance)});var nv_initOpen = (function (nv_ownerInstance){nv_getState(nv_ownerInstance);if (nv_state.nv_opened.nv_constructor === 'Boolean'){if (nv_state.nv_opened && nv_state.nv_rightWidth > 0){nv_swipeMove(-nv_state.nv_rightWidth)} else if (nv_state.nv_opened && nv_state.nv_leftWidth > 0){nv_swipeMove(nv_state.nv_leftWidth)}};if (nv_state.nv_opened.nv_constructor === 'Array'){if (nv_state.nv_opened[(1)] && nv_state.nv_rightWidth > 0){nv_swipeMove(-nv_state.nv_rightWidth)} else if (nv_state.nv_opened[(0)] && nv_state.nv_leftWidth > 0){nv_swipeMove(nv_state.nv_leftWidth)}}});var nv_resetTouchStatus = (function (){nv_state.nv_direction = '';nv_state.nv_deltaX = 0;nv_state.nv_deltaY = 0;nv_state.nv_offsetX = 0;nv_state.nv_offsetY = 0});var nv_touchMove = (function (nv_event){var nv_touchPoint = nv_event.nv_touches[(0)];nv_state.nv_deltaX = nv_touchPoint.nv_clientX - nv_state.nv_startX;nv_state.nv_deltaY = nv_touchPoint.nv_clientY - nv_state.nv_startY;nv_state.nv_offsetX = Math.nv_abs(nv_state.nv_deltaX);nv_state.nv_offsetY = Math.nv_abs(nv_state.nv_deltaY);nv_state.nv_direction = nv_state.nv_direction || nv_getDirection(nv_state.nv_offsetX,nv_state.nv_offsetY)});var nv_getDirection = (function (nv_x,nv_y){if (nv_x > nv_y && nv_x > nv_MIN_DISTANCE){return('horizontal')};if (nv_y > nv_x && nv_y > nv_MIN_DISTANCE){return('vertical')};return('')});var nv_range = (function (nv_num,nv_min,nv_max){return(Math.nv_min(Math.nv_max(nv_num,nv_min),nv_max))});var nv_swipeMove = (function (nv__offset){if (nv__offset === undefined)nv__offset = 0;;nv_state.nv_offset = nv_range(nv__offset,-nv_state.nv_rightWidth,+nv_state.nv_leftWidth);var nv_transform = 'translate3d(' + nv_state.nv_offset + 'px, 0, 0)';var nv_transition = nv_state.nv_dragging ? 'none':'transform .6s cubic-bezier(0.18, 0.89, 0.32, 1)';nv_owner.nv_selectComponent('#wrapper').nv_setStyle(({'nv_-webkit-transform':nv_transform,'nv_-webkit-transition':nv_transition,nv_transform:nv_transform,nv_transition:nv_transition,}))});var nv_close = (function (){nv_swipeMove(0)});var nv_onCloseChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance){nv_getState(nv_ownerInstance);if (nv_newVal === nv_oldVal)return;;if (nv_newVal){nv_close()}});var nv_onOpenedChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance){nv_getState(nv_ownerInstance);nv_state.nv_opened = nv_newVal;if (nv_newVal === nv_oldVal)return;;if (!nv_newVal){nv_close()}});var nv_touchStart = (function (nv_event){nv_resetTouchStatus();nv_state.nv_startOffset = nv_state.nv_offset;var nv_touchPoint = nv_event.nv_touches[(0)];nv_state.nv_startX = nv_touchPoint.nv_clientX;nv_state.nv_startY = nv_touchPoint.nv_clientY;nv_owner.nv_callMethod('closeOther')});var nv_startDrag = (function (nv_event,nv_ownerInstance){nv_getState(nv_ownerInstance);nv_touchStart(nv_event)});var nv_onDrag = (function (nv_event,nv_ownerInstance){nv_getState(nv_ownerInstance);nv_touchMove(nv_event);if (nv_state.nv_direction !== 'horizontal'){return};nv_state.nv_dragging = true;nv_swipeMove(nv_state.nv_startOffset + nv_state.nv_deltaX);return(false)});var nv_open = (function (nv_position){var nv__offset = nv_position === 'left' ? +nv_state.nv_leftWidth:-nv_state.nv_rightWidth;nv_owner.nv_callMethod('open',({nv_position:nv_position,}));nv_swipeMove(nv__offset)});var nv_endDrag = (function (nv_event,nv_ownerInstance){nv_getState(nv_ownerInstance);nv_state.nv_dragging = false;if (+nv_state.nv_rightWidth > 0 && -nv_state.nv_startOffset < +nv_state.nv_rightWidth && -nv_state.nv_offset > +nv_state.nv_rightWidth * nv_THRESHOLD){nv_open('right')} else if (+nv_state.nv_leftWidth > 0 && nv_state.nv_startOffset < +nv_state.nv_leftWidth && nv_state.nv_offset > +nv_state.nv_leftWidth * nv_THRESHOLD){nv_open('left')} else {if (nv_state.nv_startOffset !== nv_state.nv_offset){nv_close()}}});nv_module.nv_exports = ({nv_initLeftWidth:nv_initLeftWidth,nv_initRightWidth:nv_initRightWidth,nv_startDrag:nv_startDrag,nv_onDrag:nv_onDrag,nv_endDrag:nv_endDrag,nv_onCloseChange:nv_onCloseChange,nv_onOpenedChange:nv_onOpenedChange,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx4();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item\x22]{display:flex}\n",])();setCssToHead([],undefined,{path:"./sub-package-other/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/sub-package-other/');