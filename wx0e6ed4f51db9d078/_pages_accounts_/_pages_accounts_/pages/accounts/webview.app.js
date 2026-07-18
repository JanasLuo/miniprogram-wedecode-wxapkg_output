var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9 || [];
__WXML_GLOBAL__.ops_set.$gwx9=z;
__WXML_GLOBAL__.ops_init.$gwx9=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx9();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/accounts/taroCommon.wxss'))__COMMON_STYLESHEETS__['./pages/accounts/taroCommon.wxss']=["body{background-color:#fff!important;background-image:url(https://pic.c-ctrip.com/platform/h5/miniapp/login/common_login_bg_white.png);background-position:bottom;background-repeat:no-repeat;background-size:contain;display:-webkit-flex;display:-ms-flexbox;display:flex;height:100%;overflow-x:hidden;width:100%}\n.",[1],"dy-login-bg{background-size:cover;bottom:0;top:0;-webkit-transition:-webkit-filter 15ms;transition:-webkit-filter 15ms;transition:filter 15ms;transition:filter 15ms,-webkit-filter 15ms;z-index:0}\n.",[1],"dy-login-bg,.",[1],"dy-login-wrapper{left:0;position:absolute;right:0}\n.",[1],"dy-login-wrapper{display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex:1;-ms-flex:1;flex:1;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;padding:0 ",[0,48],"}\n.",[1],"dy-login-wrapper .",[1],"dy-login-title{color:#111;font-size:",[0,56],";font-weight:700;line-height:",[0,66],";margin-top:",[0,271],";text-align:left}\n.",[1],"dy-login-wrapper .",[1],"dy-login-sub-title{margin-top:",[0,32],"}\n.",[1],"dy-login-wrapper .",[1],"dy-login-normal-text{color:#888;font-size:",[0,26],";line-height:",[0,34],"}\n.",[1],"dy-login-wrapper .",[1],"dy-login-sub-title--warn{color:#006ff6}\n.",[1],"dy-login-wrapper .",[1],"dy-login-mb-input{margin-top:",[0,80],"}\n.",[1],"dy-login-wrapper .",[1],"dy-login-send{background-color:#006ff6;border-radius:",[0,12],";color:#fff;font-size:",[0,34],";height:",[0,88],";margin-top:",[0,48],";text-align:center;width:100%}\n.",[1],"dy-login-wrapper .",[1],"dy-login-send.",[1],"disabled{background-color:#d5d5d5;background-image:none;color:#888;opacity:.7}\n.",[1],"agreement-box{-ms-flex-pack:start;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;margin:",[0,56]," 0 0}\n.",[1],"checkbox-wrapper{-ms-flex-negative:0;display:-webkit-inline-flex;display:-ms-inline-flexbox;display:inline-flex;-webkit-flex-shrink:0;flex-shrink:0;vertical-align:middle}\n.",[1],"agreement-wrapper,.",[1],"checkbox-wrapper{-ms-flex-align:center;-webkit-align-items:center;align-items:center}\n.",[1],"agreement-wrapper{-ms-flex-pack:start;color:#888;display:-webkit-flex;display:-ms-flexbox;display:flex;font-size:",[0,24],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;white-space:nowrap}\n.",[1],"agreement-wrapper .",[1],"popover{left:",[0,-20],";position:absolute;top:",[0,-60],"}\n.",[1],"agreement-wrapper .",[1],"popover .",[1],"popover-tips{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.7);border-radius:",[0,8],";color:#fff;display:-webkit-flex;display:-ms-flexbox;display:flex;font-size:",[0,22],";height:",[0,48],";-webkit-justify-content:center;justify-content:center;line-height:",[0,24],";padding:0 ",[0,12],";text-align:center}\n.",[1],"agreement-wrapper .",[1],"popover .",[1],"popover-arrow-down{border-left:",[0,10]," solid transparent;border-right:",[0,10]," solid transparent;border-top:",[0,8]," solid rgba(0,0,0,.7);height:0;left:",[0,26],";position:relative;width:0}\n.",[1],"agreement-wrapper .",[1],"agreement-checkbox{background-size:",[0,32]," ",[0,32],";height:",[0,32],";margin:",[0,-40],";padding:",[0,40],";width:",[0,32],";z-index:1}\n.",[1],"agreement-wrapper .",[1],"agreement-checkbox .",[1],"checkbox-image{background-position:50%;background-repeat:no-repeat;background-size:",[0,32]," ",[0,32],";border-radius:50%;height:",[0,32],";width:",[0,32],"}\n.",[1],"agreement-wrapper .",[1],"agreement-shake-wrapper{-webkit-animation:agreement-shake .5s ease-in-out;animation:agreement-shake .5s ease-in-out}\n.",[1],"agreement-wrapper .",[1],"agreement-click-text{margin-left:",[0,6],"}\n.",[1],"agreement-wrapper .",[1],"agreement-text{color:#006ff6}\n@-webkit-keyframes agreement-shake{0%{-webkit-transform:translateX(0);transform:translateX(0)}\n25%{-webkit-transform:translateX(",[0,8],");transform:translateX(",[0,8],")}\n50%{-webkit-transform:translateX(0);transform:translateX(0)}\n75%{-webkit-transform:translateX(",[0,8],");transform:translateX(",[0,8],")}\n100%{-webkit-transform:translateX(0);transform:translateX(0)}\n}@keyframes agreement-shake{0%{-webkit-transform:translateX(0);transform:translateX(0)}\n25%{-webkit-transform:translateX(",[0,8],");transform:translateX(",[0,8],")}\n50%{-webkit-transform:translateX(0);transform:translateX(0)}\n75%{-webkit-transform:translateX(",[0,8],");transform:translateX(",[0,8],")}\n100%{-webkit-transform:translateX(0);transform:translateX(0)}\n}.",[1],"get-number-wrapper{position:relative}\n.",[1],"get-number-wrapper .",[1],"click-mask{bottom:0;height:100%;left:0;opacity:0;position:absolute;right:0;top:0;width:100%;z-index:2}\n.",[1],"get-number-wrapper .",[1],"get-number-btn-inner .",[1],"text{position:relative}\n.",[1],"get-number-wrapper .",[1],"get-number-btn-inner .",[1],"text::before{-webkit-animation:get-number-rotate 1s linear infinite;animation:get-number-rotate 1s linear infinite;background-size:contain;content:\x22\x22;height:",[0,30],";left:",[0,-40],";margin-right:",[0,25],";position:absolute;top:calc(50% - ",[0,15],");-webkit-transform:translateY(-50%);-ms-transform:translateY(-50%);transform:translateY(-50%);width:",[0,30],"}\n.",[1],"get-number-wrapper .",[1],"get-number-btn-inner.",[1],"color .",[1],"text::before{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAYFBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////98JRy6AAAAH3RSTlMA+jjpgJMuFhLPsUcgIqzFxK2UVMCEcgz069WcbUsn0mkJ2gAAAM5JREFUOMutk8mSwjAMRJFkO4mdhbDO/v7/L2cKcpiAERd0saq6Zdmt1ubF0abyrc0jdAgdl/g49hW42QnYdhwP7yCf7S2uhkS95im+YbrG90Lu/12XOa3rhbCu+Fn3tz/cix3ZxQeR2r/Op/OSBWKt7ovjknVojaB0i75YvbVxlSuxrRMOpMtZGOuEkeITZorfYiI9feSzb/pCRYIrdS8yuMPKRHfcAWs8wwREHcv1Gdk/Nq1GwfTO9lHApnmeDCQ23uJ0YXBWr6R289r4BUUsDG8fRQBBAAAAAElFTkSuQmCC)}\n.",[1],"get-number-wrapper .",[1],"get-number-btn-inner.",[1],"white .",[1],"text::before{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAV1BMVEUAAAAAb/YAb/YAb/YAb/YAb/YAb/YAb/YAbvQAcPQAa/IAb/YAbvQAcfgAb/cAb/YAb/YAbvYAcPYAb/YAcPYAav8Ab/YAb/YAb/YAb/UAbvYAcPUAb/aTdWhKAAAAHHRSTlMA+jjpgJPQrC4WErFHIiDExZRUh3IM9Ou+nG1LucopvAAAAMZJREFUOMutU8sSgzAIFEhMNBrffe7/f2c76qHaiBe5hJmFAMuSXWylr95cHKG1yTFbPsQEXHQESOPc4w7Qs9zjLCDLi+/tDcJbvCeE+PNdwLjNJ5hdQ9v68sU16xBUvCZKzTWN0+oZ2FTeC8Pq5eBUACNf+YWkSwsWujyadEADP78VXDrAoToN0Eu08KdNno2pE2VhVKojUa0uK8Cq6zaQQhOMAbEiuRhA/bFo2RKE/2RvCZDWuVYAsoV6OKZWTq/yZXatfQAQ3At4dvR9jAAAAABJRU5ErkJggg\x3d\x3d)}\n@-webkit-keyframes get-number-rotate{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes get-number-rotate{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.",[1],"modal-mask{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.5);bottom:0;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:100}\n.",[1],"modal-mask .",[1],"content{background:#fff;border-radius:",[0,16],";color:#333;font-size:",[0,28],";line-height:",[0,38],";padding:",[0,48]," ",[0,32]," ",[0,32],";width:",[0,486],"}\n.",[1],"modal-mask .",[1],"content .",[1],"title{color:#111;font-size:",[0,34],";font-weight:600;line-height:",[0,46],";margin-bottom:",[0,8],";text-align:center}\n.",[1],"modal-mask .",[1],"content .",[1],"text{color:#333;font-size:",[0,28],";margin-top:",[0,16],";max-width:",[0,422],";text-align:justify;word-break:break-all}\n.",[1],"modal-mask .",[1],"content .",[1],"button-group{-ms-flex-align:center;-ms-flex-pack:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,48],"}\n.",[1],"modal-mask .",[1],"content .",[1],"button-group .",[1],"btn{-webkit-appearance:none;-moz-appearance:none;appearance:none;border-radius:",[0,8],";font-size:",[0,30],";height:",[0,72],";line-height:",[0,72],";width:",[0,237],"}\n.",[1],"modal-mask .",[1],"content .",[1],"button-group wx-button::after{border:none}\n.",[1],"modal-mask .",[1],"content .",[1],"button-group .",[1],"cancel-btn{background-color:#fff;border:",[0,3]," solid #2698f7;color:#0086f6;margin-right:",[0,24],"}\n.",[1],"modal-mask .",[1],"content .",[1],"button-group .",[1],"confirm-btn{background-color:#0086f6;color:#fff}\n.",[1],"phone-bind-mask{background:rgba(0,0,0,.7);bottom:0;display:-webkit-flex;display:-ms-flexbox;display:flex;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:999}\n.",[1],"phone-bind-pop{background-color:#fff;border-radius:",[0,16],";-webkit-box-sizing:border-box;box-sizing:border-box;margin:auto;padding:0 ",[0,32]," ",[0,32],";width:",[0,562],"}\n.",[1],"phone-bind-head{color:#333;font-size:",[0,34],";font-weight:700;line-height:",[0,46],";padding-bottom:",[0,8],";padding-top:",[0,48],";text-align:center}\n.",[1],"phone-bind-title{color:#333;font-size:",[0,30],";font-weight:700;line-height:",[0,38],";padding-bottom:",[0,10],";padding-top:",[0,46],"}\n.",[1],"phone-bind-title-tips{font-weight:400;padding-top:",[0,0],"}\n.",[1],"phone-bind-des,.",[1],"phone-bind-title-tips{color:#666;font-size:",[0,26],";line-height:",[0,38],"}\n.",[1],"text-center{text-align:center}\n.",[1],"phone-bind-group{-ms-flex-align:center;-webkit-align-items:center;align-items:center;background-color:initial;border:",[0,2]," solid #ccc;border-radius:",[0,8],";display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;margin-top:",[0,24],";padding:",[0,16]," ",[0,24]," ",[0,21],"}\n.",[1],"phone-bind-group.",[1],"select{border-color:#0086f6}\n.",[1],"phone-bind-radio{-webkit-flex:none;-ms-flex:none;flex:none;height:",[0,48],";position:relative;width:",[0,48],"}\n.",[1],"phone-bind-radio:before{background:#fff;border:",[0,3]," solid hsla(0,0%,67%,.8);border-radius:",[0,22],";height:",[0,44],";left:",[0,2],";top:",[0,2],";width:",[0,44],"}\n.",[1],"phone-bind-radio:after,.",[1],"phone-bind-radio:before{-webkit-box-sizing:border-box;box-sizing:border-box;content:\x22\x22;display:inline-block;position:absolute}\n.",[1],"phone-bind-radio:after{background:hsla(0,0%,67%,.2);border-radius:",[0,10],";height:",[0,20],";left:",[0,14],";top:",[0,14],";width:",[0,20],"}\n.",[1],"phone-bind-group.",[1],"select .",[1],"phone-bind-radio:after{background:#0086f6}\n.",[1],"phone-bind-group.",[1],"select .",[1],"phone-bind-radio:before{border-color:#0086f6}\n.",[1],"phone-bind-box{-webkit-flex:auto;-ms-flex:auto;flex:auto;margin-left:",[0,24],";overflow:hidden}\n.",[1],"phone-bind-info{-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;overflow:hidden}\n.",[1],"phone-bind-name{color:#333;-webkit-flex:none;-ms-flex:none;flex:none;font-size:",[0,26],";font-weight:700;line-height:",[0,38],";margin-right:",[0,6],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"check_icon,.",[1],"icon-more-accounts-tips,.",[1],"icon-phone-bind{background:url(https://pic.c-ctrip.com/platform/h5/mini_programe/alipay/level_icon_v2.png) 0 0 no-repeat;background-size:",[0,492]," ",[0,166],";-webkit-flex:none;-ms-flex:none;flex:none}\n.",[1],"icon-phone-bind.",[1],"icon-grade{height:",[0,32],";width:",[0,92],"}\n.",[1],"icon-grade + .",[1],"icon-grade{margin-left:",[0,6],"}\n.",[1],"icon-grade.",[1],"general{background-position:",[0,-20]," ",[0,-20],"}\n.",[1],"icon-grade.",[1],"gold{background-position:",[0,-260]," ",[0,-60],"}\n.",[1],"icon-grade.",[1],"super{background-position:",[0,-140]," ",[0,-60],"}\n.",[1],"icon-grade.",[1],"platinum{background-position:",[0,-140]," ",[0,-20],"}\n.",[1],"icon-grade.",[1],"diamond{background-position:",[0,-260]," ",[0,-20],"}\n.",[1],"icon-grade.",[1],"blackdiamond{background-position:",[0,-20]," ",[0,-60],"}\n.",[1],"icon-grade.",[1],"golddiamond{background-position:",[0,-380]," ",[0,-60],"}\n.",[1],"icon-grade.",[1],"silver{background-position:",[0,-380]," ",[0,-20],"}\n.",[1],"icon-phone-bind.",[1],"wechat{background-position:",[0,-73]," ",[0,-110],";height:",[0,43],";margin-left:",[0,6],";width:",[0,52],"}\n.",[1],"icon-phone-bind.",[1],"phone{background-position:",[0,-148]," ",[0,-110],";height:",[0,50],";margin-left:",[0,6],";width:",[0,37],"}\n.",[1],"icon-more-accounts-tips{background-position:",[0,-21]," ",[0,-110],";display:inline-block;height:",[0,34],";margin-top:",[0,-5],";vertical-align:middle;width:",[0,34],"}\n.",[1],"phone-bind-value{-ms-flex-align:center;-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;margin-top:",[0,8],"}\n.",[1],"phone-bind-item,.",[1],"phone-bind-value{display:-webkit-flex;display:-ms-flexbox;display:flex}\n.",[1],"phone-bind-item{-ms-flex-line-pack:center;-webkit-align-content:center;align-content:center;-webkit-flex:none;-ms-flex:none;flex:none;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row}\n.",[1],"phone-bind-item + .",[1],"phone-bind-item{margin-left:",[0,24],"}\n.",[1],"phone-bind-num{color:#333;font-size:",[0,24],"}\n.",[1],"phone-bind-num,.",[1],"phone-bind-sort{-webkit-flex:none;-ms-flex:none;flex:none;line-height:",[0,30],"}\n.",[1],"phone-bind-sort{color:#666;font-size:",[0,20],"}\n.",[1],"phone-bind-btn{border:none;border-radius:",[0,8],";-webkit-box-sizing:border-box;box-sizing:border-box;font-size:",[0,30],";height:",[0,70],";line-height:",[0,38],";padding:",[0,17]," ",[0,32],";text-align:center}\n.",[1],"phone-bind-btn:nth-of-type(1){margin-top:",[0,48],"}\n.",[1],"phone-bind-btn + .",[1],"phone-bind-btn{margin-top:",[0,24],"}\n.",[1],"phone-bind-btn.",[1],"blue{background-color:#0086f6;color:#fff}\n.",[1],"phone-bind-btn.",[1],"blue::after{border-color:#0086f6}\n.",[1],"phone-bind-btn.",[1],"border{background-color:initial;color:#0086f6}\n.",[1],"phone-bind-btn.",[1],"border::after{border-color:#0086f6}\n.",[1],"phone-bind-btn.",[1],"disabled{background-color:#eee;color:#999}\n.",[1],"phone-bind-btn.",[1],"disabled::after{border-color:#eee}\n.",[1],"phone-bind-no-select{color:#999;font-size:",[0,24],";line-height:",[0,32],";padding-top:",[0,24],";text-align:center}\n.",[1],"more-accounts-tips .",[1],"phone-bind-pop{padding:",[0,36]," ",[0,32],"}\n.",[1],"more-accounts-tips .",[1],"phone-bind-title{-ms-flex-pack:start;-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:start;justify-content:start;padding-bottom:",[0,16],";padding-top:",[0,0],";text-align:left}\n.",[1],"more-accounts-tips .",[1],"phone-bind-title-tips{display:inline-block;margin-bottom:",[0,24],";text-align:left}\n.",[1],"more-accounts-tips .",[1],"phone-bind-group{-ms-flex-pack:justify;-ms-flex-align:center;-webkit-align-items:center;align-items:center;border:none;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,24],";padding:",[0,0],";width:100%}\n.",[1],"more-accounts-tips .",[1],"phone-bind-group.",[1],"select .",[1],"phone-bind-box{border-color:#0086f6}\n.",[1],"more-accounts-tips .",[1],"phone-bind-box{border:",[0,2]," solid #ccc;border-radius:",[0,8],";-webkit-box-sizing:border-box;box-sizing:border-box;height:",[0,148],";margin-left:",[0,12],";padding:",[0,16]," 0 ",[0,24]," ",[0,16],";width:",[0,450],"}\n.",[1],"more-accounts-tips .",[1],"phone-bind-box.",[1],"checked{border-color:#0086f6}\n.",[1],"more-accounts-tips .",[1],"phone-bind-info{-ms-flex-pack:start;-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:start;justify-content:start;width:100%}\n.",[1],"checkinfo-avat{background:#f2f8fe;border-radius:50%;height:",[0,40],";width:",[0,40],"}\n.",[1],"more-accounts-tips .",[1],"phone-bind-name{margin:0 ",[0,8],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"more-accounts-tips .",[1],"phone-bind-value{padding-left:",[0,48],"}\n.",[1],"more-accounts-tips .",[1],"accounts-bind-info{color:#999;font-size:",[0,20],";line-height:",[0,22],";margin-top:",[0,8],";padding-left:",[0,49],"}\n.",[1],"avat-img{border-radius:",[0,44],";display:block;height:100%;width:100%}\n.",[1],"last-save-accounts{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background:#f2f8fe;border-radius:",[0,4],";color:#0086f6;display:-webkit-flex;display:-ms-flexbox;display:flex;font-size:",[0,20],";-webkit-justify-content:center;justify-content:center;line-height:",[0,22],";margin-left:",[0,12],";padding:",[0,3]," ",[0,4],"}\n.",[1],"last-save-accounts.",[1],"s-mr{margin-left:",[0,8],"}\n.",[1],"accounts-btn-default{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background:#eee;color:#999;display:-webkit-flex;display:-ms-flexbox;display:flex;font-size:",[0,30],";height:",[0,72],";-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"accounts-btn-default.",[1],"accounts-btn-active{background:#0086f6;color:#fff}\n.",[1],"more-accounts-tips .",[1],"phone-bind-no-select{color:#333;font-size:",[0,30],";line-height:",[0,38],"}\n.",[1],"register-wrapper{font-size:",[0,26],";line-height:",[0,34],";margin-top:",[0,68],"}\n.",[1],"register-wrapper .",[1],"noti{color:#999;text-align:center;width:100%}\n.",[1],"register-wrapper .",[1],"register-btn{color:#006ff6}\n.",[1],"secondsale-modal-btn-confirm{background-color:#0086f6;border-radius:",[0,8],";color:#fff}\n.",[1],"secondsale-modal-btn-confirm,.",[1],"secondsale-modal-btn-invalid{-ms-flex-align:center;-ms-flex-pack:center;-webkit-align-items:center;align-items:center;-webkit-box-sizing:border-box;box-sizing:border-box;display:-webkit-flex;display:-ms-flexbox;display:flex;font-size:",[0,30],";height:",[0,72],";-webkit-justify-content:center;justify-content:center;width:",[0,237],"}\n.",[1],"secondsale-modal-btn-invalid{background-color:#e5e5e5;border:none;border-radius:",[0,8],";color:#888}\n",];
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/accounts/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/accounts/');