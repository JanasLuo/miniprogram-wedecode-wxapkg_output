var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={"m_./pages/market/pages/SpecialToolPage.wxml:M":np_0,"p_./pages/market/utils/scroll-events.wxs":np_1,"p_./pages/market/wzq-hq-page/pages/rank-list/swiper-events.wxs":np_2,"p_./pages/market/wzq-hq-page/pages/stock-rank/mp/swiper-events.wxs":np_3,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/market/pages/SpecialToolPage.wxml']={};
f_['./pages/market/pages/SpecialToolPage.wxml']['CustomScroll'] =f_['./pages/market/utils/scroll-events.wxs'] || nv_require("p_./pages/market/utils/scroll-events.wxs");
f_['./pages/market/pages/SpecialToolPage.wxml']['CustomScroll']();
f_['./pages/market/pages/SpecialToolPage.wxml']['M'] =nv_require("m_./pages/market/pages/SpecialToolPage.wxml:M");
function np_0(){var nv_module={nv_exports:{}};var nv_weappScroll = nv_require('p_./pages/market/utils/scroll-events.wxs')();var nv_timer = null;function nv_onScroll(nv_event,nv_ins){nv_ins.nv_callMethod('onPageScroll',({nv_scrollTop:-nv_event.nv_y,}))};var nv_cancel = nv_weappScroll.nv_onScroll((function (nv_event,nv_instance){nv_onScroll(nv_event,nv_instance)}));return nv_module.nv_exports;}

f_['./pages/market/utils/scroll-events.wxs'] = nv_require("p_./pages/market/utils/scroll-events.wxs");
function np_1(){var nv_module={nv_exports:{}};'use strict';var nv_Easing = ({nv_v1:(function (nv_t){return(1 + --nv_t * nv_t * nv_t * nv_t * nv_t)}),nv_v2:(function (nv_t){return(nv_t * (2 - nv_t))}),nv_v3:(function (nv_t){return(1 - --nv_t * nv_t * nv_t * nv_t)}),});var nv_Utils = ({nv_isUndefined:(function (nv_val){return(typeof nv_val === 'undefined')}),nv_clamp:(function (nv_min,nv_max,nv_val){return(Math.nv_max(nv_min,Math.nv_min(nv_max,nv_val)))}),nv_clonePos:(function (nv_pos){return(({nv_x:nv_pos.nv_x,nv_y:nv_pos.nv_y,}))}),nv_isSamePos:(function (nv_p1,nv_p2){return(nv_p1.nv_x === nv_p2.nv_x && nv_p1.nv_y === nv_p2.nv_y)}),});var nv_options = ({nv_enableScrollX:false,nv_enableScrollY:false,nv_slidingContainerSelector:'.content',nv_damping:0.3,nv_deceleration:0.0015,nv_momentumDuration:1800,nv_momentumOutBoundsDuration:400,nv_bounceDuration:800,});function nv_setOption(nv_userOptions,nv_key){if (!nv_Utils.nv_isUndefined(nv_userOptions[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])){nv_options[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] = nv_userOptions[((nt_2=(nv_key),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))]}};function nv_resolveOptions(nv_userOptions){nv_setOption(nv_userOptions,'slidingContainerSelector');nv_setOption(nv_userOptions,'damping');nv_setOption(nv_userOptions,'bounceDuration')};var nv_ownerInstance;var nv_containerRect;var nv_slidingContainerInstance;var nv_slidingContainerRect;var nv_canScrollX = false;var nv_canScrollY = false;var nv_minTranslateX;var nv_maxTranslateX = 0;var nv_minTranslateY;var nv_maxTranslateY = 0;var nv_pos = ({nv_x:0,nv_y:0,});var nv_startTouch = ({nv_clientX:0,nv_clientY:0,});var nv_startPos = ({nv_x:0,nv_y:0,});var nv_startTimeStamp = 0;var nv_effect = null;var nv_onScrollCallbacks = [];function nv_setTranslate(nv_pos0){nv_pos0.nv_x = Math.nv_round(nv_pos0.nv_x);nv_pos0.nv_y = Math.nv_round(nv_pos0.nv_y);if (nv_Utils.nv_isSamePos(nv_pos0,nv_pos))return;;nv_slidingContainerInstance.nv_setStyle(({'nv_transform':'translateX(' + nv_pos0.nv_x + 'px) translateY(' + nv_pos0.nv_y + 'px)','nv_transition-duration':16 + 'ms','nv_transition-timing-function':'linear',}));nv_pos.nv_x = nv_pos0.nv_x;nv_pos.nv_y = nv_pos0.nv_y;nv_onScrollCallbacks.nv_forEach((function (nv_cb){return(nv_cb(({nv_x:nv_pos.nv_x,nv_y:nv_pos.nv_y,nv_maxScrollDistanceX:nv_minTranslateX * -1,nv_maxScrollDistanceY:nv_minTranslateY * -1,}),nv_ownerInstance))}))};function nv_moveFromTo(nv_fromPos,nv_toPos,nv_duration,nv_timing,nv_onComplete){var nv_aborted = false;var nv_completed = false;nv_fromPos = nv_Utils.nv_clonePos(nv_fromPos);nv_toPos = nv_Utils.nv_clonePos(nv_toPos);if (nv_duration === 0){nv_setTranslate(nv_toPos);nv_ownerInstance.nv_requestAnimationFrame((function (){nv_completed = true;nv_onComplete && nv_onComplete()}))} else {var nv_startTime = Date.nv_now();var nv_disX = nv_toPos.nv_x - nv_fromPos.nv_x;var nv_disY = nv_toPos.nv_y - nv_fromPos.nv_y;var nv_progressX = 1;var nv_progressY = 1;var nv_rAFHandler = function nv_rAFHandler(){if (nv_aborted)return;;var nv_curPos = nv_Utils.nv_clonePos(nv_fromPos);if (nv_canScrollX){nv_progressX = nv_timing.nv_x(nv_Utils.nv_clamp(0,1,(Date.nv_now() - nv_startTime) / nv_duration));nv_curPos.nv_x = nv_disX * nv_progressX + nv_fromPos.nv_x};if (nv_canScrollY){nv_progressY = nv_timing.nv_y(nv_Utils.nv_clamp(0,1,(Date.nv_now() - nv_startTime) / nv_duration));nv_curPos.nv_y = nv_disY * nv_progressY + nv_fromPos.nv_y};nv_setTranslate(nv_curPos);if (nv_progressX < 1 || nv_progressY < 1){nv_ownerInstance.nv_requestAnimationFrame(nv_rAFHandler)} else {nv_completed = true;nv_onComplete && nv_onComplete()}};nv_ownerInstance.nv_requestAnimationFrame(nv_rAFHandler)};if (nv_effect)nv_effect();;nv_effect = function nv_abort(){if (!nv_completed && !nv_aborted){nv_aborted = true}}};function nv_positionCorrection(nv_pos){var nv_correctedPos = ({nv_x:nv_Utils.nv_clamp(nv_minTranslateX,nv_maxTranslateX,nv_pos.nv_x),nv_y:nv_Utils.nv_clamp(nv_minTranslateY,nv_maxTranslateY,nv_pos.nv_y),});if (!nv_Utils.nv_isSamePos(nv_correctedPos,nv_pos)){nv_moveFromTo(nv_pos,nv_correctedPos,nv_options.nv_bounceDuration,({nv_x:nv_Easing.nv_v3,nv_y:nv_Easing.nv_v3,}))}};function nv_setup(nv__options,nv__,nv__ownerInstance,nv_instance){if (!nv__options)return;;nv_resolveOptions(nv__options);nv_ownerInstance = nv__ownerInstance;nv_containerRect = nv_instance.nv_getBoundingClientRect();nv_slidingContainerInstance = nv_ownerInstance.nv_selectComponent(nv_options.nv_slidingContainerSelector).nv_selectComponent('.scroll-wrapper');nv_slidingContainerRect = nv_slidingContainerInstance.nv_getBoundingClientRect();if (nv_slidingContainerRect.nv_width > nv_containerRect.nv_width){nv_canScrollX = nv_Utils.nv_isUndefined(nv__options.nv_enableScrollX) ? true:nv__options.nv_enableScrollX;nv_minTranslateX = (nv_slidingContainerRect.nv_width - nv_containerRect.nv_width) * -1};if (nv_slidingContainerRect.nv_height > nv_containerRect.nv_height){nv_canScrollY = nv_Utils.nv_isUndefined(nv__options.nv_enableScrollY) ? true:nv__options.nv_enableScrollY;nv_minTranslateY = (nv_slidingContainerRect.nv_height - nv_containerRect.nv_height) * -1}};function nv_touchstart(nv_event){nv_startTouch.nv_clientX = nv_event.nv_changedTouches[(0)].nv_clientX;nv_startTouch.nv_clientY = nv_event.nv_changedTouches[(0)].nv_clientY;nv_startPos.nv_x = nv_pos.nv_x;nv_startPos.nv_y = nv_pos.nv_y;nv_startTimeStamp = nv_event.nv_timeStamp;if (nv_effect){nv_effect();nv_effect = null}};function nv_touchmove(nv_event){var nv_deltaX = nv_event.nv_changedTouches[(0)].nv_clientX - nv_startTouch.nv_clientX;var nv_deltaY = nv_event.nv_changedTouches[(0)].nv_clientY - nv_startTouch.nv_clientY;var nv_x = nv_startPos.nv_x;var nv_y = nv_startPos.nv_y;if (nv_canScrollX){nv_x += nv_deltaX;if (nv_x > nv_maxTranslateX){nv_x = nv_maxTranslateX + nv_options.nv_damping * (nv_x - nv_maxTranslateX)} else if (nv_x < nv_minTranslateX){nv_x = nv_minTranslateX + nv_options.nv_damping * (nv_x - nv_minTranslateX)}};if (nv_canScrollY){nv_y += nv_deltaY;if (nv_y > nv_maxTranslateY){nv_y = nv_maxTranslateY + nv_options.nv_damping * (nv_y - nv_maxTranslateY)} else if (nv_y < nv_minTranslateY){nv_y = nv_minTranslateY + nv_options.nv_damping * (nv_y - nv_minTranslateY)}};nv_setTranslate(({nv_x:nv_x,nv_y:nv_y,}))};function nv_touchend(nv_event){var nv_minMovingDistance = 15;var nv_maxMovingDuration = 300;var nv_finalPos = ({nv_x:nv_pos.nv_x,nv_y:nv_pos.nv_y,});if (nv_Utils.nv_isSamePos(nv_finalPos,nv_startPos))return;;var nv_eventDuration = nv_event.nv_timeStamp - nv_startTimeStamp;if (nv_eventDuration > nv_maxMovingDuration){nv_positionCorrection(nv_finalPos);return};var nv_distanceX = Math.nv_abs(nv_finalPos.nv_x - nv_startPos.nv_x);var nv_distanceY = Math.nv_abs(nv_finalPos.nv_y - nv_startPos.nv_y);var nv_durationX = 0;var nv_durationY = 0;var nv_timingX = nv_Easing.nv_v1;var nv_timingY = nv_Easing.nv_v1;var nv_calculateMomentum = function nv_calculateMomentum(nv_start,nv_end,nv_distance){var nv_speed = nv_distance / nv_eventDuration;var nv_dir = nv_end - nv_start > 0 ? 1:-1;var nv_duration = Math.nv_min(nv_options.nv_momentumDuration,(nv_speed * 2) / nv_options.nv_deceleration);var nv_delta = Math.nv_pow(nv_speed,2) / nv_options.nv_deceleration * nv_dir;return(({nv_duration:nv_duration,nv_delta:nv_delta,}))};if (nv_canScrollX && nv_distanceX > nv_minMovingDistance && nv_finalPos.nv_x <= nv_maxTranslateX && nv_finalPos.nv_x >= nv_minTranslateX){var nv_result = nv_calculateMomentum(nv_startPos.nv_x,nv_pos.nv_x,nv_distanceX);nv_durationX = nv_result.nv_duration;nv_finalPos.nv_x += nv_result.nv_delta;if (nv_finalPos.nv_x > nv_maxTranslateX || nv_finalPos.nv_x < nv_minTranslateX){nv_durationX = nv_options.nv_momentumOutBoundsDuration;nv_timingX = nv_Easing.nv_v2;var nv_beyondDis = nv_containerRect.nv_width / 6;if (nv_finalPos.nv_x > nv_maxTranslateX){nv_finalPos.nv_x = nv_maxTranslateX + nv_beyondDis} else {nv_finalPos.nv_x = nv_minTranslateX + nv_beyondDis * -1}}};if (nv_canScrollY && nv_distanceY > nv_minMovingDistance && nv_finalPos.nv_y >= nv_minTranslateY && nv_finalPos.nv_y <= nv_maxTranslateY){var nv_result = nv_calculateMomentum(nv_startPos.nv_y,nv_pos.nv_y,nv_distanceY);nv_durationY = nv_result.nv_duration;nv_finalPos.nv_y += nv_result.nv_delta;if (nv_finalPos.nv_y > nv_maxTranslateY || nv_finalPos.nv_y < nv_minTranslateY){nv_durationY = nv_options.nv_momentumOutBoundsDuration;nv_timingY = nv_Easing.nv_v2;var nv_beyondDis = nv_containerRect.nv_height / 6;if (nv_finalPos.nv_y > nv_maxTranslateY){nv_finalPos.nv_y = nv_maxTranslateY + nv_beyondDis} else {nv_finalPos.nv_y = nv_minTranslateY + nv_beyondDis * -1}}};nv_moveFromTo(nv_pos,nv_finalPos,Math.nv_max(nv_durationX,nv_durationY),({nv_x:nv_timingX,nv_y:nv_timingY,}),(function (){nv_positionCorrection(nv_finalPos)}))};function nv_onScroll(nv_callback){nv_onScrollCallbacks.nv_push(nv_callback);return(function nv_cancel(){var nv_idx = nv_onScrollCallbacks.nv_indexOf(nv_callback);if (nv_idx !== 1){nv_onScrollCallbacks.nv_splice(nv_idx,1)}})};var nv_index = ({nv_setup:nv_setup,nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,nv_onScroll:nv_onScroll,nv_setTranslate:nv_setTranslate,});nv_module.nv_exports = nv_index;return nv_module.nv_exports;}

f_['./pages/market/wzq-hq-page/pages/rank-list/mp/index.wxml']={};
f_['./pages/market/wzq-hq-page/pages/rank-list/mp/index.wxml']['events'] =f_['./pages/market/wzq-hq-page/pages/rank-list/swiper-events.wxs'] || nv_require("p_./pages/market/wzq-hq-page/pages/rank-list/swiper-events.wxs");
f_['./pages/market/wzq-hq-page/pages/rank-list/mp/index.wxml']['events']();

f_['./pages/market/wzq-hq-page/pages/rank-list/swiper-events.wxs'] = nv_require("p_./pages/market/wzq-hq-page/pages/rank-list/swiper-events.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_lastTouchX = 0;var nv_shouldMove = true;var nv_moveStartX = 0;var nv_startX = 0;var nv_startY = 0;var nv_endX = 0;var nv_endY = 0;nv_module.nv_exports = ({nv_touchstart:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){var nv_touch = nv_event.nv_touches[(0)];nv_moveStartX = nv_touch.nv_pageX;nv_lastTouchX = nv_moveStartX;nv_startX = nv_touch.nv_clientX;nv_startY = nv_touch.nv_clientY}}),nv_touchmove:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){var nv_touch = nv_event.nv_touches[(0)];nv_endX = nv_touch.nv_clientX;nv_endY = nv_touch.nv_clientY;var nv_changeDelta = nv_touch.nv_pageX - nv_lastTouchX;var nv_startDelta = nv_moveStartX - nv_touch.nv_pageX;var nv_deltaX = nv_endX - nv_startX;var nv_deltaY = nv_endY - nv_startY;if (Math.nv_abs(nv_deltaX) < Math.nv_abs(nv_deltaY)){return(true)};if (nv_event.nv_currentTarget.nv_dataset.nv_first){if (nv_shouldMove){if (nv_startDelta > 0){nv_shouldMove = true} else {nv_shouldMove = nv_changeDelta < 0}}};if (nv_event.nv_currentTarget.nv_dataset.nv_last){if (nv_shouldMove){if (nv_startDelta < 0){nv_shouldMove = true} else {nv_shouldMove = nv_changeDelta > 0}}};nv_lastTouchX = nv_event.nv_touches[(0)].nv_pageX;return(nv_shouldMove)}}),nv_touchend:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){nv_lastTouchX = 0;nv_shouldMove = true;nv_startX = 0;nv_startY = 0;nv_endX = 0;nv_endY = 0}}),});return nv_module.nv_exports;}

f_['./pages/market/wzq-hq-page/pages/stock-rank/mp/index.wxml']={};
f_['./pages/market/wzq-hq-page/pages/stock-rank/mp/index.wxml']['events'] =f_['./pages/market/wzq-hq-page/pages/stock-rank/mp/swiper-events.wxs'] || nv_require("p_./pages/market/wzq-hq-page/pages/stock-rank/mp/swiper-events.wxs");
f_['./pages/market/wzq-hq-page/pages/stock-rank/mp/index.wxml']['events']();

f_['./pages/market/wzq-hq-page/pages/stock-rank/mp/swiper-events.wxs'] = nv_require("p_./pages/market/wzq-hq-page/pages/stock-rank/mp/swiper-events.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_lastTouchX = 0;var nv_shouldMove = true;var nv_moveStartX = 0;var nv_startX = 0;var nv_startY = 0;var nv_endX = 0;var nv_endY = 0;nv_module.nv_exports = ({nv_touchstart:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){var nv_touch = nv_event.nv_touches[(0)];nv_moveStartX = nv_touch.nv_pageX;nv_lastTouchX = nv_moveStartX;nv_startX = nv_touch.nv_clientX;nv_startY = nv_touch.nv_clientY}}),nv_touchmove:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){var nv_touch = nv_event.nv_touches[(0)];nv_endX = nv_touch.nv_clientX;nv_endY = nv_touch.nv_clientY;var nv_changeDelta = nv_touch.nv_pageX - nv_lastTouchX;var nv_startDelta = nv_moveStartX - nv_touch.nv_pageX;var nv_deltaX = nv_endX - nv_startX;var nv_deltaY = nv_endY - nv_startY;if (Math.nv_abs(nv_deltaX) < Math.nv_abs(nv_deltaY)){return(true)};if (nv_event.nv_currentTarget.nv_dataset.nv_first){if (nv_shouldMove){if (nv_startDelta > 0){nv_shouldMove = true} else {nv_shouldMove = nv_changeDelta < 0}}};if (nv_event.nv_currentTarget.nv_dataset.nv_last){if (nv_shouldMove){if (nv_startDelta < 0){nv_shouldMove = true} else {nv_shouldMove = nv_changeDelta > 0}}};nv_lastTouchX = nv_event.nv_touches[(0)].nv_pageX;return(nv_shouldMove)}}),nv_touchend:(function (nv_event){if (nv_event.nv_currentTarget.nv_dataset.nv_first || nv_event.nv_currentTarget.nv_dataset.nv_last){nv_lastTouchX = 0;nv_shouldMove = true;nv_startX = 0;nv_startY = 0;nv_endX = 0;nv_endY = 0}}),});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx7();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/market/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/market/');