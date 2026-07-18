var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37 || [];
function gz$gwx37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_1)return __WXML_GLOBAL__.ops_cached.$gwx37_1
__WXML_GLOBAL__.ops_cached.$gwx37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'compress'])
Z([3,'compress_canvas'])
Z([3,'position:fixed;left:-10000px'])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx37_1);return __WXML_GLOBAL__.ops_cached.$gwx37_1
}
__WXML_GLOBAL__.ops_set.$gwx37=z;
__WXML_GLOBAL__.ops_init.$gwx37=true;
var nv_require=function(){var nnm={"p_./pages/search_photo/components/img-rect/wxs/cale.wxs":np_0,"p_./pages/search_photo/components/img-rect/wxs/event.wxs":np_1,"p_./pages/search_photo/components/img-rect/wxs/movable.wxs":np_2,"p_./pages/search_photo/result/wxs/bussiness.wxs":np_3,"p_./pages/search_photo/result/wxs/slide.wxs":np_4,"p_./pages/search_photo/result/wxs/tools.wxs":np_5,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/search_photo/components/img-rect/imgRect.wxml']={};
f_['./pages/search_photo/components/img-rect/imgRect.wxml']['rectCtrl'] =f_['./pages/search_photo/components/img-rect/wxs/event.wxs'] || nv_require("p_./pages/search_photo/components/img-rect/wxs/event.wxs");
f_['./pages/search_photo/components/img-rect/imgRect.wxml']['rectCtrl']();
f_['./pages/search_photo/components/img-rect/imgRect.wxml']['cale'] =f_['./pages/search_photo/components/img-rect/wxs/cale.wxs'] || nv_require("p_./pages/search_photo/components/img-rect/wxs/cale.wxs");
f_['./pages/search_photo/components/img-rect/imgRect.wxml']['cale']();
f_['./pages/search_photo/components/img-rect/imgRect.wxml']['movable'] =f_['./pages/search_photo/components/img-rect/wxs/movable.wxs'] || nv_require("p_./pages/search_photo/components/img-rect/wxs/movable.wxs");
f_['./pages/search_photo/components/img-rect/imgRect.wxml']['movable']();

f_['./pages/search_photo/components/img-rect/wxs/cale.wxs'] = nv_require("p_./pages/search_photo/components/img-rect/wxs/cale.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_config = ({nv_borderSize:0,nv_boxSize:0,nv_rectMinWidth:0,nv_rectMinHeight:0,});var nv_reactCornerIndex = null;var nv_isImgDrag = false;var nv_targetRect = ({nv_bottom:null,nv_left:null,nv_right:null,nv_top:null,});var nv_rectPositions = [];var nv_cornerRectValue = [];var nv_imgInfo = ({nv_rate:1,nv_showWidth:null,nv_showHeight:null,});function nv_init(nv_initConfig,nv_data,nv_realRect){nv_config = nv_initConfig;nv_imgInfo = nv_data;nv_setRectData(nv_realRect)};function nv_getRect(){return(nv_targetRect)};function nv_setRectData(nv_newRect){nv_targetRect = nv_newRect || nv_targetRect;nv_rectPositions = nv_getRelativeRectPositions(nv_targetRect)};function nv_render(nv_newRect,nv_ins){nv_setRectData(nv_newRect || nv_targetRect);return(nv_renderStyle(nv_ins))};function nv_renderStyle(nv_ins){var nv_renderRes = [];nv_cornerRectValue = nv_updataCornerRectValue();var nv_clipRectValue = nv_rectPositions.nv_map((function (nv_num){return(nv_num + 'px')})).nv_join(' ');nv_ins.nv_selectComponent('#covreImage').nv_setStyle(({nv_width:nv_imgInfo.nv_showWidth + 'px',nv_height:nv_imgInfo.nv_showHeight + 'px',nv_clip:'rect(' + nv_clipRectValue + ')',}));var nv_imagePosition = ({nv_height:nv_rectPositions[(2)] - nv_rectPositions[(0)],nv_width:nv_rectPositions[(1)] - nv_rectPositions[(3)],nv_lastTop:nv_rectPositions[(0)],nv_lastLeft:nv_rectPositions[(3)],});if (!nv_isImgDrag){nv_renderRes.nv_push(['movableImage',nv_imagePosition])};nv_ins.nv_selectComponent('#movableImage').nv_setStyle(({nv_height:nv_imagePosition.nv_height + 'px',nv_width:nv_imagePosition.nv_width + 'px',nv_transform:'translate3d(' + nv_imagePosition.nv_lastLeft + 'px,' + nv_imagePosition.nv_lastTop + 'px, 0)',}));for(var nv_index = 0;nv_index < 4;nv_index++){if (nv_index == nv_reactCornerIndex)continue;;var nv_id = 'movableCorner' + nv_index;var nv_cornerPosition = ({nv_height:nv_config.nv_boxSize,nv_width:nv_config.nv_boxSize,nv_lastTop:nv_cornerRectValue[((nt_6=(nv_index),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))][(0)],nv_lastLeft:nv_cornerRectValue[((nt_7=(nv_index),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))][(1)],});nv_renderRes.nv_push([nv_id,nv_cornerPosition]);nv_ins.nv_selectComponent('#' + nv_id).nv_setStyle(({nv_transform:'translate3d(' + nv_cornerPosition.nv_lastLeft + 'px,' + nv_cornerPosition.nv_lastTop + 'px, 0)',}))};nv_isImgDrag = false;nv_reactCornerIndex = null;return(nv_renderRes)};function nv_updataCornerRectValue(){return([[nv_rectPositions[(0)] - nv_config.nv_borderSize,nv_rectPositions[(3)] - nv_config.nv_borderSize],[nv_rectPositions[(0)] - nv_config.nv_borderSize,nv_rectPositions[(1)] - nv_config.nv_boxSize],[nv_rectPositions[(2)] - nv_config.nv_boxSize,nv_rectPositions[(1)] - nv_config.nv_boxSize],[nv_rectPositions[(2)] - nv_config.nv_boxSize,nv_rectPositions[(3)] - nv_config.nv_borderSize]])};function nv_caleReactAreaChange(nv_event,nv_ins,nv_style){var nv_top = nv_style.nv_top;var nv_left = nv_style.nv_left;nv_isImgDrag = true;var nv_positions = nv_getRelativeRectPositions();var nv_newRect = ({nv_top:nv_relative2real(nv_top),nv_bottom:nv_relative2real(nv_top + nv_positions[(2)] - nv_positions[(0)]),nv_left:nv_relative2real(nv_left),nv_right:nv_relative2real(nv_left + nv_positions[(1)] - nv_positions[(3)]),});nv_setRectData(nv_newRect);return(true)};function nv_caleCornerChange(nv_event,nv_ins,nv_style){var nv_top = nv_style.nv_top;var nv_left = nv_style.nv_left;var nv_index = nv_event.nv_instance.nv_getDataset().nv_index;nv_reactCornerIndex = nv_index;var nv_reactPosition = null;switch(nv_index){case 0:nv_reactPosition = ({nv_top:nv_relative2real(nv_top + nv_config.nv_borderSize),nv_left:nv_relative2real(nv_left + nv_config.nv_borderSize),});break;case 1:nv_reactPosition = ({nv_top:nv_relative2real(nv_top + nv_config.nv_borderSize),nv_right:nv_relative2real(nv_left + nv_config.nv_boxSize),});break;case 2:nv_reactPosition = ({nv_bottom:nv_relative2real(nv_top + nv_config.nv_boxSize),nv_right:nv_relative2real(nv_left + nv_config.nv_boxSize),});break;case 3:nv_reactPosition = ({nv_bottom:nv_relative2real(nv_top + nv_config.nv_boxSize),nv_left:nv_relative2real(nv_left + nv_config.nv_borderSize),});break;default:return(false);};if (nv_reactPosition){var nv_preRect = nv_combineRect(nv_targetRect,nv_reactPosition);var nv_movableFixed = ({});if (nv_preRect.nv_bottom - nv_preRect.nv_top < nv_config.nv_rectMinHeight * nv_imgInfo.nv_rate){if (nv_index === 0){nv_extendRect(nv_preRect,({nv_top:nv_targetRect.nv_bottom - nv_relative2real(nv_config.nv_rectMinHeight),}));nv_movableFixed.nv_top = nv_real2relative(nv_targetRect.nv_bottom) - nv_config.nv_rectMinHeight - nv_config.nv_borderSize} else if (nv_index === 1){nv_extendRect(nv_preRect,({nv_top:nv_targetRect.nv_bottom - nv_relative2real(nv_config.nv_rectMinHeight),}));nv_movableFixed.nv_top = nv_real2relative(nv_targetRect.nv_bottom) - nv_config.nv_rectMinHeight - nv_config.nv_borderSize} else if (nv_index === 2){nv_extendRect(nv_preRect,({nv_bottom:nv_targetRect.nv_top + nv_relative2real(nv_config.nv_rectMinHeight),}));nv_movableFixed.nv_top = nv_real2relative(nv_targetRect.nv_top) + nv_config.nv_rectMinHeight - nv_config.nv_boxSize} else if (nv_index === 3){nv_extendRect(nv_preRect,({nv_bottom:nv_targetRect.nv_top + nv_relative2real(nv_config.nv_rectMinHeight),}));nv_movableFixed.nv_top = nv_real2relative(nv_targetRect.nv_top) + nv_config.nv_rectMinHeight - nv_config.nv_boxSize}};if (nv_preRect.nv_right - nv_preRect.nv_left < nv_config.nv_rectMinWidth * nv_imgInfo.nv_rate){if (nv_index === 0){nv_extendRect(nv_preRect,({nv_left:nv_targetRect.nv_right - nv_relative2real(nv_config.nv_rectMinWidth),}));nv_movableFixed.nv_left = nv_real2relative(nv_targetRect.nv_right) - nv_config.nv_rectMinWidth - nv_config.nv_borderSize} else if (nv_index === 1){nv_extendRect(nv_preRect,({nv_right:nv_targetRect.nv_left + nv_relative2real(nv_config.nv_rectMinWidth),}));nv_movableFixed.nv_left = nv_real2relative(nv_targetRect.nv_left) + nv_config.nv_rectMinWidth - nv_config.nv_boxSize} else if (nv_index === 2){nv_extendRect(nv_preRect,({nv_right:nv_targetRect.nv_left + nv_relative2real(nv_config.nv_rectMinWidth),}));nv_movableFixed.nv_left = nv_real2relative(nv_targetRect.nv_left) + nv_config.nv_rectMinWidth - nv_config.nv_boxSize} else if (nv_index === 3){nv_extendRect(nv_preRect,({nv_left:nv_targetRect.nv_right - nv_relative2real(nv_config.nv_rectMinWidth),}));nv_movableFixed.nv_left = nv_real2relative(nv_targetRect.nv_right) - nv_config.nv_rectMinWidth - nv_config.nv_borderSize}};nv_setRectData(nv_preRect);return(nv_movableFixed)}};function nv_relative2real(nv_num){return(nv_num * nv_imgInfo.nv_rate)};function nv_real2relative(nv_num){return(nv_num / nv_imgInfo.nv_rate)};function nv_getRelativeRectPositions(nv_rect){if (!nv_rect){nv_rect = nv_targetRect};var nv_rate = nv_imgInfo.nv_rate;return([nv_rect.nv_top / nv_rate,nv_rect.nv_right / nv_rate,nv_rect.nv_bottom / nv_rate,nv_rect.nv_left / nv_rate])};function nv_combineRect(nv_a,nv_b){return(({nv_bottom:nv_b.nv_bottom || nv_a.nv_bottom,nv_left:nv_b.nv_left || nv_a.nv_left,nv_right:nv_b.nv_right || nv_a.nv_right,nv_top:nv_b.nv_top || nv_a.nv_top,}))};function nv_extendRect(nv_rect,nv_target){nv_rect.nv_bottom = nv_target.nv_bottom || nv_rect.nv_bottom;nv_rect.nv_left = nv_target.nv_left || nv_rect.nv_left;nv_rect.nv_right = nv_target.nv_right || nv_rect.nv_right;nv_rect.nv_top = nv_target.nv_top || nv_rect.nv_top};nv_module.nv_exports = ({nv_getRect:nv_getRect,nv_init:nv_init,nv_render:nv_render,nv_caleReactAreaChange:nv_caleReactAreaChange,nv_caleCornerChange:nv_caleCornerChange,});return nv_module.nv_exports;}

f_['./pages/search_photo/components/img-rect/wxs/event.wxs'] = nv_require("p_./pages/search_photo/components/img-rect/wxs/event.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_cale = nv_require('p_./pages/search_photo/components/img-rect/wxs/cale.wxs')();var nv_movable = nv_require('p_./pages/search_photo/components/img-rect/wxs/movable.wxs')();var nv_config = ({nv_safeArea:({nv_top:-5,nv_bottom:1,nv_left:-5,nv_right:1,}),nv_outerId:'movableArea',});function nv_bindData(nv_data,nv_realRect){nv_movable.nv_setConfig(nv_config);nv_cale.nv_init(({nv_borderSize:6,nv_boxSize:15,nv_rectMinWidth:50,nv_rectMinHeight:50,}),({nv_rate:nv_data.nv_rate,nv_showWidth:nv_data.nv_showWidth,nv_showHeight:nv_data.nv_showHeight,}),nv_realRect);return('')};function nv_onImgLoader(nv_event,nv_ins){var nv_positionInfo = nv_cale.nv_render(null,nv_ins);nv_movable.nv_mergeTouchInfo(nv_positionInfo);nv_ins.nv_callMethod('_wxs_onRectReady');nv_ins.nv_selectComponent('#' + nv_config.nv_outerId).nv_removeClass('hide')};function nv_touchstart(nv_event,nv_ins){nv_movable.nv_touchstart(nv_event,nv_ins)};function nv_touchmove(nv_event,nv_ins){var nv_effective = nv_movable.nv_touchmove(nv_event,nv_ins,(function (nv_numberStyle){var nv_index = nv_event.nv_instance.nv_getDataset().nv_index;if (typeof nv_index == 'number'){return(nv_cale.nv_caleCornerChange(nv_event,nv_ins,nv_numberStyle))} else {return(nv_cale.nv_caleReactAreaChange(nv_event,nv_ins,nv_numberStyle))}}));if (nv_effective){var nv_positionInfo = nv_cale.nv_render(null,nv_ins);nv_movable.nv_mergeTouchInfo(nv_positionInfo)}};function nv_touchend(nv_event,nv_ins){nv_touchmove(nv_event,nv_ins);nv_ins.nv_callMethod('_wxs_triggerBodyRectChange',nv_cale.nv_getRect())};nv_module.nv_exports = ({nv_onImgLoader:nv_onImgLoader,nv_bindData:nv_bindData,nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,});return nv_module.nv_exports;}

f_['./pages/search_photo/components/img-rect/wxs/movable.wxs'] = nv_require("p_./pages/search_photo/components/img-rect/wxs/movable.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_touchInfo = ({});var nv_outerId = 'movableArea';var nv_safeArea = ({nv_top:0,nv_bottom:0,nv_left:0,nv_right:0,});function nv_setConfig(nv_config){var nv_userSafeArea = nv_config.nv_safeArea || ({});nv_safeArea.nv_top = nv_userSafeArea.nv_top || nv_safeArea.nv_top;nv_safeArea.nv_bottom = nv_userSafeArea.nv_bottom || nv_safeArea.nv_bottom;nv_safeArea.nv_left = nv_userSafeArea.nv_left || nv_safeArea.nv_left;nv_safeArea.nv_right = nv_userSafeArea.nv_right || nv_safeArea.nv_right;nv_outerId = nv_config.nv_outerId || nv_outerId};function nv_mergeTouchInfo(nv_positionInfo){for(var nv_index = 0;nv_index < nv_positionInfo.nv_length;nv_index++){var nv_key = nv_positionInfo[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))][(0)];var nv_value = nv_positionInfo[((nt_1=(nv_index),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))][(1)];nv_touchInfo[((nt_2=(nv_key),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] = nv_value}};function nv_touchstart(nv_event,nv_ins){var nv_target = nv_event.nv_target;var nv_touch = nv_event.nv_touches[(0)] || nv_event.nv_changedTouches[(0)];var nv_id = nv_target.nv_id;nv_touchInfo[((nt_5=(nv_id),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_touchInfo[((nt_6=(nv_id),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))] || ({});nv_touchInfo[((nt_7=(nv_id),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))].nv_startX = nv_touch.nv_pageX || 0;nv_touchInfo[((nt_8=(nv_id),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))].nv_startY = nv_touch.nv_pageY || 0};function nv_touchmove(nv_event,nv_ins,nv_fixedCb){var nv_target = nv_event.nv_target;var nv_touch = nv_event.nv_touches[(0)] || nv_event.nv_changedTouches[(0)];var nv_id = nv_target.nv_id;var nv_touch = nv_event.nv_touches[(0)] || nv_event.nv_changedTouches[(0)];var nv_container = nv_event.nv_instance;var nv_pageX = nv_touch.nv_pageX;var nv_pageY = nv_touch.nv_pageY;var nv_top = nv_pageY - nv_touchInfo[((nt_13=(nv_id),null==nt_13?undefined:'number'=== typeof nt_13?nt_13:"nv_"+nt_13))].nv_startY + nv_touchInfo[((nt_14=(nv_id),null==nt_14?undefined:'number'=== typeof nt_14?nt_14:"nv_"+nt_14))].nv_lastTop;var nv_left = nv_pageX - nv_touchInfo[((nt_15=(nv_id),null==nt_15?undefined:'number'=== typeof nt_15?nt_15:"nv_"+nt_15))].nv_startX + nv_touchInfo[((nt_16=(nv_id),null==nt_16?undefined:'number'=== typeof nt_16?nt_16:"nv_"+nt_16))].nv_lastLeft;var nv_width = nv_touchInfo[((nt_17=(nv_id),null==nt_17?undefined:'number'=== typeof nt_17?nt_17:"nv_"+nt_17))].nv_width || 0;var nv_height = nv_touchInfo[((nt_18=(nv_id),null==nt_18?undefined:'number'=== typeof nt_18?nt_18:"nv_"+nt_18))].nv_height || 0;var nv_fixedObj = nv_fixOuter(nv_ins,nv_top,nv_left,nv_width,nv_height);nv_top = nv_fixedObj.nv_top;nv_left = nv_fixedObj.nv_left;if (nv_fixedCb){var nv_fixedInfo = nv_fixedCb(({nv_top:nv_top,nv_left:nv_left,}));if (typeof nv_fixedInfo === 'object'){nv_top = nv_fixedInfo.nv_top || nv_top;nv_left = nv_fixedInfo.nv_left || nv_left};if (nv_fixedInfo === false)return(false);};nv_touchInfo[((nt_19=(nv_id),null==nt_19?undefined:'number'=== typeof nt_19?nt_19:"nv_"+nt_19))].nv_startX = nv_pageX;nv_touchInfo[((nt_20=(nv_id),null==nt_20?undefined:'number'=== typeof nt_20?nt_20:"nv_"+nt_20))].nv_startY = nv_pageY;nv_touchInfo[((nt_21=(nv_id),null==nt_21?undefined:'number'=== typeof nt_21?nt_21:"nv_"+nt_21))].nv_lastLeft = nv_left;nv_touchInfo[((nt_22=(nv_id),null==nt_22?undefined:'number'=== typeof nt_22?nt_22:"nv_"+nt_22))].nv_lastTop = nv_top;nv_container.nv_setStyle(({nv_width:nv_width + 'px',nv_height:nv_height + 'px',nv_transform:'translate3d(' + nv_left + 'px,' + nv_top + 'px, 0)',}));return(({nv_width:nv_width,nv_height:nv_height,nv_top:nv_top,nv_left:nv_left,}))};function nv_touchend(nv_event,nv_ins){return(nv_touchmove(nv_event,nv_ins))};function nv_fixOuter(nv_ins,nv_top,nv_left,nv_width,nv_height){var nv_container = nv_ins.nv_selectComponent('#' + nv_outerId);if (nv_container){var nv_data = nv_container.nv_getDataset();var nv_outerWidth = nv_data.nv_width || 0;var nv_outerHeight = nv_data.nv_height || 0;var nv_bottom = nv_top + nv_height;var nv_right = nv_left + nv_width;if (nv_top <= nv_safeArea.nv_top)nv_top = nv_safeArea.nv_top;;if (nv_left <= nv_safeArea.nv_left)nv_left = nv_safeArea.nv_left;;if (nv_bottom >= nv_outerHeight - nv_safeArea.nv_bottom)nv_top = nv_outerHeight - nv_height - nv_safeArea.nv_bottom;;if (nv_right >= nv_outerWidth - nv_safeArea.nv_right)nv_left = nv_outerWidth - nv_width - nv_safeArea.nv_right;};return(({nv_top:nv_top,nv_left:nv_left,}))};nv_module.nv_exports = ({nv_setConfig:nv_setConfig,nv_mergeTouchInfo:nv_mergeTouchInfo,nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,});return nv_module.nv_exports;}

f_['./pages/search_photo/result/result.wxml']={};
f_['./pages/search_photo/result/result.wxml']['price'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/search_photo/result/result.wxml']['price']();
f_['./pages/search_photo/result/result.wxml']['tools'] =f_['./pages/search_photo/result/wxs/tools.wxs'] || nv_require("p_./pages/search_photo/result/wxs/tools.wxs");
f_['./pages/search_photo/result/result.wxml']['tools']();
f_['./pages/search_photo/result/result.wxml']['bussiness'] =f_['./pages/search_photo/result/wxs/bussiness.wxs'] || nv_require("p_./pages/search_photo/result/wxs/bussiness.wxs");
f_['./pages/search_photo/result/result.wxml']['bussiness']();
f_['./pages/search_photo/result/result.wxml']['slide'] =f_['./pages/search_photo/result/wxs/slide.wxs'] || nv_require("p_./pages/search_photo/result/wxs/slide.wxs");
f_['./pages/search_photo/result/result.wxml']['slide']();

f_['./pages/search_photo/result/wxs/bussiness.wxs'] = nv_require("p_./pages/search_photo/result/wxs/bussiness.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_slide = nv_require('p_./pages/search_photo/result/wxs/slide.wxs')();var nv_reachTop = true;function nv_touchstart(nv_event,nv_ins){if (!nv_reachTop)return;;if (nv_getWrap(nv_ins).nv_hasClass('.nores'))return;;return(nv_slide.nv_touchstart(nv_event,nv_ins))};function nv_touchmove(nv_event,nv_ins){if (!nv_reachTop)return;;if (nv_getWrap(nv_ins).nv_hasClass('.nores'))return;;return(nv_slide.nv_touchmove(nv_event,nv_ins))};function nv_touchend(nv_event,nv_ins){if (!nv_reachTop)return;;if (nv_getWrap(nv_ins).nv_hasClass('.nores'))return;;return(nv_slide.nv_touchend(nv_event,nv_ins))};function nv_getWrap(nv_ins){return(nv_ins.nv_selectComponent('.wxapp_wrap'))};nv_module.nv_exports = ({nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,nv_longtap:(function (){return(true)}),nv_scrolltoupper:(function (){nv_reachTop = true}),nv_scroll:(function (nv_event){if (nv_event.nv_detail.nv_scrollTop > 50 && nv_reachTop){nv_reachTop = false}}),});return nv_module.nv_exports;}

f_['./pages/search_photo/result/wxs/slide.wxs'] = nv_require("p_./pages/search_photo/result/wxs/slide.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_minReactHeight = 20;var nv_minTop = 60;var nv_maxTopPersent = 0.6;var nv_startY = 0;var nv_lastTop = nv_minTop;var nv_originTop = 0;var nv_hasMoved = false;var nv_direct = null;function nv_touchstart(nv_event,nv_ins){var nv_touch = nv_event.nv_touches[(0)] || nv_event.nv_changedTouches[(0)];nv_hasMoved = false;nv_startY = nv_touch.nv_pageY || 0;nv_originTop = nv_lastTop};function nv_touchmove(nv_event,nv_ins){var nv_touch = nv_event.nv_touches[(0)] || nv_event.nv_changedTouches[(0)];var nv_height = nv_event.nv_instance.nv_getDataset().nv_height;var nv_dragView = nv_getDragView(nv_ins);var nv_preToTop = !nv_dragView.nv_hasClass('reachTop');var nv_preToBottom = !!nv_dragView.nv_hasClass('reachTop');var nv_pageY = nv_touch.nv_pageY;var nv_top = nv_pageY - nv_startY + nv_lastTop;if (nv_top <= nv_minTop && nv_preToTop){nv_top = nv_minTop} else if (nv_top >= nv_height * nv_maxTopPersent && nv_preToBottom){nv_top = nv_height * nv_maxTopPersent} else {nv_direct = nv_lastTop - nv_top > 0 ? 'up':'down'};if ((nv_preToTop && nv_originTop - nv_top > nv_minReactHeight) || (nv_preToBottom && nv_top - nv_originTop > nv_minReactHeight)){nv_dragView.nv_setStyle(({nv_top:nv_top + 'px',}));if (!nv_hasMoved && nv_preToBottom){nv_setScrollFreeze(nv_ins)};nv_hasMoved = true;nv_startY = nv_pageY;nv_lastTop = nv_top} else {if (nv_hasMoved && nv_preToBottom){nv_setScrollUnfreeze(nv_ins)};nv_hasMoved = false}};function nv_touchend(nv_event,nv_ins){var nv_height = nv_event.nv_instance.nv_getDataset().nv_height;var nv_dragView = nv_getDragView(nv_ins);if (!nv_hasMoved){nv_dragView.nv_setStyle(({nv_transition:'top 0.2s ease',}));if (nv_preToBottom){nv_setScrollUnfreeze(nv_ins)};return};var nv_preToBottom = !!nv_dragView.nv_hasClass('reachTop');var nv_preToTop = !nv_dragView.nv_hasClass('reachTop');if (nv_preToTop && nv_direct == 'up'){nv_dragView.nv_addClass('reachTop');nv_setScrollUnfreeze(nv_ins);nv_lastTop = nv_minTop} else if (nv_preToBottom && nv_direct == 'down'){nv_dragView.nv_removeClass('reachTop');nv_setScrollFreeze(nv_ins);nv_lastTop = nv_height * nv_maxTopPersent};nv_dragView.nv_setStyle(({nv_transition:'top 0.3s ease',}))};function nv_setScrollFreeze(nv_ins,nv_useClass){nv_getGoodList(nv_ins).nv_addClass('forbiddenScroll');nv_ins.nv_callMethod('_wxs_setGoodsScrollFreeze',({nv_res:true,}))};function nv_setScrollUnfreeze(nv_ins,nv_useClass){nv_getGoodList(nv_ins).nv_removeClass('forbiddenScroll');nv_ins.nv_callMethod('_wxs_setGoodsScrollFreeze',({nv_res:false,}))};function nv_getDragView(nv_ins){var nv_id = 'dragView';return(nv_ins.nv_selectComponent('#' + nv_id))};function nv_getGoodList(nv_ins){var nv_id = 'content';return(nv_ins.nv_selectComponent('#' + nv_id))};nv_module.nv_exports = ({nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,});return nv_module.nv_exports;}

f_['./pages/search_photo/result/wxs/tools.wxs'] = nv_require("p_./pages/search_photo/result/wxs/tools.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_modTagCache = ({});function nv_modTagImgSrc(nv_name,nv_isJx){var nv_map = ({'nv_自营':nv_isJx ? 'https://img12.360buyimg.com/img/s48x28_jfs/t1/126287/24/11691/699/5f50e0c6Eea5ee4f3/10f4237fa198c5aa.png':'https://img11.360buyimg.com/jdphoto/s48x28_jfs/t1/12264/37/1979/1085/5c185d6dEba7743da/c5ab4d78f8bf4d90.png','nv_京东物流':nv_isJx ? 'https://img12.360buyimg.com/img/s88x28_jfs/t1/140329/39/7641/1803/5f50de18Ec831f83b/818dbaf0986a473f.png':'https://img11.360buyimg.com/jdphoto/s88x28_jfs/t1/15952/7/2003/5832/5c185dd7E3a752a62/00dfa8da23f5a1fd.png','nv_京东精选':nv_isJx ? 'https://img12.360buyimg.com/img/s92x28_jfs/t1/119451/3/15681/1979/5f50dde8Ec7035e2a/8a39b1171ea9c30c.png':'https://img11.360buyimg.com/jdphoto/s100x28_jfs/t7597/78/1439801434/2667/5d29b409/599cf128N4a0d891e.png',});if (nv_modTagCache[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])return(nv_modTagCache[((nt_1=(nv_name),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))]);;var nv_src = nv_map[((nt_2=(nv_name),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))];if (!nv_src)return(false);;var nv_match = nv_src.nv_match(nv_getRegExp('s(\x5cd{1,4})x'));if (nv_match){nv_modTagCache[((nt_3=(nv_name),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))] = ({nv_src:nv_src,nv_width:(nv_parseInt(nv_match[(1)]) / 2).nv_toFixed(0),});return(nv_modTagCache[((nt_5=(nv_name),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))])}};function nv_recModTagImgSrc(nv_name){var nv_map = ({'nv_1':'https://img11.360buyimg.com/jdphoto/s102x28_jfs/t8488/217/823821809/2368/8468a10d/59af6602N66a24418.png','nv_2':'https://img11.360buyimg.com/jdphoto/s48x28_jfs/t1/12264/37/1979/1085/5c185d6dEba7743da/c5ab4d78f8bf4d90.png','nv_3':'https://img11.360buyimg.com/jdphoto/s48x28_jfs/t27154/326/2525821085/883/401fa607/5c04f3acN34087c51.png','nv_4':'https://img11.360buyimg.com/jdphoto/s88x28_jfs/t1/15952/7/2003/5832/5c185dd7E3a752a62/00dfa8da23f5a1fd.png','nv_5':'https://img11.360buyimg.com/jdphoto/s90x28_jfs/t7945/259/1414728762/2793/9402ea84/599cf0fdNd5cb04aa.png','nv_6':'https://img11.360buyimg.com/jdphoto/s60x28_jfs/t9406/72/302217559/1705/c7ab7c71/59a519ddN62479434.png','nv_10':'https://img11.360buyimg.com/jdphoto/s93x28_jfs/t1/47841/37/15152/6427/5dc4dadeE726eb12f/238c122575414656.png','nv_11':'https://img11.360buyimg.com/jdphoto/s100x28_jfs/t7597/78/1439801434/2667/5d29b409/599cf128N4a0d891e.png','nv_12':'https://img11.360buyimg.com/jdphoto/s114x28_jfs/t1/41343/24/1504/775/5cc69fe3E9bd162d8/337aa4419111166d.png',});if (nv_modTagCache[((nt_6=(nv_name),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))])return(nv_modTagCache[((nt_7=(nv_name),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))]);;var nv_src = nv_map[((nt_8=(nv_name),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))];if (!nv_src)return(false);;var nv_match = nv_src.nv_match(nv_getRegExp('s(\x5cd{1,4})x'));if (nv_match){nv_modTagCache[((nt_9=(nv_name),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))] = ({nv_src:nv_src,nv_width:(nv_parseInt(nv_match[(1)]) / 2).nv_toFixed(0),});return(nv_modTagCache[((nt_11=(nv_name),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))])}};function nv_recIconAdapter(nv_num){var nv_map = ({'nv_1':({nv_name:'满减',nv_type:1,}),'nv_2':({nv_name:'券',nv_type:1,}),'nv_3':({nv_name:'闪购',nv_type:1,}),'nv_4':({nv_name:'新品',nv_type:1,}),'nv_5':({nv_name:'秒杀',nv_type:1,}),'nv_6':({nv_name:'拼购',nv_type:1,}),});return(nv_map[((nt_12=(nv_num),null==nt_12?undefined:'number'=== typeof nt_12?nt_12:"nv_"+nt_12))] ? nv_map[((nt_13=(nv_num),null==nt_13?undefined:'number'=== typeof nt_13?nt_13:"nv_"+nt_13))]:false)};function nv_isPingou(nv_item){return((nv_item.nv_paicon == '6' && nv_item.nv_dpicon.nv_p))};nv_module.nv_exports = ({nv_modTagImgSrc:nv_modTagImgSrc,nv_recModTagImgSrc:nv_recModTagImgSrc,nv_recIconAdapter:nv_recIconAdapter,nv_isPingou:nv_isPingou,});return nv_module.nv_exports;}

var x=['./pages/search_photo/components/canvas-compress/index.wxml'];d_[x[0]]={}
d_[x[0]]["compress"]=function(e,s,r,gg){
var z=gz$gwx37_1()
var b=x[0]+':compress'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search_photo/components/canvas-compress/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'canvas',['id',1,'style',1,'type',2],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search_photo/components/canvas-compress/index.wxml'] = [$gwx37, './pages/search_photo/components/canvas-compress/index.wxml'];else __wxAppCode__['pages/search_photo/components/canvas-compress/index.wxml'] = $gwx37( './pages/search_photo/components/canvas-compress/index.wxml' );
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/search_photo/app.wxss"})();;__wxAppCode__['pages/search_photo/components/canvas-compress/index.wxss'] = setCssToHead([],undefined,{path:"./pages/search_photo/components/canvas-compress/index.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/search_photo/');