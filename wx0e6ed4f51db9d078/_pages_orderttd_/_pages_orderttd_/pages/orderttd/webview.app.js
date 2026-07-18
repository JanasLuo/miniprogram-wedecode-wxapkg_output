var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57 || [];
__WXML_GLOBAL__.ops_set.$gwx57=z;
__WXML_GLOBAL__.ops_init.$gwx57=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx57();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/orderttd/taroCommon.wxss'))__COMMON_STYLESHEETS__['./pages/orderttd/taroCommon.wxss']=[".",[1],"popup-wrapper{z-index:1001}\n.",[1],"popup-wrapper .",[1],"popup-box{background-color:#fff;border-radius:",[0,16]," ",[0,16]," 0 0;bottom:0;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;left:0;max-height:90%;min-height:20%;position:fixed;right:0;z-index:1003}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-head{background-color:#fff;border-radius:",[0,16]," ",[0,16]," 0 0;height:",[0,88],";position:relative;width:100%}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-head .",[1],"popup-icon{color:#666;font-size:",[0,40],";left:",[0,30],";line-height:",[0,40],";position:absolute;top:",[0,24],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-head .",[1],"popup-title{color:#111;font-size:",[0,34],";font-weight:700;line-height:",[0,40],";padding:",[0,24]," ",[0,100],";text-align:center}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-head .",[1],"popup-right-container{-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;position:absolute;right:",[0,24],";top:",[0,19],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-head .",[1],"popup-right-container .",[1],"popup-right-icon{color:#333;font-size:",[0,30],";margin-right:",[0,7],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-head .",[1],"popup-right-container .",[1],"popup-right-text{color:#333;font-size:",[0,30],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content{height:auto;overflow:auto;padding-bottom:calc(env(safe-area-inset-bottom) + ",[0,30],")}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"disc-info-list{margin-top:",[0,24],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"disc-info-list .",[1],"info-item{display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"disc-info-list .",[1],"info-item:not(:first-of-type){margin-top:",[0,16],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"disc-info-list .",[1],"info-item .",[1],"disc-wrapper{height:",[0,36],";position:relative;width:",[0,24],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"disc-info-list .",[1],"info-item .",[1],"disc-wrapper .",[1],"disc{background-color:#555;border-radius:100%;height:",[0,8],";margin-top:",[0,-4],";position:absolute;top:50%;width:",[0,8],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"disc-info-list .",[1],"info-item .",[1],"text{color:#555;-webkit-flex:1;-ms-flex:1;flex:1;font-size:",[0,28],";line-height:",[0,36],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table{border:",[0,2]," solid #dde4ed;border-radius:",[0,12],";margin-top:",[0,24],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-head{background-color:#f6f8fa;border-radius:",[0,12]," ",[0,12]," 0 0;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-head .",[1],"info-cell{border-right:",[0,2]," solid #dde4ed;color:#111;-webkit-flex:1;-ms-flex:1;flex:1;font-size:",[0,28],";line-height:",[0,36],";padding:",[0,24],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-head .",[1],"info-cell:first-of-type{border-top-left-radius:0}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-head .",[1],"info-cell:last-of-type{border-right-width:0;border-top-right-radius:0}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-row{border-bottom:",[0,2]," solid #dde4ed;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-row .",[1],"info-cell{border-right:",[0,2]," solid #dde4ed;color:#555;-webkit-flex:1;-ms-flex:1;flex:1;font-size:",[0,28],";line-height:",[0,.36],";padding:",[0,32]," ",[0,24],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-row .",[1],"info-cell:last-of-type{border-right-width:0}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-row:last-of-type{border-bottom-width:0;border-radius:0 0 ",[0,12]," ",[0,12],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-row:last-of-type .",[1],"info-cell:last-of-type{border-bottom-right-radius:0}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"info-table .",[1],"info-row:last-of-type .",[1],"info-cell:first-of-type{border-bottom-left-radius:0}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"module-wrapper{border-top:",[0,2]," solid #eee;margin-top:",[0,40],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"module-wrapper .",[1],"module-title{color:#111;font-size:",[0,32],";font-weight:700;line-height:",[0,42],";padding-top:",[0,40],"}\n.",[1],"popup-wrapper .",[1],"popup-box .",[1],"popup-content .",[1],"vcm-pop-bd .",[1],"module-wrapper .",[1],"module-desc{color:#555;font-size:",[0,28],";line-height:",[0,36],";padding-top:",[0,24],";word-break:break-all}\n.",[1],"popup-wrapper-two{z-index:10001}\n.",[1],"popup-wrapper-two .",[1],"popup-box,.",[1],"popup-wrapper-two .",[1],"popup-mask{z-index:10002}\n.",[1],"fadeInUp{-webkit-animation-duration:.4s;animation-duration:.4s;-webkit-animation-fill-mode:both;animation-fill-mode:both;-webkit-animation-name:fadeInUp;animation-name:fadeInUp}\n@-webkit-keyframes fadeInUp{0%{opacity:0;-webkit-transform:translate3d(0,100%,0);transform:translate3d(0,100%,0)}\nto{opacity:1;-webkit-transform:none;transform:none}\n}@keyframes fadeInUp{0%{opacity:0;-webkit-transform:translate3d(0,100%,0);transform:translate3d(0,100%,0)}\nto{opacity:1;-webkit-transform:none;transform:none}\n}@-webkit-keyframes opacityTrunShow{from{opacity:0}\n}@keyframes opacityTrunShow{from{opacity:0}\n}@-webkit-keyframes opacityTrunHide{to{opacity:0}\n}@keyframes opacityTrunHide{to{opacity:0}\n}@-webkit-keyframes slidetotop{0%{-webkit-transform:translateY(100%);transform:translateY(100%)}\n100%{-webkit-transform:translateY(0);transform:translateY(0)}\n}@keyframes slidetotop{0%{-webkit-transform:translateY(100%);transform:translateY(100%)}\n100%{-webkit-transform:translateY(0);transform:translateY(0)}\n}@-webkit-keyframes slidetobottom{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(100%);transform:translateY(100%)}\n}@keyframes slidetobottom{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(100%);transform:translateY(100%)}\n}.",[1],"mask-ani-show{-webkit-animation:opacityTrunShow .24s linear forwards;animation:opacityTrunShow .24s linear forwards}\n.",[1],"mask-ani-hide{-webkit-animation:opacityTrunHide .16s linear forwards;animation:opacityTrunHide .16s linear forwards}\n.",[1],"slidetotop{-webkit-animation:slidetotop .24s linear forwards;animation:slidetotop .24s linear forwards}\n.",[1],"slidetobottom{-webkit-animation:slidetobottom .16s linear forwards;animation:slidetobottom .16s linear forwards}\n.",[1],"popup-mask{background-color:rgba(0,0,0,.7);z-index:1002}\n.",[1],"popup-mask,.",[1],"popup-mask-dialog{bottom:0;left:0;position:fixed;right:0;top:0}\n.",[1],"popup-mask-dialog{background-color:rgba(0,0,0,.5);z-index:1099}\n.",[1],"popup-mask-dialog.",[1],"flex{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:center;justify-content:center;z-index:1099}\n.",[1],"dialog-wrapper{background-color:#fff;border-radius:",[0,16],";padding:",[0,32],";position:relative;top:",[0,-100],";width:",[0,562],"}\n.",[1],"dialog-wrapper .",[1],"dialog-title{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#111;display:-webkit-box;font-size:",[0,34],";font-weight:700;overflow:hidden;text-align:center;text-overflow:ellipsis}\n.",[1],"dialog-wrapper .",[1],"dialog-desc{word-wrap:break-word;color:#111;font-size:",[0,28],";font-weight:400;text-align:center;word-break:break-all}\n.",[1],"dialog-wrapper .",[1],"dialog-buttons{display:-webkit-flex;display:-ms-flexbox;display:flex;margin-bottom:",[0,4],";margin-top:",[0,56],"}\n.",[1],"dialog-wrapper .",[1],"dialog-buttons.",[1],"row{-ms-flex-pack:distribute;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"dialog-wrapper .",[1],"dialog-buttons.",[1],"column{-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column}\n.",[1],"dialog-wrapper .",[1],"dialog-buttons .",[1],"dialog-button{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;border-radius:",[0,8],";display:-webkit-flex;display:-ms-flexbox;display:flex;height:",[0,72],";-webkit-justify-content:center;justify-content:center;margin:",[0,1],";width:100%}\n.",[1],"dialog-wrapper .",[1],"dialog-buttons .",[1],"dialog-button.",[1],"primary{background-color:#006ff6;border:",[0,2]," solid #006ff6;color:#fff}\n.",[1],"dialog-wrapper .",[1],"dialog-buttons .",[1],"dialog-button.",[1],"secondary{border:",[0,2]," solid #006ff6;color:#006ff6}\n.",[1],"ottd_mask_loading_wrap{background-color:\x22transparent\x22;bottom:0;left:0;position:fixed;right:0;top:0;z-index:9999}\n.",[1],"ottd_mask_loading_wrap,.",[1],"ottd_mask_loading_wrap .",[1],"mask_loading_inner{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"ottd_mask_loading_wrap .",[1],"mask_loading_inner{background-color:#fff;border-radius:",[0,8],";-webkit-box-shadow:",[0,0]," ",[0,6]," ",[0,16]," ",[0,2]," rgba(0,0,0,.08);box-shadow:",[0,0]," ",[0,6]," ",[0,16]," ",[0,2]," rgba(0,0,0,.08);color:#555;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;font-size:",[0,24],";height:",[0,108],";padding:",[0,15],";-webkit-transform:translateY(",[0,-150],");-ms-transform:translateY(",[0,-150],");transform:translateY(",[0,-150],");width:",[0,100],"}\n.",[1],"order_detail_recommend_box_contain{padding:",[0,24],"}\n.",[1],"order_detail_recommend_box_contain,.",[1],"order_detail_recommend_box_contain_custom{background:#f5f6fa;border-radius:",[0,16]," ",[0,16]," ",[0,16]," ",[0,16],"}\n.",[1],"order_detail_base_box_contain{background-color:initial;padding-left:",[0,24],";padding-right:",[0,24],"}\n.",[1],"order_detail_base_box_contain .",[1],"base_box_inner{background-color:#fff;border-radius:",[0,24],";-webkit-box-shadow:",[0,0]," ",[0,8]," ",[0,24]," ",[0,0]," rgba(0,32,77,.08);box-shadow:",[0,0]," ",[0,8]," ",[0,24]," ",[0,0]," rgba(0,32,77,.08);padding:",[0,32],"}\n.",[1],"order_detail_base_box_contain .",[1],"base_box_inner2{border-radius:",[0,24],";overflow:hidden}\n.",[1],"module_margin{margin-top:",[0,24],"}\n.",[1],"order_detail_view_with_circular{background:#fff;height:",[0,32],";position:relative;width:100%}\n.",[1],"order_detail_view_with_circular .",[1],"left_half_circle{background-color:#f4f4f4;border-bottom-right-radius:",[0,16],";border-top-right-radius:",[0,16],";height:",[0,32],";left:0;position:absolute;top:0;width:",[0,16],"}\n.",[1],"order_detail_view_with_circular .",[1],"right_half_circle{background-color:#f4f4f4;border-bottom-left-radius:",[0,16],";border-top-left-radius:",[0,16],";height:",[0,32],";position:absolute;right:0;top:0;width:",[0,16],"}\n.",[1],"order_detail_view_with_circular .",[1],"dash_line{background-color:#fff;background-image:-webkit-repeating-linear-gradient(left,#ccc,#ccc ",[0,8],",#fff 0,#fff ",[0,18],");background-image:repeating-linear-gradient(90deg,#ccc,#ccc ",[0,8],",#fff 0,#fff ",[0,18],");border-bottom:",[0,.5]," dashed #ccc;height:",[0,1],";left:0;margin:0 ",[0,16],";position:absolute;top:50%;-webkit-transform:translateY(-50%);-ms-transform:translateY(-50%);transform:translateY(-50%);width:calc(100% - ",[0,32],")}\n.",[1],"order_detail_common_label \x3e .",[1],"order_detail_common_label_right{-ms-flex-item-align:center;-webkit-align-self:center;align-self:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex:1;-ms-flex:1;flex:1;max-width:calc(100% - ",[0,124],")}\n.",[1],"order_detail_common_label_left{display:-webkit-flex;display:-ms-flexbox;display:flex;margin-right:",[0,2],";width:",[0,124],";word-break:break-all}\n.",[1],"order_detail_common_label_inner_left{-webkit-flex:1;-ms-flex:1;flex:1}\n.",[1],"order_detail_common_label_inner_right{margin-left:",[0,24],"}\n.",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"flex_box{display:-ms-flexbox;display:-webkit-flex;display:flex}\n.",[1],"flex1{-webkit-flex:1;-ms-flex:1;flex:1}\n.",[1],"flex_row,.",[1],"flex_row_left{-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row}\n.",[1],"flex_row_left{-ms-flex-align:center;-webkit-align-items:center;align-items:center}\n.",[1],"flex_column{-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column}\n.",[1],"flex_row_center{-ms-flex-pack:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"flex_row_between,.",[1],"flex_row_center{-ms-flex-align:center;-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row}\n.",[1],"flex_row_between{-ms-flex-pack:justify;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"flex_center{-ms-flex-pack:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"flex_end{-ms-flex-pack:end;-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"flex_column_center{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"align_items_flex_start{-ms-flex-align:start;-webkit-align-items:flex-start;align-items:flex-start}\n.",[1],"align_items_flex_end{-ms-flex-align:end;-webkit-align-items:flex-end;align-items:flex-end}\n.",[1],"color-666{color:#555}\n.",[1],"color-333{color:#333}\n.",[1],"color-999{color:#999}\n.",[1],"color-ddd{color:#ddd}\n.",[1],"ft12{font-size:",[0,24],"}\n.",[1],"bold{font-weight:700}\n.",[1],"center-text{text-align:center}\n.",[1],"order_detail_padding_horizontal_16{padding-left:",[0,12],";padding-right:",[0,12],"}\n.",[1],"padding_vertical_1{padding-bottom:",[0,1],";padding-top:",[0,1],"}\n.",[1],"padding_vertical_4{padding-bottom:",[0,8],";padding-top:",[0,8],"}\n.",[1],"padding_vertical_8{padding-bottom:",[0,16],";padding-top:",[0,16],"}\n.",[1],"padding_vertical_12{padding-bottom:",[0,24],";padding-top:",[0,24],"}\n.",[1],"order_detail_red{color:#f70}\n.",[1],"order_detail_blue{color:#006ff6}\n.",[1],"bgfff{background-color:#fff}\n.",[1],"order_detail_padding_vertical_12{padding-bottom:",[0,12],";padding-top:",[0,12],"}\n.",[1],"order_detail_padding_bottom_12{padding-bottom:",[0,12],"}\n.",[1],"padding_top_12{padding-top:",[0,12],"}\n.",[1],"margin_top12{margin-top:",[0,12],"}\n.",[1],"margin_top16{margin-top:",[0,16],"}\n.",[1],"order_detail_copy_clipboard_wrap{-ms-flex-pack:start;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;margin-top:",[0,8],"}\n.",[1],"order_detail_copy_clipboard_wrap_left{-webkit-flex:1;-ms-flex:1;flex:1}\n.",[1],"order_detail_copy_clipboard_wrap .",[1],"icon-ottd_copy{color:#999;font-size:",[0,32],";margin-left:",[0,4],"}\n",];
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/orderttd/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/orderttd/');