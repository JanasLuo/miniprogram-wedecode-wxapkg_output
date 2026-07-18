var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73 || [];
__WXML_GLOBAL__.ops_set.$gwx73=z;
__WXML_GLOBAL__.ops_init.$gwx73=true;
var nv_require=function(){var nnm={"p_./pages/marketing/lucky-coming/components/lottery/common.wxs":np_0,"p_./pages/marketing/lucky-coming/pages/list/index.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']={};
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] = nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_buttonName = (function (nv_type){switch(nv_parseInt(nv_type)){case 1:return('去下单领取');case 3:return('去下单领取');case 4:return('去使用');case 2:return('好运再来一发');default:return('好运再来一发');}});var nv_formatGrade = (function (nv_grade){switch(nv_parseInt(nv_grade)){case 0:return('特等奖');case 1:return('一等奖');case 2:return('二等奖');case 3:return('三等奖');case 4:return('四等奖');case 5:return('五等奖');case 6:return('六等奖');case 7:return('七等奖');case 8:return('八等奖');case 9:return('九等奖');case 10:return('十等奖');default:return(nv_grade);}});var nv_poolFreeSupport = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_isFreeDrawTask)});var nv_poolCanFree = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_isFreeDrawTask && nv_currentPool.nv_freeDrawInfo.nv_remainFreeTime > 0 && !nv_currentPool.nv_freeDrawInfo.nv_freeDraw)});var nv_poolRealFree = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_freeDraw)});var nv_assistPoolDisabled = (function (nv_currentPool){return(nv_currentPool && (!nv_currentPool.nv_isUsable && nv_currentPool.nv_assistInfo.nv_assistStatus != 2 && nv_currentPool.nv_assistInfo.nv_assistStatus != 4))});var nv_showGuide = (function (nv_data){if (!nv_data.nv_showNewUserGuide){nv_console.nv_log('开关关闭，指引关闭');return(false)};if (!nv_data.nv_isLogin){nv_console.nv_log('用户未登录，指引开启');return(true)};if (!nv_data.nv_isLogin){nv_console.nv_log('用户未登录，指引开启');return(true)};if (!nv_data.nv_isNewUser){nv_console.nv_log('用户非新用户，指引关闭');return(false)};if (nv_data.nv_currentIndex === 0){nv_console.nv_log('用户新用户，且当前奖池序号为0，指引开启');return(true)};nv_console.nv_log('用户新用户，且当前奖池序号不为0',nv_poolFreeSupport(nv_data.nv_currentPool));return(nv_poolFreeSupport(nv_data.nv_currentPool))});var nv_formatterTimer = (function (nv_countdown){var nv_result = ({});if (nv_countdown >= 0){nv_result.nv_hours = (Math.nv_floor(nv_countdown / 3600)) < 10 ? '0' + (Math.nv_floor(nv_countdown / 3600)):(Math.nv_floor(nv_countdown / 3600));nv_result.nv_minutes = (Math.nv_floor(nv_countdown / 60) % 60) < 10 ? '0' + (Math.nv_floor(nv_countdown / 60) % 60):(Math.nv_floor(nv_countdown / 60) % 60);nv_result.nv_seconds = (nv_countdown % 60) < 10 ? '0' + (nv_countdown % 60):(nv_countdown % 60)} else {nv_result.nv_hours = '00';nv_result.nv_minutes = '00';nv_result.nv_seconds = '00'};return([nv_result.nv_hours,nv_result.nv_minutes,nv_result.nv_seconds].nv_join(':'))});nv_module.nv_exports = ({nv_formatGrade:nv_formatGrade,nv_poolFreeSupport:nv_poolFreeSupport,nv_poolCanFree:nv_poolCanFree,nv_showGuide:nv_showGuide,nv_poolRealFree:nv_poolRealFree,nv_buttonName:nv_buttonName,nv_formatterTimer:nv_formatterTimer,nv_assistPoolDisabled:nv_assistPoolDisabled,});return nv_module.nv_exports;}

f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/pages/list/index.wxml']={};
f_['./pages/marketing/lucky-coming/pages/list/index.wxml']['tool'] =f_['./pages/marketing/lucky-coming/pages/list/index.wxs'] || nv_require("p_./pages/marketing/lucky-coming/pages/list/index.wxs");
f_['./pages/marketing/lucky-coming/pages/list/index.wxml']['tool']();

f_['./pages/marketing/lucky-coming/pages/list/index.wxs'] = nv_require("p_./pages/marketing/lucky-coming/pages/list/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_ONE_HOUR = 3600000;var nv_ONE_DAY = 86400000;function nv_relativeTime(nv_timeStr){var nv_nowTime = nv_getDate().nv_getTime();var nv_sourceTime = nv_getDate(nv_timeStr - 0).nv_getTime();var nv_result = '';var nv_diffTime = nv_nowTime - nv_sourceTime;if (nv_isNaN(nv_sourceTime) || nv_diffTime < 0){return('')};if (nv_diffTime < nv_ONE_HOUR){nv_result = '刚刚'} else if (nv_diffTime < nv_ONE_DAY){var nv_hours = (nv_diffTime - nv_diffTime % nv_ONE_HOUR) / nv_ONE_HOUR;nv_result = nv_hours + '小时前'} else {var nv_days = (nv_diffTime - nv_diffTime % nv_ONE_DAY) / nv_ONE_DAY;nv_result = nv_days + '天前'};return(nv_result)};nv_module.nv_exports = ({nv_relativeTime:nv_relativeTime,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx73();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/marketing/lucky-coming/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/marketing/lucky-coming/');