var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63 || [];
__WXML_GLOBAL__.ops_set.$gwx63=z;
__WXML_GLOBAL__.ops_init.$gwx63=true;
var nv_require=function(){var nnm={"p_./pages/cart_subpackage/popup-coupons/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/cart_subpackage/popup-coupons/index.wxml']={};
f_['./pages/cart_subpackage/popup-coupons/index.wxml']['util'] =f_['./pages/cart_subpackage/popup-coupons/index.wxs'] || nv_require("p_./pages/cart_subpackage/popup-coupons/index.wxs");
f_['./pages/cart_subpackage/popup-coupons/index.wxml']['util']();

f_['./pages/cart_subpackage/popup-coupons/index.wxs'] = nv_require("p_./pages/cart_subpackage/popup-coupons/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_getCouponCls(nv_type,nv_couponUserLable){if (nv_couponUserLable == '10'){return('bg_plus_super')};if (nv_couponUserLable == '12' || nv_couponUserLable == '13' || nv_couponUserLable == '14'){return('bg_plus_parallel')};if (nv_couponUserLable == '17'){return('bg_promotion_surprise')};return((({'nv_0':'bg_jing','nv_1':'bg_dong','nv_2':'bg_yun','nv_401':'bg_dong',})[((nt_0=(nv_type),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || ''))};function nv_getCouponTypeText(nv_couponLable,nv_couponUserLable){if (nv_couponUserLable == '15')return('大促神券');;if (nv_couponUserLable == '17')return('平台补贴券');;var nv_couponWord = ({'nv_1':'东券','nv_2':'京券','nv_3':'店铺东券','nv_4':'店铺京券','nv_5':'全品类东券','nv_6':'全品类京券','nv_7':'跨品类东券','nv_8':'跨品类京券','nv_401':'限品类东券',})[((nt_1=(nv_couponLable),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] || '';return(nv_couponWord)};function nv_getStatusCls(nv_status,nv_coudanType){if (nv_status == '2'){return(({'nv_1':'bg_white','nv_2':'bg_white',})[((nt_2=(nv_coudanType + ''),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] || 'disabled')};return(({'nv_1':'','nv_2':'disabled','nv_3':'','nv_4':'disabled',})[((nt_3=(nv_status),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))] || '')};function nv_getStatusText(nv_status,nv_coudanType){if (nv_status == '2'){return(({'nv_1':'去凑单','nv_2':'更多商品',})[((nt_4=(nv_coudanType + ''),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))] || '已领取')};return((({'nv_1':'领取','nv_2':'已领取','nv_3':'领取中','nv_4':'已抢光',})[((nt_5=(nv_status),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] || ''))};nv_module.nv_exports = ({nv_getCouponCls:nv_getCouponCls,nv_getCouponTypeText:nv_getCouponTypeText,nv_getStatusCls:nv_getStatusCls,nv_getStatusText:nv_getStatusText,});return nv_module.nv_exports;}

f_['./pages/cart_subpackage/switch-price/index.wxml']={};
f_['./pages/cart_subpackage/switch-price/index.wxml']['utils'] =f_['./pages/cart/pack_jd/common/wxs/index.wxs'] || nv_require("p_./pages/cart/pack_jd/common/wxs/index.wxs");
f_['./pages/cart_subpackage/switch-price/index.wxml']['utils']();

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx63();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/cart/pack_jd/common/checkbox/index.wxss'))__COMMON_STYLESHEETS__['./pages/cart/pack_jd/common/checkbox/index.wxss']=[".",[1],"checkbox{-webkit-flex:0 0 auto;flex:0 0 auto;width:",[0,100],";height:",[0,62],";background-image:url(https://img12.360buyimg.com/img/s62x62_jfs/t1/134693/14/1557/3473/5eda118bE2bd3fcf3/a10b8181fb8e0d60.png);background-size:",[0,62],";background-position:",[0,25],";background-repeat:no-repeat;background-color:#fff}\n.",[1],"checkbox.",[1],"checked{background-image:url(https://img12.360buyimg.com/img/s62x62_jfs/t1/134834/4/1506/3702/5eda118bEce7929d7/74155aea97e2f59d.png)}\n.",[1],"checkbox.",[1],"disabled{background-image:url(https://img12.360buyimg.com/img/s62x62_jfs/t1/115828/35/9694/3287/5ede1a3bE39a9fbc9/104e9b0942179880.png)}\n.",[1],"checkbox.",[1],"yuyue{background-image:url(https://img11.360buyimg.com/jdphoto/s50x28_jfs/t1/63057/24/3394/1683/5d19732eE74d03cba/3b2443e6cab7ec47.png);background-size:",[0,50]," ",[0,28],";background-position:",[0,36],"}\n.",[1],"checkbox.",[1],"yushou{background-image:url(https://img12.360buyimg.com/img/s48x26_jfs/t1/131687/9/7002/1416/5f3671b2E41e917c5/30eb6038624f91a7.png);background-size:",[0,48]," ",[0,26],";background-position:",[0,36],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/cart/pack_jd/common/modal/modal.wxss'))__COMMON_STYLESHEETS__['./pages/cart/pack_jd/common/modal/modal.wxss']=[".",[1],"xmodal_mask{position:fixed;z-index:2000;top:0;right:0;left:0;bottom:0;background:rgba(0,0,0,.6)}\n.",[1],"xmodal_content{position:fixed;z-index:5000;width:80%;max-width:300px;top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);background-color:#fff;text-align:center;border-radius:",[0,20],";overflow:hidden}\n.",[1],"xmodal_hd{padding:0}\n.",[1],"xmodal_title{font-weight:400;font-size:",[0,32],";padding:",[0,20],";color:#333;position:relative}\n.",[1],"xmodal_title:before{content:\x22\x22;position:absolute;z-index:1;pointer-events:none;background-color:#e5e5e5;height:",[0,2],";left:0;right:0;bottom:0}\n.",[1],"xmodal_sub_title{color:#999;display:block;font-size:",[0,24],"}\n.",[1],"xmodal_bd{padding:0 1.6em .8em;min-height:",[0,80],";font-size:",[0,32],";word-wrap:break-word;word-break:break-all;color:#333}\n.",[1],"xmodal_bd .",[1],"line{display:block;margin-bottom:4px}\n.",[1],"xmodal_bd_item{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;text-align:left;color:#333;height:",[0,50],";line-height:",[0,50],";margin:",[0,30],"}\n.",[1],"xmodal_bd_item .",[1],"summary{font-size:",[0,24],";line-height:",[0,40],"}\n.",[1],"xmodal_bd_item .",[1],"summary .",[1],"price{display:inline-block;color:#f2270c}\n.",[1],"xmodal_bd_item .",[1],"checkbox{position:relative;margin-left:",[0,-80],"}\n.",[1],"xmodal_ft{position:relative;display:-webkit-flex;display:flex;line-height:",[0,96],";padding:0 ",[0,20]," ",[0,30],";font-size:",[0,36],"}\n.",[1],"xmodal_ft:after{display:none}\n.",[1],"xmodal_btn{display:block;position:relative;-webkit-flex:1;flex:1;height:",[0,60],";line-height:",[0,60],";margin:0 ",[0,10],";font-size:",[0,28],";text-decoration:none;color:#333;background:#fff;box-shadow:0 ",[0,6]," 12px 0 rgba(0,0,0,.05);border-radius:",[0,40],";-webkit-tap-highlight-color:rgba(0,0,0,0)}\n.",[1],"xmodal_btn:active{background-color:#eee}\n.",[1],"xmodal_btn:after,.",[1],"xmodal_btn:first-child:after{display:none}\n.",[1],"xmodal_btn.",[1],"default{border:",[0,2]," solid #ccc;color:#333!important;box-shadow:0 ",[0,6]," ",[0,12]," 0 rgba(0,0,0,.05)}\n.",[1],"xmodal_btn.",[1],"primary{color:#fff!important;background-image:linear-gradient(135deg,#f2140c,#f2270c 70%,#f24d0c);box-shadow:0 ",[0,6]," ",[0,12]," 0 rgba(255,65,66,.2)}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/cart/pack_jd/common/popup/popup.wxss'))__COMMON_STYLESHEETS__['./pages/cart/pack_jd/common/popup/popup.wxss']=[".",[1],"popup{color:#262626;font-size:",[0,26],"}\n.",[1],"popup__mask{position:fixed;top:100%;bottom:0;left:0;right:0;z-index:1010;opacity:0;transition:opacity .25s;background-color:rgba(0,0,0,.3);overflow:hidden}\n.",[1],"popup__wrap{z-index:1020;position:fixed;bottom:0;width:100%;background-color:#fff;transform:translate3d(0,80vh,0);-moz-transform:translate3d(0,80vh,0);-webkit-transform:translate3d(0,80vh,0);-o-transform:translate3d(0,80vh,0);transition:-webkit-transform .2s cubic-bezier(0,0,.25,1);transition:transform .2s cubic-bezier(0,0,.25,1);transition:transform .2s cubic-bezier(0,0,.25,1),-webkit-transform .2s cubic-bezier(0,0,.25,1);-moz-transition:transform .2s cubic-bezier(0,0,.25,1);-webkit-transition:transform .2s cubic-bezier(0,0,.25,1);-o-transition:transform .2s cubic-bezier(0,0,.25,1);padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"popup__head,.",[1],"popup__wrap{border-radius:",[0,24]," ",[0,24]," 0 0}\n.",[1],"popup__head{position:relative;display:-webkit-flex;display:flex;font-size:",[0,36],";min-height:",[0,96],"}\n.",[1],"popup__head_title{-webkit-flex:1;flex:1;font-weight:700;line-height:",[0,96],";text-align:center;text-indent:",[0,76],"}\n.",[1],"popup__head_close{-webkit-flex:0 0 auto;flex:0 0 auto;width:",[0,76],";background-image:url(https://img12.360buyimg.com/img/s40x40_jfs/t1/124813/2/4149/990/5ed8d641E9b4a89d1/b8a95a5d1b039e34.png);background-repeat:no-repeat;background-size:",[0,40]," ",[0,40],";background-position:0}\n.",[1],"popup__body{position:relative;max-height:60vh;min-height:35vh;padding-bottom:",[0,20],";overflow:scroll;-webkit-overflow-scrolling:touch}\n.",[1],"popup__body::-webkit-scrollbar{display:none}\n.",[1],"popup.",[1],"show .",[1],"popup__mask{top:0;opacity:1}\n.",[1],"popup.",[1],"show .",[1],"popup__wrap{-webkit-transform:translateZ(0);transform:translateZ(0)}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/cart/pack_jd/common/style/member-price.wxss'))__COMMON_STYLESHEETS__['./pages/cart/pack_jd/common/style/member-price.wxss']=[".",[1],"plus_price{color:#1c4b8c!important}\n.",[1],"sams_price{color:#3981e5!important}\n.",[1],"exclusive_price,.",[1],"fans_price{color:#f0af3d!important}\n.",[1],"newer_price{color:#00d599!important}\n.",[1],"student_price{color:#60d29d!important}\n.",[1],"family_price{color:#333!important}\n.",[1],"lv1_price,.",[1],"lv2_price,.",[1],"lv3_price,.",[1],"lv4_price,.",[1],"lv5_price{color:#b69759!important}\n.",[1],"reunion_price{color:#ee7933!important}\n.",[1],"company_price{color:#b69759!important}\n.",[1],"company_newer_price{color:#4965f2!important}\n.",[1],"price_icon{margin-left:",[0,10],";display:inline-block}\n.",[1],"switch_popup_icon{color:#004799;font-family:JDZH-Regular}\n.",[1],"label{width:",[0,82],";height:",[0,28],";position:relative;vertical-align:middle;margin:",[0,-6]," 0 0 ",[0,4],";display:inline-block!important}\n",];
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/cart_subpackage/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/cart_subpackage/');