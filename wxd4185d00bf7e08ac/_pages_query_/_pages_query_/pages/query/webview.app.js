var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27 || [];
function gz$gwx27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_1)return __WXML_GLOBAL__.ops_cached.$gwx27_1
__WXML_GLOBAL__.ops_cached.$gwx27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dialog-swiper'])
Z([3,'swiper-zone'])
Z([3,'onPreviewSwiperChange'])
Z([3,'preview-swiper'])
Z([[7],[3,'packagePreviewActiveIndicator']])
Z([[7],[3,'packagePreviewImgs']])
Z([3,'index'])
Z([3,'preview-swiper-item'])
Z([3,'preview-pic'])
Z([a,[3,'background-image:url(\x27'],[[7],[3,'item']],[3,'\x27);']])
Z([[2,'>'],[[6],[[7],[3,'packagePreviewImgs']],[3,'length']],[1,1]])
Z([3,'more-dots'])
Z(z[5])
Z(z[6])
Z([a,[3,'more-dots-item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'packagePreviewActiveIndicator']]],[1,'active'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx27_1);return __WXML_GLOBAL__.ops_cached.$gwx27_1
}
__WXML_GLOBAL__.ops_set.$gwx27=z;
__WXML_GLOBAL__.ops_init.$gwx27=true;
var nv_require=function(){var nnm={"p_./pages/query/order-detail/components/slide-panel/slide.wxs":np_0,"p_./pages/query/order-detail/components/slide-tips/slide-tips.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/query/cancel-order-option/cancel-order-option.wxml']={};
f_['./pages/query/cancel-order-option/cancel-order-option.wxml']['bookingDetailWxs'] =f_['./utils/wxs/booking-detail.wxs'] || nv_require("p_./utils/wxs/booking-detail.wxs");
f_['./pages/query/cancel-order-option/cancel-order-option.wxml']['bookingDetailWxs']();

f_['./pages/query/order-detail/booking-detail/booking-detail.wxml']={};
f_['./pages/query/order-detail/booking-detail/booking-detail.wxml']['addService'] =f_['./utils/wxs/booking-detail.wxs'] || nv_require("p_./utils/wxs/booking-detail.wxs");
f_['./pages/query/order-detail/booking-detail/booking-detail.wxml']['addService']();
f_['./pages/query/order-detail/booking-detail/booking-detail.wxml']['encrypted'] =f_['./utils/wxs/encrypted.wxs'] || nv_require("p_./utils/wxs/encrypted.wxs");
f_['./pages/query/order-detail/booking-detail/booking-detail.wxml']['encrypted']();

f_['./pages/query/order-detail/components/slide-panel/slide-panel.wxml']={};
f_['./pages/query/order-detail/components/slide-panel/slide-panel.wxml']['wxs'] =f_['./pages/query/order-detail/components/slide-panel/slide.wxs'] || nv_require("p_./pages/query/order-detail/components/slide-panel/slide.wxs");
f_['./pages/query/order-detail/components/slide-panel/slide-panel.wxml']['wxs']();

f_['./pages/query/order-detail/components/slide-panel/slide.wxs'] = nv_require("p_./pages/query/order-detail/components/slide-panel/slide.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_utils = nv_require('p_./utils/wxs/utils.wxs')();var nv_growTranslateY = 0;var nv_shrinkTranslateY = 0;var nv_prevTranslateY = 0;var nv_translateY = 0;var nv_startTime = 0;var nv_startPoint = null;var nv_currentPoint = null;var nv_moving = false;var nv_slideable = true;var nv_moveAtEndPoint = false;var nv_DIR = ({nv_UP:-1,nv_DOWN:1,nv_UNKNOWN:0,'nv_-1':'UP','nv_1':'DOWN','nv_0':'UNKNOWN',});var nv_hooks = ({nv_beforeSlide:'beforeSlide',nv_onSlide:'onSlide',nv_afterSlide:'afterSlide',nv_cancelSlide:'cancelSlide',nv_toggle:'toggle',});var nv_jsCallableMethods = ({nv_isExpand:nv_isExpand,nv_slideUp:nv_slideUp,nv_slideDown:nv_slideDown,});var nv_setStateObservers = ({nv_isExpand:nv_isExpandObserver,});var nv_timingFunctions = ({nv_linear:function nv_linear(nv_t,nv_s,nv_e,nv_d){return((nv_e - nv_s) * nv_t / nv_d + nv_s)},nv_easeIn:function nv_easeIn(nv_t,nv_s,nv_e,nv_d){nv_t = nv_t / nv_d;return((nv_e - nv_s) * nv_t * nv_t + nv_s)},nv_easeOut:function nv_easeOut(nv_t,nv_s,nv_e,nv_d){nv_t = nv_t / nv_d;return(-(nv_e - nv_s) * nv_t * (nv_t - 2) + nv_s)},nv_easeInOut:function nv_easeInOut(nv_t,nv_s,nv_e,nv_d){nv_t = 2 * nv_t / nv_d;if (nv_t < 1){return((nv_e - nv_s) / 2 * nv_t * nv_t + nv_s)};nv_t--;return(-(nv_e - nv_s) / 2 * (nv_t * (nv_t - 2) - 1) + nv_s)},});function nv_getState(nv_instance,nv_key){var nv_state = nv_instance.nv_getState() || ({});return(typeof nv_key === 'string' ? nv_state[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]:nv_state)};function nv_setState(nv_instance,nv_key,nv_value){var nv_state = nv_getState(nv_instance);var nv_prevState = nv_state[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];var nv_nextState = nv_value;nv_state[((nt_2=(nv_key),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] = nv_nextState;var nv_observer = nv_setStateObservers[((nt_3=(nv_key),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))];if (typeof nv_observer === 'function' && nv_prevState !== nv_nextState){nv_observer(nv_instance,nv_nextState,nv_prevState)}};function nv_resetData(){nv_startTime = 0;nv_startPoint = null;nv_currentPoint = null;nv_moving = false};function nv_invokeHook(nv_instance,nv_hook,nv_payload){nv_instance.nv_callMethod('invokeHook',({nv_hook:nv_hook,nv_payload:nv_payload,}))};function nv_genHookPayload(nv_dir,nv_y){var nv_key = nv_DIR[((nt_4=(nv_JSON.nv_stringify(nv_dir)),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))];var nv_unknown = nv_key === undefined;var nv_payload = ({nv_direction:nv_unknown ? nv_DIR.nv_UNKNOWN:nv_DIR[((nt_5=(nv_key),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))],nv_directionText:nv_unknown ? nv_DIR[((nt_6=(nv_DIR.nv_UNKNOWN),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]:nv_key,nv_y:nv_y,});return(nv_payload)};function nv_now(){return(nv_getDate().nv_getTime())};function nv_getSlidePanelNode(nv_instance){return(nv_instance.nv_selectComponent('.slide-panel'))};function nv_getDataset(nv_instance){return(nv_getSlidePanelNode(nv_instance).nv_getDataset())};function nv_getPoint(nv_e){var nv_touch = nv_e ? nv_e.nv_touches[(0)] || nv_e.nv_changedTouches[(0)]:null;return(nv_touch ? ({nv_x:nv_touch.nv_pageX,nv_y:nv_touch.nv_pageY,}):null)};function nv_getTransformOnComputedStyleReturnNull(nv_instance,nv_node){var nv_rect = nv_node.nv_getBoundingClientRect();var nv_dataset = nv_getDataset(nv_instance);var nv_windowSize = (nv_dataset.nv_windowSize || '0, 0').nv_split(',').nv_map((function (nv_n){return(nv_parseInt(nv_n,10) || 0)}));var nv_topPosition = nv_windowSize[(1)] - nv_rect.nv_height;var nv_y = nv_rect.nv_top > nv_topPosition ? nv_shrinkTranslateY:0;return('matrix(1, 0, 0, 1, 0, ' + nv_y + ')')};function nv_getCurrentTranslateY(nv_instance){var nv_node = nv_getSlidePanelNode(nv_instance);var nv_style = nv_node.nv_getComputedStyle(['transform']);var nv_transform = nv_style && nv_style.nv_transform ? nv_style.nv_transform:'';if (!nv_transform){nv_transform = nv_getTransformOnComputedStyleReturnNull(nv_instance,nv_node)};var nv_value = nv_parseFloat(nv_transform.nv_split(',').nv_pop());return(nv_isNaN(nv_value) ? 0:Math.nv_floor(nv_value))};function nv_getDirection(nv_p1,nv_p2){var nv_dx = nv_p2.nv_x - nv_p1.nv_x;var nv_dy = nv_p2.nv_y - nv_p1.nv_y;var nv_dir = Math.nv_floor(Math.nv_atan2(nv_dy,nv_dx) / 4);return(nv_dir < 0 ? nv_DIR.nv_UP:nv_DIR.nv_DOWN)};function nv_getDistance(nv_p1,nv_p2){return(Math.nv_abs(nv_p2.nv_y - nv_p1.nv_y))};function nv_getDuration(nv_instance){var nv_defaultDuration = 350;var nv_dataset = nv_getDataset(nv_instance);return(nv_parseInt(nv_dataset.nv_duration,10) || nv_defaultDuration)};function nv_getTimingFunction(nv_instance){var nv_defaultFunction = nv_timingFunctions.nv_easeOut;var nv_dataset = nv_getDataset(nv_instance);return(nv_timingFunctions[((nt_10=(nv_dataset.nv_ease),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))] || nv_defaultFunction)};function nv_getGrowDistance(){return(Math.nv_abs(nv_growTranslateY - nv_shrinkTranslateY))};function nv_getCriticalVelocity(){var nv_CRITICAL_VELOCITY = 0.5;return(nv_CRITICAL_VELOCITY)};function nv_getCriticalDistance(){var nv_CRITICAL_DISTANCE_RATIO = 0.3;var nv_distance = nv_getGrowDistance();return(Math.nv_floor(nv_distance * nv_CRITICAL_DISTANCE_RATIO))};function nv_formatTranslateY(nv_y){var nv_min = nv_growTranslateY;var nv_max = nv_shrinkTranslateY;return(Math.nv_floor(nv_y < nv_min ? nv_min:(nv_y > nv_max ? nv_max:nv_y)))};function nv_translate3d(nv_y){return(['translate3d(0',nv_y + 'px','0)'].nv_join(','))};function nv_setSlidePanelTranslateY(nv_instance,nv_translateY){var nv_y = nv_formatTranslateY(nv_translateY);if (nv_isNaN(nv_y)){return};nv_getSlidePanelNode(nv_instance).nv_setStyle(({nv_transform:nv_translate3d(nv_y),}));nv_prevTranslateY = nv_y};function nv_isAtTheEnd(nv_dir,nv_y){var nv_y0 = nv_dir === nv_DIR.nv_UP ? nv_growTranslateY:nv_shrinkTranslateY;return(nv_dir * (nv_y - nv_y0) >= 0)};function nv_slide2(nv_instance,nv_y1,nv_y2,nv_duration,nv_cb){if (nv_moving || nv_y1 === nv_y2){return};var nv_start = 0;function nv_move(nv_time){nv_time = nv_time || nv_now();if (!nv_start){nv_start = nv_time};var nv_t = nv_time - nv_start;var nv_dir = nv_getDirection(({nv_x:0,nv_y:nv_y1,}),({nv_x:0,nv_y:nv_y2,}));var nv_end = Math.nv_round(nv_t) >= nv_duration;var nv_timingFunction = nv_getTimingFunction(nv_instance);var nv_y = nv_end ? nv_y2:nv_timingFunction(nv_t,nv_y1,nv_y2,nv_duration);nv_setSlidePanelTranslateY(nv_instance,nv_y);nv_invokeHook(nv_instance,nv_hooks.nv_onSlide,nv_genHookPayload(nv_dir,nv_y));if (nv_end){nv_moving = false;nv_setState(nv_instance,'isExpand',nv_y <= nv_growTranslateY);typeof nv_cb === 'function' && nv_cb(nv_y)} else {nv_instance.nv_requestAnimationFrame(nv_move)}};nv_moving = true;nv_instance.nv_requestAnimationFrame(nv_move)};function nv_slideUp(nv_instance){if (nv_isExpand(nv_instance)){return};nv_slide2(nv_instance,nv_shrinkTranslateY,nv_growTranslateY,nv_getDuration(nv_instance),(function (nv_y){nv_invokeHook(nv_instance,nv_hooks.nv_afterSlide,nv_genHookPayload(nv_DIR.nv_UP,nv_y))}))};function nv_slideDown(nv_instance){if (!nv_isExpand(nv_instance)){return};nv_slide2(nv_instance,nv_growTranslateY,nv_shrinkTranslateY,nv_getDuration(nv_instance),(function (nv_y){nv_invokeHook(nv_instance,nv_hooks.nv_afterSlide,nv_genHookPayload(nv_DIR.nv_DOWN,nv_y))}))};function nv_isExpand(nv_instance){return(!!nv_getState(nv_instance,'isExpand'))};function nv_isExpandObserver(nv_instance,nv_value,nv_oldValue){nv_invokeHook(nv_instance,nv_hooks.nv_toggle,({nv_isExpand:nv_value,}))};function nv_onTouchStart(nv_event,nv_instance){if (!nv_slideable){return};var nv_point = nv_getPoint(nv_event);if (!nv_point){return};nv_startPoint = nv_point;nv_startTime = nv_now();nv_translateY = nv_getCurrentTranslateY(nv_instance);nv_prevTranslateY = nv_translateY;nv_invokeHook(nv_instance,nv_hooks.nv_beforeSlide,nv_genHookPayload(nv_DIR.nv_UNKNOWN,nv_point.nv_y))};function nv_onTouchMove(nv_event,nv_instance){if (!nv_slideable || nv_moveAtEndPoint){return};var nv_point = nv_getPoint(nv_event);if (!nv_point || !nv_startPoint){return};nv_currentPoint = nv_point;var nv_dir = nv_getDirection(nv_startPoint,nv_currentPoint);if (nv_isAtTheEnd(nv_dir,nv_translateY)){return(nv_invokeHook(nv_instance,nv_hooks.nv_cancelSlide,nv_genHookPayload(nv_dir,nv_point.nv_y)))};var nv_dy = nv_dir * nv_getDistance(nv_startPoint,nv_currentPoint);var nv_y = nv_formatTranslateY(nv_translateY + nv_dy);nv_setSlidePanelTranslateY(nv_instance,nv_y);nv_invokeHook(nv_instance,nv_hooks.nv_onSlide,nv_genHookPayload(nv_dir,nv_y));if (nv_y <= nv_growTranslateY || nv_y >= nv_shrinkTranslateY){nv_moveAtEndPoint = true;nv_setState(nv_instance,'isExpand',nv_y <= nv_growTranslateY);nv_invokeHook(nv_instance,nv_hooks.nv_afterSlide,nv_genHookPayload(nv_dir,nv_y))};return(false)};function nv_onTouchEnd(nv_event,nv_instance){if (!nv_slideable){return};var nv_point = nv_getPoint(nv_event) || nv_currentPoint;if (!nv_startPoint || !nv_point){return};nv_moveAtEndPoint = false;var nv_y0 = nv_prevTranslateY;var nv_dir = nv_getDirection(nv_startPoint,nv_point);if (nv_isAtTheEnd(nv_dir,nv_y0)){nv_setState(nv_instance,'isExpand',nv_y0 <= nv_growTranslateY);nv_resetData();return(nv_invokeHook(nv_instance,nv_hooks.nv_cancelSlide,nv_genHookPayload(nv_dir,nv_y0)))};var nv_CRITICAL_VELOCITY = nv_getCriticalVelocity();var nv_CRITICAL_DISTANCE = nv_getCriticalDistance();var nv_ds = nv_getGrowDistance();var nv_duration = Math.nv_round((nv_ds - nv_y0) * nv_getDuration(nv_instance) / nv_ds);var nv_s = nv_getDistance(nv_startPoint,nv_point);var nv_t = nv_now() - nv_startTime;var nv_v = nv_s / nv_t;var nv_isGrow = nv_s >= nv_CRITICAL_DISTANCE || nv_v >= nv_CRITICAL_VELOCITY;var nv_y1 = nv_isGrow ? nv_growTranslateY:nv_shrinkTranslateY;if (nv_dir === nv_DIR.nv_DOWN){nv_y1 = nv_isGrow ? nv_shrinkTranslateY:nv_growTranslateY};nv_slide2(nv_instance,nv_y0,nv_y1,nv_duration,(function (nv_y){var nv_hook = nv_event.nv_type === 'touchcancel' ? nv_hooks.nv_cancelSlide:nv_hooks.nv_afterSlide;nv_invokeHook(nv_instance,nv_hook,nv_genHookPayload(nv_dir,nv_y));nv_resetData()}))};function nv_onTouchCancel(nv_event,nv_instance){return(nv_onTouchEnd(nv_event,nv_instance))};function nv_watchGrowTranslateY(nv_value,nv_oldValue,nv_ownerInstance,nv_instance){if (nv_value !== undefined && nv_value !== nv_oldValue){nv_growTranslateY = Math.nv_floor(nv_parseFloat(nv_value))};nv_setState(nv_ownerInstance,'isExpand',false)};function nv_watchShrinkTranslateY(nv_value,nv_oldValue){if (nv_value !== undefined && nv_value !== nv_oldValue){nv_shrinkTranslateY = Math.nv_floor(nv_parseFloat(nv_value))}};function nv_watchSlideable(nv_value,nv_oldValue){if (nv_value !== undefined && nv_value !== nv_oldValue){nv_slideable = !!nv_value}};function nv_watchCallWxsMethod(nv_options,nv_oldOptions,nv_ownerInstance){if (!nv_utils.nv_isObject(nv_options)){return};var nv_fn = nv_jsCallableMethods[((nt_11=(nv_options.nv_method),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))];if (typeof nv_fn !== 'function'){return};var nv_id = nv_options.nv_id;var nv_result = nv_fn(nv_ownerInstance,nv_options.nv_params);nv_id && nv_ownerInstance.nv_callMethod('resolveCallWxsPromise',({nv_id:nv_id,nv_result:nv_result,}))};nv_module.nv_exports = ({nv_onTouchStart:nv_onTouchStart,nv_onTouchMove:nv_onTouchMove,nv_onTouchEnd:nv_onTouchEnd,nv_onTouchCancel:nv_onTouchCancel,nv_watchGrowTranslateY:nv_watchGrowTranslateY,nv_watchShrinkTranslateY:nv_watchShrinkTranslateY,nv_watchSlideable:nv_watchSlideable,nv_watchCallWxsMethod:nv_watchCallWxsMethod,});return nv_module.nv_exports;}

f_['./pages/query/order-detail/components/slide-tips/slide-tips.wxml']={};
f_['./pages/query/order-detail/components/slide-tips/slide-tips.wxml']['wxs'] =f_['./pages/query/order-detail/components/slide-tips/slide-tips.wxs'] || nv_require("p_./pages/query/order-detail/components/slide-tips/slide-tips.wxs");
f_['./pages/query/order-detail/components/slide-tips/slide-tips.wxml']['wxs']();

f_['./pages/query/order-detail/components/slide-tips/slide-tips.wxs'] = nv_require("p_./pages/query/order-detail/components/slide-tips/slide-tips.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_isObject(nv_value){return(nv_value && typeof nv_value === 'object')};function nv_isEqual(nv_x,nv_y){if (typeof nv_x !== 'number' || typeof nv_y !== 'number'){return(false)};if (nv_isNaN(nv_x) || nv_isNaN(nv_y)){return(false)};var nv_EPSILON = Math.nv_pow(2,-52);return(Math.nv_abs(nv_x - nv_y) < nv_EPSILON)};function nv_now(){return(nv_getDate().nv_getTime())};function nv_mySetInterval(nv_instance,nv_timerHandler,nv_timeout){if (typeof nv_timerHandler !== 'function'){return(0)};var nv_id = nv_instance.nv_setTimeout((function (){nv_mySetInterval(nv_instance,nv_timerHandler,nv_timeout)}),nv_timeout);nv_timerHandler(nv_id);return(nv_id)};function nv_myClearInterval(nv_instance,nv_id){nv_instance.nv_clearTimeout(nv_id)};function nv_linear(nv_time,nv_x1,nv_x2,nv_duration){return((nv_x2 - nv_x1) * nv_time / nv_duration + nv_x1)};function nv_getState(nv_instance){var nv_state = nv_instance.nv_getState(nv_instance);return(nv_isObject(nv_state) ? nv_state:({}))};function nv_setState(nv_instance,nv_key,nv_value){var nv_state = nv_getState(nv_instance);var nv_observers = nv_state.nv_observers;var nv_observer = nv_observers ? nv_observers[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]:null;var nv_oldValue = nv_state[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];nv_state[((nt_2=(nv_key),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] = nv_value;typeof nv_observer === 'function' && nv_observer(nv_instance,nv_value,nv_oldValue)};function nv_getNode(nv_instance,nv_selector){var nv_node = nv_instance.nv_selectComponent(nv_selector);return(nv_node || null)};function nv_getNodeStyle(nv_instance,nv_selector,nv_attrs){var nv_node = nv_getNode(nv_instance,nv_selector);if (!nv_node){return(({}))};var nv_style = nv_node.nv_getComputedStyle(nv_attrs);return(nv_isObject(nv_style) ? nv_style:({}))};function nv_getNodeWidth(nv_instance,nv_selector){var nv_style = nv_getNodeStyle(nv_instance,nv_selector,['width']);var nv_width = Math.nv_ceil(nv_parseFloat(nv_style.nv_width));return(nv_isNaN(nv_width) || nv_width < 0 ? 0:nv_width)};function nv_getSlideViewportWidth(nv_instance){return(nv_getNodeWidth(nv_instance,'.slide-viewport'))};function nv_setTranslateX(nv_instance,nv_node,nv_translateX){if (!nv_node){return};var nv_x = nv_parseFloat(nv_translateX);if (nv_isNaN(nv_x)){return};var nv_transform = 'translate3d(' + nv_x + 'px,0,0)';nv_node.nv_setStyle(({nv_transform:nv_transform,}))};function nv_setSlider1TranslateX(nv_instance,nv_translateX){var nv_node = nv_getNode(nv_instance,'.slider1');return(nv_setTranslateX(nv_instance,nv_node,nv_translateX))};function nv_setSlider2TranslateX(nv_instance,nv_translateX){var nv_node = nv_getNode(nv_instance,'.slider2');return(nv_setTranslateX(nv_instance,nv_node,nv_translateX))};function nv_initObservers(nv_instance){var nv_observers = ({nv_slider1TranslateX:nv_setSlider1TranslateX,nv_slider2TranslateX:nv_setSlider2TranslateX,});nv_setState(nv_instance,'observers',nv_observers)};function nv_initJsCallableHooks(nv_instance){if (nv_getState(nv_instance).nv_jsCallableHooks){return};var nv_asyncFunctions = [nv_restart,nv_pause];for(var nv_i = 0;nv_i < nv_asyncFunctions.nv_length;nv_i++){nv_asyncFunctions[((nt_3=(nv_i),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))].nv_isAsync = true};var nv_jsCallableHooks = ({nv_attached:nv_onComponentAttached,nv_detached:nv_onComponentDetached,nv_ready:nv_onComponentReady,nv_rerender:nv_onRerender,nv_restart:nv_restart,nv_play:nv_play,nv_pause:nv_pause,nv_init:nv_init,});nv_setState(nv_instance,'jsCallableHooks',nv_jsCallableHooks)};function nv_initState(nv_instance){nv_setState(nv_instance,'componentAttached',false);nv_setState(nv_instance,'componentReady',false);nv_setState(nv_instance,'componentAttached',false);nv_setState(nv_instance,'slider1Width',0);nv_setState(nv_instance,'slider1TranslateX',0);nv_setState(nv_instance,'slider1Playing',false);nv_setState(nv_instance,'slider1Paused',false);nv_setState(nv_instance,'slider2Width',0);nv_setState(nv_instance,'slider2TranslateX',0);nv_setState(nv_instance,'slider2Playing',false);nv_setState(nv_instance,'slider2Paused',false);nv_initObservers(nv_instance);nv_initJsCallableHooks(nv_instance)};function nv_onComponentAttached(nv_instance){nv_initState(nv_instance);nv_setState(nv_instance,'componentAttached',true)};function nv_onComponentDetached(nv_instance){nv_pause(nv_instance)};function nv_onComponentReady(nv_instance){var nv_slideViewportWidth = nv_getSlideViewportWidth(nv_instance);nv_setState(nv_instance,'componentReady',true);nv_setState(nv_instance,'slideViewportWidth',nv_slideViewportWidth);nv_setState(nv_instance,'slider1TranslateX',nv_slideViewportWidth);nv_setState(nv_instance,'slider2TranslateX',nv_slideViewportWidth)};function nv_init(nv_instance,nv_params){var nv_state = nv_getState(nv_instance);var nv_size = nv_isObject(nv_params) ? nv_parseInt(nv_params.nv_size,10):0;if (nv_state.nv_inited || nv_isNaN(nv_size) || nv_size <= 0){return};var nv_slider1Width = nv_getNodeWidth(nv_instance,'.slider1');var nv_slider2Width = nv_getNodeWidth(nv_instance,'.slider2');nv_setState(nv_instance,'inited',true);nv_setState(nv_instance,'slider1TranslateX',nv_state.nv_slideViewportWidth);nv_setState(nv_instance,'slider2TranslateX',nv_state.nv_slideViewportWidth);nv_setState(nv_instance,'slider1Width',nv_slider1Width);nv_setState(nv_instance,'slider2Width',nv_slider2Width);nv_setState(nv_instance,'slider1Ready',true);nv_setState(nv_instance,'slider2Ready',true);nv_setState(nv_instance,'slider1Paused',false);nv_setState(nv_instance,'slider1Playing',false);nv_setState(nv_instance,'slider2Paused',false);nv_setState(nv_instance,'slider2Playing',false);nv_moveSlider1(nv_instance,nv_state.nv_slideViewportWidth)};function nv_moveSlider(nv_instance,nv_offsetX,nv_slider,nv_nextSlider){var nv_state = nv_getState(nv_instance);if (nv_state[((nt_4=(nv_slider + 'Playing'),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))]){return};var nv_x1 = nv_offsetX;var nv_x2 = -nv_state[((nt_5=(nv_slider + 'Width'),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))];var nv_duration = Math.nv_round(Math.nv_abs(nv_x2 - nv_x1) * 1000 / nv_state.nv_velocity);var nv_idleStart = nv_now();var nv_idleTime = Math.nv_abs(Math.nv_floor((nv_x1 + nv_x2) * (nv_duration + nv_x1) / (nv_x2 - nv_x1)));var nv_idleRange = [nv_idleStart,nv_idleStart + nv_idleTime];var nv_startTime = 0;var nv_move = (function (){if (nv_state[((nt_6=(nv_slider + 'Paused'),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]){return(nv_setState(nv_instance,nv_slider + 'Playing',false))};var nv_currentTime = nv_now();if (!nv_startTime){nv_startTime = nv_currentTime};var nv_time = nv_currentTime - nv_startTime;var nv_isEnded = Math.nv_round(nv_time) >= nv_duration;var nv_shouldMoveNextSlider = Math.nv_abs(nv_x2 - nv_state[((nt_7=(nv_slider + 'TranslateX'),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))]) <= nv_state.nv_slideViewportWidth;if (nv_shouldMoveNextSlider && nv_state[((nt_8=(nv_nextSlider + 'Ready'),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] && !nv_state[((nt_9=(nv_nextSlider + 'Playing'),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))]){nv_moveSlider(nv_instance,nv_state.nv_slideViewportWidth,nv_nextSlider,nv_slider)};if (nv_isEnded){nv_setState(nv_instance,nv_slider + 'Ready',false);nv_setState(nv_instance,nv_slider + 'Playing',false);nv_setState(nv_instance,nv_slider + 'TranslateX',nv_state.nv_slideViewportWidth);return(nv_next(nv_instance,nv_slider))};nv_setState(nv_instance,nv_slider + 'TranslateX',nv_linear(nv_time,nv_x1,nv_x2,nv_duration));nv_instance.nv_requestAnimationFrame(nv_move)});nv_setState(nv_instance,nv_slider + 'Playing',true);nv_move();if (nv_isEqual(nv_x1,nv_state.nv_slideViewportWidth) && nv_state[((nt_10=(nv_nextSlider + 'Ready'),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))]){nv_idleCallback(nv_instance,nv_nextSlider,nv_idleRange)}};function nv_moveSlider1(nv_instance,nv_offsetX){return(nv_moveSlider(nv_instance,nv_offsetX,'slider1','slider2'))};function nv_moveSlider2(nv_instance,nv_offsetX){return(nv_moveSlider(nv_instance,nv_offsetX,'slider2','slider1'))};function nv_onRerender(nv_instance,nv_params){var nv_setReadyState = (function (){nv_setState(nv_instance,nv_params.nv_slider + 'Ready',true)});if (!nv_isObject(nv_params) || !nv_params.nv_rendered){return(nv_setReadyState())};if (nv_params.nv_slider === 'slider1'){nv_setState(nv_instance,'slider1Width',nv_getNodeWidth(nv_instance,'.slider1'));return(nv_setReadyState())};if (nv_params.nv_slider === 'slider2'){nv_setState(nv_instance,'slider2Width',nv_getNodeWidth(nv_instance,'.slider2'));return(nv_setReadyState())}};function nv_pause(nv_instance,nv_cb){var nv_state = nv_getState(nv_instance);var nv_slider1Playing = nv_state.nv_slider1Playing;var nv_slider2Playing = nv_state.nv_slider2Playing;if (!nv_slider1Playing && !nv_slider2Playing){return(typeof nv_cb === 'function' ? nv_cb():undefined)};nv_setState(nv_instance,'pauseState',({nv_slider1Playing:nv_slider1Playing,nv_slider2Playing:nv_slider2Playing,}));nv_setState(nv_instance,'slider1Paused',true);nv_setState(nv_instance,'slider2Paused',true);if (typeof nv_cb !== 'function'){return};var nv_handler = (function (nv_id){if (!nv_state.nv_slider1Playing && !nv_state.nv_slider2Playing){nv_myClearInterval(nv_instance,nv_id);nv_cb()}});nv_mySetInterval(nv_instance,nv_handler,10)};function nv_play(nv_instance){var nv_state = nv_getState(nv_instance);if (nv_state.nv_slider1Paused){nv_setState(nv_instance,'slider1Paused',false)};if (nv_state.nv_pauseState && nv_state.nv_pauseState.nv_slider1Playing){nv_moveSlider1(nv_instance,nv_state.nv_slider1TranslateX)};if (nv_state.nv_slider2Paused){nv_setState(nv_instance,'slider2Paused',false)};if (nv_state.nv_pauseState && nv_state.nv_pauseState.nv_slider2Playing){nv_moveSlider2(nv_instance,nv_state.nv_slider2TranslateX)}};function nv_restart(nv_instance,nv_cb){var nv_start = (function (){var nv_state = nv_getState(nv_instance);var nv_slider1Width = nv_getNodeWidth(nv_instance,'.slider1');var nv_slider2Width = nv_getNodeWidth(nv_instance,'.slider2');if (!nv_isEqual(nv_state.nv_slider1Width,nv_slider1Width)){nv_setState(nv_instance,'slider1Width',nv_slider1Width)};if (!nv_isEqual(nv_state.nv_slider2Width,nv_slider2Width)){nv_setState(nv_instance,'slider2Width',nv_slider2Width)};if (!nv_isEqual(nv_state.nv_slider1TranslateX,nv_state.nv_slideViewportWidth)){nv_setState(nv_instance,'slider1TranslateX',nv_state.nv_slideViewportWidth)};if (!nv_isEqual(nv_state.nv_slider2TranslateX,nv_state.nv_slideViewportWidth)){nv_setState(nv_instance,'slider2TranslateX',nv_state.nv_slideViewportWidth)};nv_setState(nv_instance,'slider1Ready',true);nv_setState(nv_instance,'slider2Ready',true);nv_setState(nv_instance,'slider1Paused',false);nv_setState(nv_instance,'slider1Playing',false);nv_setState(nv_instance,'slider2Paused',false);nv_setState(nv_instance,'slider2Playing',false);nv_moveSlider1(nv_instance,nv_state.nv_slider1TranslateX);typeof nv_cb === 'function' && nv_cb()});nv_pause(nv_instance,nv_start)};function nv_callWxsHookWatcher(nv_options,nv_oldOptions,nv_ownerInstance){if (!nv_isObject(nv_options)){return};var nv_jsCallableHooks = nv_getState(nv_ownerInstance).nv_jsCallableHooks;if (!nv_jsCallableHooks){nv_initJsCallableHooks(nv_ownerInstance);nv_jsCallableHooks = nv_getState(nv_ownerInstance).nv_jsCallableHooks};var nv_fn = nv_jsCallableHooks[((nt_11=(nv_options.nv_hook),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))];if (typeof nv_fn !== 'function' || !nv_options.nv_id){return};if (!nv_fn.nv_isAsync){var nv_result = nv_fn(nv_ownerInstance,nv_options.nv_params);var nv_payload = ({nv_id:nv_options.nv_id,nv_result:nv_result,});return(nv_resolveHook(nv_ownerInstance,nv_payload))};nv_fn(nv_ownerInstance,(function (nv_result){var nv_payload = ({nv_id:nv_options.nv_id,nv_result:nv_result,});nv_resolveHook(nv_ownerInstance,nv_payload)}))};function nv_velocityWatcher(nv_value,nv_oldValue,nv_ownerInstance){if (nv_value === nv_oldValue){return};var nv_minVelocity = 1;var nv_maxVelocity = 1000;var nv_defaultVelocity = 60;var nv_velocity = nv_parseFloat(nv_value);if (nv_isNaN(nv_velocity)){nv_velocity = nv_defaultVelocity};if (nv_velocity < nv_minVelocity){nv_velocity = nv_minVelocity};if (nv_velocity > nv_maxVelocity){nv_velocity = nv_maxVelocity};nv_setState(nv_ownerInstance,'velocity',nv_velocity)};function nv_resolveHook(nv_instance,nv_payload){nv_instance.nv_callMethod('resolveCallWxsHook',nv_payload)};function nv_next(nv_instance,nv_slider){nv_instance.nv_callMethod('next',({nv_slider:nv_slider,}))};function nv_idleCallback(nv_instance,nv_slider,nv_range){nv_instance.nv_callMethod('idleCallback',({nv_slider:nv_slider,nv_range:nv_range,}))};nv_module.nv_exports = ({nv_callWxsHookWatcher:nv_callWxsHookWatcher,nv_velocityWatcher:nv_velocityWatcher,});return nv_module.nv_exports;}

f_['./pages/query/order-detail/components/waybill-route-panel/waybill-route-panel.wxml']={};
f_['./pages/query/order-detail/components/waybill-route-panel/waybill-route-panel.wxml']['encrypted'] =f_['./utils/wxs/encrypted.wxs'] || nv_require("p_./utils/wxs/encrypted.wxs");
f_['./pages/query/order-detail/components/waybill-route-panel/waybill-route-panel.wxml']['encrypted']();

f_['./pages/query/order-detail/electronic-waybill/electronic-waybill.wxml']={};
f_['./pages/query/order-detail/electronic-waybill/electronic-waybill.wxml']['feeFunc'] =f_['./utils/wxs/fee.wxs'] || nv_require("p_./utils/wxs/fee.wxs");
f_['./pages/query/order-detail/electronic-waybill/electronic-waybill.wxml']['feeFunc']();
f_['./pages/query/order-detail/electronic-waybill/electronic-waybill.wxml']['electronicWaybillWxs'] =f_['./utils/wxs/electronic-waybill.wxs'] || nv_require("p_./utils/wxs/electronic-waybill.wxs");
f_['./pages/query/order-detail/electronic-waybill/electronic-waybill.wxml']['electronicWaybillWxs']();
f_['./pages/query/order-detail/electronic-waybill/electronic-waybill.wxml']['encrypted'] =f_['./utils/wxs/encrypted.wxs'] || nv_require("p_./utils/wxs/encrypted.wxs");
f_['./pages/query/order-detail/electronic-waybill/electronic-waybill.wxml']['encrypted']();

f_['./pages/query/order-detail/waybill-detail/waybill-detail.wxml']={};
f_['./pages/query/order-detail/waybill-detail/waybill-detail.wxml']['encrypted'] =f_['./utils/wxs/encrypted.wxs'] || nv_require("p_./utils/wxs/encrypted.wxs");
f_['./pages/query/order-detail/waybill-detail/waybill-detail.wxml']['encrypted']();

var x=['./pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxml'];d_[x[0]]={}
d_[x[0]]["dialog-swiper"]=function(e,s,r,gg){
var z=gz$gwx27_1()
var b=x[0]+':dialog-swiper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_mz(z,'swiper',['bindchange',2,'class',1,'current',2],[],e,s,gg)
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_n('swiper-item')
_rz(z,lK,'class',7,oH,hG,gg)
var aL=_mz(z,'view',['class',8,'style',1],[],oH,hG,gg)
_(lK,aL)
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,5,cF,e,s,gg,fE,'item','index','index')
_(xC,oD)
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,10,e,s,gg)){oB.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',11,e,s,gg)
var eN=_v()
_(tM,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_n('view')
_rz(z,cT,'class',14,xQ,oP,gg)
_(oR,cT)
return oR
}
eN.wxXCkey=2
_2z(z,12,bO,e,s,gg,eN,'item','index','index')
_(oB,tM)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxml'] = [$gwx27, './pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxml'];else __wxAppCode__['pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxml'] = $gwx27( './pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxml' );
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./static/style/common-btn-style.wxss'))__COMMON_STYLESHEETS__['./static/style/common-btn-style.wxss']=[".",[1],"common-btn{background:#ccc;border-radius:",[0,46],";border-radius:1px solid #ccc;color:#fff;font-size:",[0,34],";height:",[0,88],";line-height:",[0,86],";padding:",[0,0],";text-align:center;width:",[0,270],"}\n.",[1],"common-btn.",[1],"btn-strength{width:",[0,406],"}\n.",[1],"common-btn.",[1],"primary-no-btn{height:",[0,86],";margin:0 ",[0,15],";width:",[0,300],"}\n.",[1],"theme-primary{color:#ff3a3a}\n.",[1],"theme-btn-normal{background-color:#fff;border:1px solid #979797;color:#333334}\n.",[1],"theme-btn-primary{background-color:#fff;border:1px solid #ff3a3a;color:#ff3a3a}\n.",[1],"theme-btn-primary-active{background:linear-gradient(145.35deg,#fd573b 26.31%,#ff3a3a 79.57%);box-shadow:0 ",[0,2]," ",[0,21]," rgba(253,85,58,.356);color:#fff}\n.",[1],"theme-btn-primary-hollow-active{background-color:#fff;border:1px solid #ff3a3a;color:#ff3a3a}\n.",[1],"bubble-prompt{-webkit-align-items:center;align-items:center;background-color:#d2001c;border-radius:",[0,16]," ",[0,16]," ",[0,16]," ",[0,4],";box-sizing:border-box;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,20],";-webkit-justify-content:center;justify-content:center;line-height:100%;padding:",[0,6]," ",[0,8],";text-align:center;white-space:nowrap}\n.",[1],"bubble-prompt.",[1],"big{border-radius:",[0,20]," ",[0,20]," ",[0,20]," ",[0,4],";font-size:",[0,24],";font-weight:600;padding:",[0,8]," ",[0,12],"}\n.",[1],"bubble-prompt.",[1],"theme-black{background-color:#0a0f16;color:#fddbac}\n",];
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/query/app.wxss"})();;__wxAppCode__['pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxss'] = setCssToHead([],undefined,{path:"./pages/query/order-detail/electronic-waybill/template/dialog-swiper.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/query/');