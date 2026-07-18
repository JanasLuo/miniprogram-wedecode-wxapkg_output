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
var nv_require=function(){var nnm={"p_./pages/index/pages/components/redRain/components/result/result.wxs":np_0,"p_./pages/index/pages/feeds/countdown/tools.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/index/pages/components/components-cate/promotion-4/index.wxml']={};
f_['./pages/index/pages/components/components-cate/promotion-4/index.wxml']['common'] =f_['./pages/index/mallv2/recommend/common.wxs'] || nv_require("p_./pages/index/mallv2/recommend/common.wxs");
f_['./pages/index/pages/components/components-cate/promotion-4/index.wxml']['common']();

f_['./pages/index/pages/components/components-cate/promotion-banner-3/index.wxml']={};
f_['./pages/index/pages/components/components-cate/promotion-banner-3/index.wxml']['common'] =f_['./pages/index/mallv2/recommend/common.wxs'] || nv_require("p_./pages/index/mallv2/recommend/common.wxs");
f_['./pages/index/pages/components/components-cate/promotion-banner-3/index.wxml']['common']();

f_['./pages/index/pages/components/redRain/components/result/index.wxml']={};
f_['./pages/index/pages/components/redRain/components/result/index.wxml']['redResult'] =f_['./pages/index/pages/components/redRain/components/result/result.wxs'] || nv_require("p_./pages/index/pages/components/redRain/components/result/result.wxs");
f_['./pages/index/pages/components/redRain/components/result/index.wxml']['redResult']();

f_['./pages/index/pages/components/redRain/components/result/result.wxs'] = nv_require("p_./pages/index/pages/components/redRain/components/result/result.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_ins = null;var nv_uuid = null;var nv_collects = [];var nv_startTranslateX = 500;var nv_translateYs = [0,40,80,120,180,220];var nv_minTranslateX = -1000;var nv_speeds = [5,7,9];var nv_maxIndex = 6;var nv_currentIndex = 1;var nv_frame = 0;var nv_maxFram = 20;function nv_redResultObserver(nv_val,nv_oldVal,nv_ownerInstance){nv_ins = nv_ownerInstance;if (nv_val){nv_collectBtns();nv_uuid = Math.nv_random();nv_executeBtnAnimation(nv_uuid)} else {nv_console.nv_log('停止');nv_uuid = null}};function nv_collectBtns(){var nv_speedRandom = nv_speeds[((nt_0=(Math.nv_floor(Math.nv_random() * nv_speeds.nv_length)),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_translateYRandom = nv_translateYs.nv_splice(Math.nv_floor(Math.nv_random() * nv_translateYs.nv_length),1);var nv_redBarrageFnClass = nv_barrageFn(nv_currentIndex,nv_speedRandom,nv_translateYRandom);nv_collects.nv_push(nv_redBarrageFnClass)};function nv_barrageFn(nv_classIndex,nv_speed,nv_translateY){return(({nv_status:1,nv_classIndex:nv_classIndex,nv_X:nv_startTranslateX,nv_speed:nv_speed,nv_translateY:nv_translateY,}))};function nv_executeBtnAnimation(nv_currentuuid){nv_ins.nv_requestAnimationFrame((function (){nv_startAnimation(nv_currentuuid);nv_frame = nv_frame + 1;if (nv_frame >= nv_maxFram && nv_currentIndex !== nv_maxIndex){nv_currentIndex = nv_currentIndex + 1;nv_collectBtns();nv_frame = 0}}))};function nv_startAnimation(nv_currentUuid){if (nv_uuid !== nv_currentUuid){return};var nv_clearIndex = 0;for(var nv_i = 0;nv_i < nv_collects.nv_length;nv_i++){var nv_barrageClass = nv_collects[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];if (nv_barrageClass.nv_status == 1){nv_doAnimation(nv_barrageClass)} else {nv_clearIndex = nv_clearIndex + 1}};if (nv_clearIndex < 6){nv_executeBtnAnimation(nv_currentUuid)}};function nv_doAnimation(nv_barrageClass){nv_barrageClass.nv_X = nv_barrageClass.nv_X - nv_barrageClass.nv_speed;var nv_red_barrage = nv_ins.nv_selectComponent('.res_isStartBarrage_' + nv_barrageClass.nv_classIndex);nv_red_barrage && nv_red_barrage.nv_setStyle(({nv_transform:'translateX(' + nv_barrageClass.nv_X + 'rpx) translateY(' + nv_barrageClass.nv_translateY + 'rpx)',}));if (nv_barrageClass.nv_X < nv_minTranslateX){nv_barrageClass.nv_status = 0}};function nv_getPrice(nv_value){var nv_priceText = nv_value.nv_toString().nv_replace('¥','').nv_replace('￥','');var nv_price = nv_parseFloat(nv_priceText);if (nv_price <= 0){return('暂无报价')};return(nv_price.nv_toString())};function nv_getPriceInteger(nv_value){var nv_number = nv_parseInt(nv_getPrice(nv_value),10);var nv_integer = Math.nv_floor(nv_number);return(nv_integer)};function nv_getPriceDecimal(nv_value,nv_hasDecimal){var nv_number = nv_parseFloat(nv_getPrice(nv_value)).nv_toFixed(2);var nv_decimal = nv_number.nv_split('.')[(1)];if (nv_hasDecimal === false && nv_decimal === '00'){return(undefined)};return(nv_decimal)};function nv_isPrice(nv_value){if (!!nv_value){var nv_priceText = nv_getPrice(nv_value);return(!nv_isNaN(nv_parseInt(nv_priceText,10)))};return(false)};function nv_formatPrice(nv_price,nv_hasDecimal){if (nv_isPrice(nv_price)){return(({nv_integer:nv_getPriceInteger(nv_price),nv_decimal:nv_getPriceDecimal(nv_price,nv_hasDecimal),}))};return(({nv_integer:'0',nv_decimal:'00',}))};function nv_getCardList(nv_cards){var nv_cardList = [];if (!nv_cards){return(nv_cardList)};if (nv_cards.nv_venueCard && nv_cards.nv_venueCard.nv_pictureUrl && nv_cards.nv_venueCard.nv_link){nv_cards.nv_venueCard.nv_type = 'venueCard';nv_cards.nv_venueCard.nv_eparam = ({nv_sid:nv_cards.nv_venueCard.nv_groupId,nv_aids:nv_cards.nv_venueCard.nv_advertId,nv_cardType:2,});nv_cardList.nv_push(nv_cards.nv_venueCard)};if (nv_cards.nv_productCard && nv_cards.nv_productCard.nv_image && nv_cards.nv_productCard.nv_skuId){nv_cards.nv_productCard.nv_type = 'productCard';nv_cards.nv_productCard.nv_eparam = ({nv_product_listid:nv_cards.nv_productCard.nv_groupId,nv_skuid:nv_cards.nv_productCard.nv_skuId,nv_cardType:1,});nv_cardList.nv_push(nv_cards.nv_productCard)};if (nv_cards.nv_superFissionCard && nv_cards.nv_superFissionCard.nv_fissionUrl && nv_cards.nv_superFissionCard.nv_fissionText){nv_cards.nv_superFissionCard.nv_type = 'fissionCard';nv_cards.nv_superFissionCard.nv_eparam = ({nv_content:nv_cards.nv_superFissionCard.nv_fissionText,nv_link:nv_cards.nv_superFissionCard.nv_fissionUrl,nv_cardType:0,});nv_cardList.nv_push(nv_cards.nv_superFissionCard)};if (nv_cardList.nv_length < 3 && nv_cards.nv_productCard2 && nv_cards.nv_productCard2.nv_image && nv_cards.nv_productCard2.nv_skuId){nv_cards.nv_productCard2.nv_type = 'productCard2';nv_cards.nv_productCard2.nv_eparam = ({nv_product_listid:nv_cards.nv_productCard2.nv_groupId,nv_skuid:nv_cards.nv_productCard2.nv_skuId,nv_cardType:1,});nv_cardList.nv_push(nv_cards.nv_productCard2)};return(nv_cardList)};function nv_formatText(nv_text){nv_text=undefined===nv_text?'':nv_text;if (!nv_text){return('')};var nv_reg = nv_getRegExp('\\\\n','g');return(nv_text.nv_replace(nv_reg,'\n'))};nv_module.nv_exports = ({nv_redResultObserver:nv_redResultObserver,nv_formatPrice:nv_formatPrice,nv_getPrice:nv_getPrice,nv_isPrice:nv_isPrice,nv_getCardList:nv_getCardList,nv_formatText:nv_formatText,});return nv_module.nv_exports;}

f_['./pages/index/pages/feeds/category/category.wxml']={};
f_['./pages/index/pages/feeds/category/category.wxml']['common'] =f_['./pages/index/mallv2/recommend/common.wxs'] || nv_require("p_./pages/index/mallv2/recommend/common.wxs");
f_['./pages/index/pages/feeds/category/category.wxml']['common']();

f_['./pages/index/pages/feeds/countdown/index.wxml']={};
f_['./pages/index/pages/feeds/countdown/index.wxml']['tools'] =f_['./pages/index/pages/feeds/countdown/tools.wxs'] || nv_require("p_./pages/index/pages/feeds/countdown/tools.wxs");
f_['./pages/index/pages/feeds/countdown/index.wxml']['tools']();

f_['./pages/index/pages/feeds/countdown/tools.wxs'] = nv_require("p_./pages/index/pages/feeds/countdown/tools.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_formatterTimer = (function (nv_countdown){var nv_result = ({});if (nv_countdown >= 0){nv_result.nv_hours = (Math.nv_floor(nv_countdown / 3600)) < 10 ? '0' + (Math.nv_floor(nv_countdown / 3600)):(Math.nv_floor(nv_countdown / 3600));nv_result.nv_minutes = (Math.nv_floor(nv_countdown / 60) % 60) < 10 ? '0' + (Math.nv_floor(nv_countdown / 60) % 60):(Math.nv_floor(nv_countdown / 60) % 60);nv_result.nv_seconds = (nv_countdown % 60) < 10 ? '0' + (nv_countdown % 60):(nv_countdown % 60)} else {nv_result.nv_hours = '00';nv_result.nv_minutes = '00';nv_result.nv_seconds = '00'};return(nv_result)});nv_module.nv_exports = ({nv_formatterTimer:nv_formatterTimer,});return nv_module.nv_exports;}

f_['./pages/index/pages/feeds/market/market.wxml']={};
f_['./pages/index/pages/feeds/market/market.wxml']['common'] =f_['./pages/index/mallv2/recommend/common.wxs'] || nv_require("p_./pages/index/mallv2/recommend/common.wxs");
f_['./pages/index/pages/feeds/market/market.wxml']['common']();

f_['./pages/index/pages/feeds/video/video.wxml']={};
f_['./pages/index/pages/feeds/video/video.wxml']['common'] =f_['./pages/index/mallv2/recommend/common.wxs'] || nv_require("p_./pages/index/mallv2/recommend/common.wxs");
f_['./pages/index/pages/feeds/video/video.wxml']['common']();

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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx9();__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){R["pages/index/pages/feeds/countdown/tools"]=D("pages/index/pages/feeds/countdown/tools",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_formatterTimer = (function (nv_countdown){var nv_result = ({});if (nv_countdown >= 0){nv_result.nv_hours = (Math.nv_floor(nv_countdown / 3600)) < 10 ? '0' + (Math.nv_floor(nv_countdown / 3600)):(Math.nv_floor(nv_countdown / 3600));nv_result.nv_minutes = (Math.nv_floor(nv_countdown / 60) % 60) < 10 ? '0' + (Math.nv_floor(nv_countdown / 60) % 60):(Math.nv_floor(nv_countdown / 60) % 60);nv_result.nv_seconds = (nv_countdown % 60) < 10 ? '0' + (nv_countdown % 60):(nv_countdown % 60)} else {nv_result.nv_hours = '00';nv_result.nv_minutes = '00';nv_result.nv_seconds = '00'};return(nv_result)});nv_module.nv_exports = ({nv_formatterTimer:nv_formatterTimer,})}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));});R["pages/index/pages/components/redRain/components/result/result"]=D("pages/index/pages/components/redRain/components/result/result",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_ins = null;var nv_uuid = null;var nv_collects = [];var nv_startTranslateX = 500;var nv_translateYs = [0,40,80,120,180,220];var nv_minTranslateX = -1000;var nv_speeds = [5,7,9];var nv_maxIndex = 6;var nv_currentIndex = 1;var nv_frame = 0;var nv_maxFram = 20;function nv_redResultObserver(nv_val,nv_oldVal,nv_ownerInstance){nv_ins = nv_ownerInstance;if (nv_val){nv_collectBtns();nv_uuid = Math.nv_random();nv_executeBtnAnimation(nv_uuid)} else {nv_console.nv_log('停止');nv_uuid = null}};function nv_collectBtns(){var nv_speedRandom = nv_speeds[((nt_0=(Math.nv_floor(Math.nv_random() * nv_speeds.nv_length)),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_translateYRandom = nv_translateYs.nv_splice(Math.nv_floor(Math.nv_random() * nv_translateYs.nv_length),1);var nv_redBarrageFnClass = nv_barrageFn(nv_currentIndex,nv_speedRandom,nv_translateYRandom);nv_collects.nv_push(nv_redBarrageFnClass)};function nv_barrageFn(nv_classIndex,nv_speed,nv_translateY){return(({nv_status:1,nv_classIndex:nv_classIndex,nv_X:nv_startTranslateX,nv_speed:nv_speed,nv_translateY:nv_translateY,}))};function nv_executeBtnAnimation(nv_currentuuid){nv_ins.nv_requestAnimationFrame((function (){nv_startAnimation(nv_currentuuid);nv_frame = nv_frame + 1;if (nv_frame >= nv_maxFram && nv_currentIndex !== nv_maxIndex){nv_currentIndex = nv_currentIndex + 1;nv_collectBtns();nv_frame = 0}}))};function nv_startAnimation(nv_currentUuid){if (nv_uuid !== nv_currentUuid){return};var nv_clearIndex = 0;for(var nv_i = 0;nv_i < nv_collects.nv_length;nv_i++){var nv_barrageClass = nv_collects[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];if (nv_barrageClass.nv_status == 1){nv_doAnimation(nv_barrageClass)} else {nv_clearIndex = nv_clearIndex + 1}};if (nv_clearIndex < 6){nv_executeBtnAnimation(nv_currentUuid)}};function nv_doAnimation(nv_barrageClass){nv_barrageClass.nv_X = nv_barrageClass.nv_X - nv_barrageClass.nv_speed;var nv_red_barrage = nv_ins.nv_selectComponent('.res_isStartBarrage_' + nv_barrageClass.nv_classIndex);nv_red_barrage && nv_red_barrage.nv_setStyle(({nv_transform:'translateX(' + nv_barrageClass.nv_X + 'rpx) translateY(' + nv_barrageClass.nv_translateY + 'rpx)',}));if (nv_barrageClass.nv_X < nv_minTranslateX){nv_barrageClass.nv_status = 0}};function nv_getPrice(nv_value){var nv_priceText = nv_value.nv_toString().nv_replace('¥','').nv_replace('￥','');var nv_price = nv_parseFloat(nv_priceText);if (nv_price <= 0){return('暂无报价')};return(nv_price.nv_toString())};function nv_getPriceInteger(nv_value){var nv_number = nv_parseInt(nv_getPrice(nv_value),10);var nv_integer = Math.nv_floor(nv_number);return(nv_integer)};function nv_getPriceDecimal(nv_value,nv_hasDecimal){var nv_number = nv_parseFloat(nv_getPrice(nv_value)).nv_toFixed(2);var nv_decimal = nv_number.nv_split('.')[(1)];if (nv_hasDecimal === false && nv_decimal === '00'){return(undefined)};return(nv_decimal)};function nv_isPrice(nv_value){if (!!nv_value){var nv_priceText = nv_getPrice(nv_value);return(!nv_isNaN(nv_parseInt(nv_priceText,10)))};return(false)};function nv_formatPrice(nv_price,nv_hasDecimal){if (nv_isPrice(nv_price)){return(({nv_integer:nv_getPriceInteger(nv_price),nv_decimal:nv_getPriceDecimal(nv_price,nv_hasDecimal),}))};return(({nv_integer:'0',nv_decimal:'00',}))};function nv_getCardList(nv_cards){var nv_cardList = [];if (!nv_cards){return(nv_cardList)};if (nv_cards.nv_venueCard && nv_cards.nv_venueCard.nv_pictureUrl && nv_cards.nv_venueCard.nv_link){nv_cards.nv_venueCard.nv_type = 'venueCard';nv_cards.nv_venueCard.nv_eparam = ({nv_sid:nv_cards.nv_venueCard.nv_groupId,nv_aids:nv_cards.nv_venueCard.nv_advertId,nv_cardType:2,});nv_cardList.nv_push(nv_cards.nv_venueCard)};if (nv_cards.nv_productCard && nv_cards.nv_productCard.nv_image && nv_cards.nv_productCard.nv_skuId){nv_cards.nv_productCard.nv_type = 'productCard';nv_cards.nv_productCard.nv_eparam = ({nv_product_listid:nv_cards.nv_productCard.nv_groupId,nv_skuid:nv_cards.nv_productCard.nv_skuId,nv_cardType:1,});nv_cardList.nv_push(nv_cards.nv_productCard)};if (nv_cards.nv_superFissionCard && nv_cards.nv_superFissionCard.nv_fissionUrl && nv_cards.nv_superFissionCard.nv_fissionText){nv_cards.nv_superFissionCard.nv_type = 'fissionCard';nv_cards.nv_superFissionCard.nv_eparam = ({nv_content:nv_cards.nv_superFissionCard.nv_fissionText,nv_link:nv_cards.nv_superFissionCard.nv_fissionUrl,nv_cardType:0,});nv_cardList.nv_push(nv_cards.nv_superFissionCard)};if (nv_cardList.nv_length < 3 && nv_cards.nv_productCard2 && nv_cards.nv_productCard2.nv_image && nv_cards.nv_productCard2.nv_skuId){nv_cards.nv_productCard2.nv_type = 'productCard2';nv_cards.nv_productCard2.nv_eparam = ({nv_product_listid:nv_cards.nv_productCard2.nv_groupId,nv_skuid:nv_cards.nv_productCard2.nv_skuId,nv_cardType:1,});nv_cardList.nv_push(nv_cards.nv_productCard2)};return(nv_cardList)};function nv_formatText(nv_text){nv_text=undefined===nv_text?'':nv_text;if (!nv_text){return('')};var nv_reg = nv_getRegExp('\\\\n','g');return(nv_text.nv_replace(nv_reg,'\n'))};nv_module.nv_exports = ({nv_redResultObserver:nv_redResultObserver,nv_formatPrice:nv_formatPrice,nv_getPrice:nv_getPrice,nv_isPrice:nv_isPrice,nv_getCardList:nv_getCardList,nv_formatText:nv_formatText,})}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));})});;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./common/style/error_retry/error_retry.wxss'))__COMMON_STYLESHEETS__['./common/style/error_retry/error_retry.wxss']=[".",[1],"error_retry{text-align:center;padding:10px 0;font-size:13px;color:#999}\n.",[1],"error_retry wx-button,.",[1],"error_retry wx-text{display:inline-block;vertical-align:middle}\n.",[1],"error_retry wx-button{margin-left:5px;color:#666;font-size:inherit;box-sizing:border-box;line-height:normal;padding:2px 14px;background-color:transparent;border:",[0,1]," solid #999;border-radius:999px}\n.",[1],"error_retry wx-button:after{border:0}\n.",[1],"error_retry.",[1],"full_page{position:fixed;width:100%;left:0;top:50%;margin-top:-45px}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./common/style/loading/loading.wxss'))__COMMON_STYLESHEETS__['./common/style/loading/loading.wxss']=[".",[1],"xloading{overflow:hidden;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"xloading.",[1],"full_page{position:fixed;top:0;right:0;bottom:0;left:0;z-index:301}\n.",[1],"xloading:after{content:\x22\x22;display:inline-block;margin-top:15px;height:15px;width:30px;border:2px solid #e93b3d;border-top:0;border-radius:0 0 15px 15px;-webkit-transform-origin:top center;transform-origin:top center;box-sizing:border-box;-webkit-animation:spin 1s linear infinite;animation:spin 1s linear infinite}\n@-webkit-keyframes spin{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/index/mallv2/curtain/curtain.wxss'))__COMMON_STYLESHEETS__['./pages/index/mallv2/curtain/curtain.wxss']=[".",[1],"curtain{display:none;position:absolute;left:0;top:0;width:100vw;height:100vh;z-index:1000001;opacity:1;transition:opacity .4s linear;background:transparent}\n.",[1],"curtain-fixed{position:fixed}\n.",[1],"curtain-show{display:block}\n.",[1],"curtain-transparent{opacity:0}\n.",[1],"curtain-main{position:absolute;left:50%;top:50%;width:",[0,600],";height:",[0,840],";-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"curtain-main-close{position:absolute;width:35px;height:35px;z-index:2;bottom:",[0,-35],";left:",[0,265],"}\n.",[1],"curtain-main-image{display:block;height:",[0,776],";width:100%}\n.",[1],"popcurtain{display:none;position:fixed;transition:bottom 1.5s linear;margin:0 ",[0,16],";width:calc(100% - ",[0,32],");height:",[0,100],";opacity:0;bottom:",[0,-120],"}\n.",[1],"popcurtain-show{z-index:3;opacity:1;display:block;bottom:",[0,16],"}\n.",[1],"popcurtain-modal{box-sizing:border-box;height:",[0,88],";bottom:",[0,-140],";padding:0 ",[0,20],"}\n.",[1],"popcurtain-modal-show{bottom:",[0,16],"}\n.",[1],"popcurtain-image{height:100%;width:100%}\n.",[1],"popcurtain-close{position:absolute;width:",[0,50],";height:100%;z-index:4;right:",[0,20],";top:0}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/index/mallv2/recommend/compontents/common.wxss'))__COMMON_STYLESHEETS__['./pages/index/mallv2/recommend/compontents/common.wxss']=[".",[1],"rcd-feeds-ad{position:absolute;right:",[0,20],";bottom:0;width:",[0,2],";height:",[0,2],";border-radius:50%;background-color:hsla(0,0%,70.2%,.6)}\n.",[1],"fds-silver .",[1],"fds-live-title{font-size:",[0,36],";height:",[0,46],";line-height:",[0,46],"}\n.",[1],"fds-silver .",[1],"fds-video-n{font-size:",[0,40],";line-height:",[0,50],"}\n.",[1],"fds-silver .",[1],"fds-video-btm{padding-top:",[0,30],"}\n.",[1],"fds-silver .",[1],"fds-live-title:before{width:",[0,46],";height:",[0,46],";border-radius:",[0,20]," 0 0 ",[0,20],";background:#fff 50%/",[0,36]," ",[0,36]," url(https://img12.360buyimg.com/img/s72x72_jfs/t1/208373/5/15563/3767/61dd319aE8645359a/613162630426e932.png) no-repeat}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/index/pages/components/components-cate/floor.wxss'))__COMMON_STYLESHEETS__['./pages/index/pages/components/components-cate/floor.wxss']=[".",[1],"floor{background-color:#fff;border-radius:",[0,20],";overflow:hidden;margin:",[0,24],"}\n.",[1],"floor-head{display:-webkit-flex;display:flex;height:",[0,82],";padding:0 ",[0,24],";-webkit-align-items:center;align-items:center}\n.",[1],"floor-head__title{-webkit-flex:1;flex:1;font-size:",[0,32],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"floor-head__icon{-webkit-flex:none;flex:none;display:block;width:",[0,36],";height:",[0,36],";margin-right:",[0,12],"}\n.",[1],"floor-head__more{-webkit-flex:none;flex:none;text-align:right;font-size:",[0,24],";color:#8c8c8c;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;position:relative;padding-right:",[0,20],"}\n.",[1],"floor-head__more:after{position:absolute;right:0;top:50%;content:\x22\x22;width:",[0,8],";height:",[0,20],";margin-top:",[0,-10],";background:url(https://img12.360buyimg.com/img/s8x20_jfs/t1/119802/24/781/234/5e9fbbd1E00247c6c/2b4f6d6d6e14995e.png) no-repeat;background-size:100%}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/index/pages/feeds/live/live.wxss'))__COMMON_STYLESHEETS__['./pages/index/pages/feeds/live/live.wxss']=[[2,"./pages/index/mallv2/recommend/compontents/common.wxss"],".",[1],"fds-live{border-radius:",[0,16],";box-sizing:border-box;width:100%;height:",[0,512],";font-size:",[0,24],";margin-bottom:",[0,16],";background-size:100% 100%;color:#fff;background-repeat:no-repeat;position:relative;overflow:hidden}\n.",[1],"fds-live-title{position:absolute;display:inline-block;left:",[0,16],";top:",[0,16],";height:",[0,36],";line-height:",[0,36],";background:rgba(56,56,56,.5);border-radius:",[0,20],";opacity:1;padding:0 ",[0,12]," 0 ",[0,44],";font-size:",[0,18],";color:hsla(0,0%,100%,.88)}\n.",[1],"fds-live-title:before{position:absolute;content:\x22\x22;width:",[0,36],";height:",[0,36],";left:0;top:0;background:0 0/",[0,36]," ",[0,36]," url(https://img12.360buyimg.com/img/s72x72_jfs/t1/208373/5/15563/3767/61dd319aE8645359a/613162630426e932.png) no-repeat}\n.",[1],"fds-live-btm{position:absolute;box-sizing:border-box;padding:",[0,44]," ",[0,70]," ",[0,20]," ",[0,16],";bottom:0;left:0;width:100%;border-radius:0 0 ",[0,16]," ",[0,16],";background-image:linear-gradient(0,rgba(0,0,0,.8),hsla(0,0%,100%,0))}\n.",[1],"fds-live-btm:after{position:absolute;width:",[0,42],";height:",[0,42],";right:",[0,20],";bottom:",[0,30],";content:\x22\x22;background:0 100%/100% 100% url(https://img12.360buyimg.com/img/s42x42_jfs/t1/174604/14/25649/1347/61dd3f27Eb996fc5e/680797d16db4ec3c.png) no-repeat}\n.",[1],"fds-live-n,.",[1],"fds-live-nn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"fds-live-nn{color:#fff}\n.",[1],"fds-live-n{font-size:",[0,28],";line-height:",[0,38],"}\n.",[1],"fds-live-pp{position:absolute;width:",[0,60],";height:",[0,138],";bottom:",[0,74],";right:0}\n",];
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/index/pages/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/index/pages/');