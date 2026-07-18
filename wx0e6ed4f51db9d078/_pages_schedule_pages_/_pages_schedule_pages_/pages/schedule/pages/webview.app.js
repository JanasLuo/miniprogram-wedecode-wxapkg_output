var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39 || [];
__WXML_GLOBAL__.ops_set.$gwx39=z;
__WXML_GLOBAL__.ops_init.$gwx39=true;
var nv_require=function(){var nnm={"m_./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml:priceTool":np_0,"m_./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml:util":np_2,"p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']={};
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']['tool'] =f_['./pages/schedule/pages/cardShare/travelplanShare/tool.wxs'] || nv_require("p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs");
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']['tool']();
f_['./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml']['priceTool'] =nv_require("m_./pages/schedule/pages/cardShare/travelplanShare/cardItem/cardItem.wxml:priceTool");
function np_0(){var nv_module={nv_exports:{}};function nv_priceTemplate(nv_item){if (!nv_item.nv_price)return('');;if (nv_item.nv_poiType === 1){if (nv_item.nv_price === 0)return('priceFree');;return('pricePoi')} else {return('priceFood')}};nv_module.nv_exports = ({nv_priceTemplate:nv_priceTemplate,});return nv_module.nv_exports;}

f_['./pages/schedule/pages/cardShare/travelplanShare/tool.wxs'] = nv_require("p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_poiTypeIconCfg = ({nv_t_1:"../../images/shareTravelLine/line_poi_icon.png",nv_t_2:"../../images/shareTravelLine/line_food_icon.png",nv_t_4:"../../images/shareTravelLine/line_shopping_icon.png",nv_t_5:"../../images/shareTravelLine/line_flight_icon.png",nv_t_6:"../../images/shareTravelLine/line_train_icon.png",nv_t_7:"../../images/shareTravelLine/line_ship_icon.png",nv_t_8:"../../images/shareTravelLine/line_bus_icon.png",nv_traffic_1:"../../images/shareTravelLine/line_flight_icon.png",nv_traffic_2:"../../images/shareTravelLine/line_train_icon.png",nv_traffic_3:"../../images/shareTravelLine/line_bus_icon.png",});var nv_hotelIcon = "../../images/shareTravelLine/line_hotel_icon.png";function nv_getTypeIcon(nv_item){if (nv_item.nv_type == 2){return(nv_hotelIcon)} else if (nv_item.nv_type == 3){nv_key = 'traffic_'.nv_concat(nv_item.nv_trafficType);return(nv_poiTypeIconCfg[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])} else {nv_key = 't_'.nv_concat(nv_item.nv_poiType);return(nv_poiTypeIconCfg[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))])}};function nv_titleTagColor(nv_item){if (nv_item.nv_type == 2){return('#fff')} else {if (nv_item.nv_poiType === 1)return('#999');};return('#0086f6')};function nv_titleTagBgColor(nv_item){if (nv_item.nv_type === 2){return('#E3CE96')} else {if (nv_item.nv_poiType === 1)return('#f4f4f4');};return('#f2f8fe')};function nv_descriptionColor(nv_item){if (nv_item.nv_poiType === 1){return('#328b6d')} else if (nv_item.nv_poiType === 2){return('#c8534b')};return('#333')};nv_module.nv_exports = ({nv_getTypeIcon:nv_getTypeIcon,nv_titleTagColor:nv_titleTagColor,nv_titleTagBgColor:nv_titleTagBgColor,nv_descriptionColor:nv_descriptionColor,});return nv_module.nv_exports;}

f_['./pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml']={};
f_['./pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml']['tool'] =f_['./pages/schedule/pages/cardShare/travelplanShare/tool.wxs'] || nv_require("p_./pages/schedule/pages/cardShare/travelplanShare/tool.wxs");
f_['./pages/schedule/pages/cardShare/travelplanShare/travelplanShare.wxml']['tool']();

f_['./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml']={};
f_['./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml']['util'] =nv_require("m_./pages/schedule/pages/components/travel-card-view/travel-card-view.wxml:util");
function np_2(){var nv_module={nv_exports:{}};var nv_recoveryAnim = (function (nv_flag){var nv_className = "";if (nv_flag == 1){nv_className = "recoveryAnim1"} else if (nv_flag == 2){nv_className = "recoveryAnim2"} else {nv_className = ""};return(nv_className)});nv_module.nv_exports = ({nv_recoveryAnim:nv_recoveryAnim,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx39();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/schedule/pages/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/schedule/pages/');