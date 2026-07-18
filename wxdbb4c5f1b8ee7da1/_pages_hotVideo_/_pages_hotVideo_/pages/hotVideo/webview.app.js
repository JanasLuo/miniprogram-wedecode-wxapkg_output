var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41 || [];
__WXML_GLOBAL__.ops_set.$gwx41=z;
__WXML_GLOBAL__.ops_init.$gwx41=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx41();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/hotVideo/components/commentReply/_comment-reply.wxss'))__COMMON_STYLESHEETS__['./pages/hotVideo/components/commentReply/_comment-reply.wxss']=[".",[1],"reply-item{background:#fff;padding:",[0,30]," 0 0 ",[0,30],"}\n.",[1],"reply-item .",[1],"head-img{border:",[0,1]," solid rgba(42,42,42,.05);border-radius:50%;display:block;float:left;height:",[0,60],";margin-left:",[0,2],";margin-top:",[0,5],";width:",[0,60],"}\n.",[1],"reply-item .",[1],"main{border-bottom:",[0,1]," solid #e6e6e6;margin-left:",[0,90],";padding-bottom:",[0,31],";padding-right:",[0,30],"}\n.",[1],"reply-item .",[1],"pro-score{color:#ffb400;float:right;font-size:",[0,40],";margin-top:",[0,6],"}\n.",[1],"reply-item .",[1],"pro-score::after{content:\x22分\x22;font-size:",[0,24],"}\n.",[1],"reply-item .",[1],"top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,70],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"reply-item .",[1],"top .",[1],"left{-webkit-flex:5;flex:5}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,24],";-webkit-justify-content:flex-start;justify-content:flex-start;margin-right:",[0,60],"}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"nickname{color:#666;font-family:PingFangSC-Medium;font-weight:500;max-width:",[0,350],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"icon{height:",[0,28],";margin-left:",[0,10],";width:",[0,62],"}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"tag{border:",[0,1]," solid #ffb341;border-radius:",[0,4],";color:#ffb341;font-size:",[0,18],";margin-left:",[0,10],";padding:0 ",[0,2],"}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"tag.",[1],"buy{border-color:#44aef6;color:#44aef6}\n.",[1],"reply-item .",[1],"top .",[1],"right{-webkit-flex:1;flex:1;height:100%;-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"reply-item .",[1],"top .",[1],"right,.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:relative}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve{border:none;border-radius:",[0,26],";color:#999;-webkit-flex-direction:row;flex-direction:row;font-family:PingFangSC-Regular;font-size:",[0,22],";letter-spacing:0;padding:",[0,8]," ",[0,20],"}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve::after{border:",[0,2]," solid #ccc;border-radius:",[0,52],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve-img{height:",[0,24],";margin-right:",[0,10],";position:relative;width:",[0,24],"}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve.",[1],"approved{color:#ef4238}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve.",[1],"approved .",[1],"animation-icon{-webkit-animation:approve-keyframes .6s ease-out;animation:approve-keyframes .6s ease-out}\n.",[1],"reply-item .",[1],"content{color:#333;font-size:",[0,30],";line-height:1.4;margin-right:",[0,8],";margin-top:",[0,10],";text-align:left}\n.",[1],"reply-item .",[1],"reply-info{background:#fff;color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,32],";margin-top:",[0,14],";text-align:left}\n.",[1],"reply-item .",[1],"reply-info .",[1],"name{color:#5a7cab}\n.",[1],"reply-item .",[1],"reply-info .",[1],"content{color:#999;font-size:",[0,30],";line-height:",[0,42],"}\n.",[1],"reply-item .",[1],"arrow-ent{background:#eff0f2;cursor:pointer;display:inline-block;height:",[0,22],";margin-bottom:",[0,-20],";margin-left:",[0,20],";-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,22],"}\n.",[1],"reply-item .",[1],"footer{-webkit-align-items:center;align-items:center;color:#999;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,22],";-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,18],"}\n.",[1],"reply-item .",[1],"footer-left{overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"reply-item .",[1],"footer-left .",[1],"attribution{margin-left:",[0,8],"}\n.",[1],"reply-item .",[1],"footer .",[1],"right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-end;justify-content:flex-end;position:relative}\n.",[1],"reply-item .",[1],"footer .",[1],"right .",[1],"omit{display:block;height:",[0,26],";margin-right:",[0,-10],";padding:",[0,10],";position:relative;width:",[0,26],"}\n.",[1],"reply-item .",[1],"footer .",[1],"arrow{height:",[0,14],";right:",[0,34],";-webkit-transform:rotate(45deg);transform:rotate(45deg);width:",[0,14],"}\n.",[1],"reply-item .",[1],"footer .",[1],"arrow,.",[1],"reply-item .",[1],"footer .",[1],"operate{background-color:#585b61;bottom:0;margin:auto;position:absolute;top:0}\n.",[1],"reply-item .",[1],"footer .",[1],"operate{-webkit-align-items:center;align-items:center;border-radius:",[0,4],";color:#fff;-webkit-flex-direction:row;flex-direction:row;float:left;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,66],";line-height:",[0,66],";right:",[0,39],";z-index:18}\n.",[1],"reply-item .",[1],"footer .",[1],"operate .",[1],"share{height:100%;line-height:",[0,66],";text-align:center;width:",[0,111],"}\n.",[1],"reply-item .",[1],"footer .",[1],"operate .",[1],"line{background-color:grey;height:",[0,46],";width:",[0,2],"}\n.",[1],"m-hide{display:none}\n.",[1],"m-flex{display:-webkit-flex;display:flex}\n.",[1],"btn-delete{background-image:url(https://s0.pipi.cn/wxapp/images/btn-delete-red.png);background-size:cover;height:",[0,32],";margin-right:",[0,12],";width:",[0,26],"}\n@-webkit-keyframes approve-keyframes{0%{-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n60%{-webkit-transform:rotate(-30deg);transform:rotate(-30deg);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n100%{opacity:1;-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n}@keyframes approve-keyframes{0%{-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n60%{-webkit-transform:rotate(-30deg);transform:rotate(-30deg);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n100%{opacity:1;-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n}.",[1],"comment .",[1],"main .",[1],"footer .",[1],"right{padding-top:",[0,2],"!important}\n",];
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
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/hotVideo/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/hotVideo/');