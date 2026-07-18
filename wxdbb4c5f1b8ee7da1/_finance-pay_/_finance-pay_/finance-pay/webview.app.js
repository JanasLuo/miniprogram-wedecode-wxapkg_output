var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50 || [];
function gz$gwx50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_1)return __WXML_GLOBAL__.ops_cached.$gwx50_1
__WXML_GLOBAL__.ops_cached.$gwx50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'suspend-menu'])
Z(z[0])
Z([3,'suspend-menu-mask'])
Z([3,'suspend-menu-box'])
Z([[7],[3,'title']])
Z([3,'suspend-title'])
Z([a,[[7],[3,'title']]])
Z([3,'hideSuspend'])
Z([3,'suspend-title-close'])
Z([3,'suspend-title-border'])
Z([3,'info'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_1);return __WXML_GLOBAL__.ops_cached.$gwx50_1
}
__WXML_GLOBAL__.ops_set.$gwx50=z;
__WXML_GLOBAL__.ops_init.$gwx50=true;
var nv_require=function(){var nnm={"p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']={};
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools'] =f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools']();

f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']={};
f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools'] =f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools']();

f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] = nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_getBankIcon:(function (nv_bank){nv_bank=undefined===nv_bank?({}):nv_bank;var nv_icon = nv_bank.nv_icon || ({});return((nv_bank && +nv_bank.nv_status === 1 ? nv_icon.nv_disable:nv_icon.nv_enable) || '')}),nv_getBottomLabels:(function (nv_labels){nv_labels=undefined===nv_labels?[]:nv_labels;return(nv_labels.nv_slice(0,3) || [])}),nv_cardSelected:(function (nv_selectedBankIndex,nv_bankIndex){return(Number)(nv_selectedBankIndex) === Number(nv_bankIndex)}),nv_compareFee:(function (nv_fee1,nv_fee2){return(Number)(nv_fee1 || 0) > Number(nv_fee2 || 0)}),});return nv_module.nv_exports;}

var x=['./finance-pay/pages/cashier/components/suspend-menu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
_(xC,oD)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',5,e,s,gg)
var oH=_n('text')
var cI=_oz(z,6,e,s,gg)
_(oH,cI)
_(hG,oH)
var oJ=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
_(hG,oJ)
var lK=_n('view')
_rz(z,lK,'class',9,e,s,gg)
_(hG,lK)
_(cF,hG)
}
var aL=_n('slot')
_rz(z,aL,'name',10,e,s,gg)
_(fE,aL)
cF.wxXCkey=1
_(xC,fE)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = [$gwx50, './finance-pay/pages/cashier/components/suspend-menu/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = $gwx50( './finance-pay/pages/cashier/components/suspend-menu/index.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./finance-pay/app.wxss"})();;__wxAppCode__['finance-pay/pages/cashier/components/suspend-menu/index.wxss'] = setCssToHead([".",[1],"suspend-menu{height:100%;left:0;position:fixed;top:0;-webkit-user-select:none;user-select:none;width:100%;z-index:99}\n.",[1],"suspend-menu-enter-active{-webkit-animation:fade-in .2s ease-in-out both;animation:fade-in .2s ease-in-out both}\n.",[1],"suspend-menu-leave-active{-webkit-animation:fade-out .2s both;animation:fade-out .2s both}\n.",[1],"suspend-menu-leave-active .",[1],"suspend-menu-box{-webkit-animation:slide-leave .2s ease-out both;animation:slide-leave .2s ease-out both}\n.",[1],"suspend-menu-mask{background-color:rgba(0,0,0,.6);height:100%;left:0;position:absolute;top:0;width:100%;z-index:99}\n.",[1],"suspend-menu-box{-webkit-animation:slide-enter .2s ease-out both;animation:slide-enter .2s ease-out both;background-color:#fff;border-radius:",[0,18]," ",[0,18]," 0 0;bottom:0;box-shadow:-1px 0 3px rgba(0,0,0,.2);left:0;position:absolute;width:100%;z-index:100}\n.",[1],"suspend-title{color:rgba(0,0,0,.9);font-size:",[0,36],";font-weight:700;padding:",[0,44]," 0;position:relative;text-align:center}\n.",[1],"suspend-title-border{background-color:rgba(0,0,0,.06);bottom:0;height:1px;left:0;position:absolute;-webkit-transform:scaleY(.5);transform:scaleY(.5);width:100%}\n.",[1],"suspend-title-close{background:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGwAAABsBAMAAAB9SEr+AAAAFVBMVEUAAADAwMC/v7/AwMDBwcHDw8O/v7/qjJfvAAAABnRSTlMAEMyiZy9pTIiaAAABMUlEQVRYw+2YOQ7CUAwFQYIewQlo6GmoaegpOAFIvv8RgGoUWfrRmzKKS/s5E2Xx8jerrbYwez2M5lR1bbJ5za3qfRhnbS9Vn6lrXz87j9OOf81z4tpVdVyHVd1bWsM1WEvbV8N1GDfJIwE3gn2aF9wAdp5zDy/b/RGMQAYjEsEIZTBi0RUJZjCiEYxwBiMewRBkMBQRDEkGQxPBEGUwVBEMWQZDF8EQZjCUEQxpBkMbwRBnMNQRDBywCAcswgGLcMACHDCBAxbggAU4YCJN3qR8JPYFyNdtPy75KdsfR/6mtijIEmQLniyvtpjL1mEblWyLtgnLlm8HDDnO2OFJjmp2MJRjqB165YhtB3q5PthlRa5GchGza59cMuVKKxdoua7LwwF3FCEPPuQxy2qrLcu+/rJlMgGtD0UAAAAASUVORK5CYII\x3d\x22) no-repeat 50%;background-size:",[0,36]," ",[0,36],";height:",[0,44],";position:absolute;right:",[0,48],";top:",[0,48],";width:",[0,44],"}\n",],undefined,{path:"./finance-pay/pages/cashier/components/suspend-menu/index.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/finance-pay/');