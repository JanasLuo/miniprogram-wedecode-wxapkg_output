var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx93 || [];
__WXML_GLOBAL__.ops_set.$gwx93=z;
__WXML_GLOBAL__.ops_init.$gwx93=true;
var nv_require=function(){var nnm={"p_./powerbank-async/components/uni-swipe-action-item/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./powerbank-async/components/uni-swipe-action-item/index.wxs'] = nv_require("p_./powerbank-async/components/uni-swipe-action-item/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_MIN_DISTANCE = 10;function nv_sizeReady(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();var nv_buttonPositions = nv_JSON.nv_parse(nv_newValue);if (!nv_buttonPositions || !nv_buttonPositions.nv_data || nv_buttonPositions.nv_data.nv_length === 0)return;;nv_state.nv_leftWidth = nv_buttonPositions.nv_data[(0)].nv_width;nv_state.nv_rightWidth = nv_buttonPositions.nv_data[(1)].nv_width;nv_state.nv_threshold = nv_instance.nv_getDataset().nv_threshold;if (nv_buttonPositions.nv_show && nv_buttonPositions.nv_show !== 'none'){nv_openState(nv_buttonPositions.nv_show,nv_instance,nv_ownerInstance);return};if (nv_state.nv_left){nv_openState('none',nv_instance,nv_ownerInstance)};nv_resetTouchStatus(nv_instance)};function nv_touchstart(nv_e,nv_ins){var nv_instance = nv_e.nv_instance;var nv_disabled = nv_instance.nv_getDataset().nv_disabled;var nv_state = nv_instance.nv_getState();nv_disabled = (typeof (nv_disabled) === 'string' ? nv_JSON.nv_parse(nv_disabled):nv_disabled) || false;if (nv_disabled)return;;nv_instance.nv_requestAnimationFrame((function (){nv_instance.nv_removeClass('ani');nv_ins.nv_callMethod('closeSwipe')}));nv_state.nv_x = nv_state.nv_left || 0;nv_stopTouchStart(nv_e,nv_ins)};function nv_touchmove(nv_e,nv_ownerInstance){var nv_instance = nv_e.nv_instance;var nv_disabled = nv_instance.nv_getDataset().nv_disabled;var nv_state = nv_instance.nv_getState();nv_disabled = (typeof (nv_disabled) === 'string' ? nv_JSON.nv_parse(nv_disabled):nv_disabled) || false;if (nv_disabled)return;;nv_stopTouchMove(nv_e);if (nv_state.nv_direction !== 'horizontal'){return};if (nv_e.nv_preventDefault){nv_e.nv_preventDefault()};nv_move(nv_state.nv_x + nv_state.nv_deltaX,nv_instance,nv_ownerInstance)};function nv_touchend(nv_e,nv_ownerInstance){var nv_instance = nv_e.nv_instance;var nv_disabled = nv_instance.nv_getDataset().nv_disabled;var nv_state = nv_instance.nv_getState();nv_disabled = (typeof (nv_disabled) === 'string' ? nv_JSON.nv_parse(nv_disabled):nv_disabled) || false;if (nv_disabled)return;;nv_console.nv_log(nv_JSON.nv_stringify(nv_state));nv_moveDirection(nv_state.nv_left,nv_instance,nv_ownerInstance)};function nv_move(nv_value,nv_instance,nv_ownerInstance){nv_value = nv_value || 0;var nv_state = nv_instance.nv_getState();var nv_leftWidth = nv_state.nv_leftWidth;var nv_rightWidth = nv_state.nv_rightWidth;nv_state.nv_left = nv_range(nv_value,-nv_rightWidth,nv_leftWidth);nv_instance.nv_requestAnimationFrame((function (){nv_instance.nv_setStyle(({nv_transform:'translateX(' + nv_state.nv_left + 'px)','nv_-webkit-transform':'translateX(' + nv_state.nv_left + 'px)',}))}))};function nv_range(nv_num,nv_min,nv_max){return(Math.nv_min(Math.nv_max(nv_num,nv_min),nv_max))};function nv_moveDirection(nv_left,nv_ins,nv_ownerInstance){var nv_state = nv_ins.nv_getState();var nv_threshold = nv_state.nv_threshold;var nv_position = nv_state.nv_position;var nv_isopen = nv_state.nv_isopen || 'none';var nv_leftWidth = nv_state.nv_leftWidth;var nv_rightWidth = nv_state.nv_rightWidth;if (nv_state.nv_deltaX === 0){nv_openState('none',nv_ins,nv_ownerInstance);return};if ((nv_isopen === 'none' && nv_rightWidth > 0 && -nv_left > nv_threshold) || (nv_isopen !== 'none' && nv_rightWidth > 0 && nv_rightWidth + nv_left < nv_threshold)){nv_openState('right',nv_ins,nv_ownerInstance)} else if ((nv_isopen === 'none' && nv_leftWidth > 0 && nv_left > nv_threshold) || (nv_isopen !== 'none' && nv_leftWidth > 0 && nv_leftWidth - nv_left < nv_threshold)){nv_openState('left',nv_ins,nv_ownerInstance)} else {nv_openState('none',nv_ins,nv_ownerInstance)}};function nv_openState(nv_type,nv_ins,nv_ownerInstance){var nv_state = nv_ins.nv_getState();var nv_position = nv_state.nv_position;var nv_leftWidth = nv_state.nv_leftWidth;var nv_rightWidth = nv_state.nv_rightWidth;var nv_left = '';nv_state.nv_isopen = nv_state.nv_isopen ? nv_state.nv_isopen:'none';switch(nv_type){case "left":nv_left = nv_leftWidth;break;case "right":nv_left = -nv_rightWidth;break;default:nv_left = 0;};if (nv_state.nv_isopen !== nv_type){nv_state.nv_throttle = true;nv_ownerInstance.nv_callMethod('change',({nv_open:nv_type,}))};nv_state.nv_isopen = nv_type;nv_ins.nv_requestAnimationFrame((function (){nv_ins.nv_addClass('ani');nv_move(nv_left,nv_ins,nv_ownerInstance)}))};function nv_getDirection(nv_x,nv_y){if (nv_x > nv_y && nv_x > nv_MIN_DISTANCE){return('horizontal')};if (nv_y > nv_x && nv_y > nv_MIN_DISTANCE){return('vertical')};return('')};function nv_resetTouchStatus(nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_direction = '';nv_state.nv_deltaX = 0;nv_state.nv_deltaY = 0;nv_state.nv_offsetX = 0;nv_state.nv_offsetY = 0};function nv_stopTouchStart(nv_event){var nv_instance = nv_event.nv_instance;var nv_state = nv_instance.nv_getState();nv_resetTouchStatus(nv_instance);var nv_touch = nv_event.nv_touches[(0)];nv_state.nv_startX = nv_touch.nv_clientX;nv_state.nv_startY = nv_touch.nv_clientY};function nv_stopTouchMove(nv_event){var nv_instance = nv_event.nv_instance;var nv_state = nv_instance.nv_getState();var nv_touch = nv_event.nv_touches[(0)];nv_state.nv_deltaX = nv_touch.nv_clientX - nv_state.nv_startX;nv_state.nv_deltaY = nv_touch.nv_clientY - nv_state.nv_startY;nv_state.nv_offsetX = Math.nv_abs(nv_state.nv_deltaX);nv_state.nv_offsetY = Math.nv_abs(nv_state.nv_deltaY);nv_state.nv_direction = nv_state.nv_direction || nv_getDirection(nv_state.nv_offsetX,nv_state.nv_offsetY)};nv_module.nv_exports = ({nv_sizeReady:nv_sizeReady,nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,});return nv_module.nv_exports;}

f_['./powerbank-async/components/uni-swipe-action-item/uni-swipe-action-item.wxml']={};
f_['./powerbank-async/components/uni-swipe-action-item/uni-swipe-action-item.wxml']['swipe'] =f_['./powerbank-async/components/uni-swipe-action-item/index.wxs'] || nv_require("p_./powerbank-async/components/uni-swipe-action-item/index.wxs");
f_['./powerbank-async/components/uni-swipe-action-item/uni-swipe-action-item.wxml']['swipe']();

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx93();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./app.wxss'))__COMMON_STYLESHEETS__['./app.wxss']=["body{font-family:-apple-system-font,Helvetica Neue,sans-serif;height:100%}\n.",[1],"container{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;font-size:",[0,200],";height:100%;justify-content:space-between;padding:",[0,200]," 0}\n.",[1],"main{background:#f4f4f4}\n.",[1],"flex1{flex:1;-webkit-flex:1}\n.",[1],"flex-c{display:flex;display:-webkit-flex}\n.",[1],"sp-txt{border-radius:",[0,2],";box-sizing:border-box;color:#fff;display:inline-block;font-size:",[0,24],";height:",[0,32],";line-height:",[0,32],";margin-right:",[0,12],";padding:",[0,1]," ",[0,4],";position:relative;text-align:center;top:",[0,-2],";vertical-align:middle;width:",[0,32],"}\n.",[1],"sp-wai{background-color:#ff6827}\n.",[1],"sp-mai{background-color:#ff6c6b}\n.",[1],"sp-quan{background-color:#ff9505}\n.",[1],"sp-ding{background-color:#27cdc0}\n.",[1],"sp-pai{background-color:#45c25a}\n.",[1],"ellipsis-txt{word-wrap:break-word;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;word-break:break-all}\n.",[1],"star-container{display:inline}\n.",[1],"score-star-icon{height:",[0,30],";margin-right:",[0,4],";width:",[0,30],"}\n.",[1],"icon,.",[1],"location-icon,.",[1],"yingye-icon{height:",[0,30],";margin-right:",[0,8],";vertical-align:middle;width:",[0,30],"}\n.",[1],"icon{position:relative;top:",[0,-2],"}\n.",[1],"arrow-icon{height:",[0,13],";margin-left:",[0,10],";width:",[0,22],"}\n.",[1],"customForm{display:inline;height:100%;width:100%}\n.",[1],"formButton{background-color:inherit;display:inline;font-size:inherit;height:inherit;line-height:inherit;padding-left:0;padding-right:0;position:static;text-align:left;width:inherit}\n.",[1],"formButton::after{content:\x22\x22;display:none}\n",];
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./powerbank-async/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/powerbank-async/');