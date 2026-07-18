var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23 || [];
__WXML_GLOBAL__.ops_set.$gwx23=z;
__WXML_GLOBAL__.ops_init.$gwx23=true;
var nv_require=function(){var nnm={"p_./pages/mendian_taro/components/coupon/coupon.wxs":np_0,"p_./pages/mendian_taro/components/newCouponLayer/util.wxs":np_1,"p_./pages/mendian_taro/utils/imageUrl.wxs":np_2,"p_./pages/mendian_taro/utils/price.wxs":np_3,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/mendian_taro/components/baseInfo/baseInfo.wxml']={};
f_['./pages/mendian_taro/components/baseInfo/baseInfo.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/baseInfo/baseInfo.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']={};
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['parseImgUrl']();
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['common'] =f_['./pages/mendian_taro/utils/price.wxs'] || nv_require("p_./pages/mendian_taro/utils/price.wxs");
f_['./pages/mendian_taro/components/cartItem/cartItem.wxml']['common']();

f_['./pages/mendian_taro/components/cartPop/cartPop.wxml']={};
f_['./pages/mendian_taro/components/cartPop/cartPop.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/cartPop/cartPop.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/components/coupon/coupon.wxml']={};
f_['./pages/mendian_taro/components/coupon/coupon.wxml']['coupon'] =f_['./pages/mendian_taro/components/coupon/coupon.wxs'] || nv_require("p_./pages/mendian_taro/components/coupon/coupon.wxs");
f_['./pages/mendian_taro/components/coupon/coupon.wxml']['coupon']();

f_['./pages/mendian_taro/components/coupon/coupon.wxs'] = nv_require("p_./pages/mendian_taro/components/coupon/coupon.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_classMap:(function (nv_type){var nv_couponList = ['','coupon-color-red','coupon-color-green'];if (nv_couponList[((nt_0=(nv_type),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])return(nv_couponList[((nt_1=(nv_type),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))]);;return('')}),});return nv_module.nv_exports;}

f_['./pages/mendian_taro/components/couponMdList/couponMdList.wxml']={};
f_['./pages/mendian_taro/components/couponMdList/couponMdList.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/couponMdList/couponMdList.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml']={};
f_['./pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml']['util'] =f_['./pages/mendian_taro/components/newCouponLayer/util.wxs'] || nv_require("p_./pages/mendian_taro/components/newCouponLayer/util.wxs");
f_['./pages/mendian_taro/components/newCouponLayer/newCouponLayer.wxml']['util']();

f_['./pages/mendian_taro/components/newCouponLayer/util.wxs'] = nv_require("p_./pages/mendian_taro/components/newCouponLayer/util.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_getCouponListHeight = (function (nv_lenght){var nv_dialogHeight = ['coupon-height-1','coupon-height-2','coupon-height-3'];return(nv_dialogHeight[((nt_0=(nv_lenght - 1),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])});nv_module.nv_exports = ({nv_getHeight:nv_getCouponListHeight,});return nv_module.nv_exports;}

f_['./pages/mendian_taro/components/productItem/productItem.wxml']={};
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['parseImgUrl']();
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['common'] =f_['./pages/mendian_taro/utils/price.wxs'] || nv_require("p_./pages/mendian_taro/utils/price.wxs");
f_['./pages/mendian_taro/components/productItem/productItem.wxml']['common']();

f_['./pages/mendian_taro/components/settleAccounts/settleAccounts.wxml']={};
f_['./pages/mendian_taro/components/settleAccounts/settleAccounts.wxml']['common'] =f_['./pages/mendian_taro/utils/price.wxs'] || nv_require("p_./pages/mendian_taro/utils/price.wxs");
f_['./pages/mendian_taro/components/settleAccounts/settleAccounts.wxml']['common']();

f_['./pages/mendian_taro/pages/item/item.wxml']={};
f_['./pages/mendian_taro/pages/item/item.wxml']['price'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/mendian_taro/pages/item/item.wxml']['price']();

f_['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml']={};
f_['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml']={};
f_['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml']['parseImgUrl'] =f_['./pages/mendian_taro/utils/imageUrl.wxs'] || nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
f_['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml']['parseImgUrl']();

f_['./pages/mendian_taro/utils/imageUrl.wxs'] = nv_require("p_./pages/mendian_taro/utils/imageUrl.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_src,nv_size,nv_flag){if (!nv_src){return};if (nv_src){if (nv_src.nv_substring(0,1) == '/'){nv_src = nv_src.nv_substring(1)}};if (!nv_size){nv_size = '200x200'};var nv_indexs = ['10','11','12','13','14','20','30'];var nv_index = nv_indexs[((nt_0=(Math.nv_floor(Math.nv_random() * nv_indexs.nv_length)),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_reduce = '!q80';var nv_url = '';if (nv_src.nv_indexOf('.com/') !== -1){nv_url = nv_src + nv_reduce} else if (nv_flag){nv_url = 'https://img' + nv_index + '.360buyimg.com/n1/s' + nv_size + '_' + nv_src + nv_reduce} else {nv_url = 'https://m.360buyimg.com/n1/s' + nv_size + '_' + nv_src + nv_reduce};return(nv_url)});return nv_module.nv_exports;}

f_['./pages/mendian_taro/utils/price.wxs'] = nv_require("p_./pages/mendian_taro/utils/price.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_filter = ({nv_price:(function (nv_num,nv_price){return(nv_price.nv_toString().nv_split('.')[((nt_0=(nv_num),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])}),nv_parseInt:(function (nv_num){return(nv_parseInt(nv_num))}),nv_turnNumber:(function (nv_num){return(Number)(nv_num)}),});nv_module.nv_exports = ({nv_price:nv_filter.nv_price,nv_parseInt:nv_filter.nv_parseInt,nv_turnNumber:nv_filter.nv_turnNumber,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx23();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/mendian_taro/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/mendian_taro/');