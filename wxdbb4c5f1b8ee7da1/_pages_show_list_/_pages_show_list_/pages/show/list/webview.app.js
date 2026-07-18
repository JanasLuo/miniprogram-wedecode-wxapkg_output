var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15 || [];
__WXML_GLOBAL__.ops_set.$gwx15=z;
__WXML_GLOBAL__.ops_init.$gwx15=true;
var nv_require=function(){var nnm={"m_./pages/show/list/index.wxml:city_tools":np_12,"p_./pages/show/list/component/calendar/index.wxs":np_0,"p_./pages/show/list/component/calendar/month/index.wxs":np_1,"p_./pages/show/list/component/calendar/utils/utils.wxs":np_2,"p_./pages/show/list/component/sticky/index.wxs":np_3,"p_./pages/show/list/component/tabs/index.wxs":np_4,"p_./pages/show/list/component/wxs/add-unit.wxs":np_5,"p_./pages/show/list/component/wxs/array.wxs":np_6,"p_./pages/show/list/component/wxs/bem.wxs":np_7,"p_./pages/show/list/component/wxs/memoize.wxs":np_8,"p_./pages/show/list/component/wxs/object.wxs":np_9,"p_./pages/show/list/component/wxs/style.wxs":np_10,"p_./pages/show/list/component/wxs/utils.wxs":np_11,"p_./pages/show/list/index.wxs":np_13,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/show/list/component/artistList/index.wxml']={};
f_['./pages/show/list/component/artistList/index.wxml']['Computed'] =f_['./pages/show/list/index.wxs'] || nv_require("p_./pages/show/list/index.wxs");
f_['./pages/show/list/component/artistList/index.wxml']['Computed']();

f_['./pages/show/list/component/calendar/index.wxml']={};
f_['./pages/show/list/component/calendar/index.wxml']['computed'] =f_['./pages/show/list/component/calendar/index.wxs'] || nv_require("p_./pages/show/list/component/calendar/index.wxs");
f_['./pages/show/list/component/calendar/index.wxml']['computed']();

f_['./pages/show/list/component/calendar/index.wxs'] = nv_require("p_./pages/show/list/component/calendar/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_utils = nv_require('p_./pages/show/list/component/calendar/utils/utils.wxs')();function nv_getMonths(nv_minDate,nv_maxDate){var nv_months = [];var nv_cursor = nv_getDate(nv_minDate);nv_cursor.nv_setDate(1);do{nv_months.nv_push(nv_cursor.nv_getTime());nv_cursor.nv_setMonth(nv_cursor.nv_getMonth() + 1)}while(nv_utils.nv_compareMonth(nv_cursor,nv_getDate(nv_maxDate)) !== 1);;return(nv_months)};function nv_getWeekDays(nv_firstDayOfWeek){var nv_weekdays = ['日','一','二','三','四','五','六'];return(nv_weekdays.nv_slice(nv_firstDayOfWeek,7).nv_concat(nv_weekdays.nv_slice(0,nv_firstDayOfWeek)))};nv_module.nv_exports = ({nv_getMonths:nv_getMonths,nv_getWeekDays:nv_getWeekDays,});return nv_module.nv_exports;}

f_['./pages/show/list/component/calendar/month/index.wxml']={};
f_['./pages/show/list/component/calendar/month/index.wxml']['monthComputed'] =f_['./pages/show/list/component/calendar/month/index.wxs'] || nv_require("p_./pages/show/list/component/calendar/month/index.wxs");
f_['./pages/show/list/component/calendar/month/index.wxml']['monthComputed']();

f_['./pages/show/list/component/calendar/month/index.wxs'] = nv_require("p_./pages/show/list/component/calendar/month/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_getOffset(nv_date,nv_firstDayOfWeek){if (!nv_date)return(0);;nv_date = nv_getDate(nv_date);var nv_realDay = nv_date.nv_getDay();return((nv_realDay + 7 - nv_firstDayOfWeek) % 7)};function nv_formatMonthTitle(nv_date){nv_date = nv_getDate(nv_date);return(nv_date.nv_getFullYear() + '年' + (nv_date.nv_getMonth() + 1) + '月')};nv_module.nv_exports = ({nv_getOffset:nv_getOffset,nv_formatMonthTitle:nv_formatMonthTitle,});return nv_module.nv_exports;}

f_['./pages/show/list/component/calendar/utils/utils.wxs'] = nv_require("p_./pages/show/list/component/calendar/utils/utils.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_getMonthEndDay(nv_year,nv_month){return(32 - nv_getDate(nv_year,nv_month - 1,32).nv_getDate())};function nv_compareMonth(nv_date1,nv_date2){nv_date1 = nv_getDate(nv_date1);nv_date2 = nv_getDate(nv_date2);var nv_year1 = nv_date1.nv_getFullYear();var nv_year2 = nv_date2.nv_getFullYear();var nv_month1 = nv_date1.nv_getMonth();var nv_month2 = nv_date2.nv_getMonth();if (nv_year1 === nv_year2){return(nv_month1 === nv_month2 ? 0:nv_month1 > nv_month2 ? 1:-1)};return(nv_year1 > nv_year2 ? 1:-1)};nv_module.nv_exports = ({nv_getMonthEndDay:nv_getMonthEndDay,nv_compareMonth:nv_compareMonth,});return nv_module.nv_exports;}

f_['./pages/show/list/component/info/index.wxml']={};
f_['./pages/show/list/component/info/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/info/index.wxml']['utils']();

f_['./pages/show/list/component/preferentialFloor/index.wxml']={};
f_['./pages/show/list/component/preferentialFloor/index.wxml']['Computed'] =f_['./pages/show/list/index.wxs'] || nv_require("p_./pages/show/list/index.wxs");
f_['./pages/show/list/component/preferentialFloor/index.wxml']['Computed']();

f_['./pages/show/list/component/sticky/index.wxml']={};
f_['./pages/show/list/component/sticky/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/sticky/index.wxml']['utils']();
f_['./pages/show/list/component/sticky/index.wxml']['computed'] =f_['./pages/show/list/component/sticky/index.wxs'] || nv_require("p_./pages/show/list/component/sticky/index.wxs");
f_['./pages/show/list/component/sticky/index.wxml']['computed']();

f_['./pages/show/list/component/sticky/index.wxs'] = nv_require("p_./pages/show/list/component/sticky/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require('p_./pages/show/list/component/wxs/style.wxs')();var nv_addUnit = nv_require('p_./pages/show/list/component/wxs/add-unit.wxs')();function nv_wrapStyle(nv_data){return(nv_style(({nv_transform:nv_data.nv_transform ? 'translate3d(0, ' + nv_data.nv_transform + 'px, 0)':'',nv_top:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_offsetTop):'','nv_z-index':nv_data.nv_zIndex,})))};function nv_containerStyle(nv_data){return(nv_style(({nv_height:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_height):'','nv_z-index':nv_data.nv_zIndex,})))};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./pages/show/list/component/tab/index.wxml']={};
f_['./pages/show/list/component/tab/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/tab/index.wxml']['utils']();

f_['./pages/show/list/component/tabs/index.wxml']={};
f_['./pages/show/list/component/tabs/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/tabs/index.wxml']['utils']();
f_['./pages/show/list/component/tabs/index.wxml']['computed'] =f_['./pages/show/list/component/tabs/index.wxs'] || nv_require("p_./pages/show/list/component/tabs/index.wxs");
f_['./pages/show/list/component/tabs/index.wxml']['computed']();

f_['./pages/show/list/component/tabs/index.wxs'] = nv_require("p_./pages/show/list/component/tabs/index.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_utils = nv_require('p_./pages/show/list/component/wxs/utils.wxs')();var nv_style = nv_require('p_./pages/show/list/component/wxs/style.wxs')();function nv_tabClass(nv_active,nv_ellipsis){var nv_classes = ['tab-class'];if (nv_active){nv_classes.nv_push('tab-active-class')};if (nv_ellipsis){nv_classes.nv_push('van-ellipsis')};return(nv_classes.nv_join(' '))};function nv_tabStyle(nv_data){var nv_titleColor = nv_data.nv_active ? nv_data.nv_titleActiveColor:nv_data.nv_titleInactiveColor;var nv_ellipsis = nv_data.nv_scrollable && nv_data.nv_ellipsis;if (nv_data.nv_type === 'card'){return(nv_style(({'nv_border-color':nv_data.nv_color,'nv_background-color':!nv_data.nv_disabled && nv_data.nv_active ? nv_data.nv_color:null,nv_color:nv_titleColor || (!nv_data.nv_disabled && !nv_data.nv_active ? nv_data.nv_color:null),'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};return(nv_style(({nv_color:nv_titleColor,'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};function nv_navStyle(nv_color,nv_type){return(nv_style(({'nv_border-color':nv_type === 'card' && nv_color ? nv_color:null,})))};function nv_trackStyle(nv_data){if (!nv_data.nv_animated){return('')};return(nv_style(({nv_left:-100 * nv_data.nv_currentIndex + '%','nv_transition-duration':nv_data.nv_duration + 's','nv_-webkit-transition-duration':nv_data.nv_duration + 's',})))};function nv_lineStyle(nv_data){return(nv_style(({nv_width:nv_utils.nv_addUnit(nv_data.nv_lineWidth),nv_transform:'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_-webkit-transform':'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_background-color':nv_data.nv_color,nv_height:nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_border-radius':nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,'nv_-webkit-transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,})))};nv_module.nv_exports = ({nv_tabClass:nv_tabClass,nv_tabStyle:nv_tabStyle,nv_trackStyle:nv_trackStyle,nv_lineStyle:nv_lineStyle,nv_navStyle:nv_navStyle,});return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/add-unit.wxs'] = nv_require("p_./pages/show/list/component/wxs/add-unit.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('^-?\x5cd+(\x5c.\x5cd+)?$');function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test('' + nv_value) ? nv_value + 'px':nv_value)};nv_module.nv_exports = nv_addUnit;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/array.wxs'] = nv_require("p_./pages/show/list/component/wxs/array.wxs");
function np_6(){var nv_module={nv_exports:{}};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports.nv_isArray = nv_isArray;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/bem.wxs'] = nv_require("p_./pages/show/list/component/wxs/bem.wxs");
function np_7(){var nv_module={nv_exports:{}};var nv_array = nv_require('p_./pages/show/list/component/wxs/array.wxs')();var nv_object = nv_require('p_./pages/show/list/component/wxs/object.wxs')();var nv_PREFIX = 'van-';function nv_join(nv_name,nv_mods){nv_name = nv_PREFIX + nv_name;nv_mods = nv_mods.nv_map((function (nv_mod){return(nv_name + '--' + nv_mod)}));nv_mods.nv_unshift(nv_name);return(nv_mods.nv_join(' '))};function nv_traversing(nv_mods,nv_conf){if (!nv_conf){return};if (typeof nv_conf === 'string' || typeof nv_conf === 'number'){nv_mods.nv_push(nv_conf)} else if (nv_array.nv_isArray(nv_conf)){nv_conf.nv_forEach((function (nv_item){nv_traversing(nv_mods,nv_item)}))} else if (typeof nv_conf === 'object'){nv_object.nv_keys(nv_conf).nv_forEach((function (nv_key){nv_conf[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] && nv_mods.nv_push(nv_key)}))}};function nv_bem(nv_name,nv_conf){var nv_mods = [];nv_traversing(nv_mods,nv_conf);return(nv_join(nv_name,nv_mods))};nv_module.nv_exports = nv_bem;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/memoize.wxs'] = nv_require("p_./pages/show/list/component/wxs/memoize.wxs");
function np_8(){var nv_module={nv_exports:{}};function nv_isPrimitive(nv_value){var nv_type = typeof nv_value;return((nv_type === 'boolean' || nv_type === 'number' || nv_type === 'string' || nv_type === 'undefined' || nv_value === null))};function nv_call(nv_fn,nv_args){if (nv_args.nv_length === 2){return(nv_fn(nv_args[(0)],nv_args[(1)]))};if (nv_args.nv_length === 1){return(nv_fn(nv_args[(0)]))};return(nv_fn())};function nv_serializer(nv_args){if (nv_args.nv_length === 1 && nv_isPrimitive(nv_args[(0)])){return(nv_args[(0)])};var nv_obj = ({});for(var nv_i = 0;nv_i < nv_args.nv_length;nv_i++){nv_obj[((nt_5=('key' + nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_args[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]};return(nv_JSON.nv_stringify(nv_obj))};function nv_memoize(nv_fn){arguments.nv_length=arguments.length;var nv_cache = ({});return((function (){arguments.nv_length=arguments.length;var nv_key = nv_serializer(arguments);if (nv_cache[((nt_7=(nv_key),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))] === undefined){nv_cache[((nt_8=(nv_key),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] = nv_call(nv_fn,arguments)};return(nv_cache[((nt_9=(nv_key),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))])}))};nv_module.nv_exports = nv_memoize;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/object.wxs'] = nv_require("p_./pages/show/list/component/wxs/object.wxs");
function np_9(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){return(nv_JSON.nv_stringify(nv_obj).nv_replace(nv_REGEXP,'').nv_split(',').nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};nv_module.nv_exports.nv_keys = nv_keys;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/style.wxs'] = nv_require("p_./pages/show/list/component/wxs/style.wxs");
function np_10(){var nv_module={nv_exports:{}};var nv_object = nv_require('p_./pages/show/list/component/wxs/object.wxs')();var nv_array = nv_require('p_./pages/show/list/component/wxs/array.wxs')();function nv_kebabCase(nv_word){var nv_newWord = nv_word.nv_replace(nv_getRegExp("[A-Z]",'g'),(function (nv_i){return('-' + nv_i)})).nv_toLowerCase();return(nv_newWord)};function nv_style(nv_styles){if (nv_array.nv_isArray(nv_styles)){return(nv_styles.nv_filter((function (nv_item){return(nv_item != null && nv_item !== '')})).nv_map((function (nv_item){return(nv_style(nv_item))})).nv_join(';'))};if ('Object' === nv_styles.nv_constructor){return(nv_object.nv_keys(nv_styles).nv_filter((function (nv_key){return(nv_styles[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] != null && nv_styles[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] !== '')})).nv_map((function (nv_key){return([nv_kebabCase(nv_key),[nv_styles[((nt_2=(nv_key),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))]]].nv_join(':'))})).nv_join(';'))};return(nv_styles)};nv_module.nv_exports = nv_style;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/utils.wxs'] = nv_require("p_./pages/show/list/component/wxs/utils.wxs");
function np_11(){var nv_module={nv_exports:{}};var nv_bem = nv_require('p_./pages/show/list/component/wxs/bem.wxs')();var nv_memoize = nv_require('p_./pages/show/list/component/wxs/memoize.wxs')();var nv_addUnit = nv_require('p_./pages/show/list/component/wxs/add-unit.wxs')();nv_module.nv_exports = ({nv_bem:nv_memoize(nv_bem),nv_memoize:nv_memoize,nv_addUnit:nv_addUnit,});return nv_module.nv_exports;}

f_['./pages/show/list/index.wxml']={};
f_['./pages/show/list/index.wxml']['city_tools'] =nv_require("m_./pages/show/list/index.wxml:city_tools");
function np_12(){var nv_module={nv_exports:{}};var nv_overseasCityIdList = [118,402];nv_module.nv_exports = ({nv_getCityNm:(function (nv_city){if (!nv_city){return('')} else if (nv_overseasCityIdList.nv_indexOf(nv_city.nv_id) === -1){return(nv_city.nv_nm)} else {return('中国' + nv_city.nv_nm)}}),});return nv_module.nv_exports;}

f_['./pages/show/list/index.wxs'] = nv_require("p_./pages/show/list/index.wxs");
function np_13(){var nv_module={nv_exports:{}};function nv_discountToString(nv_maxDiscSetValue,nv_maxDiscSingleValue,nv_titleInfo,nv_activeTab){if (nv_maxDiscSetValue){return('套票' + nv_maxDiscSetValue + '折起')};if (nv_maxDiscSingleValue){return(nv_maxDiscSingleValue + '折起')};return(nv_activeTab == 1 ? nv_titleInfo.nv_defaultDiscountTip:nv_titleInfo.nv_defaultEarlyTip)};function nv_renderOpt(nv_type){return(nv_type === 1 || nv_type === 11 ? "去预约":"去抢票")};nv_module.nv_exports = ({nv_discountToString:nv_discountToString,nv_renderOpt:nv_renderOpt,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx15();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/show/list/component/common/index.wxss'))__COMMON_STYLESHEETS__['./pages/show/list/component/common/index.wxss']=[".",[1],"van-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"van-multi-ellipsis--l2{-webkit-line-clamp:2}\n.",[1],"van-multi-ellipsis--l2,.",[1],"van-multi-ellipsis--l3{-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis}\n.",[1],"van-multi-ellipsis--l3{-webkit-line-clamp:3}\n.",[1],"van-clearfix:after{clear:both;content:\x22\x22;display:table}\n.",[1],"van-hairline,.",[1],"van-hairline--bottom,.",[1],"van-hairline--left,.",[1],"van-hairline--right,.",[1],"van-hairline--surround,.",[1],"van-hairline--top,.",[1],"van-hairline--top-bottom{position:relative}\n.",[1],"van-hairline--bottom:after,.",[1],"van-hairline--left:after,.",[1],"van-hairline--right:after,.",[1],"van-hairline--surround:after,.",[1],"van-hairline--top-bottom:after,.",[1],"van-hairline--top:after,.",[1],"van-hairline:after{border:0 solid #ebedf0;bottom:-50%;box-sizing:border-box;content:\x22 \x22;left:-50%;pointer-events:none;position:absolute;right:-50%;top:-50%;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:center;transform-origin:center}\n.",[1],"van-hairline--top:after{border-top-width:1px}\n.",[1],"van-hairline--left:after{border-left-width:1px}\n.",[1],"van-hairline--right:after{border-right-width:1px}\n.",[1],"van-hairline--bottom:after{border-bottom-width:1px}\n.",[1],"van-hairline--top-bottom:after{border-width:1px 0}\n.",[1],"van-hairline--surround:after{border-width:1px}\n",];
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
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/show/list/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/show/list/');