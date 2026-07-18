var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={"m_./modules/marketing/copy-tms-ui/choose-address/index.wxml:constant":np_0,"m_./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml:tools":np_5,"m_./modules/marketing/wecartask/pages/index/index.wxml:tools":np_6,"m_./modules/marketing/wecartask/pages/myprize/myprize.wxml:tools":np_7,"m_./modules/marketing/wecartask/pages/mytask/mytask.wxml:tools":np_8,"m_./modules/marketing/wecartask/pages/ranking/ranking.wxml:tools":np_9,"m_./modules/marketing/wecartask/pages/shop/shop.wxml:tools":np_10,"m_./modules/marketing/wecartask/pages/taskrule/taskrule.wxml:tools":np_11,"p_./modules/marketing/copy-tms-ui/wxs/classnames.wxs":np_1,"p_./modules/marketing/copy-tms-ui/wxs/event.wxs":np_2,"p_./modules/marketing/copy-tms-ui/wxs/object.wxs":np_3,"p_./modules/marketing/copy-tms-ui/wxs/style.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/marketing/copy-tms-ui/choose-address/index.wxml']={};
f_['./modules/marketing/copy-tms-ui/choose-address/index.wxml']['constant'] =nv_require("m_./modules/marketing/copy-tms-ui/choose-address/index.wxml:constant");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_cdnBase:"https://static.img.tai.qq.com/mp/components/address/",});return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/classnames.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/classnames.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_Object = nv_require("p_./modules/marketing/copy-tms-ui/wxs/object.wxs")();function nv_getClassNames(nv_extraMap,nv_rootClass){var nv_arr = [];if (nv_rootClass){nv_arr.nv_push(nv_rootClass)};nv_Object.nv_keys(nv_extraMap).nv_forEach((function (nv_name){if (nv_extraMap[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){var nv_className = nv_getKebabCase(nv_name);nv_arr.nv_push(nv_className)}}));return(nv_arr.nv_join(" "))};function nv_getKebabCase(nv_str){var nv_arr = nv_str.nv_split("");nv_str = nv_arr.nv_map((function (nv_item,nv_index){if (nv_item.nv_toUpperCase() === nv_item){if (nv_index === 0){return(nv_item)};return("-" + nv_item.nv_toLowerCase())} else {return(nv_item)}}));return(nv_str.nv_join(""))};nv_module.nv_exports = nv_getClassNames;return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/event.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/event.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_onTouchMove(nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();if (nv_state.nv_lockScroll){return(false)}};function nv_onLockScrollChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_lockScroll = nv_newValue};nv_module.nv_exports = ({nv_onTouchMove:nv_onTouchMove,nv_onLockScrollChange:nv_onLockScrollChange,});return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/object.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/object.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_regExp = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){if (!nv_obj){return([])};var nv_str = nv_JSON.nv_stringify(nv_obj).nv_replace(nv_regExp,'');var nv_items = nv_str.nv_split(',');return(nv_items.nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports = ({nv_keys:nv_keys,nv_isArray:nv_isArray,});return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/style.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/style.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp("^[0-9]+$");function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test("" + nv_value) ? nv_value + "px":nv_value)};function nv_setSingleStyle(nv_stylekey,nv_styleVal){if (!nv_styleVal){return("")};return(nv_stylekey + ":" + nv_styleVal + ";")};function nv_setSingleUnit(nv_stylekey,nv_styleVal){if (nv_styleVal === undefined || nv_styleVal === null || nv_styleVal === ""){return("")};return(nv_stylekey + ":" + nv_addUnit(nv_styleVal) + ";")};function nv_setMultiUnit(){arguments.nv_length=arguments.length;var nv_style = "";for(var nv_i = 0;nv_i < arguments.nv_length;nv_i++){var nv_styleItem = arguments[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];nv_style += nv_setSingleUnit(nv_styleItem[(0)],nv_styleItem[(1)])};return(nv_style)};nv_module.nv_exports = ({nv_addUnit:nv_addUnit,nv_setSingleStyle:nv_setSingleStyle,nv_setMultiUnit:nv_setMultiUnit,nv_setSingleUnit:nv_setSingleUnit,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml']={};
f_['./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml:tools");
function np_5(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/index/index.wxml']={};
f_['./modules/marketing/wecartask/pages/index/index.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/index/index.wxml:tools");
function np_6(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};function nv_initTimer(nv_time){if (nv_time < 10){return('0' + nv_time)};return(nv_time)};function nv_getShareClass(nv_data){if (nv_data.nv_status !== 'TASK_TODO'){if (nv_data.nv_type){if (nv_data.nv_status === 'TASK_DONE'){return('get-task')};return('')};return('get-task')};return('')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,nv_initTimer:nv_initTimer,nv_getShareClass:nv_getShareClass,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/myprize/myprize.wxml']={};
f_['./modules/marketing/wecartask/pages/myprize/myprize.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/myprize/myprize.wxml:tools");
function np_7(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};function nv_getPrizeIcon(nv_category){if (nv_category === 1){return('redenv')};if (nv_category === 3 || nv_category === 4){return('card')};return('other-prize')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,nv_getPrizeIcon:nv_getPrizeIcon,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/mytask/mytask.wxml']={};
f_['./modules/marketing/wecartask/pages/mytask/mytask.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/mytask/mytask.wxml:tools");
function np_8(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/ranking/ranking.wxml']={};
f_['./modules/marketing/wecartask/pages/ranking/ranking.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/ranking/ranking.wxml:tools");
function np_9(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};function nv_initRank(nv_rank){if (nv_rank > 9999){var nv_rankNum = nv_rank / 1000;return(nv_rankNum.nv_toFixed(1) + 'k')};return(nv_rank)};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,nv_initRank:nv_initRank,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/shop/shop.wxml']={};
f_['./modules/marketing/wecartask/pages/shop/shop.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/shop/shop.wxml:tools");
function np_10(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/taskrule/taskrule.wxml']={};
f_['./modules/marketing/wecartask/pages/taskrule/taskrule.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/taskrule/taskrule.wxml:tools");
function np_11(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx7();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22dry/cars-drawer/cars-drawer\x22]{--system-color-normal:#4d4d4d;--dialog-cancel-color:#4d4d4d}\n[is\x3d\x22miniprogram_npm/@tmsfe/tms-ui/arrow/index\x22]{display:-webkit-inline-flex;display:inline-flex}\n[is\x3d\x22modules/aiquting/components/picksearch/picksearch\x22]{background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;padding-bottom:",[0,210],";position:absolute;width:100%}\n[is\x3d\x22modules/aiquting/components/picksongdetail/picksongdetail\x22]{background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;padding-bottom:",[0,204],";position:absolute;width:100%}\n[is\x3d\x22modules/aiquting/copy-tms-ui/icon/index\x22]{display:-webkit-inline-flex;display:inline-flex}\n[is\x3d\x22modules/aiquting/copy-tms-ui/swipe-action/index\x22]{width:100%}\n[is\x3d\x22modules/marketing/copy-tms-ui/choose-address/index\x22]{height:100%}\n[is\x3d\x22modules/me/copy-tms-ui/choose-address/index\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./modules/marketing/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/modules/marketing/');