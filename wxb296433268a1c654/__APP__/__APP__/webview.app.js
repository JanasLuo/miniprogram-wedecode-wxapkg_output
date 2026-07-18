var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __pageFrameStartTime__=Date.now();var __webviewId__;var __wxAppCode__=__wxAppCode__||{};var __mainPageFrameReady__=__globalThis.__mainPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx || [];
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead([])();setCssToHead(["::after,::before{--tw-content:\x22\x22}\n:after,:before,wx-text,wx-view{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: ;border:0 solid;box-sizing:border-box}\n::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }\n.",[1],"visible{visibility:visible}\n.",[1],"fixed{position:fixed}\n.",[1],"absolute{position:absolute}\n.",[1],"relative{position:relative}\n.",[1],"sticky{position:-webkit-sticky;position:sticky}\n.",[1],"bottom-0{bottom:0}\n.",[1],"bottom-10{bottom:10px}\n.",[1],"left-1s2{left:50%}\n.",[1],"left-10{left:10px}\n.",[1],"right-10{right:10px}\n.",[1],"right-12{right:12px}\n.",[1],"right-15{right:15px}\n.",[1],"top-0{top:0}\n.",[1],"top-10{top:10px}\n.",[1],"top-12{top:12px}\n.",[1],"top-14{top:14px}\n.",[1],"top-24{top:24px}\n.",[1],"top-64{top:64px}\n.",[1],"z-10{z-index:10}\n.",[1],"z-30{z-index:30}\n.",[1],"z-50{z-index:50}\n.",[1],"mx-1{margin-left:1px;margin-right:1px}\n.",[1],"mx-10{margin-left:10px;margin-right:10px}\n.",[1],"mx-15{margin-left:15px;margin-right:15px}\n.",[1],"mx-32{margin-left:32px;margin-right:32px}\n.",[1],"mx-48{margin-left:48px;margin-right:48px}\n.",[1],"mx-auto{margin-left:auto;margin-right:auto}\n.",[1],"my-12{margin-top:12px}\n.",[1],"mb-12,.",[1],"my-12{margin-bottom:12px}\n.",[1],"mb-15{margin-bottom:15px}\n.",[1],"mb-7{margin-bottom:7px}\n.",[1],"ml-12{margin-left:12px}\n.",[1],"ml-15{margin-left:15px}\n.",[1],"ml-16{margin-left:16px}\n.",[1],"ml-2{margin-left:2px}\n.",[1],"ml-3{margin-left:3px}\n.",[1],"ml-5{margin-left:5px}\n.",[1],"ml-6{margin-left:6px}\n.",[1],"ml-8{margin-left:8px}\n.",[1],"ml-_2px_{margin-left:2px}\n.",[1],"ml-_8px_{margin-left:8px}\n.",[1],"ml-auto{margin-left:auto}\n.",[1],"mr-10{margin-right:10px}\n.",[1],"mr-12{margin-right:12px}\n.",[1],"mr-15{margin-right:15px}\n.",[1],"mr-16{margin-right:16px}\n.",[1],"mr-2{margin-right:2px}\n.",[1],"mr-4{margin-right:4px}\n.",[1],"mr-6{margin-right:6px}\n.",[1],"mt-10{margin-top:10px}\n.",[1],"mt-106{margin-top:106px}\n.",[1],"mt-112{margin-top:112px}\n.",[1],"mt-12{margin-top:12px}\n.",[1],"mt-15{margin-top:15px}\n.",[1],"mt-16{margin-top:16px}\n.",[1],"mt-18{margin-top:18px}\n.",[1],"mt-20{margin-top:20px}\n.",[1],"mt-25{margin-top:25px}\n.",[1],"mt-28{margin-top:28px}\n.",[1],"mt-30{margin-top:30px}\n.",[1],"mt-4{margin-top:4px}\n.",[1],"mt-52{margin-top:52px}\n.",[1],"mt-60{margin-top:60px}\n.",[1],"mt-7{margin-top:7px}\n.",[1],"mt-8{margin-top:8px}\n.",[1],"box-border{box-sizing:border-box}\n.",[1],"block{display:block}\n.",[1],"inline-block{display:inline-block}\n.",[1],"flex{display:-webkit-flex;display:flex}\n.",[1],"hidden{display:none}\n.",[1],"h-1{height:1px}\n.",[1],"h-10{height:10px}\n.",[1],"h-12{height:12px}\n.",[1],"h-120{height:120px}\n.",[1],"h-14{height:14px}\n.",[1],"h-16{height:16px}\n.",[1],"h-160{height:160px}\n.",[1],"h-18{height:18px}\n.",[1],"h-2{height:2px}\n.",[1],"h-20{height:20px}\n.",[1],"h-234{height:234px}\n.",[1],"h-24{height:24px}\n.",[1],"h-25{height:25px}\n.",[1],"h-26{height:26px}\n.",[1],"h-28{height:28px}\n.",[1],"h-30{height:30px}\n.",[1],"h-32{height:32px}\n.",[1],"h-36{height:36px}\n.",[1],"h-38{height:38px}\n.",[1],"h-40{height:40px}\n.",[1],"h-408{height:408px}\n.",[1],"h-44{height:44px}\n.",[1],"h-48{height:48px}\n.",[1],"h-50{height:50px}\n.",[1],"h-519{height:519px}\n.",[1],"h-52{height:52px}\n.",[1],"h-567{height:567px}\n.",[1],"h-63{height:63px}\n.",[1],"h-64{height:64px}\n.",[1],"h-80{height:80px}\n.",[1],"h-812{height:812px}\n.",[1],"h-88{height:88px}\n.",[1],"h-90{height:90px}\n.",[1],"h-_16px_{height:16px}\n.",[1],"h-auto{height:auto}\n.",[1],"h-fit{height:-moz-fit-content;height:-webkit-fit-content;height:fit-content}\n.",[1],"h-full{height:100%}\n.",[1],"min-h-_100vh_{min-height:100vh}\n.",[1],"w-1{width:1px}\n.",[1],"w-1s2{width:50%}\n.",[1],"w-10{width:10px}\n.",[1],"w-108{width:108px}\n.",[1],"w-12{width:12px}\n.",[1],"w-120{width:120px}\n.",[1],"w-14{width:14px}\n.",[1],"w-16{width:16px}\n.",[1],"w-18{width:18px}\n.",[1],"w-20{width:20px}\n.",[1],"w-236{width:236px}\n.",[1],"w-24{width:24px}\n.",[1],"w-30{width:30px}\n.",[1],"w-32{width:32px}\n.",[1],"w-36{width:36px}\n.",[1],"w-50{width:50px}\n.",[1],"w-52{width:52px}\n.",[1],"w-54{width:54px}\n.",[1],"w-58{width:58px}\n.",[1],"w-76{width:76px}\n.",[1],"w-80{width:80px}\n.",[1],"w-88{width:88px}\n.",[1],"w-90{width:90px}\n.",[1],"w-96{width:96px}\n.",[1],"w-_100p_{width:100%}\n.",[1],"w-_16px_{width:16px}\n.",[1],"w-fit{width:-moz-fit-content;width:-webkit-fit-content;width:fit-content}\n.",[1],"w-full{width:100%}\n.",[1],"max-w-full{max-width:100%}\n.",[1],"flex-1{-webkit-flex:1 1 0%;flex:1 1 0%}\n.",[1],"flex-shrink{-webkit-flex-shrink:1;flex-shrink:1}\n.",[1],"shrink-0{-webkit-flex-shrink:0;flex-shrink:0}\n.",[1],"grow{-webkit-flex-grow:1;flex-grow:1}\n.",[1],"-translate-x-1s2{--tw-translate-x:-50%}\n.",[1],"-translate-x-1s2,.",[1],"scale-y-_0d5_{-webkit-transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}\n.",[1],"scale-y-_0d5_{--tw-scale-y:.5}\n.",[1],"transform{-webkit-transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}\n.",[1],"flex-col{-webkit-flex-direction:column;flex-direction:column}\n.",[1],"flex-wrap{-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"flex-nowrap{-webkit-flex-wrap:nowrap;flex-wrap:nowrap}\n.",[1],"items-start{-webkit-align-items:flex-start;align-items:flex-start}\n.",[1],"items-center{-webkit-align-items:center;align-items:center}\n.",[1],"items-baseline{-webkit-align-items:baseline;align-items:baseline}\n.",[1],"justify-center{-webkit-justify-content:center;justify-content:center}\n.",[1],"justify-between{-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"justify-around{-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"gap-16{gap:16px}\n.",[1],"gap-4{gap:4px}\n.",[1],"gap-6{gap:6px}\n.",[1],"gap-8{gap:8px}\n.",[1],"gap-y-17{row-gap:17px}\n.",[1],"overflow-hidden{overflow:hidden}\n.",[1],"overflow-y-scroll{overflow-y:scroll}\n.",[1],"text-ellipsis{text-overflow:ellipsis}\n.",[1],"whitespace-nowrap{white-space:nowrap}\n.",[1],"text-wrap{text-wrap:wrap}\n.",[1],"break-all{word-break:break-all}\n.",[1],"rounded-100{border-radius:100px}\n.",[1],"rounded-16{border-radius:16px}\n.",[1],"rounded-18{border-radius:18px}\n.",[1],"rounded-999{border-radius:999px}\n.",[1],"rounded-full{border-radius:9999px}\n.",[1],"rounded-t-xl{border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],"}\n.",[1],"rounded-tl-4{border-top-left-radius:4px}\n.",[1],"rounded-tr-4{border-top-right-radius:4px}\n.",[1],"border{border-width:1px}\n.",[1],"border-0{border-width:0}\n.",[1],"border-0d5{border-width:.5px}\n.",[1],"border-b-0{border-bottom-width:0}\n.",[1],"border-b-0d5{border-bottom-width:.5px}\n.",[1],"border-solid{border-style:solid}\n.",[1],"border-none{border-style:none}\n.",[1],"border-Separator{border-color:var(--Separator)}\n.",[1],"bg-AlwaysDarkFill4{background-color:var(--AlwaysDarkFill4)}\n.",[1],"bg-AlwaysDarkSeparator{background-color:var(--AlwaysDarkSeparator)}\n.",[1],"bg-AlwaysLightFill3{background-color:var(--AlwaysLightFill3)}\n.",[1],"bg-Background{background-color:var(--Background)}\n.",[1],"bg-Fill1{background-color:var(--Fill1)}\n.",[1],"bg-InvertedFill2{background-color:var(--InvertedFill2)}\n.",[1],"bg-Primary{background-color:var(--Primary)}\n.",[1],"bg-SecondaryBackground{background-color:var(--SecondaryBackground)}\n.",[1],"bg-Separator{background-color:var(--Separator)}\n.",[1],"bg-White{background-color:var(--White)}\n.",[1],"bg-_hFAFAFA_{--tw-bg-opacity:1;background-color:rgb(250 250 250/var(--tw-bg-opacity))}\n.",[1],"p-1{padding:1px}\n.",[1],"px-12{padding-left:12px;padding-right:12px}\n.",[1],"px-15{padding-left:15px;padding-right:15px}\n.",[1],"px-16{padding-left:16px;padding-right:16px}\n.",[1],"px-20{padding-left:20px;padding-right:20px}\n.",[1],"px-32{padding-left:32px;padding-right:32px}\n.",[1],"px-6{padding-left:6px;padding-right:6px}\n.",[1],"py-13{padding-bottom:13px;padding-top:13px}\n.",[1],"py-14{padding-bottom:14px;padding-top:14px}\n.",[1],"py-16{padding-bottom:16px;padding-top:16px}\n.",[1],"py-30{padding-bottom:30px;padding-top:30px}\n.",[1],"py-4{padding-bottom:4px;padding-top:4px}\n.",[1],"py-8{padding-bottom:8px;padding-top:8px}\n.",[1],"pb-100{padding-bottom:100px}\n.",[1],"pb-11{padding-bottom:11px}\n.",[1],"pb-12{padding-bottom:12px}\n.",[1],"pb-120{padding-bottom:120px}\n.",[1],"pb-16{padding-bottom:16px}\n.",[1],"pb-50{padding-bottom:50px}\n.",[1],"pb-52{padding-bottom:52px}\n.",[1],"pb-_8px_{padding-bottom:8px}\n.",[1],"pl-10{padding-left:10px}\n.",[1],"pl-16{padding-left:16px}\n.",[1],"pl-8{padding-left:8px}\n.",[1],"pl-_12px_{padding-left:12px}\n.",[1],"pr-10{padding-right:10px}\n.",[1],"pr-12{padding-right:12px}\n.",[1],"pr-16{padding-right:16px}\n.",[1],"pr-_12px_{padding-right:12px}\n.",[1],"pt-10{padding-top:10px}\n.",[1],"pt-16{padding-top:16px}\n.",[1],"pt-18{padding-top:18px}\n.",[1],"pt-26{padding-top:26px}\n.",[1],"pt-47{padding-top:47px}\n.",[1],"pt-72{padding-top:72px}\n.",[1],"pt-_8px_{padding-top:8px}\n.",[1],"text-center{text-align:center}\n.",[1],"text-T1{font-size:var(--T1)}\n.",[1],"font-Bold{font-weight:var(--Bold)}\n.",[1],"font-Medium{font-weight:var(--Medium)}\n.",[1],"font-Regular{font-weight:var(--Regular)}\n.",[1],"not-italic{font-style:normal}\n.",[1],"leading-H2Label{line-height:var(--H2Label)}\n.",[1],"leading-T2Label{line-height:var(--T2Label)}\n.",[1],"leading-_48px_{line-height:48px}\n.",[1],"text-AlwaysDarkDescription{color:var(--AlwaysDarkDescription)}\n.",[1],"text-AlwaysLightParagraph{color:var(--AlwaysLightParagraph)}\n.",[1],"text-AlwaysWhite{color:var(--AlwaysWhite)}\n.",[1],"text-Description{color:var(--Description)}\n.",[1],"text-Label{color:var(--Label)}\n.",[1],"text-Link{color:var(--Link)}\n.",[1],"text-Primary{color:var(--Primary)}\n.",[1],"text-White{color:var(--White)}\n.",[1],"caret-Primary{caret-color:var(--Primary)}\n.",[1],"opacity-20{opacity:.2}\n.",[1],"opacity-40{opacity:.4}\n.",[1],"opacity-60{opacity:.6}\n.",[1],"blur{--tw-blur:blur(8px);-webkit-filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}\n.",[1],"transition{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,-webkit-backdrop-filter;transition-property:color,background-color,border-color,fill,stroke,opacity,box-shadow,-webkit-text-decoration-color,-webkit-transform,-webkit-filter,-webkit-backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,-webkit-text-decoration-color,-webkit-transform,-webkit-filter,-webkit-backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,-webkit-backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1)}\n.",[1],"ease-in{transition-timing-function:cubic-bezier(.4,0,1,1)}\nbody{--feed-width:calc((100vw - ",[0,15],")/2);--AlwaysLightLabel:#fff;--AlwaysLightSecondaryLabel:hsla(0,0%,100%,.8);--AlwaysLightTertiaryLabel:hsla(0,0%,100%,.6);--AlwaysLightQuaternaryLabel:hsla(0,0%,100%,.3);--AlwaysLightFill:hsla(0,0%,100%,.99);--AlwaysLightSecondaryFill:hsla(0,0%,100%,.2);--AlwaysLightTertiaryFill:hsla(0,0%,100%,.1);--AlwaysDarkFill:rgba(37,37,42,.99);--AlwaysDarkSecondaryFill:rgba(37,37,42,.5);--AlwaysDarkTertiaryFill:rgba(37,37,42,.3);--AlwaysLightSeparator:hsla(0,0%,100%,.07);--AlwaysMaskBg:rgba(0,0,0,.4);--AlwaysLightTitle:hsla(0,0%,100%,.84);--AlwaysLightParagraph:hsla(0,0%,100%,.56);--AlwaysLightDescription:hsla(0,0%,100%,.36);--AlwaysLightDisabled:hsla(0,0%,100%,.21);--AlwaysDarkTitle:rgba(0,0,0,.8);--AlwaysDarkParagraph:rgba(0,0,0,.62);--AlwaysDarkDescription:rgba(0,0,0,.45);--AlwaysDarkDisabled:rgba(0,0,0,.27);--AlwaysLightFill1:hsla(0,0%,100%,.04);--AlwaysLightFill2:hsla(0,0%,100%,.08);--AlwaysLightFill3:hsla(0,0%,100%,.13);--AlwaysLightFill4:hsla(0,0%,100%,.32);--AlwaysLightFill5:hsla(0,0%,100%,.99);--AlwaysDarkFill1:rgba(48,48,52,.05);--AlwaysDarkFill2:rgba(48,48,52,.1);--AlwaysDarkFill3:rgba(48,48,52,.2);--AlwaysDarkFill4:rgba(48,48,52,.35);--AlwaysDarkFill5:rgba(48,48,52,.99);--AlwaysLightSeparator2:hsla(0,0%,100%,.16);--AlwaysDarkSeparator:rgba(0,0,0,.08);--AlwaysDarkSeparator2:rgba(0,0,0,.2);--AlwaysWhite:#fff;--AlwaysBlack:#000;--Background:#fff;--SecondaryBackground:#f5f5f5;--TertiaryBackground:#fff;--GroupedBackground:#f5f5f5;--GroupedSecondaryBackground:#fff;--GroupedTertiaryBackground:#f5f5f5;--ElevatedBackground:#fafafa;--Label:#333;--SecondaryLabel:rgba(51,51,51,.8);--TertiaryLabel:rgba(51,51,51,.6);--QuaternaryLabel:rgba(51,51,51,.3);--Placeholder:rgba(0,0,0,.27);--Link:#133667;--InvertedLabel:#fff;--InvertedSecondaryLabel:hsla(0,0%,100%,.8);--Fill:rgba(0,0,0,.08);--SecondaryFill:rgba(0,0,0,.04);--InvertedFill:rgba(37,37,42,.99);--Separator:rgba(0,0,0,.08);--OpaqueSeparator:#eaeaea;--InvertedSeparator:hsla(0,0%,100%,.1);--Red:#ff2442;--Orange:#ff9635;--Yellow:#ffe900;--Green:#30da6a;--Blue:#3d8af5;--Gray:#99999c;--Black:#000;--White:#fff;--Bg:#fff;--Bg0:#f5f5f5;--Bg0Lighter:#fafafa;--Bg1:#f5f5f5;--Bg2:#fff;--Title:rgba(0,0,0,.8);--Paragraph:rgba(0,0,0,.62);--Description:rgba(0,0,0,.45);--Disabled:rgba(0,0,0,.27);--LinkAccent:#3d8af5;--Fill1:rgba(48,48,52,.05);--Fill2:rgba(48,48,52,.1);--Fill3:rgba(48,48,52,.2);--Fill4:rgba(48,48,52,.5);--Fill5:rgba(48,48,52,.99);--InvertedFill1:hsla(0,0%,100%,.04);--InvertedFill2:hsla(0,0%,100%,.08);--InvertedFill3:hsla(0,0%,100%,.13);--InvertedFill4:hsla(0,0%,100%,.32);--InvertedFill5:hsla(0,0%,100%,.99);--Separator2:rgba(0,0,0,.2);--Primary:#ff2442;--Primary2:#ffedf0;--Warning:#ff7d03;--Warning2:#fff2e6;--Success:#02b940;--Success2:#eaf8ef;--Info:#3d8af5;--Info2:#ecf4fe;--NeutralWhite:#fff;--NeutralBlack:#000;--LightLabelsTitle:rgba(0,0,0,.8);--Display:32px;--H1:24px;--H2:20px;--H3:18px;--T1:16px;--T2:14px;--C1:13px;--T3:12px;--Micro:10px;--DisplayLabel:40px;--DisplayParagraph:52px;--H1Label:30px;--H1Paragraph:38px;--H2Label:24px;--H2Paragraph:32px;--H3Label:22px;--H3Paragraph:28px;--T1Label:20px;--T1Paragraph:26px;--T2Label:18px;--T2Paragraph:22px;--T3Label:16px;--T3Paragraph:20px;--MicroLabel:12px;--MicroParagraph:16px;--Regular:400;--Medium:500;--Semibold:600;--Bold:700}\n.",[1],"B1{line-height:var(--H2Label)}\n.",[1],"B1,.",[1],"B1Loose{font-size:var(--T1);font-weight:var(--Regular)}\n.",[1],"B1Loose{line-height:var(--T1Paragraph)}\n.",[1],"B2{line-height:var(--T1Label)}\n.",[1],"B2,.",[1],"B2Loose{font-size:var(--T2);font-weight:var(--Regular)}\n.",[1],"B2Loose{line-height:var(--T2Paragraph)}\n.",[1],"T1{font-weight:var(--Regular)}\n.",[1],"T1,.",[1],"T1Bold{font-size:var(--H3);line-height:var(--T1Paragraph)}\n.",[1],"T1Bold{font-weight:var(--Semibold)}\n.",[1],"T2{font-weight:var(--Regular)}\n.",[1],"T2,.",[1],"T2Bold{font-size:var(--T1);line-height:var(--H2Label)}\n.",[1],"T2Bold{font-weight:var(--Medium)}\n.",[1],"T3{font-weight:var(--Regular);line-height:var(--T1Label)}\n.",[1],"T3,.",[1],"T3Bold{font-size:var(--T2)}\n.",[1],"T3Bold{font-weight:var(--Medium);line-height:var(--H2Label)}\n.",[1],"C1{font-size:var(--C1);line-height:var(--T3Paragraph)}\n.",[1],"C1,.",[1],"C2{font-weight:var(--Regular)}\n.",[1],"C2{font-size:var(--T3);line-height:var(--T2Label)}\n.",[1],"C3{font-size:var(--Micro);font-weight:var(--Regular);line-height:var(--MicroLabel)}\n.",[1],"H3{font-size:var(--H2);font-weight:var(--Semibold);line-height:var(--H3Paragraph)}\n.",[1],"C3Bold{font-size:var(--Micro);font-weight:var(--Medium);line-height:var(--MicroLabel)}\nbody,wx-text,wx-view{max-width:480PX}\nbody{height:100%;margin:0 auto;width:100%}\nbody:after{background-color:var(--Separator);bottom:0;content:\x22\x22;height:",[0,1],";left:0;position:fixed;width:100%}\nbody{--index-add-to-fav:20}\nwx-image{vertical-align:top}\nbody::after{-webkit-animation:shadow-preload .1s;-webkit-animation-delay:3s;animation:shadow-preload .1s;animation-delay:3s;content:\x22\x22;left:-1000px;position:fixed;top:-1000px}\n@-webkit-keyframes shadow-preload{0%{background-image:url(https://cdn1.dcloud.net.cn/img/shadow-grey.png)}\n100%{background-image:url(https://cdn1.dcloud.net.cn/img/shadow-grey.png)}\n}@keyframes shadow-preload{0%{background-image:url(https://cdn1.dcloud.net.cn/img/shadow-grey.png)}\n100%{background-image:url(https://cdn1.dcloud.net.cn/img/shadow-grey.png)}\n}body{--status-bar-height:25px;--top-window-height:0px;--window-top:0px;--window-bottom:0px;--window-left:0px;--window-right:0px;--window-magin:0px}\n[data-c-h\x3d\x22true\x22]{display:none!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./app.wxss:1:17147)",{path:"./app.wxss"})();;;}var __pageFrameEndTime__=Date.now();__mainPageFrameReady__();