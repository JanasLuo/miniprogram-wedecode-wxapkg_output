var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./publicPackage/pages/select-city/index.wxss'))__COMMON_STYLESHEETS__['./publicPackage/pages/select-city/index.wxss']=[[2,"./publicPackage/pages/select-province/index.wxss"],".",[1],"series-city{top:",[0,0],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./publicPackage/pages/select-province/index.wxss'))__COMMON_STYLESHEETS__['./publicPackage/pages/select-province/index.wxss']=[".",[1],"vehicle-model-info{background-color:#fff;border-bottom:",[0,20]," solid #f7f7f7;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,200],";width:100%}\n.",[1],"vehicle-model-logo{margin:",[0,30],";width:",[0,184],"}\n.",[1],"vehicle-model-info2{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"vehicle-model-name{font-size:",[0,30],";height:",[0,76],";line-height:",[0,38],";margin-top:",[0,38],"}\n.",[1],"vehicle-price-info{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-top:",[0,8],"}\n.",[1],"vehicle-model-price-label{color:#999;font-size:",[0,24],";margin-bottom:",[0,30],";vertical-align:bottom}\n.",[1],"vehicle-model-price{color:#f9712c;font-size:",[0,30],";line-height:",[0,30],";margin-left:",[0,4],";vertical-align:bottom}\n.",[1],"vehicle-model-change-button{border-left:",[0,1]," solid #e6ebf5;color:#2873ff;display:block;font-size:",[0,24],";height:",[0,24],";line-height:",[0,24],";margin-top:",[0,88],";text-align:center;width:100%}\n.",[1],"select-dealer-wrap{display:block}\n.",[1],"private-info{background-color:#fff}\n.",[1],"private-info__item{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid #e5e5e5;display:-webkit-flex;display:flex;height:",[0,88],";margin-left:",[0,30],";margin-right:",[0,30],";position:relative}\n.",[1],"private-info__item:last-child{border-bottom:none}\n.",[1],"private-info__title{color:#111e36;font-size:",[0,32],";margin-right:",[0,10],";width:",[0,170],"}\n.",[1],"private-info__input{color:#666;-webkit-flex:1;flex:1;font-size:",[0,32],";margin-right:",[0,64],";text-overflow:ellipsis}\n.",[1],"input-placeholder{color:#b2b2b2}\n.",[1],"private-info__icon{height:",[0,28],";position:absolute;right:",[0,0],";top:",[0,34],";width:",[0,28],"}\n.",[1],"select-dealer{background-color:#fff}\n.",[1],"title-bar__dealer{border-bottom:",[0,1]," solid #ebebec;height:",[0,88],";padding-left:",[0,30],";padding-top:",[0,26],"}\n.",[1],"title-bar__title__dealer{color:#111e36;font-size:",[0,32],"}\n.",[1],"select-dealer__item{display:block;margin-left:",[0,30],";padding:",[0,30]," 0;position:relative}\n.",[1],"select-dealer__item:last-child{border-bottom:none}\n.",[1],"select-dealer__checkbox{height:",[0,48],";left:0;position:absolute;top:",[0,86],";width:",[0,48],"}\n.",[1],"select-dealer__title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,30]," 0 ",[0,72],"}\n.",[1],"select-dealer__name{color:#111e36;-webkit-flex:1;flex:1;font-size:",[0,34],";line-height:",[0,50],";margin-left:",[0,14],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,350],"}\n.",[1],"select-dealer__badge{display:-webkit-flex;display:flex}\n.",[1],"select-dealer__area,.",[1],"select-dealer__distance{background-color:#c3c3c3;border-radius:",[0,4],";color:#fff;font-size:",[0,24],";line-height:",[0,28],";padding:0 4px}\n.",[1],"select-dealer__distance{background-color:#2873ff;margin-left:",[0,8],"}\n.",[1],"select-dealer__type{background-color:#2873ff;border-radius:",[0,4],";color:#fff;font-size:",[0,24],";line-height:",[0,28],";padding:0 4px}\n.",[1],"select-dealer__price{color:#f60;display:-webkit-flex;display:flex;font-size:",[0,30],";line-height:",[0,50],";padding:",[0,14]," 0 0 ",[0,72],"}\n.",[1],"select-dealer__unit{font-size:",[0,22],"}\n.",[1],"select-dealer__address{color:#797979;font-size:",[0,26],";line-height:",[0,40],";overflow:hidden;padding:",[0,14]," ",[0,30]," 0 ",[0,72],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"protection-statement{color:#666;font-size:",[0,26],";line-height:",[0,46],";padding:",[0,30]," 0;text-align:center}\n.",[1],"protection-statement__detail{color:#2873ff;display:inline-block}\n.",[1],"select-dealer-submit{box-sizing:border-box;padding:",[0,30]," ",[0,30]," 0;width:100%}\n.",[1],"select-dealer-tips{color:#b2b2b2;font-size:",[0,24],";line-height:",[0,64],";padding-left:",[0,30],";text-align:center}\n.",[1],"series-city,.",[1],"series-list{-webkit-overflow-scrolling:touch;background-color:#fff;bottom:",[0,0],";left:0;overflow-y:auto;position:absolute;top:",[0,100],";width:100%;z-index:2}\n.",[1],"city__item,.",[1],"series__item{border-bottom:",[0,1]," solid #e6ebf5;color:#111e36;font-size:",[0,32],";line-height:",[0,46],";margin-left:",[0,30],";padding:",[0,22]," ",[0,60]," ",[0,22]," 0;position:relative}\n.",[1],"series__item__icon{height:",[0,28],";position:absolute;right:",[0,30],";top:",[0,34],";width:",[0,28],"}\n.",[1],"series_item_selected{color:#2878ff}\n.",[1],"province-list{background-color:#fff;bottom:",[0,0],";left:0;position:absolute;top:0;width:100%;z-index:2}\n.",[1],"province__item__into{background:#f8f8f8;color:#111e36;font-size:",[0,26],";line-height:",[0,60],";padding:0 ",[0,30],"}\n.",[1],"province__item__name{border-bottom:",[0,1]," solid #e6ebf5;color:#111e36;font-size:",[0,32],";line-height:",[0,100],";padding:0 ",[0,30],"}\n.",[1],"province__item__name:last-child{border-bottom:none}\n.",[1],"quickjump{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;position:fixed;right:",[0,10],";top:0;width:",[0,80],";z-index:99}\n.",[1],"quickjump__item{color:#7e8da6;font-size:",[0,20],";font-weight:500;height:",[0,32],";line-height:",[0,32],";padding-left:",[0,40],"}\n.",[1],"quickjump__tips{background-color:rgba(0,0,0,.6);color:#fff;font-size:",[0,100],";height:",[0,160],";left:",[0,295],";margin-top:",[0,-130],";position:fixed;top:50%;width:",[0,160],"}\n.",[1],"item_nobor{border-bottom:none}\n.",[1],"title-bar__leftbord .",[1],"leftbord{background:#2873ff;float:left;height:",[0,28],";margin-right:",[0,10],";margin-top:",[0,2],";width:",[0,6],"}\n.",[1],"series_item_iconselect{height:",[0,22.4],";width:",[0,28],"}\n.",[1],"search-bar{background:#fff;border-top:",[0,2]," solid #f8f8f8;height:",[0,100],";padding:",[0,22]," ",[0,30],";top:0}\n.",[1],"search-bar,.",[1],"search-bar__input{box-sizing:border-box;width:100%}\n.",[1],"search-bar__input{background-color:#f8f8f8;border-radius:",[0,8],";height:",[0,56],";padding:0 ",[0,36]," 0 ",[0,30],"}\n.",[1],"search-bar__text{color:#999;font-size:",[0,24],";margin-left:",[0,10],"}\n.",[1],"icon--medium{height:",[0,24],";width:",[0,24],"}\n.",[1],"search-box{background:#fff;border-top:",[0,2]," solid #f8f8f8;height:",[0,100],"}\n.",[1],"search-box__action{-webkit-align-items:center;align-items:center;background-color:#f8f8f8;border-radius:",[0,8],";display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:",[0,56],";margin:",[0,0]," ",[0,30],";padding-left:",[0,16],"}\n.",[1],"search-box__input{background-color:#f8f8f8;color:#000;font-size:",[0,26],";margin:0 ",[0,10],";width:",[0,600],"}\n.",[1],"search-box__clear{height:100%;padding:0 ",[0,16],"}\n.",[1],"search-box__submit{color:#666;font-size:",[0,28],";height:",[0,56],";padding:0 ",[0,20],"}\n.",[1],"search-list{background-color:#fff;height:100%}\n.",[1],"search-list,.",[1],"search-list__item{border-bottom:",[0,1]," solid #e6ebf5}\n.",[1],"search-list__item{color:#666;font-size:",[0,28],";line-height:",[0,88],";margin-left:",[0,30],";overflow:hidden;padding:0 ",[0,36],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"search-list__item__match{color:#e64340}\n.",[1],"search-result{height:100%}\n.",[1],"search-result__title-bar{border-bottom:",[0,1]," solid #e5e5e5;height:",[0,68],";margin-bottom:",[0,16],"}\n.",[1],"search-result__title-bar__title{display:-webkit-flex;display:flex;font-size:",[0,28],"}\n.",[1],"search-result__title-bar__number{color:#f60;margin:0 ",[0,6],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./publicPackage/style/alphabet.wxss'))__COMMON_STYLESHEETS__['./publicPackage/style/alphabet.wxss']=[".",[1],"wx-flex{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"wx-flex__item{-webkit-flex:1;flex:1}\n.",[1],"anchor-bar__wrp{bottom:0;color:#7e8da6;position:fixed;right:0;top:0;width:",[0,50],";z-index:500}\n.",[1],"anchor-item{font-size:0;position:relative;text-align:center}\n.",[1],"anchor-item__inner{border-radius:50%;display:inline-block;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin:",[0,2]," auto;width:",[0,30],"}\n.",[1],"tapped .",[1],"anchor-item__pop{display:block}\n.",[1],"anchor-item__pop{background-color:#c9c9c9;border-radius:50%;color:#fff;display:none;font-size:",[0,64],";height:",[0,100],";line-height:",[0,100],";right:",[0,80],";width:",[0,100],"}\n.",[1],"anchor-item__pop,.",[1],"anchor-item__pop:after{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"anchor-item__pop:after{border:",[0,40]," solid transparent;border-left-color:#c9c9c9;content:\x22\x22;display:block;height:0;left:",[0,80],";width:0}\n.",[1],"anchor-item.",[1],"selected .",[1],"anchor-item__inner{background-color:#3c78ff;color:#fff}\n",];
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
setCssToHead(["[is\x3d\x22activity-package/miniprogram_npm/@vant/weapp/icon/index\x22]{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n[is\x3d\x22activity-package/miniprogram_npm/@vant/weapp/loading/index\x22]{font-size:0;line-height:1}\n[is\x3d\x22cyq/lib/ui/icon/index\x22]{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n[is\x3d\x22cyq/lib/ui/loading/index\x22]{font-size:0;line-height:1}\n",])();setCssToHead([],undefined,{path:"./publicPackage/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/publicPackage/');