/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17 || [];
function gz$gwx17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_1)return __WXML_GLOBAL__.ops_cached.$gwx17_1
__WXML_GLOBAL__.ops_cached.$gwx17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-share'])
Z([3,'share-img'])
Z([a,[3,'height:'],[[7],[3,'shareImgHeight']],[3,'rpx']])
Z([[6],[[7],[3,'curCar']],[3,'carLogo']])
Z(z[3])
Z([[2,'>'],[[6],[[7],[3,'summary']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_1);return __WXML_GLOBAL__.ops_cached.$gwx17_1
}
__WXML_GLOBAL__.ops_set.$gwx17=z;
__WXML_GLOBAL__.ops_init.$gwx17=true;
var nv_require=function(){var nnm={"m_./modules/trails/copy-tms-ui/popup/index.wxml:wxs":np_0,"m_./modules/trails/pages/lifeserver/lifeserver.wxml:tools":np_5,"m_./modules/trails/pages/sendfile/sendfile.wxml:timeConverter":np_6,"p_./modules/trails/copy-tms-ui/wxs/classnames.wxs":np_1,"p_./modules/trails/copy-tms-ui/wxs/event.wxs":np_2,"p_./modules/trails/copy-tms-ui/wxs/object.wxs":np_3,"p_./modules/trails/copy-tms-ui/wxs/style.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/trails/copy-tms-ui/loading/index.wxml']={};
f_['./modules/trails/copy-tms-ui/loading/index.wxml']['wxsHelper'] =f_['./modules/trails/copy-tms-ui/wxs/style.wxs'] || nv_require("p_./modules/trails/copy-tms-ui/wxs/style.wxs");
f_['./modules/trails/copy-tms-ui/loading/index.wxml']['wxsHelper']();

f_['./modules/trails/copy-tms-ui/popup/index.wxml']={};
f_['./modules/trails/copy-tms-ui/popup/index.wxml']['helperWxs'] =f_['./modules/trails/copy-tms-ui/wxs/event.wxs'] || nv_require("p_./modules/trails/copy-tms-ui/wxs/event.wxs");
f_['./modules/trails/copy-tms-ui/popup/index.wxml']['helperWxs']();
f_['./modules/trails/copy-tms-ui/popup/index.wxml']['wxs'] =nv_require("m_./modules/trails/copy-tms-ui/popup/index.wxml:wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_buildContainerClass(nv_windowShow,nv_showOrHideAnimate,nv_round,nv_bottomSafeArea,nv_topSafeArea,nv_hideModeOpacity){var nv_classes = 'pop-window-body container-class';if (nv_windowShow){if (nv_showOrHideAnimate){nv_classes = nv_classes + ' show-animate'} else {nv_classes = nv_classes + ' hide-animate'}};if (nv_round){nv_classes = nv_classes + ' round'};if (nv_bottomSafeArea){nv_classes = nv_classes + ' safe-area'};if (nv_topSafeArea){nv_classes = nv_classes + ' top-safe-area'};if (nv_hideModeOpacity){nv_classes = nv_classes + ' hide-mode-opacity'};return(nv_classes)};function nv_buildMaskClasses(nv_hideCover,nv_windowShow,nv_showOrHideAnimate){var nv_classes = ' tms-popup-cover ';if (nv_hideCover || !nv_windowShow){nv_classes = nv_classes + 'tms-popup-hide-cover '};if (nv_showOrHideAnimate){nv_classes = nv_classes + 'show-bg-animate '} else {nv_classes = nv_classes + 'hide-bg-animate '};return(nv_classes)};function nv_buildAnimationStyle(nv_duration,nv_zIndex){var nv_style = 'transition-duration:' + nv_duration + 'ms;';if (nv_zIndex){nv_style = nv_style + 'z-index:' + nv_zIndex + ';'};return(nv_style)};nv_module.nv_exports = ({nv_buildContainerClass:nv_buildContainerClass,nv_buildMaskClasses:nv_buildMaskClasses,nv_buildAnimationStyle:nv_buildAnimationStyle,});return nv_module.nv_exports;}

f_['./modules/trails/copy-tms-ui/wxs/classnames.wxs'] = nv_require("p_./modules/trails/copy-tms-ui/wxs/classnames.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_Object = nv_require("p_./modules/trails/copy-tms-ui/wxs/object.wxs")();function nv_getClassNames(nv_extraMap,nv_rootClass){var nv_arr = [];if (nv_rootClass){nv_arr.nv_push(nv_rootClass)};nv_Object.nv_keys(nv_extraMap).nv_forEach((function (nv_name){if (nv_extraMap[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){var nv_className = nv_getKebabCase(nv_name);nv_arr.nv_push(nv_className)}}));return(nv_arr.nv_join(" "))};function nv_getKebabCase(nv_str){var nv_arr = nv_str.nv_split("");nv_str = nv_arr.nv_map((function (nv_item,nv_index){if (nv_item.nv_toUpperCase() === nv_item){if (nv_index === 0){return(nv_item)};return("-" + nv_item.nv_toLowerCase())} else {return(nv_item)}}));return(nv_str.nv_join(""))};nv_module.nv_exports = nv_getClassNames;return nv_module.nv_exports;}

f_['./modules/trails/copy-tms-ui/wxs/event.wxs'] = nv_require("p_./modules/trails/copy-tms-ui/wxs/event.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_onTouchMove(nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();if (nv_state.nv_lockScroll){return(false)}};function nv_onLockScrollChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_lockScroll = nv_newValue};nv_module.nv_exports = ({nv_onTouchMove:nv_onTouchMove,nv_onLockScrollChange:nv_onLockScrollChange,});return nv_module.nv_exports;}

f_['./modules/trails/copy-tms-ui/wxs/object.wxs'] = nv_require("p_./modules/trails/copy-tms-ui/wxs/object.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_regExp = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){if (!nv_obj){return([])};var nv_str = nv_JSON.nv_stringify(nv_obj).nv_replace(nv_regExp,'');var nv_items = nv_str.nv_split(',');return(nv_items.nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports = ({nv_keys:nv_keys,nv_isArray:nv_isArray,});return nv_module.nv_exports;}

f_['./modules/trails/copy-tms-ui/wxs/style.wxs'] = nv_require("p_./modules/trails/copy-tms-ui/wxs/style.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp("^[0-9]+$");function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test("" + nv_value) ? nv_value + "px":nv_value)};function nv_setSingleStyle(nv_stylekey,nv_styleVal){if (!nv_styleVal){return("")};return(nv_stylekey + ":" + nv_styleVal + ";")};function nv_setSingleUnit(nv_stylekey,nv_styleVal){if (nv_styleVal === undefined || nv_styleVal === null || nv_styleVal === ""){return("")};return(nv_stylekey + ":" + nv_addUnit(nv_styleVal) + ";")};function nv_setMultiUnit(){arguments.nv_length=arguments.length;var nv_style = "";for(var nv_i = 0;nv_i < arguments.nv_length;nv_i++){var nv_styleItem = arguments[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];nv_style += nv_setSingleUnit(nv_styleItem[(0)],nv_styleItem[(1)])};return(nv_style)};nv_module.nv_exports = ({nv_addUnit:nv_addUnit,nv_setSingleStyle:nv_setSingleStyle,nv_setMultiUnit:nv_setMultiUnit,nv_setSingleUnit:nv_setSingleUnit,});return nv_module.nv_exports;}

f_['./modules/trails/pages/lifeserver/lifeserver.wxml']={};
f_['./modules/trails/pages/lifeserver/lifeserver.wxml']['tools'] =nv_require("m_./modules/trails/pages/lifeserver/lifeserver.wxml:tools");
function np_5(){var nv_module={nv_exports:{}};function nv_calcDistance(nv_distance){return(nv_distance > 1000 ? (nv_distance / 1000).nv_toFixed(2) + '公里':nv_parseInt(nv_distance) + '米')};function nv_calcDistance2(nv_distance){return(nv_distance > 1000 ? nv_parseInt(nv_distance / 1000) + '公里':nv_parseInt(nv_distance) + '米')};function nv_calcTime(nv_seconds){var nv_hours = Math.nv_floor(nv_seconds / 3600);var nv_minutes = Math.nv_floor((nv_seconds % 3600) / 60);var nv_remaining_seconds = nv_seconds % 60;if (nv_hours <= 0){if (nv_minutes <= 0){return('1分钟')} else {return(nv_minutes + '分钟')}} else {return(nv_hours + '时' + nv_minutes + '分钟')}};function nv_transCommentNum(nv_num){return(nv_num >= 10000 ? ((nv_num / 10000).nv_toFixed(0) + '万'):nv_num)};nv_module.nv_exports = ({nv_calcDistance:nv_calcDistance,nv_calcDistance2:nv_calcDistance2,nv_calcTime:nv_calcTime,nv_transCommentNum:nv_transCommentNum,});return nv_module.nv_exports;}

f_['./modules/trails/pages/sendfile/sendfile.wxml']={};
f_['./modules/trails/pages/sendfile/sendfile.wxml']['timeConverter'] =nv_require("m_./modules/trails/pages/sendfile/sendfile.wxml:timeConverter");
function np_6(){var nv_module={nv_exports:{}};var nv_timestampToDate = (function (nv_timestamp){var nv_date = nv_getDate(nv_timestamp * 1000);var nv_year = nv_date.nv_getFullYear();var nv_month = nv_date.nv_getMonth() + 1;var nv_day = nv_date.nv_getDate();var nv_hour = nv_date.nv_getHours();var nv_minute = nv_date.nv_getMinutes();var nv_second = nv_date.nv_getSeconds();nv_month = nv_month < 10 ? '0' + nv_month:nv_month;nv_day = nv_day < 10 ? '0' + nv_day:nv_day;nv_hour = nv_hour < 10 ? '0' + nv_hour:nv_hour;nv_minute = nv_minute < 10 ? '0' + nv_minute:nv_minute;nv_second = nv_second < 10 ? '0' + nv_second:nv_second;return((nv_hour > 12 ? (nv_hour - 12):nv_hour) + ':' + nv_minute + (nv_hour > 12 ? ' 下午':' 上午'))});var nv_getFormatSize = (function (nv_size){if (nv_size == 0)return(0);;if (nv_size > 1000 * 1000 * 1000){return((nv_size / 1000 / 1000 / 1000).nv_toFixed(2) + 'GB')};if (nv_size > 1000 * 1000){return((nv_size / 1000 / 1000).nv_toFixed(2) + 'MB')};if (nv_size > 1000){return((nv_size / 1000).nv_toFixed(2) + 'KB')};return(nv_size.nv_toFixed(2) + 'B')});nv_module.nv_exports = ({nv_getFormatSize:nv_getFormatSize,nv_timestampToDate:nv_timestampToDate,});return nv_module.nv_exports;}

var x=['./modules/trails/pages/detail-share/detail-share.wxml'];d_[x[0]]={}
d_[x[0]]["detail-share"]=function(e,s,r,gg){
var z=gz$gwx17_1()
var b=x[0]+':detail-share'
r.wxVkey=b
gg.f=$gdc(f_["./modules/trails/pages/detail-share/detail-share.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/detail-share/detail-share.wxml'] = [$gwx17, './modules/trails/pages/detail-share/detail-share.wxml'];else __wxAppCode__['modules/trails/pages/detail-share/detail-share.wxml'] = $gwx17( './modules/trails/pages/detail-share/detail-share.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/Canvas2Img.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../@babel/runtime/helpers/classCallCheck"),e=require("../../@babel/runtime/helpers/createClass"),n={};function i(t){return Object.assign({},n,t)}exports.default=function(){return e((function e(n){t(this,e),this.setting=i.call(this,n),this.context=wx.createCanvasContext(this.setting.id),this.context.width=this.setting.width,this.context.height=this.setting.height}),[{key:"setAction",value:function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),i=1;i<e;i++)n[i-1]=arguments[i];t.call(this.context,n)}},{key:"draw",value:function(t){this.context.draw(t)}},{key:"preview",value:function(){return this}},{key:"save",value:function(){var t=this;return new Promise((function(e,n){wx.canvasToTempFilePath({canvasId:t.setting.id,height:t.setting.saveHeight?t.setting.saveHeight:t.setting.height,success:e,fail:n})}))}},{key:"compose",value:function(t){for(var e=this,n=arguments.length,i=new Array(n>1?n-1:0),s=1;s<n;s++)i[s-1]=arguments[s];return new Promise((function(n,s){t.call(e.context,i),e.context.draw(!0,(function(){e.save().then(n,s)}))}))}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/Canvas2Img.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/ProgressBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),s={base:0,progress:0,goal:100,step:8,intervalTime:200,isBreak:!1};function r(e){return e?Object.assign({},s,e):s}exports.default=function(){return t((function t(s){e(this,t),this.setting=r.call(this,s),this.setting.progress=0,this.intervalHandle=null}),[{key:"randomProgress",value:function(e,t){var s=e||this.setting.progress,r=t||this.setting.isBreak,i=this.setting,n=i.step,a=i.goal;return r&&s+3*n>a?s=a:r?s+=2*n:s>=a-1?s=a-1:s+n>a?s+=1:s=s+Math.random()*n|1,s}},{key:"intervalProgress",value:function(e){var t=this;this.intervalHandle=setInterval((function(){t.setting.progress<t.setting.goal?(t.setting.progress=t.randomProgress(),e&&e(t.setting.progress)):clearInterval(t.intervalHandle)}),this.setting.intervalTime)}},{key:"run",value:function(e,t){this.setting.goal=e,this.setting.isBreak=!!(e>=100),clearInterval(this.intervalHandle),this.intervalProgress(t)}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/ProgressBar.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/PushLocToCar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/typeof"),r=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/classCallCheck"),o=require("../../@babel/runtime/helpers/createClass"),n=getApp({allowDefault:!0}).tms.createRequest({withAuth:!0});exports.default=function(){function a(){t(this,a)}return o(a,null,[{key:"request",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return n.doRequest(e,r({},t),"post").then((function(e){var r=e||{},t=r.errCode,o=r.resData;return 0===t?o:Promise.reject(e)}))}},{key:"pushToCar",value:function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!r||"string"!=typeof r)throw new Error("pushToCar方法的参数wecarId必须是一个非空字符串,传递的值为".concat(r));if(!t||Array.isArray(t)||"object"!==e(t))throw new Error("pushToCar方法的参数poiInfo必须是非null且非数组对象类型,传递的值为: ".concat(t));var o=t.name,n=t.address,i=t.lat,l=t.lng,s=t.code;return[o,n,i,l].forEach((function(e){if(!e||"string"!=typeof e)throw new Error("pushLocToCar方法的参数poiInfo的字段name,address,lat,lng必须是非空字符串")})),a.request("trails/locpoi/send",{wecarId:r,name:o,address:n,lat:i,lng:l,code:s,sendTime:Date.now()/1e3})}},{key:"queryPoiList",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return a.request("trails/locpoi/list",{wecarId:e})}},{key:"deletePoi",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(!t||Array.isArray(t)||"object"!==e(t))throw new Error("deletePoi方法的参数poiInfo必须是一个非null，非数组的对象");var n=t.code;if(!n||"string"!=typeof n)throw new Error("deletePoi方法的参数poiInfo的字段code必须是一个非空字符串");return a.request("trails/locpoi/delete",r(r({},t),{},{wecarId:o}))}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/PushLocToCar.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/ServiceGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),i=getApp({allowDefault:!0}).tms.getLogManager(),a={storageKey:"trail_service_guide",init:!1,rawContent:{marketing:{lastClosedSeq:0},bottom:{lastTrailTime:0},top:{displayCount:{8:0,6:0,7:0},lastTrailTime:0}},read:function(e){if(!this.init)try{var t=wx.getStorageSync(this.storageKey);Object.assign(this.rawContent,t)}catch(e){i.error({err:e,module:"途迹",errName:"服务引导读取状态错误"})}return this.rawContent[e]},save:function(e,t){Object.assign(this.rawContent[e],t);try{wx.setStorageSync(this.storageKey,this.rawContent)}catch(e){i.error({err:e,module:"途迹",errName:"服务引导存储状态错误"})}}},r=[{seq:1,priority:1,messages:["超速啦！前去查询车辆违章情况","超速最高扣6分！快去看看是否有违章"],targetURL:"violation",highlight:["maxSpeed","speedingCnt"],position:"bottom"},{seq:4,priority:2,messages:["好像有点堵车哦，去看看油耗是多少吧"],targetURL:"refuelconsumption",highlight:["avgSpeed"],position:"bottom"},{seq:2,priority:3,messages:["超速啦！点击领取免费违章订阅提醒 违章情况早知道","本次行驶有超速 建议打开违章提醒功能","开启违章提醒，超速违章早发现"],targetURL:"violation",highlight:["maxSpeed","speedingCnt"],position:"bottom"},{seq:3,priority:4,messages:["驾驶风格非常激烈哦，测测油耗上升了多少吧"],targetURL:"refuelconsumption",highlight:["accelerateCnt","decelerateCnt"],position:"bottom"}],n=[{seq:8,priority:5,messages:["违章提醒服务助您文明出行安全驾车","开启违章提醒，告别罚款滞纳金","一键订阅违章提醒，从此告别滞纳金"],targetURL:"violation",position:"top"},{seq:6,priority:6,messages:["开启年检提醒，提前通知更安心","腾讯车联车主免费年检提醒福利待领取","年检日期常忘记？一键提醒更安心"],targetURL:"inspection",position:"top"},{seq:7,priority:7,messages:["腾讯车联挪车码限时免费领取中 有效降低30%贴条概率哦","腾讯车联挪车码，让爱车安心停放"],targetURL:"movecar",position:"top"}];exports.default=function(){return t((function t(i,a,r,n,o){e(this,t);var s=i.tripDetail,l=s.accelerateCnt,u=s.decelerateCnt,c=s.speedingCnt,p=s.maxSpeed,g=s.distance;this.tripDetail={tripId:i.tripId,maxSpeed:p,avgSpeed:g/1e3/(i.totalTime/60),accelerateCnt:l,decelerateCnt:u,speedingCnt:c,lastTrailTime:i.lastTrailTime},this.carInfo=a,this.userState=r,this.carState=n,this.guideCfg=o,this.currentGuideTipCfg=null}),[{key:"isViolationReady",value:function(){var e=this.carInfo,t=e.vin,i=e.engineNo,a=e.plate;return""!==t&&""!==i&&""!==a}},{key:"isNewEnergy",value:function(){return 1===this.carInfo.power}},{key:"getFormattedTip",value:function(){var e=this.getGuideTip();return null!==e&&(e.message=e.messages[Math.floor(Math.random()*e.messages.length)],e.url=this.getServiceTargetURL(e.targetURL),this.currentGuideTipCfg=e),e}},{key:"getGuideTip",value:function(){var e=this.getMarketingTip();return null!==e||null!==(e=this.getBottomTip())||null!==(e=this.getTopTip())&&this.updateDisplayCount(e),e}},{key:"getMarketingTip",value:function(){var e=a.read("marketing");return this.guideCfg?this.guideCfg.seq<=e.lastClosedSeq?null:this.guideCfg:null}},{key:"getBottomTip",value:function(){var e=a.read("bottom");if(this.tripDetail.lastTrailTime<=e.lastTrailTime)return null;var t=this.tripDetail,i=t.maxSpeed,n=t.avgSpeed,o=t.accelerateCnt,s=t.decelerateCnt;return i>=120&&!this.isViolationReady()?r[0]:!this.isNewEnergy()&&n<=10&&!this.userState.refuelConsumptionEnabled?r[1]:this.violationReady(i)?r[2]:this.refuelConsumption(o,s)?r[3]:null}},{key:"violationReady",value:function(e){return!(!(e>=120&&this.isViolationReady())||this.carState.violationSubscribeEnabled)}},{key:"refuelConsumption",value:function(e,t){return!this.isNewEnergy()&&e+t>=10&&!this.userState.refuelConsumptionEnabled}},{key:"getTopTip",value:function(){if(!this.checkIsNewTripDay())return null;var e=this.getDisplayCount();return e[n[0].seq]<3&&!this.carState.violationSubscribeEnabled?n[0]:e[n[1].seq]<3&&!this.carState.inspectEnabled?n[1]:e[n[2].seq]<3&&!this.userState.moveCarEnabled?n[2]:null}},{key:"checkIsNewTripDay",value:function(){var e=a.read("top");return this.tripDetail.lastTrailTime>e.lastTrailTime}},{key:"getDisplayCount",value:function(){return a.read("top").displayCount}},{key:"updateDisplayCount",value:function(e){var t=a.read(e.position),i=t.displayCount[e.seq];t.displayCount[e.seq]=i+1,a.save(e.position,t)}},{key:"storeCloseState",value:function(){this.currentGuideTipCfg&&this.currentGuideTipCfg.seq>=100&&a.save("marketing",{lastClosedSeq:this.currentGuideTipCfg.seq}),a.save("bottom",{lastTrailTime:this.tripDetail.lastTrailTime}),a.save("top",{lastTrailTime:this.tripDetail.lastTrailTime})}},{key:"getServiceTargetURL",value:function(e){var t="trailsServiceGuide",i=this.carInfo,a=i.wecarId,r=i.plateNumber,n=i.vin,o=i.engineNo;if("violation"===e)return this.isViolationReady()?"/modules/violation/pages/index/index?from=".concat(t,"&wecarId=").concat(a,"&plate=").concat(this.carInfo.plate):"/modules/violation/pages/guide/guide?wecarId=".concat(a,"&from=").concat(t);if("refuelconsumption"===e)return"/modules/refuelconsumption/pages/index/index?from=".concat(t);if("inspection"===e){var s="/modules/inspection/pages/index/index?wecarId=".concat(a);return""!==this.carInfo.inspectionExpireDate?s:"/modules/car/pages/carinfo/carinfo?required=plate,carType,usage,registrationDate&expandCert=true&wecarId=".concat(a,"&from=carCardInspection&navType=redirect&navUrl=").concat(encodeURIComponent("".concat(s,"&from=").concat(t)))}if("movecar"===e)return"/modules/movecar/pages/index/index?from=".concat(t);if("string"==typeof e&&""!==e){var l=e;return(l=(l=(l=(l=l.replace(/\${wecarId}/g,a)).replace(/\${plateNo}/g,encodeURIComponent(r))).replace(/\${vin}/g,n)).replace(/\${engineNo}/g,o)).indexOf("?")>0?"".concat(l,"&from=").concat(t):"".concat(l,"?from=").concat(t)}}}],[{key:"hasCloseGuideInThisTrip",value:function(e){return e<=a.read("bottom").lastTrailTime}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/ServiceGuide.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/TrailsDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=s(require("../../@babel/runtime/regenerator")),e=require("../../@babel/runtime/helpers/defineProperty"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../@babel/runtime/helpers/slicedToArray"),n=s(require("./TrailsModel")),r=s(require("../../dry/authManager/index")),o=s(require("./formatDetailData"));function s(t){return t&&t.__esModule?t:{default:t}}var c="https://static.img.tai.qq.com/mp/trails/fail.png",d={title:"加载失败",image:c},u={data:{subkey:n.default.getMapKey(),currentLayer:"travel",sid:"",from:"app",imgUrls:null,imgTempFile:{},preImgLoad:!1,progress:0,controls:[],showShareGuide:!1,mode:"normal",modifyImgSet:{},selectedCount:0,pictureDownBig:"http://3gimg.qq.com/pcmap/tx_mycar/icon/picture_default.png",type:""},onLoad:function(t){if(t.scene){var e=decodeURIComponent(t.scene),a=e.split("::"),r=i(a,2),o=r[0],s=r[1];Object.assign(t,{scene:e,fr:t.fr||o,id:t.id||s})}if(this.wecarId=t.wecarId,this.setData({sid:t.id,from:t.fr||"app"}),"share"===this.data.from){if(wx.hideShareMenu(),t.nickname){var c=decodeURIComponent(t.nickname);wx.setNavigationBarTitle({title:"".concat(c,"的途迹")}),wx.setStorage({key:"accUserName",data:c})}else n.default.getUserInformation(t.userId).then((function(t){var e=t.nickname;wx.setNavigationBarTitle({title:"".concat(e,"的途迹")})})).catch((function(){wx.setNavigationBarTitle({title:"我的途迹"})}));t.userId&&wx.setStorage({key:"accUserId",data:t.userId}),wx.setStorage({key:"source",data:"share"})}t.type&&"detail"===t.type&&this.setData({mode:t.mode,type:t.type,modifyImgSet:JSON.parse(t.modifyImgSet)})},onReady:function(){var t=this;"share"!==this.data.from&&setTimeout((function(){t.setControls()}),300)},onShow:function(){var t=this;wx.showLoading({title:"数据加载中",mask:!0}),this.BOOK=new n.default,this.fetchDetail((function(e){t.updateContent(e)}));var e=getCurrentPages(),a=(e[e.length-1].route||"").split("/"),i=a[a.length-1];n.default.reportEvt({wecarId:this.wecarId,evtType:"E007",from:this.data.from,trailsId:this.data.sid,pageName:i})},getMapContext:function(){return this.mapContext||(this.mapContext=wx.createMapContext("map")),this.mapContext},updateContent:function(t){n.default.reportEvt({wecarId:this.wecarId,evtType:"E041",error:"N",from:this.data.from,page:"otherPages",trailsId:this.data.sid,beginTime:t.begin_time||"",endTime:t.end_time||""});var e=o.default.parseContent(t),a=this.getTrailSummary(e);this.setData({content:e,imgUrls:e.imgUrls,summary:a}),this.getMapContext().includePoints({padding:[100,50,100,50],points:e.include_points}),"travel"===this.data.currentLayer?this.updateMarker():(this.fetchTempFile(),wx.hideLoading())},updateMarker:function(){var t=this;if(this.data.imgUrls.length){wx.showLoading({title:"数据加载中"});var e=function(e){var a=i(t.data.content.markers,2),n=a[0],r=a[1],o=[];o[0]=n,o[1]=r;for(var s=0;s<e.length;s+=1){var c=e[s];c.width=72,c.height=72,o[s+2]=c}t.setData({"content.markers":o})},a=[],n=this.data.imgUrls.map((function(e){return new Promise((function(i,n){a.push({id:e.picid,latitude:e.latitude,longitude:e.longitude,iconPath:"../../img/marker_picture_default.png"});var r="small_".concat(e.picid);t.BOOK.getPicture(r,e.markerUrl).then((function(t){Object.assign(e,{thumbTempFile:t.tempFilePath}),i(e)})).catch(n)}))}));e(a),Promise.all(n).then((function(a){var i=a.map((function(t){return{id:t.picid,iconPath:t.thumbTempFile,latitude:t.latitude,longitude:t.longitude,width:72,height:72}}));e(i),t.getMapContext().includePoints({padding:[100,50,100,50],points:t.data.content.include_points}),wx.hideLoading()})).catch((function(){wx.showToast({title:"加载图片失败",image:c})}))}else wx.hideLoading()},fetchDetail:function(t){var e=this,a=this.data.sid;this.BOOK.travelDetail(a).then(t).catch((function(t){var i=Object.assign({},d);t.errLog&&(i.title=t.errLog),wx.showToast(i),n.default.reportEvt({from:e.data.from,wecarId:e.wecarId,evtType:"E041",trailsId:a,error:"Y"})}))},setControls:function(){var t=this,e={id:0,iconPath:"https://static.img.tai.qq.com/mp/trails/carlocation_share.png",position:{left:325,top:360,width:40,height:40},clickable:!0};wx.getSystemInfo({success:function(a){var i=a.windowWidth,n=a.windowHeight-40-167;e.position.left=i-50,e.position.top=n-50-10;var r=t.data.controls;r.push(e),t.setData({controls:r})}})},controltap:function(){return this.showShareGuide()},changeLayer:function(t){var e=t.currentTarget.dataset.layer;this.setData({currentLayer:e}),"picture"===e?this.fetchTempFile():"travel"===e&&this.updateMarker()},fetchTempFile:function(i){var n=this;0!==this.data.imgUrls.length?this.data.imgUrls.forEach(function(){var r=a(t.default.mark((function a(r){var o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n.data.imgTempFile[r.picid]){t.next=14;break}return t.prev=1,t.next=4,n.BOOK.getPicture(r.picid,r.url);case 4:o=t.sent,n.setData(e({},"imgTempFile.".concat(r.picid),o.tempFilePath)),"function"==typeof i&&i(r.picid,o.tempFilePath),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(1),setTimeout((function(){n.fetchTempFile()}),2e3);case 12:t.next=17;break;case 14:if("function"==typeof i){t.next=16;break}return t.abrupt("return");case 16:i(r.picid,n.data.imgTempFile[r.picid]);case 17:case"end":return t.stop()}}),a,null,[[1,9]])})));return function(t){return r.apply(this,arguments)}}()):this.setData({mode:"normal"})},addPhoto:function(){var t=this;wx.chooseImage({count:1,sizeType:["compressed"],sourceType:["album"],success:function(e){var a=e.tempFilePaths,i=t.data.sid;wx.navigateTo({url:"../addphoto/addphoto?photoTempUrl=".concat(a,"&sid=").concat(i)})}})},shareBook:function(){var t="../share/drawshareimage?id=".concat(this.data.sid,"&wecarId=").concat(this.wecarId);return wx.navigateTo({url:t})},markerTap:function(t){for(var e=this.data.imgUrls,a=0;a<e.length;a+=1){var i=e[a];if(i.picid===t.markerId){this.navi({currentTarget:{dataset:Object.assign({photourl:i.url},i)}});break}}},bindPicChange:function(t){var e=t.detail.current,a=this.data.map.markers;a.push(a.shift(e,1)),this.setData({"map.markers":a,"pic_nav.cur":e+1})},navi:function(t){if("modify"!==this.data.mode){var e=t.currentTarget.dataset.picid,a=null,i=this.data.imgUrls.map((function(t){return t.picid===e&&(a=t),t.picid})),n=encodeURIComponent(a.url),r="../photodetail/photodetail?photoUrl=".concat(n,"&longitude=").concat(a.longitude,"&latitude=").concat(a.latitude,"&picid=").concat(e,"&time=").concat(a.time,"&picids=").concat(i.join("::"),"&sid=").concat(this.data.sid,"&fr=").concat(this.data.from),o=this.data.imgTempFile[e];r+=o?"&tempFile=".concat(encodeURIComponent(o)):"",r+=a.memory?"&memory=".concat(a.memory):"",wx.navigateTo({url:r})}},showShareGuide:function(){this.setData({showShareGuide:!0}),wx.getStorageSync("nickName")||wx.getUserInfo({success:function(t){var e=t.userInfo;return wx.setStorageSync("nickName",e.nickName)}})},tapShareGuideConfirm:function(){this.setData({showShareGuide:!1})},onShareAppMessage:function(){var t=wx.getStorageSync("nickName"),e="/modules/trails/pages/share/share?fr=share&id=".concat(this.data.sid,"&nickname=").concat(encodeURIComponent(t),"&userId=").concat(wx.getStorageSync("uid"));return{title:"".concat(t||"我","的行程"),path:e,success:function(){wx.showToast({title:"转发成功",icon:"success"})}}},changeMode:function(t){if(this.data.imgUrls&&this.data.imgUrls.length){var e=t.currentTarget.dataset.mode;this.setData({mode:e})}},tapModifyOption:function(t){var a=t.currentTarget.dataset.picid,i=this.data.modifyImgSet;i[a]=!i[a];var n=Object.keys(i).filter((function(t){return i[t]}));this.setData(e(e({},"modifyImgSet.".concat(a),i[a]),"selectedCount",n.length))},getBatchImg:function(){var t=[],e=this.data.modifyImgSet;return Object.keys(e).forEach((function(a){e[a]&&t.push(a)})),t},downloadTranvelImage:function(){var t=this,e=this.getBatchImg();if(e.length){wx.getSetting({success:function(a){!function(a){var i;if(a){wx.showLoading({title:"图片下载中",mask:!0});var n=e.map((function(e){return new Promise((function(a,i){wx.saveImageToPhotosAlbum({filePath:t.data.imgTempFile[e],success:a,fail:i})}))}));i=Promise.all(n)}else{var o=e.map((function(e){return{authName:"writePhotosAlbum",param:{filePath:t.data.imgTempFile[e]}}}));i=r.default.requireAuth(o)}i.then((function(){wx.showToast({title:"图片已下载"})})).catch((function(){wx.hideLoading(),wx.showToast(d)}))}(a.authSetting["scope.writePhotosAlbum"])}})}},deleteTranvelImage:function(){var t=this,e=this.getBatchImg();if(e.length){var a=function(){t.setData({modifyImgSet:{},selectedCount:0}),t.onShow()},i=function(n){t.BOOK.removePicture({sid:t.data.sid,picid:n}).then((function(){e.length?i(e.shift()):(wx.showToast({title:"删除图片成功"}),setTimeout(a,1500))})).catch((function(){wx.showToast(d),setTimeout(a,1500)}))};wx.showModal({title:"提示",content:"确认删除已选择的图片吗？",success:function(t){t.confirm&&(wx.showLoading({title:"图片删除中",mask:!0}),i(e.shift()))}})}},closeTip:function(){this.setData({"content.showAbnormalTip":!1})},confirmPictureSelected:function(){var t=this.data.modifyImgSet,e=getCurrentPages();e[e.length-2].setData({modifyImgSet:t,chooseImg:"choose",canvasImg:""}),wx.navigateBack()},getTrailSummary:function(t){var e=[],a=Number(t.distance);a>99.9&&(a=Math.floor(a)),e.push({key:"distance",number:a,unit:"km",desc:"本次里程"}),e.push({key:"totalTime",number:t.total_time_show,unit:t.total_time_unit,desc:"行驶时长"});var i=t.speed_ave;e.push({key:"avgSpeed",number:i,unit:"km/h",desc:"平均时速"});var n=Math.floor(t.speed_max);return e.push({key:"maxSpeed",number:n,unit:"km/h",desc:"最高时速"}),e.push({key:"accelerateCnt",number:t.accelerateCnt,unit:"次",desc:"急加速"}),e.push({key:"decelerateCnt",number:t.decelerateCnt,unit:"次",desc:"急减速"}),e.push({key:"speedingCnt",number:t.speedingCnt,unit:"次",desc:"超速行驶"}),e}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'modules/trails/TrailsDetail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/TrailsModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=l(require("../../@babel/runtime/regenerator")),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/classCallCheck"),n=require("../../@babel/runtime/helpers/createClass"),i=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/objectWithoutProperties"),o=l(require("./formatLocAndTrailData")),s=["images","tripId","totalTime","maxSpeed","beginTime","endTime","beginPosition","beginAddress","endPosition","endAddress"],u=["picId"],c=["content"];function l(e){return e&&e.__esModule?e:{default:e}}var f=getApp({allowDefault:!0}),d=f.tms.getReporter(),m=f.tms.createRequest({withAuth:!0}),g=f.tms.getEnvInfo().client,v={},h=f.tms.getLogManager(),p=function(e,t,r,n){return m.doRequest(e,t,"post").then((function(e){0===e.errCode?r(e.resData):n(e)}),n)},P=function(e){var t=e.images,r=void 0===t?[]:t,n=e.tripId,o=e.totalTime,c=e.maxSpeed,l=e.beginTime,f=e.endTime,d=e.beginPosition,m=e.beginAddress,g=e.endPosition,v=e.endAddress,h=a(e,s);return i({sid:n,total_time:o,speed_max:c,begin_time:l,end_time:f,begin_pos:d,begin_addr:m,end_pos:g,end_addr:v,images:r?r.map((function(e){var t=e.picId,r=a(e,u);return i({picid:t},r)})):[]},h)};(exports.default=function(){return n((function e(){r(this,e),this.shareMapTempPath={}}),[{key:"travelList",value:function(e){return new Promise((function(t,r){var n,o;e.wecarId?(n=e.wecarId,o=i({wecarId:n,type:2},e),m.post("trails/list",o).then((function(e){if(0===e.errCode){var n=e.resData,o=n.content,s=void 0===o?[]:o,u=a(n,c),l=s.map(P);t(i({content:l},u))}else r(e)}),r)):r(new Error(""))}))}},{key:"travelListToday",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=new Date,n=r.getFullYear(),i=r.getMonth(),a=r.getDate(),o=new Date(n,i,a).getTime()/1e3>>0,s=o+86400;return new Promise((function(r,n){e.travelList(Object.assign({},{beginTime:o,endTime:s},t)).then((function(e){return r(e.content)}),n)}))}},{key:"travelDetail",value:function(e){return new Promise((function(t,r){var n={type:2,tripId:e};return m.post("trails/detail",n).then((function(e){0===e.errCode?t(P(e.resData)):(Object.assign(e,{errLog:"error:".concat(e.errCode)}),r(e))}),r)}))}},{key:"travelRemove",value:function(e,t){return new Promise((function(r,n){p("trails/remove",{tripId:e,wecarId:t},r,(function(e){Object.assign(e,{errLog:"请求接口错误：".concat(e.data.errCode)}),n(e)}))}))}},{key:"upPicture",value:function(e,t){var r=0,n=i({tripId:t.sid},t),a=function(){return new Promise((function(t,i){f.tms.getLoginInfo().then((function(t){var r=t.userId;return n.userId=r,m.upload("trails/uploadPicture",e,n)})).then((function(e){var r=e;if("string"==typeof r)try{r=JSON.parse(r)}catch(e){i({errMsg:"网络异常"})}0===r.errCode?t(r):i(r)}),i),r+=1}))};return new Promise((function(e,t){var n=function(i){r<2&&void 0===i.errCode?a().then(e,n):t(i)};a().then(e,n)}))}},{key:"removePicture",value:function(e){return new Promise((function(t,r){var n=e.sid,i=e.picid;p("trails/removePicture",{tripId:n,picId:i},t,r)}))}},{key:"getPicture",value:function(e,t){var r=m.makeUrl("/travel?op=getBigPic&picid="),n=t||"".concat(r).concat(String(e)),i=function(t,r){return new Promise((function(){wx.downloadFile({url:n,success:function(r){Object.assign(r,{picid:e}),v[e]=r,t(r)},fail:r})}))},a=v[e];return new Promise(a?function(e,t){wx.getImageInfo({src:a.tempFilePath,success:function(){e(a)},fail:function(){i(e,t)}})}:i)}},{key:"getShareQRCode",value:function(e){var t=this;return new Promise((function(r,n){f.tms.getLoginInfo().then((function(t){var r=t.userId;return m.serialize("trails/shareQRCode",i({userId:r},e))})).then((function(i){t.getPicture("bookShareQRCode".concat(e.scene),i.url).then((function(e){wx.getImageInfo({src:e.tempFilePath,success:function(e){r(e)},fail:function(e){Object.assign(e,{errLog:"获取二维码失败"}),m.get(i.url).then((function(t){t.data&&t.data.error&&Object.assign(e,{errLog:"".concat(t.data.error," ").concat(t.data.info)}),n(e)})).catch((function(){n(e)}))}})})).catch((function(e){Object.assign(e,{errLog:"获取二维码失败"}),n(e)}))}))}))}},{key:"getShareMap",value:function(e){var t=this;return new Promise((function(r,n){f.tms.getLoginInfo().then((function(t){var r=t.userId;return m.serialize("trails/sharemap",i({userId:r},e))})).then((function(i){t.getPicture("shareMap".concat(e.sid),i.url).then((function(i){if(i.tempFilePath)wx.getImageInfo({src:i.tempFilePath,success:function(n){t.shareMapTempPath[e.sid]=n,r(n)},fail:function(a){var o=t.shareMapTempPath[e.sid];o?r(o):(Object.assign(a,{errLog:"生成轨迹地图失败",err:i.statusCode}),n(a))}});else{var a={err:i.statusCode,errLog:"生成轨迹地图失败"};n(a)}})).catch((function(e){Object.assign(e,{errLog:"生成轨迹地图失败"}),n(e)}))}))}))}},{key:"setTravelName",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return new Promise((function(r,n){p("trails/rename",{tripId:e,name:t},r,n)}))}},{key:"setPictureName",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return new Promise((function(r,n){p("trails/renamePicture",{picId:e,memory:t},r,n)}))}}],[{key:"getUserAddress",value:function(e){return new Promise((function(t,r){m.post("basic/lbs/decode",{lat:e.latitude,lng:e.longitude}).then((function(e){if(0===e.errCode){var n=e.resData,i=n.result.formatted_addresses.recommend,a=n.result.address;t({name:i,addr:a})}else r(e)})).catch(r)}))}},{key:"getlatestTrail",value:function(e,t,r,n){if(!e||"string"!=typeof e)throw new Error("getlatestTrail方法的参数wecarId必须为非空字符串,传递的值为:".concat(e));return m.post("trails/latest",{wecarId:e,withPoints:t,lat:r,lng:n}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},r=t.errCode,n=t.resData;return 0!==r?Promise.reject(e):n}))}},{key:"getCurCar",value:function(e){var t=f.tms.getCarManager().getCarInfo();return!e&&t&&t.wecarId||e&&t&&t.wecarId===e?Promise.resolve(t):m.post("user/carlist",{}).then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=t||{},n=r.errCode,i=r.resData,a=void 0===i?{}:i,o=a.list,s=void 0===o?[]:o;if(0!==n||s.length<1)return Promise.reject(new Error(""));var u=e||s[0].wecarId,c=s.filter((function(e){return e.wecarId===u}));return c.length<1?Promise.reject(new Error("")):Promise.resolve(c[0])}))}},{key:"getCarState",value:function(e){return m.post("trails/guide/carstate",{wecarId:e}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},r=t.errCode,n=t.resData;return 0!==r?Promise.reject(e):Promise.resolve(n)}))}},{key:"getUserState",value:function(){return m.post("trails/guide/userstate",{}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},r=t.errCode,n=t.resData;return 0!==r?Promise.reject(e):Promise.resolve(n)}))}},{key:"getStoredUserState",value:function(){return f.tms.callCloudFunc("user",{$url:"user/getState",key:"trailsPOISwitch"},!0).then((function(e){var t=e.result,r=t.errCode,n=t.resData;return 0!==r?Promise.reject(t):Promise.resolve(n)})).catch((function(e){return Promise.reject(e)}))}},{key:"setStoredUserState",value:(s=t(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",f.tms.callCloudFunc("user",{$url:"user/setState",key:"trailsPOISwitch",value:r},!0).then((function(e){var t=e.result,r=t.errCode,n=t.resData;return 0!==r?Promise.reject(t):Promise.resolve(n)})).catch((function(e){return Promise.reject(e)})));case 1:case"end":return e.stop()}}),t)}))),function(e){return s.apply(this,arguments)})},{key:"getServiceGuideConfig",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return f.tms.getConfig("/${client}/trails/serviceguide",e,null).catch((function(){}))}},{key:"getPOIList",value:function(e,t,r,n){return m.post("trails/poilist",{wecarId:e,tripId:t,poiTypes:r,points:n}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.errCode,r=e.resData,i=void 0===r?{}:r;if(0!==t)return Promise.reject(e);var a=i.wash,o=void 0===a?[]:a,s=i.refuel,u=void 0===s?[]:s,c=[];return null==o||o.map((function(e){return c.push(Object.assign(e,{type:"wash"}))})),null==u||u.map((function(e){return c.push(Object.assign(e,{type:"refuel"}))})),Promise.resolve({poiList:c,wash:o,refuel:u,selectedPoints:n})}))}},{key:"formatPlate",value:function(e){return e&&"string"==typeof e?e.length<=2||/·/.test(e)?e:"".concat(e.substring(0,2),"·").concat(e.substring(2)):""}},{key:"getSendToCarList",value:function(e){return m.post("user/carlist",{}).then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=t||{},n=r.errCode,i=r.resData,a=void 0===i?{}:i,o=a.list,s=void 0===o?[]:o;if(0!==n||s.length<1)return Promise.resolve([]);var u=[];return"refuel"===e&&(u=s.filter((function(e){var t=e.config,r=e.power,n=e.channel;return 0!==t.onlineRefuel&&1!==r&&"720000"!==n}))),Promise.resolve(u)})).catch((function(){return Promise.resolve([])}))}},{key:"pushLocToCar",value:function(e){return m.post("basic/lbs/send2car",i({},e)).then((function(e){return 0===e.errCode?e:Promise.reject(e)}))}},{key:"getMapKey",value:function(){return"mycar"===g?"WYZBZ-DRECD-5JU4N-P3U4W-TS2R3-6AFXQ":"ZQEBZ-MDFK4-KQNUY-XYMFI-F2M65-ENBDD"}},{key:"client",value:function(){return g}},{key:"reportEvt",value:function(e){var t={};t[4]=e.wecarId,t[26]="E",t[27]=e.evtType,t[28]=g,e.from&&(t[30]=e.from),e.trailsId&&(t[32]=e.trailsId),e.funcName&&(t[33]=e.funcName),e.identify&&(t[34]=e.identify),e.action&&(t[35]=e.action),e.error&&(t[36]=e.error),h.log("reportEvt",e.evtType),d.report({26:"E",27:e.evtType,31:i({},e)})}},{key:"getUserInformation",value:function(e){return new Promise((function(t,r){p("user/getinfo",{searchUserId:e},t,r)}))}},{key:"getlatestFinishTrail",value:function(e){if(!e||"string"!=typeof e)throw new Error("getlatestFinishTrail方法的参数wecarId必须为非空字符串,传递的值为:".concat(e));return m.post("trails/latestfinished",{wecarId:e}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},r=t.errCode,n=t.resData;return 0!==r&&601!==r?Promise.reject(e):n}))}},{key:"getTrailCurrentAddress",value:function(e){if(!e||"string"!=typeof e)throw new Error("getTrailCurrentAddress方法的参数wecarId必须为非空字符串,传递的值为:".concat(e));return m.post("trails/currentlocation",{wecarId:e}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},r=t.errCode,n=t.resData;return 0!==r&&601!==r?Promise.reject(e):n}))}},{key:"formatLocTrailData",value:function(e){var t=this;return this.getTrailCurrentAddress(e).then((function(r){return r.isRunning?(0,o.default)(r):t.getlatestFinishTrail(e).then((function(e){var t=r,n=e.content;return(0,o.default)(Object.assign(t,n))}))}))}},{key:"getWeeklyDetail",value:function(e,t){var r=this,n=this.getTime(),i=n.startTimeStamp,a=n.endTimeStamp,o=n.startDate,s=n.endDate;return m.post("trails/weekly/report",{wecarId:e,needTraceDetail:t,startTimeStamp:i,endTimeStamp:a}).then((function(e){if(0===e.errCode){var n=[];return t&&e.resData.traceDetails&&e.resData.traceDetails.forEach((function(e){n.push(r.formatPoints(e))})),Object.assign(e.resData,{startDate:o,endDate:s,traceDetails:n})}Promise.reject(e)})).catch((function(e){return Promise.reject(e)}))}},{key:"formatPoints",value:function(e){if(!Array.isArray(e))throw new Error("formatPoints方法的参数必须是一个数组类型");return 0===e.length?e:e.map((function(e){var t=e.x;return{latitude:e.y,longitude:t}}))}},{key:"queryUserinfo",value:function(){var e=this;return f.tms.getLoginInfo().then((function(t){var r=t.userId;return e.getUserInformation(r).then((function(e){return 0===e.errCode?Promise.reject(e):e.headImgUrl}))}))}},{key:"queryWeeklySubscribe",value:function(e){return m.post("trails/weekly/subscribestatus",{wecarId:e}).then((function(e){return 0===e.errCode?Promise.resolve(e.resData):Promise.reject(e)})).catch((function(e){return Promise.reject(e)}))}},{key:"getPubOpenId",value:function(){return m.post("user/getpubopenid",{}).then((function(e){return 0===e.errCode?e.resData.mycarPubOpenId:Promise.reject(e)})).catch((function(e){return Promise.reject(e)}))}},{key:"toSubscribeWeekly",value:function(e,t){return m.post("trails/weekly/subscribe",{wecarId:e,pubOpenId:t}).then((function(e){return 0===e.errCode?Promise.resolve(e.resData):Promise.reject(e)})).catch((function(e){return Promise.reject(e)}))}},{key:"getPubFollowStatus",value:function(){return m.get("user/official/followstatus",{}).then((function(e){return 0===e.errCode?e.resData.followStatus:Promise.reject(e)})).catch((function(e){return Promise.reject(e)}))}},{key:"cancelWeeklySubscribe",value:function(e){return m.post("trails/weekly/unsubscribe",{wecarId:e}).then((function(e){return 0===e.errCode?Promise.resolve(e.resData):Promise.reject(e)})).catch((function(e){return Promise.reject(e)}))}},{key:"getTime",value:function(){var e=new Date,t=e.getDay();0===t&&(t=7);var r=e.getTime()-864e5*(t-1)-6048e5,n=e.getTime()+864e5*(7-t)-6048e5;return{startTimeStamp:new Date("".concat(this.formatDate(r)," 00:00:00")).getTime(),endTimeStamp:new Date("".concat(this.formatDate(n)," 23:59:59")).getTime(),startDate:this.formatDate(r),endDate:this.formatDate(n)}}},{key:"formatDate",value:function(e){var t=new Date(e),r=t.getFullYear(),n=t.getMonth()+1>9?t.getMonth()+1:"0".concat(t.getMonth()+1),i=t.getDate()>9?t.getDate():"0".concat(t.getDate());return"".concat(r,"/").concat(n,"/").concat(i)}},{key:"followThePublic",value:function(){wx.showModal({title:"提示",content:'开通周报提醒服务，请先关注"我的车"公众号',confirmText:"去关注",confirmColor:"#337efe",success:function(e){if(e.confirm){wx.navigateTo({url:"".concat("/modules/x/webcontainer/webcontainer","?url=").concat(encodeURIComponent("http://mp.weixin.qq.com/s?__biz=MzAxMjQ4NjkwMA==&mid=100004334&idx=1&sn=2eea7c3b6134a0bff5df0ffed2e7f8be&chksm=1bb040752cc7c96302fd7bc7453d95899286cd79b8ebad677abf43d522cc8ddbe006e05507f9#rd"))})}}})}},{key:"setTrailSetting",value:function(e){return m.post("trails/settings/set",i({},e)).then((function(e){return 0===e.errCode?Promise.resolve(e.resData):Promise.reject(e)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryTrailSetting",value:function(e){return m.post("trails/settings/get",{wecarId:e},"post").then((function(e){return 0===e.errCode?Promise.resolve(e.resData):Promise.reject({cloudTripSwitch:0})})).catch((function(){return Promise.reject({cloudTripSwitch:0})}))}}]);var s}()).getMilestones=function(e,t){for(var r=Math.min(10,Math.max(Math.floor(e/2),3)),n=Math.floor(t.length/(r-1)),i=[t[0]],a=1;a<r-1;a++)i.push(t[a*n]);return i.push(t[t.length-1]),i};
},{isPage:false,isComponent:false,currentFile:'modules/trails/TrailsModel.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/canvasUntils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("../../@babel/runtime/helpers/createForOfIteratorHelper");exports.default={getTextLength:function(r,e){for(var t=0,n=0;n<r.length;n++){var o=r.charCodeAt(n);o>=1&&o<=126||65376<=o&&o<=65439?t++:t+=e?2:1}return t},transferBorder:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=r.match(/(\w+)px\s(\w+)\s(.*)/),t={};return e&&(t={width:+e[1],style:e[2],color:e[3]}),e?t:null},transferColor:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t="#";(e=(e=e.replace(/^rgba?\(/,"").replace(/\)$/,"")).split(", ")).length>3?e.length=3:e.length="";var n,o=r(e);try{for(o.s();!(n=o.n()).done;){var a=n.value;t+=(a=parseInt(a||0))<10?"0".concat(a):a.toString(16)}}catch(r){o.e(r)}finally{o.f()}return t},transferPadding:function(){for(var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"0 0 0 0",e=0,t=(r=r.split(" ")).length;e<t;e++)r[e]=+r[e].replace("px","");return r},transferBoxShadow:function(){var r,e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(t&&"none"!==t)return(e=t.match(/(\w+)\s(\w+)\s(\w+)\s(rgb.*)/))?(e.shift(),t=e,r=e[3]||"#ffffff"):(e=t.split(") "),r="".concat(e[0],")"),t=e[1].split("px ")),{offsetX:+t[0]||0,offsetY:+t[1]||0,blur:+t[2]||0,color:r}},getUid:function(r){return(r=r||"")+"xxyxxyxx".replace(/[xy]/g,(function(r){var e=16*Math.random()|0;return("x"===r?e:3&e|8).toString(16)}))}};
},{isPage:false,isComponent:false,currentFile:'modules/trails/canvasUntils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/copy-thirdparty/wxml2canvas/canvasUntils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper");exports.default={getTextLength:function(r,e){for(var t=0,n=0;n<r.length;n++){var o=r.charCodeAt(n);o>=1&&o<=126||65376<=o&&o<=65439?t++:t+=e?2:1}return t},transferBorder:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=r.match(/(\w+)px\s(\w+)\s(.*)/),t={};return e&&(t={width:+e[1],style:e[2],color:e[3]}),e?t:null},transferColor:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t="#";(e=(e=e.replace(/^rgba?\(/,"").replace(/\)$/,"")).split(", ")).length>3?e.length=3:e.length="";var n,o=r(e);try{for(o.s();!(n=o.n()).done;){var a=n.value;t+=(a=parseInt(a||0))<10?"0".concat(a):a.toString(16)}}catch(r){o.e(r)}finally{o.f()}return t},transferPadding:function(){for(var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"0 0 0 0",e=0,t=(r=r.split(" ")).length;e<t;e++)r[e]=+r[e].replace("px","");return r},transferBoxShadow:function(){var r,e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(t&&"none"!==t)return(e=t.match(/(\w+)\s(\w+)\s(\w+)\s(rgb.*)/))?(e.shift(),t=e,r=e[3]||"#ffffff"):(e=t.split(") "),r="".concat(e[0],")"),t=e[1].split("px ")),{offsetX:+t[0]||0,offsetY:+t[1]||0,blur:+t[2]||0,color:r}},getUid:function(r){return(r=r||"")+"xxyxxyxx".replace(/[xy]/g,(function(r){var e=16*Math.random()|0;return("x"===r?e:3&e|8).toString(16)}))}};
},{isPage:false,isComponent:false,currentFile:'modules/trails/copy-thirdparty/wxml2canvas/canvasUntils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/copy-thirdparty/wxml2canvas/wxml2canvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=s(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),a=s(require("./canvasUntils"));function s(t){return t&&t.__esModule?t:{default:t}}var n=["scaleToFill","aspectFit","aspectFill","widthFix","top","bottom","center","left","right","top left","top right","bottom left","bottom right"],o=function(){return r((function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};i(this,t),this.device=wx.getSystemInfoSync&&wx.getSystemInfoSync()||{},e.zoom?this.zoom=e.zoom||1:this.zoom=this.device.windowWidth/375,this.element=e.element,this.object=e.obj,this.width=e.width*this.zoom||0,this.height=e.height*this.zoom||0,this.destZoom=e.destZoom||3,this.destWidth=this.width*this.destZoom,this.destHeight=this.height*this.destZoom,this.translateX=e.translateX*this.zoom||0,this.translateY=e.translateY*this.zoom||0,this.gradientBackground=e.gradientBackground||null,this.background=e.background||"#ffffff",this.finishDraw=e.finish||function(t){},this.errorHandler=e.error||function(t){},this.progress=e.progress||function(t){},this.textAlign=e.textAlign||"left",this.fullText=e.fullText||!1,this.font=e.font||"14px PingFang SC",this._init()}),[{key:"draw",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1?arguments[1]:void 0,r=this;this.data=e,this.fef=i,this.progress(10),this._preloadImage(e.list).then((function(e){t.progress(30),r._draw()})).catch((function(t){return r.errorHandler(t)}))}},{key:"measureWidth",value:function(t,e){return e&&(this.ctx.font=e),(this.ctx.measureText(t)||{}).width||0}},{key:"_init",value:function(){this.progressPercent=0,this.data=null,this.ref=null,this.allPic=[],this.screenList=[],this.asyncList=[],this.imgUrl="",this.progressPercent=0,this.distance=0,this.progress(0),this.ctx=wx.createCanvasContext(this.element,this.obj),this.ctx.font=this.font,this.ctx.setTextBaseline("top"),this.ctx.setStrokeStyle("white"),this.debug="devtools"===this.device.platform,this._drawBakcground()}},{key:"_drawBakcground",value:function(){if(this.gradientBackground){var t={fill:{line:this.gradientBackground.line||[0,0,0,this.height],color:this.gradientBackground.color||["#fff","#fff"]}};this._drawRectToCanvas(0,0,this.width,this.height,t)}else{var e={fill:this.background};this._drawRectToCanvas(0,0,this.width,this.height,e)}}},{key:"_draw",value:(d=e(t.default.mark((function e(){var i,r,a,s,n,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1?arguments[1]:void 0;t.forEach((function(t,r){s[a++]=new Promise((function(r,a){var s=t.style;t.progress=i.distance,e&&(t.delay=0),"radius-image"===t.type?i._drawCircle(t,s,r,a,"image"):"text"===t.type?i._drawText(t,s,r,a):"line"===t.type?i._drawLine(t,s,r,a):"circle"===t.type?i._drawCircle(t,s,r,a):"rect"===t.type?i._drawRect(t,s,r,a):"image"===t.type?i._drawRect(t,s,r,a,"image"):"wxml"===t.type?i._drawWxml(t,s,r,a):r()}))}))},i=this,r=this.data.list||[],a=0,s=[],n=0,r.forEach((function(t){"wxml"===t.type?n+=3:n+=1})),this.distance=60/(n||1),this.progressPercent=30,this.asyncList=r.filter((function(t){return 1==t.delay})),r=r.filter((function(t){return 1!=t.delay})),t.next=13,o(r);case 13:return t.next=15,Promise.all(s).then((function(t){a=0,o(i.asyncList,!0),Promise.all(s).then((function(t){i.progress(90),i._saveCanvasToImage()}))})).catch((function(t){return i.errorHandler(t)}));case 15:case"end":return t.stop()}}),e,this)}))),function(){return d.apply(this,arguments)})},{key:"_saveCanvasToImage",value:function(){var t=this;wx.showLoading({title:"数据加载中",mask:!0}),setTimeout((function(){t.progress(95);var e={x:0,y:0,width:t.width,height:t.height,canvasId:t.element,success:function(e){t.progress(100),t.imgUrl=e.tempFilePath,t.finishDraw(t.imgUrl)},fail:function(e){return t.errorHandler({errcode:1e3,errMsg:"save canvas error",e:e})},complete:function(e){wx.hideLoading(),t.errorHandler(e)}};3!==t.destZoom&&(e.destWidth=t.destWidth,e.destHeight=t.destHeight),wx.canvasToTempFilePath(e,t.object)}),-1===t.device.system.indexOf("iOS")?2e3:1e3)}},{key:"_preloadImage",value:(h=e(t.default.mark((function e(){var i,r,a,s,n=arguments;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=n.length>0&&void 0!==n[0]?n[0]:[],r=this,a=[],s=0,i.forEach((function(t,e){t.url&&-1===r._findPicIndex(t.url)&&(r.allPic.push({url:t.url,local:""}),a[s++]=new Promise((function(e,i){if(!/^http/.test(t.url)||/^http:\/\/(tmp)|(usr)\//.test(t.url)||/^http:\/\/127\.0\.0\.1/.test(t.url)){var a=function(t){wx.getImageInfo({src:t,success:function(i){var a=r._findPicIndex(t);a>-1&&(r.allPic[a].local=t,r.allPic[a].width=i.width,r.allPic[a].height=i.height),e({tempFilePath:t})},fail:function(t){i(t)}})};t.isBase64?wx.getFileSystemManager().writeFile({filePath:t.url,data:t.isBase64.replace(/data:image\/(.*);base64,/,""),encoding:"base64",success:function(e){a(t.url)},fail:function(t){i(t)}}):a(t.url)}else wx.downloadFile({url:t.url.replace(/^https?/,"https"),success:function(a){wx.getImageInfo({src:a.tempFilePath,success:function(i){var s=r._findPicIndex(t.url);s>-1&&(r.allPic[s].local=a.tempFilePath,r.allPic[s].width=i.width,r.allPic[s].height=i.height),e(a)},fail:function(t){i(t)}})},fail:function(t){r.errorHandler({errcode:1001,errMsg:"download pic error"})}})})))})),t.next=7,Promise.all(a).then((function(t){return new Promise((function(t){t()}))})).catch((function(t){return new Promise((function(e,i){i(t)}))}));case 7:return t.abrupt("return",t.sent);case 8:case"end":return t.stop()}}),e,this)}))),function(){return h.apply(this,arguments)})},{key:"_findPicIndex",value:function(t){return this.allPic.findIndex((function(e){return e.url===t}))}},{key:"_drawRect",value:function(t,e,i,r,a,s){var o=this.zoom,l=0,h=e.width,d=e.height,c=e.width,u=e.height,f=null;try{var g;if(t.x=this._resetPositionX(t,e),t.y=this._resetPositionY(t,e),a){var x=this._findPicIndex(t.url);x>-1?(g=this.allPic[x].local,c=this.allPic[x].width,u=this.allPic[x].height):g=t.url}if(e.padding=e.padding||[],"inline-wxml"===s&&(t.x=t.x+(e.padding[3]&&e.padding[3]||0),t.y=t.y+(e.padding[0]&&e.padding[0]||0)),l=t.x+e.width+(e.padding[1]&&e.padding[1]||0),s||(h*=o,d*=o),e.dataset&&e.dataset.mode&&n.indexOf(e.dataset.mode)>-1&&(f={type:e.dataset.mode,width:c,height:u}),this._drawRectToCanvas(t.x,t.y,h,d,e,g,f),this._updateProgress(t.progress),!i)return{leftOffset:l,topOffset:0};i()}catch(t){self.errorHandler({errcode:a?1003:1002,errMsg:a?"drawImage error":"drawRect error",e:t})}}},{key:"_drawRectToCanvas",value:function(t,e,i,r,a,s,n){var o=this,l=a.fill,h=a.border,d=a.boxShadow;this.ctx.save(),this._drawBoxShadow(d,(function(a){l&&"string"!=typeof l&&!o.debug&&(o.ctx.setFillStyle(a.color||"#ffffff"),o.ctx.fillRect(t,e,i,r))})),s?n?this._resetImageByMode(s,t,e,i,r,n):this.ctx.drawImage(s,t,e,i,r):this._setFill(l,(function(){o.ctx.fillRect(t,e,i,r)})),this._drawBorder(h,a,(function(a){var s=a.width;o.ctx.strokeRect(t-s/2,e-s/2,i+s,r+s)})),this.ctx.draw(!0),this.ctx.restore()}},{key:"_resetImageByMode",value:function(t,e,i,r,a,s){var n=this,o=0,l=0,h=s.width,d=s.height;switch(s.type){case"scaleToFill":h=r,d=a,n.ctx.drawImage(t,e,i,r,a);break;case"widthFix":a=r/((h||1)/(d||1)),n.ctx.drawImage(t,e,i,r,a);break;case"aspectFit":if(h>d){var c=r/((h||1)/(d||1));l=-(a-c)/2,h=r,d=c}else{var u=a/((d||1)/(h||1));o=-(r-u)/2,h=u,d=a}x();break;case"aspectFill":if(h>d){var f=h/((d||1)/(a||1));o=(f-r)/2,h/d<2?(o=r/3,d/=((h=562)||1)/(r||1)):(h=f,d=a)}else{var g=d/((h||1)/(r||1));l=(g-a)/2,d/h<2?o=((h=562)-r)/2:h=r,d=g}x();break;case"top left":x();break;case"top":o=(s.width-r)/2,x();break;case"top right":o=s.width-r,x();break;case"left":l=(s.height-a)/2,x();break;case"center":o=(s.width-r)/2,l=(s.height-a)/2,x();break;case"right":o=s.width-r,l=(s.height-a)/2,x();break;case"bottom left":l=s.height-a,x();break;case"bottom":o=(s.width-r)/2,l=s.height-a,x();break;case"bottom right":o=s.width-r,l=s.height-a,x();break;default:h=r,d=a}function x(){n.ctx.save(),n.ctx.beginPath(),n.ctx.rect(e,i,r,a),n.ctx.clip(),n.ctx.drawImage(t,e-o,i-l,h,d),n.ctx.closePath(),n.ctx.restore()}}},{key:"_drawText",value:(l=e(t.default.mark((function e(i,r,s,n,o,l){var h,d,c,u,f,g,x,p,m,w,v,y,_,b,k,P,T,S,I,W,C,B,z,M,L,F,H,O,X,Y,R,N,j,E,A,U,q,D,Z,G;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(h=this.zoom,d=0,c=0,t.prev=3,r.fontSize=this._parseNumber(r.fontSize),u=Math.ceil((r.fontSize||14)*h),this.ctx.setTextBaseline("top"),this.ctx.font="".concat(r.fontWeight?r.fontWeight:"normal"," ").concat(u,"px ").concat(r.fontFamily||"PingFang SC"),this.ctx.setFillStyle(r.color||"#454545"),f=i.text||"",g=Math.floor(this.measureWidth(f,r.font||this.ctx.font)),x=this._getLineHeight(r),p=Math.ceil(g/(r.width||g))*x,m=Math.ceil((r.width||g)*(l?1:h)),w=r.whiteSpace||"nowrap",v=0,y=0,"string"==typeof r.padding&&(r.padding=a.default.transferPadding(r.padding)),i.x=this._resetPositionX(i,r),i.y=this._resetPositionY(i,r,p),this._drawBoxShadow(r.boxShadow),(r.background||r.border)&&this._drawTextBackgroud(i,r,g,p,l),"inline-text"===o)if(m=i.maxWidth,i.leftOffset+g>m){for(_=Math.max(Math.floor(g/m),1),b=f.length,k=Math.floor(b/_),P=i.leftOffset?i.leftOffset-i.originX:0,T=this._getTextSingleLine(f,m,k,0,P),S=T.endIndex,I=T.single,W=T.singleWidth,v=this._resetTextPositionX(i,r,W),y=this._resetTextPositionY(i,r),this.ctx.fillText(I,v,y),d=v+W,c=y,f=f.substring(S,f.length),S=0,_=Math.max(Math.floor(g/m),1),g=Math.floor(this.measureWidth(f,r.font||this.ctx.font)),i.x=i.originX,C=0;C<_;C++)B=this._getTextSingleLine(f,m,k,S),z=B.endIndex,M=B.single,L=B.singleWidth,S=z,M&&(v=this._resetTextPositionX(i,r,L,m),y=this._resetTextPositionY(i,r,C+1),this.ctx.fillText(M,v,y),C===_-1&&(d=v+L,c=x*_));F=f.substring(S,b),H=this.measureWidth(F),F&&(v=this._resetTextPositionX(i,r,H,m),y=this._resetTextPositionY(i,r,_+1),this.ctx.fillText(F,v,y),d=v+H,c=x*(_+1))}else v=this._resetTextPositionX(i,r,g,m),y=this._resetTextPositionY(i,r),this.ctx.fillText(i.text,v,y),d=v+g,c=x;else if(m&&g>m&&"wrap"!==w){for(O=r.lineClamp,X=f.length,Y=Math.floor(X/O),R=0,r.lineClamp&&O+1>r.lineClamp&&(O=r.lineClamp-1),N=0;N<O;N++)j=this._getTextSingleLine(f,m,Y,R),E=j.endIndex,A=j.single,U=j.singleWidth,R=E,v=this._resetTextPositionX(i,r,U,m),y=this._resetTextPositionY(i,r,N),this.ctx.fillText(A,v,y);q=f.substring(R,X),(D=this.measureWidth(q))>m&&((Z=this._getTextSingleLine(q,m,Y)).single,G=Z.singleWidth,D=G,q=f.substring(0,20)+"..."),v=this._resetTextPositionX(i,r,D,m),y=this._resetTextPositionY(i,r,O),this.ctx.fillText(q,v,y)}else v=this._resetTextPositionX(i,r,g,m),y=this._resetTextPositionY(i,r),this.ctx.fillText(i.text,v,y);return t.next=25,this.ctx.draw(!0);case 25:if(this._updateProgress(i.progress),!s){t.next=30;break}s(),t.next=31;break;case 30:return t.abrupt("return",{leftOffset:d,topOffset:c});case 31:t.next=36;break;case 33:t.prev=33,t.t0=t.catch(3),self.errorHandler({errcode:1004,errMsg:"drawText error",e:t.t0});case 36:case"end":return t.stop()}}),e,this,[[3,33]])}))),function(t,e,i,r,a,s){return l.apply(this,arguments)})},{key:"_drawTextBackgroud",value:function(t,e,i,r,a){if(e.width){var s=a?1:this.zoom,n=e.width||i,o=e.height||r,l={fill:e.background,border:e.border};e.padding=e.padding||[0,0,0,0],n+=(e.padding[1]||0)+(e.padding[3]||0),o+=(e.padding[0]||0)+(e.padding[2]||0),n*=s,o*=s,this._drawRectToCanvas(t.x,t.y,n,o,l)}}},{key:"_drawCircle",value:function(t,e,i,r,a,s){var n=this.zoom,o=e.r;try{var l;if(t.x=this._resetPositionX(t,e),t.y=this._resetPositionY(t,e),a){var h=this._findPicIndex(t.url);l=h>-1?this.allPic[h].local:t.url}s||(o*=n),this._drawCircleToCanvas(t.x,t.y,o,e,l),this._updateProgress(t.progress),i&&i()}catch(t){self.errorHandler({errcode:a?1006:1005,errMsg:a?"drawCircleImage error":"drawCircle error",e:t})}}},{key:"_drawCircleToCanvas",value:function(t,e,i,r,a){var s=this,n=r.fill,o=r.border,l=r.boxShadow;this.ctx.save(),this._drawBoxShadow(l,(function(r){(n&&"string"!=typeof n||a&&r.color)&&(s.ctx.setFillStyle(r.color||"#ffffff"),s.ctx.beginPath(),s.ctx.arc(t+i,e+i,i,0,2*Math.PI),s.ctx.closePath(),s.ctx.fill())})),a?(this.ctx.save(),this.ctx.beginPath(),this.ctx.arc(t+i,e+i,i,0,2*Math.PI),this.ctx.clip(),this.ctx.drawImage(a,t,e,2*i,2*i),this.ctx.closePath(),this.ctx.restore()):this._setFill(n,(function(){s.ctx.beginPath(),s.ctx.arc(t+i,e+i,i,0,2*Math.PI),s.ctx.closePath(),s.ctx.fill()})),this._drawBorder(o,r,(function(r){s.ctx.beginPath(),s.ctx.arc(t+i,e+i,i+r.width/2,0,2*Math.PI),s.ctx.stroke(),s.ctx.closePath()})),this.ctx.draw(!0),this.ctx.restore()}},{key:"_drawLine",value:function(t,e,i,r,a){var s=this.zoom;try{var n=t.x*s+this.translateX,o=t.y*s+this.translateY,l=t.x2*s+this.translateX,h=t.y2*s+this.translateY;this._drawLineToCanvas(n,o,l,h,e),this._updateProgress(t.progress),i&&i()}catch(t){self.errorHandler({errcode:1007,errMsg:"drawLine error",e:t})}}},{key:"_drawLineToCanvas",value:function(t,e,i,r,a){var s=a.stroke,n=a.dash,o=a.boxShadow;if(this.ctx.save(),s&&this._setStroke(s),this._drawBoxShadow(o),n){var l=[a.dash[0]||5,a.dash[1]||5],h=a.dash[2]||0;this.ctx.setLineDash(l,h||0)}this.ctx.moveTo(t,e),this.ctx.setLineWidth((a.width||1)*this.zoom),this.ctx.lineTo(i,r),this.ctx.stroke(),this.ctx.draw(!0),this.ctx.restore()}},{key:"_drawImage",value:function(t,e,i,r,a){var s=this.zoom;try{t.x=this._resetPositionX(t,e),t.y=this._resetPositionY(t,e),t.x=t.x+(e.padding[3]||0),t.y=t.y+(e.padding[0]||0);var n=this._findPicIndex(t.url),o=n>-1?this.allPic[n].local:t.url;this._drawImageToCanvas(o,t.x,t.y,e.width*s,e.height*s,e),this._updateProgress(t.progress),i&&i()}catch(t){self.errorHandler({errcode:1012,errMsg:"drawRect error",e:t})}}},{key:"_drawImageToCanvas",value:function(t,e,i,r,a,s){var n=this,o=(s.fill,s.border),l=s.boxShadow;this.ctx.save(),this._drawBoxShadow(l),this.ctx.drawImage(t,e,i,r,a),this._drawBorder(o,s,(function(t){var s=t.width;n.ctx.strokeRect(e-s/2,i-s/2,r+s,a+s)})),this.ctx.draw(!0),this.ctx.restore()}},{key:"_drawWxml",value:(o=e(t.default.mark((function i(r,a,s,n){var o,l,h=this;return t.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return o=this,l=[],i.prev=2,i.next=5,this._getWxml(r,a).then(function(){var i=e(t.default.mark((function e(i){var a,d,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=o._sortListByTop(i[0]),d=0,Object.keys(a).forEach((function(t){d+=a[t].length})),c=3*h.distance/(d||1),l=h._drawWxmlBlock(r,a,l,c,i[1]),l=h._drawWxmlInline(r,a,l,c,i[1]),t.next=9,Promise.all(l).then((function(t){s&&s()})).catch((function(t){n&&n(t)}));case 9:case"end":return t.stop()}}),e)})));return function(t){return i.apply(this,arguments)}}());case 5:i.next=10;break;case 7:i.prev=7,i.t0=i.catch(2),o.errorHandler({errcode:1008,errMsg:"drawWxml error"});case 10:case"end":return i.stop()}}),i,this,[[2,7]])}))),function(t,e,i,r){return o.apply(this,arguments)})},{key:"_drawWxmlBlock",value:function(t,e,i,r,a){var s=this,n=a?a.left:0,o=a?a.top:0;return Object.keys(e).forEach((function(a,l){var h=e[a].sort((function(t,e){return t.left-e.left}));(h=h.filter((function(t){return t.dataset.type&&-1===t.dataset.type.indexOf("inline")}))).forEach((function(e,a){i[a]=new Promise((function(i,a){(e=s._transferWxmlStyle(e,t,n,o)).progress=r;var l=e.dataset.type;function h(){"text"===l?s._drawWxmlText(e,i,a):"image"===l?s._drawWxmlImage(e,i,a):"radius-image"===l?s._drawWxmlCircleImage(e,i,a):"background-image"===l&&s._drawWxmlBackgroundImage(e,i,a)}e.dataset.delay?setTimeout((function(){h()}),e.dataset.delay):h()}))}))})),i}},{key:"_drawWxmlInline",value:function(t,e,i,r,a){var s=this,n=0,o=0,l=0,h=a?a.left:0,d=a?a.top:0,c=new Promise((function(i,a){var c,u=1/0,f=0;Object.keys(e).forEach((function(t){e[t].filter((function(t){return t.dataset.type&&t.dataset.type.indexOf("inline")>-1})).forEach((function(t){t.left<u&&(u=t.left),t.right>f&&(f=t.right)}))})),c=Math.ceil(f-u||s.width),Object.keys(e).forEach((function(i,a){for(var u=e[i].sort((function(t,e){return t.left-e.left})),f=-1,g=0,x=u.length;g<x;g++)if(u[g]&&u[g+1]&&u[g].bottom>u[g+1].bottom){f=g;break}f>-1&&u.push(u.splice(f,1)[0]);var p=u.filter((function(t){return t.dataset.type&&t.dataset.type.indexOf("inline")>-1})),m=p[0]?p[0].left:0;(Math.abs(n+l-i)>2||o-m-h>=c||o<=m-h-2)&&(o=0),l=+i,n=0,p.forEach((function(e,i){(e=s._transferWxmlStyle(e,t,h,d)).progress=r;var a=e.dataset.type;if("inline-text"===a){var l=s._drawWxmlInlineText(e,o,c);o=l.leftOffset,n=l.topOffset}else if("inline-image"===a){var u=s._drawWxmlImage(e)||{};o=u.leftOffset||0,n=u.topOffset||0}}))})),i()}));return i.push(c),i}},{key:"_drawWxmlInlineText",value:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=arguments.length>2?arguments[2]:void 0,r=t.dataset.text||"";t.dataset.maxlength&&r.length>t.dataset.maxlength&&(r=r.substring(0,t.dataset.maxlength)+"...");var a={text:r,originX:t.left,x:e||t.left,y:t.top,progress:t.progress,leftOffset:e,maxWidth:i};"rgba(0, 0, 0, 0)"!==t.backgroundColor?t.background=t.backgroundColor:t.background="rgba(0, 0, 0, 0)",t.dataset.background&&(t.background=t.dataset.background);var s=this._drawText(a,t,null,null,"inline-text","wxml");return s}},{key:"_drawWxmlText",value:function(t,e,i){var r=t.dataset.text||"";t.dataset.maxlength&&r.length>t.dataset.maxlength&&(r=r.substring(0,t.dataset.maxlength)+"...");var a={text:r,x:t.left,y:t.top,progress:t.progress};"rgba(0, 0, 0, 0)"!==t.backgroundColor?t.background=t.backgroundColor:t.background="rgba(0, 0, 0, 0)",t.dataset.background&&(t.background=t.dataset.background),this._drawText(a,t,e,i,"text","wxml")}},{key:"_drawWxmlImage",value:function(t,e,i){var r={url:t.dataset.url,x:t.left,y:t.top,progress:t.progress};return this._drawRect(r,t,e,i,"image","inline-wxml")}},{key:"_drawWxmlCircleImage",value:function(t,e,i){var r={url:t.dataset.url,x:t.left,y:t.top,progress:t.progress};t.r=t.width/2,this._drawCircle(r,t,e,i,!0,"wxml")}},{key:"_drawWxmlBackgroundImage",value:function(t,e,i){var r=t.dataset.url,a=this._findPicIndex(r);r=a>-1?this.allPic[a].local:r;t.backgroundSize.replace(/px/g,"").split(" ");var s={url:r,x:t.left,y:t.top,progress:t.progress};this._drawRect(s,t,e,i,"image","wxml")}},{key:"_getWxml",value:(s=e(t.default.mark((function e(i,r){var a,s,n,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=this,s=this.obj?wx.createSelectorQuery().in(this.obj):wx.createSelectorQuery(),n=new Promise((function(t,e){var r=0;s.selectAll("".concat(i.class)).fields({dataset:!0,size:!0,rect:!0,computedStyle:["width","height","font","fontSize","fontFamily","fontWeight","fontStyle","textAlign","color","lineHeight","border","borderColor","borderStyle","borderWidth","verticalAlign","boxShadow","background","backgroundColor","backgroundImage","backgroundPosition","backgroundSize","paddingLeft","paddingTop","paddingRight","paddingBottom"]},(function(e){if(0==r++){var i=a._formatImage(e),s=i.list;e=i.res,a._preloadImage(s).then((function(i){t(e)})).catch((function(t){a.errorHandler({errcode:1009,errMsg:"drawWxml preLoadImage error"})}))}})).exec()})),o=new Promise((function(t,e){i.limit||t({top:0,width:a.width/a.zoom}),s.select("".concat(i.limit)).fields({dataset:!0,size:!0,rect:!0},(function(e){t(e)})).exec()})),t.next=6,Promise.all([n,o]);case 6:return t.abrupt("return",t.sent);case 7:case"end":return t.stop()}}),e,this)}))),function(t,e){return s.apply(this,arguments)})},{key:"_getLineHeight",value:function(t){var e,i=this.zoom;return t.dataset&&t.dataset.type&&(i=1),!isNaN(t.lineHeight)&&t.lineHeight>t.fontSize?e=t.lineHeight:(t.lineHeight=(t.lineHeight||"")+"",e=(e=+t.lineHeight.replace("px",""))||1.2*(t.fontSize||14)),e*i}},{key:"_formatImage",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=[];return t.forEach((function(i,r){var s=i.dataset,n=a.default.getUid(),o="".concat(wx.env.USER_DATA_PATH,"/").concat(n,".png");if("image"!==s.type&&"radius-image"!==s.type||!s.url){if("background-image"===s.type&&i.backgroundImage.indexOf("url")>-1){var l=i.backgroundImage.replace(/url\((\"|\')?/,"").replace(/(\"|\')?\)$/,""),h={url:s.base64?o:l,isBase64:!!s.base64&&l};t[r].dataset=Object.assign(t[r].dataset,h),e.push(h)}}else{var d={url:s.base64?o:s.url,isBase64:!!s.base64&&s.url};t[r].dataset=Object.assign(t[r].dataset,d),e.push(d)}})),{list:e,res:t}}},{key:"_updateProgress",value:function(t){this.progressPercent+=t,this.progress(this.progressPercent)}},{key:"_sortListByTop",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e={};return t.forEach((function(t,i){var r=t.top;e[r]||(e[r-2]?r-=2:e[r-1]?r-=1:e[r+1]?r+=1:e[r+2]?r+=2:e[r]=[]),e[r].push(t)})),e}},{key:"_parseNumber",value:function(t){return isNaN(t)?+(t||"").replace("px",""):t}},{key:"_transferWxmlStyle",value:function(t,e,i,r){var s=+t.dataset.left||0,n=+t.dataset.top||0;t.width=this._parseNumber(t.width),t.height=this._parseNumber(t.height),t.left=this._parseNumber(t.left)-i+(s+(e.x||0))*this.zoom,t.top=this._parseNumber(t.top)-r+(n+(e.y||0))*this.zoom;var o=t.dataset.padding||"0 0 0 0";"string"==typeof o&&(o=a.default.transferPadding(o));var l=Number(t.paddingTop.replace("px",""))+Number(o[0]),h=Number(t.paddingRight.replace("px",""))+Number(o[1]),d=Number(t.paddingBottom.replace("px",""))+Number(o[2]),c=Number(t.paddingLeft.replace("px",""))+Number(o[3]);return t.padding=[l,h,d,c],t}},{key:"_resetPositionX",value:function(t,e){var i=this.zoom,r=0;return e.dataset&&e.dataset.type&&(i=1),r=t.x<0&&t.type?this.width+t.x*i-e.width*i:t.x*i,parseInt(e.borderWidth)&&(r+=parseInt(e.borderWidth)),r+this.translateX}},{key:"_resetPositionY",value:function(t,e,i){var r=this.zoom,a=0;return e.dataset&&e.dataset.type&&(r=1),a=t.y<0?this.height+t.y*r-(i||e.height*r):t.y*r,parseInt(e.borderWidth)&&(a+=parseInt(e.borderWidth)),a+this.translateY}},{key:"_resetTextPositionX",value:function(t,e,i,r){var a=e.textAlign||"left",s=t.x;return"center"===a?s=(r-i)/2+t.x:"right"===a&&(s=r-i+t.x),s+(e.padding&&e.padding[3]||0)+this.translateX}},{key:"_resetTextPositionY",value:function(t,e){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,r=this.zoom;e.dataset&&e.dataset.type&&(r=1);var a=this._getLineHeight(e),s=Math.ceil((e.fontSize||14)*r),n=(e.dataset&&e.dataset.type||"").indexOf("inline")>-1?0:(a-s)/2,o=e.padding&&e.padding[0]||0;return t.y+n+i*a+o+this.translateY}},{key:"_getTextSingleLine",value:function(t,e,i){for(var r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:0,s=0,n=r+i+s,o=t.substring(r,n),l=this.measureWidth(o);Math.round(a+l)>e;)n=r+i+--s,o=t.substring(r,n),l=this.measureWidth(o);return{endIndex:n,single:o,singleWidth:l}}},{key:"_drawBorder",value:function(t,e,i){var r=this.zoom;if(e.dataset&&e.dataset.type&&(r=1),(t=a.default.transferBorder(t))&&t.width){if(this._drawBoxShadow(),t){if(this.ctx.setLineWidth(t.width*r),"dashed"===t.style){var s=e.dash||[5,5,0],n=s[2]||0,o=[s[0]||5,s[1]||5];this.ctx.setLineDash(o,n)}this.ctx.setStrokeStyle(t.color)}i&&i(t)}}},{key:"_drawBoxShadow",value:function(t,e){(t=a.default.transferBoxShadow(t))?this.ctx.setShadow(t.offsetX,t.offsetY,t.blur,t.color):this.ctx.setShadow(0,0,0,"#ffffff"),e&&e(t||{})}},{key:"_setFill",value:function(t,e){if(t){if("string"==typeof t)this.ctx.setFillStyle(t);else{var i=t.line,r=t.color,a=this.ctx.createLinearGradient(i[0],i[1],i[2],i[3]);a.addColorStop(0,r[0]),a.addColorStop(1,r[1]),this.ctx.setFillStyle(a)}e&&e()}}},{key:"_setStroke",value:function(t,e){if(t){if("string"==typeof t)this.ctx.setStrokeStyle(t);else{var i=t.line,r=t.color,a=this.ctx.createLinearGradient(i[0],i[1],i[2],i[3]);a.addColorStop(0,r[0]),a.addColorStop(1,r[1]),this.ctx.setStrokeStyle(a)}e&&e()}}}]);var s,o,l,h,d}();exports.default=o;
},{isPage:false,isComponent:false,currentFile:'modules/trails/copy-thirdparty/wxml2canvas/wxml2canvas.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/copy-tms-ui/utils/classnames.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t,u){var e=[];return u&&e.push(u),t&&Object.keys(t).forEach((function(u){t[u]&&e.push(u)})),e.join(" ")};
},{isPage:false,isComponent:false,currentFile:'modules/trails/copy-tms-ui/utils/classnames.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/copy-tms-ui/utils/inputBehavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={properties:{customStyle:String,confirmType:String,confirmHold:Boolean,placeholder:String,placeholderStyle:String,disabled:Boolean,readonly:Boolean,autoFocus:Boolean,focus:Boolean,maxlength:{type:Number,value:-1},customValue:{type:String,value:""},cursorSpacing:{type:Number,value:50},textAlign:{type:String,value:"left"},type:{type:String,value:"text"},clearable:{type:Boolean,value:!0},invalid:{type:Boolean,value:!1},cursor:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean,selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1}},data:{content:"",placeholderClass:"placeholder-class",focused:!1},attached:function(){this.updateValue()},methods:{updateValue:function(){this.setData({content:this.data.customValue||""})},clearInput:function(){var e=this.data,t=e.disabled,a=e.readonly;t||a||(this.setData({content:""}),this.triggerEvent("clear-input"))},onInputChange:function(e){var t=this.data,a=t.type,n=t.content,o=e.detail.value;return/number|idcard/.test(a)&&!/^\d*$/.test(o)?n:"digit"!==a||/^[0-9]*(\.?[0-9]*)?$/.test(o)?(this.setData({content:o}),void this.triggerEvent("content-change",e.detail)):n},onClick:function(e){this.triggerEvent("click",e.detail)},onBlur:function(e){this.setData({focused:!1}),this.triggerEvent("blur",e.detail)},onFocus:function(e){this.setData({focused:!0}),this.triggerEvent("focus",e.detail)},onConfirm:function(e){this.triggerEvent("confirm",e.detail)},onKeyboardHeightChange:function(e){this.triggerEvent("keyboardheightchange",e.detail)}},observers:{customValue:function(){this.updateValue()}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'modules/trails/copy-tms-ui/utils/inputBehavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/copy-tms-ui/utils/rect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRect=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).select(t).boundingClientRect(n).exec()}))},exports.getRectAll=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).selectAll(t).boundingClientRect(n).exec()}))},exports.getSystemInfoSync=function(){e||(e=wx.getSystemInfoSync());return e};var e=null;
},{isPage:false,isComponent:false,currentFile:'modules/trails/copy-tms-ui/utils/rect.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/copy-tms-ui/utils/style.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getNumberUnit=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"px",i=Number(e.replace(/[^0-9]/gi,"")||t),n=e.replace(/[0-9]/gi,"")||r;return[i,n]};
},{isPage:false,isComponent:false,currentFile:'modules/trails/copy-tms-ui/utils/style.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/formatDetailData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("./utils"),e=function(){var t=[180,80,80,80];try{var e=(wx.getSystemInfoSync()||{}).model;(void 0===e?"":e).search(/iPhone/)<0&&(t[0]=100)}catch(e){t[0]=100}return t},i={parseContent:function(i,n){Object.assign(i,{begin_addr:i.begin_addr.substr(0,17),end_addr:i.end_addr.substr(0,17),distance:parseFloat(i.distance/1e3).toFixed(2)}),Object.assign(i,{speed_ave:(i.distance/(i.total_time/60)).toFixed(1)}),Object.assign(i,{speed_max:i.speed_max.toFixed(1),speed_ave:0===i.total_time?"0.0":i.speed_ave,total_time_show:i.total_time>=60?(i.total_time/60).toFixed(1):i.total_time,total_time_unit:i.total_time>=60?"hours":"mins"});var a=new Date(1e3*i.begin_time),o=new Date(1e3*i.end_time),r=a.getMonth()+1,s=(0,t.zeroize)(a.getHours()),c=(0,t.zeroize)(a.getMinutes()),d=(0,t.zeroize)(o.getHours()),l=(0,t.zeroize)(o.getMinutes()),u="".concat(a.getFullYear(),".").concat(r<10?"0".concat(r):r,".").concat(a.getDate()<10?"0".concat(a.getDate()):a.getDate(),"的途迹");Object.assign(i,{render_date:"".concat(a.getFullYear(),"年").concat(r,"月").concat(a.getDate(),"日"),trailsDate:u}),Object.assign(i,{time_show:"".concat(i.render_date," ").concat(s,":").concat(c," - ").concat(d,":").concat(l),render_begin_time:"".concat(s,":").concat(c),render_end_time:"".concat(d,":").concat(l),tripName:i.tripName||"".concat(i.render_date,"的途迹")});var g=this.formatMapPoints(i),p=!!this.dottedLine&&this.dottedLine;return Object.assign(i,{polyline:[{dottedLine:p,points:g,color:"#244cb8",width:p?4:6},{dottedLine:p,points:g,color:"#3876fd",width:4}],include_points:g,showAbnormalTip:1===i.credibility}),Object.assign(i,{markers:this.setPolylineMarker(i),imgUrls:this.formatTravelPicture(i),padding:e()}),"function"==typeof n&&n(i),i},formatMapPoints:function(t){var e=t.points||[],i=Object.assign({t:t.begin_time,exotic:!0},t.begin_pos),n=Object.assign({t:t.end_time,exotic:!0},t.end_pos);this.dottedLine=!1,0===e.length&&(this.dottedLine=!0,e.push(i,n));var a=e.pop();return e.push(a&&a.x&&a.y&&a.t?a:n),e.map((function(t){return{longitude:t.x,latitude:t.y}}))},formatTravelPicture:function(t){var e=t.images;return e&&e.length?e.map((function(t){var e=t.pos.split(",");return Object.assign({},t,{url:t.bigUrl,thumbUrl:t.smallUrl,longitude:e[0],latitude:e[1]})})):[]},setPolylineMarker:function(t){if(!t.points)return[];var e=t.markers||[],i=t.points,n=i.length,a=i[0].x,o=i[0].y,r=i[n-1].x,s=i[n-1].y;return n<2&&(a=t.begin_pos.x,o=t.begin_pos.y,r=t.end_pos.x,s=t.end_pos.y),e.push({id:0,iconPath:"https://static.img.tai.qq.com/mp/trails/trail_start_icon_v2.png",latitude:o,longitude:a,width:35,height:35,anchor:{x:.5,y:.5}},{id:1,iconPath:"https://static.img.tai.qq.com/mp/trails/trail_end_icon_v3.png",latitude:s,longitude:r,width:35,height:35,anchor:{x:.5,y:.5}}),e}};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'modules/trails/formatDetailData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/formatList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./utils");module.exports=function(t){var n=[];return t.forEach((function(t){Object.assign(t,{time:(0,e.formatTime)(60*t.total_time)});var i=wx.getSystemInfoSync().screenWidth,a=t.images.length>0?0:40,c=Math.round((i-15-63-60+a)/15);c=Math.min(c,17),Object.assign(t,{begin_addr:(0,e.subStrAddress)(t.begin_addr,c,1),end_addr:(0,e.subStrAddress)(t.end_addr,c,1)});var s=1e3*t.begin_time,o=1e3*t.end_time,r=new Date(s),d=new Date(o);Object.assign(t,{begin_time:"".concat((0,e.zeroize)(r.getHours()),":").concat((0,e.zeroize)(r.getMinutes())),end_time:"".concat((0,e.zeroize)(d.getHours()),":").concat((0,e.zeroize)(d.getMinutes())),date:"".concat(r.getFullYear(),"年").concat(r.getMonth()+1,"月").concat(r.getDate(),"日"),btime:t.begin_time,etime:t.end_time}),t.oil&&Object.assign(t,{oil:"".concat(t.oil,"升")}),t.distance>=100&&(Object.assign(t,{distance:"".concat((t.distance/1e3).toFixed(2),"公里")}),n.push(t))})),n};
},{isPage:false,isComponent:false,currentFile:'modules/trails/formatList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/formatLocAndTrailData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("./utils"),i=getApp().tms,n={content:"",color:"#ffffff",fontSize:"11",bgColor:"#1569f3",padding:"8",borderRadius:6,display:"ALWAYS",textAlign:"center"},r=function(t){return{start:"https://static.img.tai.qq.com/mp/trails/trail_start_icon_v2.png",end:"https://static.img.tai.qq.com/mp/trails/trail_end_icon_v2.png",endrunning:"https://static.img.tai.qq.com/mp/trails/trail_endrunning_icon.png",userLoc:"https://static.img.tai.qq.com/mp/trails/loc.png"}[t]},a=function(){var t=[180,80,80,80];try{var e=(wx.getSystemInfoSync()||{}).model;(void 0===e?"":e).search(/iPhone/)<0&&(t[0]=100)}catch(e){t[0]=100}return t},o=function(t){if(!Array.isArray(t))throw new Error("formatPoints方法的参数必须是一个数组类型");return 0===t.length?t:t.map((function(t){var e=t.x;return{latitude:t.y,longitude:e}}))},s=function(i){var a=i.startLocation,o=i.currentLocation,s=i.bearing,d={iconPath:r("end"),latitude:o.y,longitude:o.x,id:0,width:29,height:52,zIndex:2,anchor:{x:.5,y:.5},rotate:s},c=[d];return i.isRunning?(d.iconPath=r("endrunning"),d.callout=t(t({},n),{},{content:"行驶中 ".concat(i.speed.toFixed(2),"km/h")}),d.width=70,d.height=70):(d.callout=t(t({},n),{},{content:"ⓟ 停车中 ".concat((0,e.formatTimeWithDetails)(i.parkTimeStamp))}),c.push({iconPath:r("start"),latitude:a.y,longitude:a.x,id:1,width:28,height:28,anchor:{x:.5,y:.5},zIndex:1})),c};exports.default=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=s(t),n="".concat(i.dateToString(1e3*t.beginTime).replace(/-/,"年").replace(/-/,"月"),"日"),d=i.dateToString(1e3*t.beginTime,!0).substr(11),c=t.beginAddress,u=t.endAddress,l=i.dateToString(1e3*t.endTime,!0).substr(11),g=t.endTime,h=t.currentAddress,p=t.totalTime,m=[];t.isRunning||(m=o(t.points||[]));var f={points:m,markers:e,date:n,startTime:d,beginAddress:c,endAddress:u,endTime:l,totalTime:p,currentAddress:h,shownPoints:m.slice(m.length/2),tripId:t.tripId,currentLocation:t.currentLocation,isRunning:t.isRunning,hasTrip:!m.length||!t.tripId&&t.isRunning||h,showAbnormalTip:1===t.credibility,tripDetail:t,lastTrailTime:g};return f.isRunning||(f.padding=a(),f.userLocMarker={iconPath:r("userLoc"),latitude:0,longitude:0,rotate:0,width:36,height:36,zIndex:2,anchor:{x:.5,y:.5}}),f};
},{isPage:false,isComponent:false,currentFile:'modules/trails/formatLocAndTrailData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/ipxHelper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),i=!1,n="";exports.default=function(){return t((function e(){r(this,e)}),null,[{key:"init",value:function(){-1!==wx.getSystemInfoSync().model.search("iPhone X")&&(i=!0,n="view__ipx")}},{key:"isIPX",value:function(){return i}},{key:"ipxClass",value:function(){return n}},{key:"mixin",value:function(r){return e(e({},r),{},{data:e(e({},r.data),{},{isIPX:i,ipxClass:n})})}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/ipxHelper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.LOG=void 0,exports.myLog=function(){var n;(n=console).log.apply(n,arguments),a.log.apply(a,arguments)};var n=require("../../@babel/runtime/helpers/toConsumableArray"),r=function(n){return n.map((function(n){return"string"==typeof n?n:JSON.stringify(n)}))},o=null,e={debug:function(){},info:function(){},log:function(){},warn:function(){},error:function(){},addFilterMsg:function(){},setFilterMsg:function(){}};function t(){return null===o&&(o=wx.getLogManager?wx.getLogManager():e),o}var a=exports.LOG={debug:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).debug.apply(o,n(r(a)))},info:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).info.apply(o,n(r(a)))},log:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).log.apply(o,n(r(a)))},warn:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).warn.apply(o,n(r(a)))},error:function(){a.warn.apply(a,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/trails/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../@babel/runtime/helpers/createClass");exports.default=function(){return n((function n(){e(this,n)}),null,[{key:"getSettingModal",value:function(){return new Promise((function(e,n){wx.showModal({content:"监测到您没有授权保存到相册权限，无法使用该功能，是否去授权？",confirmText:"现在去",confirmColor:"#4084ff",success:function(t){t.confirm?e():n()}})}))}},{key:"openSetting",value:function(){return new Promise((function(e){wx.openSetting({success:function(n){e(n)}})}))}},{key:"getAuthorize",value:function(){return new Promise((function(e,n){wx.authorize({scope:"scope.writePhotosAlbum",success:function(t){"authorize:ok"!==t.errMsg?n(t):e(t)},fail:function(e){n(e)}})}))}},{key:"showToastFail",value:function(){wx.showToast({icon:"none",title:"保存失败",duration:2e3})}},{key:"getSetting",value:function(){return new Promise((function(e){wx.getSetting({success:function(n){e(n)}})}))}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/logic/behaviors.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../TrailsModel")),a=n(require("../tooltip"));function n(e){return e&&e.__esModule?e:{default:e}}module.exports=Behavior({methods:{togglePOI:function(){var n=this;return t(e.default.mark((function t(){var i,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=!n.data.storedPOISwitch,s={wecarId:n.wecarId,evtType:"E011",funcName:"poiservice",trailsId:n.tripId,identify:i},e.prev=2,e.next=5,r.default.setStoredUserState(i);case 5:if(n.setData({storedPOISwitch:i,selectedPOI:null}),r.default.reportEvt(s),!0!==i){e.next=12;break}return e.next=10,n.handleStoredPOISwitchTrue();case 10:e.next=13;break;case 12:n.handleStoredPOISwitchFalse();case 13:e.next=18;break;case 15:e.prev=15,e.t0=e.catch(2),a.default.showFail("保存失败");case 18:case"end":return e.stop()}}),t,null,[[2,15]])})))()},handleStoredPOISwitchTrue:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.default.showLoading({title:"加载中",mask:!0}),e.next=3,r.loadPOIList();case 3:0===e.sent?a.default.showFail("附近暂无服务点"):a.default.hideLoading();case 5:case"end":return e.stop()}}),t)})))()},handleStoredPOISwitchFalse:function(){var e=this.data,t=e.markers,r=e.poiList,a=[];t.forEach((function(e){r.findIndex((function(t){return t.markerId===e.id}))<0&&a.push(e)})),this.setData({markers:t.filter((function(e){return e.id<1e4}))})}}});
},{isPage:false,isComponent:false,currentFile:'modules/trails/logic/behaviors.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/logic/report/controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=s(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../../@babel/runtime/helpers/createClass"),a=s(require("./entity"));function s(e){return e&&e.__esModule?e:{default:e}}var u=[{channel:"142917"},{channel:"142976"},{channel:"142936"},{channel:"142933"},{channel:"147260"},{channel:"142955"},{channel:"147215"},{channel:"142957"},{channel:"143106"},{channel:"143168"},{channel:"1003168130"},{channel:"142507"},{channel:"142570"},{channel:"242595"},{channel:"100255333"}];exports.default=function(){return n((function e(t,n){r(this,e),this.gw={},this.p={},this.entity={},this.config={},this.gw=t,this.p=n}),[{key:"init",value:(k=t(e.default.mark((function t(r,n){var s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getConfig(r,n);case 2:s=e.sent,this.entity=new a.default(s.channels),this.p.setEntity(this.entity),this.config=s;case 6:case"end":return e.stop()}}),t,this)}))),function(e,t){return k.apply(this,arguments)})},{key:"getConfig",value:(x=t(e.default.mark((function t(r,n){var a,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.gw.getConfig(r,n);case 2:if(a=e.sent,!0!==(s=this.p.mergeConfig(a)).error){e.next=6;break}throw s.errorType;case 6:return e.abrupt("return",s);case 7:case"end":return e.stop()}}),t,this)}))),function(e,t){return x.apply(this,arguments)})},{key:"loadReport",value:(y=t(e.default.mark((function t(r,n){var a,s,u,i,c=this;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.gw.getDetailReport(r,n);case 2:if(null!==(a=e.sent)){e.next=10;break}return e.next=6,this.gw.getUserEarliestTime();case 6:s=e.sent,u=s.resData.bindInfoList,i=u.find((function(e){return c.entity.isAllowChannel(e.channel)})),this.entity.setBindTime(i);case 10:this.entity.setDetail(a,n);case 11:case"end":return e.stop()}}),t,this)}))),function(e,t){return y.apply(this,arguments)})},{key:"getFirstAllowCar",value:(w=t(e.default.mark((function t(r,n){var s,i,c,o,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.entity=new a.default(u),this.p.setEntity(this.entity),"share"!==r){e.next=7;break}return e.next=5,this.gw.getSharerCarInfo(n);case 5:return s=e.sent,e.abrupt("return",s.resData);case 7:return e.next=9,this.gw.getCurrentCar();case 9:if(!(i=e.sent)||!this.entity.isAllowChannel(i.channel)){e.next=12;break}return e.abrupt("return",i);case 12:return e.next=14,this.ensureCarList();case 14:if(!((c=this.entity.getAllowCarList()).length>=1)){e.next=28;break}o=0;case 17:if(!(o<c.length)){e.next=27;break}return l=c[o].wecarId,e.next=21,this.gw.getDetailReport(l,c[o].channel);case 21:if(!e.sent){e.next=24;break}return e.abrupt("return",c[o]);case 24:o++,e.next=17;break;case 27:return e.abrupt("return",c[0]);case 28:if(!(this.entity.carList.filter((function(e){return"720000"!==e.channel})).length>0)){e.next=31;break}return e.abrupt("return","isTaiCar");case 31:if(!(this.entity.carList.filter((function(e){return"720000"===e.channel})).length>0)){e.next=34;break}return e.abrupt("return","virtualCar");case 34:throw{message:"noCarInfo"};case 35:case"end":return e.stop()}}),t,this)}))),function(e,t){return w.apply(this,arguments)})},{key:"loadSummaryReport",value:(g=t(e.default.mark((function t(r,n,a){var s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.gw.getSummaryReport(r,n,a);case 3:if(null!==(s=e.sent)){e.next=6;break}throw new Error("api");case 6:this.entity.setSummary(s,a),e.next=12;break;case 9:throw e.prev=9,e.t0=e.catch(0),new Error("api");case 12:case"end":return e.stop()}}),t,this,[[0,9]])}))),function(e,t,r){return g.apply(this,arguments)})},{key:"updateReportUserInfo",value:(v=t(e.default.mark((function t(r){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,n=this.entity.detail._id,e.next=4,this.gw.updateReportUserInfo(n,r);case 4:e.next=8;break;case 6:e.prev=6,e.t0=e.catch(0);case 8:return e.abrupt("return");case 9:case"end":return e.stop()}}),t,this,[[0,6]])}))),function(e){return v.apply(this,arguments)})},{key:"checkCurrentUserCarList",value:(d=t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.ensureCarList();case 3:this.entity.checkHasAllowChannel(),e.next=8;break;case 6:e.prev=6,e.t0=e.catch(0);case 8:case"end":return e.stop()}}),t,this,[[0,6]])}))),function(){return d.apply(this,arguments)})},{key:"getAgreementState",value:(f=t(e.default.mark((function t(r){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.gw.getStoredUserState(r);case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0=!1;case 6:return n=e.t0,this.entity.agreed=n,e.abrupt("return",n);case 11:e.prev=11,e.t1=e.catch(0);case 13:return e.abrupt("return",!1);case 14:case"end":return e.stop()}}),t,this,[[0,11]])}))),function(e){return f.apply(this,arguments)})},{key:"setAgreementState",value:(p=t(e.default.mark((function t(r){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.gw.setStoredUserState(r,!0);case 3:n=e.sent,this.entity.agreed=n,e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}}),t,this,[[0,7]])}))),function(e){return p.apply(this,arguments)})},{key:"ensureCarList",value:(h=t(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,!(this.entity.carList.length>0)){e.next=3;break}return e.abrupt("return",Promise.resolve());case 3:return e.next=5,this.gw.getUserCarList();case 5:r=e.sent,this.entity.setCarList(r),e.next=12;break;case 9:throw e.prev=9,e.t0=e.catch(0),"api";case 12:case"end":return e.stop()}}),t,this,[[0,9]])}))),function(){return h.apply(this,arguments)})},{key:"replaceCfg",value:function(e,t){for(var r=JSON.stringify(e),n=r.split("${").length-1;n>0;){var a=r.indexOf("${"),s=r.indexOf("}$"),u=r.substring(a+2,s);n-=1,"special.totalMileage"===u&&(r=r.replace("${".concat(u,"}$"),t.special.totalMileage)),"special.more"===u&&(r=r.replace("${".concat(u,"}$"),t.special.more)),r="special.less"===u?r.replace("${".concat(u,"}$"),t.special.less):r.replace("${".concat(u,"}$"),t[u])}return r}},{key:"carImgCheck",value:function(e,t){return e.find((function(e){return e.channel===t}))}},{key:"getCoupon",value:(l=t(e.default.mark((function t(r){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.gw.fetchUserInfo();case 3:return n=e.sent,e.next=6,this.gw.fetchCoupons(r,n);case 6:return e.abrupt("return",e.sent);case 9:throw e.prev=9,e.t0=e.catch(0),e.t0;case 12:case"end":return e.stop()}}),t,this,[[0,9]])}))),function(e){return l.apply(this,arguments)})},{key:"receiveCoupon",value:(o=t(e.default.mark((function t(r,n){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.gw.fetchUserInfo();case 3:return a=e.sent,e.next=6,this.gw.receiveCoupon(r,n,a);case 6:return e.abrupt("return",e.sent);case 9:throw e.prev=9,e.t0=e.catch(0),e.t0;case 12:case"end":return e.stop()}}),t,this,[[0,9]])}))),function(e,t){return o.apply(this,arguments)})},{key:"getBrendReport",value:(c=t(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.gw.getBrandReportCfg(r);case 2:return e.abrupt("return",e.sent);case 3:case"end":return e.stop()}}),t,this)}))),function(e){return c.apply(this,arguments)})},{key:"reportSubscribe",value:(i=t(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.gw.reportSubscribe(r);case 2:return e.abrupt("return",e.sent);case 3:case"end":return e.stop()}}),t,this)}))),function(e){return i.apply(this,arguments)})},{key:"getSubscribeCfg",value:(s=t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.gw.getSubscribeCfg();case 2:return e.abrupt("return",e.sent);case 3:case"end":return e.stop()}}),t,this)}))),function(){return s.apply(this,arguments)})}]);var s,i,c,o,l,h,p,f,d,v,g,w,y,x,k}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/logic/report/controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/logic/report/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass");exports.default=function(){return t((function e(t){n(this,e),this.channels=[],this.summary={},this.detail={},this.carList=[],this.hasAllowChannel=!1,this.agreed=!1,this.channels=t}),[{key:"isAllowChannel",value:function(e){return this.channels.findIndex((function(n){return n.channel===e}))>=0}},{key:"setCarList",value:function(e){this.carList=e}},{key:"setSummary",value:function(n,t){var i=this.channels.find((function(e){return e.channel===t}));this.summary=e(e({},n),i)}},{key:"setDetail",value:function(n,t){var i=this.channels.find((function(e){return e.channel===t}));if(!i)throw{message:"noCarInfo"};this.detail=e(e({},n),i)}},{key:"getAllowCarList",value:function(){var e=this;return this.carList.filter((function(n){return e.isAllowChannel(n.channel)}))}},{key:"checkHasAllowChannel",value:function(){for(var e=0;e<this.carList.length;e++){var n=this.carList[e].channel;if(this.isAllowChannel(n)){this.hasAllowChannel=!0;break}}}},{key:"setBindTime",value:function(e){this.bindInfoTime=e}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/logic/report/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/logic/report/gateway.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../@babel/runtime/helpers/createClass"),a=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},s=require("../../../../@babel/runtime/helpers/asyncToGenerator");var c=getApp({allowDefault:!0}),o=c.tms.createRequest({withAuth:!0}),i=c.tms.getReporter(),p="",l=function(){var e=s(a.default.mark((function e(){var r,t;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!p){e.next=2;break}return e.abrupt("return",p);case 2:return e.next=4,c.tms.getLoginInfo();case 4:return r=e.sent,t=r.userId,p=t,e.abrupt("return",p);case 8:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();exports.default=function(){return u((function e(){n(this,e)}),[{key:"getConfig",value:function(e,r){return c.tms.getConfig("/${client}/trails/report/".concat(e),{channel:r},{error:!0,errorType:{message:"api"}})}},{key:"getUserId",value:(C=s(a.default.mark((function e(){var r;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,l();case 2:return r=e.sent,e.abrupt("return",r);case 4:case"end":return e.stop()}}),e)}))),function(){return C.apply(this,arguments)})},{key:"getSummaryReport",value:(w=s(a.default.mark((function e(r,t,n){var u,s,o,i;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c.tms.callCloudFunc("trails",{$url:"report/summary",originUserId:r,wecarId:t,channelId:n},!0);case 3:if(u=e.sent,s=u.result,o=s.errCode,i=s.resData,0===o){e.next=8;break}return e.abrupt("return",Promise.reject(s));case 8:return e.abrupt("return",Promise.resolve(i));case 11:return e.prev=11,e.t0=e.catch(0),e.next=15,Promise.reject(e.t0);case 15:return e.abrupt("return",e.sent);case 16:case"end":return e.stop()}}),e,null,[[0,11]])}))),function(e,r,t){return w.apply(this,arguments)})},{key:"getDetailReport",value:(x=s(a.default.mark((function e(r,t){var n,u,s,o;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c.tms.callCloudFunc("trails",{$url:"report/detail",wecarId:r,channelId:t},!0);case 3:if(n=e.sent,u=n.result,s=u.errCode,o=u.resData,0===s){e.next=8;break}return e.abrupt("return",Promise.reject(u));case 8:return e.abrupt("return",Promise.resolve(o));case 11:return e.prev=11,e.t0=e.catch(0),e.next=15,Promise.reject(e.t0);case 15:return e.abrupt("return",e.sent);case 16:case"end":return e.stop()}}),e,null,[[0,11]])}))),function(e,r){return x.apply(this,arguments)})},{key:"updateReportUserInfo",value:(y=s(a.default.mark((function e(r,n){var u,s,o,i;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c.tms.callCloudFunc("trails",t({$url:"report/updateUserInfo",docId:r},n),!0);case 3:if(u=e.sent,s=u.result,o=s.errCode,i=s.resData,0===o){e.next=8;break}return e.abrupt("return",Promise.reject(s));case 8:return e.abrupt("return",Promise.resolve(i));case 11:return e.prev=11,e.t0=e.catch(0),e.next=15,Promise.reject(e.t0);case 15:return e.abrupt("return",e.sent);case 16:case"end":return e.stop()}}),e,null,[[0,11]])}))),function(e,r){return y.apply(this,arguments)})},{key:"getCurrentCar",value:function(e){var r=c.tms.getCarManager().getCarInfo();return!e&&r&&r.wecarId||e&&r&&r.wecarId===e?Promise.resolve(r):void 0}},{key:"getUserCarList",value:(k=s(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",o.post("user/carlist").then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e||{},t=r.errCode,n=r.resData,u=void 0===n?{}:n;if(0!==t)throw"接口返回错误:".concat(t);var a=u.list,s=void 0===a?[]:a;return Promise.resolve(s)})).catch((function(e){return Promise.reject(new Error("获取车列表，接口调用出错，".concat(e)))})));case 1:case"end":return e.stop()}}),e)}))),function(){return k.apply(this,arguments)})},{key:"setStoredUserState",value:(g=s(a.default.mark((function e(r,t){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",c.tms.callCloudFunc("user",{$url:"user/setState",key:"trails_report_".concat(r),value:t},!0).then((function(e){var r=e.result,t=r.errCode,n=r.resData;return 0!==t?Promise.reject(r):Promise.resolve(n)})).catch((function(e){return Promise.reject(e)})));case 1:case"end":return e.stop()}}),e)}))),function(e,r){return g.apply(this,arguments)})},{key:"getStoredUserState",value:(h=s(a.default.mark((function e(r){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",c.tms.callCloudFunc("user",{$url:"user/getState",key:"trails_report_".concat(r)},!0).then((function(e){var r=e.result,t=r.errCode,n=r.resData;return 0!==t?Promise.reject(r):Promise.resolve(n)})).catch((function(e){return Promise.reject(e)})));case 1:case"end":return e.stop()}}),e)}))),function(e){return h.apply(this,arguments)})},{key:"report",value:function(e){return i.report(e)}},{key:"getSharerCarInfo",value:function(e){return o.post("car/getbasicinfo",{wecarId:e})}},{key:"fetchUserInfo",value:(b=s(a.default.mark((function e(){var t,n,u,s;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Promise.all([l(),c.tms.getMycarPubOpenId()]);case 3:if(t=e.sent,n=r(t,2),u=n[0],s=n[1],!u||!s){e.next=7;break}return e.abrupt("return",{userId:u,openId:s});case 7:return e.abrupt("return",Promise.reject({message:"查询useiId、openId失败"}));case 10:return e.prev=10,e.t0=e.catch(0),e.abrupt("return",Promise.reject(e.t0));case 13:case"end":return e.stop()}}),e,null,[[0,10]])}))),function(){return b.apply(this,arguments)})},{key:"fetchCoupons",value:(m=s(a.default.mark((function e(r,n){var u,s,c,i;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,o.get("user/coupon/promotion",t(t({},n),{},{promotionCode:r}));case 3:if(u=e.sent,c=(s=u||{}).errCode,i=s.resData,0!==c){e.next=7;break}return e.abrupt("return",i);case 7:return e.abrupt("return",Promise.reject({message:"查询活动信息失败"}));case 10:return e.prev=10,e.t0=e.catch(0),e.abrupt("return",Promise.reject({message:"查询活动信息失败"}));case 13:case"end":return e.stop()}}),e,null,[[0,10]])}))),function(e,r){return m.apply(this,arguments)})},{key:"receiveCoupon",value:(v=s(a.default.mark((function e(r,n,u){var s,c,i,p;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,o.post("user/coupon/receive",t(t({},u),{},{stockId:n,promotionCode:r}));case 3:if(s=e.sent,i=(c=s||{}).errCode,p=c.errMsg,0===i){e.next=9;break}if(1020!==i){e.next=8;break}return e.abrupt("return",Promise.reject({message:p}));case 8:return e.abrupt("return",Promise.reject({message:"领取代金券返回非0状态码"}));case 9:return e.abrupt("return",s);case 12:return e.prev=12,e.t0=e.catch(0),e.abrupt("return",Promise.reject({errMsg:"领取失败"}));case 15:case"end":return e.stop()}}),e,null,[[0,12]])}))),function(e,r,t){return v.apply(this,arguments)})},{key:"getUserEarliestTime",value:(d=s(a.default.mark((function e(){var r;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,0===((r=o.post("car/bindinfo",{queryBindState:2}))||{}).errCode){e.next=5;break}return e.abrupt("return",Promise.reject({message:"返回非0状态码"}));case 5:return e.abrupt("return",r);case 8:return e.prev=8,e.t0=e.catch(0),e.abrupt("return",Promise.reject({errMsg:"获取车信息失败"}));case 11:case"end":return e.stop()}}),e,null,[[0,8]])}))),function(){return d.apply(this,arguments)})},{key:"getBrandReportCfg",value:(f=s(a.default.mark((function e(r){var t;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t={error:!0,errorType:{message:"api"}},e.abrupt("return",c.tms.getConfig("/${client}/trails/report/brandreport",{brand:r},t));case 2:case"end":return e.stop()}}),e)}))),function(e){return f.apply(this,arguments)})},{key:"reportSubscribe",value:(p=s(a.default.mark((function e(r){var t;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c.tms.getOpenId().then((function(e){return o.post("trails/report/subscribe",{openId:e,timestamp:r})}));case 3:if(0===((t=e.sent)||{}).errCode){e.next=7;break}return e.abrupt("return",Promise.reject({message:"订阅消息返回非0状态码"}));case 7:return e.abrupt("return",t);case 10:return e.prev=10,e.t0=e.catch(0),e.abrupt("return",Promise.reject({errMsg:"订阅失败"}));case 13:case"end":return e.stop()}}),e,null,[[0,10]])}))),function(e){return p.apply(this,arguments)})},{key:"getSubscribeCfg",value:(e=s(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c.tms.getConfig("/${client}/trails/report/subscribe");case 2:return e.abrupt("return",e.sent);case 3:case"end":return e.stop()}}),e)}))),function(){return e.apply(this,arguments)})}]);var e,p,f,d,v,m,b,h,g,k,y,x,w,C}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/logic/report/gateway.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/logic/report/presenter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../@babel/runtime/helpers/createClass"),n=require("../../utils"),r={err:{api:{title:["金主爸爸的数据果然不同寻常"],msg:["还在统计中...","请稍后再试"]},timeover:{title:["活动已过期"],msg:["抱歉，活动已过期","即将前往首页，体验更多车主服务"],target:"/launch/launch?target=index&from=tuji_report"}},shareCfg:{title:""},startPage:{bgUrl:"https://static.img.tai.qq.com/mp/trails/report-bg__entry.png"}},i=function(e){return(e/1e3).toFixed(0).replace(new RegExp("(\\d)(?=(\\d{3})+$)","ig"),"$1,")};exports.default=function(){return a((function e(){t(this,e),this.error=!1,this.entity={}}),[{key:"mergeConfig",value:function(e){return Object.assign(r,e),r}},{key:"setEntity",value:function(e){this.entity=e}},{key:"getErrData",value:function(t){var a,n,i,l=(null===(a=r.err[t])||void 0===a?void 0:a.title)||["未知错误"],o=(null===(n=r.err[t])||void 0===n?void 0:n.msg)||["加载失败，请稍后重试"],s=null===(i=r.err[t])||void 0===i?void 0:i.target;return e(e({logoUrl:r.logoUrl},r.startPage),{},{title:l,subTitle:o,target:s})}},{key:"getSharedReport",value:function(){var e=this.entity,t=e.hasAllowChannel,a=e.summary;return{nickname:a.nickname||"",avatarUrl:a.avatarUrl||"",distance:i(a.totalTravelDistance),drivingTime:Math.floor(a.totalTravelSeconds/3600),tripCount:a.totalTripCount,cityCount:a.cityCount,medal:a.medal,rank:"".concat(Math.floor(100*(1-a.rank/154e3)),"%"),isAccessable:t,brandName:a.brandName}}},{key:"getReport",value:function(){var t,a,r,l=this.entity,o=l.detail,s=l.bindInfoTime,c=e({},o);return c.firstLandingDate=(0,n.secondToString)(c.latestLoginTimestamp),c.earliestDate=c.earliestTripTimestamp?(0,n.secondToString)(c.earliestTripTimestamp):0,c.earliestTimeStr=c.earliestTripTimestamp?function(e){if(!e)return"";var t=new Date(1e3*e),a=t.getHours()>9?t.getHours():"0".concat(t.getHours()),n=t.getMinutes()>9?t.getMinutes():"0".concat(t.getMinutes());return"".concat(a,":").concat(n)}(c.earliestTripTimestamp):0,c.longestDistanceDate=c.longestTripTimestamp?(0,n.secondToString)(c.longestTripTimestamp):0,c.longestDistance=o.longestDistance?i(o.longestDistance):0,c.longestDrivingTime=this.compitingTime(c.longestTripSeconds),c.distance=o.totalTravelDistance?i(o.totalTravelDistance):0,c.drivingTime=this.compitingTime(o.totalTravelSeconds),c.tripCount=o.totalTripCount,c.nickname=o.nickname,c.rank=this.checkPercentVaild(o.rank,121265),o.monthTripDistance?c.special=(t=c.monthTripDistance[2],a=c.monthTripDistance[12],0===t||t===a?{totalMileage:0}:t>a?(r=t-a,{totalMileage:i(t),more:i(r),less:0}):t<a?(r=a-t,{totalMileage:i(t),more:0,less:i(r)}):void 0):c.special={totalMileage:0},c.brandName=o.brandName,c.brand=o.brand,c.brandUsers=o.user,c.jijieCount=o.jijieCount,c.trailsCount=o.trailsCount,c.trailsRank=this.checkPercentVaild(o.trailsRank,48583),c.avgSpeed=o.averageSpeed,c.speedRank=this.checkPercentVaild(o.averageSpeedRank,120751),c.accelerateCnt=o.accelerateCnt,c.accelerateCntRank=this.checkPercentVaild(o.accelerateCntRank,113442),c.decelerateCnt=o.decelerateCnt,c.decelerateCntRank=this.checkPercentVaild(o.decelerateCntRank,110520),c.avgSpeed?c.drivingBehavior=!0:c.drivingBehavior=!1,c.refuelValue=o.consumption,c.refuelRank=this.checkPercentVaild(o.consumptionRank,5053),c.refuelValue?c.refuel=!0:c.refuel=!1,s&&(c.firstLandingDate=(0,n.secondToString)(s.bindTime),c.medal="再接再厉"),c}},{key:"checkPercentVaild",value:function(e,t){return 0===e?"0%":Math.floor(100*(1-e/t))?"".concat(Math.floor(100*(1-e/t)),"%"):"0%"}},{key:"compitingTime",value:function(e){return Math.round(e/3600)||0}},{key:"getShareConfig",value:function(){return r.shareCfg}},{key:"centToYuan",value:function(e){var t=(e/100).toFixed(1);return t.indexOf(".")>-1&&t.endsWith("0")?parseInt(t,10):parseFloat(t)}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/logic/report/presenter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/miniprogram_npm/@tencent/ec-canvas/echarts.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";

var _typeof2 = require("../../../../../@babel/runtime/helpers/typeof");

!function (t, e) {
  "object" == (typeof exports === "undefined" ? "undefined" : _typeof2(exports)) && "undefined" != typeof module ? e(exports) : "function" == typeof define && define.amd ? define(["exports"], e) : e(t.echarts = {});
}(void 0, function (t) {
  "use strict";

  function e(t) {
    var e = {},
        i = {},
        n = t.match(/Firefox\/([\d.]+)/),
        r = t.match(/MSIE\s([\d.]+)/) || t.match(/Trident\/.+?rv:(([\d.]+))/),
        a = t.match(/Edge\/([\d.]+)/),
        o = /micromessenger/i.test(t);
    return n && (i.firefox = !0, i.version = n[1]), r && (i.ie = !0, i.version = r[1]), a && (i.edge = !0, i.version = a[1]), o && (i.weChat = !0), {
      browser: i,
      os: e,
      node: !1,
      canvasSupported: !!document.createElement("canvas").getContext,
      svgSupported: "undefined" != typeof SVGRect,
      touchEventsSupported: "ontouchstart" in window && !i.ie && !i.edge,
      pointerEventsSupported: "onpointerdown" in window && (i.edge || i.ie && i.version >= 11),
      domSupported: "undefined" != typeof document
    };
  }

  function i(t, e) {
    "createCanvas" === t && (sg = null), ag[t] = e;
  }

  function n(t) {
    if (null == t || "object" != _typeof2(t)) return t;
    var e = t,
        i = Qp.call(t);

    if ("[object Array]" === i) {
      if (!E(t)) {
        e = [];

        for (var r = 0, a = t.length; a > r; r++) e[r] = n(t[r]);
      }
    } else if ($p[i]) {
      if (!E(t)) {
        var o = t.constructor;
        if (t.constructor.from) e = o.from(t);else {
          e = new o(t.length);

          for (var r = 0, a = t.length; a > r; r++) e[r] = n(t[r]);
        }
      }
    } else if (!Kp[i] && !E(t) && !C(t)) {
      e = {};

      for (var s in t) t.hasOwnProperty(s) && (e[s] = n(t[s]));
    }

    return e;
  }

  function r(t, e, i) {
    if (!S(e) || !S(t)) return i ? n(e) : t;

    for (var a in e) if (e.hasOwnProperty(a)) {
      var o = t[a],
          s = e[a];
      !S(s) || !S(o) || _(s) || _(o) || C(s) || C(o) || M(s) || M(o) || E(s) || E(o) ? !i && a in t || (t[a] = n(e[a], !0)) : r(o, s, i);
    }

    return t;
  }

  function a(t, e) {
    for (var i = t[0], n = 1, a = t.length; a > n; n++) i = r(i, t[n], e);

    return i;
  }

  function o(t, e) {
    for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);

    return t;
  }

  function s(t, e, i) {
    for (var n in e) e.hasOwnProperty(n) && (i ? null != e[n] : null == t[n]) && (t[n] = e[n]);

    return t;
  }

  function l() {
    return sg || (sg = og().getContext("2d")), sg;
  }

  function u(t, e) {
    if (t) {
      if (t.indexOf) return t.indexOf(e);

      for (var i = 0, n = t.length; n > i; i++) if (t[i] === e) return i;
    }

    return -1;
  }

  function h(t, e) {
    function i() {}

    var n = t.prototype;
    i.prototype = e.prototype, t.prototype = new i();

    for (var r in n) n.hasOwnProperty(r) && (t.prototype[r] = n[r]);

    t.prototype.constructor = t, t.superClass = e;
  }

  function c(t, e, i) {
    t = "prototype" in t ? t.prototype : t, e = "prototype" in e ? e.prototype : e, s(t, e, i);
  }

  function d(t) {
    return t ? "string" == typeof t ? !1 : "number" == typeof t.length : void 0;
  }

  function f(t, e, i) {
    if (t && e) if (t.forEach && t.forEach === tg) t.forEach(e, i);else if (t.length === +t.length) for (var n = 0, r = t.length; r > n; n++) e.call(i, t[n], n, t);else for (var a in t) t.hasOwnProperty(a) && e.call(i, t[a], a, t);
  }

  function p(t, e, i) {
    if (t && e) {
      if (t.map && t.map === ng) return t.map(e, i);

      for (var n = [], r = 0, a = t.length; a > r; r++) n.push(e.call(i, t[r], r, t));

      return n;
    }
  }

  function g(t, e, i, n) {
    if (t && e) {
      if (t.reduce && t.reduce === rg) return t.reduce(e, i, n);

      for (var r = 0, a = t.length; a > r; r++) i = e.call(n, i, t[r], r, t);

      return i;
    }
  }

  function v(t, e, i) {
    if (t && e) {
      if (t.filter && t.filter === eg) return t.filter(e, i);

      for (var n = [], r = 0, a = t.length; a > r; r++) e.call(i, t[r], r, t) && n.push(t[r]);

      return n;
    }
  }

  function m(t, e, i) {
    if (t && e) for (var n = 0, r = t.length; r > n; n++) if (e.call(i, t[n], n, t)) return t[n];
  }

  function y(t, e) {
    var i = ig.call(arguments, 2);
    return function () {
      return t.apply(e, i.concat(ig.call(arguments)));
    };
  }

  function x(t) {
    var e = ig.call(arguments, 1);
    return function () {
      return t.apply(this, e.concat(ig.call(arguments)));
    };
  }

  function _(t) {
    return "[object Array]" === Qp.call(t);
  }

  function w(t) {
    return "function" == typeof t;
  }

  function b(t) {
    return "[object String]" === Qp.call(t);
  }

  function S(t) {
    var e = _typeof2(t);

    return "function" === e || !!t && "object" === e;
  }

  function M(t) {
    return !!Kp[Qp.call(t)];
  }

  function I(t) {
    return !!$p[Qp.call(t)];
  }

  function C(t) {
    return "object" == _typeof2(t) && "number" == typeof t.nodeType && "object" == _typeof2(t.ownerDocument);
  }

  function T(t) {
    return t !== t;
  }

  function A() {
    for (var t = 0, e = arguments.length; e > t; t++) if (null != arguments[t]) return arguments[t];
  }

  function D(t, e) {
    return null != t ? t : e;
  }

  function k(t, e, i) {
    return null != t ? t : null != e ? e : i;
  }

  function P() {
    return Function.call.apply(ig, arguments);
  }

  function O(t) {
    if ("number" == typeof t) return [t, t, t, t];
    var e = t.length;
    return 2 === e ? [t[0], t[1], t[0], t[1]] : 3 === e ? [t[0], t[1], t[2], t[1]] : t;
  }

  function L(t, e) {
    if (!t) throw new Error(e);
  }

  function z(t) {
    return null == t ? null : "function" == typeof t.trim ? t.trim() : t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  }

  function B(t) {
    t[lg] = !0;
  }

  function E(t) {
    return t[lg];
  }

  function R(t) {
    function e(t, e) {
      i ? n.set(t, e) : n.set(e, t);
    }

    var i = _(t);

    this.data = {};
    var n = this;
    t instanceof R ? t.each(e) : t && f(t, e);
  }

  function N(t) {
    return new R(t);
  }

  function F(t, e) {
    for (var i = new t.constructor(t.length + e.length), n = 0; n < t.length; n++) i[n] = t[n];

    var r = t.length;

    for (n = 0; n < e.length; n++) i[n + r] = e[n];

    return i;
  }

  function V() {}

  function W(t, e) {
    var i = new hg(2);
    return null == t && (t = 0), null == e && (e = 0), i[0] = t, i[1] = e, i;
  }

  function G(t, e) {
    return t[0] = e[0], t[1] = e[1], t;
  }

  function H(t) {
    var e = new hg(2);
    return e[0] = t[0], e[1] = t[1], e;
  }

  function Z(t, e, i) {
    return t[0] = e, t[1] = i, t;
  }

  function X(t, e, i) {
    return t[0] = e[0] + i[0], t[1] = e[1] + i[1], t;
  }

  function Y(t, e, i, n) {
    return t[0] = e[0] + i[0] * n, t[1] = e[1] + i[1] * n, t;
  }

  function U(t, e, i) {
    return t[0] = e[0] - i[0], t[1] = e[1] - i[1], t;
  }

  function j(t) {
    return Math.sqrt(q(t));
  }

  function q(t) {
    return t[0] * t[0] + t[1] * t[1];
  }

  function K(t, e, i) {
    return t[0] = e[0] * i[0], t[1] = e[1] * i[1], t;
  }

  function $(t, e, i) {
    return t[0] = e[0] / i[0], t[1] = e[1] / i[1], t;
  }

  function Q(t, e) {
    return t[0] * e[0] + t[1] * e[1];
  }

  function J(t, e, i) {
    return t[0] = e[0] * i, t[1] = e[1] * i, t;
  }

  function te(t, e) {
    var i = j(e);
    return 0 === i ? (t[0] = 0, t[1] = 0) : (t[0] = e[0] / i, t[1] = e[1] / i), t;
  }

  function ee(t, e) {
    return Math.sqrt((t[0] - e[0]) * (t[0] - e[0]) + (t[1] - e[1]) * (t[1] - e[1]));
  }

  function ie(t, e) {
    return (t[0] - e[0]) * (t[0] - e[0]) + (t[1] - e[1]) * (t[1] - e[1]);
  }

  function ne(t, e) {
    return t[0] = -e[0], t[1] = -e[1], t;
  }

  function re(t, e, i, n) {
    return t[0] = e[0] + n * (i[0] - e[0]), t[1] = e[1] + n * (i[1] - e[1]), t;
  }

  function ae(t, e, i) {
    var n = e[0],
        r = e[1];
    return t[0] = i[0] * n + i[2] * r + i[4], t[1] = i[1] * n + i[3] * r + i[5], t;
  }

  function oe(t, e, i) {
    return t[0] = Math.min(e[0], i[0]), t[1] = Math.min(e[1], i[1]), t;
  }

  function se(t, e, i) {
    return t[0] = Math.max(e[0], i[0]), t[1] = Math.max(e[1], i[1]), t;
  }

  function le() {
    this.on("mousedown", this._dragStart, this), this.on("mousemove", this._drag, this), this.on("mouseup", this._dragEnd, this);
  }

  function ue(t, e) {
    return {
      target: t,
      topTarget: e && e.topTarget
    };
  }

  function he(t, e) {
    var i = t._$eventProcessor;
    return null != e && i && i.normalizeQuery && (e = i.normalizeQuery(e)), e;
  }

  function ce(t, e, i, n, r, a) {
    var o = t._$handlers;
    if ("function" == typeof i && (r = n, n = i, i = null), !n || !e) return t;
    i = he(t, i), o[e] || (o[e] = []);

    for (var s = 0; s < o[e].length; s++) if (o[e][s].h === n) return t;

    var l = {
      h: n,
      one: a,
      query: i,
      ctx: r || t,
      callAtLast: n.zrEventfulCallAtLast
    },
        u = o[e].length - 1,
        h = o[e][u];
    return h && h.callAtLast ? o[e].splice(u, 0, l) : o[e].push(l), t;
  }

  function de(t, e, i, n, r, a) {
    var o = n + "-" + r,
        s = t.length;
    if (a.hasOwnProperty(o)) return a[o];

    if (1 === e) {
      var l = Math.round(Math.log((1 << s) - 1 & ~r) / yg);
      return t[i][l];
    }

    for (var u = n | 1 << i, h = i + 1; n & 1 << h;) h++;

    for (var c = 0, d = 0, f = 0; s > d; d++) {
      var p = 1 << d;
      p & r || (c += (f % 2 ? -1 : 1) * t[i][d] * de(t, e - 1, h, u, r | p, a), f++);
    }

    return a[o] = c, c;
  }

  function fe(t, e) {
    var i = [[t[0], t[1], 1, 0, 0, 0, -e[0] * t[0], -e[0] * t[1]], [0, 0, 0, t[0], t[1], 1, -e[1] * t[0], -e[1] * t[1]], [t[2], t[3], 1, 0, 0, 0, -e[2] * t[2], -e[2] * t[3]], [0, 0, 0, t[2], t[3], 1, -e[3] * t[2], -e[3] * t[3]], [t[4], t[5], 1, 0, 0, 0, -e[4] * t[4], -e[4] * t[5]], [0, 0, 0, t[4], t[5], 1, -e[5] * t[4], -e[5] * t[5]], [t[6], t[7], 1, 0, 0, 0, -e[6] * t[6], -e[6] * t[7]], [0, 0, 0, t[6], t[7], 1, -e[7] * t[6], -e[7] * t[7]]],
        n = {},
        r = de(i, 8, 0, 0, 0, n);

    if (0 !== r) {
      for (var a = [], o = 0; 8 > o; o++) for (var s = 0; 8 > s; s++) null == a[s] && (a[s] = 0), a[s] += ((o + s) % 2 ? -1 : 1) * de(i, 7, 0 === o ? 1 : 0, 1 << o, 1 << s, n) / r * e[o];

      return function (t, e, i) {
        var n = e * a[6] + i * a[7] + 1;
        t[0] = (e * a[0] + i * a[1] + a[2]) / n, t[1] = (e * a[3] + i * a[4] + a[5]) / n;
      };
    }
  }

  function pe(t, e, i, n, r) {
    return ge(_g, e, n, r, !0) && ge(t, i, _g[0], _g[1]);
  }

  function ge(t, e, i, n, r) {
    if (e.getBoundingClientRect && qp.domSupported && !ye(e)) {
      var a = e[xg] || (e[xg] = {}),
          o = ve(e, a),
          s = me(o, a, r);
      if (s) return s(t, i, n), !0;
    }

    return !1;
  }

  function ve(t, e) {
    var i = e.markers;
    if (i) return i;
    i = e.markers = [];

    for (var n = ["left", "right"], r = ["top", "bottom"], a = 0; 4 > a; a++) {
      var o = document.createElement("div"),
          s = o.style,
          l = a % 2,
          u = (a >> 1) % 2;
      s.cssText = ["position: absolute", "visibility: hidden", "padding: 0", "margin: 0", "border-width: 0", "user-select: none", "width:0", "height:0", n[l] + ":0", r[u] + ":0", n[1 - l] + ":auto", r[1 - u] + ":auto", ""].join("!important;"), t.appendChild(o), i.push(o);
    }

    return i;
  }

  function me(t, e, i) {
    for (var n = i ? "invTrans" : "trans", r = e[n], a = e.srcCoords, o = !0, s = [], l = [], u = 0; 4 > u; u++) {
      var h = t[u].getBoundingClientRect(),
          c = 2 * u,
          d = h.left,
          f = h.top;
      s.push(d, f), o = o && a && d === a[c] && f === a[c + 1], l.push(t[u].offsetLeft, t[u].offsetTop);
    }

    return o && r ? r : (e.srcCoords = s, e[n] = i ? fe(l, s) : fe(s, l));
  }

  function ye(t) {
    return "CANVAS" === t.nodeName.toUpperCase();
  }

  function xe(t, e, i, n) {
    return i = i || {}, n || !qp.canvasSupported ? _e(t, e, i) : qp.browser.firefox && null != e.layerX && e.layerX !== e.offsetX ? (i.zrX = e.layerX, i.zrY = e.layerY) : null != e.offsetX ? (i.zrX = e.offsetX, i.zrY = e.offsetY) : _e(t, e, i), i;
  }

  function _e(t, e, i) {
    if (qp.domSupported && t.getBoundingClientRect) {
      var n = e.clientX,
          r = e.clientY;

      if (ye(t)) {
        var a = t.getBoundingClientRect();
        return i.zrX = n - a.left, void (i.zrY = r - a.top);
      }

      if (ge(Sg, t, n, r)) return i.zrX = Sg[0], void (i.zrY = Sg[1]);
    }

    i.zrX = i.zrY = 0;
  }

  function we(t) {
    return t || window.event;
  }

  function be(t, e, i) {
    if (e = we(e), null != e.zrX) return e;
    var n = e.type,
        r = n && n.indexOf("touch") >= 0;

    if (r) {
      var a = "touchend" !== n ? e.targetTouches[0] : e.changedTouches[0];
      a && xe(t, a, e, i);
    } else xe(t, e, e, i), e.zrDelta = e.wheelDelta ? e.wheelDelta / 120 : -(e.detail || 0) / 3;

    var o = e.button;
    return null == e.which && void 0 !== o && bg.test(e.type) && (e.which = 1 & o ? 1 : 2 & o ? 3 : 4 & o ? 2 : 0), e;
  }

  function Se(t, e, i, n) {
    wg ? t.addEventListener(e, i, n) : t.attachEvent("on" + e, i);
  }

  function Me(t, e, i, n) {
    wg ? t.removeEventListener(e, i, n) : t.detachEvent("on" + e, i);
  }

  function Ie(t) {
    return 2 === t.which || 3 === t.which;
  }

  function Ce(t) {
    var e = t[1][0] - t[0][0],
        i = t[1][1] - t[0][1];
    return Math.sqrt(e * e + i * i);
  }

  function Te(t) {
    return [(t[0][0] + t[1][0]) / 2, (t[0][1] + t[1][1]) / 2];
  }

  function Ae(t, e, i) {
    return {
      type: t,
      event: i,
      target: e.target,
      topTarget: e.topTarget,
      cancelBubble: !1,
      offsetX: i.zrX,
      offsetY: i.zrY,
      gestureEvent: i.gestureEvent,
      pinchX: i.pinchX,
      pinchY: i.pinchY,
      pinchScale: i.pinchScale,
      wheelDelta: i.zrDelta,
      zrByTouch: i.zrByTouch,
      which: i.which,
      stop: De
    };
  }

  function De() {
    Mg(this.event);
  }

  function ke() {}

  function Pe(t, e, i) {
    if (t[t.rectHover ? "rectContain" : "contain"](e, i)) {
      for (var n, r = t; r;) {
        if (r.clipPath && !r.clipPath.contain(e, i)) return !1;
        r.silent && (n = !0), r = r.parent;
      }

      return n ? Tg : !0;
    }

    return !1;
  }

  function Oe(t, e, i) {
    var n = t.painter;
    return 0 > e || e > n.getWidth() || 0 > i || i > n.getHeight();
  }

  function Le() {
    var t = new kg(6);
    return ze(t), t;
  }

  function ze(t) {
    return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 1, t[4] = 0, t[5] = 0, t;
  }

  function Be(t, e) {
    return t[0] = e[0], t[1] = e[1], t[2] = e[2], t[3] = e[3], t[4] = e[4], t[5] = e[5], t;
  }

  function Ee(t, e, i) {
    var n = e[0] * i[0] + e[2] * i[1],
        r = e[1] * i[0] + e[3] * i[1],
        a = e[0] * i[2] + e[2] * i[3],
        o = e[1] * i[2] + e[3] * i[3],
        s = e[0] * i[4] + e[2] * i[5] + e[4],
        l = e[1] * i[4] + e[3] * i[5] + e[5];
    return t[0] = n, t[1] = r, t[2] = a, t[3] = o, t[4] = s, t[5] = l, t;
  }

  function Re(t, e, i) {
    return t[0] = e[0], t[1] = e[1], t[2] = e[2], t[3] = e[3], t[4] = e[4] + i[0], t[5] = e[5] + i[1], t;
  }

  function Ne(t, e, i) {
    var n = e[0],
        r = e[2],
        a = e[4],
        o = e[1],
        s = e[3],
        l = e[5],
        u = Math.sin(i),
        h = Math.cos(i);
    return t[0] = n * h + o * u, t[1] = -n * u + o * h, t[2] = r * h + s * u, t[3] = -r * u + h * s, t[4] = h * a + u * l, t[5] = h * l - u * a, t;
  }

  function Fe(t, e, i) {
    var n = i[0],
        r = i[1];
    return t[0] = e[0] * n, t[1] = e[1] * r, t[2] = e[2] * n, t[3] = e[3] * r, t[4] = e[4] * n, t[5] = e[5] * r, t;
  }

  function Ve(t, e) {
    var i = e[0],
        n = e[2],
        r = e[4],
        a = e[1],
        o = e[3],
        s = e[5],
        l = i * o - a * n;
    return l ? (l = 1 / l, t[0] = o * l, t[1] = -a * l, t[2] = -n * l, t[3] = i * l, t[4] = (n * s - o * r) * l, t[5] = (a * r - i * s) * l, t) : null;
  }

  function We(t) {
    var e = Le();
    return Be(e, t), e;
  }

  function Ge(t) {
    return t > Lg || -Lg > t;
  }

  function He(t) {
    this._target = t.target, this._life = t.life || 1e3, this._delay = t.delay || 0, this._initialized = !1, this.loop = null == t.loop ? !1 : t.loop, this.gap = t.gap || 0, this.easing = t.easing || "Linear", this.onframe = t.onframe, this.ondestroy = t.ondestroy, this.onrestart = t.onrestart, this._pausedTime = 0, this._paused = !1;
  }

  function Ze(t) {
    return t = Math.round(t), 0 > t ? 0 : t > 255 ? 255 : t;
  }

  function Xe(t) {
    return t = Math.round(t), 0 > t ? 0 : t > 360 ? 360 : t;
  }

  function Ye(t) {
    return 0 > t ? 0 : t > 1 ? 1 : t;
  }

  function Ue(t) {
    return Ze(t.length && "%" === t.charAt(t.length - 1) ? parseFloat(t) / 100 * 255 : parseInt(t, 10));
  }

  function je(t) {
    return Ye(t.length && "%" === t.charAt(t.length - 1) ? parseFloat(t) / 100 : parseFloat(t));
  }

  function qe(t, e, i) {
    return 0 > i ? i += 1 : i > 1 && (i -= 1), 1 > 6 * i ? t + (e - t) * i * 6 : 1 > 2 * i ? e : 2 > 3 * i ? t + (e - t) * (2 / 3 - i) * 6 : t;
  }

  function Ke(t, e, i) {
    return t + (e - t) * i;
  }

  function $e(t, e, i, n, r) {
    return t[0] = e, t[1] = i, t[2] = n, t[3] = r, t;
  }

  function Qe(t, e) {
    return t[0] = e[0], t[1] = e[1], t[2] = e[2], t[3] = e[3], t;
  }

  function Je(t, e) {
    Ug && Qe(Ug, e), Ug = Yg.put(t, Ug || e.slice());
  }

  function ti(t, e) {
    if (t) {
      e = e || [];
      var i = Yg.get(t);
      if (i) return Qe(e, i);
      t += "";
      var n = t.replace(/ /g, "").toLowerCase();
      if (n in Xg) return Qe(e, Xg[n]), Je(t, e), e;

      if ("#" !== n.charAt(0)) {
        var r = n.indexOf("("),
            a = n.indexOf(")");

        if (-1 !== r && a + 1 === n.length) {
          var o = n.substr(0, r),
              s = n.substr(r + 1, a - (r + 1)).split(","),
              l = 1;

          switch (o) {
            case "rgba":
              if (4 !== s.length) return void $e(e, 0, 0, 0, 1);
              l = je(s.pop());

            case "rgb":
              return 3 !== s.length ? void $e(e, 0, 0, 0, 1) : ($e(e, Ue(s[0]), Ue(s[1]), Ue(s[2]), l), Je(t, e), e);

            case "hsla":
              return 4 !== s.length ? void $e(e, 0, 0, 0, 1) : (s[3] = je(s[3]), ei(s, e), Je(t, e), e);

            case "hsl":
              return 3 !== s.length ? void $e(e, 0, 0, 0, 1) : (ei(s, e), Je(t, e), e);

            default:
              return;
          }
        }

        $e(e, 0, 0, 0, 1);
      } else {
        if (4 === n.length) {
          var u = parseInt(n.substr(1), 16);
          return u >= 0 && 4095 >= u ? ($e(e, (3840 & u) >> 4 | (3840 & u) >> 8, 240 & u | (240 & u) >> 4, 15 & u | (15 & u) << 4, 1), Je(t, e), e) : void $e(e, 0, 0, 0, 1);
        }

        if (7 === n.length) {
          var u = parseInt(n.substr(1), 16);
          return u >= 0 && 16777215 >= u ? ($e(e, (16711680 & u) >> 16, (65280 & u) >> 8, 255 & u, 1), Je(t, e), e) : void $e(e, 0, 0, 0, 1);
        }
      }
    }
  }

  function ei(t, e) {
    var i = (parseFloat(t[0]) % 360 + 360) % 360 / 360,
        n = je(t[1]),
        r = je(t[2]),
        a = .5 >= r ? r * (n + 1) : r + n - r * n,
        o = 2 * r - a;
    return e = e || [], $e(e, Ze(255 * qe(o, a, i + 1 / 3)), Ze(255 * qe(o, a, i)), Ze(255 * qe(o, a, i - 1 / 3)), 1), 4 === t.length && (e[3] = t[3]), e;
  }

  function ii(t) {
    if (t) {
      var e,
          i,
          n = t[0] / 255,
          r = t[1] / 255,
          a = t[2] / 255,
          o = Math.min(n, r, a),
          s = Math.max(n, r, a),
          l = s - o,
          u = (s + o) / 2;
      if (0 === l) e = 0, i = 0;else {
        i = .5 > u ? l / (s + o) : l / (2 - s - o);
        var h = ((s - n) / 6 + l / 2) / l,
            c = ((s - r) / 6 + l / 2) / l,
            d = ((s - a) / 6 + l / 2) / l;
        n === s ? e = d - c : r === s ? e = 1 / 3 + h - d : a === s && (e = 2 / 3 + c - h), 0 > e && (e += 1), e > 1 && (e -= 1);
      }
      var f = [360 * e, i, u];
      return null != t[3] && f.push(t[3]), f;
    }
  }

  function ni(t, e) {
    var i = ti(t);

    if (i) {
      for (var n = 0; 3 > n; n++) i[n] = 0 > e ? i[n] * (1 - e) | 0 : (255 - i[n]) * e + i[n] | 0, i[n] > 255 ? i[n] = 255 : t[n] < 0 && (i[n] = 0);

      return ui(i, 4 === i.length ? "rgba" : "rgb");
    }
  }

  function ri(t) {
    var e = ti(t);
    return e ? ((1 << 24) + (e[0] << 16) + (e[1] << 8) + +e[2]).toString(16).slice(1) : void 0;
  }

  function ai(t, e, i) {
    if (e && e.length && t >= 0 && 1 >= t) {
      i = i || [];
      var n = t * (e.length - 1),
          r = Math.floor(n),
          a = Math.ceil(n),
          o = e[r],
          s = e[a],
          l = n - r;
      return i[0] = Ze(Ke(o[0], s[0], l)), i[1] = Ze(Ke(o[1], s[1], l)), i[2] = Ze(Ke(o[2], s[2], l)), i[3] = Ye(Ke(o[3], s[3], l)), i;
    }
  }

  function oi(t, e, i) {
    if (e && e.length && t >= 0 && 1 >= t) {
      var n = t * (e.length - 1),
          r = Math.floor(n),
          a = Math.ceil(n),
          o = ti(e[r]),
          s = ti(e[a]),
          l = n - r,
          u = ui([Ze(Ke(o[0], s[0], l)), Ze(Ke(o[1], s[1], l)), Ze(Ke(o[2], s[2], l)), Ye(Ke(o[3], s[3], l))], "rgba");
      return i ? {
        color: u,
        leftIndex: r,
        rightIndex: a,
        value: n
      } : u;
    }
  }

  function si(t, e, i, n) {
    return t = ti(t), t ? (t = ii(t), null != e && (t[0] = Xe(e)), null != i && (t[1] = je(i)), null != n && (t[2] = je(n)), ui(ei(t), "rgba")) : void 0;
  }

  function li(t, e) {
    return t = ti(t), t && null != e ? (t[3] = Ye(e), ui(t, "rgba")) : void 0;
  }

  function ui(t, e) {
    if (t && t.length) {
      var i = t[0] + "," + t[1] + "," + t[2];
      return ("rgba" === e || "hsva" === e || "hsla" === e) && (i += "," + t[3]), e + "(" + i + ")";
    }
  }

  function hi(t, e) {
    return t[e];
  }

  function ci(t, e, i) {
    t[e] = i;
  }

  function di(t, e, i) {
    return (e - t) * i + t;
  }

  function fi(t, e, i) {
    return i > .5 ? e : t;
  }

  function pi(t, e, i, n, r) {
    var a = t.length;
    if (1 === r) for (var o = 0; a > o; o++) n[o] = di(t[o], e[o], i);else for (var s = a && t[0].length, o = 0; a > o; o++) for (var l = 0; s > l; l++) n[o][l] = di(t[o][l], e[o][l], i);
  }

  function gi(t, e, i) {
    var n = t.length,
        r = e.length;

    if (n !== r) {
      var a = n > r;
      if (a) t.length = r;else for (var o = n; r > o; o++) t.push(1 === i ? e[o] : $g.call(e[o]));
    }

    for (var s = t[0] && t[0].length, o = 0; o < t.length; o++) if (1 === i) isNaN(t[o]) && (t[o] = e[o]);else for (var l = 0; s > l; l++) isNaN(t[o][l]) && (t[o][l] = e[o][l]);
  }

  function vi(t, e, i) {
    if (t === e) return !0;
    var n = t.length;
    if (n !== e.length) return !1;

    if (1 === i) {
      for (var r = 0; n > r; r++) if (t[r] !== e[r]) return !1;
    } else for (var a = t[0].length, r = 0; n > r; r++) for (var o = 0; a > o; o++) if (t[r][o] !== e[r][o]) return !1;

    return !0;
  }

  function mi(t, e, i, n, r, a, o, s, l) {
    var u = t.length;
    if (1 === l) for (var h = 0; u > h; h++) s[h] = yi(t[h], e[h], i[h], n[h], r, a, o);else for (var c = t[0].length, h = 0; u > h; h++) for (var d = 0; c > d; d++) s[h][d] = yi(t[h][d], e[h][d], i[h][d], n[h][d], r, a, o);
  }

  function yi(t, e, i, n, r, a, o) {
    var s = .5 * (i - t),
        l = .5 * (n - e);
    return (2 * (e - i) + s + l) * o + (-3 * (e - i) - 2 * s - l) * a + s * r + e;
  }

  function xi(t) {
    if (d(t)) {
      var e = t.length;

      if (d(t[0])) {
        for (var i = [], n = 0; e > n; n++) i.push($g.call(t[n]));

        return i;
      }

      return $g.call(t);
    }

    return t;
  }

  function _i(t) {
    return t[0] = Math.floor(t[0]), t[1] = Math.floor(t[1]), t[2] = Math.floor(t[2]), "rgba(" + t.join(",") + ")";
  }

  function wi(t) {
    var e = t[t.length - 1].value;
    return d(e && e[0]) ? 2 : 1;
  }

  function bi(t, e, i, n, r, a) {
    var o = t._getter,
        s = t._setter,
        l = "spline" === e,
        u = n.length;

    if (u) {
      var h,
          c = n[0].value,
          f = d(c),
          p = !1,
          g = !1,
          v = f ? wi(n) : 0;
      n.sort(function (t, e) {
        return t.time - e.time;
      }), h = n[u - 1].time;

      for (var m = [], y = [], x = n[0].value, _ = !0, w = 0; u > w; w++) {
        m.push(n[w].time / h);
        var b = n[w].value;

        if (f && vi(b, x, v) || !f && b === x || (_ = !1), x = b, "string" == typeof b) {
          var S = ti(b);
          S ? (b = S, p = !0) : g = !0;
        }

        y.push(b);
      }

      if (a || !_) {
        for (var M = y[u - 1], w = 0; u - 1 > w; w++) f ? gi(y[w], M, v) : !isNaN(y[w]) || isNaN(M) || g || p || (y[w] = M);

        f && gi(o(t._target, r), M, v);
        var I,
            C,
            T,
            A,
            D,
            k,
            P = 0,
            O = 0;
        if (p) var L = [0, 0, 0, 0];

        var z = function z(t, e) {
          var i;
          if (0 > e) i = 0;else if (O > e) {
            for (I = Math.min(P + 1, u - 1), i = I; i >= 0 && !(m[i] <= e); i--);

            i = Math.min(i, u - 2);
          } else {
            for (i = P; u > i && !(m[i] > e); i++);

            i = Math.min(i - 1, u - 2);
          }
          P = i, O = e;
          var n = m[i + 1] - m[i];
          if (0 !== n) if (C = (e - m[i]) / n, l) {
            if (A = y[i], T = y[0 === i ? i : i - 1], D = y[i > u - 2 ? u - 1 : i + 1], k = y[i > u - 3 ? u - 1 : i + 2], f) mi(T, A, D, k, C, C * C, C * C * C, o(t, r), v);else {
              var a;
              if (p) a = mi(T, A, D, k, C, C * C, C * C * C, L, 1), a = _i(L);else {
                if (g) return fi(A, D, C);
                a = yi(T, A, D, k, C, C * C, C * C * C);
              }
              s(t, r, a);
            }
          } else if (f) pi(y[i], y[i + 1], C, o(t, r), v);else {
            var a;
            if (p) pi(y[i], y[i + 1], C, L, 1), a = _i(L);else {
              if (g) return fi(y[i], y[i + 1], C);
              a = di(y[i], y[i + 1], C);
            }
            s(t, r, a);
          }
        },
            B = new He({
          target: t._target,
          life: h,
          loop: t._loop,
          delay: t._delay,
          onframe: z,
          ondestroy: i
        });

        return e && "spline" !== e && (B.easing = e), B;
      }
    }
  }

  function Si(t, e, i, n, r, a, o, s) {
    function l() {
      h--, h || a && a();
    }

    b(n) ? (a = r, r = n, n = 0) : w(r) ? (a = r, r = "linear", n = 0) : w(n) ? (a = n, n = 0) : w(i) ? (a = i, i = 500) : i || (i = 500), t.stopAnimation(), Mi(t, "", t, e, i, n, s);
    var u = t.animators.slice(),
        h = u.length;
    h || a && a();

    for (var c = 0; c < u.length; c++) u[c].done(l).start(r, o);
  }

  function Mi(t, e, i, n, r, a, o) {
    var s = {},
        l = 0;

    for (var u in n) n.hasOwnProperty(u) && (null != i[u] ? S(n[u]) && !d(n[u]) ? Mi(t, e ? e + "." + u : u, i[u], n[u], r, a, o) : (o ? (s[u] = i[u], Ii(t, e, u, n[u])) : s[u] = n[u], l++) : null == n[u] || o || Ii(t, e, u, n[u]));

    l > 0 && t.animate(e, !1).when(null == r ? 500 : r, s).delay(a || 0);
  }

  function Ii(t, e, i, n) {
    if (e) {
      var r = {};
      r[e] = {}, r[e][i] = n, t.attr(r);
    } else t.attr(i, n);
  }

  function Ci(t, e, i, n) {
    0 > i && (t += i, i = -i), 0 > n && (e += n, n = -n), this.x = t, this.y = e, this.width = i, this.height = n;
  }

  function Ti(t) {
    for (var e = 0; t >= hv;) e |= 1 & t, t >>= 1;

    return t + e;
  }

  function Ai(t, e, i, n) {
    var r = e + 1;
    if (r === i) return 1;

    if (n(t[r++], t[e]) < 0) {
      for (; i > r && n(t[r], t[r - 1]) < 0;) r++;

      Di(t, e, r);
    } else for (; i > r && n(t[r], t[r - 1]) >= 0;) r++;

    return r - e;
  }

  function Di(t, e, i) {
    for (i--; i > e;) {
      var n = t[e];
      t[e++] = t[i], t[i--] = n;
    }
  }

  function ki(t, e, i, n, r) {
    for (n === e && n++; i > n; n++) {
      for (var a, o = t[n], s = e, l = n; l > s;) a = s + l >>> 1, r(o, t[a]) < 0 ? l = a : s = a + 1;

      var u = n - s;

      switch (u) {
        case 3:
          t[s + 3] = t[s + 2];

        case 2:
          t[s + 2] = t[s + 1];

        case 1:
          t[s + 1] = t[s];
          break;

        default:
          for (; u > 0;) t[s + u] = t[s + u - 1], u--;

      }

      t[s] = o;
    }
  }

  function Pi(t, e, i, n, r, a) {
    var o = 0,
        s = 0,
        l = 1;

    if (a(t, e[i + r]) > 0) {
      for (s = n - r; s > l && a(t, e[i + r + l]) > 0;) o = l, l = (l << 1) + 1, 0 >= l && (l = s);

      l > s && (l = s), o += r, l += r;
    } else {
      for (s = r + 1; s > l && a(t, e[i + r - l]) <= 0;) o = l, l = (l << 1) + 1, 0 >= l && (l = s);

      l > s && (l = s);
      var u = o;
      o = r - l, l = r - u;
    }

    for (o++; l > o;) {
      var h = o + (l - o >>> 1);
      a(t, e[i + h]) > 0 ? o = h + 1 : l = h;
    }

    return l;
  }

  function Oi(t, e, i, n, r, a) {
    var o = 0,
        s = 0,
        l = 1;

    if (a(t, e[i + r]) < 0) {
      for (s = r + 1; s > l && a(t, e[i + r - l]) < 0;) o = l, l = (l << 1) + 1, 0 >= l && (l = s);

      l > s && (l = s);
      var u = o;
      o = r - l, l = r - u;
    } else {
      for (s = n - r; s > l && a(t, e[i + r + l]) >= 0;) o = l, l = (l << 1) + 1, 0 >= l && (l = s);

      l > s && (l = s), o += r, l += r;
    }

    for (o++; l > o;) {
      var h = o + (l - o >>> 1);
      a(t, e[i + h]) < 0 ? l = h : o = h + 1;
    }

    return l;
  }

  function Li(t, e) {
    function i(t, e) {
      l[c] = t, u[c] = e, c += 1;
    }

    function n() {
      for (; c > 1;) {
        var t = c - 2;
        if (t >= 1 && u[t - 1] <= u[t] + u[t + 1] || t >= 2 && u[t - 2] <= u[t] + u[t - 1]) u[t - 1] < u[t + 1] && t--;else if (u[t] > u[t + 1]) break;
        a(t);
      }
    }

    function r() {
      for (; c > 1;) {
        var t = c - 2;
        t > 0 && u[t - 1] < u[t + 1] && t--, a(t);
      }
    }

    function a(i) {
      var n = l[i],
          r = u[i],
          a = l[i + 1],
          h = u[i + 1];
      u[i] = r + h, i === c - 3 && (l[i + 1] = l[i + 2], u[i + 1] = u[i + 2]), c--;
      var d = Oi(t[a], t, n, r, 0, e);
      n += d, r -= d, 0 !== r && (h = Pi(t[n + r - 1], t, a, h, h - 1, e), 0 !== h && (h >= r ? o(n, r, a, h) : s(n, r, a, h)));
    }

    function o(i, n, r, a) {
      var o = 0;

      for (o = 0; n > o; o++) d[o] = t[i + o];

      var s = 0,
          l = r,
          u = i;

      if (t[u++] = t[l++], 0 !== --a) {
        if (1 === n) {
          for (o = 0; a > o; o++) t[u + o] = t[l + o];

          return void (t[u + a] = d[s]);
        }

        for (var c, f, p, g = h;;) {
          c = 0, f = 0, p = !1;

          do if (e(t[l], d[s]) < 0) {
            if (t[u++] = t[l++], f++, c = 0, 0 === --a) {
              p = !0;
              break;
            }
          } else if (t[u++] = d[s++], c++, f = 0, 1 === --n) {
            p = !0;
            break;
          } while (g > (c | f));

          if (p) break;

          do {
            if (c = Oi(t[l], d, s, n, 0, e), 0 !== c) {
              for (o = 0; c > o; o++) t[u + o] = d[s + o];

              if (u += c, s += c, n -= c, 1 >= n) {
                p = !0;
                break;
              }
            }

            if (t[u++] = t[l++], 0 === --a) {
              p = !0;
              break;
            }

            if (f = Pi(d[s], t, l, a, 0, e), 0 !== f) {
              for (o = 0; f > o; o++) t[u + o] = t[l + o];

              if (u += f, l += f, a -= f, 0 === a) {
                p = !0;
                break;
              }
            }

            if (t[u++] = d[s++], 1 === --n) {
              p = !0;
              break;
            }

            g--;
          } while (c >= cv || f >= cv);

          if (p) break;
          0 > g && (g = 0), g += 2;
        }

        if (h = g, 1 > h && (h = 1), 1 === n) {
          for (o = 0; a > o; o++) t[u + o] = t[l + o];

          t[u + a] = d[s];
        } else {
          if (0 === n) throw new Error();

          for (o = 0; n > o; o++) t[u + o] = d[s + o];
        }
      } else for (o = 0; n > o; o++) t[u + o] = d[s + o];
    }

    function s(i, n, r, a) {
      var o = 0;

      for (o = 0; a > o; o++) d[o] = t[r + o];

      var s = i + n - 1,
          l = a - 1,
          u = r + a - 1,
          c = 0,
          f = 0;

      if (t[u--] = t[s--], 0 !== --n) {
        if (1 === a) {
          for (u -= n, s -= n, f = u + 1, c = s + 1, o = n - 1; o >= 0; o--) t[f + o] = t[c + o];

          return void (t[u] = d[l]);
        }

        for (var p = h;;) {
          var g = 0,
              v = 0,
              m = !1;

          do if (e(d[l], t[s]) < 0) {
            if (t[u--] = t[s--], g++, v = 0, 0 === --n) {
              m = !0;
              break;
            }
          } else if (t[u--] = d[l--], v++, g = 0, 1 === --a) {
            m = !0;
            break;
          } while (p > (g | v));

          if (m) break;

          do {
            if (g = n - Oi(d[l], t, i, n, n - 1, e), 0 !== g) {
              for (u -= g, s -= g, n -= g, f = u + 1, c = s + 1, o = g - 1; o >= 0; o--) t[f + o] = t[c + o];

              if (0 === n) {
                m = !0;
                break;
              }
            }

            if (t[u--] = d[l--], 1 === --a) {
              m = !0;
              break;
            }

            if (v = a - Pi(t[s], d, 0, a, a - 1, e), 0 !== v) {
              for (u -= v, l -= v, a -= v, f = u + 1, c = l + 1, o = 0; v > o; o++) t[f + o] = d[c + o];

              if (1 >= a) {
                m = !0;
                break;
              }
            }

            if (t[u--] = t[s--], 0 === --n) {
              m = !0;
              break;
            }

            p--;
          } while (g >= cv || v >= cv);

          if (m) break;
          0 > p && (p = 0), p += 2;
        }

        if (h = p, 1 > h && (h = 1), 1 === a) {
          for (u -= n, s -= n, f = u + 1, c = s + 1, o = n - 1; o >= 0; o--) t[f + o] = t[c + o];

          t[u] = d[l];
        } else {
          if (0 === a) throw new Error();

          for (c = u - (a - 1), o = 0; a > o; o++) t[c + o] = d[o];
        }
      } else for (c = u - (a - 1), o = 0; a > o; o++) t[c + o] = d[o];
    }

    var l,
        u,
        h = cv,
        c = 0,
        d = [];
    l = [], u = [], this.mergeRuns = n, this.forceMergeRuns = r, this.pushRun = i;
  }

  function zi(t, e, i, n) {
    i || (i = 0), n || (n = t.length);
    var r = n - i;

    if (!(2 > r)) {
      var a = 0;
      if (hv > r) return a = Ai(t, i, n, e), void ki(t, i, n, i + a, e);
      var o = new Li(t, e),
          s = Ti(r);

      do {
        if (a = Ai(t, i, n, e), s > a) {
          var l = r;
          l > s && (l = s), ki(t, i, i + l, i + a, e), a = l;
        }

        o.pushRun(i, a), o.mergeRuns(), r -= a, i += a;
      } while (0 !== r);

      o.forceMergeRuns();
    }
  }

  function Bi(t, e) {
    return t.zlevel === e.zlevel ? t.z === e.z ? t.z2 - e.z2 : t.z - e.z : t.zlevel - e.zlevel;
  }

  function Ei(t, e, i) {
    var n = null == e.x ? 0 : e.x,
        r = null == e.x2 ? 1 : e.x2,
        a = null == e.y ? 0 : e.y,
        o = null == e.y2 ? 0 : e.y2;
    e.global || (n = n * i.width + i.x, r = r * i.width + i.x, a = a * i.height + i.y, o = o * i.height + i.y), n = isNaN(n) ? 0 : n, r = isNaN(r) ? 1 : r, a = isNaN(a) ? 0 : a, o = isNaN(o) ? 0 : o;
    var s = t.createLinearGradient(n, a, r, o);
    return s;
  }

  function Ri(t, e, i) {
    var n = i.width,
        r = i.height,
        a = Math.min(n, r),
        o = null == e.x ? .5 : e.x,
        s = null == e.y ? .5 : e.y,
        l = null == e.r ? .5 : e.r;
    e.global || (o = o * n + i.x, s = s * r + i.y, l *= a);
    var u = t.createRadialGradient(o, s, 0, o, s, l);
    return u;
  }

  function Ni() {
    return !1;
  }

  function Fi(t, e, i) {
    var n = og(),
        r = e.getWidth(),
        a = e.getHeight(),
        o = n.style;
    return o && (o.position = "absolute", o.left = 0, o.top = 0, o.width = r + "px", o.height = a + "px", n.setAttribute("data-zr-dom-id", t)), n.width = r * i, n.height = a * i, n;
  }

  function Vi(t) {
    if ("string" == typeof t) {
      var e = Iv.get(t);
      return e && e.image;
    }

    return t;
  }

  function Wi(t, e, i, n, r) {
    if (t) {
      if ("string" == typeof t) {
        if (e && e.__zrImageSrc === t || !i) return e;
        var a = Iv.get(t),
            o = {
          hostEl: i,
          cb: n,
          cbPayload: r
        };
        return a ? (e = a.image, !Hi(e) && a.pending.push(o)) : (e = new Image(), e.onload = e.onerror = Gi, Iv.put(t, e.__cachedImgObj = {
          image: e,
          pending: [o]
        }), e.src = e.__zrImageSrc = t), e;
      }

      return t;
    }

    return e;
  }

  function Gi() {
    var t = this.__cachedImgObj;
    this.onload = this.onerror = this.__cachedImgObj = null;

    for (var e = 0; e < t.pending.length; e++) {
      var i = t.pending[e],
          n = i.cb;
      n && n(this, i.cbPayload), i.hostEl.dirty();
    }

    t.pending.length = 0;
  }

  function Hi(t) {
    return t && t.width && t.height;
  }

  function Zi(t, e) {
    e = e || kv;
    var i = t + ":" + e;
    if (Cv[i]) return Cv[i];

    for (var n = (t + "").split("\n"), r = 0, a = 0, o = n.length; o > a; a++) r = Math.max(nn(n[a], e).width, r);

    return Tv > Av && (Tv = 0, Cv = {}), Tv++, Cv[i] = r, r;
  }

  function Xi(t, e, i, n, r, a, o, s) {
    return o ? Ui(t, e, i, n, r, a, o, s) : Yi(t, e, i, n, r, a, s);
  }

  function Yi(t, e, i, n, r, a, o) {
    var s = rn(t, e, r, a, o),
        l = Zi(t, e);
    r && (l += r[1] + r[3]);
    var u = s.outerHeight,
        h = ji(0, l, i),
        c = qi(0, u, n),
        d = new Ci(h, c, l, u);
    return d.lineHeight = s.lineHeight, d;
  }

  function Ui(t, e, i, n, r, a, o, s) {
    var l = an(t, {
      rich: o,
      truncate: s,
      font: e,
      textAlign: i,
      textPadding: r,
      textLineHeight: a
    }),
        u = l.outerWidth,
        h = l.outerHeight,
        c = ji(0, u, i),
        d = qi(0, h, n);
    return new Ci(c, d, u, h);
  }

  function ji(t, e, i) {
    return "right" === i ? t -= e : "center" === i && (t -= e / 2), t;
  }

  function qi(t, e, i) {
    return "middle" === i ? t -= e / 2 : "bottom" === i && (t -= e), t;
  }

  function Ki(t, e, i) {
    var n = e.textPosition,
        r = e.textDistance,
        a = i.x,
        o = i.y;
    r = r || 0;
    var s = i.height,
        l = i.width,
        u = s / 2,
        h = "left",
        c = "top";

    switch (n) {
      case "left":
        a -= r, o += u, h = "right", c = "middle";
        break;

      case "right":
        a += r + l, o += u, c = "middle";
        break;

      case "top":
        a += l / 2, o -= r, h = "center", c = "bottom";
        break;

      case "bottom":
        a += l / 2, o += s + r, h = "center";
        break;

      case "inside":
        a += l / 2, o += u, h = "center", c = "middle";
        break;

      case "insideLeft":
        a += r, o += u, c = "middle";
        break;

      case "insideRight":
        a += l - r, o += u, h = "right", c = "middle";
        break;

      case "insideTop":
        a += l / 2, o += r, h = "center";
        break;

      case "insideBottom":
        a += l / 2, o += s - r, h = "center", c = "bottom";
        break;

      case "insideTopLeft":
        a += r, o += r;
        break;

      case "insideTopRight":
        a += l - r, o += r, h = "right";
        break;

      case "insideBottomLeft":
        a += r, o += s - r, c = "bottom";
        break;

      case "insideBottomRight":
        a += l - r, o += s - r, h = "right", c = "bottom";
    }

    return t = t || {}, t.x = a, t.y = o, t.textAlign = h, t.textVerticalAlign = c, t;
  }

  function $i(t, e, i, n, r) {
    if (!e) return "";
    var a = (t + "").split("\n");
    r = Qi(e, i, n, r);

    for (var o = 0, s = a.length; s > o; o++) a[o] = Ji(a[o], r);

    return a.join("\n");
  }

  function Qi(t, e, i, n) {
    n = o({}, n), n.font = e;
    var i = D(i, "...");
    n.maxIterations = D(n.maxIterations, 2);
    var r = n.minChar = D(n.minChar, 0);
    n.cnCharWidth = Zi("国", e);
    var a = n.ascCharWidth = Zi("a", e);
    n.placeholder = D(n.placeholder, "");

    for (var s = t = Math.max(0, t - 1), l = 0; r > l && s >= a; l++) s -= a;

    var u = Zi(i, e);
    return u > s && (i = "", u = 0), s = t - u, n.ellipsis = i, n.ellipsisWidth = u, n.contentWidth = s, n.containerWidth = t, n;
  }

  function Ji(t, e) {
    var i = e.containerWidth,
        n = e.font,
        r = e.contentWidth;
    if (!i) return "";
    var a = Zi(t, n);
    if (i >= a) return t;

    for (var o = 0;; o++) {
      if (r >= a || o >= e.maxIterations) {
        t += e.ellipsis;
        break;
      }

      var s = 0 === o ? tn(t, r, e.ascCharWidth, e.cnCharWidth) : a > 0 ? Math.floor(t.length * r / a) : 0;
      t = t.substr(0, s), a = Zi(t, n);
    }

    return "" === t && (t = e.placeholder), t;
  }

  function tn(t, e, i, n) {
    for (var r = 0, a = 0, o = t.length; o > a && e > r; a++) {
      var s = t.charCodeAt(a);
      r += s >= 0 && 127 >= s ? i : n;
    }

    return a;
  }

  function en(t) {
    return Zi("国", t);
  }

  function nn(t, e) {
    return Pv.measureText(t, e);
  }

  function rn(t, e, i, n, r) {
    null != t && (t += "");
    var a = D(n, en(e)),
        o = t ? t.split("\n") : [],
        s = o.length * a,
        l = s,
        u = !0;

    if (i && (l += i[0] + i[2]), t && r) {
      u = !1;
      var h = r.outerHeight,
          c = r.outerWidth;
      if (null != h && l > h) t = "", o = [];else if (null != c) for (var d = Qi(c - (i ? i[1] + i[3] : 0), e, r.ellipsis, {
        minChar: r.minChar,
        placeholder: r.placeholder
      }), f = 0, p = o.length; p > f; f++) o[f] = Ji(o[f], d);
    }

    return {
      lines: o,
      height: s,
      outerHeight: l,
      lineHeight: a,
      canCacheByTextString: u
    };
  }

  function an(t, e) {
    var i = {
      lines: [],
      width: 0,
      height: 0
    };
    if (null != t && (t += ""), !t) return i;

    for (var n, r = Dv.lastIndex = 0; null != (n = Dv.exec(t));) {
      var a = n.index;
      a > r && on(i, t.substring(r, a)), on(i, n[2], n[1]), r = Dv.lastIndex;
    }

    r < t.length && on(i, t.substring(r, t.length));
    var o = i.lines,
        s = 0,
        l = 0,
        u = [],
        h = e.textPadding,
        c = e.truncate,
        d = c && c.outerWidth,
        f = c && c.outerHeight;
    h && (null != d && (d -= h[1] + h[3]), null != f && (f -= h[0] + h[2]));

    for (var p = 0; p < o.length; p++) {
      for (var g = o[p], v = 0, m = 0, y = 0; y < g.tokens.length; y++) {
        var x = g.tokens[y],
            _ = x.styleName && e.rich[x.styleName] || {},
            w = x.textPadding = _.textPadding,
            b = x.font = _.font || e.font,
            S = x.textHeight = D(_.textHeight, en(b));

        if (w && (S += w[0] + w[2]), x.height = S, x.lineHeight = k(_.textLineHeight, e.textLineHeight, S), x.textAlign = _ && _.textAlign || e.textAlign, x.textVerticalAlign = _ && _.textVerticalAlign || "middle", null != f && s + x.lineHeight > f) return {
          lines: [],
          width: 0,
          height: 0
        };
        x.textWidth = Zi(x.text, b);
        var M = _.textWidth,
            I = null == M || "auto" === M;
        if ("string" == typeof M && "%" === M.charAt(M.length - 1)) x.percentWidth = M, u.push(x), M = 0;else {
          if (I) {
            M = x.textWidth;
            var C = _.textBackgroundColor,
                T = C && C.image;
            T && (T = Vi(T), Hi(T) && (M = Math.max(M, T.width * S / T.height)));
          }

          var A = w ? w[1] + w[3] : 0;
          M += A;
          var P = null != d ? d - m : null;
          null != P && M > P && (!I || A > P ? (x.text = "", x.textWidth = M = 0) : (x.text = $i(x.text, P - A, b, c.ellipsis, {
            minChar: c.minChar
          }), x.textWidth = Zi(x.text, b), M = x.textWidth + A));
        }
        m += x.width = M, _ && (v = Math.max(v, x.lineHeight));
      }

      g.width = m, g.lineHeight = v, s += v, l = Math.max(l, m);
    }

    i.outerWidth = i.width = D(e.textWidth, l), i.outerHeight = i.height = D(e.textHeight, s), h && (i.outerWidth += h[1] + h[3], i.outerHeight += h[0] + h[2]);

    for (var p = 0; p < u.length; p++) {
      var x = u[p],
          O = x.percentWidth;
      x.width = parseInt(O, 10) / 100 * l;
    }

    return i;
  }

  function on(t, e, i) {
    for (var n = "" === e, r = e.split("\n"), a = t.lines, o = 0; o < r.length; o++) {
      var s = r[o],
          l = {
        styleName: i,
        text: s,
        isLineHolder: !s && !n
      };
      if (o) a.push({
        tokens: [l]
      });else {
        var u = (a[a.length - 1] || (a[0] = {
          tokens: []
        })).tokens,
            h = u.length;
        1 === h && u[0].isLineHolder ? u[0] = l : (s || !h || n) && u.push(l);
      }
    }
  }

  function sn(t) {
    var e = (t.fontSize || t.fontFamily) && [t.fontStyle, t.fontWeight, (t.fontSize || 12) + "px", t.fontFamily || "sans-serif"].join(" ");
    return e && z(e) || t.textFont || t.font;
  }

  function ln(t, e) {
    var i,
        n,
        r,
        a,
        o = e.x,
        s = e.y,
        l = e.width,
        u = e.height,
        h = e.r;
    0 > l && (o += l, l = -l), 0 > u && (s += u, u = -u), "number" == typeof h ? i = n = r = a = h : h instanceof Array ? 1 === h.length ? i = n = r = a = h[0] : 2 === h.length ? (i = r = h[0], n = a = h[1]) : 3 === h.length ? (i = h[0], n = a = h[1], r = h[2]) : (i = h[0], n = h[1], r = h[2], a = h[3]) : i = n = r = a = 0;
    var c;
    i + n > l && (c = i + n, i *= l / c, n *= l / c), r + a > l && (c = r + a, r *= l / c, a *= l / c), n + r > u && (c = n + r, n *= u / c, r *= u / c), i + a > u && (c = i + a, i *= u / c, a *= u / c), t.moveTo(o + i, s), t.lineTo(o + l - n, s), 0 !== n && t.arc(o + l - n, s + n, n, -Math.PI / 2, 0), t.lineTo(o + l, s + u - r), 0 !== r && t.arc(o + l - r, s + u - r, r, 0, Math.PI / 2), t.lineTo(o + a, s + u), 0 !== a && t.arc(o + a, s + u - a, a, Math.PI / 2, Math.PI), t.lineTo(o, s + i), 0 !== i && t.arc(o + i, s + i, i, Math.PI, 1.5 * Math.PI);
  }

  function un(t) {
    return hn(t), f(t.rich, hn), t;
  }

  function hn(t) {
    if (t) {
      t.font = sn(t);
      var e = t.textAlign;
      "middle" === e && (e = "center"), t.textAlign = null == e || Lv[e] ? e : "left";
      var i = t.textVerticalAlign || t.textBaseline;
      "center" === i && (i = "middle"), t.textVerticalAlign = null == i || zv[i] ? i : "top";
      var n = t.textPadding;
      n && (t.textPadding = O(t.textPadding));
    }
  }

  function cn(t, e, i, n, r, a) {
    n.rich ? fn(t, e, i, n, r, a) : dn(t, e, i, n, r, a);
  }

  function dn(t, e, i, n, r, a) {
    var o,
        s = mn(n),
        l = !1,
        u = e.__attrCachedBy === gv.PLAIN_TEXT;
    a !== vv ? (a && (o = a.style, l = !s && u && o), e.__attrCachedBy = s ? gv.NONE : gv.PLAIN_TEXT) : u && (e.__attrCachedBy = gv.NONE);
    var h = n.font || Ov;
    l && h === (o.font || Ov) || (e.font = h);
    var c = t.__computedFont;
    t.__styleFont !== h && (t.__styleFont = h, c = t.__computedFont = e.font);
    var d = n.textPadding,
        f = n.textLineHeight,
        p = t.__textCotentBlock;
    (!p || t.__dirtyText) && (p = t.__textCotentBlock = rn(i, c, d, f, n.truncate));

    var g = p.outerHeight,
        v = p.lines,
        m = p.lineHeight,
        y = _n(Rv, t, n, r),
        x = y.baseX,
        _ = y.baseY,
        w = y.textAlign || "left",
        b = y.textVerticalAlign;

    gn(e, n, r, x, _);
    var S = qi(_, g, b),
        M = x,
        I = S;

    if (s || d) {
      var C = Zi(i, c),
          T = C;
      d && (T += d[1] + d[3]);
      var A = ji(x, T, w);
      s && yn(t, e, n, A, S, T, g), d && (M = In(x, w, d), I += d[0]);
    }

    e.textAlign = w, e.textBaseline = "middle", e.globalAlpha = n.opacity || 1;

    for (var D = 0; D < Bv.length; D++) {
      var k = Bv[D],
          P = k[0],
          O = k[1],
          L = n[P];
      l && L === o[P] || (e[O] = pv(e, O, L || k[2]));
    }

    I += m / 2;
    var z = n.textStrokeWidth,
        B = l ? o.textStrokeWidth : null,
        E = !l || z !== B,
        R = !l || E || n.textStroke !== o.textStroke,
        N = bn(n.textStroke, z),
        F = Sn(n.textFill);
    if (N && (E && (e.lineWidth = z), R && (e.strokeStyle = N)), F && (l && n.textFill === o.textFill || (e.fillStyle = F)), 1 === v.length) N && e.strokeText(v[0], M, I), F && e.fillText(v[0], M, I);else for (var D = 0; D < v.length; D++) N && e.strokeText(v[D], M, I), F && e.fillText(v[D], M, I), I += m;
  }

  function fn(t, e, i, n, r, a) {
    a !== vv && (e.__attrCachedBy = gv.NONE);
    var o = t.__textCotentBlock;
    (!o || t.__dirtyText) && (o = t.__textCotentBlock = an(i, n)), pn(t, e, o, n, r);
  }

  function pn(t, e, i, n, r) {
    var a = i.width,
        o = i.outerWidth,
        s = i.outerHeight,
        l = n.textPadding,
        u = _n(Rv, t, n, r),
        h = u.baseX,
        c = u.baseY,
        d = u.textAlign,
        f = u.textVerticalAlign;

    gn(e, n, r, h, c);
    var p = ji(h, o, d),
        g = qi(c, s, f),
        v = p,
        m = g;
    l && (v += l[3], m += l[0]);
    var y = v + a;
    mn(n) && yn(t, e, n, p, g, o, s);

    for (var x = 0; x < i.lines.length; x++) {
      for (var _, w = i.lines[x], b = w.tokens, S = b.length, M = w.lineHeight, I = w.width, C = 0, T = v, A = y, D = S - 1; S > C && (_ = b[C], !_.textAlign || "left" === _.textAlign);) vn(t, e, _, n, M, m, T, "left"), I -= _.width, T += _.width, C++;

      for (; D >= 0 && (_ = b[D], "right" === _.textAlign);) vn(t, e, _, n, M, m, A, "right"), I -= _.width, A -= _.width, D--;

      for (T += (a - (T - v) - (y - A) - I) / 2; D >= C;) _ = b[C], vn(t, e, _, n, M, m, T + _.width / 2, "center"), T += _.width, C++;

      m += M;
    }
  }

  function gn(t, e, i, n, r) {
    if (i && e.textRotation) {
      var a = e.textOrigin;
      "center" === a ? (n = i.width / 2 + i.x, r = i.height / 2 + i.y) : a && (n = a[0] + i.x, r = a[1] + i.y), t.translate(n, r), t.rotate(-e.textRotation), t.translate(-n, -r);
    }
  }

  function vn(t, e, i, n, r, a, o, s) {
    var l = n.rich[i.styleName] || {};
    l.text = i.text;
    var u = i.textVerticalAlign,
        h = a + r / 2;
    "top" === u ? h = a + i.height / 2 : "bottom" === u && (h = a + r - i.height / 2), !i.isLineHolder && mn(l) && yn(t, e, l, "right" === s ? o - i.width : "center" === s ? o - i.width / 2 : o, h - i.height / 2, i.width, i.height);
    var c = i.textPadding;
    c && (o = In(o, s, c), h -= i.height / 2 - c[2] - i.textHeight / 2), wn(e, "shadowBlur", k(l.textShadowBlur, n.textShadowBlur, 0)), wn(e, "shadowColor", l.textShadowColor || n.textShadowColor || "transparent"), wn(e, "shadowOffsetX", k(l.textShadowOffsetX, n.textShadowOffsetX, 0)), wn(e, "shadowOffsetY", k(l.textShadowOffsetY, n.textShadowOffsetY, 0)), wn(e, "textAlign", s), wn(e, "textBaseline", "middle"), wn(e, "font", i.font || Ov);
    var d = bn(l.textStroke || n.textStroke, p),
        f = Sn(l.textFill || n.textFill),
        p = D(l.textStrokeWidth, n.textStrokeWidth);
    d && (wn(e, "lineWidth", p), wn(e, "strokeStyle", d), e.strokeText(i.text, o, h)), f && (wn(e, "fillStyle", f), e.fillText(i.text, o, h));
  }

  function mn(t) {
    return !!(t.textBackgroundColor || t.textBorderWidth && t.textBorderColor);
  }

  function yn(t, e, i, n, r, a, o) {
    var s = i.textBackgroundColor,
        l = i.textBorderWidth,
        u = i.textBorderColor,
        h = b(s);

    if (wn(e, "shadowBlur", i.textBoxShadowBlur || 0), wn(e, "shadowColor", i.textBoxShadowColor || "transparent"), wn(e, "shadowOffsetX", i.textBoxShadowOffsetX || 0), wn(e, "shadowOffsetY", i.textBoxShadowOffsetY || 0), h || l && u) {
      e.beginPath();
      var c = i.textBorderRadius;
      c ? ln(e, {
        x: n,
        y: r,
        width: a,
        height: o,
        r: c
      }) : e.rect(n, r, a, o), e.closePath();
    }

    if (h) {
      if (wn(e, "fillStyle", s), null != i.fillOpacity) {
        var d = e.globalAlpha;
        e.globalAlpha = i.fillOpacity * i.opacity, e.fill(), e.globalAlpha = d;
      } else e.fill();
    } else if (S(s)) {
      var f = s.image;
      f = Wi(f, null, t, xn, s), f && Hi(f) && e.drawImage(f, n, r, a, o);
    }
    if (l && u) if (wn(e, "lineWidth", l), wn(e, "strokeStyle", u), null != i.strokeOpacity) {
      var d = e.globalAlpha;
      e.globalAlpha = i.strokeOpacity * i.opacity, e.stroke(), e.globalAlpha = d;
    } else e.stroke();
  }

  function xn(t, e) {
    e.image = t;
  }

  function _n(t, e, i, n) {
    var r = i.x || 0,
        a = i.y || 0,
        o = i.textAlign,
        s = i.textVerticalAlign;

    if (n) {
      var l = i.textPosition;
      if (l instanceof Array) r = n.x + Mn(l[0], n.width), a = n.y + Mn(l[1], n.height);else {
        var u = e && e.calculateTextPosition ? e.calculateTextPosition(Ev, i, n) : Ki(Ev, i, n);
        r = u.x, a = u.y, o = o || u.textAlign, s = s || u.textVerticalAlign;
      }
      var h = i.textOffset;
      h && (r += h[0], a += h[1]);
    }

    return t = t || {}, t.baseX = r, t.baseY = a, t.textAlign = o, t.textVerticalAlign = s, t;
  }

  function wn(t, e, i) {
    return t[e] = pv(t, e, i), t[e];
  }

  function bn(t, e) {
    return null == t || 0 >= e || "transparent" === t || "none" === t ? null : t.image || t.colorStops ? "#000" : t;
  }

  function Sn(t) {
    return null == t || "none" === t ? null : t.image || t.colorStops ? "#000" : t;
  }

  function Mn(t, e) {
    return "string" == typeof t ? t.lastIndexOf("%") >= 0 ? parseFloat(t) / 100 * e : parseFloat(t) : t;
  }

  function In(t, e, i) {
    return "right" === e ? t - i[1] : "center" === e ? t + i[3] / 2 - i[1] / 2 : t + i[3];
  }

  function Cn(t, e) {
    return null != t && (t || e.textBackgroundColor || e.textBorderWidth && e.textBorderColor || e.textPadding);
  }

  function Tn(t) {
    t = t || {}, av.call(this, t);

    for (var e in t) t.hasOwnProperty(e) && "style" !== e && (this[e] = t[e]);

    this.style = new yv(t.style, this), this._rect = null, this.__clipPaths = null;
  }

  function An(t) {
    Tn.call(this, t);
  }

  function Dn(t) {
    return parseInt(t, 10);
  }

  function kn(t) {
    return t ? t.__builtin__ ? !0 : "function" != typeof t.resize || "function" != typeof t.refresh ? !1 : !0 : !1;
  }

  function Pn(t, e, i) {
    return Zv.copy(t.getBoundingRect()), t.transform && Zv.applyTransform(t.transform), Xv.width = e, Xv.height = i, !Zv.intersect(Xv);
  }

  function On(t, e) {
    if (t === e) return !1;
    if (!t || !e || t.length !== e.length) return !0;

    for (var i = 0; i < t.length; i++) if (t[i] !== e[i]) return !0;

    return !1;
  }

  function Ln(t, e) {
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      n.setTransform(e), e.beginPath(), n.buildPath(e, n.shape), e.clip(), n.restoreTransform(e);
    }
  }

  function zn(t, e) {
    var i = document.createElement("div");
    return i.style.cssText = ["position:relative", "width:" + t + "px", "height:" + e + "px", "padding:0", "margin:0", "border-width:0"].join(";") + ";", i;
  }

  function Bn(t) {
    return "mousewheel" === t && qp.browser.firefox ? "DOMMouseScroll" : t;
  }

  function En(t) {
    var e = t.pointerType;
    return "pen" === e || "touch" === e;
  }

  function Rn(t) {
    t.touching = !0, null != t.touchTimer && (clearTimeout(t.touchTimer), t.touchTimer = null), t.touchTimer = setTimeout(function () {
      t.touching = !1, t.touchTimer = null;
    }, 700);
  }

  function Nn(t) {
    t && (t.zrByTouch = !0);
  }

  function Fn(t, e) {
    return be(t.dom, new Wn(t, e), !0);
  }

  function Vn(t, e) {
    for (var i = e, n = !1; i && 9 !== i.nodeType && !(n = i.domBelongToZr || i !== e && i === t.painterRoot);) i = i.parentNode;

    return n;
  }

  function Wn(t, e) {
    this.type = e.type, this.target = this.currentTarget = t.dom, this.pointerType = e.pointerType, this.clientX = e.clientX, this.clientY = e.clientY;
  }

  function Gn(t, e) {
    var i = e.domHandlers;
    qp.pointerEventsSupported ? f(Kv.pointer, function (n) {
      Zn(e, n, function (e) {
        i[n].call(t, e);
      });
    }) : (qp.touchEventsSupported && f(Kv.touch, function (n) {
      Zn(e, n, function (r) {
        i[n].call(t, r), Rn(e);
      });
    }), f(Kv.mouse, function (n) {
      Zn(e, n, function (r) {
        r = we(r), e.touching || i[n].call(t, r);
      });
    }));
  }

  function Hn(t, e) {
    function i(i) {
      function n(n) {
        n = we(n), Vn(t, n.target) || (n = Fn(t, n), e.domHandlers[i].call(t, n));
      }

      Zn(e, i, n, {
        capture: !0
      });
    }

    qp.pointerEventsSupported ? f($v.pointer, i) : qp.touchEventsSupported || f($v.mouse, i);
  }

  function Zn(t, e, i, n) {
    t.mounted[e] = i, t.listenerOpts[e] = n, Se(t.domTarget, Bn(e), i, n);
  }

  function Xn(t) {
    var e = t.mounted;

    for (var i in e) e.hasOwnProperty(i) && Me(t.domTarget, Bn(i), e[i], t.listenerOpts[i]);

    t.mounted = {};
  }

  function Yn(t, e) {
    if (t._mayPointerCapture = null, qv && t._pointerCapturing ^ e) {
      t._pointerCapturing = e;
      var i = t._globalHandlerScope;
      e ? Hn(t, i) : Xn(i);
    }
  }

  function Un(t, e) {
    this.domTarget = t, this.domHandlers = e, this.mounted = {}, this.listenerOpts = {}, this.touchTimer = null, this.touching = !1;
  }

  function jn(t, e) {
    mg.call(this), this.dom = t, this.painterRoot = e, this._localHandlerScope = new Un(t, Jv), qv && (this._globalHandlerScope = new Un(document, tm)), this._pointerCapturing = !1, this._mayPointerCapture = null, Gn(this, this._localHandlerScope);
  }

  function qn(t, e) {
    var i = new om(Up(), t, e);
    return rm[i.id] = i, i;
  }

  function Kn(t) {
    if (t) t.dispose();else {
      for (var e in rm) rm.hasOwnProperty(e) && rm[e].dispose();

      rm = {};
    }
    return this;
  }

  function $n(t) {
    return rm[t];
  }

  function Qn(t, e) {
    nm[t] = e;
  }

  function Jn(t) {
    delete rm[t];
  }

  function tr(t) {
    return t instanceof Array ? t : null == t ? [] : [t];
  }

  function er(t, e, i) {
    if (t) {
      t[e] = t[e] || {}, t.emphasis = t.emphasis || {}, t.emphasis[e] = t.emphasis[e] || {};

      for (var n = 0, r = i.length; r > n; n++) {
        var a = i[n];
        !t.emphasis[e].hasOwnProperty(a) && t[e].hasOwnProperty(a) && (t.emphasis[e][a] = t[e][a]);
      }
    }
  }

  function ir(t) {
    return !um(t) || hm(t) || t instanceof Date ? t : t.value;
  }

  function nr(t) {
    return um(t) && !(t instanceof Array);
  }

  function rr(t, e) {
    e = (e || []).slice();
    var i = p(t || [], function (t) {
      return {
        exist: t
      };
    });
    return lm(e, function (t, n) {
      if (um(t)) {
        for (var r = 0; r < i.length; r++) if (!i[r].option && null != t.id && i[r].exist.id === t.id + "") return i[r].option = t, void (e[n] = null);

        for (var r = 0; r < i.length; r++) {
          var a = i[r].exist;
          if (!(i[r].option || null != a.id && null != t.id || null == t.name || sr(t) || sr(a) || a.name !== t.name + "")) return i[r].option = t, void (e[n] = null);
        }
      }
    }), lm(e, function (t) {
      if (um(t)) {
        for (var e = 0; e < i.length; e++) {
          var n = i[e].exist;

          if (!i[e].option && !sr(n) && null == t.id) {
            i[e].option = t;
            break;
          }
        }

        e >= i.length && i.push({
          option: t
        });
      }
    }), i;
  }

  function ar(t) {
    var e = N();
    lm(t, function (t) {
      var i = t.exist;
      i && e.set(i.id, t);
    }), lm(t, function (t) {
      var i = t.option;
      L(!i || null == i.id || !e.get(i.id) || e.get(i.id) === t, "id duplicates: " + (i && i.id)), i && null != i.id && e.set(i.id, t), !t.keyInfo && (t.keyInfo = {});
    }), lm(t, function (t, i) {
      var n = t.exist,
          r = t.option,
          a = t.keyInfo;

      if (um(r)) {
        if (a.name = null != r.name ? r.name + "" : n ? n.name : cm + i, n) a.id = n.id;else if (null != r.id) a.id = r.id + "";else {
          var o = 0;

          do a.id = "\x00" + a.name + "\x00" + o++; while (e.get(a.id));
        }
        e.set(a.id, t);
      }
    });
  }

  function or(t) {
    var e = t.name;
    return !(!e || !e.indexOf(cm));
  }

  function sr(t) {
    return um(t) && t.id && 0 === (t.id + "").indexOf("\x00_ec_\x00");
  }

  function lr(t, e) {
    return null != e.dataIndexInside ? e.dataIndexInside : null != e.dataIndex ? _(e.dataIndex) ? p(e.dataIndex, function (e) {
      return t.indexOfRawIndex(e);
    }) : t.indexOfRawIndex(e.dataIndex) : null != e.name ? _(e.name) ? p(e.name, function (e) {
      return t.indexOfName(e);
    }) : t.indexOfName(e.name) : void 0;
  }

  function ur() {
    var t = "__\x00ec_inner_" + fm++ + "_" + Math.random().toFixed(5);
    return function (e) {
      return e[t] || (e[t] = {});
    };
  }

  function hr(t, e, i) {
    if (b(e)) {
      var n = {};
      n[e + "Index"] = 0, e = n;
    }

    var r = i && i.defaultMainType;
    !r || cr(e, r + "Index") || cr(e, r + "Id") || cr(e, r + "Name") || (e[r + "Index"] = 0);
    var a = {};
    return lm(e, function (n, r) {
      var n = e[r];
      if ("dataIndex" === r || "dataIndexInside" === r) return void (a[r] = n);
      var o = r.match(/^(\w+)(Index|Id|Name)$/) || [],
          s = o[1],
          l = (o[2] || "").toLowerCase();

      if (!(!s || !l || null == n || "index" === l && "none" === n || i && i.includeMainTypes && u(i.includeMainTypes, s) < 0)) {
        var h = {
          mainType: s
        };
        ("index" !== l || "all" !== n) && (h[l] = n);
        var c = t.queryComponents(h);
        a[s + "Models"] = c, a[s + "Model"] = c[0];
      }
    }), a;
  }

  function cr(t, e) {
    return t && t.hasOwnProperty(e);
  }

  function dr(t, e, i) {
    t.setAttribute ? t.setAttribute(e, i) : t[e] = i;
  }

  function fr(t, e) {
    return t.getAttribute ? t.getAttribute(e) : t[e];
  }

  function pr(t) {
    return "auto" === t ? qp.domSupported ? "html" : "richText" : t || "html";
  }

  function gr(t) {
    var e = {
      main: "",
      sub: ""
    };
    return t && (t = t.split(pm), e.main = t[0] || "", e.sub = t[1] || ""), e;
  }

  function vr(t) {
    L(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(t), 'componentType "' + t + '" illegal');
  }

  function mr(t) {
    t.$constructor = t, t.extend = function (t) {
      var e = this,
          i = function i() {
        t.$constructor ? t.$constructor.apply(this, arguments) : e.apply(this, arguments);
      };

      return o(i.prototype, t), i.extend = this.extend, i.superCall = xr, i.superApply = _r, h(i, this), i.superClass = e, i;
    };
  }

  function yr(t) {
    var e = ["__\x00is_clz", vm++, Math.random().toFixed(3)].join("_");
    t.prototype[e] = !0, t.isInstance = function (t) {
      return !(!t || !t[e]);
    };
  }

  function xr(t, e) {
    var i = P(arguments, 2);
    return this.superClass.prototype[e].apply(t, i);
  }

  function _r(t, e, i) {
    return this.superClass.prototype[e].apply(t, i);
  }

  function wr(t, e) {
    function i(t) {
      var e = n[t.main];
      return e && e[gm] || (e = n[t.main] = {}, e[gm] = !0), e;
    }

    e = e || {};
    var n = {};

    if (t.registerClass = function (t, e) {
      if (e) if (vr(e), e = gr(e), e.sub) {
        if (e.sub !== gm) {
          var r = i(e);
          r[e.sub] = t;
        }
      } else n[e.main] = t;
      return t;
    }, t.getClass = function (t, e, i) {
      var r = n[t];
      if (r && r[gm] && (r = e ? r[e] : null), i && !r) throw new Error(e ? "Component " + t + "." + (e || "") + " not exists. Load it first." : t + ".type should be specified.");
      return r;
    }, t.getClassesByMainType = function (t) {
      t = gr(t);
      var e = [],
          i = n[t.main];
      return i && i[gm] ? f(i, function (t, i) {
        i !== gm && e.push(t);
      }) : e.push(i), e;
    }, t.hasClass = function (t) {
      return t = gr(t), !!n[t.main];
    }, t.getAllClassMainTypes = function () {
      var t = [];
      return f(n, function (e, i) {
        t.push(i);
      }), t;
    }, t.hasSubTypes = function (t) {
      t = gr(t);
      var e = n[t.main];
      return e && e[gm];
    }, t.parseClassType = gr, e.registerWhenExtend) {
      var r = t.extend;
      r && (t.extend = function (e) {
        var i = r.call(this, e);
        return t.registerClass(i, e.type);
      });
    }

    return t;
  }

  function br(t) {
    return t > -Mm && Mm > t;
  }

  function Sr(t) {
    return t > Mm || -Mm > t;
  }

  function Mr(t, e, i, n, r) {
    var a = 1 - r;
    return a * a * (a * t + 3 * r * e) + r * r * (r * n + 3 * a * i);
  }

  function Ir(t, e, i, n, r) {
    var a = 1 - r;
    return 3 * (((e - t) * a + 2 * (i - e) * r) * a + (n - i) * r * r);
  }

  function Cr(t, e, i, n, r, a) {
    var o = n + 3 * (e - i) - t,
        s = 3 * (i - 2 * e + t),
        l = 3 * (e - t),
        u = t - r,
        h = s * s - 3 * o * l,
        c = s * l - 9 * o * u,
        d = l * l - 3 * s * u,
        f = 0;
    if (br(h) && br(c)) {
      if (br(s)) a[0] = 0;else {
        var p = -l / s;
        p >= 0 && 1 >= p && (a[f++] = p);
      }
    } else {
      var g = c * c - 4 * h * d;

      if (br(g)) {
        var v = c / h,
            p = -s / o + v,
            m = -v / 2;
        p >= 0 && 1 >= p && (a[f++] = p), m >= 0 && 1 >= m && (a[f++] = m);
      } else if (g > 0) {
        var y = Sm(g),
            x = h * s + 1.5 * o * (-c + y),
            _ = h * s + 1.5 * o * (-c - y);

        x = 0 > x ? -bm(-x, Tm) : bm(x, Tm), _ = 0 > _ ? -bm(-_, Tm) : bm(_, Tm);
        var p = (-s - (x + _)) / (3 * o);
        p >= 0 && 1 >= p && (a[f++] = p);
      } else {
        var w = (2 * h * s - 3 * o * c) / (2 * Sm(h * h * h)),
            b = Math.acos(w) / 3,
            S = Sm(h),
            M = Math.cos(b),
            p = (-s - 2 * S * M) / (3 * o),
            m = (-s + S * (M + Cm * Math.sin(b))) / (3 * o),
            I = (-s + S * (M - Cm * Math.sin(b))) / (3 * o);
        p >= 0 && 1 >= p && (a[f++] = p), m >= 0 && 1 >= m && (a[f++] = m), I >= 0 && 1 >= I && (a[f++] = I);
      }
    }
    return f;
  }

  function Tr(t, e, i, n, r) {
    var a = 6 * i - 12 * e + 6 * t,
        o = 9 * e + 3 * n - 3 * t - 9 * i,
        s = 3 * e - 3 * t,
        l = 0;

    if (br(o)) {
      if (Sr(a)) {
        var u = -s / a;
        u >= 0 && 1 >= u && (r[l++] = u);
      }
    } else {
      var h = a * a - 4 * o * s;
      if (br(h)) r[0] = -a / (2 * o);else if (h > 0) {
        var c = Sm(h),
            u = (-a + c) / (2 * o),
            d = (-a - c) / (2 * o);
        u >= 0 && 1 >= u && (r[l++] = u), d >= 0 && 1 >= d && (r[l++] = d);
      }
    }

    return l;
  }

  function Ar(t, e, i, n, r, a) {
    var o = (e - t) * r + t,
        s = (i - e) * r + e,
        l = (n - i) * r + i,
        u = (s - o) * r + o,
        h = (l - s) * r + s,
        c = (h - u) * r + u;
    a[0] = t, a[1] = o, a[2] = u, a[3] = c, a[4] = c, a[5] = h, a[6] = l, a[7] = n;
  }

  function Dr(t, e, i, n, r, a, o, s, l, u, h) {
    var c,
        d,
        f,
        p,
        g,
        v = .005,
        m = 1 / 0;
    Am[0] = l, Am[1] = u;

    for (var y = 0; 1 > y; y += .05) Dm[0] = Mr(t, i, r, o, y), Dm[1] = Mr(e, n, a, s, y), p = pg(Am, Dm), m > p && (c = y, m = p);

    m = 1 / 0;

    for (var x = 0; 32 > x && !(Im > v); x++) d = c - v, f = c + v, Dm[0] = Mr(t, i, r, o, d), Dm[1] = Mr(e, n, a, s, d), p = pg(Dm, Am), d >= 0 && m > p ? (c = d, m = p) : (km[0] = Mr(t, i, r, o, f), km[1] = Mr(e, n, a, s, f), g = pg(km, Am), 1 >= f && m > g ? (c = f, m = g) : v *= .5);

    return h && (h[0] = Mr(t, i, r, o, c), h[1] = Mr(e, n, a, s, c)), Sm(m);
  }

  function kr(t, e, i, n) {
    var r = 1 - n;
    return r * (r * t + 2 * n * e) + n * n * i;
  }

  function Pr(t, e, i, n) {
    return 2 * ((1 - n) * (e - t) + n * (i - e));
  }

  function Or(t, e, i, n, r) {
    var a = t - 2 * e + i,
        o = 2 * (e - t),
        s = t - n,
        l = 0;

    if (br(a)) {
      if (Sr(o)) {
        var u = -s / o;
        u >= 0 && 1 >= u && (r[l++] = u);
      }
    } else {
      var h = o * o - 4 * a * s;

      if (br(h)) {
        var u = -o / (2 * a);
        u >= 0 && 1 >= u && (r[l++] = u);
      } else if (h > 0) {
        var c = Sm(h),
            u = (-o + c) / (2 * a),
            d = (-o - c) / (2 * a);
        u >= 0 && 1 >= u && (r[l++] = u), d >= 0 && 1 >= d && (r[l++] = d);
      }
    }

    return l;
  }

  function Lr(t, e, i) {
    var n = t + i - 2 * e;
    return 0 === n ? .5 : (t - e) / n;
  }

  function zr(t, e, i, n, r) {
    var a = (e - t) * n + t,
        o = (i - e) * n + e,
        s = (o - a) * n + a;
    r[0] = t, r[1] = a, r[2] = s, r[3] = s, r[4] = o, r[5] = i;
  }

  function Br(t, e, i, n, r, a, o, s, l) {
    var u,
        h = .005,
        c = 1 / 0;
    Am[0] = o, Am[1] = s;

    for (var d = 0; 1 > d; d += .05) {
      Dm[0] = kr(t, i, r, d), Dm[1] = kr(e, n, a, d);
      var f = pg(Am, Dm);
      c > f && (u = d, c = f);
    }

    c = 1 / 0;

    for (var p = 0; 32 > p && !(Im > h); p++) {
      var g = u - h,
          v = u + h;
      Dm[0] = kr(t, i, r, g), Dm[1] = kr(e, n, a, g);
      var f = pg(Dm, Am);
      if (g >= 0 && c > f) u = g, c = f;else {
        km[0] = kr(t, i, r, v), km[1] = kr(e, n, a, v);
        var m = pg(km, Am);
        1 >= v && c > m ? (u = v, c = m) : h *= .5;
      }
    }

    return l && (l[0] = kr(t, i, r, u), l[1] = kr(e, n, a, u)), Sm(c);
  }

  function Er(t, e, i) {
    if (0 !== t.length) {
      var n,
          r = t[0],
          a = r[0],
          o = r[0],
          s = r[1],
          l = r[1];

      for (n = 1; n < t.length; n++) r = t[n], a = Pm(a, r[0]), o = Om(o, r[0]), s = Pm(s, r[1]), l = Om(l, r[1]);

      e[0] = a, e[1] = s, i[0] = o, i[1] = l;
    }
  }

  function Rr(t, e, i, n, r, a) {
    r[0] = Pm(t, i), r[1] = Pm(e, n), a[0] = Om(t, i), a[1] = Om(e, n);
  }

  function Nr(t, e, i, n, r, a, o, s, l, u) {
    var h,
        c = Tr,
        d = Mr,
        f = c(t, i, r, o, Fm);

    for (l[0] = 1 / 0, l[1] = 1 / 0, u[0] = -1 / 0, u[1] = -1 / 0, h = 0; f > h; h++) {
      var p = d(t, i, r, o, Fm[h]);
      l[0] = Pm(p, l[0]), u[0] = Om(p, u[0]);
    }

    for (f = c(e, n, a, s, Vm), h = 0; f > h; h++) {
      var g = d(e, n, a, s, Vm[h]);
      l[1] = Pm(g, l[1]), u[1] = Om(g, u[1]);
    }

    l[0] = Pm(t, l[0]), u[0] = Om(t, u[0]), l[0] = Pm(o, l[0]), u[0] = Om(o, u[0]), l[1] = Pm(e, l[1]), u[1] = Om(e, u[1]), l[1] = Pm(s, l[1]), u[1] = Om(s, u[1]);
  }

  function Fr(t, e, i, n, r, a, o, s) {
    var l = Lr,
        u = kr,
        h = Om(Pm(l(t, i, r), 1), 0),
        c = Om(Pm(l(e, n, a), 1), 0),
        d = u(t, i, r, h),
        f = u(e, n, a, c);
    o[0] = Pm(t, r, d), o[1] = Pm(e, a, f), s[0] = Om(t, r, d), s[1] = Om(e, a, f);
  }

  function Vr(t, e, i, n, r, a, o, s, l) {
    var u = oe,
        h = se,
        c = Math.abs(r - a);
    if (1e-4 > c % Bm && c > 1e-4) return s[0] = t - i, s[1] = e - n, l[0] = t + i, void (l[1] = e + n);

    if (Em[0] = zm(r) * i + t, Em[1] = Lm(r) * n + e, Rm[0] = zm(a) * i + t, Rm[1] = Lm(a) * n + e, u(s, Em, Rm), h(l, Em, Rm), r %= Bm, 0 > r && (r += Bm), a %= Bm, 0 > a && (a += Bm), r > a && !o ? a += Bm : a > r && o && (r += Bm), o) {
      var d = a;
      a = r, r = d;
    }

    for (var f = 0; a > f; f += Math.PI / 2) f > r && (Nm[0] = zm(f) * i + t, Nm[1] = Lm(f) * n + e, u(s, Nm, s), h(l, Nm, l));
  }

  function Wr(t, e, i, n, r, a, o) {
    if (0 === r) return !1;
    var s = r,
        l = 0,
        u = t;
    if (o > e + s && o > n + s || e - s > o && n - s > o || a > t + s && a > i + s || t - s > a && i - s > a) return !1;
    if (t === i) return Math.abs(a - t) <= s / 2;
    l = (e - n) / (t - i), u = (t * n - i * e) / (t - i);
    var h = l * a - o + u,
        c = h * h / (l * l + 1);
    return s / 2 * s / 2 >= c;
  }

  function Gr(t, e, i, n, r, a, o, s, l, u, h) {
    if (0 === l) return !1;
    var c = l;
    if (h > e + c && h > n + c && h > a + c && h > s + c || e - c > h && n - c > h && a - c > h && s - c > h || u > t + c && u > i + c && u > r + c && u > o + c || t - c > u && i - c > u && r - c > u && o - c > u) return !1;
    var d = Dr(t, e, i, n, r, a, o, s, u, h, null);
    return c / 2 >= d;
  }

  function Hr(t, e, i, n, r, a, o, s, l) {
    if (0 === o) return !1;
    var u = o;
    if (l > e + u && l > n + u && l > a + u || e - u > l && n - u > l && a - u > l || s > t + u && s > i + u && s > r + u || t - u > s && i - u > s && r - u > s) return !1;
    var h = Br(t, e, i, n, r, a, s, l, null);
    return u / 2 >= h;
  }

  function Zr(t) {
    return t %= ty, 0 > t && (t += ty), t;
  }

  function Xr(t, e, i, n, r, a, o, s, l) {
    if (0 === o) return !1;
    var u = o;
    s -= t, l -= e;
    var h = Math.sqrt(s * s + l * l);
    if (h - u > i || i > h + u) return !1;
    if (Math.abs(n - r) % ey < 1e-4) return !0;

    if (a) {
      var c = n;
      n = Zr(r), r = Zr(c);
    } else n = Zr(n), r = Zr(r);

    n > r && (r += ey);
    var d = Math.atan2(l, s);
    return 0 > d && (d += ey), d >= n && r >= d || d + ey >= n && r >= d + ey;
  }

  function Yr(t, e, i, n, r, a) {
    if (a > e && a > n || e > a && n > a) return 0;
    if (n === e) return 0;
    var o = e > n ? 1 : -1,
        s = (a - e) / (n - e);
    (1 === s || 0 === s) && (o = e > n ? .5 : -.5);
    var l = s * (i - t) + t;
    return l === r ? 1 / 0 : l > r ? o : 0;
  }

  function Ur(t, e) {
    return Math.abs(t - e) < ry;
  }

  function jr() {
    var t = oy[0];
    oy[0] = oy[1], oy[1] = t;
  }

  function qr(t, e, i, n, r, a, o, s, l, u) {
    if (u > e && u > n && u > a && u > s || e > u && n > u && a > u && s > u) return 0;
    var h = Cr(e, n, a, s, u, ay);
    if (0 === h) return 0;

    for (var c, d, f = 0, p = -1, g = 0; h > g; g++) {
      var v = ay[g],
          m = 0 === v || 1 === v ? .5 : 1,
          y = Mr(t, i, r, o, v);
      l > y || (0 > p && (p = Tr(e, n, a, s, oy), oy[1] < oy[0] && p > 1 && jr(), c = Mr(e, n, a, s, oy[0]), p > 1 && (d = Mr(e, n, a, s, oy[1]))), f += 2 === p ? v < oy[0] ? e > c ? m : -m : v < oy[1] ? c > d ? m : -m : d > s ? m : -m : v < oy[0] ? e > c ? m : -m : c > s ? m : -m);
    }

    return f;
  }

  function Kr(t, e, i, n, r, a, o, s) {
    if (s > e && s > n && s > a || e > s && n > s && a > s) return 0;
    var l = Or(e, n, a, s, ay);
    if (0 === l) return 0;
    var u = Lr(e, n, a);

    if (u >= 0 && 1 >= u) {
      for (var h = 0, c = kr(e, n, a, u), d = 0; l > d; d++) {
        var f = 0 === ay[d] || 1 === ay[d] ? .5 : 1,
            p = kr(t, i, r, ay[d]);
        o > p || (h += ay[d] < u ? e > c ? f : -f : c > a ? f : -f);
      }

      return h;
    }

    var f = 0 === ay[0] || 1 === ay[0] ? .5 : 1,
        p = kr(t, i, r, ay[0]);
    return o > p ? 0 : e > a ? f : -f;
  }

  function $r(t, e, i, n, r, a, o, s) {
    if (s -= e, s > i || -i > s) return 0;
    var l = Math.sqrt(i * i - s * s);
    ay[0] = -l, ay[1] = l;
    var u = Math.abs(n - r);
    if (1e-4 > u) return 0;

    if (1e-4 > u % ny) {
      n = 0, r = ny;
      var h = a ? 1 : -1;
      return o >= ay[0] + t && o <= ay[1] + t ? h : 0;
    }

    if (a) {
      var l = n;
      n = Zr(r), r = Zr(l);
    } else n = Zr(n), r = Zr(r);

    n > r && (r += ny);

    for (var c = 0, d = 0; 2 > d; d++) {
      var f = ay[d];

      if (f + t > o) {
        var p = Math.atan2(s, f),
            h = a ? 1 : -1;
        0 > p && (p = ny + p), (p >= n && r >= p || p + ny >= n && r >= p + ny) && (p > Math.PI / 2 && p < 1.5 * Math.PI && (h = -h), c += h);
      }
    }

    return c;
  }

  function Qr(t, e, i, n, r) {
    for (var a = 0, o = 0, s = 0, l = 0, u = 0, h = 0; h < t.length;) {
      var c = t[h++];

      switch (c === iy.M && h > 1 && (i || (a += Yr(o, s, l, u, n, r))), 1 === h && (o = t[h], s = t[h + 1], l = o, u = s), c) {
        case iy.M:
          l = t[h++], u = t[h++], o = l, s = u;
          break;

        case iy.L:
          if (i) {
            if (Wr(o, s, t[h], t[h + 1], e, n, r)) return !0;
          } else a += Yr(o, s, t[h], t[h + 1], n, r) || 0;

          o = t[h++], s = t[h++];
          break;

        case iy.C:
          if (i) {
            if (Gr(o, s, t[h++], t[h++], t[h++], t[h++], t[h], t[h + 1], e, n, r)) return !0;
          } else a += qr(o, s, t[h++], t[h++], t[h++], t[h++], t[h], t[h + 1], n, r) || 0;

          o = t[h++], s = t[h++];
          break;

        case iy.Q:
          if (i) {
            if (Hr(o, s, t[h++], t[h++], t[h], t[h + 1], e, n, r)) return !0;
          } else a += Kr(o, s, t[h++], t[h++], t[h], t[h + 1], n, r) || 0;

          o = t[h++], s = t[h++];
          break;

        case iy.A:
          var d = t[h++],
              f = t[h++],
              p = t[h++],
              g = t[h++],
              v = t[h++],
              m = t[h++];
          h += 1;

          var y = 1 - t[h++],
              x = Math.cos(v) * p + d,
              _ = Math.sin(v) * g + f;

          h > 1 ? a += Yr(o, s, x, _, n, r) : (l = x, u = _);
          var w = (n - d) * g / p + d;

          if (i) {
            if (Xr(d, f, g, v, v + m, y, e, w, r)) return !0;
          } else a += $r(d, f, g, v, v + m, y, w, r);

          o = Math.cos(v + m) * p + d, s = Math.sin(v + m) * g + f;
          break;

        case iy.R:
          l = o = t[h++], u = s = t[h++];

          var b = t[h++],
              S = t[h++],
              x = l + b,
              _ = u + S;

          if (i) {
            if (Wr(l, u, x, u, e, n, r) || Wr(x, u, x, _, e, n, r) || Wr(x, _, l, _, e, n, r) || Wr(l, _, l, u, e, n, r)) return !0;
          } else a += Yr(x, u, x, _, n, r), a += Yr(l, _, l, u, n, r);

          break;

        case iy.Z:
          if (i) {
            if (Wr(o, s, l, u, e, n, r)) return !0;
          } else a += Yr(o, s, l, u, n, r);

          o = l, s = u;
      }
    }

    return i || Ur(s, u) || (a += Yr(o, s, l, u, n, r) || 0), 0 !== a;
  }

  function Jr(t, e, i) {
    return Qr(t, 0, !1, e, i);
  }

  function ta(t, e, i, n) {
    return Qr(t, e, !0, i, n);
  }

  function ea(t) {
    Tn.call(this, t), this.path = null;
  }

  function ia(t, e, i, n, r, a, o, s, l, u, h) {
    var c = l * (yy / 180),
        d = my(c) * (t - i) / 2 + vy(c) * (e - n) / 2,
        f = -1 * vy(c) * (t - i) / 2 + my(c) * (e - n) / 2,
        p = d * d / (o * o) + f * f / (s * s);
    p > 1 && (o *= gy(p), s *= gy(p));

    var g = (r === a ? -1 : 1) * gy((o * o * s * s - o * o * f * f - s * s * d * d) / (o * o * f * f + s * s * d * d)) || 0,
        v = g * o * f / s,
        m = g * -s * d / o,
        y = (t + i) / 2 + my(c) * v - vy(c) * m,
        x = (e + n) / 2 + vy(c) * v + my(c) * m,
        _ = wy([1, 0], [(d - v) / o, (f - m) / s]),
        w = [(d - v) / o, (f - m) / s],
        b = [(-1 * d - v) / o, (-1 * f - m) / s],
        S = wy(w, b);

    _y(w, b) <= -1 && (S = yy), _y(w, b) >= 1 && (S = 0), 0 === a && S > 0 && (S -= 2 * yy), 1 === a && 0 > S && (S += 2 * yy), h.addData(u, y, x, o, s, _, S, c, a);
  }

  function na(t) {
    if (!t) return new Jm();

    for (var e, i = 0, n = 0, r = i, a = n, o = new Jm(), s = Jm.CMD, l = t.match(by), u = 0; u < l.length; u++) {
      for (var h, c = l[u], d = c.charAt(0), f = c.match(Sy) || [], p = f.length, g = 0; p > g; g++) f[g] = parseFloat(f[g]);

      for (var v = 0; p > v;) {
        var m,
            y,
            x,
            _,
            w,
            b,
            S,
            M = i,
            I = n;

        switch (d) {
          case "l":
            i += f[v++], n += f[v++], h = s.L, o.addData(h, i, n);
            break;

          case "L":
            i = f[v++], n = f[v++], h = s.L, o.addData(h, i, n);
            break;

          case "m":
            i += f[v++], n += f[v++], h = s.M, o.addData(h, i, n), r = i, a = n, d = "l";
            break;

          case "M":
            i = f[v++], n = f[v++], h = s.M, o.addData(h, i, n), r = i, a = n, d = "L";
            break;

          case "h":
            i += f[v++], h = s.L, o.addData(h, i, n);
            break;

          case "H":
            i = f[v++], h = s.L, o.addData(h, i, n);
            break;

          case "v":
            n += f[v++], h = s.L, o.addData(h, i, n);
            break;

          case "V":
            n = f[v++], h = s.L, o.addData(h, i, n);
            break;

          case "C":
            h = s.C, o.addData(h, f[v++], f[v++], f[v++], f[v++], f[v++], f[v++]), i = f[v - 2], n = f[v - 1];
            break;

          case "c":
            h = s.C, o.addData(h, f[v++] + i, f[v++] + n, f[v++] + i, f[v++] + n, f[v++] + i, f[v++] + n), i += f[v - 2], n += f[v - 1];
            break;

          case "S":
            m = i, y = n;
            var C = o.len(),
                T = o.data;
            e === s.C && (m += i - T[C - 4], y += n - T[C - 3]), h = s.C, M = f[v++], I = f[v++], i = f[v++], n = f[v++], o.addData(h, m, y, M, I, i, n);
            break;

          case "s":
            m = i, y = n;
            var C = o.len(),
                T = o.data;
            e === s.C && (m += i - T[C - 4], y += n - T[C - 3]), h = s.C, M = i + f[v++], I = n + f[v++], i += f[v++], n += f[v++], o.addData(h, m, y, M, I, i, n);
            break;

          case "Q":
            M = f[v++], I = f[v++], i = f[v++], n = f[v++], h = s.Q, o.addData(h, M, I, i, n);
            break;

          case "q":
            M = f[v++] + i, I = f[v++] + n, i += f[v++], n += f[v++], h = s.Q, o.addData(h, M, I, i, n);
            break;

          case "T":
            m = i, y = n;
            var C = o.len(),
                T = o.data;
            e === s.Q && (m += i - T[C - 4], y += n - T[C - 3]), i = f[v++], n = f[v++], h = s.Q, o.addData(h, m, y, i, n);
            break;

          case "t":
            m = i, y = n;
            var C = o.len(),
                T = o.data;
            e === s.Q && (m += i - T[C - 4], y += n - T[C - 3]), i += f[v++], n += f[v++], h = s.Q, o.addData(h, m, y, i, n);
            break;

          case "A":
            x = f[v++], _ = f[v++], w = f[v++], b = f[v++], S = f[v++], M = i, I = n, i = f[v++], n = f[v++], h = s.A, ia(M, I, i, n, b, S, x, _, w, h, o);
            break;

          case "a":
            x = f[v++], _ = f[v++], w = f[v++], b = f[v++], S = f[v++], M = i, I = n, i += f[v++], n += f[v++], h = s.A, ia(M, I, i, n, b, S, x, _, w, h, o);
        }
      }

      ("z" === d || "Z" === d) && (h = s.Z, o.addData(h), i = r, n = a), e = h;
    }

    return o.toStatic(), o;
  }

  function ra(t, e) {
    var i = na(t);
    return e = e || {}, e.buildPath = function (t) {
      if (t.setData) {
        t.setData(i.data);
        var e = t.getContext();
        e && t.rebuildPath(e);
      } else {
        var e = t;
        i.rebuildPath(e);
      }
    }, e.applyTransform = function (t) {
      py(i, t), this.dirty(!0);
    }, e;
  }

  function aa(t, e) {
    return new ea(ra(t, e));
  }

  function oa(t, e) {
    return ea.extend(ra(t, e));
  }

  function sa(t, e) {
    for (var i = [], n = t.length, r = 0; n > r; r++) {
      var a = t[r];
      a.path || a.createPathProxy(), a.__dirtyPath && a.buildPath(a.path, a.shape, !0), i.push(a.path);
    }

    var o = new ea(e);
    return o.createPathProxy(), o.buildPath = function (t) {
      t.appendPath(i);
      var e = t.getContext();
      e && t.rebuildPath(e);
    }, o;
  }

  function la(t, e, i, n, r, a, o) {
    var s = .5 * (i - t),
        l = .5 * (n - e);
    return (2 * (e - i) + s + l) * o + (-3 * (e - i) - 2 * s - l) * a + s * r + e;
  }

  function ua(t, e, i) {
    var n = e.points,
        r = e.smooth;

    if (n && n.length >= 2) {
      if (r && "spline" !== r) {
        var a = Py(n, r, i, e.smoothConstraint);
        t.moveTo(n[0][0], n[0][1]);

        for (var o = n.length, s = 0; (i ? o : o - 1) > s; s++) {
          var l = a[2 * s],
              u = a[2 * s + 1],
              h = n[(s + 1) % o];
          t.bezierCurveTo(l[0], l[1], u[0], u[1], h[0], h[1]);
        }
      } else {
        "spline" === r && (n = ky(n, i)), t.moveTo(n[0][0], n[0][1]);

        for (var s = 1, c = n.length; c > s; s++) t.lineTo(n[s][0], n[s][1]);
      }

      i && t.closePath();
    }
  }

  function ha(t, e, i) {
    if (e) {
      var n = e.x1,
          r = e.x2,
          a = e.y1,
          o = e.y2;
      t.x1 = n, t.x2 = r, t.y1 = a, t.y2 = o;
      var s = i && i.lineWidth;
      s && (zy(2 * n) === zy(2 * r) && (t.x1 = t.x2 = da(n, s, !0)), zy(2 * a) === zy(2 * o) && (t.y1 = t.y2 = da(a, s, !0)));
    }
  }

  function ca(t, e, i) {
    if (e) {
      var n = e.x,
          r = e.y,
          a = e.width,
          o = e.height;
      t.x = n, t.y = r, t.width = a, t.height = o;
      var s = i && i.lineWidth;
      s && (t.x = da(n, s, !0), t.y = da(r, s, !0), t.width = Math.max(da(n + a, s, !1) - t.x, 0 === a ? 0 : 1), t.height = Math.max(da(r + o, s, !1) - t.y, 0 === o ? 0 : 1));
    }
  }

  function da(t, e, i) {
    if (!e) return t;
    var n = zy(2 * t);
    return (n + zy(e)) % 2 === 0 ? n / 2 : (n + (i ? 1 : -1)) / 2;
  }

  function fa(t, e, i) {
    var n = t.cpx2,
        r = t.cpy2;
    return null === n || null === r ? [(i ? Ir : Mr)(t.x1, t.cpx1, t.cpx2, t.x2, e), (i ? Ir : Mr)(t.y1, t.cpy1, t.cpy2, t.y2, e)] : [(i ? Pr : kr)(t.x1, t.cpx1, t.x2, e), (i ? Pr : kr)(t.y1, t.cpy1, t.y2, e)];
  }

  function pa(t) {
    Tn.call(this, t), this._displayables = [], this._temporaryDisplayables = [], this._cursor = 0, this.notClear = !0;
  }

  function ga(t) {
    return ea.extend(t);
  }

  function va(t, e) {
    return oa(t, e);
  }

  function ma(t, e) {
    ix[t] = e;
  }

  function ya(t) {
    return ix.hasOwnProperty(t) ? ix[t] : void 0;
  }

  function xa(t, e, i, n) {
    var r = aa(t, e);
    return i && ("center" === n && (i = wa(i, r.getBoundingRect())), ba(r, i)), r;
  }

  function _a(t, e, i) {
    var n = new An({
      style: {
        image: t,
        x: e.x,
        y: e.y,
        width: e.width,
        height: e.height
      },
      onload: function onload(t) {
        if ("center" === i) {
          var r = {
            width: t.width,
            height: t.height
          };
          n.setStyle(wa(e, r));
        }
      }
    });
    return n;
  }

  function wa(t, e) {
    var i,
        n = e.width / e.height,
        r = t.height * n;
    r <= t.width ? i = t.height : (r = t.width, i = r / n);
    var a = t.x + t.width / 2,
        o = t.y + t.height / 2;
    return {
      x: a - r / 2,
      y: o - i / 2,
      width: r,
      height: i
    };
  }

  function ba(t, e) {
    if (t.applyTransform) {
      var i = t.getBoundingRect(),
          n = i.calculateTransform(e);
      t.applyTransform(n);
    }
  }

  function Sa(t) {
    return ha(t.shape, t.shape, t.style), t;
  }

  function Ma(t) {
    return ca(t.shape, t.shape, t.style), t;
  }

  function Ia(t) {
    return null != t && "none" !== t;
  }

  function Ca(t) {
    if ("string" != typeof t) return t;
    var e = ax.get(t);
    return e || (e = ni(t, -.1), 1e4 > ox && (ax.set(t, e), ox++)), e;
  }

  function Ta(t) {
    if (t.__hoverStlDirty) {
      t.__hoverStlDirty = !1;
      var e = t.__hoverStl;
      if (!e) return void (t.__cachedNormalStl = t.__cachedNormalZ2 = null);
      var i = t.__cachedNormalStl = {};
      t.__cachedNormalZ2 = t.z2;
      var n = t.style;

      for (var r in e) null != e[r] && (i[r] = n[r]);

      i.fill = n.fill, i.stroke = n.stroke;
    }
  }

  function Aa(t) {
    var e = t.__hoverStl;

    if (e && !t.__highlighted) {
      var i = t.__zr,
          n = t.useHoverLayer && i && "canvas" === i.painter.type;

      if (t.__highlighted = n ? "layer" : "plain", !(t.isGroup || !i && t.useHoverLayer)) {
        var r = t,
            a = t.style;
        n && (r = i.addHover(t), a = r.style), $a(a), n || Ta(r), a.extendFrom(e), Da(a, e, "fill"), Da(a, e, "stroke"), Ka(a), n || (t.dirty(!1), t.z2 += Ky);
      }
    }
  }

  function Da(t, e, i) {
    !Ia(e[i]) && Ia(t[i]) && (t[i] = Ca(t[i]));
  }

  function ka(t) {
    var e = t.__highlighted;
    if (e && (t.__highlighted = !1, !t.isGroup)) if ("layer" === e) t.__zr && t.__zr.removeHover(t);else {
      var i = t.style,
          n = t.__cachedNormalStl;
      n && ($a(i), t.setStyle(n), Ka(i));
      var r = t.__cachedNormalZ2;
      null != r && t.z2 - r === Ky && (t.z2 = r);
    }
  }

  function Pa(t, e, i) {
    var n,
        r = Jy,
        a = Jy;
    t.__highlighted && (r = Qy, n = !0), e(t, i), t.__highlighted && (a = Qy, n = !0), t.isGroup && t.traverse(function (t) {
      !t.isGroup && e(t, i);
    }), n && t.__highDownOnUpdate && t.__highDownOnUpdate(r, a);
  }

  function Oa(t, e) {
    e = t.__hoverStl = e !== !1 && (t.hoverStyle || e || {}), t.__hoverStlDirty = !0, t.__highlighted && (t.__cachedNormalStl = null, ka(t), Aa(t));
  }

  function La(t) {
    !Ra(this, t) && !this.__highByOuter && Pa(this, Aa);
  }

  function za(t) {
    !Ra(this, t) && !this.__highByOuter && Pa(this, ka);
  }

  function Ba(t) {
    this.__highByOuter |= 1 << (t || 0), Pa(this, Aa);
  }

  function Ea(t) {
    !(this.__highByOuter &= ~(1 << (t || 0))) && Pa(this, ka);
  }

  function Ra(t, e) {
    return t.__highDownSilentOnTouch && e.zrByTouch;
  }

  function Na(t, e) {
    Fa(t, !0), Pa(t, Oa, e);
  }

  function Fa(t, e) {
    var i = e === !1;

    if (t.__highDownSilentOnTouch = t.highDownSilentOnTouch, t.__highDownOnUpdate = t.highDownOnUpdate, !i || t.__highDownDispatcher) {
      var n = i ? "off" : "on";
      t[n]("mouseover", La)[n]("mouseout", za), t[n]("emphasis", Ba)[n]("normal", Ea), t.__highByOuter = t.__highByOuter || 0, t.__highDownDispatcher = !i;
    }
  }

  function Va(t) {
    return !(!t || !t.__highDownDispatcher);
  }

  function Wa(t) {
    var e = ex[t];
    return null == e && 32 >= tx && (e = ex[t] = tx++), e;
  }

  function Ga(t, e, i, n, r, a, o) {
    r = r || qy;
    var s,
        l = r.labelFetcher,
        u = r.labelDataIndex,
        h = r.labelDimIndex,
        c = i.getShallow("show"),
        d = n.getShallow("show");
    (c || d) && (l && (s = l.getFormattedLabel(u, "normal", null, h)), null == s && (s = w(r.defaultText) ? r.defaultText(u, r) : r.defaultText));
    var f = c ? s : null,
        p = d ? D(l ? l.getFormattedLabel(u, "emphasis", null, h) : null, s) : null;
    (null != f || null != p) && (Za(t, i, a, r), Za(e, n, o, r, !0)), t.text = f, e.text = p;
  }

  function Ha(t, e, i) {
    var n = t.style;
    e && ($a(n), t.setStyle(e), Ka(n)), n = t.__hoverStl, i && n && ($a(n), o(n, i), Ka(n));
  }

  function Za(t, e, i, n, r) {
    return Ya(t, e, n, r), i && o(t, i), t;
  }

  function Xa(t, e, i) {
    var n,
        r = {
      isRectText: !0
    };
    i === !1 ? n = !0 : r.autoColor = i, Ya(t, e, r, n);
  }

  function Ya(t, e, i, n) {
    if (i = i || qy, i.isRectText) {
      var r;
      i.getTextPosition ? r = i.getTextPosition(e, n) : (r = e.getShallow("position") || (n ? null : "inside"), "outside" === r && (r = "top")), t.textPosition = r, t.textOffset = e.getShallow("offset");
      var a = e.getShallow("rotate");
      null != a && (a *= Math.PI / 180), t.textRotation = a, t.textDistance = D(e.getShallow("distance"), n ? null : 5);
    }

    var o,
        s = e.ecModel,
        l = s && s.option.textStyle,
        u = Ua(e);

    if (u) {
      o = {};

      for (var h in u) if (u.hasOwnProperty(h)) {
        var c = e.getModel(["rich", h]);
        ja(o[h] = {}, c, l, i, n);
      }
    }

    return t.rich = o, ja(t, e, l, i, n, !0), i.forceRich && !i.textStyle && (i.textStyle = {}), t;
  }

  function Ua(t) {
    for (var e; t && t !== t.ecModel;) {
      var i = (t.option || qy).rich;

      if (i) {
        e = e || {};

        for (var n in i) i.hasOwnProperty(n) && (e[n] = 1);
      }

      t = t.parentModel;
    }

    return e;
  }

  function ja(t, e, i, n, r, a) {
    i = !r && i || qy, t.textFill = qa(e.getShallow("color"), n) || i.color, t.textStroke = qa(e.getShallow("textBorderColor"), n) || i.textBorderColor, t.textStrokeWidth = D(e.getShallow("textBorderWidth"), i.textBorderWidth), r || (a && (t.insideRollbackOpt = n, Ka(t)), null == t.textFill && (t.textFill = n.autoColor)), t.fontStyle = e.getShallow("fontStyle") || i.fontStyle, t.fontWeight = e.getShallow("fontWeight") || i.fontWeight, t.fontSize = e.getShallow("fontSize") || i.fontSize, t.fontFamily = e.getShallow("fontFamily") || i.fontFamily, t.textAlign = e.getShallow("align"), t.textVerticalAlign = e.getShallow("verticalAlign") || e.getShallow("baseline"), t.textLineHeight = e.getShallow("lineHeight"), t.textWidth = e.getShallow("width"), t.textHeight = e.getShallow("height"), t.textTag = e.getShallow("tag"), a && n.disableBox || (t.textBackgroundColor = qa(e.getShallow("backgroundColor"), n), t.textPadding = e.getShallow("padding"), t.textBorderColor = qa(e.getShallow("borderColor"), n), t.textBorderWidth = e.getShallow("borderWidth"), t.textBorderRadius = e.getShallow("borderRadius"), t.textBoxShadowColor = e.getShallow("shadowColor"), t.textBoxShadowBlur = e.getShallow("shadowBlur"), t.textBoxShadowOffsetX = e.getShallow("shadowOffsetX"), t.textBoxShadowOffsetY = e.getShallow("shadowOffsetY")), t.textShadowColor = e.getShallow("textShadowColor") || i.textShadowColor, t.textShadowBlur = e.getShallow("textShadowBlur") || i.textShadowBlur, t.textShadowOffsetX = e.getShallow("textShadowOffsetX") || i.textShadowOffsetX, t.textShadowOffsetY = e.getShallow("textShadowOffsetY") || i.textShadowOffsetY;
  }

  function qa(t, e) {
    return "auto" !== t ? t : e && e.autoColor ? e.autoColor : null;
  }

  function Ka(t) {
    var e,
        i = t.textPosition,
        n = t.insideRollbackOpt;

    if (n && null == t.textFill) {
      var r = n.autoColor,
          a = n.isRectText,
          o = n.useInsideStyle,
          s = o !== !1 && (o === !0 || a && i && "string" == typeof i && i.indexOf("inside") >= 0),
          l = !s && null != r;
      (s || l) && (e = {
        textFill: t.textFill,
        textStroke: t.textStroke,
        textStrokeWidth: t.textStrokeWidth
      }), s && (t.textFill = "#fff", null == t.textStroke && (t.textStroke = r, null == t.textStrokeWidth && (t.textStrokeWidth = 2))), l && (t.textFill = r);
    }

    t.insideRollback = e;
  }

  function $a(t) {
    var e = t.insideRollback;
    e && (t.textFill = e.textFill, t.textStroke = e.textStroke, t.textStrokeWidth = e.textStrokeWidth, t.insideRollback = null);
  }

  function Qa(t, e) {
    var i = e && e.getModel("textStyle");
    return z([t.fontStyle || i && i.getShallow("fontStyle") || "", t.fontWeight || i && i.getShallow("fontWeight") || "", (t.fontSize || i && i.getShallow("fontSize") || 12) + "px", t.fontFamily || i && i.getShallow("fontFamily") || "sans-serif"].join(" "));
  }

  function Ja(t, e, i, n, r, a) {
    "function" == typeof r && (a = r, r = null);
    var o = n && n.isAnimationEnabled();

    if (o) {
      var s = t ? "Update" : "",
          l = n.getShallow("animationDuration" + s),
          u = n.getShallow("animationEasing" + s),
          h = n.getShallow("animationDelay" + s);
      "function" == typeof h && (h = h(r, n.getAnimationDelayParams ? n.getAnimationDelayParams(e, r) : null)), "function" == typeof l && (l = l(r)), l > 0 ? e.animateTo(i, l, h || 0, u, a, !!a) : (e.stopAnimation(), e.attr(i), a && a());
    } else e.stopAnimation(), e.attr(i), a && a();
  }

  function to(t, e, i, n, r) {
    Ja(!0, t, e, i, n, r);
  }

  function eo(t, e, i, n, r) {
    Ja(!1, t, e, i, n, r);
  }

  function io(t, e) {
    for (var i = ze([]); t && t !== e;) Ee(i, t.getLocalTransform(), i), t = t.parent;

    return i;
  }

  function no(t, e, i) {
    return e && !d(e) && (e = zg.getLocalTransform(e)), i && (e = Ve([], e)), ae([], t, e);
  }

  function ro(t, e, i) {
    var n = 0 === e[4] || 0 === e[5] || 0 === e[0] ? 1 : Math.abs(2 * e[4] / e[0]),
        r = 0 === e[4] || 0 === e[5] || 0 === e[2] ? 1 : Math.abs(2 * e[4] / e[2]),
        a = ["left" === t ? -n : "right" === t ? n : 0, "top" === t ? -r : "bottom" === t ? r : 0];
    return a = no(a, e, i), Math.abs(a[0]) > Math.abs(a[1]) ? a[0] > 0 ? "right" : "left" : a[1] > 0 ? "bottom" : "top";
  }

  function ao(t, e, i) {
    function n(t) {
      var e = {};
      return t.traverse(function (t) {
        !t.isGroup && t.anid && (e[t.anid] = t);
      }), e;
    }

    function r(t) {
      var e = {
        position: H(t.position),
        rotation: t.rotation
      };
      return t.shape && (e.shape = o({}, t.shape)), e;
    }

    if (t && e) {
      var a = n(t);
      e.traverse(function (t) {
        if (!t.isGroup && t.anid) {
          var e = a[t.anid];

          if (e) {
            var n = r(t);
            t.attr(r(e)), to(t, n, i, t.dataIndex);
          }
        }
      });
    }
  }

  function oo(t, e) {
    return p(t, function (t) {
      var i = t[0];
      i = Uy(i, e.x), i = jy(i, e.x + e.width);
      var n = t[1];
      return n = Uy(n, e.y), n = jy(n, e.y + e.height), [i, n];
    });
  }

  function so(t, e) {
    var i = Uy(t.x, e.x),
        n = jy(t.x + t.width, e.x + e.width),
        r = Uy(t.y, e.y),
        a = jy(t.y + t.height, e.y + e.height);
    return n >= i && a >= r ? {
      x: i,
      y: r,
      width: n - i,
      height: a - r
    } : void 0;
  }

  function lo(t, e, i) {
    e = o({
      rectHover: !0
    }, e);
    var n = e.style = {
      strokeNoScale: !0
    };
    return i = i || {
      x: -1,
      y: -1,
      width: 2,
      height: 2
    }, t ? 0 === t.indexOf("image://") ? (n.image = t.slice(8), s(n, i), new An(e)) : xa(t.replace("path://", ""), e, i, "center") : void 0;
  }

  function uo(t, e, i, n, r) {
    for (var a = 0, o = r[r.length - 1]; a < r.length; a++) {
      var s = r[a];
      if (ho(t, e, i, n, s[0], s[1], o[0], o[1])) return !0;
      o = s;
    }
  }

  function ho(t, e, i, n, r, a, o, s) {
    var l = i - t,
        u = n - e,
        h = o - r,
        c = s - a,
        d = co(h, c, l, u);
    if (fo(d)) return !1;
    var f = t - r,
        p = e - a,
        g = co(f, p, l, u) / d;
    if (0 > g || g > 1) return !1;
    var v = co(f, p, h, c) / d;
    return 0 > v || v > 1 ? !1 : !0;
  }

  function co(t, e, i, n) {
    return t * n - i * e;
  }

  function fo(t) {
    return 1e-6 >= t && t >= -1e-6;
  }

  function po(t, e, i) {
    this.parentModel = e, this.ecModel = i, this.option = t;
  }

  function go(t, e, i) {
    for (var n = 0; n < e.length && (!e[n] || (t = t && "object" == _typeof2(t) ? t[e[n]] : null, null != t)); n++);

    return null == t && i && (t = i.get(e)), t;
  }

  function vo(t, e) {
    var i = fx(t).getParent;
    return i ? i.call(t, e) : t.parentModel;
  }

  function mo(t) {
    return [t || "", px++, Math.random().toFixed(5)].join("_");
  }

  function yo(t) {
    var e = {};
    return t.registerSubTypeDefaulter = function (t, i) {
      t = gr(t), e[t.main] = i;
    }, t.determineSubType = function (i, n) {
      var r = n.type;

      if (!r) {
        var a = gr(i).main;
        t.hasSubTypes(i) && e[a] && (r = e[a](n));
      }

      return r;
    }, t;
  }

  function xo(t, e) {
    function i(t) {
      var i = {},
          a = [];
      return f(t, function (o) {
        var s = n(i, o),
            l = s.originalDeps = e(o),
            h = r(l, t);
        s.entryCount = h.length, 0 === s.entryCount && a.push(o), f(h, function (t) {
          u(s.predecessor, t) < 0 && s.predecessor.push(t);
          var e = n(i, t);
          u(e.successor, t) < 0 && e.successor.push(o);
        });
      }), {
        graph: i,
        noEntryList: a
      };
    }

    function n(t, e) {
      return t[e] || (t[e] = {
        predecessor: [],
        successor: []
      }), t[e];
    }

    function r(t, e) {
      var i = [];
      return f(t, function (t) {
        u(e, t) >= 0 && i.push(t);
      }), i;
    }

    t.topologicalTravel = function (t, e, n, r) {
      function a(t) {
        l[t].entryCount--, 0 === l[t].entryCount && u.push(t);
      }

      function o(t) {
        h[t] = !0, a(t);
      }

      if (t.length) {
        var s = i(e),
            l = s.graph,
            u = s.noEntryList,
            h = {};

        for (f(t, function (t) {
          h[t] = !0;
        }); u.length;) {
          var c = u.pop(),
              d = l[c],
              p = !!h[c];
          p && (n.call(r, c, d.originalDeps.slice()), delete h[c]), f(d.successor, p ? o : a);
        }

        f(h, function () {
          throw new Error("Circle dependency may exists");
        });
      }
    };
  }

  function _o(t) {
    return t.replace(/^\s+|\s+$/g, "");
  }

  function wo(t, e, i, n) {
    var r = e[1] - e[0],
        a = i[1] - i[0];
    if (0 === r) return 0 === a ? i[0] : (i[0] + i[1]) / 2;
    if (n) {
      if (r > 0) {
        if (t <= e[0]) return i[0];
        if (t >= e[1]) return i[1];
      } else {
        if (t >= e[0]) return i[0];
        if (t <= e[1]) return i[1];
      }
    } else {
      if (t === e[0]) return i[0];
      if (t === e[1]) return i[1];
    }
    return (t - e[0]) / r * a + i[0];
  }

  function bo(t, e) {
    switch (t) {
      case "center":
      case "middle":
        t = "50%";
        break;

      case "left":
      case "top":
        t = "0%";
        break;

      case "right":
      case "bottom":
        t = "100%";
    }

    return "string" == typeof t ? _o(t).match(/%$/) ? parseFloat(t) / 100 * e : parseFloat(t) : null == t ? 0 / 0 : +t;
  }

  function So(t, e, i) {
    return null == e && (e = 10), e = Math.min(Math.max(0, e), 20), t = (+t).toFixed(e), i ? t : +t;
  }

  function Mo(t) {
    return t.sort(function (t, e) {
      return t - e;
    }), t;
  }

  function Io(t) {
    if (t = +t, isNaN(t)) return 0;

    for (var e = 1, i = 0; Math.round(t * e) / e !== t;) e *= 10, i++;

    return i;
  }

  function Co(t) {
    var e = t.toString(),
        i = e.indexOf("e");

    if (i > 0) {
      var n = +e.slice(i + 1);
      return 0 > n ? -n : 0;
    }

    var r = e.indexOf(".");
    return 0 > r ? 0 : e.length - 1 - r;
  }

  function To(t, e) {
    var i = Math.log,
        n = Math.LN10,
        r = Math.floor(i(t[1] - t[0]) / n),
        a = Math.round(i(Math.abs(e[1] - e[0])) / n),
        o = Math.min(Math.max(-r + a, 0), 20);
    return isFinite(o) ? o : 20;
  }

  function Ao(t, e, i) {
    if (!t[e]) return 0;
    var n = g(t, function (t, e) {
      return t + (isNaN(e) ? 0 : e);
    }, 0);
    if (0 === n) return 0;

    for (var r = Math.pow(10, i), a = p(t, function (t) {
      return (isNaN(t) ? 0 : t) / n * r * 100;
    }), o = 100 * r, s = p(a, function (t) {
      return Math.floor(t);
    }), l = g(s, function (t, e) {
      return t + e;
    }, 0), u = p(a, function (t, e) {
      return t - s[e];
    }); o > l;) {
      for (var h = Number.NEGATIVE_INFINITY, c = null, d = 0, f = u.length; f > d; ++d) u[d] > h && (h = u[d], c = d);

      ++s[c], u[c] = 0, ++l;
    }

    return s[e] / r;
  }

  function Do(t) {
    var e = 2 * Math.PI;
    return (t % e + e) % e;
  }

  function ko(t) {
    return t > -gx && gx > t;
  }

  function Po(t) {
    if (t instanceof Date) return t;

    if ("string" == typeof t) {
      var e = mx.exec(t);
      if (!e) return new Date(0 / 0);

      if (e[8]) {
        var i = +e[4] || 0;
        return "Z" !== e[8].toUpperCase() && (i -= e[8].slice(0, 3)), new Date(Date.UTC(+e[1], +(e[2] || 1) - 1, +e[3] || 1, i, +(e[5] || 0), +e[6] || 0, +e[7] || 0));
      }

      return new Date(+e[1], +(e[2] || 1) - 1, +e[3] || 1, +e[4] || 0, +(e[5] || 0), +e[6] || 0, +e[7] || 0);
    }

    return new Date(null == t ? 0 / 0 : Math.round(t));
  }

  function Oo(t) {
    return Math.pow(10, Lo(t));
  }

  function Lo(t) {
    if (0 === t) return 0;
    var e = Math.floor(Math.log(t) / Math.LN10);
    return t / Math.pow(10, e) >= 10 && e++, e;
  }

  function zo(t, e) {
    var i,
        n = Lo(t),
        r = Math.pow(10, n),
        a = t / r;
    return i = e ? 1.5 > a ? 1 : 2.5 > a ? 2 : 4 > a ? 3 : 7 > a ? 5 : 10 : 1 > a ? 1 : 2 > a ? 2 : 3 > a ? 3 : 5 > a ? 5 : 10, t = i * r, n >= -20 ? +t.toFixed(0 > n ? -n : 0) : t;
  }

  function Bo(t, e) {
    var i = (t.length - 1) * e + 1,
        n = Math.floor(i),
        r = +t[n - 1],
        a = i - n;
    return a ? r + a * (t[n] - r) : r;
  }

  function Eo(t) {
    function e(t, i, n) {
      return t.interval[n] < i.interval[n] || t.interval[n] === i.interval[n] && (t.close[n] - i.close[n] === (n ? -1 : 1) || !n && e(t, i, 1));
    }

    t.sort(function (t, i) {
      return e(t, i, 0) ? -1 : 1;
    });

    for (var i = -1 / 0, n = 1, r = 0; r < t.length;) {
      for (var a = t[r].interval, o = t[r].close, s = 0; 2 > s; s++) a[s] <= i && (a[s] = i, o[s] = s ? 1 : 1 - n), i = a[s], n = o[s];

      a[0] === a[1] && o[0] * o[1] !== 1 ? t.splice(r, 1) : r++;
    }

    return t;
  }

  function Ro(t) {
    return t - parseFloat(t) >= 0;
  }

  function No(t) {
    return isNaN(t) ? "-" : (t = (t + "").split("."), t[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, "$1,") + (t.length > 1 ? "." + t[1] : ""));
  }

  function Fo(t, e) {
    return t = (t || "").toLowerCase().replace(/-(.)/g, function (t, e) {
      return e.toUpperCase();
    }), e && t && (t = t.charAt(0).toUpperCase() + t.slice(1)), t;
  }

  function Vo(t) {
    return null == t ? "" : (t + "").replace(_x, function (t, e) {
      return bx[e];
    });
  }

  function Wo(t, e, i) {
    _(e) || (e = [e]);
    var n = e.length;
    if (!n) return "";

    for (var r = e[0].$vars || [], a = 0; a < r.length; a++) {
      var o = Sx[a];
      t = t.replace(Mx(o), Mx(o, 0));
    }

    for (var s = 0; n > s; s++) for (var l = 0; l < r.length; l++) {
      var u = e[s][r[l]];
      t = t.replace(Mx(Sx[l], s), i ? Vo(u) : u);
    }

    return t;
  }

  function Go(t, e, i) {
    return f(e, function (e, n) {
      t = t.replace("{" + n + "}", i ? Vo(e) : e);
    }), t;
  }

  function Ho(t, e) {
    t = b(t) ? {
      color: t,
      extraCssText: e
    } : t || {};
    var i = t.color,
        n = t.type,
        e = t.extraCssText,
        r = t.renderMode || "html",
        a = t.markerId || "X";
    return i ? "html" === r ? "subItem" === n ? '<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:' + Vo(i) + ";" + (e || "") + '"></span>' : '<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:' + Vo(i) + ";" + (e || "") + '"></span>' : {
      renderMode: r,
      content: "{marker" + a + "|}  ",
      style: {
        color: i
      }
    } : "";
  }

  function Zo(t, e) {
    return t += "", "0000".substr(0, e - t.length) + t;
  }

  function Xo(t, e, i) {
    ("week" === t || "month" === t || "quarter" === t || "half-year" === t || "year" === t) && (t = "MM-dd\nyyyy");
    var n = Po(e),
        r = i ? "UTC" : "",
        a = n["get" + r + "FullYear"](),
        o = n["get" + r + "Month"]() + 1,
        s = n["get" + r + "Date"](),
        l = n["get" + r + "Hours"](),
        u = n["get" + r + "Minutes"](),
        h = n["get" + r + "Seconds"](),
        c = n["get" + r + "Milliseconds"]();
    return t = t.replace("MM", Zo(o, 2)).replace("M", o).replace("yyyy", a).replace("yy", a % 100).replace("dd", Zo(s, 2)).replace("d", s).replace("hh", Zo(l, 2)).replace("h", l).replace("mm", Zo(u, 2)).replace("m", u).replace("ss", Zo(h, 2)).replace("s", h).replace("SSS", Zo(c, 3));
  }

  function Yo(t) {
    return t ? t.charAt(0).toUpperCase() + t.substr(1) : t;
  }

  function Uo(t) {
    return Xi(t.text, t.font, t.textAlign, t.textVerticalAlign, t.textPadding, t.textLineHeight, t.rich, t.truncate);
  }

  function jo(t, e, i, n, r, a, o, s) {
    return Xi(t, e, i, n, r, s, a, o);
  }

  function qo(t, e, i, n, r) {
    var a = 0,
        o = 0;
    null == n && (n = 1 / 0), null == r && (r = 1 / 0);
    var s = 0;
    e.eachChild(function (l, u) {
      var h,
          c,
          d = l.position,
          f = l.getBoundingRect(),
          p = e.childAt(u + 1),
          g = p && p.getBoundingRect();

      if ("horizontal" === t) {
        var v = f.width + (g ? -g.x + f.x : 0);
        h = a + v, h > n || l.newline ? (a = 0, h = v, o += s + i, s = f.height) : s = Math.max(s, f.height);
      } else {
        var m = f.height + (g ? -g.y + f.y : 0);
        c = o + m, c > r || l.newline ? (a += s + i, o = 0, c = m, s = f.width) : s = Math.max(s, f.width);
      }

      l.newline || (d[0] = a, d[1] = o, "horizontal" === t ? a = h + i : o = c + i);
    });
  }

  function Ko(t, e, i) {
    i = xx(i || 0);
    var n = e.width,
        r = e.height,
        a = bo(t.left, n),
        o = bo(t.top, r),
        s = bo(t.right, n),
        l = bo(t.bottom, r),
        u = bo(t.width, n),
        h = bo(t.height, r),
        c = i[2] + i[0],
        d = i[1] + i[3],
        f = t.aspect;

    switch (isNaN(u) && (u = n - s - d - a), isNaN(h) && (h = r - l - c - o), null != f && (isNaN(u) && isNaN(h) && (f > n / r ? u = .8 * n : h = .8 * r), isNaN(u) && (u = f * h), isNaN(h) && (h = u / f)), isNaN(a) && (a = n - s - u - d), isNaN(o) && (o = r - l - h - c), t.left || t.right) {
      case "center":
        a = n / 2 - u / 2 - i[3];
        break;

      case "right":
        a = n - u - d;
    }

    switch (t.top || t.bottom) {
      case "middle":
      case "center":
        o = r / 2 - h / 2 - i[0];
        break;

      case "bottom":
        o = r - h - c;
    }

    a = a || 0, o = o || 0, isNaN(u) && (u = n - d - a - (s || 0)), isNaN(h) && (h = r - c - o - (l || 0));
    var p = new Ci(a + i[3], o + i[0], u, h);
    return p.margin = i, p;
  }

  function $o(t, e, i) {
    function n(i, n) {
      var o = {},
          l = 0,
          u = {},
          h = 0,
          c = 2;
      if (Tx(i, function (e) {
        u[e] = t[e];
      }), Tx(i, function (t) {
        r(e, t) && (o[t] = u[t] = e[t]), a(o, t) && l++, a(u, t) && h++;
      }), s[n]) return a(e, i[1]) ? u[i[2]] = null : a(e, i[2]) && (u[i[1]] = null), u;

      if (h !== c && l) {
        if (l >= c) return o;

        for (var d = 0; d < i.length; d++) {
          var f = i[d];

          if (!r(o, f) && r(t, f)) {
            o[f] = t[f];
            break;
          }
        }

        return o;
      }

      return u;
    }

    function r(t, e) {
      return t.hasOwnProperty(e);
    }

    function a(t, e) {
      return null != t[e] && "auto" !== t[e];
    }

    function o(t, e, i) {
      Tx(t, function (t) {
        e[t] = i[t];
      });
    }

    !S(i) && (i = {});
    var s = i.ignoreSize;
    !_(s) && (s = [s, s]);
    var l = n(Dx[0], 0),
        u = n(Dx[1], 1);
    o(Dx[0], t, l), o(Dx[1], t, u);
  }

  function Qo(t) {
    return Jo({}, t);
  }

  function Jo(t, e) {
    return e && t && Tx(Ax, function (i) {
      e.hasOwnProperty(i) && (t[i] = e[i]);
    }), t;
  }

  function ts(t) {
    var e = [];
    return f(Lx.getClassesByMainType(t), function (t) {
      e = e.concat(t.prototype.dependencies || []);
    }), e = p(e, function (t) {
      return gr(t).main;
    }), "dataset" !== t && u(e, "dataset") <= 0 && e.unshift("dataset"), e;
  }

  function es(t, e) {
    for (var i = t.length, n = 0; i > n; n++) if (t[n].length > e) return t[n];

    return t[i - 1];
  }

  function is(t) {
    this.fromDataset = t.fromDataset, this.data = t.data || (t.sourceFormat === Wx ? {} : []), this.sourceFormat = t.sourceFormat || Gx, this.seriesLayoutBy = t.seriesLayoutBy || Zx, this.dimensionsDefine = t.dimensionsDefine, this.encodeDefine = t.encodeDefine && N(t.encodeDefine), this.startIndex = t.startIndex || 0, this.dimensionsDetectCount = t.dimensionsDetectCount;
  }

  function ns(t) {
    var e = t.option.source,
        i = Gx;
    if (I(e)) i = Hx;else if (_(e)) {
      0 === e.length && (i = Fx);

      for (var n = 0, r = e.length; r > n; n++) {
        var a = e[n];

        if (null != a) {
          if (_(a)) {
            i = Fx;
            break;
          }

          if (S(a)) {
            i = Vx;
            break;
          }
        }
      }
    } else if (S(e)) {
      for (var o in e) if (e.hasOwnProperty(o) && d(e[o])) {
        i = Wx;
        break;
      }
    } else if (null != e) throw new Error("Invalid data");
    Ux(t).sourceFormat = i;
  }

  function rs(t) {
    return Ux(t).source;
  }

  function as(t) {
    Ux(t).datasetMap = N();
  }

  function os(t) {
    var e = t.option,
        i = e.data,
        n = I(i) ? Hx : Nx,
        r = !1,
        a = e.seriesLayoutBy,
        o = e.sourceHeader,
        s = e.dimensions,
        l = ds(t);

    if (l) {
      var u = l.option;
      i = u.source, n = Ux(l).sourceFormat, r = !0, a = a || u.seriesLayoutBy, null == o && (o = u.sourceHeader), s = s || u.dimensions;
    }

    var h = ss(i, n, a, o, s);
    Ux(t).source = new is({
      data: i,
      fromDataset: r,
      seriesLayoutBy: a,
      sourceFormat: n,
      dimensionsDefine: h.dimensionsDefine,
      startIndex: h.startIndex,
      dimensionsDetectCount: h.dimensionsDetectCount,
      encodeDefine: e.encode
    });
  }

  function ss(t, e, i, n, r) {
    if (!t) return {
      dimensionsDefine: ls(r)
    };
    var a, o;
    if (e === Fx) "auto" === n || null == n ? us(function (t) {
      null != t && "-" !== t && (b(t) ? null == o && (o = 1) : o = 0);
    }, i, t, 10) : o = n ? 1 : 0, r || 1 !== o || (r = [], us(function (t, e) {
      r[e] = null != t ? t : "";
    }, i, t)), a = r ? r.length : i === Xx ? t.length : t[0] ? t[0].length : null;else if (e === Vx) r || (r = hs(t));else if (e === Wx) r || (r = [], f(t, function (t, e) {
      r.push(e);
    }));else if (e === Nx) {
      var s = ir(t[0]);
      a = _(s) && s.length || 1;
    }
    return {
      startIndex: o,
      dimensionsDefine: ls(r),
      dimensionsDetectCount: a
    };
  }

  function ls(t) {
    if (t) {
      var e = N();
      return p(t, function (t) {
        if (t = o({}, S(t) ? t : {
          name: t
        }), null == t.name) return t;
        t.name += "", null == t.displayName && (t.displayName = t.name);
        var i = e.get(t.name);
        return i ? t.name += "-" + i.count++ : e.set(t.name, {
          count: 1
        }), t;
      });
    }
  }

  function us(t, e, i, n) {
    if (null == n && (n = 1 / 0), e === Xx) for (var r = 0; r < i.length && n > r; r++) t(i[r] ? i[r][0] : null, r);else for (var a = i[0] || [], r = 0; r < a.length && n > r; r++) t(a[r], r);
  }

  function hs(t) {
    for (var e, i = 0; i < t.length && !(e = t[i++]););

    if (e) {
      var n = [];
      return f(e, function (t, e) {
        n.push(e);
      }), n;
    }
  }

  function cs(t, e, i) {
    function n(t, e, i) {
      for (var n = 0; i > n; n++) t.push(e + n);
    }

    function r(t) {
      var e = t.dimsDef;
      return e ? e.length : 1;
    }

    var a = {},
        o = ds(e);
    if (!o || !t) return a;
    var s,
        l,
        u = [],
        h = [],
        c = e.ecModel,
        d = Ux(c).datasetMap,
        p = o.uid + "_" + i.seriesLayoutBy;
    t = t.slice(), f(t, function (e, i) {
      !S(e) && (t[i] = {
        name: e
      }), "ordinal" === e.type && null == s && (s = i, l = r(t[i])), a[e.name] = [];
    });
    var g = d.get(p) || d.set(p, {
      categoryWayDim: l,
      valueWayDim: 0
    });
    return f(t, function (t, e) {
      var i = t.name,
          o = r(t);

      if (null == s) {
        var l = g.valueWayDim;
        n(a[i], l, o), n(h, l, o), g.valueWayDim += o;
      } else if (s === e) n(a[i], 0, o), n(u, 0, o);else {
        var l = g.categoryWayDim;
        n(a[i], l, o), n(h, l, o), g.categoryWayDim += o;
      }
    }), u.length && (a.itemName = u), h.length && (a.seriesName = h), a;
  }

  function ds(t) {
    var e = t.option,
        i = e.data;
    return i ? void 0 : t.ecModel.getComponent("dataset", e.datasetIndex || 0);
  }

  function fs(t, e) {
    return ps(t.data, t.sourceFormat, t.seriesLayoutBy, t.dimensionsDefine, t.startIndex, e);
  }

  function ps(t, e, i, n, r, a) {
    function o(t) {
      var e = b(t);
      return null != t && isFinite(t) && "" !== t ? e ? Yx.Might : Yx.Not : e && "-" !== t ? Yx.Must : void 0;
    }

    var s,
        l = 5;
    if (I(t)) return Yx.Not;
    var u, h;

    if (n) {
      var c = n[a];
      S(c) ? (u = c.name, h = c.type) : b(c) && (u = c);
    }

    if (null != h) return "ordinal" === h ? Yx.Must : Yx.Not;
    if (e === Fx) {
      if (i === Xx) {
        for (var d = t[a], f = 0; f < (d || []).length && l > f; f++) if (null != (s = o(d[r + f]))) return s;
      } else for (var f = 0; f < t.length && l > f; f++) {
        var p = t[r + f];
        if (p && null != (s = o(p[a]))) return s;
      }
    } else if (e === Vx) {
      if (!u) return Yx.Not;

      for (var f = 0; f < t.length && l > f; f++) {
        var g = t[f];
        if (g && null != (s = o(g[u]))) return s;
      }
    } else if (e === Wx) {
      if (!u) return Yx.Not;
      var d = t[u];
      if (!d || I(d)) return Yx.Not;

      for (var f = 0; f < d.length && l > f; f++) if (null != (s = o(d[f]))) return s;
    } else if (e === Nx) for (var f = 0; f < t.length && l > f; f++) {
      var g = t[f],
          v = ir(g);
      if (!_(v)) return Yx.Not;
      if (null != (s = o(v[a]))) return s;
    }
    return Yx.Not;
  }

  function gs(t, e) {
    if (e) {
      var i = e.seiresIndex,
          n = e.seriesId,
          r = e.seriesName;
      return null != i && t.componentIndex !== i || null != n && t.id !== n || null != r && t.name !== r;
    }
  }

  function vs(t, e) {
    var i = t.color && !t.colorLayer;
    f(e, function (e, a) {
      "colorLayer" === a && i || Lx.hasClass(a) || ("object" == _typeof2(e) ? t[a] = t[a] ? r(t[a], e, !1) : n(e) : null == t[a] && (t[a] = e));
    });
  }

  function ms(t) {
    t = t, this.option = {}, this.option[jx] = 1, this._componentsMap = N({
      series: []
    }), this._seriesIndices, this._seriesIndicesMap, vs(t, this._theme.option), r(t, Bx, !1), this.mergeOption(t);
  }

  function ys(t, e) {
    _(e) || (e = e ? [e] : []);
    var i = {};
    return f(e, function (e) {
      i[e] = (t.get(e) || []).slice();
    }), i;
  }

  function xs(t, e, i) {
    var n = e.type ? e.type : i ? i.subType : Lx.determineSubType(t, e);
    return n;
  }

  function _s(t, e) {
    t._seriesIndicesMap = N(t._seriesIndices = p(e, function (t) {
      return t.componentIndex;
    }) || []);
  }

  function ws(t, e) {
    return e.hasOwnProperty("subType") ? v(t, function (t) {
      return t.subType === e.subType;
    }) : t;
  }

  function bs(t) {
    f(Kx, function (e) {
      this[e] = y(t[e], t);
    }, this);
  }

  function Ss() {
    this._coordinateSystems = [];
  }

  function Ms(t) {
    this._api = t, this._timelineOptions = [], this._mediaList = [], this._mediaDefault, this._currentMediaIndices = [], this._optionBackup, this._newBaseOption;
  }

  function Is(t, e, i) {
    var n,
        r,
        a = [],
        o = [],
        s = t.timeline;

    if (t.baseOption && (r = t.baseOption), (s || t.options) && (r = r || {}, a = (t.options || []).slice()), t.media) {
      r = r || {};
      var l = t.media;
      Qx(l, function (t) {
        t && t.option && (t.query ? o.push(t) : n || (n = t));
      });
    }

    return r || (r = t), r.timeline || (r.timeline = s), Qx([r].concat(a).concat(p(o, function (t) {
      return t.option;
    })), function (t) {
      Qx(e, function (e) {
        e(t, i);
      });
    }), {
      baseOption: r,
      timelineOptions: a,
      mediaDefault: n,
      mediaList: o
    };
  }

  function Cs(t, e, i) {
    var n = {
      width: e,
      height: i,
      aspectratio: e / i
    },
        r = !0;
    return f(t, function (t, e) {
      var i = e.match(i_);

      if (i && i[1] && i[2]) {
        var a = i[1],
            o = i[2].toLowerCase();
        Ts(n[o], t, a) || (r = !1);
      }
    }), r;
  }

  function Ts(t, e, i) {
    return "min" === i ? t >= e : "max" === i ? e >= t : t === e;
  }

  function As(t, e) {
    return t.join(",") === e.join(",");
  }

  function Ds(t, e) {
    e = e || {}, Qx(e, function (e, i) {
      if (null != e) {
        var n = t[i];

        if (Lx.hasClass(i)) {
          e = tr(e), n = tr(n);
          var r = rr(n, e);
          t[i] = t_(r, function (t) {
            return t.option && t.exist ? e_(t.exist, t.option, !0) : t.exist || t.option;
          });
        } else t[i] = e_(n, e, !0);
      }
    });
  }

  function ks(t) {
    var e = t && t.itemStyle;
    if (e) for (var i = 0, n = a_.length; n > i; i++) {
      var a = a_[i],
          o = e.normal,
          s = e.emphasis;
      o && o[a] && (t[a] = t[a] || {}, t[a].normal ? r(t[a].normal, o[a]) : t[a].normal = o[a], o[a] = null), s && s[a] && (t[a] = t[a] || {}, t[a].emphasis ? r(t[a].emphasis, s[a]) : t[a].emphasis = s[a], s[a] = null);
    }
  }

  function Ps(t, e, i) {
    if (t && t[e] && (t[e].normal || t[e].emphasis)) {
      var n = t[e].normal,
          r = t[e].emphasis;
      n && (i ? (t[e].normal = t[e].emphasis = null, s(t[e], n)) : t[e] = n), r && (t.emphasis = t.emphasis || {}, t.emphasis[e] = r);
    }
  }

  function Os(t) {
    Ps(t, "itemStyle"), Ps(t, "lineStyle"), Ps(t, "areaStyle"), Ps(t, "label"), Ps(t, "labelLine"), Ps(t, "upperLabel"), Ps(t, "edgeLabel");
  }

  function Ls(t, e) {
    var i = r_(t) && t[e],
        n = r_(i) && i.textStyle;
    if (n) for (var r = 0, a = dm.length; a > r; r++) {
      var e = dm[r];
      n.hasOwnProperty(e) && (i[e] = n[e]);
    }
  }

  function zs(t) {
    t && (Os(t), Ls(t, "label"), t.emphasis && Ls(t.emphasis, "label"));
  }

  function Bs(t) {
    if (r_(t)) {
      ks(t), Os(t), Ls(t, "label"), Ls(t, "upperLabel"), Ls(t, "edgeLabel"), t.emphasis && (Ls(t.emphasis, "label"), Ls(t.emphasis, "upperLabel"), Ls(t.emphasis, "edgeLabel"));
      var e = t.markPoint;
      e && (ks(e), zs(e));
      var i = t.markLine;
      i && (ks(i), zs(i));
      var n = t.markArea;
      n && zs(n);
      var r = t.data;

      if ("graph" === t.type) {
        r = r || t.nodes;
        var a = t.links || t.edges;
        if (a && !I(a)) for (var o = 0; o < a.length; o++) zs(a[o]);
        f(t.categories, function (t) {
          Os(t);
        });
      }

      if (r && !I(r)) for (var o = 0; o < r.length; o++) zs(r[o]);
      var e = t.markPoint;
      if (e && e.data) for (var s = e.data, o = 0; o < s.length; o++) zs(s[o]);
      var i = t.markLine;
      if (i && i.data) for (var l = i.data, o = 0; o < l.length; o++) _(l[o]) ? (zs(l[o][0]), zs(l[o][1])) : zs(l[o]);
      "gauge" === t.type ? (Ls(t, "axisLabel"), Ls(t, "title"), Ls(t, "detail")) : "treemap" === t.type ? (Ps(t.breadcrumb, "itemStyle"), f(t.levels, function (t) {
        Os(t);
      })) : "tree" === t.type && Os(t.leaves);
    }
  }

  function Es(t) {
    return _(t) ? t : t ? [t] : [];
  }

  function Rs(t) {
    return (_(t) ? t[0] : t) || {};
  }

  function Ns(t, e) {
    e = e.split(",");

    for (var i = t, n = 0; n < e.length && (i = i && i[e[n]], null != i); n++);

    return i;
  }

  function Fs(t, e, i, n) {
    e = e.split(",");

    for (var r, a = t, o = 0; o < e.length - 1; o++) r = e[o], null == a[r] && (a[r] = {}), a = a[r];

    (n || null == a[e[o]]) && (a[e[o]] = i);
  }

  function Vs(t) {
    f(s_, function (e) {
      e[0] in t && !(e[1] in t) && (t[e[1]] = t[e[0]]);
    });
  }

  function Ws(t) {
    f(t, function (e, i) {
      var n = [],
          r = [0 / 0, 0 / 0],
          a = [e.stackResultDimension, e.stackedOverDimension],
          o = e.data,
          s = e.isStackedByIndex,
          l = o.map(a, function (a, l, u) {
        var h = o.get(e.stackedDimension, u);
        if (isNaN(h)) return r;
        var c, d;
        s ? d = o.getRawIndex(u) : c = o.get(e.stackedByDimension, u);

        for (var f = 0 / 0, p = i - 1; p >= 0; p--) {
          var g = t[p];

          if (s || (d = g.data.rawIndexOf(g.stackedByDimension, c)), d >= 0) {
            var v = g.data.getByRawIndex(g.stackResultDimension, d);

            if (h >= 0 && v > 0 || 0 >= h && 0 > v) {
              h += v, f = v;
              break;
            }
          }
        }

        return n[0] = h, n[1] = f, n;
      });
      o.hostModel.setData(l), e.data = l;
    });
  }

  function Gs(t, e) {
    is.isInstance(t) || (t = is.seriesDataToSource(t)), this._source = t;
    var i = this._data = t.data,
        n = t.sourceFormat;
    n === Hx && (this._offset = 0, this._dimSize = e, this._data = i);
    var r = d_[n === Fx ? n + "_" + t.seriesLayoutBy : n];
    o(this, r);
  }

  function Hs() {
    return this._data.length;
  }

  function Zs(t) {
    return this._data[t];
  }

  function Xs(t) {
    for (var e = 0; e < t.length; e++) this._data.push(t[e]);
  }

  function Ys(t, e, i) {
    return null != i ? t[i] : t;
  }

  function Us(t, e, i, n) {
    return js(t[n], this._dimensionInfos[e]);
  }

  function js(t, e) {
    var i = e && e.type;

    if ("ordinal" === i) {
      var n = e && e.ordinalMeta;
      return n ? n.parseAndCollect(t) : t;
    }

    return "time" === i && "number" != typeof t && null != t && "-" !== t && (t = +Po(t)), null == t || "" === t ? 0 / 0 : +t;
  }

  function qs(t, e, i) {
    if (t) {
      var n = t.getRawDataItem(e);

      if (null != n) {
        var r,
            a,
            o = t.getProvider().getSource().sourceFormat,
            s = t.getDimensionInfo(i);
        return s && (r = s.name, a = s.index), f_[o](n, e, a, r);
      }
    }
  }

  function Ks(t) {
    return new $s(t);
  }

  function $s(t) {
    t = t || {}, this._reset = t.reset, this._plan = t.plan, this._count = t.count, this._onDirty = t.onDirty, this._dirty = !0, this.context;
  }

  function Qs(t, e, i, n, r, a) {
    y_.reset(i, n, r, a), t._callingProgress = e, t._callingProgress({
      start: i,
      end: n,
      count: n - i,
      next: y_.next
    }, t.context);
  }

  function Js(t, e) {
    t._dueIndex = t._outputDueEnd = t._dueEnd = 0, t._settedOutputEnd = null;
    var i, n;
    !e && t._reset && (i = t._reset(t.context), i && i.progress && (n = i.forceFirstProgress, i = i.progress), _(i) && !i.length && (i = null)), t._progress = i, t._modBy = t._modDataCount = null;
    var r = t._downstream;
    return r && r.dirty(), n;
  }

  function tl(t) {
    var e = t.name;
    or(t) || (t.name = el(t) || e);
  }

  function el(t) {
    var e = t.getRawData(),
        i = e.mapDimension("seriesName", !0),
        n = [];
    return f(i, function (t) {
      var i = e.getDimensionInfo(t);
      i.displayName && n.push(i.displayName);
    }), n.join(" ");
  }

  function il(t) {
    return t.model.getRawData().count();
  }

  function nl(t) {
    var e = t.model;
    return e.setData(e.getRawData().cloneShallow()), rl;
  }

  function rl(t, e) {
    t.end > e.outputData.count() && e.model.getRawData().cloneShallow(e.outputData);
  }

  function al(t, e) {
    f(t.CHANGABLE_METHODS, function (i) {
      t.wrapMethod(i, x(ol, e));
    });
  }

  function ol(t) {
    var e = sl(t);
    e && e.setOutputEnd(this.count());
  }

  function sl(t) {
    var e = (t.ecModel || {}).scheduler,
        i = e && e.getPipeline(t.uid);

    if (i) {
      var n = i.currentTask;

      if (n) {
        var r = n.agentStubMap;
        r && (n = r.get(t.uid));
      }

      return n;
    }
  }

  function ll() {
    this.group = new uv(), this.uid = mo("viewChart"), this.renderTask = Ks({
      plan: cl,
      reset: dl
    }), this.renderTask.context = {
      view: this
    };
  }

  function ul(t, e, i) {
    if (t && (t.trigger(e, i), t.isGroup && !Va(t))) for (var n = 0, r = t.childCount(); r > n; n++) ul(t.childAt(n), e, i);
  }

  function hl(t, e, i) {
    var n = lr(t, e),
        r = e && null != e.highlightKey ? Wa(e.highlightKey) : null;
    null != n ? f(tr(n), function (e) {
      ul(t.getItemGraphicEl(e), i, r);
    }) : t.eachItemGraphicEl(function (t) {
      ul(t, i, r);
    });
  }

  function cl(t) {
    return I_(t.model);
  }

  function dl(t) {
    var e = t.model,
        i = t.ecModel,
        n = t.api,
        r = t.payload,
        a = e.pipelineContext.progressiveRender,
        o = t.view,
        s = r && M_(r).updateMethod,
        l = a ? "incrementalPrepareRender" : s && o[s] ? s : "render";
    return "render" !== l && o[l](e, i, n, r), T_[l];
  }

  function fl(t, e, i) {
    function n() {
      h = new Date().getTime(), c = null, t.apply(o, s || []);
    }

    var r,
        a,
        o,
        s,
        l,
        u = 0,
        h = 0,
        c = null;
    e = e || 0;

    var d = function d() {
      r = new Date().getTime(), o = this, s = arguments;
      var t = l || e,
          d = l || i;
      l = null, a = r - (d ? u : h) - t, clearTimeout(c), d ? c = setTimeout(n, t) : a >= 0 ? n() : c = setTimeout(n, -a), u = r;
    };

    return d.clear = function () {
      c && (clearTimeout(c), c = null);
    }, d.debounceNextCall = function (t) {
      l = t;
    }, d;
  }

  function pl(t, e, i, n) {
    var r = t[e];

    if (r) {
      var a = r[A_] || r,
          o = r[k_],
          s = r[D_];

      if (s !== i || o !== n) {
        if (null == i || !n) return t[e] = a;
        r = t[e] = fl(a, i, "debounce" === n), r[A_] = a, r[k_] = n, r[D_] = i;
      }

      return r;
    }
  }

  function gl(t, e) {
    var i = t[e];
    i && i[A_] && (t[e] = i[A_]);
  }

  function vl(t, e, i, n) {
    this.ecInstance = t, this.api = e, this.unfinished;
    var i = this._dataProcessorHandlers = i.slice(),
        n = this._visualHandlers = n.slice();
    this._allHandlers = i.concat(n), this._stageTaskMap = N();
  }

  function ml(t, e, i, n, r) {
    function a(t, e) {
      return t.setDirty && (!t.dirtyMap || t.dirtyMap.get(e.__pipeline.id));
    }

    r = r || {};
    var o;
    f(e, function (e) {
      if (!r.visualType || r.visualType === e.visualType) {
        var s = t._stageTaskMap.get(e.uid),
            l = s.seriesTaskMap,
            u = s.overallTask;

        if (u) {
          var h,
              c = u.agentStubMap;
          c.each(function (t) {
            a(r, t) && (t.dirty(), h = !0);
          }), h && u.dirty(), R_(u, n);
          var d = t.getPerformArgs(u, r.block);
          c.each(function (t) {
            t.perform(d);
          }), o |= u.perform(d);
        } else l && l.each(function (s) {
          a(r, s) && s.dirty();
          var l = t.getPerformArgs(s, r.block);
          l.skip = !e.performRawSeries && i.isSeriesFiltered(s.context.model), R_(s, n), o |= s.perform(l);
        });
      }
    }), t.unfinished |= o;
  }

  function yl(t, e, i, n, r) {
    function a(i) {
      var a = i.uid,
          s = o.get(a) || o.set(a, Ks({
        plan: Ml,
        reset: Il,
        count: Tl
      }));
      s.context = {
        model: i,
        ecModel: n,
        api: r,
        useClearVisual: e.isVisual && !e.isLayout,
        plan: e.plan,
        reset: e.reset,
        scheduler: t
      }, Al(t, i, s);
    }

    var o = i.seriesTaskMap || (i.seriesTaskMap = N()),
        s = e.seriesType,
        l = e.getTargetSeries;
    e.createOnAllSeries ? n.eachRawSeries(a) : s ? n.eachRawSeriesByType(s, a) : l && l(n, r).each(a);
    var u = t._pipelineMap;
    o.each(function (t, e) {
      u.get(e) || (t.dispose(), o.removeKey(e));
    });
  }

  function xl(t, e, i, n, r) {
    function a(e) {
      var i = e.uid,
          n = s.get(i);
      n || (n = s.set(i, Ks({
        reset: wl,
        onDirty: Sl
      })), o.dirty()), n.context = {
        model: e,
        overallProgress: h,
        modifyOutputEnd: c
      }, n.agent = o, n.__block = h, Al(t, e, n);
    }

    var o = i.overallTask = i.overallTask || Ks({
      reset: _l
    });
    o.context = {
      ecModel: n,
      api: r,
      overallReset: e.overallReset,
      scheduler: t
    };
    var s = o.agentStubMap = o.agentStubMap || N(),
        l = e.seriesType,
        u = e.getTargetSeries,
        h = !0,
        c = e.modifyOutputEnd;
    l ? n.eachRawSeriesByType(l, a) : u ? u(n, r).each(a) : (h = !1, f(n.getSeries(), a));
    var d = t._pipelineMap;
    s.each(function (t, e) {
      d.get(e) || (t.dispose(), o.dirty(), s.removeKey(e));
    });
  }

  function _l(t) {
    t.overallReset(t.ecModel, t.api, t.payload);
  }

  function wl(t) {
    return t.overallProgress && bl;
  }

  function bl() {
    this.agent.dirty(), this.getDownstream().dirty();
  }

  function Sl() {
    this.agent && this.agent.dirty();
  }

  function Ml(t) {
    return t.plan && t.plan(t.model, t.ecModel, t.api, t.payload);
  }

  function Il(t) {
    t.useClearVisual && t.data.clearAllVisual();
    var e = t.resetDefines = tr(t.reset(t.model, t.ecModel, t.api, t.payload));
    return e.length > 1 ? p(e, function (t, e) {
      return Cl(e);
    }) : N_;
  }

  function Cl(t) {
    return function (e, i) {
      var n = i.data,
          r = i.resetDefines[t];
      if (r && r.dataEach) for (var a = e.start; a < e.end; a++) r.dataEach(n, a);else r && r.progress && r.progress(e, n);
    };
  }

  function Tl(t) {
    return t.data.count();
  }

  function Al(t, e, i) {
    var n = e.uid,
        r = t._pipelineMap.get(n);

    !r.head && (r.head = i), r.tail && r.tail.pipe(i), r.tail = i, i.__idxInPipeline = r.count++, i.__pipeline = r;
  }

  function Dl(t) {
    F_ = null;

    try {
      t(V_, W_);
    } catch (e) {}

    return F_;
  }

  function kl(t, e) {
    for (var i in e.prototype) t[i] = V;
  }

  function Pl(t) {
    if (b(t)) {
      var e = new DOMParser();
      t = e.parseFromString(t, "text/xml");
    }

    for (9 === t.nodeType && (t = t.firstChild); "svg" !== t.nodeName.toLowerCase() || 1 !== t.nodeType;) t = t.nextSibling;

    return t;
  }

  function Ol() {
    this._defs = {}, this._root = null, this._isDefine = !1, this._isText = !1;
  }

  function Ll(t, e) {
    for (var i = t.firstChild; i;) {
      if (1 === i.nodeType) {
        var n = i.getAttribute("offset");
        n = n.indexOf("%") > 0 ? parseInt(n, 10) / 100 : n ? parseFloat(n) : 0;
        var r = i.getAttribute("stop-color") || "#000000";
        e.addColorStop(n, r);
      }

      i = i.nextSibling;
    }
  }

  function zl(t, e) {
    t && t.__inheritedStyle && (e.__inheritedStyle || (e.__inheritedStyle = {}), s(e.__inheritedStyle, t.__inheritedStyle));
  }

  function Bl(t) {
    for (var e = z(t).split(q_), i = [], n = 0; n < e.length; n += 2) {
      var r = parseFloat(e[n]),
          a = parseFloat(e[n + 1]);
      i.push([r, a]);
    }

    return i;
  }

  function El(t, e, i, n) {
    var r = e.__inheritedStyle || {},
        a = "text" === e.type;
    if (1 === t.nodeType && (Nl(t, e), o(r, Fl(t)), !n)) for (var s in Q_) if (Q_.hasOwnProperty(s)) {
      var l = t.getAttribute(s);
      null != l && (r[Q_[s]] = l);
    }
    var u = a ? "textFill" : "fill",
        h = a ? "textStroke" : "stroke";
    e.style = e.style || new yv();
    var c = e.style;
    null != r.fill && c.set(u, Rl(r.fill, i)), null != r.stroke && c.set(h, Rl(r.stroke, i)), f(["lineWidth", "opacity", "fillOpacity", "strokeOpacity", "miterLimit", "fontSize"], function (t) {
      var e = "lineWidth" === t && a ? "textStrokeWidth" : t;
      null != r[t] && c.set(e, parseFloat(r[t]));
    }), r.textBaseline && "auto" !== r.textBaseline || (r.textBaseline = "alphabetic"), "alphabetic" === r.textBaseline && (r.textBaseline = "bottom"), "start" === r.textAlign && (r.textAlign = "left"), "end" === r.textAlign && (r.textAlign = "right"), f(["lineDashOffset", "lineCap", "lineJoin", "fontWeight", "fontFamily", "fontStyle", "textAlign", "textBaseline"], function (t) {
      null != r[t] && c.set(t, r[t]);
    }), r.lineDash && (e.style.lineDash = z(r.lineDash).split(q_)), c[h] && "none" !== c[h] && (e[h] = !0), e.__inheritedStyle = r;
  }

  function Rl(t, e) {
    var i = e && t && t.match(J_);

    if (i) {
      var n = z(i[1]),
          r = e[n];
      return r;
    }

    return t;
  }

  function Nl(t, e) {
    var i = t.getAttribute("transform");

    if (i) {
      i = i.replace(/,/g, " ");
      var n = null,
          r = [];
      i.replace(tw, function (t, e, i) {
        r.push(e, i);
      });

      for (var a = r.length - 1; a > 0; a -= 2) {
        var o = r[a],
            s = r[a - 1];

        switch (n = n || Le(), s) {
          case "translate":
            o = z(o).split(q_), Re(n, n, [parseFloat(o[0]), parseFloat(o[1] || 0)]);
            break;

          case "scale":
            o = z(o).split(q_), Fe(n, n, [parseFloat(o[0]), parseFloat(o[1] || o[0])]);
            break;

          case "rotate":
            o = z(o).split(q_), Ne(n, n, parseFloat(o[0]));
            break;

          case "skew":
            o = z(o).split(q_), console.warn("Skew transform is not supported yet");
            break;

          case "matrix":
            var o = z(o).split(q_);
            n[0] = parseFloat(o[0]), n[1] = parseFloat(o[1]), n[2] = parseFloat(o[2]), n[3] = parseFloat(o[3]), n[4] = parseFloat(o[4]), n[5] = parseFloat(o[5]);
        }
      }

      e.setLocalTransform(n);
    }
  }

  function Fl(t) {
    var e = t.getAttribute("style"),
        i = {};
    if (!e) return i;
    var n = {};
    ew.lastIndex = 0;

    for (var r; null != (r = ew.exec(e));) n[r[1]] = r[2];

    for (var a in Q_) Q_.hasOwnProperty(a) && null != n[a] && (i[Q_[a]] = n[a]);

    return i;
  }

  function Vl(t, e, i) {
    var n = e / t.width,
        r = i / t.height,
        a = Math.min(n, r),
        o = [a, a],
        s = [-(t.x + t.width / 2) * a + e / 2, -(t.y + t.height / 2) * a + i / 2];
    return {
      scale: o,
      position: s
    };
  }

  function Wl(t, e) {
    return function (i, n, r) {
      (e || !this._disposed) && (i = i && i.toLowerCase(), mg.prototype[t].call(this, i, n, r));
    };
  }

  function Gl() {
    mg.call(this);
  }

  function Hl(t, e, i) {
    function r(t, e) {
      return t.__prio - e.__prio;
    }

    i = i || {}, "string" == typeof e && (e = Rw[e]), this.id, this.group, this._dom = t;
    var a = "canvas",
        o = this._zr = qn(t, {
      renderer: i.renderer || a,
      devicePixelRatio: i.devicePixelRatio,
      width: i.width,
      height: i.height
    });
    this._throttledZrFlush = fl(y(o.flush, o), 17);
    var e = n(e);
    e && u_(e, !0), this._theme = e, this._chartsViews = [], this._chartsMap = {}, this._componentsViews = [], this._componentsMap = {}, this._coordSysMgr = new Ss();
    var s = this._api = su(this);
    zi(Ew, r), zi(Lw, r), this._scheduler = new vl(this, s, Lw, Ew), mg.call(this, this._ecEventProcessor = new lu()), this._messageCenter = new Gl(), this._initEvents(), this.resize = y(this.resize, this), this._pendingActions = [], o.animation.on("frame", this._onframe, this), $l(o, this), B(this);
  }

  function Zl(t, e, i) {
    if (!this._disposed) {
      var n,
          r = this._model,
          a = this._coordSysMgr.getCoordinateSystems();

      e = hr(r, e);

      for (var o = 0; o < a.length; o++) {
        var s = a[o];
        if (s[t] && null != (n = s[t](r, e, i))) return n;
      }
    }
  }

  function Xl(t) {
    var e = t._model,
        i = t._scheduler;
    i.restorePipelines(e), i.prepareStageTasks(), Ql(t, "component", e, i), Ql(t, "chart", e, i), i.plan();
  }

  function Yl(t, e, i, n, r) {
    function a(n) {
      n && n.__alive && n[e] && n[e](n.__model, o, t._api, i);
    }

    var o = t._model;
    if (!n) return void ow(t._componentsViews.concat(t._chartsViews), a);
    var s = {};
    s[n + "Id"] = i[n + "Id"], s[n + "Index"] = i[n + "Index"], s[n + "Name"] = i[n + "Name"];
    var l = {
      mainType: n,
      query: s
    };
    r && (l.subType = r);
    var u = i.excludeSeriesId;
    null != u && (u = N(tr(u))), o && o.eachComponent(l, function (e) {
      u && null != u.get(e.id) || a(t["series" === n ? "_chartsMap" : "_componentsMap"][e.__viewId]);
    }, t);
  }

  function Ul(t, e) {
    var i = t._chartsMap,
        n = t._scheduler;
    e.eachSeries(function (t) {
      n.updateStreamModes(t, i[t.__viewId]);
    });
  }

  function jl(t, e) {
    var i = t.type,
        n = t.escapeConnect,
        r = Pw[i],
        a = r.actionInfo,
        l = (a.update || "update").split(":"),
        u = l.pop();
    l = null != l[0] && uw(l[0]), this[Iw] = !0;
    var h = [t],
        c = !1;
    t.batch && (c = !0, h = p(t.batch, function (e) {
      return e = s(o({}, e), t), e.batch = null, e;
    }));
    var d,
        f = [],
        g = "highlight" === i || "downplay" === i;
    ow(h, function (t) {
      d = r.action(t, this._model, this._api), d = d || o({}, t), d.type = a.event || d.type, f.push(d), g ? Yl(this, u, t, "series") : l && Yl(this, u, t, l.main, l.sub);
    }, this), "none" === u || g || l || (this[Cw] ? (Xl(this), Dw.update.call(this, t), this[Cw] = !1) : Dw[u].call(this, t)), d = c ? {
      type: a.event || i,
      escapeConnect: n,
      batch: f
    } : f[0], this[Iw] = !1, !e && this._messageCenter.trigger(d.type, d);
  }

  function ql(t) {
    for (var e = this._pendingActions; e.length;) {
      var i = e.shift();
      jl.call(this, i, t);
    }
  }

  function Kl(t) {
    !t && this.trigger("updated");
  }

  function $l(t, e) {
    t.on("rendered", function () {
      e.trigger("rendered"), !t.animation.isFinished() || e[Cw] || e._scheduler.unfinished || e._pendingActions.length || e.trigger("finished");
    });
  }

  function Ql(t, e, i, n) {
    function r(t) {
      var e = "_ec_" + t.id + "_" + t.type,
          r = s[e];

      if (!r) {
        var h = uw(t.type),
            c = a ? w_.getClass(h.main, h.sub) : ll.getClass(h.sub);
        r = new c(), r.init(i, u), s[e] = r, o.push(r), l.add(r.group);
      }

      t.__viewId = r.__id = e, r.__alive = !0, r.__model = t, r.group.__ecComponentInfo = {
        mainType: t.mainType,
        index: t.componentIndex
      }, !a && n.prepareView(r, t, i, u);
    }

    for (var a = "component" === e, o = a ? t._componentsViews : t._chartsViews, s = a ? t._componentsMap : t._chartsMap, l = t._zr, u = t._api, h = 0; h < o.length; h++) o[h].__alive = !1;

    a ? i.eachComponent(function (t, e) {
      "series" !== t && r(e);
    }) : i.eachSeries(r);

    for (var h = 0; h < o.length;) {
      var c = o[h];
      c.__alive ? h++ : (!a && c.renderTask.dispose(), l.remove(c.group), c.dispose(i, u), o.splice(h, 1), delete s[c.__id], c.__id = c.group.__ecComponentInfo = null);
    }
  }

  function Jl(t) {
    t.clearColorPalette(), t.eachSeries(function (t) {
      t.clearColorPalette();
    });
  }

  function tu(t, e, i, n) {
    eu(t, e, i, n), ow(t._chartsViews, function (t) {
      t.__alive = !1;
    }), iu(t, e, i, n), ow(t._chartsViews, function (t) {
      t.__alive || t.remove(e, i);
    });
  }

  function eu(t, e, i, n, r) {
    ow(r || t._componentsViews, function (t) {
      var r = t.__model;
      t.render(r, e, i, n), ou(r, t);
    });
  }

  function iu(t, e, i, n, r) {
    var a,
        o = t._scheduler;
    e.eachSeries(function (e) {
      var i = t._chartsMap[e.__viewId];
      i.__alive = !0;
      var s = i.renderTask;
      o.updatePayload(s, n), r && r.get(e.uid) && s.dirty(), a |= s.perform(o.getPerformArgs(s)), i.group.silent = !!e.get("silent"), ou(e, i), au(e, i);
    }), o.unfinished |= a, ru(t, e), L_(t._zr.dom, e);
  }

  function nu(t, e) {
    ow(Bw, function (i) {
      i(t, e);
    });
  }

  function ru(t, e) {
    var i = t._zr,
        n = i.storage,
        r = 0;
    n.traverse(function () {
      r++;
    }), r > e.get("hoverLayerThreshold") && !qp.node && e.eachSeries(function (e) {
      if (!e.preventUsingHoverLayer) {
        var i = t._chartsMap[e.__viewId];
        i.__alive && i.group.traverse(function (t) {
          t.useHoverLayer = !0;
        });
      }
    });
  }

  function au(t, e) {
    var i = t.get("blendMode") || null;
    e.group.traverse(function (t) {
      t.isGroup || t.style.blend !== i && t.setStyle("blend", i), t.eachPendingDisplayable && t.eachPendingDisplayable(function (t) {
        t.setStyle("blend", i);
      });
    });
  }

  function ou(t, e) {
    var i = t.get("z"),
        n = t.get("zlevel");
    e.group.traverse(function (t) {
      "group" !== t.type && (null != i && (t.z = i), null != n && (t.zlevel = n));
    });
  }

  function su(t) {
    var e = t._coordSysMgr;
    return o(new bs(t), {
      getCoordinateSystems: y(e.getCoordinateSystems, e),
      getComponentByElement: function getComponentByElement(e) {
        for (; e;) {
          var i = e.__ecComponentInfo;
          if (null != i) return t._model.getComponent(i.mainType, i.index);
          e = e.parent;
        }
      }
    });
  }

  function lu() {
    this.eventInfo;
  }

  function uu(t) {
    function e(t, e) {
      for (var i = 0; i < t.length; i++) {
        var n = t[i];
        n[a] = e;
      }
    }

    var i = 0,
        n = 1,
        r = 2,
        a = "__connectUpdateStatus";
    ow(Ow, function (o, s) {
      t._messageCenter.on(s, function (o) {
        if (Vw[t.group] && t[a] !== i) {
          if (o && o.escapeConnect) return;
          var s = t.makeActionFromEvent(o),
              l = [];
          ow(Fw, function (e) {
            e !== t && e.group === t.group && l.push(e);
          }), e(l, i), ow(l, function (t) {
            t[a] !== n && t.dispatchAction(s);
          }), e(l, r);
        }
      });
    });
  }

  function hu(t, e, i) {
    var n = pu(t);
    if (n) return n;
    var r = new Hl(t, e, i);
    return r.id = "ec_" + Ww++, Fw[r.id] = r, dr(t, Hw, r.id), uu(r), r;
  }

  function cu(t) {
    if (_(t)) {
      var e = t;
      t = null, ow(e, function (e) {
        null != e.group && (t = e.group);
      }), t = t || "g_" + Gw++, ow(e, function (e) {
        e.group = t;
      });
    }

    return Vw[t] = !0, t;
  }

  function du(t) {
    Vw[t] = !1;
  }

  function fu(t) {
    "string" == typeof t ? t = Fw[t] : t instanceof Hl || (t = pu(t)), t instanceof Hl && !t.isDisposed() && t.dispose();
  }

  function pu(t) {
    return Fw[fr(t, Hw)];
  }

  function gu(t) {
    return Fw[t];
  }

  function vu(t, e) {
    Rw[t] = e;
  }

  function mu(t) {
    zw.push(t);
  }

  function yu(t, e) {
    Iu(Lw, t, e, fw);
  }

  function xu(t) {
    Bw.push(t);
  }

  function _u(t, e, i) {
    "function" == typeof e && (i = e, e = "");
    var n = lw(t) ? t.type : [t, t = {
      event: e
    }][0];
    t.event = (t.event || n).toLowerCase(), e = t.event, aw(Tw.test(n) && Tw.test(e)), Pw[n] || (Pw[n] = {
      action: i,
      actionInfo: t
    }), Ow[e] = n;
  }

  function wu(t, e) {
    Ss.register(t, e);
  }

  function bu(t) {
    var e = Ss.get(t);
    return e ? e.getDimensionsInfo ? e.getDimensionsInfo() : e.dimensions.slice() : void 0;
  }

  function Su(t, e) {
    Iu(Ew, t, e, mw, "layout");
  }

  function Mu(t, e) {
    Iu(Ew, t, e, _w, "visual");
  }

  function Iu(t, e, i, n, r) {
    (sw(e) || lw(e)) && (i = e, e = n);
    var a = vl.wrapStageHandler(i, r);
    return a.__prio = e, a.__raw = i, t.push(a), a;
  }

  function Cu(t, e) {
    Nw[t] = e;
  }

  function Tu(t) {
    return Lx.extend(t);
  }

  function Au(t) {
    return w_.extend(t);
  }

  function Du(t) {
    return __.extend(t);
  }

  function ku(t) {
    return ll.extend(t);
  }

  function Pu(t) {
    i("createCanvas", t);
  }

  function Ou(t, e, i) {
    nw.registerMap(t, e, i);
  }

  function Lu(t) {
    var e = nw.retrieveMap(t);
    return e && e[0] && {
      geoJson: e[0].geoJSON,
      specialAreas: e[0].specialAreas
    };
  }

  function zu(t) {
    return t;
  }

  function Bu(t, e, i, n, r) {
    this._old = t, this._new = e, this._oldKeyGetter = i || zu, this._newKeyGetter = n || zu, this.context = r;
  }

  function Eu(t, e, i, n, r) {
    for (var a = 0; a < t.length; a++) {
      var o = "_ec_" + r[n](t[a], a),
          s = e[o];
      null == s ? (i.push(o), e[o] = a) : (s.length || (e[o] = s = [s]), s.push(a));
    }
  }

  function Ru(t) {
    var e = {},
        i = e.encode = {},
        n = N(),
        r = [],
        a = [],
        o = e.userOutput = {
      dimensionNames: t.dimensions.slice(),
      encode: {}
    };
    f(t.dimensions, function (e) {
      var s = t.getDimensionInfo(e),
          l = s.coordDim;

      if (l) {
        var u = s.coordDimIndex;
        Nu(i, l)[u] = e, s.isExtraCoord || (n.set(l, 1), Vu(s.type) && (r[0] = e), Nu(o.encode, l)[u] = s.index), s.defaultTooltip && a.push(e);
      }

      Yw.each(function (t, e) {
        var n = Nu(i, e),
            r = s.otherDims[e];
        null != r && r !== !1 && (n[r] = s.name);
      });
    });
    var s = [],
        l = {};
    n.each(function (t, e) {
      var n = i[e];
      l[e] = n[0], s = s.concat(n);
    }), e.dataDimsOnCoord = s, e.encodeFirstDimNotExtra = l;
    var u = i.label;
    u && u.length && (r = u.slice());
    var h = i.tooltip;
    return h && h.length ? a = h.slice() : a.length || (a = r.slice()), i.defaultedLabel = r, i.defaultedTooltip = a, e;
  }

  function Nu(t, e) {
    return t.hasOwnProperty(e) || (t[e] = []), t[e];
  }

  function Fu(t) {
    return "category" === t ? "ordinal" : "time" === t ? "time" : "float";
  }

  function Vu(t) {
    return !("ordinal" === t || "time" === t);
  }

  function Wu(t) {
    null != t && o(this, t), this.otherDims = {};
  }

  function Gu(t) {
    return t._rawCount > 65535 ? Qw : tb;
  }

  function Hu(t) {
    var e = t.constructor;
    return e === Array ? t.slice() : new e(t);
  }

  function Zu(t, e) {
    f(eb.concat(e.__wrappedMethods || []), function (i) {
      e.hasOwnProperty(i) && (t[i] = e[i]);
    }), t.__wrappedMethods = e.__wrappedMethods, f(ib, function (i) {
      t[i] = n(e[i]);
    }), t._calculationInfo = o(e._calculationInfo);
  }

  function Xu(t, e, i, n, r) {
    var a = $w[e.type],
        o = n - 1,
        s = e.name,
        l = t[s][o];

    if (l && l.length < i) {
      for (var u = new a(Math.min(r - o * i, i)), h = 0; h < l.length; h++) u[h] = l[h];

      t[s][o] = u;
    }

    for (var c = n * i; r > c; c += i) t[s].push(new a(Math.min(r - c, i)));
  }

  function Yu(t) {
    var e = t._invertedIndicesMap;
    f(e, function (i, n) {
      var r = t._dimensionInfos[n],
          a = r.ordinalMeta;

      if (a) {
        i = e[n] = new Jw(a.categories.length);

        for (var o = 0; o < i.length; o++) i[o] = qw;

        for (var o = 0; o < t._count; o++) i[t.get(n, o)] = o;
      }
    });
  }

  function Uu(t, e, i) {
    var n;

    if (null != e) {
      var r = t._chunkSize,
          a = Math.floor(i / r),
          o = i % r,
          s = t.dimensions[e],
          l = t._storage[s][a];

      if (l) {
        n = l[o];
        var u = t._dimensionInfos[s].ordinalMeta;
        u && u.categories.length && (n = u.categories[n]);
      }
    }

    return n;
  }

  function ju(t) {
    return t;
  }

  function qu(t) {
    return t < this._count && t >= 0 ? this._indices[t] : -1;
  }

  function Ku(t, e) {
    var i = t._idList[e];
    return null == i && (i = Uu(t, t._idDimIdx, e)), null == i && (i = Kw + e), i;
  }

  function $u(t) {
    return _(t) || (t = [t]), t;
  }

  function Qu(t, e) {
    var i = t.dimensions,
        n = new nb(p(i, t.getDimensionInfo, t), t.hostModel);
    Zu(n, t);

    for (var r = n._storage = {}, a = t._storage, o = 0; o < i.length; o++) {
      var s = i[o];
      a[s] && (u(e, s) >= 0 ? (r[s] = Ju(a[s]), n._rawExtent[s] = th(), n._extent[s] = null) : r[s] = a[s]);
    }

    return n;
  }

  function Ju(t) {
    for (var e = new Array(t.length), i = 0; i < t.length; i++) e[i] = Hu(t[i]);

    return e;
  }

  function th() {
    return [1 / 0, -1 / 0];
  }

  function eh(t, e, i) {
    function r(t, e, i) {
      null != Yw.get(e) ? t.otherDims[e] = i : (t.coordDim = e, t.coordDimIndex = i, u.set(e, !0));
    }

    is.isInstance(e) || (e = is.seriesDataToSource(e)), i = i || {}, t = (t || []).slice();

    for (var a = (i.dimsDef || []).slice(), l = N(), u = N(), h = [], c = ih(e, t, a, i.dimCount), d = 0; c > d; d++) {
      var p = a[d] = o({}, S(a[d]) ? a[d] : {
        name: a[d]
      }),
          g = p.name,
          v = h[d] = new Wu();
      null != g && null == l.get(g) && (v.name = v.displayName = g, l.set(g, d)), null != p.type && (v.type = p.type), null != p.displayName && (v.displayName = p.displayName);
    }

    var m = i.encodeDef;
    !m && i.encodeDefaulter && (m = i.encodeDefaulter(e, c)), m = N(m), m.each(function (t, e) {
      if (t = tr(t).slice(), 1 === t.length && !b(t[0]) && t[0] < 0) return void m.set(e, !1);
      var i = m.set(e, []);
      f(t, function (t, n) {
        b(t) && (t = l.get(t)), null != t && c > t && (i[n] = t, r(h[t], e, n));
      });
    });
    var y = 0;
    f(t, function (t) {
      var e, t, i, a;
      if (b(t)) e = t, t = {};else {
        e = t.name;
        var o = t.ordinalMeta;
        t.ordinalMeta = null, t = n(t), t.ordinalMeta = o, i = t.dimsDef, a = t.otherDims, t.name = t.coordDim = t.coordDimIndex = t.dimsDef = t.otherDims = null;
      }
      var l = m.get(e);

      if (l !== !1) {
        var l = tr(l);
        if (!l.length) for (var u = 0; u < (i && i.length || 1); u++) {
          for (; y < h.length && null != h[y].coordDim;) y++;

          y < h.length && l.push(y++);
        }
        f(l, function (n, o) {
          var l = h[n];

          if (r(s(l, t), e, o), null == l.name && i) {
            var u = i[o];
            !S(u) && (u = {
              name: u
            }), l.name = l.displayName = u.name, l.defaultTooltip = u.defaultTooltip;
          }

          a && s(l.otherDims, a);
        });
      }
    });
    var x = i.generateCoord,
        _ = i.generateCoordCount,
        w = null != _;
    _ = x ? _ || 1 : 0;

    for (var M = x || "value", I = 0; c > I; I++) {
      var v = h[I] = h[I] || new Wu(),
          C = v.coordDim;
      null == C && (v.coordDim = nh(M, u, w), v.coordDimIndex = 0, (!x || 0 >= _) && (v.isExtraCoord = !0), _--), null == v.name && (v.name = nh(v.coordDim, l)), null != v.type || fs(e, I, v.name) !== Yx.Must && (!v.isExtraCoord || null == v.otherDims.itemName && null == v.otherDims.seriesName) || (v.type = "ordinal");
    }

    return h;
  }

  function ih(t, e, i, n) {
    var r = Math.max(t.dimensionsDetectCount || 1, e.length, i.length, n || 0);
    return f(e, function (t) {
      var e = t.dimsDef;
      e && (r = Math.max(r, e.length));
    }), r;
  }

  function nh(t, e, i) {
    if (i || null != e.get(t)) {
      for (var n = 0; null != e.get(t + n);) n++;

      t += n;
    }

    return e.set(t, !0), t;
  }

  function rh(t) {
    this.coordSysName = t, this.coordSysDims = [], this.axisMap = N(), this.categoryAxisMap = N(), this.firstCategoryDimIndex = null;
  }

  function ah(t) {
    var e = t.get("coordinateSystem"),
        i = new rh(e),
        n = sb[e];
    return n ? (n(t, i, i.axisMap, i.categoryAxisMap), i) : void 0;
  }

  function oh(t) {
    return "category" === t.get("type");
  }

  function sh(t, e, i) {
    i = i || {};
    var n,
        r,
        a,
        o,
        s = i.byIndex,
        l = i.stackedCoordDimension,
        u = !(!t || !t.get("stack"));

    if (f(e, function (t, i) {
      b(t) && (e[i] = t = {
        name: t
      }), u && !t.isExtraCoord && (s || n || !t.ordinalMeta || (n = t), r || "ordinal" === t.type || "time" === t.type || l && l !== t.coordDim || (r = t));
    }), !r || s || n || (s = !0), r) {
      a = "__\x00ecstackresult", o = "__\x00ecstackedover", n && (n.createInvertedIndices = !0);
      var h = r.coordDim,
          c = r.type,
          d = 0;
      f(e, function (t) {
        t.coordDim === h && d++;
      }), e.push({
        name: a,
        coordDim: h,
        coordDimIndex: d,
        type: c,
        isExtraCoord: !0,
        isCalculationCoord: !0
      }), d++, e.push({
        name: o,
        coordDim: o,
        coordDimIndex: d,
        type: c,
        isExtraCoord: !0,
        isCalculationCoord: !0
      });
    }

    return {
      stackedDimension: r && r.name,
      stackedByDimension: n && n.name,
      isStackedByIndex: s,
      stackedOverDimension: o,
      stackResultDimension: a
    };
  }

  function lh(t, e) {
    return !!e && e === t.getCalculationInfo("stackedDimension");
  }

  function uh(t, e) {
    return lh(t, e) ? t.getCalculationInfo("stackResultDimension") : e;
  }

  function hh(t, e, i) {
    i = i || {}, is.isInstance(t) || (t = is.seriesDataToSource(t));
    var n,
        r = e.get("coordinateSystem"),
        a = Ss.get(r),
        o = ah(e);
    o && (n = p(o.coordSysDims, function (t) {
      var e = {
        name: t
      },
          i = o.axisMap.get(t);

      if (i) {
        var n = i.get("type");
        e.type = Fu(n);
      }

      return e;
    })), n || (n = a && (a.getDimensionsInfo ? a.getDimensionsInfo() : a.dimensions.slice()) || ["x", "y"]);
    var s,
        l,
        u = ob(t, {
      coordDimensions: n,
      generateCoord: i.generateCoord,
      encodeDefaulter: i.useEncodeDefaulter ? x(cs, n, e) : null
    });
    o && f(u, function (t, e) {
      var i = t.coordDim,
          n = o.categoryAxisMap.get(i);
      n && (null == s && (s = e), t.ordinalMeta = n.getOrdinalMeta()), null != t.otherDims.itemName && (l = !0);
    }), l || null == s || (u[s].otherDims.itemName = 0);
    var h = sh(e, u),
        c = new nb(u, e);
    c.setCalculationInfo(h);
    var d = null != s && ch(t) ? function (t, e, i, n) {
      return n === s ? i : this.defaultDimValueGetter(t, e, i, n);
    } : null;
    return c.hasItemOption = !1, c.initData(t, null, d), c;
  }

  function ch(t) {
    if (t.sourceFormat === Nx) {
      var e = dh(t.data || []);
      return null != e && !_(ir(e));
    }
  }

  function dh(t) {
    for (var e = 0; e < t.length && null == t[e];) e++;

    return t[e];
  }

  function fh(t) {
    this._setting = t || {}, this._extent = [1 / 0, -1 / 0], this._interval = 0, this.init && this.init.apply(this, arguments);
  }

  function ph(t) {
    this.categories = t.categories || [], this._needCollect = t.needCollect, this._deduplication = t.deduplication, this._map;
  }

  function gh(t) {
    return t._map || (t._map = N(t.categories));
  }

  function vh(t) {
    return S(t) && null != t.value ? t.value : t + "";
  }

  function mh(t, e, i, n) {
    var r = {},
        a = t[1] - t[0],
        o = r.interval = zo(a / e, !0);
    null != i && i > o && (o = r.interval = i), null != n && o > n && (o = r.interval = n);
    var s = r.intervalPrecision = yh(o),
        l = r.niceTickExtent = [cb(Math.ceil(t[0] / o) * o, s), cb(Math.floor(t[1] / o) * o, s)];
    return _h(l, t), r;
  }

  function yh(t) {
    return Co(t) + 2;
  }

  function xh(t, e, i) {
    t[e] = Math.max(Math.min(t[e], i[1]), i[0]);
  }

  function _h(t, e) {
    !isFinite(t[0]) && (t[0] = e[0]), !isFinite(t[1]) && (t[1] = e[1]), xh(t, 0, e), xh(t, 1, e), t[0] > t[1] && (t[0] = t[1]);
  }

  function wh(t) {
    return t.get("stack") || pb + t.seriesIndex;
  }

  function bh(t) {
    return t.dim + t.index;
  }

  function Sh(t, e) {
    var i = [];
    return e.eachSeriesByType(t, function (t) {
      Dh(t) && !kh(t) && i.push(t);
    }), i;
  }

  function Mh(t) {
    var e = {};
    f(t, function (t) {
      var i = t.coordinateSystem,
          n = i.getBaseAxis();
      if ("time" === n.type || "value" === n.type) for (var r = t.getData(), a = n.dim + "_" + n.index, o = r.mapDimension(n.dim), s = 0, l = r.count(); l > s; ++s) {
        var u = r.get(o, s);
        e[a] ? e[a].push(u) : e[a] = [u];
      }
    });
    var i = [];

    for (var n in e) if (e.hasOwnProperty(n)) {
      var r = e[n];

      if (r) {
        r.sort(function (t, e) {
          return t - e;
        });

        for (var a = null, o = 1; o < r.length; ++o) {
          var s = r[o] - r[o - 1];
          s > 0 && (a = null === a ? s : Math.min(a, s));
        }

        i[n] = a;
      }
    }

    return i;
  }

  function Ih(t) {
    var e = Mh(t),
        i = [];
    return f(t, function (t) {
      var n,
          r = t.coordinateSystem,
          a = r.getBaseAxis(),
          o = a.getExtent();
      if ("category" === a.type) n = a.getBandWidth();else if ("value" === a.type || "time" === a.type) {
        var s = a.dim + "_" + a.index,
            l = e[s],
            u = Math.abs(o[1] - o[0]),
            h = a.scale.getExtent(),
            c = Math.abs(h[1] - h[0]);
        n = l ? u / c * l : u;
      } else {
        var d = t.getData();
        n = Math.abs(o[1] - o[0]) / d.count();
      }
      var f = bo(t.get("barWidth"), n),
          p = bo(t.get("barMaxWidth"), n),
          g = bo(t.get("barMinWidth") || 1, n),
          v = t.get("barGap"),
          m = t.get("barCategoryGap");
      i.push({
        bandWidth: n,
        barWidth: f,
        barMaxWidth: p,
        barMinWidth: g,
        barGap: v,
        barCategoryGap: m,
        axisKey: bh(a),
        stackId: wh(t)
      });
    }), Ch(i);
  }

  function Ch(t) {
    var e = {};
    f(t, function (t) {
      var i = t.axisKey,
          n = t.bandWidth,
          r = e[i] || {
        bandWidth: n,
        remainedWidth: n,
        autoWidthCount: 0,
        categoryGap: "20%",
        gap: "30%",
        stacks: {}
      },
          a = r.stacks;
      e[i] = r;
      var o = t.stackId;
      a[o] || r.autoWidthCount++, a[o] = a[o] || {
        width: 0,
        maxWidth: 0
      };
      var s = t.barWidth;
      s && !a[o].width && (a[o].width = s, s = Math.min(r.remainedWidth, s), r.remainedWidth -= s);
      var l = t.barMaxWidth;
      l && (a[o].maxWidth = l);
      var u = t.barMinWidth;
      u && (a[o].minWidth = u);
      var h = t.barGap;
      null != h && (r.gap = h);
      var c = t.barCategoryGap;
      null != c && (r.categoryGap = c);
    });
    var i = {};
    return f(e, function (t, e) {
      i[e] = {};
      var n = t.stacks,
          r = t.bandWidth,
          a = bo(t.categoryGap, r),
          o = bo(t.gap, 1),
          s = t.remainedWidth,
          l = t.autoWidthCount,
          u = (s - a) / (l + (l - 1) * o);
      u = Math.max(u, 0), f(n, function (t) {
        var e = t.maxWidth,
            i = t.minWidth;

        if (t.width) {
          var n = t.width;
          e && (n = Math.min(n, e)), i && (n = Math.max(n, i)), t.width = n, s -= n + o * n, l--;
        } else {
          var n = u;
          e && n > e && (n = Math.min(e, s)), i && i > n && (n = i), n !== u && (t.width = n, s -= n + o * n, l--);
        }
      }), u = (s - a) / (l + (l - 1) * o), u = Math.max(u, 0);
      var h,
          c = 0;
      f(n, function (t) {
        t.width || (t.width = u), h = t, c += t.width * (1 + o);
      }), h && (c -= h.width * o);
      var d = -c / 2;
      f(n, function (t, n) {
        i[e][n] = i[e][n] || {
          bandWidth: r,
          offset: d,
          width: t.width
        }, d += t.width * (1 + o);
      });
    }), i;
  }

  function Th(t, e, i) {
    if (t && e) {
      var n = t[bh(e)];
      return null != n && null != i && (n = n[wh(i)]), n;
    }
  }

  function Ah(t, e) {
    var i = Sh(t, e),
        n = Ih(i),
        r = {};
    f(i, function (t) {
      var e = t.getData(),
          i = t.coordinateSystem,
          a = i.getBaseAxis(),
          o = wh(t),
          s = n[bh(a)][o],
          l = s.offset,
          u = s.width,
          h = i.getOtherAxis(a),
          c = t.get("barMinHeight") || 0;
      r[o] = r[o] || [], e.setLayout({
        bandWidth: s.bandWidth,
        offset: l,
        size: u
      });

      for (var d = e.mapDimension(h.dim), f = e.mapDimension(a.dim), p = lh(e, d), g = h.isHorizontal(), v = Ph(a, h, p), m = 0, y = e.count(); y > m; m++) {
        var x = e.get(d, m),
            _ = e.get(f, m),
            w = x >= 0 ? "p" : "n",
            b = v;

        p && (r[o][_] || (r[o][_] = {
          p: v,
          n: v
        }), b = r[o][_][w]);
        var S, M, I, C;

        if (g) {
          var T = i.dataToPoint([x, _]);
          S = b, M = T[1] + l, I = T[0] - v, C = u, Math.abs(I) < c && (I = (0 > I ? -1 : 1) * c), isNaN(I) || p && (r[o][_][w] += I);
        } else {
          var T = i.dataToPoint([_, x]);
          S = T[0] + l, M = b, I = u, C = T[1] - v, Math.abs(C) < c && (C = (0 >= C ? -1 : 1) * c), isNaN(C) || p && (r[o][_][w] += C);
        }

        e.setItemLayout(m, {
          x: S,
          y: M,
          width: I,
          height: C
        });
      }
    }, this);
  }

  function Dh(t) {
    return t.coordinateSystem && "cartesian2d" === t.coordinateSystem.type;
  }

  function kh(t) {
    return t.pipelineContext && t.pipelineContext.large;
  }

  function Ph(t, e) {
    return e.toGlobalCoord(e.dataToCoord("log" === e.type ? 1 : 0));
  }

  function Oh(t, e) {
    return Pb(t, kb(e));
  }

  function Lh(t, e) {
    var i,
        n,
        r,
        a = t.type,
        o = e.getMin(),
        s = e.getMax(),
        l = null != o,
        u = null != s,
        h = t.getExtent();
    "ordinal" === a ? i = e.getCategories().length : (n = e.get("boundaryGap"), _(n) || (n = [n || 0, n || 0]), "boolean" == typeof n[0] && (n = [0, 0]), n[0] = bo(n[0], 1), n[1] = bo(n[1], 1), r = h[1] - h[0] || Math.abs(h[0])), null == o && (o = "ordinal" === a ? i ? 0 : 0 / 0 : h[0] - n[0] * r), null == s && (s = "ordinal" === a ? i ? i - 1 : 0 / 0 : h[1] + n[1] * r), "dataMin" === o ? o = h[0] : "function" == typeof o && (o = o({
      min: h[0],
      max: h[1]
    })), "dataMax" === s ? s = h[1] : "function" == typeof s && (s = s({
      min: h[0],
      max: h[1]
    })), (null == o || !isFinite(o)) && (o = 0 / 0), (null == s || !isFinite(s)) && (s = 0 / 0), t.setBlank(T(o) || T(s) || "ordinal" === a && !t.getOrdinalMeta().categories.length), e.getNeedCrossZero() && (o > 0 && s > 0 && !l && (o = 0), 0 > o && 0 > s && !u && (s = 0));
    var c = e.ecModel;

    if (c && "time" === a) {
      var d,
          p = Sh("bar", c);

      if (f(p, function (t) {
        d |= t.getBaseAxis() === e.axis;
      }), d) {
        var g = Ih(p),
            v = zh(o, s, e, g);
        o = v.min, s = v.max;
      }
    }

    return [o, s];
  }

  function zh(t, e, i, n) {
    var r = i.axis.getExtent(),
        a = r[1] - r[0],
        o = Th(n, i.axis);
    if (void 0 === o) return {
      min: t,
      max: e
    };
    var s = 1 / 0;
    f(o, function (t) {
      s = Math.min(t.offset, s);
    });
    var l = -1 / 0;
    f(o, function (t) {
      l = Math.max(t.offset + t.width, l);
    }), s = Math.abs(s), l = Math.abs(l);
    var u = s + l,
        h = e - t,
        c = 1 - (s + l) / a,
        d = h / c - h;
    return e += d * (l / u), t -= d * (s / u), {
      min: t,
      max: e
    };
  }

  function Bh(t, e) {
    var i = Lh(t, e),
        n = null != e.getMin(),
        r = null != e.getMax(),
        a = e.get("splitNumber");
    "log" === t.type && (t.base = e.get("logBase"));
    var o = t.type;
    t.setExtent(i[0], i[1]), t.niceExtent({
      splitNumber: a,
      fixMin: n,
      fixMax: r,
      minInterval: "interval" === o || "time" === o ? e.get("minInterval") : null,
      maxInterval: "interval" === o || "time" === o ? e.get("maxInterval") : null
    });
    var s = e.get("interval");
    null != s && t.setInterval && t.setInterval(s);
  }

  function Eh(t, e) {
    if (e = e || t.get("type")) switch (e) {
      case "category":
        return new hb(t.getOrdinalMeta ? t.getOrdinalMeta() : t.getCategories(), [1 / 0, -1 / 0]);

      case "value":
        return new fb();

      default:
        return (fh.getClass(e) || fb).create(t);
    }
  }

  function Rh(t) {
    var e = t.scale.getExtent(),
        i = e[0],
        n = e[1];
    return !(i > 0 && n > 0 || 0 > i && 0 > n);
  }

  function Nh(t) {
    var e = t.getLabelModel().get("formatter"),
        i = "category" === t.type ? t.scale.getExtent()[0] : null;
    return "string" == typeof e ? e = function (e) {
      return function (i) {
        return i = t.scale.getLabel(i), e.replace("{value}", null != i ? i : "");
      };
    }(e) : "function" == typeof e ? function (n, r) {
      return null != i && (r = n - i), e(Fh(t, n), r);
    } : function (e) {
      return t.scale.getLabel(e);
    };
  }

  function Fh(t, e) {
    return "category" === t.type ? t.scale.getLabel(e) : e;
  }

  function Vh(t) {
    var e = t.model,
        i = t.scale;

    if (e.get("axisLabel.show") && !i.isBlank()) {
      var n,
          r,
          a = "category" === t.type,
          o = i.getExtent();
      a ? r = i.count() : (n = i.getTicks(), r = n.length);
      var s,
          l = t.getLabelModel(),
          u = Nh(t),
          h = 1;
      r > 40 && (h = Math.ceil(r / 40));

      for (var c = 0; r > c; c += h) {
        var d = n ? n[c] : o[0] + c,
            f = u(d),
            p = l.getTextRect(f),
            g = Wh(p, l.get("rotate") || 0);
        s ? s.union(g) : s = g;
      }

      return s;
    }
  }

  function Wh(t, e) {
    var i = e * Math.PI / 180,
        n = t.plain(),
        r = n.width,
        a = n.height,
        o = r * Math.cos(i) + a * Math.sin(i),
        s = r * Math.sin(i) + a * Math.cos(i),
        l = new Ci(n.x, n.y, o, s);
    return l;
  }

  function Gh(t) {
    var e = t.get("interval");
    return null == e ? "auto" : e;
  }

  function Hh(t) {
    return "category" === t.type && 0 === Gh(t.getLabelModel());
  }

  function Zh(t, e) {
    if ("image" !== this.type) {
      var i = this.style,
          n = this.shape;
      n && "line" === n.symbolType ? i.stroke = t : this.__isEmptyBrush ? (i.stroke = t, i.fill = e || "#fff") : (i.fill && (i.fill = t), i.stroke && (i.stroke = t)), this.dirty(!1);
    }
  }

  function Xh(t, e, i, n, r, a, o) {
    var s = 0 === t.indexOf("empty");
    s && (t = t.substr(5, 1).toLowerCase() + t.substr(6));
    var l;
    return l = 0 === t.indexOf("image://") ? _a(t.slice(8), new Ci(e, i, n, r), o ? "center" : "cover") : 0 === t.indexOf("path://") ? xa(t.slice(7), {}, new Ci(e, i, n, r), o ? "center" : "cover") : new Xb({
      shape: {
        symbolType: t,
        x: e,
        y: i,
        width: n,
        height: r
      }
    }), l.__isEmptyBrush = s, l.setColor = Zh, l.setColor(a), l;
  }

  function Yh(t) {
    return hh(t.getSource(), t);
  }

  function Uh(t, e) {
    var i = e;
    po.isInstance(e) || (i = new po(e), c(i, Rb));
    var n = Eh(i);
    return n.setExtent(t[0], t[1]), Bh(n, i), n;
  }

  function jh(t) {
    c(t, Rb);
  }

  function qh(t, e) {
    return Math.abs(t - e) < jb;
  }

  function Kh(t, e, i) {
    var n = 0,
        r = t[0];
    if (!r) return !1;

    for (var a = 1; a < t.length; a++) {
      var o = t[a];
      n += Yr(r[0], r[1], o[0], o[1], e, i), r = o;
    }

    var s = t[0];
    return qh(r[0], s[0]) && qh(r[1], s[1]) || (n += Yr(r[0], r[1], s[0], s[1], e, i)), 0 !== n;
  }

  function $h(t, e, i) {
    if (this.name = t, this.geometries = e, i) i = [i[0], i[1]];else {
      var n = this.getBoundingRect();
      i = [n.x + n.width / 2, n.y + n.height / 2];
    }
    this.center = i;
  }

  function Qh(t) {
    if (!t.UTF8Encoding) return t;
    var e = t.UTF8Scale;
    null == e && (e = 1024);

    for (var i = t.features, n = 0; n < i.length; n++) for (var r = i[n], a = r.geometry, o = a.coordinates, s = a.encodeOffsets, l = 0; l < o.length; l++) {
      var u = o[l];
      if ("Polygon" === a.type) o[l] = Jh(u, s[l], e);else if ("MultiPolygon" === a.type) for (var h = 0; h < u.length; h++) {
        var c = u[h];
        u[h] = Jh(c, s[l][h], e);
      }
    }

    return t.UTF8Encoding = !1, t;
  }

  function Jh(t, e, i) {
    for (var n = [], r = e[0], a = e[1], o = 0; o < t.length; o += 2) {
      var s = t.charCodeAt(o) - 64,
          l = t.charCodeAt(o + 1) - 64;
      s = s >> 1 ^ -(1 & s), l = l >> 1 ^ -(1 & l), s += r, l += a, r = s, a = l, n.push([s / i, l / i]);
    }

    return n;
  }

  function tc(t) {
    return "category" === t.type ? ic(t) : ac(t);
  }

  function ec(t, e) {
    return "category" === t.type ? rc(t, e) : {
      ticks: t.scale.getTicks()
    };
  }

  function ic(t) {
    var e = t.getLabelModel(),
        i = nc(t, e);
    return !e.get("show") || t.scale.isBlank() ? {
      labels: [],
      labelCategoryInterval: i.labelCategoryInterval
    } : i;
  }

  function nc(t, e) {
    var i = oc(t, "labels"),
        n = Gh(e),
        r = sc(i, n);
    if (r) return r;
    var a, o;
    return w(n) ? a = fc(t, n) : (o = "auto" === n ? uc(t) : n, a = dc(t, o)), lc(i, n, {
      labels: a,
      labelCategoryInterval: o
    });
  }

  function rc(t, e) {
    var i = oc(t, "ticks"),
        n = Gh(e),
        r = sc(i, n);
    if (r) return r;
    var a, o;
    if ((!e.get("show") || t.scale.isBlank()) && (a = []), w(n)) a = fc(t, n, !0);else if ("auto" === n) {
      var s = nc(t, t.getLabelModel());
      o = s.labelCategoryInterval, a = p(s.labels, function (t) {
        return t.tickValue;
      });
    } else o = n, a = dc(t, o, !0);
    return lc(i, n, {
      ticks: a,
      tickCategoryInterval: o
    });
  }

  function ac(t) {
    var e = t.scale.getTicks(),
        i = Nh(t);
    return {
      labels: p(e, function (e, n) {
        return {
          formattedLabel: i(e, n),
          rawLabel: t.scale.getLabel(e),
          tickValue: e
        };
      })
    };
  }

  function oc(t, e) {
    return Kb(t)[e] || (Kb(t)[e] = []);
  }

  function sc(t, e) {
    for (var i = 0; i < t.length; i++) if (t[i].key === e) return t[i].value;
  }

  function lc(t, e, i) {
    return t.push({
      key: e,
      value: i
    }), i;
  }

  function uc(t) {
    var e = Kb(t).autoInterval;
    return null != e ? e : Kb(t).autoInterval = t.calculateCategoryInterval();
  }

  function hc(t) {
    var e = cc(t),
        i = Nh(t),
        n = (e.axisRotate - e.labelRotate) / 180 * Math.PI,
        r = t.scale,
        a = r.getExtent(),
        o = r.count();
    if (a[1] - a[0] < 1) return 0;
    var s = 1;
    o > 40 && (s = Math.max(1, Math.floor(o / 40)));

    for (var l = a[0], u = t.dataToCoord(l + 1) - t.dataToCoord(l), h = Math.abs(u * Math.cos(n)), c = Math.abs(u * Math.sin(n)), d = 0, f = 0; l <= a[1]; l += s) {
      var p = 0,
          g = 0,
          v = Xi(i(l), e.font, "center", "top");
      p = 1.3 * v.width, g = 1.3 * v.height, d = Math.max(d, p, 7), f = Math.max(f, g, 7);
    }

    var m = d / h,
        y = f / c;
    isNaN(m) && (m = 1 / 0), isNaN(y) && (y = 1 / 0);

    var x = Math.max(0, Math.floor(Math.min(m, y))),
        _ = Kb(t.model),
        w = t.getExtent(),
        b = _.lastAutoInterval,
        S = _.lastTickCount;

    return null != b && null != S && Math.abs(b - x) <= 1 && Math.abs(S - o) <= 1 && b > x && _.axisExtend0 === w[0] && _.axisExtend1 === w[1] ? x = b : (_.lastTickCount = o, _.lastAutoInterval = x, _.axisExtend0 = w[0], _.axisExtend1 = w[1]), x;
  }

  function cc(t) {
    var e = t.getLabelModel();
    return {
      axisRotate: t.getRotate ? t.getRotate() : t.isHorizontal && !t.isHorizontal() ? 90 : 0,
      labelRotate: e.get("rotate") || 0,
      font: e.getFont()
    };
  }

  function dc(t, e, i) {
    function n(t) {
      l.push(i ? t : {
        formattedLabel: r(t),
        rawLabel: a.getLabel(t),
        tickValue: t
      });
    }

    var r = Nh(t),
        a = t.scale,
        o = a.getExtent(),
        s = t.getLabelModel(),
        l = [],
        u = Math.max((e || 0) + 1, 1),
        h = o[0],
        c = a.count();
    0 !== h && u > 1 && c / u > 2 && (h = Math.round(Math.ceil(h / u) * u));
    var d = Hh(t),
        f = s.get("showMinLabel") || d,
        p = s.get("showMaxLabel") || d;
    f && h !== o[0] && n(o[0]);

    for (var g = h; g <= o[1]; g += u) n(g);

    return p && g - u !== o[1] && n(o[1]), l;
  }

  function fc(t, e, i) {
    var n = t.scale,
        r = Nh(t),
        a = [];
    return f(n.getTicks(), function (t) {
      var o = n.getLabel(t);
      e(t, o) && a.push(i ? t : {
        formattedLabel: r(t),
        rawLabel: o,
        tickValue: t
      });
    }), a;
  }

  function pc(t, e) {
    var i = t[1] - t[0],
        n = e,
        r = i / n / 2;
    t[0] += r, t[1] -= r;
  }

  function gc(t, e, i, n) {
    function r(t, e) {
      return t = So(t), e = So(e), d ? t > e : e > t;
    }

    var a = e.length;

    if (t.onBand && !i && a) {
      var o,
          s,
          l = t.getExtent();
      if (1 === a) e[0].coord = l[0], o = e[1] = {
        coord: l[0]
      };else {
        var u = e[a - 1].tickValue - e[0].tickValue,
            h = (e[a - 1].coord - e[0].coord) / u;
        f(e, function (t) {
          t.coord -= h / 2;
        });
        var c = t.scale.getExtent();
        s = 1 + c[1] - e[a - 1].tickValue, o = {
          coord: e[a - 1].coord + h * s
        }, e.push(o);
      }
      var d = l[0] > l[1];
      r(e[0].coord, l[0]) && (n ? e[0].coord = l[0] : e.shift()), n && r(l[0], e[0].coord) && e.unshift({
        coord: l[0]
      }), r(l[1], o.coord) && (n ? o.coord = l[1] : e.pop()), n && r(o.coord, l[1]) && e.push({
        coord: l[1]
      });
    }
  }

  function vc(t) {
    return this._axes[t];
  }

  function mc(t) {
    iS.call(this, t);
  }

  function yc(t, e) {
    return e.type || (e.data ? "category" : "value");
  }

  function xc(t, e) {
    return t.getCoordSysModel() === e;
  }

  function _c(t, e, i) {
    this._coordsMap = {}, this._coordsList = [], this._axesMap = {}, this._axesList = [], this._initCartesian(t, e, i), this.model = t;
  }

  function wc(t, e, i, n) {
    function r(t) {
      return t.dim + "_" + t.index;
    }

    i.getAxesOnZeroOf = function () {
      return a ? [a] : [];
    };

    var a,
        o = t[e],
        s = i.model,
        l = s.get("axisLine.onZero"),
        u = s.get("axisLine.onZeroAxisIndex");

    if (l) {
      if (null != u) bc(o[u]) && (a = o[u]);else for (var h in o) if (o.hasOwnProperty(h) && bc(o[h]) && !n[r(o[h])]) {
        a = o[h];
        break;
      }
      a && (n[r(a)] = !0);
    }
  }

  function bc(t) {
    return t && "category" !== t.type && "time" !== t.type && Rh(t);
  }

  function Sc(t, e) {
    var i = t.getExtent(),
        n = i[0] + i[1];
    t.toGlobalCoord = "x" === t.dim ? function (t) {
      return t + e;
    } : function (t) {
      return n - t + e;
    }, t.toLocalCoord = "x" === t.dim ? function (t) {
      return t - e;
    } : function (t) {
      return n - t + e;
    };
  }

  function Mc(t) {
    return p(cS, function (e) {
      var i = t.getReferringComponents(e)[0];
      return i;
    });
  }

  function Ic(t) {
    return "cartesian2d" === t.get("coordinateSystem");
  }

  function Cc(t, e) {
    var i = t.mapDimension("defaultedLabel", !0),
        n = i.length;
    if (1 === n) return qs(t, e, i[0]);

    if (n) {
      for (var r = [], a = 0; a < i.length; a++) {
        var o = qs(t, e, i[a]);
        r.push(o);
      }

      return r.join(" ");
    }
  }

  function Tc(t, e, i, n, r, a) {
    var o = i.getModel("label"),
        s = i.getModel("emphasis.label");
    Ga(t, e, o, s, {
      labelFetcher: r,
      labelDataIndex: a,
      defaultText: Cc(r.getData(), a),
      isRectText: !0,
      autoColor: n
    }), Ac(t), Ac(e);
  }

  function Ac(t, e) {
    "outside" === t.textPosition && (t.textPosition = e);
  }

  function Dc(t, e, i) {
    var n = t.getArea(),
        r = t.getBaseAxis().isHorizontal(),
        a = n.x,
        o = n.y,
        s = n.width,
        l = n.height,
        u = i.get("lineStyle.width") || 2;
    a -= u / 2, o -= u / 2, s += u, l += u;
    var h = new Ey({
      shape: {
        x: a,
        y: o,
        width: s,
        height: l
      }
    });
    return e && (h.shape[r ? "width" : "height"] = 0, eo(h, {
      shape: {
        width: s,
        height: l
      }
    }, i)), h;
  }

  function kc(t, e, i) {
    var n = t.getArea(),
        r = new Ay({
      shape: {
        cx: So(t.cx, 1),
        cy: So(t.cy, 1),
        r0: So(n.r0, 1),
        r: So(n.r, 1),
        startAngle: n.startAngle,
        endAngle: n.endAngle,
        clockwise: n.clockwise
      }
    });
    return e && (r.shape.endAngle = n.startAngle, eo(r, {
      shape: {
        endAngle: n.endAngle
      }
    }, i)), r;
  }

  function Pc(t, e, i) {
    return t ? "polar" === t.type ? kc(t, e, i) : "cartesian2d" === t.type ? Dc(t, e, i) : null : null;
  }

  function Oc(t, e) {
    var i = t.getArea && t.getArea();

    if ("cartesian2d" === t.type) {
      var n = t.getBaseAxis();

      if ("category" !== n.type || !n.onBand) {
        var r = e.getLayout("bandWidth");
        n.isHorizontal() ? (i.x -= r, i.width += 2 * r) : (i.y -= r, i.height += 2 * r);
      }
    }

    return i;
  }

  function Lc(t, e, i) {
    i.style.text = null, to(i, {
      shape: {
        width: 0
      }
    }, e, t, function () {
      i.parent && i.parent.remove(i);
    });
  }

  function zc(t, e, i) {
    i.style.text = null, to(i, {
      shape: {
        r: i.shape.r0
      }
    }, e, t, function () {
      i.parent && i.parent.remove(i);
    });
  }

  function Bc(t) {
    return null != t.startAngle && null != t.endAngle && t.startAngle === t.endAngle;
  }

  function Ec(t, e, i, n, r, a, o, l) {
    var u = e.getItemVisual(i, "color"),
        h = e.getItemVisual(i, "opacity"),
        c = e.getVisual("borderColor"),
        d = n.getModel("itemStyle"),
        f = n.getModel("emphasis.itemStyle").getBarItemStyle();
    l || t.setShape("r", d.get("barBorderRadius") || 0), t.useStyle(s({
      stroke: Bc(r) ? "none" : c,
      fill: Bc(r) ? "none" : u,
      opacity: h
    }, d.getBarItemStyle()));
    var p = n.getShallow("cursor");
    p && t.attr("cursor", p);
    var g = o ? r.height > 0 ? "bottom" : "top" : r.width > 0 ? "left" : "right";
    l || Tc(t.style, f, n, u, a, i, g), Bc(r) && (f.fill = f.stroke = "none"), Na(t, f);
  }

  function Rc(t, e) {
    var i = t.get(vS) || 0,
        n = isNaN(e.width) ? Number.MAX_VALUE : Math.abs(e.width),
        r = isNaN(e.height) ? Number.MAX_VALUE : Math.abs(e.height);
    return Math.min(i, n, r);
  }

  function Nc(t, e, i) {
    var n = t.getData(),
        r = [],
        a = n.getLayout("valueAxisHorizontal") ? 1 : 0;
    r[1 - a] = n.getLayout("valueAxisStart");
    var o = n.getLayout("largeDataIndices"),
        s = n.getLayout("barWidth"),
        l = t.getModel("backgroundStyle"),
        u = t.get("showBackground", !0);

    if (u) {
      var h = n.getLayout("largeBackgroundPoints"),
          c = [];
      c[1 - a] = n.getLayout("backgroundStart");
      var d = new SS({
        shape: {
          points: h
        },
        incremental: !!i,
        __startPoint: c,
        __baseDimIdx: a,
        __largeDataIndices: o,
        __barWidth: s,
        silent: !0,
        z2: 0
      });
      Wc(d, l, n), e.add(d);
    }

    var f = new SS({
      shape: {
        points: n.getLayout("largePoints")
      },
      incremental: !!i,
      __startPoint: r,
      __baseDimIdx: a,
      __largeDataIndices: o,
      __barWidth: s
    });
    e.add(f), Vc(f, t, n), f.seriesIndex = t.seriesIndex, t.get("silent") || (f.on("mousedown", MS), f.on("mousemove", MS));
  }

  function Fc(t, e, i) {
    var n = t.__baseDimIdx,
        r = 1 - n,
        a = t.shape.points,
        o = t.__largeDataIndices,
        s = Math.abs(t.__barWidth / 2),
        l = t.__startPoint[r];
    mS[0] = e, mS[1] = i;

    for (var u = mS[n], h = mS[1 - n], c = u - s, d = u + s, f = 0, p = a.length / 2; p > f; f++) {
      var g = 2 * f,
          v = a[g + n],
          m = a[g + r];
      if (v >= c && d >= v && (m >= l ? h >= l && m >= h : h >= m && l >= h)) return o[f];
    }

    return -1;
  }

  function Vc(t, e, i) {
    var n = i.getVisual("borderColor") || i.getVisual("color"),
        r = e.getModel("itemStyle").getItemStyle(["color", "borderColor"]);
    t.useStyle(r), t.style.fill = null, t.style.stroke = n, t.style.lineWidth = i.getLayout("barWidth");
  }

  function Wc(t, e, i) {
    var n = e.get("borderColor") || e.get("color"),
        r = e.getItemStyle(["color", "borderColor"]);
    t.useStyle(r), t.style.fill = null, t.style.stroke = n, t.style.lineWidth = i.getLayout("barWidth");
  }

  function Gc(t, e, i) {
    var n,
        r = "polar" === i.type;
    return n = r ? i.getArea() : i.grid.getRect(), r ? {
      cx: n.cx,
      cy: n.cy,
      r0: t ? n.r0 : e.r0,
      r: t ? n.r : e.r,
      startAngle: t ? e.startAngle : 0,
      endAngle: t ? e.endAngle : 2 * Math.PI
    } : {
      x: t ? e.x : n.x,
      y: t ? n.y : e.y,
      width: t ? e.width : n.width,
      height: t ? n.height : e.height
    };
  }

  function Hc(t, e, i) {
    var n = "polar" === t.type ? Ay : Ey;
    return new n({
      shape: Gc(e, i, t),
      silent: !0,
      z2: 0
    });
  }

  function Zc(t, e, i, n) {
    var r,
        a,
        o = Do(i - t.rotation),
        s = n[0] > n[1],
        l = "start" === e && !s || "start" !== e && s;
    return ko(o - IS / 2) ? (a = l ? "bottom" : "top", r = "center") : ko(o - 1.5 * IS) ? (a = l ? "top" : "bottom", r = "center") : (a = "middle", r = 1.5 * IS > o && o > IS / 2 ? l ? "left" : "right" : l ? "right" : "left"), {
      rotation: o,
      textAlign: r,
      textVerticalAlign: a
    };
  }

  function Xc(t, e, i) {
    if (!Hh(t.axis)) {
      var n = t.get("axisLabel.showMinLabel"),
          r = t.get("axisLabel.showMaxLabel");
      e = e || [], i = i || [];
      var a = e[0],
          o = e[1],
          s = e[e.length - 1],
          l = e[e.length - 2],
          u = i[0],
          h = i[1],
          c = i[i.length - 1],
          d = i[i.length - 2];
      n === !1 ? (Yc(a), Yc(u)) : Uc(a, o) && (n ? (Yc(o), Yc(h)) : (Yc(a), Yc(u))), r === !1 ? (Yc(s), Yc(c)) : Uc(l, s) && (r ? (Yc(l), Yc(d)) : (Yc(s), Yc(c)));
    }
  }

  function Yc(t) {
    t && (t.ignore = !0);
  }

  function Uc(t, e) {
    var i = t && t.getBoundingRect().clone(),
        n = e && e.getBoundingRect().clone();

    if (i && n) {
      var r = ze([]);
      return Ne(r, r, -t.rotation), i.applyTransform(Ee([], r, t.getLocalTransform())), n.applyTransform(Ee([], r, e.getLocalTransform())), i.intersect(n);
    }
  }

  function jc(t) {
    return "middle" === t || "center" === t;
  }

  function qc(t, e, i, n, r) {
    for (var a = [], o = [], s = [], l = 0; l < t.length; l++) {
      var u = t[l].coord;
      o[0] = u, o[1] = 0, s[0] = u, s[1] = i, e && (ae(o, o, e), ae(s, s, e));
      var h = new Ny({
        anid: r + "_" + t[l].tickValue,
        subPixelOptimize: !0,
        shape: {
          x1: o[0],
          y1: o[1],
          x2: s[0],
          y2: s[1]
        },
        style: n,
        z2: 2,
        silent: !0
      });
      a.push(h);
    }

    return a;
  }

  function Kc(t, e, i) {
    var n = e.axis,
        r = e.getModel("axisTick");

    if (r.get("show") && !n.scale.isBlank()) {
      for (var a = r.getModel("lineStyle"), o = i.tickDirection * r.get("length"), l = n.getTicksCoords(), u = qc(l, t._transform, o, s(a.getLineStyle(), {
        stroke: e.get("axisLine.lineStyle.color")
      }), "ticks"), h = 0; h < u.length; h++) t.group.add(u[h]);

      return u;
    }
  }

  function $c(t, e, i) {
    var n = e.axis,
        r = e.getModel("minorTick");

    if (r.get("show") && !n.scale.isBlank()) {
      var a = n.getMinorTicksCoords();
      if (a.length) for (var o = r.getModel("lineStyle"), l = i.tickDirection * r.get("length"), u = s(o.getLineStyle(), s(e.getModel("axisTick").getLineStyle(), {
        stroke: e.get("axisLine.lineStyle.color")
      })), h = 0; h < a.length; h++) for (var c = qc(a[h], t._transform, l, u, "minorticks_" + h), d = 0; d < c.length; d++) t.group.add(c[d]);
    }
  }

  function Qc(t, e, i) {
    var n = e.axis,
        r = A(i.axisLabelShow, e.get("axisLabel.show"));

    if (r && !n.scale.isBlank()) {
      var a = e.getModel("axisLabel"),
          o = a.get("margin"),
          s = n.getViewLabels(),
          l = (A(i.labelRotate, a.get("rotate")) || 0) * IS / 180,
          u = DS(i.rotation, l, i.labelDirection),
          h = e.getCategories && e.getCategories(!0),
          c = [],
          d = kS(e),
          p = e.get("triggerEvent");
      return f(s, function (r, s) {
        var l = r.tickValue,
            f = r.formattedLabel,
            g = r.rawLabel,
            v = a;
        h && h[l] && h[l].textStyle && (v = new po(h[l].textStyle, a, e.ecModel));

        var m = v.getTextColor() || e.get("axisLine.lineStyle.color"),
            y = n.dataToCoord(l),
            x = [y, i.labelOffset + i.labelDirection * o],
            _ = new My({
          anid: "label_" + l,
          position: x,
          rotation: u.rotation,
          silent: d,
          z2: 10
        });

        Za(_.style, v, {
          text: f,
          textAlign: v.getShallow("align", !0) || u.textAlign,
          textVerticalAlign: v.getShallow("verticalAlign", !0) || v.getShallow("baseline", !0) || u.textVerticalAlign,
          textFill: "function" == typeof m ? m("category" === n.type ? g : "value" === n.type ? l + "" : l, s) : m
        }), p && (_.eventData = AS(e), _.eventData.targetType = "axisLabel", _.eventData.value = g), t._dumbGroup.add(_), _.updateTransform(), c.push(_), t.group.add(_), _.decomposeTransform();
      }), c;
    }
  }

  function Jc(t, e) {
    var i = {
      axesInfo: {},
      seriesInvolved: !1,
      coordSysAxesInfo: {},
      coordSysMap: {}
    };
    return td(i, t, e), i.seriesInvolved && id(i, t), i;
  }

  function td(t, e, i) {
    var n = e.getComponent("tooltip"),
        r = e.getComponent("axisPointer"),
        a = r.get("link", !0) || [],
        o = [];
    PS(i.getCoordinateSystems(), function (i) {
      function s(n, s, l) {
        var h = l.model.getModel("axisPointer", r),
            d = h.get("show");

        if (d && ("auto" !== d || n || ld(h))) {
          null == s && (s = h.get("triggerTooltip")), h = n ? ed(l, c, r, e, n, s) : h;
          var f = h.get("snap"),
              p = ud(l.model),
              g = s || f || "category" === l.type,
              v = t.axesInfo[p] = {
            key: p,
            axis: l,
            coordSys: i,
            axisPointerModel: h,
            triggerTooltip: s,
            involveSeries: g,
            snap: f,
            useHandle: ld(h),
            seriesModels: []
          };
          u[p] = v, t.seriesInvolved |= g;
          var m = nd(a, l);

          if (null != m) {
            var y = o[m] || (o[m] = {
              axesInfo: {}
            });
            y.axesInfo[p] = v, y.mapper = a[m].mapper, v.linkGroup = y;
          }
        }
      }

      if (i.axisPointerEnabled) {
        var l = ud(i.model),
            u = t.coordSysAxesInfo[l] = {};
        t.coordSysMap[l] = i;
        var h = i.model,
            c = h.getModel("tooltip", n);

        if (PS(i.getAxes(), OS(s, !1, null)), i.getTooltipAxes && n && c.get("show")) {
          var d = "axis" === c.get("trigger"),
              f = "cross" === c.get("axisPointer.type"),
              p = i.getTooltipAxes(c.get("axisPointer.axis"));
          (d || f) && PS(p.baseAxes, OS(s, f ? "cross" : !0, d)), f && PS(p.otherAxes, OS(s, "cross", !1));
        }
      }
    });
  }

  function ed(t, e, i, r, a, o) {
    var l = e.getModel("axisPointer"),
        u = {};
    PS(["type", "snap", "lineStyle", "shadowStyle", "label", "animation", "animationDurationUpdate", "animationEasingUpdate", "z"], function (t) {
      u[t] = n(l.get(t));
    }), u.snap = "category" !== t.type && !!o, "cross" === l.get("type") && (u.type = "line");
    var h = u.label || (u.label = {});

    if (null == h.show && (h.show = !1), "cross" === a) {
      var c = l.get("label.show");

      if (h.show = null != c ? c : !0, !o) {
        var d = u.lineStyle = l.get("crossStyle");
        d && s(h, d.textStyle);
      }
    }

    return t.model.getModel("axisPointer", new po(u, i, r));
  }

  function id(t, e) {
    e.eachSeries(function (e) {
      var i = e.coordinateSystem,
          n = e.get("tooltip.trigger", !0),
          r = e.get("tooltip.show", !0);
      i && "none" !== n && n !== !1 && "item" !== n && r !== !1 && e.get("axisPointer.show", !0) !== !1 && PS(t.coordSysAxesInfo[ud(i.model)], function (t) {
        var n = t.axis;
        i.getAxis(n.dim) === n && (t.seriesModels.push(e), null == t.seriesDataCount && (t.seriesDataCount = 0), t.seriesDataCount += e.getData().count());
      });
    }, this);
  }

  function nd(t, e) {
    for (var i = e.model, n = e.dim, r = 0; r < t.length; r++) {
      var a = t[r] || {};
      if (rd(a[n + "AxisId"], i.id) || rd(a[n + "AxisIndex"], i.componentIndex) || rd(a[n + "AxisName"], i.name)) return r;
    }
  }

  function rd(t, e) {
    return "all" === t || _(t) && u(t, e) >= 0 || t === e;
  }

  function ad(t) {
    var e = od(t);

    if (e) {
      var i = e.axisPointerModel,
          n = e.axis.scale,
          r = i.option,
          a = i.get("status"),
          o = i.get("value");
      null != o && (o = n.parse(o));
      var s = ld(i);
      null == a && (r.status = s ? "show" : "hide");
      var l = n.getExtent().slice();
      l[0] > l[1] && l.reverse(), (null == o || o > l[1]) && (o = l[1]), o < l[0] && (o = l[0]), r.value = o, s && (r.status = e.axis.scale.isBlank() ? "hide" : "show");
    }
  }

  function od(t) {
    var e = (t.ecModel.getComponent("axisPointer") || {}).coordSysAxesInfo;
    return e && e.axesInfo[ud(t)];
  }

  function sd(t) {
    var e = od(t);
    return e && e.axisPointerModel;
  }

  function ld(t) {
    return !!t.get("handle.show");
  }

  function ud(t) {
    return t.type + "||" + t.id;
  }

  function hd(t, e, i, n, r, a) {
    var o = LS.getAxisPointerClass(t.axisPointerClass);

    if (o) {
      var s = sd(e);
      s ? (t._axisPointer || (t._axisPointer = new o())).render(e, s, n, a) : cd(t, n);
    }
  }

  function cd(t, e, i) {
    var n = t._axisPointer;
    n && n.dispose(e, i), t._axisPointer = null;
  }

  function dd(t, e, i) {
    i = i || {};
    var n = t.coordinateSystem,
        r = e.axis,
        a = {},
        o = r.getAxesOnZeroOf()[0],
        s = r.position,
        l = o ? "onZero" : s,
        u = r.dim,
        h = n.getRect(),
        c = [h.x, h.x + h.width, h.y, h.y + h.height],
        d = {
      left: 0,
      right: 1,
      top: 0,
      bottom: 1,
      onZero: 2
    },
        f = e.get("offset") || 0,
        p = "x" === u ? [c[2] - f, c[3] + f] : [c[0] - f, c[1] + f];

    if (o) {
      var g = o.toGlobalCoord(o.dataToCoord(0));
      p[d.onZero] = Math.max(Math.min(g, p[1]), p[0]);
    }

    a.position = ["y" === u ? p[d[l]] : c[0], "x" === u ? p[d[l]] : c[3]], a.rotation = Math.PI / 2 * ("x" === u ? 0 : 1);
    var v = {
      top: -1,
      bottom: 1,
      left: -1,
      right: 1
    };
    a.labelDirection = a.tickDirection = a.nameDirection = v[s], a.labelOffset = o ? p[d[s]] - p[d.onZero] : 0, e.get("axisTick.inside") && (a.tickDirection = -a.tickDirection), A(i.labelInside, e.get("axisLabel.inside")) && (a.labelDirection = -a.labelDirection);
    var m = e.get("axisLabel.rotate");
    return a.labelRotate = "top" === l ? -m : m, a.z2 = 1, a;
  }

  function fd(t, e, i, n) {
    var r = i.axis;

    if (!r.scale.isBlank()) {
      var a = i.getModel("splitArea"),
          o = a.getModel("areaStyle"),
          l = o.get("color"),
          u = n.coordinateSystem.getRect(),
          h = r.getTicksCoords({
        tickModel: a,
        clamp: !0
      });

      if (h.length) {
        var c = l.length,
            d = t.__splitAreaColors,
            f = N(),
            p = 0;
        if (d) for (var g = 0; g < h.length; g++) {
          var v = d.get(h[g].tickValue);

          if (null != v) {
            p = (v + (c - 1) * g) % c;
            break;
          }
        }
        var m = r.toGlobalCoord(h[0].coord),
            y = o.getAreaStyle();
        l = _(l) ? l : [l];

        for (var g = 1; g < h.length; g++) {
          var x,
              w,
              b,
              S,
              M = r.toGlobalCoord(h[g].coord);
          r.isHorizontal() ? (x = m, w = u.y, b = M - x, S = u.height, m = x + b) : (x = u.x, w = m, b = u.width, S = M - w, m = w + S);
          var I = h[g - 1].tickValue;
          null != I && f.set(I, p), e.add(new Ey({
            anid: null != I ? "area_" + I : null,
            shape: {
              x: x,
              y: w,
              width: b,
              height: S
            },
            style: s({
              fill: l[p]
            }, y),
            silent: !0
          })), p = (p + 1) % c;
        }

        t.__splitAreaColors = f;
      }
    }
  }

  function pd(t) {
    t.__splitAreaColors = null;
  }

  function gd(t, e, i) {
    uv.call(this), this.updateData(t, e, i);
  }

  function vd(t) {
    return [t[0] / 2, t[1] / 2];
  }

  function md(t, e) {
    this.parent.drift(t, e);
  }

  function yd(t, e) {
    if (!this.incremental && !this.useHoverLayer) if ("emphasis" === e) {
      var i = this.__symbolOriginalScale,
          n = i[1] / i[0],
          r = {
        scale: [Math.max(1.1 * i[0], i[0] + 3), Math.max(1.1 * i[1], i[1] + 3 * n)]
      };
      this.animateTo(r, 400, "elasticOut");
    } else "normal" === e && this.animateTo({
      scale: this.__symbolOriginalScale
    }, 400, "elasticOut");
  }

  function xd(t) {
    this.group = new uv(), this._symbolCtor = t || gd;
  }

  function _d(t, e, i, n) {
    return !(!e || isNaN(e[0]) || isNaN(e[1]) || n.isIgnore && n.isIgnore(i) || n.clipShape && !n.clipShape.contain(e[0], e[1]) || "none" === t.getItemVisual(i, "symbol"));
  }

  function wd(t) {
    return null == t || S(t) || (t = {
      isIgnore: t
    }), t || {};
  }

  function bd(t) {
    var e = t.hostModel;
    return {
      itemStyle: e.getModel("itemStyle").getItemStyle(["color"]),
      hoverItemStyle: e.getModel("emphasis.itemStyle").getItemStyle(),
      symbolRotate: e.get("symbolRotate"),
      symbolOffset: e.get("symbolOffset"),
      hoverAnimation: e.get("hoverAnimation"),
      labelModel: e.getModel("label"),
      hoverLabelModel: e.getModel("emphasis.label"),
      cursorStyle: e.get("cursor")
    };
  }

  function Sd(t, e, i) {
    var n,
        r = t.getBaseAxis(),
        a = t.getOtherAxis(r),
        o = Md(a, i),
        s = r.dim,
        l = a.dim,
        u = e.mapDimension(l),
        h = e.mapDimension(s),
        c = "x" === l || "radius" === l ? 1 : 0,
        d = p(t.dimensions, function (t) {
      return e.mapDimension(t);
    }),
        f = e.getCalculationInfo("stackResultDimension");
    return (n |= lh(e, d[0])) && (d[0] = f), (n |= lh(e, d[1])) && (d[1] = f), {
      dataDimsForPoint: d,
      valueStart: o,
      valueAxisDim: l,
      baseAxisDim: s,
      stacked: !!n,
      valueDim: u,
      baseDim: h,
      baseDataOffset: c,
      stackedOverDimension: e.getCalculationInfo("stackedOverDimension")
    };
  }

  function Md(t, e) {
    var i = 0,
        n = t.scale.getExtent();
    return "start" === e ? i = n[0] : "end" === e ? i = n[1] : n[0] > 0 ? i = n[0] : n[1] < 0 && (i = n[1]), i;
  }

  function Id(t, e, i, n) {
    var r = 0 / 0;
    t.stacked && (r = i.get(i.getCalculationInfo("stackedOverDimension"), n)), isNaN(r) && (r = t.valueStart);
    var a = t.baseDataOffset,
        o = [];
    return o[a] = i.get(t.baseDim, n), o[1 - a] = r, e.dataToPoint(o);
  }

  function Cd(t, e) {
    var i = [];
    return e.diff(t).add(function (t) {
      i.push({
        cmd: "+",
        idx: t
      });
    }).update(function (t, e) {
      i.push({
        cmd: "=",
        idx: e,
        idx1: t
      });
    }).remove(function (t) {
      i.push({
        cmd: "-",
        idx: t
      });
    }).execute(), i;
  }

  function Td(t) {
    return isNaN(t[0]) || isNaN(t[1]);
  }

  function Ad(t, e, i, n, r, a, o, s, l, u) {
    return "none" !== u && u ? Dd.apply(this, arguments) : kd.apply(this, arguments);
  }

  function Dd(t, e, i, n, r, a, o, s, l, u, h) {
    for (var c = 0, d = i, f = 0; n > f; f++) {
      var p = e[d];
      if (d >= r || 0 > d) break;

      if (Td(p)) {
        if (h) {
          d += a;
          continue;
        }

        break;
      }

      if (d === i) t[a > 0 ? "moveTo" : "lineTo"](p[0], p[1]);else if (l > 0) {
        var g = e[c],
            v = "y" === u ? 1 : 0,
            m = (p[v] - g[v]) * l;
        qS($S, g), $S[v] = g[v] + m, qS(QS, p), QS[v] = p[v] - m, t.bezierCurveTo($S[0], $S[1], QS[0], QS[1], p[0], p[1]);
      } else t.lineTo(p[0], p[1]);
      c = d, d += a;
    }

    return f;
  }

  function kd(t, e, i, n, r, a, o, s, l, u, h) {
    for (var c = 0, d = i, f = 0; n > f; f++) {
      var p = e[d];
      if (d >= r || 0 > d) break;

      if (Td(p)) {
        if (h) {
          d += a;
          continue;
        }

        break;
      }

      if (d === i) t[a > 0 ? "moveTo" : "lineTo"](p[0], p[1]), qS($S, p);else if (l > 0) {
        var g = d + a,
            v = e[g];
        if (h) for (; v && Td(e[g]);) g += a, v = e[g];
        var m = .5,
            y = e[c],
            v = e[g];
        if (!v || Td(v)) qS(QS, p);else {
          Td(v) && !h && (v = p), U(KS, v, y);

          var x, _;

          if ("x" === u || "y" === u) {
            var w = "x" === u ? 0 : 1;
            x = Math.abs(p[w] - y[w]), _ = Math.abs(p[w] - v[w]);
          } else x = fg(p, y), _ = fg(p, v);

          m = _ / (_ + x), jS(QS, p, KS, -l * (1 - m));
        }
        YS($S, $S, s), US($S, $S, o), YS(QS, QS, s), US(QS, QS, o), t.bezierCurveTo($S[0], $S[1], QS[0], QS[1], p[0], p[1]), jS($S, p, KS, l * m);
      } else t.lineTo(p[0], p[1]);
      c = d, d += a;
    }

    return f;
  }

  function Pd(t, e) {
    var i = [1 / 0, 1 / 0],
        n = [-1 / 0, -1 / 0];
    if (e) for (var r = 0; r < t.length; r++) {
      var a = t[r];
      a[0] < i[0] && (i[0] = a[0]), a[1] < i[1] && (i[1] = a[1]), a[0] > n[0] && (n[0] = a[0]), a[1] > n[1] && (n[1] = a[1]);
    }
    return {
      min: e ? i : n,
      max: e ? n : i
    };
  }

  function Od(t, e) {
    if (t.length === e.length) {
      for (var i = 0; i < t.length; i++) {
        var n = t[i],
            r = e[i];
        if (n[0] !== r[0] || n[1] !== r[1]) return;
      }

      return !0;
    }
  }

  function Ld(t) {
    return "number" == typeof t ? t : t ? .5 : 0;
  }

  function zd(t, e, i) {
    if (!i.valueDim) return [];

    for (var n = [], r = 0, a = e.count(); a > r; r++) n.push(Id(i, t, e, r));

    return n;
  }

  function Bd(t, e, i) {
    for (var n = e.getBaseAxis(), r = "x" === n.dim || "radius" === n.dim ? 0 : 1, a = [], o = 0; o < t.length - 1; o++) {
      var s = t[o + 1],
          l = t[o];
      a.push(l);
      var u = [];

      switch (i) {
        case "end":
          u[r] = s[r], u[1 - r] = l[1 - r], a.push(u);
          break;

        case "middle":
          var h = (l[r] + s[r]) / 2,
              c = [];
          u[r] = c[r] = h, u[1 - r] = l[1 - r], c[1 - r] = s[1 - r], a.push(u), a.push(c);
          break;

        default:
          u[r] = l[r], u[1 - r] = s[1 - r], a.push(u);
      }
    }

    return t[o] && a.push(t[o]), a;
  }

  function Ed(t, e) {
    var i = t.getVisual("visualMeta");

    if (i && i.length && t.count() && "cartesian2d" === e.type) {
      for (var n, r, a = i.length - 1; a >= 0; a--) {
        var o = i[a].dimension,
            s = t.dimensions[o],
            l = t.getDimensionInfo(s);

        if (n = l && l.coordDim, "x" === n || "y" === n) {
          r = i[a];
          break;
        }
      }

      if (r) {
        var u = e.getAxis(n),
            h = p(r.stops, function (t) {
          return {
            coord: u.toGlobalCoord(u.dataToCoord(t.value)),
            color: t.color
          };
        }),
            c = h.length,
            d = r.outerColors.slice();
        c && h[0].coord > h[c - 1].coord && (h.reverse(), d.reverse());
        var g = 10,
            v = h[0].coord - g,
            m = h[c - 1].coord + g,
            y = m - v;
        if (.001 > y) return "transparent";
        f(h, function (t) {
          t.offset = (t.coord - v) / y;
        }), h.push({
          offset: c ? h[c - 1].offset : .5,
          color: d[1] || "transparent"
        }), h.unshift({
          offset: c ? h[0].offset : .5,
          color: d[0] || "transparent"
        });
        var x = new Zy(0, 0, 0, 0, h, !0);
        return x[n] = v, x[n + "2"] = m, x;
      }
    }
  }

  function Rd(t, e, i) {
    var n = t.get("showAllSymbol"),
        r = "auto" === n;

    if (!n || r) {
      var a = i.getAxesByScale("ordinal")[0];

      if (a && (!r || !Nd(a, e))) {
        var o = e.mapDimension(a.dim),
            s = {};
        return f(a.getViewLabels(), function (t) {
          s[t.tickValue] = 1;
        }), function (t) {
          return !s.hasOwnProperty(e.get(o, t));
        };
      }
    }
  }

  function Nd(t, e) {
    var i = t.getExtent(),
        n = Math.abs(i[1] - i[0]) / t.scale.count();
    isNaN(n) && (n = 0);

    for (var r = e.count(), a = Math.max(1, Math.round(r / 5)), o = 0; r > o; o += a) if (1.5 * gd.getSymbolSize(e, o)[t.isHorizontal() ? 1 : 0] > n) return !1;

    return !0;
  }

  function Fd(t, e, i) {
    if ("cartesian2d" === t.type) {
      var n = t.getBaseAxis().isHorizontal(),
          r = Dc(t, e, i);

      if (!i.get("clip", !0)) {
        var a = r.shape,
            o = Math.max(a.width, a.height);
        n ? (a.y -= o, a.height += 2 * o) : (a.x -= o, a.width += 2 * o);
      }

      return r;
    }

    return kc(t, e, i);
  }

  function Vd(t, e, i) {
    var n,
        r = {},
        a = "toggleSelected" === t;
    return i.eachComponent("legend", function (i) {
      a && null != n ? i[n ? "select" : "unSelect"](e.name) : "allSelect" === t || "inverseSelect" === t ? i[t]() : (i[t](e.name), n = i.isSelected(e.name));
      var o = i.getData();
      f(o, function (t) {
        var e = t.get("name");

        if ("\n" !== e && "" !== e) {
          var n = i.isSelected(e);
          r[e] = r.hasOwnProperty(e) ? r[e] && n : n;
        }
      });
    }), "allSelect" === t || "inverseSelect" === t ? {
      selected: r
    } : {
      name: e.name,
      selected: r
    };
  }

  function Wd(t, e) {
    var i = xx(e.get("padding")),
        n = e.getItemStyle(["color", "opacity"]);
    n.fill = e.get("backgroundColor");
    var t = new Ey({
      shape: {
        x: t.x - i[3],
        y: t.y - i[0],
        width: t.width + i[1] + i[3],
        height: t.height + i[0] + i[2],
        r: e.get("borderRadius")
      },
      style: n,
      silent: !0,
      z2: -1
    });
    return t;
  }

  function Gd(t, e, i, n, r, a) {
    var o;
    return "line" !== e && e.indexOf("empty") < 0 ? (o = i.getItemStyle(), t.style.stroke = n, a || (o.stroke = r)) : o = i.getItemStyle(["borderWidth", "borderColor"]), t.setStyle(o);
  }

  function Hd(t, e, i, n) {
    Xd(t, e, i, n), i.dispatchAction({
      type: "legendToggleSelect",
      name: null != t ? t : e
    }), Zd(t, e, i, n);
  }

  function Zd(t, e, i, n) {
    var r = i.getZr().storage.getDisplayList()[0];
    r && r.useHoverLayer || i.dispatchAction({
      type: "highlight",
      seriesName: t,
      name: e,
      excludeSeriesId: n
    });
  }

  function Xd(t, e, i, n) {
    var r = i.getZr().storage.getDisplayList()[0];
    r && r.useHoverLayer || i.dispatchAction({
      type: "downplay",
      seriesName: t,
      name: e,
      excludeSeriesId: n
    });
  }

  function Yd(t, e, i) {
    var n = t.getOrient(),
        r = [1, 1];
    r[n.index] = 0, $o(e, i, {
      type: "box",
      ignoreSize: r
    });
  }

  function Ud(t, e, i, n, r) {
    var a = t.axis;

    if (!a.scale.isBlank() && a.containData(e)) {
      if (!t.involveSeries) return void i.showPointer(t, e);
      var s = jd(e, t),
          l = s.payloadBatch,
          u = s.snapToValue;
      l[0] && null == r.seriesIndex && o(r, l[0]), !n && t.snap && a.containData(u) && null != u && (e = u), i.showPointer(t, e, l, r), i.showTooltip(t, s, u);
    }
  }

  function jd(t, e) {
    var i = e.axis,
        n = i.dim,
        r = t,
        a = [],
        o = Number.MAX_VALUE,
        s = -1;
    return _M(e.seriesModels, function (e) {
      var l,
          u,
          h = e.getData().mapDimension(n, !0);

      if (e.getAxisTooltipData) {
        var c = e.getAxisTooltipData(h, t, i);
        u = c.dataIndices, l = c.nestestValue;
      } else {
        if (u = e.getData().indicesOfNearest(h[0], t, "category" === i.type ? .5 : null), !u.length) return;
        l = e.getData().get(h[0], u[0]);
      }

      if (null != l && isFinite(l)) {
        var d = t - l,
            f = Math.abs(d);
        o >= f && ((o > f || d >= 0 && 0 > s) && (o = f, s = d, r = l, a.length = 0), _M(u, function (t) {
          a.push({
            seriesIndex: e.seriesIndex,
            dataIndexInside: t,
            dataIndex: e.getData().getRawIndex(t)
          });
        }));
      }
    }), {
      payloadBatch: a,
      snapToValue: r
    };
  }

  function qd(t, e, i, n) {
    t[e.key] = {
      value: i,
      payloadBatch: n
    };
  }

  function Kd(t, e, i, n) {
    var r = i.payloadBatch,
        a = e.axis,
        o = a.model,
        s = e.axisPointerModel;

    if (e.triggerTooltip && r.length) {
      var l = e.coordSys.model,
          u = ud(l),
          h = t.map[u];
      h || (h = t.map[u] = {
        coordSysId: l.id,
        coordSysIndex: l.componentIndex,
        coordSysType: l.type,
        coordSysMainType: l.mainType,
        dataByAxis: []
      }, t.list.push(h)), h.dataByAxis.push({
        axisDim: a.dim,
        axisIndex: o.componentIndex,
        axisType: o.type,
        axisId: o.id,
        value: n,
        valueLabelOpt: {
          precision: s.get("label.precision"),
          formatter: s.get("label.formatter")
        },
        seriesDataIndices: r.slice()
      });
    }
  }

  function $d(t, e, i) {
    var n = i.axesInfo = [];

    _M(e, function (e, i) {
      var r = e.axisPointerModel.option,
          a = t[i];
      a ? (!e.useHandle && (r.status = "show"), r.value = a.value, r.seriesDataIndices = (a.payloadBatch || []).slice()) : !e.useHandle && (r.status = "hide"), "show" === r.status && n.push({
        axisDim: e.axis.dim,
        axisIndex: e.axis.model.componentIndex,
        value: r.value
      });
    });
  }

  function Qd(t, e, i, n) {
    if (nf(e) || !t.list.length) return void n({
      type: "hideTip"
    });
    var r = ((t.list[0].dataByAxis[0] || {}).seriesDataIndices || [])[0] || {};
    n({
      type: "showTip",
      escapeConnect: !0,
      x: e[0],
      y: e[1],
      tooltipOption: i.tooltipOption,
      position: i.position,
      dataIndexInside: r.dataIndexInside,
      dataIndex: r.dataIndex,
      seriesIndex: r.seriesIndex,
      dataByCoordSys: t.list
    });
  }

  function Jd(t, e, i) {
    var n = i.getZr(),
        r = "axisPointerLastHighlights",
        a = bM(n)[r] || {},
        o = bM(n)[r] = {};

    _M(t, function (t) {
      var e = t.axisPointerModel.option;
      "show" === e.status && _M(e.seriesDataIndices, function (t) {
        var e = t.seriesIndex + " | " + t.dataIndex;
        o[e] = t;
      });
    });

    var s = [],
        l = [];
    f(a, function (t, e) {
      !o[e] && l.push(t);
    }), f(o, function (t, e) {
      !a[e] && s.push(t);
    }), l.length && i.dispatchAction({
      type: "downplay",
      escapeConnect: !0,
      batch: l
    }), s.length && i.dispatchAction({
      type: "highlight",
      escapeConnect: !0,
      batch: s
    });
  }

  function tf(t, e) {
    for (var i = 0; i < (t || []).length; i++) {
      var n = t[i];
      if (e.axis.dim === n.axisDim && e.axis.model.componentIndex === n.axisIndex) return n;
    }
  }

  function ef(t) {
    var e = t.axis.model,
        i = {},
        n = i.axisDim = t.axis.dim;
    return i.axisIndex = i[n + "AxisIndex"] = e.componentIndex, i.axisName = i[n + "AxisName"] = e.name, i.axisId = i[n + "AxisId"] = e.id, i;
  }

  function nf(t) {
    return !t || null == t[0] || isNaN(t[0]) || null == t[1] || isNaN(t[1]);
  }

  function rf(t, e, i) {
    if (!qp.node) {
      var n = e.getZr();
      MM(n).records || (MM(n).records = {}), af(n, e);
      var r = MM(n).records[t] || (MM(n).records[t] = {});
      r.handler = i;
    }
  }

  function af(t, e) {
    function i(i, n) {
      t.on(i, function (i) {
        var r = uf(e);
        IM(MM(t).records, function (t) {
          t && n(t, i, r.dispatchAction);
        }), of(r.pendings, e);
      });
    }

    MM(t).initialized || (MM(t).initialized = !0, i("click", x(lf, "click")), i("mousemove", x(lf, "mousemove")), i("globalout", sf));
  }

  function of(t, e) {
    var i,
        n = t.showTip.length,
        r = t.hideTip.length;
    n ? i = t.showTip[n - 1] : r && (i = t.hideTip[r - 1]), i && (i.dispatchAction = null, e.dispatchAction(i));
  }

  function sf(t, e, i) {
    t.handler("leave", null, i);
  }

  function lf(t, e, i, n) {
    e.handler(t, i, n);
  }

  function uf(t) {
    var e = {
      showTip: [],
      hideTip: []
    },
        _i2 = function i(n) {
      var r = e[n.type];
      r ? r.push(n) : (n.dispatchAction = _i2, t.dispatchAction(n));
    };

    return {
      dispatchAction: _i2,
      pendings: e
    };
  }

  function hf(t, e) {
    if (!qp.node) {
      var i = e.getZr(),
          n = (MM(i).records || {})[t];
      n && (MM(i).records[t] = null);
    }
  }

  function cf() {}

  function df(t, e, i, n) {
    ff(TM(i).lastProp, n) || (TM(i).lastProp = n, e ? to(i, n, t) : (i.stopAnimation(), i.attr(n)));
  }

  function ff(t, e) {
    if (S(t) && S(e)) {
      var i = !0;
      return f(e, function (e, n) {
        i = i && ff(t[n], e);
      }), !!i;
    }

    return t === e;
  }

  function pf(t, e) {
    t[e.get("label.show") ? "show" : "hide"]();
  }

  function gf(t) {
    return {
      position: t.position.slice(),
      rotation: t.rotation || 0
    };
  }

  function vf(t, e, i) {
    var n = e.get("z"),
        r = e.get("zlevel");
    t && t.traverse(function (t) {
      "group" !== t.type && (null != n && (t.z = n), null != r && (t.zlevel = r), t.silent = i);
    });
  }

  function mf(t) {
    var e,
        i = t.get("type"),
        n = t.getModel(i + "Style");
    return "line" === i ? (e = n.getLineStyle(), e.fill = null) : "shadow" === i && (e = n.getAreaStyle(), e.stroke = null), e;
  }

  function yf(t, e, i, n, r) {
    var a = i.get("value"),
        o = _f(a, e.axis, e.ecModel, i.get("seriesDataIndices"), {
      precision: i.get("label.precision"),
      formatter: i.get("label.formatter")
    }),
        s = i.getModel("label"),
        l = xx(s.get("padding") || 0),
        u = s.getFont(),
        h = Xi(o, u),
        c = r.position,
        d = h.width + l[1] + l[3],
        f = h.height + l[0] + l[2],
        p = r.align;

    "right" === p && (c[0] -= d), "center" === p && (c[0] -= d / 2);
    var g = r.verticalAlign;
    "bottom" === g && (c[1] -= f), "middle" === g && (c[1] -= f / 2), xf(c, d, f, n);
    var v = s.get("backgroundColor");
    v && "auto" !== v || (v = e.get("axisLine.lineStyle.color")), t.label = {
      shape: {
        x: 0,
        y: 0,
        width: d,
        height: f,
        r: s.get("borderRadius")
      },
      position: c.slice(),
      style: {
        text: o,
        textFont: u,
        textFill: s.getTextColor(),
        textPosition: "inside",
        textPadding: l,
        fill: v,
        stroke: s.get("borderColor") || "transparent",
        lineWidth: s.get("borderWidth") || 0,
        shadowBlur: s.get("shadowBlur"),
        shadowColor: s.get("shadowColor"),
        shadowOffsetX: s.get("shadowOffsetX"),
        shadowOffsetY: s.get("shadowOffsetY")
      },
      z2: 10
    };
  }

  function xf(t, e, i, n) {
    var r = n.getWidth(),
        a = n.getHeight();
    t[0] = Math.min(t[0] + e, r) - e, t[1] = Math.min(t[1] + i, a) - i, t[0] = Math.max(t[0], 0), t[1] = Math.max(t[1], 0);
  }

  function _f(t, e, i, n, r) {
    t = e.scale.parse(t);
    var a = e.scale.getLabel(t, {
      precision: r.precision
    }),
        o = r.formatter;

    if (o) {
      var s = {
        value: Fh(e, t),
        axisDimension: e.dim,
        axisIndex: e.index,
        seriesData: []
      };
      f(n, function (t) {
        var e = i.getSeriesByIndex(t.seriesIndex),
            n = t.dataIndexInside,
            r = e && e.getDataParams(n);
        r && s.seriesData.push(r);
      }), b(o) ? a = o.replace("{value}", a) : w(o) && (a = o(s));
    }

    return a;
  }

  function wf(t, e, i) {
    var n = Le();
    return Ne(n, n, i.rotation), Re(n, n, i.position), no([t.dataToCoord(e), (i.labelOffset || 0) + (i.labelDirection || 1) * (i.labelMargin || 0)], n);
  }

  function bf(t, e, i, n, r, a) {
    var o = CS.innerTextLayout(i.rotation, 0, i.labelDirection);
    i.labelMargin = r.get("label.margin"), yf(e, n, r, a, {
      position: wf(n.axis, t, i),
      align: o.textAlign,
      verticalAlign: o.textVerticalAlign
    });
  }

  function Sf(t, e, i) {
    return i = i || 0, {
      x1: t[i],
      y1: t[1 - i],
      x2: e[i],
      y2: e[1 - i]
    };
  }

  function Mf(t, e, i) {
    return i = i || 0, {
      x: t[i],
      y: t[1 - i],
      width: e[i],
      height: e[1 - i]
    };
  }

  function If(t, e) {
    var i = {};
    return i[e.dim + "AxisIndex"] = e.index, t.getCartesian(i);
  }

  function Cf(t) {
    return "x" === t.dim ? 0 : 1;
  }

  function Tf(t) {
    var e = "cubic-bezier(0.23, 1, 0.32, 1)",
        i = "left " + t + "s " + e + ",top " + t + "s " + e;
    return p(zM, function (t) {
      return t + "transition:" + i;
    }).join(";");
  }

  function Af(t) {
    var e = [],
        i = t.get("fontSize"),
        n = t.getTextColor();
    return n && e.push("color:" + n), e.push("font:" + t.getFont()), i && e.push("line-height:" + Math.round(3 * i / 2) + "px"), OM(["decoration", "align"], function (i) {
      var n = t.get(i);
      n && e.push("text-" + i + ":" + n);
    }), e.join(";");
  }

  function Df(t) {
    var e = [],
        i = t.get("transitionDuration"),
        n = t.get("backgroundColor"),
        r = t.getModel("textStyle"),
        a = t.get("padding");
    return i && e.push(Tf(i)), n && (qp.canvasSupported ? e.push("background-Color:" + n) : (e.push("background-Color:#" + ri(n)), e.push("filter:alpha(opacity=70)"))), OM(["width", "color", "radius"], function (i) {
      var n = "border-" + i,
          r = LM(n),
          a = t.get(r);
      null != a && e.push(n + ":" + a + ("color" === i ? "" : "px"));
    }), e.push(Af(r)), null != a && e.push("padding:" + xx(a).join("px ") + "px"), e.join(";") + ";";
  }

  function kf(t, e, i, n, r) {
    var a = e && e.painter;

    if (i) {
      var o = a && a.getViewportRoot();
      o && pe(t, o, document.body, n, r);
    } else {
      t[0] = n, t[1] = r;
      var s = a && a.getViewportRootOffset();
      s && (t[0] += s.offsetLeft, t[1] += s.offsetTop);
    }
  }

  function Pf(t, e, i) {
    if (qp.wxa) return null;
    var n = document.createElement("div");
    n.domBelongToZr = !0, this.el = n;
    var r = this._zr = e.getZr(),
        a = this._appendToBody = i && i.appendToBody;
    this._styleCoord = [0, 0], kf(this._styleCoord, r, a, e.getWidth() / 2, e.getHeight() / 2), a ? document.body.appendChild(n) : t.appendChild(n), this._container = t, this._show = !1, this._hideTimeout;
    var o = this;
    n.onmouseenter = function () {
      o._enterable && (clearTimeout(o._hideTimeout), o._show = !0), o._inContent = !0;
    }, n.onmousemove = function (t) {
      if (t = t || window.event, !o._enterable) {
        var e = r.handler,
            i = r.painter.getViewportRoot();
        be(i, t, !0), e.dispatch("mousemove", t);
      }
    }, n.onmouseleave = function () {
      o._enterable && o._show && o.hideLater(o._hideDelay), o._inContent = !1;
    };
  }

  function Of(t) {
    this._zr = t.getZr(), this._show = !1, this._hideTimeout;
  }

  function Lf(t) {
    for (var e = t.pop(); t.length;) {
      var i = t.pop();
      i && (po.isInstance(i) && (i = i.get("tooltip", !0)), "string" == typeof i && (i = {
        formatter: i
      }), e = new po(i, e, e.ecModel));
    }

    return e;
  }

  function zf(t, e) {
    return t.dispatchAction || y(e.dispatchAction, e);
  }

  function Bf(t, e, i, n, r, a, o) {
    var s = i.getOuterSize(),
        l = s.width,
        u = s.height;
    return null != a && (t + l + a > n ? t -= l + a : t += a), null != o && (e + u + o > r ? e -= u + o : e += o), [t, e];
  }

  function Ef(t, e, i, n, r) {
    var a = i.getOuterSize(),
        o = a.width,
        s = a.height;
    return t = Math.min(t + o, n) - o, e = Math.min(e + s, r) - s, t = Math.max(t, 0), e = Math.max(e, 0), [t, e];
  }

  function Rf(t, e, i) {
    var n = i[0],
        r = i[1],
        a = 5,
        o = 0,
        s = 0,
        l = e.width,
        u = e.height;

    switch (t) {
      case "inside":
        o = e.x + l / 2 - n / 2, s = e.y + u / 2 - r / 2;
        break;

      case "top":
        o = e.x + l / 2 - n / 2, s = e.y - r - a;
        break;

      case "bottom":
        o = e.x + l / 2 - n / 2, s = e.y + u + a;
        break;

      case "left":
        o = e.x - n - a, s = e.y + u / 2 - r / 2;
        break;

      case "right":
        o = e.x + l + a, s = e.y + u / 2 - r / 2;
    }

    return [o, s];
  }

  function Nf(t) {
    return "center" === t || "middle" === t;
  }

  function Ff(t) {
    er(t, "label", ["show"]);
  }

  function Vf(t) {
    return !(isNaN(parseFloat(t.x)) && isNaN(parseFloat(t.y)));
  }

  function Wf(t) {
    return !isNaN(parseFloat(t.x)) && !isNaN(parseFloat(t.y));
  }

  function Gf(t, e, i, n, r, a) {
    var o = [],
        s = lh(e, n),
        l = s ? e.getCalculationInfo("stackResultDimension") : n,
        u = jf(e, l, t),
        h = e.indicesOfNearest(l, u)[0];
    o[r] = e.get(i, h), o[a] = e.get(l, h);
    var c = e.get(n, h),
        d = Io(e.get(n, h));
    return d = Math.min(d, 20), d >= 0 && (o[a] = +o[a].toFixed(d)), [o, c];
  }

  function Hf(t, e) {
    var i = t.getData(),
        r = t.coordinateSystem;

    if (e && !Wf(e) && !_(e.coord) && r) {
      var a = r.dimensions,
          o = Zf(e, i, r, t);

      if (e = n(e), e.type && XM[e.type] && o.baseAxis && o.valueAxis) {
        var s = HM(a, o.baseAxis.dim),
            l = HM(a, o.valueAxis.dim),
            u = XM[e.type](i, o.baseDataDim, o.valueDataDim, s, l);
        e.coord = u[0], e.value = u[1];
      } else {
        for (var h = [null != e.xAxis ? e.xAxis : e.radiusAxis, null != e.yAxis ? e.yAxis : e.angleAxis], c = 0; 2 > c; c++) XM[h[c]] && (h[c] = jf(i, i.mapDimension(a[c]), h[c]));

        e.coord = h;
      }
    }

    return e;
  }

  function Zf(t, e, i, n) {
    var r = {};
    return null != t.valueIndex || null != t.valueDim ? (r.valueDataDim = null != t.valueIndex ? e.getDimension(t.valueIndex) : t.valueDim, r.valueAxis = i.getAxis(Xf(n, r.valueDataDim)), r.baseAxis = i.getOtherAxis(r.valueAxis), r.baseDataDim = e.mapDimension(r.baseAxis.dim)) : (r.baseAxis = n.getBaseAxis(), r.valueAxis = i.getOtherAxis(r.baseAxis), r.baseDataDim = e.mapDimension(r.baseAxis.dim), r.valueDataDim = e.mapDimension(r.valueAxis.dim)), r;
  }

  function Xf(t, e) {
    var i = t.getData(),
        n = i.dimensions;
    e = i.getDimension(e);

    for (var r = 0; r < n.length; r++) {
      var a = i.getDimensionInfo(n[r]);
      if (a.name === e) return a.coordDim;
    }
  }

  function Yf(t, e) {
    return t && t.containData && e.coord && !Vf(e) ? t.containData(e.coord) : !0;
  }

  function Uf(t, e, i, n) {
    return 2 > n ? t.coord && t.coord[n] : t.value;
  }

  function jf(t, e, i) {
    if ("average" === i) {
      var n = 0,
          r = 0;
      return t.each(e, function (t) {
        isNaN(t) || (n += t, r++);
      }), n / r;
    }

    return "median" === i ? t.getMedian(e) : t.getDataExtent(e, !0)["max" === i ? 1 : 0];
  }

  function qf(t) {
    return isNaN(+t.cpx1) || isNaN(+t.cpy1);
  }

  function Kf(t) {
    return "_" + t + "Type";
  }

  function $f(t, e, i) {
    var n = e.getItemVisual(i, "color"),
        r = e.getItemVisual(i, t),
        a = e.getItemVisual(i, t + "Size");

    if (r && "none" !== r) {
      _(a) || (a = [a, a]);
      var o = Xh(r, -a[0] / 2, -a[1] / 2, a[0], a[1], n);
      return o.name = t, o;
    }
  }

  function Qf(t) {
    var e = new jM({
      name: "line",
      subPixelOptimize: !0
    });
    return Jf(e.shape, t), e;
  }

  function Jf(t, e) {
    t.x1 = e[0][0], t.y1 = e[0][1], t.x2 = e[1][0], t.y2 = e[1][1], t.percent = 1;
    var i = e[2];
    i ? (t.cpx1 = i[0], t.cpy1 = i[1]) : (t.cpx1 = 0 / 0, t.cpy1 = 0 / 0);
  }

  function tp() {
    var t = this,
        e = t.childOfName("fromSymbol"),
        i = t.childOfName("toSymbol"),
        n = t.childOfName("label");

    if (e || i || !n.ignore) {
      for (var r = 1, a = this.parent; a;) a.scale && (r /= a.scale[0]), a = a.parent;

      var o = t.childOfName("line");

      if (this.__dirty || o.__dirty) {
        var s = o.shape.percent,
            l = o.pointAt(0),
            u = o.pointAt(s),
            h = U([], u, l);

        if (te(h, h), e) {
          e.attr("position", l);
          var c = o.tangentAt(0);
          e.attr("rotation", Math.PI / 2 - Math.atan2(c[1], c[0])), e.attr("scale", [r * s, r * s]);
        }

        if (i) {
          i.attr("position", u);
          var c = o.tangentAt(1);
          i.attr("rotation", -Math.PI / 2 - Math.atan2(c[1], c[0])), i.attr("scale", [r * s, r * s]);
        }

        if (!n.ignore) {
          n.attr("position", u);
          var d,
              f,
              p,
              g,
              v = n.__labelDistance,
              m = v[0] * r,
              y = v[1] * r,
              x = s / 2,
              c = o.tangentAt(x),
              _ = [c[1], -c[0]],
              w = o.pointAt(x);
          _[1] > 0 && (_[0] = -_[0], _[1] = -_[1]);
          var b = c[0] < 0 ? -1 : 1;

          if ("start" !== n.__position && "end" !== n.__position) {
            var S = -Math.atan2(c[1], c[0]);
            u[0] < l[0] && (S = Math.PI + S), n.attr("rotation", S);
          }

          var M;

          switch (n.__position) {
            case "insideStartTop":
            case "insideMiddleTop":
            case "insideEndTop":
            case "middle":
              M = -y, p = "bottom";
              break;

            case "insideStartBottom":
            case "insideMiddleBottom":
            case "insideEndBottom":
              M = y, p = "top";
              break;

            default:
              M = 0, p = "middle";
          }

          switch (n.__position) {
            case "end":
              d = [h[0] * m + u[0], h[1] * y + u[1]], f = h[0] > .8 ? "left" : h[0] < -.8 ? "right" : "center", p = h[1] > .8 ? "top" : h[1] < -.8 ? "bottom" : "middle";
              break;

            case "start":
              d = [-h[0] * m + l[0], -h[1] * y + l[1]], f = h[0] > .8 ? "right" : h[0] < -.8 ? "left" : "center", p = h[1] > .8 ? "bottom" : h[1] < -.8 ? "top" : "middle";
              break;

            case "insideStartTop":
            case "insideStart":
            case "insideStartBottom":
              d = [m * b + l[0], l[1] + M], f = c[0] < 0 ? "right" : "left", g = [-m * b, -M];
              break;

            case "insideMiddleTop":
            case "insideMiddle":
            case "insideMiddleBottom":
            case "middle":
              d = [w[0], w[1] + M], f = "center", g = [0, -M];
              break;

            case "insideEndTop":
            case "insideEnd":
            case "insideEndBottom":
              d = [-m * b + u[0], u[1] + M], f = c[0] >= 0 ? "right" : "left", g = [m * b, -M];
          }

          n.attr({
            style: {
              textVerticalAlign: n.__verticalAlign || p,
              textAlign: n.__textAlign || f
            },
            position: d,
            scale: [r, r],
            origin: g
          });
        }
      }
    }
  }

  function ep(t, e, i) {
    uv.call(this), this._createLine(t, e, i);
  }

  function ip(t) {
    this._ctor = t || ep, this.group = new uv();
  }

  function np(t, e, i, n) {
    var r = e.getItemLayout(i);

    if (sp(r)) {
      var a = new t._ctor(e, i, n);
      e.setItemGraphicEl(i, a), t.group.add(a);
    }
  }

  function rp(t, e, i, n, r, a) {
    var o = e.getItemGraphicEl(n);
    return sp(i.getItemLayout(r)) ? (o ? o.updateData(i, r, a) : o = new t._ctor(i, r, a), i.setItemGraphicEl(r, o), void t.group.add(o)) : void t.group.remove(o);
  }

  function ap(t) {
    var e = t.hostModel;
    return {
      lineStyle: e.getModel("lineStyle").getLineStyle(),
      hoverLineStyle: e.getModel("emphasis.lineStyle").getLineStyle(),
      labelModel: e.getModel("label"),
      hoverLabelModel: e.getModel("emphasis.label")
    };
  }

  function op(t) {
    return isNaN(t[0]) || isNaN(t[1]);
  }

  function sp(t) {
    return !op(t[0]) && !op(t[1]);
  }

  function lp(t) {
    return !isNaN(t) && !isFinite(t);
  }

  function up(t, e, i, n) {
    var r = 1 - t,
        a = n.dimensions[t];
    return lp(e[r]) && lp(i[r]) && e[t] === i[t] && n.getAxis(a).containData(e[t]);
  }

  function hp(t, e) {
    if ("cartesian2d" === t.type) {
      var i = e[0].coord,
          n = e[1].coord;
      if (i && n && (up(1, i, n, t) || up(0, i, n, t))) return !0;
    }

    return Yf(t, e[0]) && Yf(t, e[1]);
  }

  function cp(t, e, i, n, r) {
    var a,
        o = n.coordinateSystem,
        s = t.getItemModel(e),
        l = bo(s.get("x"), r.getWidth()),
        u = bo(s.get("y"), r.getHeight());

    if (isNaN(l) || isNaN(u)) {
      if (n.getMarkerPosition) a = n.getMarkerPosition(t.getValues(t.dimensions, e));else {
        var h = o.dimensions,
            c = t.get(h[0], e),
            d = t.get(h[1], e);
        a = o.dataToPoint([c, d]);
      }

      if ("cartesian2d" === o.type) {
        var f = o.getAxis("x"),
            p = o.getAxis("y"),
            h = o.dimensions;
        lp(t.get(h[0], e)) ? a[0] = f.toGlobalCoord(f.getExtent()[i ? 0 : 1]) : lp(t.get(h[1], e)) && (a[1] = p.toGlobalCoord(p.getExtent()[i ? 0 : 1]));
      }

      isNaN(l) || (a[0] = l), isNaN(u) || (a[1] = u);
    } else a = [l, u];

    t.setItemLayout(e, a);
  }

  function dp(t, e, i) {
    var n;
    n = t ? p(t && t.dimensions, function (t) {
      var i = e.getData().getDimensionInfo(e.getData().mapDimension(t)) || {};
      return s({
        name: t
      }, i);
    }) : [{
      name: "value",
      type: "float"
    }];
    var r = new nb(n, i),
        a = new nb(n, i),
        o = new nb([], i),
        l = p(i.get("data"), x(JM, e, t, i));
    t && (l = v(l, x(hp, t)));
    var u = t ? Uf : function (t) {
      return t.value;
    };
    return r.initData(p(l, function (t) {
      return t[0];
    }), null, u), a.initData(p(l, function (t) {
      return t[1];
    }), null, u), o.initData(p(l, function (t) {
      return t[2];
    })), o.hasItemOption = !0, {
      from: r,
      to: a,
      line: o
    };
  }

  function fp(t) {
    return u(eI, t) >= 0;
  }

  function pp(t, e) {
    t = t.slice();
    var i = p(t, Yo);
    e = (e || []).slice();
    var n = p(e, Yo);
    return function (r, a) {
      f(t, function (t, o) {
        for (var s = {
          name: t,
          capital: i[o]
        }, l = 0; l < e.length; l++) s[e[l]] = t + n[l];

        r.call(a, s);
      });
    };
  }

  function gp(t, e, i) {
    function n(t, e) {
      return u(e.nodes, t) >= 0;
    }

    function r(t, n) {
      var r = !1;
      return e(function (e) {
        f(i(t, e) || [], function (t) {
          n.records[e.name][t] && (r = !0);
        });
      }), r;
    }

    function a(t, n) {
      n.nodes.push(t), e(function (e) {
        f(i(t, e) || [], function (t) {
          n.records[e.name][t] = !0;
        });
      });
    }

    return function (i) {
      function o(t) {
        !n(t, s) && r(t, s) && (a(t, s), l = !0);
      }

      var s = {
        nodes: [],
        records: {}
      };
      if (e(function (t) {
        s.records[t.name] = {};
      }), !i) return s;
      a(i, s);
      var l;

      do l = !1, t(o); while (l);

      return s;
    };
  }

  function vp(t, e) {
    var i = t[e] - t[1 - e];
    return {
      span: Math.abs(i),
      sign: i > 0 ? -1 : 0 > i ? 1 : e ? -1 : 1
    };
  }

  function mp(t, e) {
    return Math.min(null != e[1] ? e[1] : 1 / 0, Math.max(null != e[0] ? e[0] : -1 / 0, t));
  }

  function yp(t, e, i) {
    var n = [1 / 0, -1 / 0];
    return rI(i, function (t) {
      var i = t.getData();
      i && rI(i.mapDimension(e, !0), function (t) {
        var e = i.getApproximateExtent(t);
        e[0] < n[0] && (n[0] = e[0]), e[1] > n[1] && (n[1] = e[1]);
      });
    }), n[1] < n[0] && (n = [0 / 0, 0 / 0]), xp(t, n), n;
  }

  function xp(t, e) {
    var i = t.getAxisModel(),
        n = i.getMin(!0),
        r = "category" === i.get("type"),
        a = r && i.getCategories().length;
    null != n && "dataMin" !== n && "function" != typeof n ? e[0] = n : r && (e[0] = a > 0 ? 0 : 0 / 0);
    var o = i.getMax(!0);
    return null != o && "dataMax" !== o && "function" != typeof o ? e[1] = o : r && (e[1] = a > 0 ? a - 1 : 0 / 0), i.get("scale", !0) || (e[0] > 0 && (e[0] = 0), e[1] < 0 && (e[1] = 0)), e;
  }

  function _p(t, e) {
    var i = t.getAxisModel(),
        n = t._percentWindow,
        r = t._valueWindow;

    if (n) {
      var a = To(r, [0, 500]);
      a = Math.min(a, 20);
      var o = e || 0 === n[0] && 100 === n[1];
      i.setRange(o ? null : +r[0].toFixed(a), o ? null : +r[1].toFixed(a));
    }
  }

  function wp(t) {
    var e = t._minMaxSpan = {},
        i = t._dataZoomModel,
        n = t._dataExtent;
    rI(["min", "max"], function (r) {
      var a = i.get(r + "Span"),
          o = i.get(r + "ValueSpan");
      null != o && (o = t.getAxisModel().axis.scale.parse(o)), null != o ? a = wo(n[0] + o, n, [0, 100], !0) : null != a && (o = wo(a, [0, 100], n, !0) - n[0]), e[r + "Span"] = a, e[r + "ValueSpan"] = o;
    });
  }

  function bp(t) {
    var e = {};
    return sI(["start", "end", "startValue", "endValue", "throttle"], function (i) {
      t.hasOwnProperty(i) && (e[i] = t[i]);
    }), e;
  }

  function Sp(t, e) {
    var i = t._rangePropMode,
        n = t.get("rangeMode");
    sI([["start", "startValue"], ["end", "endValue"]], function (t, r) {
      var a = null != e[t[0]],
          o = null != e[t[1]];
      a && !o ? i[r] = "percent" : !a && o ? i[r] = "value" : n ? i[r] = n[r] : a && (i[r] = "percent");
    });
  }

  function Mp(t) {
    var e = {
      x: "y",
      y: "x",
      radius: "angle",
      angle: "radius"
    };
    return e[t];
  }

  function Ip(t) {
    return "vertical" === t ? "ns-resize" : "ew-resize";
  }

  function Cp(t, e) {
    return !!Tp(t)[e];
  }

  function Tp(t) {
    return t[MI] || (t[MI] = {});
  }

  function Ap(t) {
    this.pointerChecker, this._zr = t, this._opt = {};
    var e = y,
        i = e(Dp, this),
        r = e(kp, this),
        a = e(Pp, this),
        o = e(Op, this),
        l = e(Lp, this);
    mg.call(this), this.setPointerChecker = function (t) {
      this.pointerChecker = t;
    }, this.enable = function (e, u) {
      this.disable(), this._opt = s(n(u) || {}, {
        zoomOnMouseWheel: !0,
        moveOnMouseMove: !0,
        moveOnMouseWheel: !1,
        preventDefaultMouseMove: !0
      }), null == e && (e = !0), (e === !0 || "move" === e || "pan" === e) && (t.on("mousedown", i), t.on("mousemove", r), t.on("mouseup", a)), (e === !0 || "scale" === e || "zoom" === e) && (t.on("mousewheel", o), t.on("pinch", l));
    }, this.disable = function () {
      t.off("mousedown", i), t.off("mousemove", r), t.off("mouseup", a), t.off("mousewheel", o), t.off("pinch", l);
    }, this.dispose = this.disable, this.isDragging = function () {
      return this._dragging;
    }, this.isPinching = function () {
      return this._pinching;
    };
  }

  function Dp(t) {
    if (!(Ie(t) || t.target && t.target.draggable)) {
      var e = t.offsetX,
          i = t.offsetY;
      this.pointerChecker && this.pointerChecker(t, e, i) && (this._x = e, this._y = i, this._dragging = !0);
    }
  }

  function kp(t) {
    if (this._dragging && Ep("moveOnMouseMove", t, this._opt) && "pinch" !== t.gestureEvent && !Cp(this._zr, "globalPan")) {
      var e = t.offsetX,
          i = t.offsetY,
          n = this._x,
          r = this._y,
          a = e - n,
          o = i - r;
      this._x = e, this._y = i, this._opt.preventDefaultMouseMove && Mg(t.event), Bp(this, "pan", "moveOnMouseMove", t, {
        dx: a,
        dy: o,
        oldX: n,
        oldY: r,
        newX: e,
        newY: i
      });
    }
  }

  function Pp(t) {
    Ie(t) || (this._dragging = !1);
  }

  function Op(t) {
    var e = Ep("zoomOnMouseWheel", t, this._opt),
        i = Ep("moveOnMouseWheel", t, this._opt),
        n = t.wheelDelta,
        r = Math.abs(n),
        a = t.offsetX,
        o = t.offsetY;

    if (0 !== n && (e || i)) {
      if (e) {
        var s = r > 3 ? 1.4 : r > 1 ? 1.2 : 1.1,
            l = n > 0 ? s : 1 / s;
        zp(this, "zoom", "zoomOnMouseWheel", t, {
          scale: l,
          originX: a,
          originY: o
        });
      }

      if (i) {
        var u = Math.abs(n),
            h = (n > 0 ? 1 : -1) * (u > 3 ? .4 : u > 1 ? .15 : .05);
        zp(this, "scrollMove", "moveOnMouseWheel", t, {
          scrollDelta: h,
          originX: a,
          originY: o
        });
      }
    }
  }

  function Lp(t) {
    if (!Cp(this._zr, "globalPan")) {
      var e = t.pinchScale > 1 ? 1.1 : 1 / 1.1;
      zp(this, "zoom", null, t, {
        scale: e,
        originX: t.pinchX,
        originY: t.pinchY
      });
    }
  }

  function zp(t, e, i, n, r) {
    t.pointerChecker && t.pointerChecker(n, r.originX, r.originY) && (Mg(n.event), Bp(t, e, i, n, r));
  }

  function Bp(t, e, i, n, r) {
    r.isAvailableBehavior = y(Ep, null, i, n), t.trigger(e, r);
  }

  function Ep(t, e, i) {
    var n = i[t];
    return !t || n && (!b(n) || e.event[n + "Key"]);
  }

  function Rp(t, e) {
    var i = Vp(t),
        n = e.dataZoomId,
        r = e.coordId;
    f(i, function (t) {
      var i = t.dataZoomInfos;
      i[n] && u(e.allCoordIds, r) < 0 && (delete i[n], t.count--);
    }), Gp(i);
    var a = i[r];
    a || (a = i[r] = {
      coordId: r,
      dataZoomInfos: {},
      count: 0
    }, a.controller = Wp(t, a), a.dispatchAction = x(Hp, t)), !a.dataZoomInfos[n] && a.count++, a.dataZoomInfos[n] = e;
    var o = Zp(a.dataZoomInfos);
    a.controller.enable(o.controlType, o.opt), a.controller.setPointerChecker(e.containsPoint), pl(a, "dispatchAction", e.dataZoomModel.get("throttle", !0), "fixRate");
  }

  function Np(t, e) {
    var i = Vp(t);
    f(i, function (t) {
      t.controller.dispose();
      var i = t.dataZoomInfos;
      i[e] && (delete i[e], t.count--);
    }), Gp(i);
  }

  function Fp(t) {
    return t.type + "\x00_" + t.id;
  }

  function Vp(t) {
    var e = t.getZr();
    return e[II] || (e[II] = {});
  }

  function Wp(t, e) {
    var i = new Ap(t.getZr());
    return f(["pan", "zoom", "scrollMove"], function (t) {
      i.on(t, function (i) {
        var n = [];
        f(e.dataZoomInfos, function (r) {
          if (i.isAvailableBehavior(r.dataZoomModel.option)) {
            var a = (r.getRange || {})[t],
                o = a && a(e.controller, i);
            !r.dataZoomModel.get("disabled", !0) && o && n.push({
              dataZoomId: r.dataZoomId,
              start: o[0],
              end: o[1]
            });
          }
        }), n.length && e.dispatchAction(n);
      });
    }), i;
  }

  function Gp(t) {
    f(t, function (e, i) {
      e.count || (e.controller.dispose(), delete t[i]);
    });
  }

  function Hp(t, e) {
    t.dispatchAction({
      type: "dataZoom",
      batch: e
    });
  }

  function Zp(t) {
    var e,
        i = "type_",
        n = {
      type_true: 2,
      type_move: 1,
      type_false: 0,
      type_undefined: -1
    },
        r = !0;
    return f(t, function (t) {
      var a = t.dataZoomModel,
          o = a.get("disabled", !0) ? !1 : a.get("zoomLock", !0) ? "move" : !0;
      n[i + o] > n[i + e] && (e = o), r &= a.get("preventDefaultMouseMove", !0);
    }), {
      controlType: e,
      opt: {
        zoomOnMouseWheel: !0,
        moveOnMouseMove: !0,
        moveOnMouseWheel: !0,
        preventDefaultMouseMove: !!r
      }
    };
  }

  function Xp(t) {
    return function (e, i, n, r) {
      var a = this._range,
          o = a.slice(),
          s = e.axisModels[0];

      if (s) {
        var l = t(o, s, e, i, n, r);
        return nI(l, o, [0, 100], "all"), this._range = o, a[0] !== o[0] || a[1] !== o[1] ? o : void 0;
      }
    };
  }

  var Yp = 2311,
      Up = function Up() {
    return Yp++;
  },
      jp = {};

  jp = "object" == (typeof wx === "undefined" ? "undefined" : _typeof2(wx)) && "function" == typeof wx.getSystemInfoSync ? {
    browser: {},
    os: {},
    node: !1,
    wxa: !0,
    canvasSupported: !0,
    svgSupported: !1,
    touchEventsSupported: !0,
    domSupported: !1
  } : "undefined" == typeof document && "undefined" != typeof self ? {
    browser: {},
    os: {},
    node: !1,
    worker: !0,
    canvasSupported: !0,
    domSupported: !1
  } : "undefined" == typeof navigator ? {
    browser: {},
    os: {},
    node: !0,
    worker: !1,
    canvasSupported: !0,
    svgSupported: !0,
    domSupported: !1
  } : e(navigator.userAgent);

  var qp = jp,
      Kp = {
    "[object Function]": 1,
    "[object RegExp]": 1,
    "[object Date]": 1,
    "[object Error]": 1,
    "[object CanvasGradient]": 1,
    "[object CanvasPattern]": 1,
    "[object Image]": 1,
    "[object Canvas]": 1
  },
      $p = {
    "[object Int8Array]": 1,
    "[object Uint8Array]": 1,
    "[object Uint8ClampedArray]": 1,
    "[object Int16Array]": 1,
    "[object Uint16Array]": 1,
    "[object Int32Array]": 1,
    "[object Uint32Array]": 1,
    "[object Float32Array]": 1,
    "[object Float64Array]": 1
  },
      Qp = Object.prototype.toString,
      Jp = Array.prototype,
      tg = Jp.forEach,
      eg = Jp.filter,
      ig = Jp.slice,
      ng = Jp.map,
      rg = Jp.reduce,
      ag = {},
      og = function og() {
    return ag.createCanvas();
  };

  ag.createCanvas = function () {
    return document.createElement("canvas");
  };

  var sg,
      lg = "__ec_primitive__";
  R.prototype = {
    constructor: R,
    get: function get(t) {
      return this.data.hasOwnProperty(t) ? this.data[t] : null;
    },
    set: function set(t, e) {
      return this.data[t] = e;
    },
    each: function each(t, e) {
      void 0 !== e && (t = y(t, e));

      for (var i in this.data) this.data.hasOwnProperty(i) && t(this.data[i], i);
    },
    removeKey: function removeKey(t) {
      delete this.data[t];
    }
  };
  var ug = (Object.freeze || Object)({
    $override: i,
    clone: n,
    merge: r,
    mergeAll: a,
    extend: o,
    defaults: s,
    createCanvas: og,
    getContext: l,
    indexOf: u,
    inherits: h,
    mixin: c,
    isArrayLike: d,
    each: f,
    map: p,
    reduce: g,
    filter: v,
    find: m,
    bind: y,
    curry: x,
    isArray: _,
    isFunction: w,
    isString: b,
    isObject: S,
    isBuiltInObject: M,
    isTypedArray: I,
    isDom: C,
    eqNaN: T,
    retrieve: A,
    retrieve2: D,
    retrieve3: k,
    slice: P,
    normalizeCssArray: O,
    assert: L,
    trim: z,
    setAsPrimitive: B,
    isPrimitive: E,
    createHashMap: N,
    concatArray: F,
    noop: V
  }),
      hg = "undefined" == typeof Float32Array ? Array : Float32Array,
      cg = j,
      dg = q,
      fg = ee,
      pg = ie,
      gg = (Object.freeze || Object)({
    create: W,
    copy: G,
    clone: H,
    set: Z,
    add: X,
    scaleAndAdd: Y,
    sub: U,
    len: j,
    length: cg,
    lenSquare: q,
    lengthSquare: dg,
    mul: K,
    div: $,
    dot: Q,
    scale: J,
    normalize: te,
    distance: ee,
    dist: fg,
    distanceSquare: ie,
    distSquare: pg,
    negate: ne,
    lerp: re,
    applyTransform: ae,
    min: oe,
    max: se
  });
  le.prototype = {
    constructor: le,
    _dragStart: function _dragStart(t) {
      for (var e = t.target; e && !e.draggable;) e = e.parent;

      e && (this._draggingTarget = e, e.dragging = !0, this._x = t.offsetX, this._y = t.offsetY, this.dispatchToElement(ue(e, t), "dragstart", t.event));
    },
    _drag: function _drag(t) {
      var e = this._draggingTarget;

      if (e) {
        var i = t.offsetX,
            n = t.offsetY,
            r = i - this._x,
            a = n - this._y;
        this._x = i, this._y = n, e.drift(r, a, t), this.dispatchToElement(ue(e, t), "drag", t.event);
        var o = this.findHover(i, n, e).target,
            s = this._dropTarget;
        this._dropTarget = o, e !== o && (s && o !== s && this.dispatchToElement(ue(s, t), "dragleave", t.event), o && o !== s && this.dispatchToElement(ue(o, t), "dragenter", t.event));
      }
    },
    _dragEnd: function _dragEnd(t) {
      var e = this._draggingTarget;
      e && (e.dragging = !1), this.dispatchToElement(ue(e, t), "dragend", t.event), this._dropTarget && this.dispatchToElement(ue(this._dropTarget, t), "drop", t.event), this._draggingTarget = null, this._dropTarget = null;
    }
  };

  var vg = Array.prototype.slice,
      mg = function mg(t) {
    this._$handlers = {}, this._$eventProcessor = t;
  };

  mg.prototype = {
    constructor: mg,
    one: function one(t, e, i, n) {
      return ce(this, t, e, i, n, !0);
    },
    on: function on(t, e, i, n) {
      return ce(this, t, e, i, n, !1);
    },
    isSilent: function isSilent(t) {
      var e = this._$handlers;
      return !e[t] || !e[t].length;
    },
    off: function off(t, e) {
      var i = this._$handlers;
      if (!t) return this._$handlers = {}, this;

      if (e) {
        if (i[t]) {
          for (var n = [], r = 0, a = i[t].length; a > r; r++) i[t][r].h !== e && n.push(i[t][r]);

          i[t] = n;
        }

        i[t] && 0 === i[t].length && delete i[t];
      } else delete i[t];

      return this;
    },
    trigger: function trigger(t) {
      var e = this._$handlers[t],
          i = this._$eventProcessor;

      if (e) {
        var n = arguments,
            r = n.length;
        r > 3 && (n = vg.call(n, 1));

        for (var a = e.length, o = 0; a > o;) {
          var s = e[o];
          if (i && i.filter && null != s.query && !i.filter(t, s.query)) o++;else {
            switch (r) {
              case 1:
                s.h.call(s.ctx);
                break;

              case 2:
                s.h.call(s.ctx, n[1]);
                break;

              case 3:
                s.h.call(s.ctx, n[1], n[2]);
                break;

              default:
                s.h.apply(s.ctx, n);
            }

            s.one ? (e.splice(o, 1), a--) : o++;
          }
        }
      }

      return i && i.afterTrigger && i.afterTrigger(t), this;
    },
    triggerWithContext: function triggerWithContext(t) {
      var e = this._$handlers[t],
          i = this._$eventProcessor;

      if (e) {
        var n = arguments,
            r = n.length;
        r > 4 && (n = vg.call(n, 1, n.length - 1));

        for (var a = n[n.length - 1], o = e.length, s = 0; o > s;) {
          var l = e[s];
          if (i && i.filter && null != l.query && !i.filter(t, l.query)) s++;else {
            switch (r) {
              case 1:
                l.h.call(a);
                break;

              case 2:
                l.h.call(a, n[1]);
                break;

              case 3:
                l.h.call(a, n[1], n[2]);
                break;

              default:
                l.h.apply(a, n);
            }

            l.one ? (e.splice(s, 1), o--) : s++;
          }
        }
      }

      return i && i.afterTrigger && i.afterTrigger(t), this;
    }
  };

  var yg = Math.log(2),
      xg = "___zrEVENTSAVED",
      _g = [],
      wg = "undefined" != typeof window && !!window.addEventListener,
      bg = /^(?:mouse|pointer|contextmenu|drag|drop)|click/,
      Sg = [],
      Mg = wg ? function (t) {
    t.preventDefault(), t.stopPropagation(), t.cancelBubble = !0;
  } : function (t) {
    t.returnValue = !1, t.cancelBubble = !0;
  },
      Ig = function Ig() {
    this._track = [];
  };

  Ig.prototype = {
    constructor: Ig,
    recognize: function recognize(t, e, i) {
      return this._doTrack(t, e, i), this._recognize(t);
    },
    clear: function clear() {
      return this._track.length = 0, this;
    },
    _doTrack: function _doTrack(t, e, i) {
      var n = t.touches;

      if (n) {
        for (var r = {
          points: [],
          touches: [],
          target: e,
          event: t
        }, a = 0, o = n.length; o > a; a++) {
          var s = n[a],
              l = xe(i, s, {});
          r.points.push([l.zrX, l.zrY]), r.touches.push(s);
        }

        this._track.push(r);
      }
    },
    _recognize: function _recognize(t) {
      for (var e in Cg) if (Cg.hasOwnProperty(e)) {
        var i = Cg[e](this._track, t);
        if (i) return i;
      }
    }
  };
  var Cg = {
    pinch: function pinch(t, e) {
      var i = t.length;

      if (i) {
        var n = (t[i - 1] || {}).points,
            r = (t[i - 2] || {}).points || n;

        if (r && r.length > 1 && n && n.length > 1) {
          var a = Ce(n) / Ce(r);
          !isFinite(a) && (a = 1), e.pinchScale = a;
          var o = Te(n);
          return e.pinchX = o[0], e.pinchY = o[1], {
            type: "pinch",
            target: t[0].target,
            event: e
          };
        }
      }
    }
  },
      Tg = "silent";

  ke.prototype.dispose = function () {};

  var Ag = ["click", "dblclick", "mousewheel", "mouseout", "mouseup", "mousedown", "mousemove", "contextmenu"],
      Dg = function Dg(t, e, i, n) {
    mg.call(this), this.storage = t, this.painter = e, this.painterRoot = n, i = i || new ke(), this.proxy = null, this._hovered = {}, this._lastTouchMoment, this._lastX, this._lastY, this._gestureMgr, le.call(this), this.setHandlerProxy(i);
  };

  Dg.prototype = {
    constructor: Dg,
    setHandlerProxy: function setHandlerProxy(t) {
      this.proxy && this.proxy.dispose(), t && (f(Ag, function (e) {
        t.on && t.on(e, this[e], this);
      }, this), t.handler = this), this.proxy = t;
    },
    mousemove: function mousemove(t) {
      var e = t.zrX,
          i = t.zrY,
          n = Oe(this, e, i),
          r = this._hovered,
          a = r.target;
      a && !a.__zr && (r = this.findHover(r.x, r.y), a = r.target);
      var o = this._hovered = n ? {
        x: e,
        y: i
      } : this.findHover(e, i),
          s = o.target,
          l = this.proxy;
      l.setCursor && l.setCursor(s ? s.cursor : "default"), a && s !== a && this.dispatchToElement(r, "mouseout", t), this.dispatchToElement(o, "mousemove", t), s && s !== a && this.dispatchToElement(o, "mouseover", t);
    },
    mouseout: function mouseout(t) {
      var e = t.zrEventControl,
          i = t.zrIsToLocalDOM;
      "only_globalout" !== e && this.dispatchToElement(this._hovered, "mouseout", t), "no_globalout" !== e && !i && this.trigger("globalout", {
        type: "globalout",
        event: t
      });
    },
    resize: function resize() {
      this._hovered = {};
    },
    dispatch: function dispatch(t, e) {
      var i = this[t];
      i && i.call(this, e);
    },
    dispose: function dispose() {
      this.proxy.dispose(), this.storage = this.proxy = this.painter = null;
    },
    setCursorStyle: function setCursorStyle(t) {
      var e = this.proxy;
      e.setCursor && e.setCursor(t);
    },
    dispatchToElement: function dispatchToElement(t, e, i) {
      t = t || {};
      var n = t.target;

      if (!n || !n.silent) {
        for (var r = "on" + e, a = Ae(e, t, i); n && (n[r] && (a.cancelBubble = n[r].call(n, a)), n.trigger(e, a), n = n.parent, !a.cancelBubble););

        a.cancelBubble || (this.trigger(e, a), this.painter && this.painter.eachOtherLayer(function (t) {
          "function" == typeof t[r] && t[r].call(t, a), t.trigger && t.trigger(e, a);
        }));
      }
    },
    findHover: function findHover(t, e, i) {
      for (var n = this.storage.getDisplayList(), r = {
        x: t,
        y: e
      }, a = n.length - 1; a >= 0; a--) {
        var o;

        if (n[a] !== i && !n[a].ignore && (o = Pe(n[a], t, e)) && (!r.topTarget && (r.topTarget = n[a]), o !== Tg)) {
          r.target = n[a];
          break;
        }
      }

      return r;
    },
    processGesture: function processGesture(t, e) {
      this._gestureMgr || (this._gestureMgr = new Ig());
      var i = this._gestureMgr;
      "start" === e && i.clear();
      var n = i.recognize(t, this.findHover(t.zrX, t.zrY, null).target, this.proxy.dom);

      if ("end" === e && i.clear(), n) {
        var r = n.type;
        t.gestureEvent = r, this.dispatchToElement({
          target: n.target
        }, r, n.event);
      }
    }
  }, f(["click", "mousedown", "mouseup", "mousewheel", "dblclick", "contextmenu"], function (t) {
    Dg.prototype[t] = function (e) {
      var i,
          n,
          r = e.zrX,
          a = e.zrY,
          o = Oe(this, r, a);
      if ("mouseup" === t && o || (i = this.findHover(r, a), n = i.target), "mousedown" === t) this._downEl = n, this._downPoint = [e.zrX, e.zrY], this._upEl = n;else if ("mouseup" === t) this._upEl = n;else if ("click" === t) {
        if (this._downEl !== this._upEl || !this._downPoint || fg(this._downPoint, [e.zrX, e.zrY]) > 4) return;
        this._downPoint = null;
      }
      this.dispatchToElement(i, t, e);
    };
  }), c(Dg, mg), c(Dg, le);

  var kg = "undefined" == typeof Float32Array ? Array : Float32Array,
      Pg = (Object.freeze || Object)({
    create: Le,
    identity: ze,
    copy: Be,
    mul: Ee,
    translate: Re,
    rotate: Ne,
    scale: Fe,
    invert: Ve,
    clone: We
  }),
      Og = ze,
      Lg = 5e-5,
      zg = function zg(t) {
    t = t || {}, t.position || (this.position = [0, 0]), null == t.rotation && (this.rotation = 0), t.scale || (this.scale = [1, 1]), this.origin = this.origin || null;
  },
      Bg = zg.prototype;

  Bg.transform = null, Bg.needLocalTransform = function () {
    return Ge(this.rotation) || Ge(this.position[0]) || Ge(this.position[1]) || Ge(this.scale[0] - 1) || Ge(this.scale[1] - 1);
  };
  var Eg = [];
  Bg.updateTransform = function () {
    var t = this.parent,
        e = t && t.transform,
        i = this.needLocalTransform(),
        n = this.transform;
    if (!i && !e) return void (n && Og(n));
    n = n || Le(), i ? this.getLocalTransform(n) : Og(n), e && (i ? Ee(n, t.transform, n) : Be(n, t.transform)), this.transform = n;
    var r = this.globalScaleRatio;

    if (null != r && 1 !== r) {
      this.getGlobalScale(Eg);
      var a = Eg[0] < 0 ? -1 : 1,
          o = Eg[1] < 0 ? -1 : 1,
          s = ((Eg[0] - a) * r + a) / Eg[0] || 0,
          l = ((Eg[1] - o) * r + o) / Eg[1] || 0;
      n[0] *= s, n[1] *= s, n[2] *= l, n[3] *= l;
    }

    this.invTransform = this.invTransform || Le(), Ve(this.invTransform, n);
  }, Bg.getLocalTransform = function (t) {
    return zg.getLocalTransform(this, t);
  }, Bg.setTransform = function (t) {
    var e = this.transform,
        i = t.dpr || 1;
    e ? t.setTransform(i * e[0], i * e[1], i * e[2], i * e[3], i * e[4], i * e[5]) : t.setTransform(i, 0, 0, i, 0, 0);
  }, Bg.restoreTransform = function (t) {
    var e = t.dpr || 1;
    t.setTransform(e, 0, 0, e, 0, 0);
  };
  var Rg = [],
      Ng = Le();
  Bg.setLocalTransform = function (t) {
    if (t) {
      var e = t[0] * t[0] + t[1] * t[1],
          i = t[2] * t[2] + t[3] * t[3],
          n = this.position,
          r = this.scale;
      Ge(e - 1) && (e = Math.sqrt(e)), Ge(i - 1) && (i = Math.sqrt(i)), t[0] < 0 && (e = -e), t[3] < 0 && (i = -i), n[0] = t[4], n[1] = t[5], r[0] = e, r[1] = i, this.rotation = Math.atan2(-t[1] / i, t[0] / e);
    }
  }, Bg.decomposeTransform = function () {
    if (this.transform) {
      var t = this.parent,
          e = this.transform;
      t && t.transform && (Ee(Rg, t.invTransform, e), e = Rg);
      var i = this.origin;
      i && (i[0] || i[1]) && (Ng[4] = i[0], Ng[5] = i[1], Ee(Rg, e, Ng), Rg[4] -= i[0], Rg[5] -= i[1], e = Rg), this.setLocalTransform(e);
    }
  }, Bg.getGlobalScale = function (t) {
    var e = this.transform;
    return t = t || [], e ? (t[0] = Math.sqrt(e[0] * e[0] + e[1] * e[1]), t[1] = Math.sqrt(e[2] * e[2] + e[3] * e[3]), e[0] < 0 && (t[0] = -t[0]), e[3] < 0 && (t[1] = -t[1]), t) : (t[0] = 1, t[1] = 1, t);
  }, Bg.transformCoordToLocal = function (t, e) {
    var i = [t, e],
        n = this.invTransform;
    return n && ae(i, i, n), i;
  }, Bg.transformCoordToGlobal = function (t, e) {
    var i = [t, e],
        n = this.transform;
    return n && ae(i, i, n), i;
  }, zg.getLocalTransform = function (t, e) {
    e = e || [], Og(e);
    var i = t.origin,
        n = t.scale || [1, 1],
        r = t.rotation || 0,
        a = t.position || [0, 0];
    return i && (e[4] -= i[0], e[5] -= i[1]), Fe(e, e, n), r && Ne(e, e, r), i && (e[4] += i[0], e[5] += i[1]), e[4] += a[0], e[5] += a[1], e;
  };
  var Fg = {
    linear: function linear(t) {
      return t;
    },
    quadraticIn: function quadraticIn(t) {
      return t * t;
    },
    quadraticOut: function quadraticOut(t) {
      return t * (2 - t);
    },
    quadraticInOut: function quadraticInOut(t) {
      return (t *= 2) < 1 ? .5 * t * t : -.5 * (--t * (t - 2) - 1);
    },
    cubicIn: function cubicIn(t) {
      return t * t * t;
    },
    cubicOut: function cubicOut(t) {
      return --t * t * t + 1;
    },
    cubicInOut: function cubicInOut(t) {
      return (t *= 2) < 1 ? .5 * t * t * t : .5 * ((t -= 2) * t * t + 2);
    },
    quarticIn: function quarticIn(t) {
      return t * t * t * t;
    },
    quarticOut: function quarticOut(t) {
      return 1 - --t * t * t * t;
    },
    quarticInOut: function quarticInOut(t) {
      return (t *= 2) < 1 ? .5 * t * t * t * t : -.5 * ((t -= 2) * t * t * t - 2);
    },
    quinticIn: function quinticIn(t) {
      return t * t * t * t * t;
    },
    quinticOut: function quinticOut(t) {
      return --t * t * t * t * t + 1;
    },
    quinticInOut: function quinticInOut(t) {
      return (t *= 2) < 1 ? .5 * t * t * t * t * t : .5 * ((t -= 2) * t * t * t * t + 2);
    },
    sinusoidalIn: function sinusoidalIn(t) {
      return 1 - Math.cos(t * Math.PI / 2);
    },
    sinusoidalOut: function sinusoidalOut(t) {
      return Math.sin(t * Math.PI / 2);
    },
    sinusoidalInOut: function sinusoidalInOut(t) {
      return .5 * (1 - Math.cos(Math.PI * t));
    },
    exponentialIn: function exponentialIn(t) {
      return 0 === t ? 0 : Math.pow(1024, t - 1);
    },
    exponentialOut: function exponentialOut(t) {
      return 1 === t ? 1 : 1 - Math.pow(2, -10 * t);
    },
    exponentialInOut: function exponentialInOut(t) {
      return 0 === t ? 0 : 1 === t ? 1 : (t *= 2) < 1 ? .5 * Math.pow(1024, t - 1) : .5 * (-Math.pow(2, -10 * (t - 1)) + 2);
    },
    circularIn: function circularIn(t) {
      return 1 - Math.sqrt(1 - t * t);
    },
    circularOut: function circularOut(t) {
      return Math.sqrt(1 - --t * t);
    },
    circularInOut: function circularInOut(t) {
      return (t *= 2) < 1 ? -.5 * (Math.sqrt(1 - t * t) - 1) : .5 * (Math.sqrt(1 - (t -= 2) * t) + 1);
    },
    elasticIn: function elasticIn(t) {
      var e,
          i = .1,
          n = .4;
      return 0 === t ? 0 : 1 === t ? 1 : (!i || 1 > i ? (i = 1, e = n / 4) : e = n * Math.asin(1 / i) / (2 * Math.PI), -(i * Math.pow(2, 10 * (t -= 1)) * Math.sin(2 * (t - e) * Math.PI / n)));
    },
    elasticOut: function elasticOut(t) {
      var e,
          i = .1,
          n = .4;
      return 0 === t ? 0 : 1 === t ? 1 : (!i || 1 > i ? (i = 1, e = n / 4) : e = n * Math.asin(1 / i) / (2 * Math.PI), i * Math.pow(2, -10 * t) * Math.sin(2 * (t - e) * Math.PI / n) + 1);
    },
    elasticInOut: function elasticInOut(t) {
      var e,
          i = .1,
          n = .4;
      return 0 === t ? 0 : 1 === t ? 1 : (!i || 1 > i ? (i = 1, e = n / 4) : e = n * Math.asin(1 / i) / (2 * Math.PI), (t *= 2) < 1 ? -.5 * i * Math.pow(2, 10 * (t -= 1)) * Math.sin(2 * (t - e) * Math.PI / n) : i * Math.pow(2, -10 * (t -= 1)) * Math.sin(2 * (t - e) * Math.PI / n) * .5 + 1);
    },
    backIn: function backIn(t) {
      var e = 1.70158;
      return t * t * ((e + 1) * t - e);
    },
    backOut: function backOut(t) {
      var e = 1.70158;
      return --t * t * ((e + 1) * t + e) + 1;
    },
    backInOut: function backInOut(t) {
      var e = 2.5949095;
      return (t *= 2) < 1 ? .5 * t * t * ((e + 1) * t - e) : .5 * ((t -= 2) * t * ((e + 1) * t + e) + 2);
    },
    bounceIn: function bounceIn(t) {
      return 1 - Fg.bounceOut(1 - t);
    },
    bounceOut: function bounceOut(t) {
      return 1 / 2.75 > t ? 7.5625 * t * t : 2 / 2.75 > t ? 7.5625 * (t -= 1.5 / 2.75) * t + .75 : 2.5 / 2.75 > t ? 7.5625 * (t -= 2.25 / 2.75) * t + .9375 : 7.5625 * (t -= 2.625 / 2.75) * t + .984375;
    },
    bounceInOut: function bounceInOut(t) {
      return .5 > t ? .5 * Fg.bounceIn(2 * t) : .5 * Fg.bounceOut(2 * t - 1) + .5;
    }
  };
  He.prototype = {
    constructor: He,
    step: function step(t, e) {
      if (this._initialized || (this._startTime = t + this._delay, this._initialized = !0), this._paused) return void (this._pausedTime += e);
      var i = (t - this._startTime - this._pausedTime) / this._life;

      if (!(0 > i)) {
        i = Math.min(i, 1);
        var n = this.easing,
            r = "string" == typeof n ? Fg[n] : n,
            a = "function" == typeof r ? r(i) : i;
        return this.fire("frame", a), 1 === i ? this.loop ? (this.restart(t), "restart") : (this._needsRemove = !0, "destroy") : null;
      }
    },
    restart: function restart(t) {
      var e = (t - this._startTime - this._pausedTime) % this._life;
      this._startTime = t - e + this.gap, this._pausedTime = 0, this._needsRemove = !1;
    },
    fire: function fire(t, e) {
      t = "on" + t, this[t] && this[t](this._target, e);
    },
    pause: function pause() {
      this._paused = !0;
    },
    resume: function resume() {
      this._paused = !1;
    }
  };

  var Vg = function Vg() {
    this.head = null, this.tail = null, this._len = 0;
  },
      Wg = Vg.prototype;

  Wg.insert = function (t) {
    var e = new Gg(t);
    return this.insertEntry(e), e;
  }, Wg.insertEntry = function (t) {
    this.head ? (this.tail.next = t, t.prev = this.tail, t.next = null, this.tail = t) : this.head = this.tail = t, this._len++;
  }, Wg.remove = function (t) {
    var e = t.prev,
        i = t.next;
    e ? e.next = i : this.head = i, i ? i.prev = e : this.tail = e, t.next = t.prev = null, this._len--;
  }, Wg.len = function () {
    return this._len;
  }, Wg.clear = function () {
    this.head = this.tail = null, this._len = 0;
  };

  var Gg = function Gg(t) {
    this.value = t, this.next, this.prev;
  },
      Hg = function Hg(t) {
    this._list = new Vg(), this._map = {}, this._maxSize = t || 10, this._lastRemovedEntry = null;
  },
      Zg = Hg.prototype;

  Zg.put = function (t, e) {
    var i = this._list,
        n = this._map,
        r = null;

    if (null == n[t]) {
      var a = i.len(),
          o = this._lastRemovedEntry;

      if (a >= this._maxSize && a > 0) {
        var s = i.head;
        i.remove(s), delete n[s.key], r = s.value, this._lastRemovedEntry = s;
      }

      o ? o.value = e : o = new Gg(e), o.key = t, i.insertEntry(o), n[t] = o;
    }

    return r;
  }, Zg.get = function (t) {
    var e = this._map[t],
        i = this._list;
    return null != e ? (e !== i.tail && (i.remove(e), i.insertEntry(e)), e.value) : void 0;
  }, Zg.clear = function () {
    this._list.clear(), this._map = {};
  };

  var Xg = {
    transparent: [0, 0, 0, 0],
    aliceblue: [240, 248, 255, 1],
    antiquewhite: [250, 235, 215, 1],
    aqua: [0, 255, 255, 1],
    aquamarine: [127, 255, 212, 1],
    azure: [240, 255, 255, 1],
    beige: [245, 245, 220, 1],
    bisque: [255, 228, 196, 1],
    black: [0, 0, 0, 1],
    blanchedalmond: [255, 235, 205, 1],
    blue: [0, 0, 255, 1],
    blueviolet: [138, 43, 226, 1],
    brown: [165, 42, 42, 1],
    burlywood: [222, 184, 135, 1],
    cadetblue: [95, 158, 160, 1],
    chartreuse: [127, 255, 0, 1],
    chocolate: [210, 105, 30, 1],
    coral: [255, 127, 80, 1],
    cornflowerblue: [100, 149, 237, 1],
    cornsilk: [255, 248, 220, 1],
    crimson: [220, 20, 60, 1],
    cyan: [0, 255, 255, 1],
    darkblue: [0, 0, 139, 1],
    darkcyan: [0, 139, 139, 1],
    darkgoldenrod: [184, 134, 11, 1],
    darkgray: [169, 169, 169, 1],
    darkgreen: [0, 100, 0, 1],
    darkgrey: [169, 169, 169, 1],
    darkkhaki: [189, 183, 107, 1],
    darkmagenta: [139, 0, 139, 1],
    darkolivegreen: [85, 107, 47, 1],
    darkorange: [255, 140, 0, 1],
    darkorchid: [153, 50, 204, 1],
    darkred: [139, 0, 0, 1],
    darksalmon: [233, 150, 122, 1],
    darkseagreen: [143, 188, 143, 1],
    darkslateblue: [72, 61, 139, 1],
    darkslategray: [47, 79, 79, 1],
    darkslategrey: [47, 79, 79, 1],
    darkturquoise: [0, 206, 209, 1],
    darkviolet: [148, 0, 211, 1],
    deeppink: [255, 20, 147, 1],
    deepskyblue: [0, 191, 255, 1],
    dimgray: [105, 105, 105, 1],
    dimgrey: [105, 105, 105, 1],
    dodgerblue: [30, 144, 255, 1],
    firebrick: [178, 34, 34, 1],
    floralwhite: [255, 250, 240, 1],
    forestgreen: [34, 139, 34, 1],
    fuchsia: [255, 0, 255, 1],
    gainsboro: [220, 220, 220, 1],
    ghostwhite: [248, 248, 255, 1],
    gold: [255, 215, 0, 1],
    goldenrod: [218, 165, 32, 1],
    gray: [128, 128, 128, 1],
    green: [0, 128, 0, 1],
    greenyellow: [173, 255, 47, 1],
    grey: [128, 128, 128, 1],
    honeydew: [240, 255, 240, 1],
    hotpink: [255, 105, 180, 1],
    indianred: [205, 92, 92, 1],
    indigo: [75, 0, 130, 1],
    ivory: [255, 255, 240, 1],
    khaki: [240, 230, 140, 1],
    lavender: [230, 230, 250, 1],
    lavenderblush: [255, 240, 245, 1],
    lawngreen: [124, 252, 0, 1],
    lemonchiffon: [255, 250, 205, 1],
    lightblue: [173, 216, 230, 1],
    lightcoral: [240, 128, 128, 1],
    lightcyan: [224, 255, 255, 1],
    lightgoldenrodyellow: [250, 250, 210, 1],
    lightgray: [211, 211, 211, 1],
    lightgreen: [144, 238, 144, 1],
    lightgrey: [211, 211, 211, 1],
    lightpink: [255, 182, 193, 1],
    lightsalmon: [255, 160, 122, 1],
    lightseagreen: [32, 178, 170, 1],
    lightskyblue: [135, 206, 250, 1],
    lightslategray: [119, 136, 153, 1],
    lightslategrey: [119, 136, 153, 1],
    lightsteelblue: [176, 196, 222, 1],
    lightyellow: [255, 255, 224, 1],
    lime: [0, 255, 0, 1],
    limegreen: [50, 205, 50, 1],
    linen: [250, 240, 230, 1],
    magenta: [255, 0, 255, 1],
    maroon: [128, 0, 0, 1],
    mediumaquamarine: [102, 205, 170, 1],
    mediumblue: [0, 0, 205, 1],
    mediumorchid: [186, 85, 211, 1],
    mediumpurple: [147, 112, 219, 1],
    mediumseagreen: [60, 179, 113, 1],
    mediumslateblue: [123, 104, 238, 1],
    mediumspringgreen: [0, 250, 154, 1],
    mediumturquoise: [72, 209, 204, 1],
    mediumvioletred: [199, 21, 133, 1],
    midnightblue: [25, 25, 112, 1],
    mintcream: [245, 255, 250, 1],
    mistyrose: [255, 228, 225, 1],
    moccasin: [255, 228, 181, 1],
    navajowhite: [255, 222, 173, 1],
    navy: [0, 0, 128, 1],
    oldlace: [253, 245, 230, 1],
    olive: [128, 128, 0, 1],
    olivedrab: [107, 142, 35, 1],
    orange: [255, 165, 0, 1],
    orangered: [255, 69, 0, 1],
    orchid: [218, 112, 214, 1],
    palegoldenrod: [238, 232, 170, 1],
    palegreen: [152, 251, 152, 1],
    paleturquoise: [175, 238, 238, 1],
    palevioletred: [219, 112, 147, 1],
    papayawhip: [255, 239, 213, 1],
    peachpuff: [255, 218, 185, 1],
    peru: [205, 133, 63, 1],
    pink: [255, 192, 203, 1],
    plum: [221, 160, 221, 1],
    powderblue: [176, 224, 230, 1],
    purple: [128, 0, 128, 1],
    red: [255, 0, 0, 1],
    rosybrown: [188, 143, 143, 1],
    royalblue: [65, 105, 225, 1],
    saddlebrown: [139, 69, 19, 1],
    salmon: [250, 128, 114, 1],
    sandybrown: [244, 164, 96, 1],
    seagreen: [46, 139, 87, 1],
    seashell: [255, 245, 238, 1],
    sienna: [160, 82, 45, 1],
    silver: [192, 192, 192, 1],
    skyblue: [135, 206, 235, 1],
    slateblue: [106, 90, 205, 1],
    slategray: [112, 128, 144, 1],
    slategrey: [112, 128, 144, 1],
    snow: [255, 250, 250, 1],
    springgreen: [0, 255, 127, 1],
    steelblue: [70, 130, 180, 1],
    tan: [210, 180, 140, 1],
    teal: [0, 128, 128, 1],
    thistle: [216, 191, 216, 1],
    tomato: [255, 99, 71, 1],
    turquoise: [64, 224, 208, 1],
    violet: [238, 130, 238, 1],
    wheat: [245, 222, 179, 1],
    white: [255, 255, 255, 1],
    whitesmoke: [245, 245, 245, 1],
    yellow: [255, 255, 0, 1],
    yellowgreen: [154, 205, 50, 1]
  },
      Yg = new Hg(20),
      Ug = null,
      jg = ai,
      qg = oi,
      Kg = (Object.freeze || Object)({
    parse: ti,
    lift: ni,
    toHex: ri,
    fastLerp: ai,
    fastMapToColor: jg,
    lerp: oi,
    mapToColor: qg,
    modifyHSL: si,
    modifyAlpha: li,
    stringify: ui
  }),
      $g = Array.prototype.slice,
      Qg = function Qg(t, e, i, n) {
    this._tracks = {}, this._target = t, this._loop = e || !1, this._getter = i || hi, this._setter = n || ci, this._clipCount = 0, this._delay = 0, this._doneList = [], this._onframeList = [], this._clipList = [];
  };

  Qg.prototype = {
    when: function when(t, e) {
      var i = this._tracks;

      for (var n in e) if (e.hasOwnProperty(n)) {
        if (!i[n]) {
          i[n] = [];

          var r = this._getter(this._target, n);

          if (null == r) continue;
          0 !== t && i[n].push({
            time: 0,
            value: xi(r)
          });
        }

        i[n].push({
          time: t,
          value: e[n]
        });
      }

      return this;
    },
    during: function during(t) {
      return this._onframeList.push(t), this;
    },
    pause: function pause() {
      for (var t = 0; t < this._clipList.length; t++) this._clipList[t].pause();

      this._paused = !0;
    },
    resume: function resume() {
      for (var t = 0; t < this._clipList.length; t++) this._clipList[t].resume();

      this._paused = !1;
    },
    isPaused: function isPaused() {
      return !!this._paused;
    },
    _doneCallback: function _doneCallback() {
      this._tracks = {}, this._clipList.length = 0;

      for (var t = this._doneList, e = t.length, i = 0; e > i; i++) t[i].call(this);
    },
    start: function start(t, e) {
      var i,
          n = this,
          r = 0,
          a = function a() {
        r--, r || n._doneCallback();
      };

      for (var o in this._tracks) if (this._tracks.hasOwnProperty(o)) {
        var s = bi(this, t, a, this._tracks[o], o, e);
        s && (this._clipList.push(s), r++, this.animation && this.animation.addClip(s), i = s);
      }

      if (i) {
        var l = i.onframe;

        i.onframe = function (t, e) {
          l(t, e);

          for (var i = 0; i < n._onframeList.length; i++) n._onframeList[i](t, e);
        };
      }

      return r || this._doneCallback(), this;
    },
    stop: function stop(t) {
      for (var e = this._clipList, i = this.animation, n = 0; n < e.length; n++) {
        var r = e[n];
        t && r.onframe(this._target, 1), i && i.removeClip(r);
      }

      e.length = 0;
    },
    delay: function delay(t) {
      return this._delay = t, this;
    },
    done: function done(t) {
      return t && this._doneList.push(t), this;
    },
    getClips: function getClips() {
      return this._clipList;
    }
  };
  var Jg = 1;
  "undefined" != typeof window && (Jg = Math.max(window.devicePixelRatio || 1, 1));

  var tv = 0,
      ev = Jg,
      iv = function iv() {};

  1 === tv && (iv = console.error);

  var nv = iv,
      rv = function rv() {
    this.animators = [];
  };

  rv.prototype = {
    constructor: rv,
    animate: function animate(t, e) {
      var i,
          n = !1,
          r = this,
          a = this.__zr;

      if (t) {
        var o = t.split("."),
            s = r;
        n = "shape" === o[0];

        for (var l = 0, h = o.length; h > l; l++) s && (s = s[o[l]]);

        s && (i = s);
      } else i = r;

      if (!i) return void nv('Property "' + t + '" is not existed in element ' + r.id);
      var c = r.animators,
          d = new Qg(i, e);
      return d.during(function () {
        r.dirty(n);
      }).done(function () {
        c.splice(u(c, d), 1);
      }), c.push(d), a && a.animation.addAnimator(d), d;
    },
    stopAnimation: function stopAnimation(t) {
      for (var e = this.animators, i = e.length, n = 0; i > n; n++) e[n].stop(t);

      return e.length = 0, this;
    },
    animateTo: function animateTo(t, e, i, n, r, a) {
      Si(this, t, e, i, n, r, a);
    },
    animateFrom: function animateFrom(t, e, i, n, r, a) {
      Si(this, t, e, i, n, r, a, !0);
    }
  };

  var av = function av(t) {
    zg.call(this, t), mg.call(this, t), rv.call(this, t), this.id = t.id || Up();
  };

  av.prototype = {
    type: "element",
    name: "",
    __zr: null,
    ignore: !1,
    clipPath: null,
    isGroup: !1,
    drift: function drift(t, e) {
      switch (this.draggable) {
        case "horizontal":
          e = 0;
          break;

        case "vertical":
          t = 0;
      }

      var i = this.transform;
      i || (i = this.transform = [1, 0, 0, 1, 0, 0]), i[4] += t, i[5] += e, this.decomposeTransform(), this.dirty(!1);
    },
    beforeUpdate: function beforeUpdate() {},
    afterUpdate: function afterUpdate() {},
    update: function update() {
      this.updateTransform();
    },
    traverse: function traverse() {},
    attrKV: function attrKV(t, e) {
      if ("position" === t || "scale" === t || "origin" === t) {
        if (e) {
          var i = this[t];
          i || (i = this[t] = []), i[0] = e[0], i[1] = e[1];
        }
      } else this[t] = e;
    },
    hide: function hide() {
      this.ignore = !0, this.__zr && this.__zr.refresh();
    },
    show: function show() {
      this.ignore = !1, this.__zr && this.__zr.refresh();
    },
    attr: function attr(t, e) {
      if ("string" == typeof t) this.attrKV(t, e);else if (S(t)) for (var i in t) t.hasOwnProperty(i) && this.attrKV(i, t[i]);
      return this.dirty(!1), this;
    },
    setClipPath: function setClipPath(t) {
      var e = this.__zr;
      e && t.addSelfToZr(e), this.clipPath && this.clipPath !== t && this.removeClipPath(), this.clipPath = t, t.__zr = e, t.__clipTarget = this, this.dirty(!1);
    },
    removeClipPath: function removeClipPath() {
      var t = this.clipPath;
      t && (t.__zr && t.removeSelfFromZr(t.__zr), t.__zr = null, t.__clipTarget = null, this.clipPath = null, this.dirty(!1));
    },
    addSelfToZr: function addSelfToZr(t) {
      this.__zr = t;
      var e = this.animators;
      if (e) for (var i = 0; i < e.length; i++) t.animation.addAnimator(e[i]);
      this.clipPath && this.clipPath.addSelfToZr(t);
    },
    removeSelfFromZr: function removeSelfFromZr(t) {
      this.__zr = null;
      var e = this.animators;
      if (e) for (var i = 0; i < e.length; i++) t.animation.removeAnimator(e[i]);
      this.clipPath && this.clipPath.removeSelfFromZr(t);
    }
  }, c(av, rv), c(av, zg), c(av, mg);
  var ov = ae,
      sv = Math.min,
      lv = Math.max;
  Ci.prototype = {
    constructor: Ci,
    union: function union(t) {
      var e = sv(t.x, this.x),
          i = sv(t.y, this.y);
      this.width = lv(t.x + t.width, this.x + this.width) - e, this.height = lv(t.y + t.height, this.y + this.height) - i, this.x = e, this.y = i;
    },
    applyTransform: function () {
      var t = [],
          e = [],
          i = [],
          n = [];
      return function (r) {
        if (r) {
          t[0] = i[0] = this.x, t[1] = n[1] = this.y, e[0] = n[0] = this.x + this.width, e[1] = i[1] = this.y + this.height, ov(t, t, r), ov(e, e, r), ov(i, i, r), ov(n, n, r), this.x = sv(t[0], e[0], i[0], n[0]), this.y = sv(t[1], e[1], i[1], n[1]);
          var a = lv(t[0], e[0], i[0], n[0]),
              o = lv(t[1], e[1], i[1], n[1]);
          this.width = a - this.x, this.height = o - this.y;
        }
      };
    }(),
    calculateTransform: function calculateTransform(t) {
      var e = this,
          i = t.width / e.width,
          n = t.height / e.height,
          r = Le();
      return Re(r, r, [-e.x, -e.y]), Fe(r, r, [i, n]), Re(r, r, [t.x, t.y]), r;
    },
    intersect: function intersect(t) {
      if (!t) return !1;
      t instanceof Ci || (t = Ci.create(t));
      var e = this,
          i = e.x,
          n = e.x + e.width,
          r = e.y,
          a = e.y + e.height,
          o = t.x,
          s = t.x + t.width,
          l = t.y,
          u = t.y + t.height;
      return !(o > n || i > s || l > a || r > u);
    },
    contain: function contain(t, e) {
      var i = this;
      return t >= i.x && t <= i.x + i.width && e >= i.y && e <= i.y + i.height;
    },
    clone: function clone() {
      return new Ci(this.x, this.y, this.width, this.height);
    },
    copy: function copy(t) {
      this.x = t.x, this.y = t.y, this.width = t.width, this.height = t.height;
    },
    plain: function plain() {
      return {
        x: this.x,
        y: this.y,
        width: this.width,
        height: this.height
      };
    }
  }, Ci.create = function (t) {
    return new Ci(t.x, t.y, t.width, t.height);
  };

  var uv = function uv(t) {
    t = t || {}, av.call(this, t);

    for (var e in t) t.hasOwnProperty(e) && (this[e] = t[e]);

    this._children = [], this.__storage = null, this.__dirty = !0;
  };

  uv.prototype = {
    constructor: uv,
    isGroup: !0,
    type: "group",
    silent: !1,
    children: function children() {
      return this._children.slice();
    },
    childAt: function childAt(t) {
      return this._children[t];
    },
    childOfName: function childOfName(t) {
      for (var e = this._children, i = 0; i < e.length; i++) if (e[i].name === t) return e[i];
    },
    childCount: function childCount() {
      return this._children.length;
    },
    add: function add(t) {
      return t && t !== this && t.parent !== this && (this._children.push(t), this._doAdd(t)), this;
    },
    addBefore: function addBefore(t, e) {
      if (t && t !== this && t.parent !== this && e && e.parent === this) {
        var i = this._children,
            n = i.indexOf(e);
        n >= 0 && (i.splice(n, 0, t), this._doAdd(t));
      }

      return this;
    },
    _doAdd: function _doAdd(t) {
      t.parent && t.parent.remove(t), t.parent = this;
      var e = this.__storage,
          i = this.__zr;
      e && e !== t.__storage && (e.addToStorage(t), t instanceof uv && t.addChildrenToStorage(e)), i && i.refresh();
    },
    remove: function remove(t) {
      var e = this.__zr,
          i = this.__storage,
          n = this._children,
          r = u(n, t);
      return 0 > r ? this : (n.splice(r, 1), t.parent = null, i && (i.delFromStorage(t), t instanceof uv && t.delChildrenFromStorage(i)), e && e.refresh(), this);
    },
    removeAll: function removeAll() {
      var t,
          e,
          i = this._children,
          n = this.__storage;

      for (e = 0; e < i.length; e++) t = i[e], n && (n.delFromStorage(t), t instanceof uv && t.delChildrenFromStorage(n)), t.parent = null;

      return i.length = 0, this;
    },
    eachChild: function eachChild(t, e) {
      for (var i = this._children, n = 0; n < i.length; n++) {
        var r = i[n];
        t.call(e, r, n);
      }

      return this;
    },
    traverse: function traverse(t, e) {
      for (var i = 0; i < this._children.length; i++) {
        var n = this._children[i];
        t.call(e, n), "group" === n.type && n.traverse(t, e);
      }

      return this;
    },
    addChildrenToStorage: function addChildrenToStorage(t) {
      for (var e = 0; e < this._children.length; e++) {
        var i = this._children[e];
        t.addToStorage(i), i instanceof uv && i.addChildrenToStorage(t);
      }
    },
    delChildrenFromStorage: function delChildrenFromStorage(t) {
      for (var e = 0; e < this._children.length; e++) {
        var i = this._children[e];
        t.delFromStorage(i), i instanceof uv && i.delChildrenFromStorage(t);
      }
    },
    dirty: function dirty() {
      return this.__dirty = !0, this.__zr && this.__zr.refresh(), this;
    },
    getBoundingRect: function getBoundingRect(t) {
      for (var e = null, i = new Ci(0, 0, 0, 0), n = t || this._children, r = [], a = 0; a < n.length; a++) {
        var o = n[a];

        if (!o.ignore && !o.invisible) {
          var s = o.getBoundingRect(),
              l = o.getLocalTransform(r);
          l ? (i.copy(s), i.applyTransform(l), e = e || i.clone(), e.union(i)) : (e = e || s.clone(), e.union(s));
        }
      }

      return e || i;
    }
  }, h(uv, av);

  var hv = 32,
      cv = 7,
      dv = function dv() {
    this._roots = [], this._displayList = [], this._displayListLen = 0;
  };

  dv.prototype = {
    constructor: dv,
    traverse: function traverse(t, e) {
      for (var i = 0; i < this._roots.length; i++) this._roots[i].traverse(t, e);
    },
    getDisplayList: function getDisplayList(t, e) {
      return e = e || !1, t && this.updateDisplayList(e), this._displayList;
    },
    updateDisplayList: function updateDisplayList(t) {
      this._displayListLen = 0;

      for (var e = this._roots, i = this._displayList, n = 0, r = e.length; r > n; n++) this._updateAndAddDisplayable(e[n], null, t);

      i.length = this._displayListLen, qp.canvasSupported && zi(i, Bi);
    },
    _updateAndAddDisplayable: function _updateAndAddDisplayable(t, e, i) {
      if (!t.ignore || i) {
        t.beforeUpdate(), t.__dirty && t.update(), t.afterUpdate();
        var n = t.clipPath;

        if (n) {
          e = e ? e.slice() : [];

          for (var r = n, a = t; r;) r.parent = a, r.updateTransform(), e.push(r), a = r, r = r.clipPath;
        }

        if (t.isGroup) {
          for (var o = t._children, s = 0; s < o.length; s++) {
            var l = o[s];
            t.__dirty && (l.__dirty = !0), this._updateAndAddDisplayable(l, e, i);
          }

          t.__dirty = !1;
        } else t.__clipPaths = e, this._displayList[this._displayListLen++] = t;
      }
    },
    addRoot: function addRoot(t) {
      t.__storage !== this && (t instanceof uv && t.addChildrenToStorage(this), this.addToStorage(t), this._roots.push(t));
    },
    delRoot: function delRoot(t) {
      if (null == t) {
        for (var e = 0; e < this._roots.length; e++) {
          var i = this._roots[e];
          i instanceof uv && i.delChildrenFromStorage(this);
        }

        return this._roots = [], this._displayList = [], void (this._displayListLen = 0);
      }

      if (t instanceof Array) for (var e = 0, n = t.length; n > e; e++) this.delRoot(t[e]);else {
        var r = u(this._roots, t);
        r >= 0 && (this.delFromStorage(t), this._roots.splice(r, 1), t instanceof uv && t.delChildrenFromStorage(this));
      }
    },
    addToStorage: function addToStorage(t) {
      return t && (t.__storage = this, t.dirty(!1)), this;
    },
    delFromStorage: function delFromStorage(t) {
      return t && (t.__storage = null), this;
    },
    dispose: function dispose() {
      this._renderList = this._roots = null;
    },
    displayableSortFunc: Bi
  };

  var fv = {
    shadowBlur: 1,
    shadowOffsetX: 1,
    shadowOffsetY: 1,
    textShadowBlur: 1,
    textShadowOffsetX: 1,
    textShadowOffsetY: 1,
    textBoxShadowBlur: 1,
    textBoxShadowOffsetX: 1,
    textBoxShadowOffsetY: 1
  },
      pv = function pv(t, e, i) {
    return fv.hasOwnProperty(e) ? i *= t.dpr : i;
  },
      gv = {
    NONE: 0,
    STYLE_BIND: 1,
    PLAIN_TEXT: 2
  },
      vv = 9,
      mv = [["shadowBlur", 0], ["shadowOffsetX", 0], ["shadowOffsetY", 0], ["shadowColor", "#000"], ["lineCap", "butt"], ["lineJoin", "miter"], ["miterLimit", 10]],
      yv = function yv(t) {
    this.extendFrom(t, !1);
  };

  yv.prototype = {
    constructor: yv,
    fill: "#000",
    stroke: null,
    opacity: 1,
    fillOpacity: null,
    strokeOpacity: null,
    lineDash: null,
    lineDashOffset: 0,
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    lineWidth: 1,
    strokeNoScale: !1,
    text: null,
    font: null,
    textFont: null,
    fontStyle: null,
    fontWeight: null,
    fontSize: null,
    fontFamily: null,
    textTag: null,
    textFill: "#000",
    textStroke: null,
    textWidth: null,
    textHeight: null,
    textStrokeWidth: 0,
    textLineHeight: null,
    textPosition: "inside",
    textRect: null,
    textOffset: null,
    textAlign: null,
    textVerticalAlign: null,
    textDistance: 5,
    textShadowColor: "transparent",
    textShadowBlur: 0,
    textShadowOffsetX: 0,
    textShadowOffsetY: 0,
    textBoxShadowColor: "transparent",
    textBoxShadowBlur: 0,
    textBoxShadowOffsetX: 0,
    textBoxShadowOffsetY: 0,
    transformText: !1,
    textRotation: 0,
    textOrigin: null,
    textBackgroundColor: null,
    textBorderColor: null,
    textBorderWidth: 0,
    textBorderRadius: 0,
    textPadding: null,
    rich: null,
    truncate: null,
    blend: null,
    bind: function bind(t, e, i) {
      var n = this,
          r = i && i.style,
          a = !r || t.__attrCachedBy !== gv.STYLE_BIND;
      t.__attrCachedBy = gv.STYLE_BIND;

      for (var o = 0; o < mv.length; o++) {
        var s = mv[o],
            l = s[0];
        (a || n[l] !== r[l]) && (t[l] = pv(t, l, n[l] || s[1]));
      }

      if ((a || n.fill !== r.fill) && (t.fillStyle = n.fill), (a || n.stroke !== r.stroke) && (t.strokeStyle = n.stroke), (a || n.opacity !== r.opacity) && (t.globalAlpha = null == n.opacity ? 1 : n.opacity), (a || n.blend !== r.blend) && (t.globalCompositeOperation = n.blend || "source-over"), this.hasStroke()) {
        var u = n.lineWidth;
        t.lineWidth = u / (this.strokeNoScale && e && e.getLineScale ? e.getLineScale() : 1);
      }
    },
    hasFill: function hasFill() {
      var t = this.fill;
      return null != t && "none" !== t;
    },
    hasStroke: function hasStroke() {
      var t = this.stroke;
      return null != t && "none" !== t && this.lineWidth > 0;
    },
    extendFrom: function extendFrom(t, e) {
      if (t) for (var i in t) !t.hasOwnProperty(i) || e !== !0 && (e === !1 ? this.hasOwnProperty(i) : null == t[i]) || (this[i] = t[i]);
    },
    set: function set(t, e) {
      "string" == typeof t ? this[t] = e : this.extendFrom(t, !0);
    },
    clone: function clone() {
      var t = new this.constructor();
      return t.extendFrom(this, !0), t;
    },
    getGradient: function getGradient(t, e, i) {
      for (var n = "radial" === e.type ? Ri : Ei, r = n(t, e, i), a = e.colorStops, o = 0; o < a.length; o++) r.addColorStop(a[o].offset, a[o].color);

      return r;
    }
  };

  for (var xv = yv.prototype, _v = 0; _v < mv.length; _v++) {
    var wv = mv[_v];
    wv[0] in xv || (xv[wv[0]] = wv[1]);
  }

  yv.getGradient = xv.getGradient;

  var bv = function bv(t, e) {
    this.image = t, this.repeat = e, this.type = "pattern";
  };

  bv.prototype.getCanvasPattern = function (t) {
    return t.createPattern(this.image, this.repeat || "repeat");
  };

  var Sv = function Sv(t, e, i) {
    var n;
    i = i || ev, "string" == typeof t ? n = Fi(t, e, i) : S(t) && (n = t, t = n.id), this.id = t, this.dom = n;
    var r = n.style;
    r && (n.onselectstart = Ni, r["-webkit-user-select"] = "none", r["user-select"] = "none", r["-webkit-touch-callout"] = "none", r["-webkit-tap-highlight-color"] = "rgba(0,0,0,0)", r.padding = 0, r.margin = 0, r["border-width"] = 0), this.domBack = null, this.ctxBack = null, this.painter = e, this.config = null, this.clearColor = 0, this.motionBlur = !1, this.lastFrameAlpha = .7, this.dpr = i;
  };

  Sv.prototype = {
    constructor: Sv,
    __dirty: !0,
    __used: !1,
    __drawIndex: 0,
    __startIndex: 0,
    __endIndex: 0,
    incremental: !1,
    getElementCount: function getElementCount() {
      return this.__endIndex - this.__startIndex;
    },
    initContext: function initContext() {
      this.ctx = this.dom.getContext("2d"), this.ctx.dpr = this.dpr;
    },
    createBackBuffer: function createBackBuffer() {
      var t = this.dpr;
      this.domBack = Fi("back-" + this.id, this.painter, t), this.ctxBack = this.domBack.getContext("2d"), 1 !== t && this.ctxBack.scale(t, t);
    },
    resize: function resize(t, e) {
      var i = this.dpr,
          n = this.dom,
          r = n.style,
          a = this.domBack;
      r && (r.width = t + "px", r.height = e + "px"), n.width = t * i, n.height = e * i, a && (a.width = t * i, a.height = e * i, 1 !== i && this.ctxBack.scale(i, i));
    },
    clear: function clear(t, e) {
      var i = this.dom,
          n = this.ctx,
          r = i.width,
          a = i.height,
          e = e || this.clearColor,
          o = this.motionBlur && !t,
          s = this.lastFrameAlpha,
          l = this.dpr;

      if (o && (this.domBack || this.createBackBuffer(), this.ctxBack.globalCompositeOperation = "copy", this.ctxBack.drawImage(i, 0, 0, r / l, a / l)), n.clearRect(0, 0, r, a), e && "transparent" !== e) {
        var u;
        e.colorStops ? (u = e.__canvasGradient || yv.getGradient(n, e, {
          x: 0,
          y: 0,
          width: r,
          height: a
        }), e.__canvasGradient = u) : e.image && (u = bv.prototype.getCanvasPattern.call(e, n)), n.save(), n.fillStyle = u || e, n.fillRect(0, 0, r, a), n.restore();
      }

      if (o) {
        var h = this.domBack;
        n.save(), n.globalAlpha = s, n.drawImage(h, 0, 0, r, a), n.restore();
      }
    }
  };

  var Mv = "undefined" != typeof window && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function (t) {
    setTimeout(t, 16);
  },
      Iv = new Hg(50),
      Cv = {},
      Tv = 0,
      Av = 5e3,
      Dv = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g,
      kv = "12px sans-serif",
      Pv = {};

  Pv.measureText = function (t, e) {
    var i = l();
    return i.font = e || kv, i.measureText(t);
  };

  var Ov = kv,
      Lv = {
    left: 1,
    right: 1,
    center: 1
  },
      zv = {
    top: 1,
    bottom: 1,
    middle: 1
  },
      Bv = [["textShadowBlur", "shadowBlur", 0], ["textShadowOffsetX", "shadowOffsetX", 0], ["textShadowOffsetY", "shadowOffsetY", 0], ["textShadowColor", "shadowColor", "transparent"]],
      Ev = {},
      Rv = {},
      Nv = new Ci(),
      Fv = function Fv() {};

  Fv.prototype = {
    constructor: Fv,
    drawRectText: function drawRectText(t, e) {
      var i = this.style;
      e = i.textRect || e, this.__dirty && un(i, !0);
      var n = i.text;

      if (null != n && (n += ""), Cn(n, i)) {
        t.save();
        var r = this.transform;
        i.transformText ? this.setTransform(t) : r && (Nv.copy(e), Nv.applyTransform(r), e = Nv), cn(this, t, n, i, e, vv), t.restore();
      }
    }
  }, Tn.prototype = {
    constructor: Tn,
    type: "displayable",
    __dirty: !0,
    invisible: !1,
    z: 0,
    z2: 0,
    zlevel: 0,
    draggable: !1,
    dragging: !1,
    silent: !1,
    culling: !1,
    cursor: "pointer",
    rectHover: !1,
    progressive: !1,
    incremental: !1,
    globalScaleRatio: 1,
    beforeBrush: function beforeBrush() {},
    afterBrush: function afterBrush() {},
    brush: function brush() {},
    getBoundingRect: function getBoundingRect() {},
    contain: function contain(t, e) {
      return this.rectContain(t, e);
    },
    traverse: function traverse(t, e) {
      t.call(e, this);
    },
    rectContain: function rectContain(t, e) {
      var i = this.transformCoordToLocal(t, e),
          n = this.getBoundingRect();
      return n.contain(i[0], i[1]);
    },
    dirty: function dirty() {
      this.__dirty = this.__dirtyText = !0, this._rect = null, this.__zr && this.__zr.refresh();
    },
    animateStyle: function animateStyle(t) {
      return this.animate("style", t);
    },
    attrKV: function attrKV(t, e) {
      "style" !== t ? av.prototype.attrKV.call(this, t, e) : this.style.set(e);
    },
    setStyle: function setStyle(t, e) {
      return this.style.set(t, e), this.dirty(!1), this;
    },
    useStyle: function useStyle(t) {
      return this.style = new yv(t, this), this.dirty(!1), this;
    },
    calculateTextPosition: null
  }, h(Tn, av), c(Tn, Fv), An.prototype = {
    constructor: An,
    type: "image",
    brush: function brush(t, e) {
      var i = this.style,
          n = i.image;
      i.bind(t, this, e);
      var r = this._image = Wi(n, this._image, this, this.onload);

      if (r && Hi(r)) {
        var a = i.x || 0,
            o = i.y || 0,
            s = i.width,
            l = i.height,
            u = r.width / r.height;

        if (null == s && null != l ? s = l * u : null == l && null != s ? l = s / u : null == s && null == l && (s = r.width, l = r.height), this.setTransform(t), i.sWidth && i.sHeight) {
          var h = i.sx || 0,
              c = i.sy || 0;
          t.drawImage(r, h, c, i.sWidth, i.sHeight, a, o, s, l);
        } else if (i.sx && i.sy) {
          var h = i.sx,
              c = i.sy,
              d = s - h,
              f = l - c;
          t.drawImage(r, h, c, d, f, a, o, s, l);
        } else t.drawImage(r, a, o, s, l);

        null != i.text && (this.restoreTransform(t), this.drawRectText(t, this.getBoundingRect()));
      }
    },
    getBoundingRect: function getBoundingRect() {
      var t = this.style;
      return this._rect || (this._rect = new Ci(t.x || 0, t.y || 0, t.width || 0, t.height || 0)), this._rect;
    }
  }, h(An, Tn);

  var Vv = 1e5,
      Wv = 314159,
      Gv = .01,
      Hv = .001,
      Zv = new Ci(0, 0, 0, 0),
      Xv = new Ci(0, 0, 0, 0),
      Yv = function Yv(t, e, i) {
    this.type = "canvas";
    var n = !t.nodeName || "CANVAS" === t.nodeName.toUpperCase();
    this._opts = i = o({}, i || {}), this.dpr = i.devicePixelRatio || ev, this._singleCanvas = n, this.root = t;
    var r = t.style;
    r && (r["-webkit-tap-highlight-color"] = "transparent", r["-webkit-user-select"] = r["user-select"] = r["-webkit-touch-callout"] = "none", t.innerHTML = ""), this.storage = e;
    var a = this._zlevelList = [],
        s = this._layers = {};

    if (this._layerConfig = {}, this._needsManuallyCompositing = !1, n) {
      var l = t.width,
          u = t.height;
      null != i.width && (l = i.width), null != i.height && (u = i.height), this.dpr = i.devicePixelRatio || 1, t.width = l * this.dpr, t.height = u * this.dpr, this._width = l, this._height = u;
      var h = new Sv(t, this, this.dpr);
      h.__builtin__ = !0, h.initContext(), s[Wv] = h, h.zlevel = Wv, a.push(Wv), this._domRoot = t;
    } else {
      this._width = this._getSize(0), this._height = this._getSize(1);
      var c = this._domRoot = zn(this._width, this._height);
      t.appendChild(c);
    }

    this._hoverlayer = null, this._hoverElements = [];
  };

  Yv.prototype = {
    constructor: Yv,
    getType: function getType() {
      return "canvas";
    },
    isSingleCanvas: function isSingleCanvas() {
      return this._singleCanvas;
    },
    getViewportRoot: function getViewportRoot() {
      return this._domRoot;
    },
    getViewportRootOffset: function getViewportRootOffset() {
      var t = this.getViewportRoot();
      return t ? {
        offsetLeft: t.offsetLeft || 0,
        offsetTop: t.offsetTop || 0
      } : void 0;
    },
    refresh: function refresh(t) {
      var e = this.storage.getDisplayList(!0),
          i = this._zlevelList;
      this._redrawId = Math.random(), this._paintList(e, t, this._redrawId);

      for (var n = 0; n < i.length; n++) {
        var r = i[n],
            a = this._layers[r];

        if (!a.__builtin__ && a.refresh) {
          var o = 0 === n ? this._backgroundColor : null;
          a.refresh(o);
        }
      }

      return this.refreshHover(), this;
    },
    addHover: function addHover(t, e) {
      if (!t.__hoverMir) {
        var i = new t.constructor({
          style: t.style,
          shape: t.shape,
          z: t.z,
          z2: t.z2,
          silent: t.silent
        });
        return i.__from = t, t.__hoverMir = i, e && i.setStyle(e), this._hoverElements.push(i), i;
      }
    },
    removeHover: function removeHover(t) {
      var e = t.__hoverMir,
          i = this._hoverElements,
          n = u(i, e);
      n >= 0 && i.splice(n, 1), t.__hoverMir = null;
    },
    clearHover: function clearHover() {
      for (var t = this._hoverElements, e = 0; e < t.length; e++) {
        var i = t[e].__from;
        i && (i.__hoverMir = null);
      }

      t.length = 0;
    },
    refreshHover: function refreshHover() {
      var t = this._hoverElements,
          e = t.length,
          i = this._hoverlayer;

      if (i && i.clear(), e) {
        zi(t, this.storage.displayableSortFunc), i || (i = this._hoverlayer = this.getLayer(Vv));
        var n = {};
        i.ctx.save();

        for (var r = 0; e > r;) {
          var a = t[r],
              o = a.__from;
          o && o.__zr ? (r++, o.invisible || (a.transform = o.transform, a.invTransform = o.invTransform, a.__clipPaths = o.__clipPaths, this._doPaintEl(a, i, !0, n))) : (t.splice(r, 1), o.__hoverMir = null, e--);
        }

        i.ctx.restore();
      }
    },
    getHoverLayer: function getHoverLayer() {
      return this.getLayer(Vv);
    },
    _paintList: function _paintList(t, e, i) {
      if (this._redrawId === i) {
        e = e || !1, this._updateLayerStatus(t);

        var n = this._doPaintList(t, e);

        if (this._needsManuallyCompositing && this._compositeManually(), !n) {
          var r = this;
          Mv(function () {
            r._paintList(t, e, i);
          });
        }
      }
    },
    _compositeManually: function _compositeManually() {
      var t = this.getLayer(Wv).ctx,
          e = this._domRoot.width,
          i = this._domRoot.height;
      t.clearRect(0, 0, e, i), this.eachBuiltinLayer(function (n) {
        n.virtual && t.drawImage(n.dom, 0, 0, e, i);
      });
    },
    _doPaintList: function _doPaintList(t, e) {
      for (var i = [], n = 0; n < this._zlevelList.length; n++) {
        var r = this._zlevelList[n],
            a = this._layers[r];
        a.__builtin__ && a !== this._hoverlayer && (a.__dirty || e) && i.push(a);
      }

      for (var o = !0, s = 0; s < i.length; s++) {
        var a = i[s],
            l = a.ctx,
            u = {};
        l.save();
        var h = e ? a.__startIndex : a.__drawIndex,
            c = !e && a.incremental && Date.now,
            d = c && Date.now(),
            p = a.zlevel === this._zlevelList[0] ? this._backgroundColor : null;
        if (a.__startIndex === a.__endIndex) a.clear(!1, p);else if (h === a.__startIndex) {
          var g = t[h];
          g.incremental && g.notClear && !e || a.clear(!1, p);
        }
        -1 === h && (console.error("For some unknown reason. drawIndex is -1"), h = a.__startIndex);

        for (var v = h; v < a.__endIndex; v++) {
          var m = t[v];

          if (this._doPaintEl(m, a, e, u), m.__dirty = m.__dirtyText = !1, c) {
            var y = Date.now() - d;
            if (y > 15) break;
          }
        }

        a.__drawIndex = v, a.__drawIndex < a.__endIndex && (o = !1), u.prevElClipPaths && l.restore(), l.restore();
      }

      return qp.wxa && f(this._layers, function (t) {
        t && t.ctx && t.ctx.draw && t.ctx.draw();
      }), o;
    },
    _doPaintEl: function _doPaintEl(t, e, i, n) {
      var r = e.ctx,
          a = t.transform;

      if (!(!e.__dirty && !i || t.invisible || 0 === t.style.opacity || a && !a[0] && !a[3] || t.culling && Pn(t, this._width, this._height))) {
        var o = t.__clipPaths,
            s = n.prevElClipPaths;
        (!s || On(o, s)) && (s && (r.restore(), n.prevElClipPaths = null, n.prevEl = null), o && (r.save(), Ln(o, r), n.prevElClipPaths = o)), t.beforeBrush && t.beforeBrush(r), t.brush(r, n.prevEl || null), n.prevEl = t, t.afterBrush && t.afterBrush(r);
      }
    },
    getLayer: function getLayer(t, e) {
      this._singleCanvas && !this._needsManuallyCompositing && (t = Wv);
      var i = this._layers[t];
      return i || (i = new Sv("zr_" + t, this, this.dpr), i.zlevel = t, i.__builtin__ = !0, this._layerConfig[t] && r(i, this._layerConfig[t], !0), e && (i.virtual = e), this.insertLayer(t, i), i.initContext()), i;
    },
    insertLayer: function insertLayer(t, e) {
      var i = this._layers,
          n = this._zlevelList,
          r = n.length,
          a = null,
          o = -1,
          s = this._domRoot;
      if (i[t]) return void nv("ZLevel " + t + " has been used already");
      if (!kn(e)) return void nv("Layer of zlevel " + t + " is not valid");

      if (r > 0 && t > n[0]) {
        for (o = 0; r - 1 > o && !(n[o] < t && n[o + 1] > t); o++);

        a = i[n[o]];
      }

      if (n.splice(o + 1, 0, t), i[t] = e, !e.virtual) if (a) {
        var l = a.dom;
        l.nextSibling ? s.insertBefore(e.dom, l.nextSibling) : s.appendChild(e.dom);
      } else s.firstChild ? s.insertBefore(e.dom, s.firstChild) : s.appendChild(e.dom);
    },
    eachLayer: function eachLayer(t, e) {
      var i,
          n,
          r = this._zlevelList;

      for (n = 0; n < r.length; n++) i = r[n], t.call(e, this._layers[i], i);
    },
    eachBuiltinLayer: function eachBuiltinLayer(t, e) {
      var i,
          n,
          r,
          a = this._zlevelList;

      for (r = 0; r < a.length; r++) n = a[r], i = this._layers[n], i.__builtin__ && t.call(e, i, n);
    },
    eachOtherLayer: function eachOtherLayer(t, e) {
      var i,
          n,
          r,
          a = this._zlevelList;

      for (r = 0; r < a.length; r++) n = a[r], i = this._layers[n], i.__builtin__ || t.call(e, i, n);
    },
    getLayers: function getLayers() {
      return this._layers;
    },
    _updateLayerStatus: function _updateLayerStatus(t) {
      function e(t) {
        r && (r.__endIndex !== t && (r.__dirty = !0), r.__endIndex = t);
      }

      if (this.eachBuiltinLayer(function (t) {
        t.__dirty = t.__used = !1;
      }), this._singleCanvas) for (var i = 1; i < t.length; i++) {
        var n = t[i];

        if (n.zlevel !== t[i - 1].zlevel || n.incremental) {
          this._needsManuallyCompositing = !0;
          break;
        }
      }

      for (var r = null, a = 0, i = 0; i < t.length; i++) {
        var o,
            n = t[i],
            s = n.zlevel;
        n.incremental ? (o = this.getLayer(s + Hv, this._needsManuallyCompositing), o.incremental = !0, a = 1) : o = this.getLayer(s + (a > 0 ? Gv : 0), this._needsManuallyCompositing), o.__builtin__ || nv("ZLevel " + s + " has been used by unkown layer " + o.id), o !== r && (o.__used = !0, o.__startIndex !== i && (o.__dirty = !0), o.__startIndex = i, o.__drawIndex = o.incremental ? -1 : i, e(i), r = o), n.__dirty && (o.__dirty = !0, o.incremental && o.__drawIndex < 0 && (o.__drawIndex = i));
      }

      e(i), this.eachBuiltinLayer(function (t) {
        !t.__used && t.getElementCount() > 0 && (t.__dirty = !0, t.__startIndex = t.__endIndex = t.__drawIndex = 0), t.__dirty && t.__drawIndex < 0 && (t.__drawIndex = t.__startIndex);
      });
    },
    clear: function clear() {
      return this.eachBuiltinLayer(this._clearLayer), this;
    },
    _clearLayer: function _clearLayer(t) {
      t.clear();
    },
    setBackgroundColor: function setBackgroundColor(t) {
      this._backgroundColor = t;
    },
    configLayer: function configLayer(t, e) {
      if (e) {
        var i = this._layerConfig;
        i[t] ? r(i[t], e, !0) : i[t] = e;

        for (var n = 0; n < this._zlevelList.length; n++) {
          var a = this._zlevelList[n];

          if (a === t || a === t + Gv) {
            var o = this._layers[a];
            r(o, i[t], !0);
          }
        }
      }
    },
    delLayer: function delLayer(t) {
      var e = this._layers,
          i = this._zlevelList,
          n = e[t];
      n && (n.dom.parentNode.removeChild(n.dom), delete e[t], i.splice(u(i, t), 1));
    },
    resize: function resize(t, e) {
      if (this._domRoot.style) {
        var i = this._domRoot;
        i.style.display = "none";
        var n = this._opts;

        if (null != t && (n.width = t), null != e && (n.height = e), t = this._getSize(0), e = this._getSize(1), i.style.display = "", this._width !== t || e !== this._height) {
          i.style.width = t + "px", i.style.height = e + "px";

          for (var r in this._layers) this._layers.hasOwnProperty(r) && this._layers[r].resize(t, e);

          f(this._progressiveLayers, function (i) {
            i.resize(t, e);
          }), this.refresh(!0);
        }

        this._width = t, this._height = e;
      } else {
        if (null == t || null == e) return;
        this._width = t, this._height = e, this.getLayer(Wv).resize(t, e);
      }

      return this;
    },
    clearLayer: function clearLayer(t) {
      var e = this._layers[t];
      e && e.clear();
    },
    dispose: function dispose() {
      this.root.innerHTML = "", this.root = this.storage = this._domRoot = this._layers = null;
    },
    getRenderedCanvas: function getRenderedCanvas(t) {
      if (t = t || {}, this._singleCanvas && !this._compositeManually) return this._layers[Wv].dom;
      var e = new Sv("image", this, t.pixelRatio || this.dpr);

      if (e.initContext(), e.clear(!1, t.backgroundColor || this._backgroundColor), t.pixelRatio <= this.dpr) {
        this.refresh();
        var i = e.dom.width,
            n = e.dom.height,
            r = e.ctx;
        this.eachLayer(function (t) {
          t.__builtin__ ? r.drawImage(t.dom, 0, 0, i, n) : t.renderToCanvas && (e.ctx.save(), t.renderToCanvas(e.ctx), e.ctx.restore());
        });
      } else for (var a = {}, o = this.storage.getDisplayList(!0), s = 0; s < o.length; s++) {
        var l = o[s];

        this._doPaintEl(l, e, !0, a);
      }

      return e.dom;
    },
    getWidth: function getWidth() {
      return this._width;
    },
    getHeight: function getHeight() {
      return this._height;
    },
    _getSize: function _getSize(t) {
      var e = this._opts,
          i = ["width", "height"][t],
          n = ["clientWidth", "clientHeight"][t],
          r = ["paddingLeft", "paddingTop"][t],
          a = ["paddingRight", "paddingBottom"][t];
      if (null != e[i] && "auto" !== e[i]) return parseFloat(e[i]);
      var o = this.root,
          s = document.defaultView.getComputedStyle(o);
      return (o[n] || Dn(s[i]) || Dn(o.style[i])) - (Dn(s[r]) || 0) - (Dn(s[a]) || 0) | 0;
    },
    pathToImage: function pathToImage(t, e) {
      e = e || this.dpr;
      var i = document.createElement("canvas"),
          n = i.getContext("2d"),
          r = t.getBoundingRect(),
          a = t.style,
          o = a.shadowBlur * e,
          s = a.shadowOffsetX * e,
          l = a.shadowOffsetY * e,
          u = a.hasStroke() ? a.lineWidth : 0,
          h = Math.max(u / 2, -s + o),
          c = Math.max(u / 2, s + o),
          d = Math.max(u / 2, -l + o),
          f = Math.max(u / 2, l + o),
          p = r.width + h + c,
          g = r.height + d + f;
      i.width = p * e, i.height = g * e, n.scale(e, e), n.clearRect(0, 0, p, g), n.dpr = e;
      var v = {
        position: t.position,
        rotation: t.rotation,
        scale: t.scale
      };
      t.position = [h - r.x, d - r.y], t.rotation = 0, t.scale = [1, 1], t.updateTransform(), t && t.brush(n);
      var m = An,
          y = new m({
        style: {
          x: 0,
          y: 0,
          image: i
        }
      });
      return null != v.position && (y.position = t.position = v.position), null != v.rotation && (y.rotation = t.rotation = v.rotation), null != v.scale && (y.scale = t.scale = v.scale), y;
    }
  };

  var Uv = function Uv(t) {
    t = t || {}, this.stage = t.stage || {}, this.onframe = t.onframe || function () {}, this._clips = [], this._running = !1, this._time, this._pausedTime, this._pauseStart, this._paused = !1, mg.call(this);
  };

  Uv.prototype = {
    constructor: Uv,
    addClip: function addClip(t) {
      this._clips.push(t);
    },
    addAnimator: function addAnimator(t) {
      t.animation = this;

      for (var e = t.getClips(), i = 0; i < e.length; i++) this.addClip(e[i]);
    },
    removeClip: function removeClip(t) {
      var e = u(this._clips, t);
      e >= 0 && this._clips.splice(e, 1);
    },
    removeAnimator: function removeAnimator(t) {
      for (var e = t.getClips(), i = 0; i < e.length; i++) this.removeClip(e[i]);

      t.animation = null;
    },
    _update: function _update() {
      for (var t = new Date().getTime() - this._pausedTime, e = t - this._time, i = this._clips, n = i.length, r = [], a = [], o = 0; n > o; o++) {
        var s = i[o],
            l = s.step(t, e);
        l && (r.push(l), a.push(s));
      }

      for (var o = 0; n > o;) i[o]._needsRemove ? (i[o] = i[n - 1], i.pop(), n--) : o++;

      n = r.length;

      for (var o = 0; n > o; o++) a[o].fire(r[o]);

      this._time = t, this.onframe(e), this.trigger("frame", e), this.stage.update && this.stage.update();
    },
    _startLoop: function _startLoop() {
      function t() {
        e._running && (Mv(t), !e._paused && e._update());
      }

      var e = this;
      this._running = !0, Mv(t);
    },
    start: function start() {
      this._time = new Date().getTime(), this._pausedTime = 0, this._startLoop();
    },
    stop: function stop() {
      this._running = !1;
    },
    pause: function pause() {
      this._paused || (this._pauseStart = new Date().getTime(), this._paused = !0);
    },
    resume: function resume() {
      this._paused && (this._pausedTime += new Date().getTime() - this._pauseStart, this._paused = !1);
    },
    clear: function clear() {
      this._clips = [];
    },
    isFinished: function isFinished() {
      return !this._clips.length;
    },
    animate: function animate(t, e) {
      e = e || {};
      var i = new Qg(t, e.loop, e.getter, e.setter);
      return this.addAnimator(i), i;
    }
  }, c(Uv, mg);

  var jv = 300,
      qv = qp.domSupported,
      Kv = function () {
    var t = ["click", "dblclick", "mousewheel", "mouseout", "mouseup", "mousedown", "mousemove", "contextmenu"],
        e = ["touchstart", "touchend", "touchmove"],
        i = {
      pointerdown: 1,
      pointerup: 1,
      pointermove: 1,
      pointerout: 1
    },
        n = p(t, function (t) {
      var e = t.replace("mouse", "pointer");
      return i.hasOwnProperty(e) ? e : t;
    });
    return {
      mouse: t,
      touch: e,
      pointer: n
    };
  }(),
      $v = {
    mouse: ["mousemove", "mouseup"],
    pointer: ["pointermove", "pointerup"]
  },
      Qv = Wn.prototype;

  Qv.stopPropagation = Qv.stopImmediatePropagation = Qv.preventDefault = V;
  var Jv = {
    mousedown: function mousedown(t) {
      t = be(this.dom, t), this._mayPointerCapture = [t.zrX, t.zrY], this.trigger("mousedown", t);
    },
    mousemove: function mousemove(t) {
      t = be(this.dom, t);
      var e = this._mayPointerCapture;
      !e || t.zrX === e[0] && t.zrY === e[1] || Yn(this, !0), this.trigger("mousemove", t);
    },
    mouseup: function mouseup(t) {
      t = be(this.dom, t), Yn(this, !1), this.trigger("mouseup", t);
    },
    mouseout: function mouseout(t) {
      t = be(this.dom, t), this._pointerCapturing && (t.zrEventControl = "no_globalout");
      var e = t.toElement || t.relatedTarget;
      t.zrIsToLocalDOM = Vn(this, e), this.trigger("mouseout", t);
    },
    touchstart: function touchstart(t) {
      t = be(this.dom, t), Nn(t), this._lastTouchMoment = new Date(), this.handler.processGesture(t, "start"), Jv.mousemove.call(this, t), Jv.mousedown.call(this, t);
    },
    touchmove: function touchmove(t) {
      t = be(this.dom, t), Nn(t), this.handler.processGesture(t, "change"), Jv.mousemove.call(this, t);
    },
    touchend: function touchend(t) {
      t = be(this.dom, t), Nn(t), this.handler.processGesture(t, "end"), Jv.mouseup.call(this, t), +new Date() - this._lastTouchMoment < jv && Jv.click.call(this, t);
    },
    pointerdown: function pointerdown(t) {
      Jv.mousedown.call(this, t);
    },
    pointermove: function pointermove(t) {
      En(t) || Jv.mousemove.call(this, t);
    },
    pointerup: function pointerup(t) {
      Jv.mouseup.call(this, t);
    },
    pointerout: function pointerout(t) {
      En(t) || Jv.mouseout.call(this, t);
    }
  };
  f(["click", "mousewheel", "dblclick", "contextmenu"], function (t) {
    Jv[t] = function (e) {
      e = be(this.dom, e), this.trigger(t, e);
    };
  });
  var tm = {
    pointermove: function pointermove(t) {
      En(t) || tm.mousemove.call(this, t);
    },
    pointerup: function pointerup(t) {
      tm.mouseup.call(this, t);
    },
    mousemove: function mousemove(t) {
      this.trigger("mousemove", t);
    },
    mouseup: function mouseup(t) {
      var e = this._pointerCapturing;
      Yn(this, !1), this.trigger("mouseup", t), e && (t.zrEventControl = "only_globalout", this.trigger("mouseout", t));
    }
  },
      em = jn.prototype;
  em.dispose = function () {
    Xn(this._localHandlerScope), qv && Xn(this._globalHandlerScope);
  }, em.setCursor = function (t) {
    this.dom.style && (this.dom.style.cursor = t || "default");
  }, c(jn, mg);

  var im = !qp.canvasSupported,
      nm = {
    canvas: Yv
  },
      rm = {},
      am = "4.3.0",
      om = function om(t, e, i) {
    i = i || {}, this.dom = e, this.id = t;
    var n = this,
        r = new dv(),
        a = i.renderer;

    if (im) {
      if (!nm.vml) throw new Error("You need to require 'zrender/vml/vml' to support IE8");
      a = "vml";
    } else a && nm[a] || (a = "canvas");

    var o = new nm[a](e, r, i, t);
    this.storage = r, this.painter = o;
    var s = qp.node || qp.worker ? null : new jn(o.getViewportRoot(), o.root);
    this.handler = new Dg(r, o, s, o.root), this.animation = new Uv({
      stage: {
        update: y(this.flush, this)
      }
    }), this.animation.start(), this._needsRefresh;
    var l = r.delFromStorage,
        u = r.addToStorage;
    r.delFromStorage = function (t) {
      l.call(r, t), t && t.removeSelfFromZr(n);
    }, r.addToStorage = function (t) {
      u.call(r, t), t.addSelfToZr(n);
    };
  };

  om.prototype = {
    constructor: om,
    getId: function getId() {
      return this.id;
    },
    add: function add(t) {
      this.storage.addRoot(t), this._needsRefresh = !0;
    },
    remove: function remove(t) {
      this.storage.delRoot(t), this._needsRefresh = !0;
    },
    configLayer: function configLayer(t, e) {
      this.painter.configLayer && this.painter.configLayer(t, e), this._needsRefresh = !0;
    },
    setBackgroundColor: function setBackgroundColor(t) {
      this.painter.setBackgroundColor && this.painter.setBackgroundColor(t), this._needsRefresh = !0;
    },
    refreshImmediately: function refreshImmediately() {
      this._needsRefresh = this._needsRefreshHover = !1, this.painter.refresh(), this._needsRefresh = this._needsRefreshHover = !1;
    },
    refresh: function refresh() {
      this._needsRefresh = !0;
    },
    flush: function flush() {
      var t;
      this._needsRefresh && (t = !0, this.refreshImmediately()), this._needsRefreshHover && (t = !0, this.refreshHoverImmediately()), t && this.trigger("rendered");
    },
    addHover: function addHover(t, e) {
      if (this.painter.addHover) {
        var i = this.painter.addHover(t, e);
        return this.refreshHover(), i;
      }
    },
    removeHover: function removeHover(t) {
      this.painter.removeHover && (this.painter.removeHover(t), this.refreshHover());
    },
    clearHover: function clearHover() {
      this.painter.clearHover && (this.painter.clearHover(), this.refreshHover());
    },
    refreshHover: function refreshHover() {
      this._needsRefreshHover = !0;
    },
    refreshHoverImmediately: function refreshHoverImmediately() {
      this._needsRefreshHover = !1, this.painter.refreshHover && this.painter.refreshHover();
    },
    resize: function resize(t) {
      t = t || {}, this.painter.resize(t.width, t.height), this.handler.resize();
    },
    clearAnimation: function clearAnimation() {
      this.animation.clear();
    },
    getWidth: function getWidth() {
      return this.painter.getWidth();
    },
    getHeight: function getHeight() {
      return this.painter.getHeight();
    },
    pathToImage: function pathToImage(t, e) {
      return this.painter.pathToImage(t, e);
    },
    setCursorStyle: function setCursorStyle(t) {
      this.handler.setCursorStyle(t);
    },
    findHover: function findHover(t, e) {
      return this.handler.findHover(t, e);
    },
    on: function on(t, e, i) {
      this.handler.on(t, e, i);
    },
    off: function off(t, e) {
      this.handler.off(t, e);
    },
    trigger: function trigger(t, e) {
      this.handler.trigger(t, e);
    },
    clear: function clear() {
      this.storage.delRoot(), this.painter.clear();
    },
    dispose: function dispose() {
      this.animation.stop(), this.clear(), this.storage.dispose(), this.painter.dispose(), this.handler.dispose(), this.animation = this.storage = this.painter = this.handler = null, Jn(this.id);
    }
  };

  var sm = (Object.freeze || Object)({
    version: am,
    init: qn,
    dispose: Kn,
    getInstance: $n,
    registerPainter: Qn
  }),
      lm = f,
      um = S,
      hm = _,
      cm = "series\x00",
      dm = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "rich", "tag", "color", "textBorderColor", "textBorderWidth", "width", "height", "lineHeight", "align", "verticalAlign", "baseline", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY", "backgroundColor", "borderColor", "borderWidth", "borderRadius", "padding"],
      fm = 0,
      pm = ".",
      gm = "___EC__COMPONENT__CONTAINER___",
      vm = 0,
      mm = function mm(t) {
    for (var e = 0; e < t.length; e++) t[e][1] || (t[e][1] = t[e][0]);

    return function (e, i, n) {
      for (var r = {}, a = 0; a < t.length; a++) {
        var o = t[a][1];

        if (!(i && u(i, o) >= 0 || n && u(n, o) < 0)) {
          var s = e.getShallow(o);
          null != s && (r[t[a][0]] = s);
        }
      }

      return r;
    };
  },
      ym = mm([["lineWidth", "width"], ["stroke", "color"], ["opacity"], ["shadowBlur"], ["shadowOffsetX"], ["shadowOffsetY"], ["shadowColor"]]),
      xm = {
    getLineStyle: function getLineStyle(t) {
      var e = ym(this, t);
      return e.lineDash = this.getLineDash(e.lineWidth), e;
    },
    getLineDash: function getLineDash(t) {
      null == t && (t = 1);
      var e = this.get("type"),
          i = Math.max(t, 2),
          n = 4 * t;
      return "solid" === e || null == e ? !1 : "dashed" === e ? [n, n] : [i, i];
    }
  },
      _m = mm([["fill", "color"], ["shadowBlur"], ["shadowOffsetX"], ["shadowOffsetY"], ["opacity"], ["shadowColor"]]),
      wm = {
    getAreaStyle: function getAreaStyle(t, e) {
      return _m(this, t, e);
    }
  },
      bm = Math.pow,
      Sm = Math.sqrt,
      Mm = 1e-8,
      Im = 1e-4,
      Cm = Sm(3),
      Tm = 1 / 3,
      Am = W(),
      Dm = W(),
      km = W(),
      Pm = Math.min,
      Om = Math.max,
      Lm = Math.sin,
      zm = Math.cos,
      Bm = 2 * Math.PI,
      Em = W(),
      Rm = W(),
      Nm = W(),
      Fm = [],
      Vm = [],
      Wm = {
    M: 1,
    L: 2,
    C: 3,
    Q: 4,
    A: 5,
    Z: 6,
    R: 7
  },
      Gm = [],
      Hm = [],
      Zm = [],
      Xm = [],
      Ym = Math.min,
      Um = Math.max,
      jm = Math.cos,
      qm = Math.sin,
      Km = Math.sqrt,
      $m = Math.abs,
      Qm = "undefined" != typeof Float32Array,
      Jm = function Jm(t) {
    this._saveData = !t, this._saveData && (this.data = []), this._ctx = null;
  };

  Jm.prototype = {
    constructor: Jm,
    _xi: 0,
    _yi: 0,
    _x0: 0,
    _y0: 0,
    _ux: 0,
    _uy: 0,
    _len: 0,
    _lineDash: null,
    _dashOffset: 0,
    _dashIdx: 0,
    _dashSum: 0,
    setScale: function setScale(t, e, i) {
      i = i || 0, this._ux = $m(i / ev / t) || 0, this._uy = $m(i / ev / e) || 0;
    },
    getContext: function getContext() {
      return this._ctx;
    },
    beginPath: function beginPath(t) {
      return this._ctx = t, t && t.beginPath(), t && (this.dpr = t.dpr), this._saveData && (this._len = 0), this._lineDash && (this._lineDash = null, this._dashOffset = 0), this;
    },
    moveTo: function moveTo(t, e) {
      return this.addData(Wm.M, t, e), this._ctx && this._ctx.moveTo(t, e), this._x0 = t, this._y0 = e, this._xi = t, this._yi = e, this;
    },
    lineTo: function lineTo(t, e) {
      var i = $m(t - this._xi) > this._ux || $m(e - this._yi) > this._uy || this._len < 5;
      return this.addData(Wm.L, t, e), this._ctx && i && (this._needsDash() ? this._dashedLineTo(t, e) : this._ctx.lineTo(t, e)), i && (this._xi = t, this._yi = e), this;
    },
    bezierCurveTo: function bezierCurveTo(t, e, i, n, r, a) {
      return this.addData(Wm.C, t, e, i, n, r, a), this._ctx && (this._needsDash() ? this._dashedBezierTo(t, e, i, n, r, a) : this._ctx.bezierCurveTo(t, e, i, n, r, a)), this._xi = r, this._yi = a, this;
    },
    quadraticCurveTo: function quadraticCurveTo(t, e, i, n) {
      return this.addData(Wm.Q, t, e, i, n), this._ctx && (this._needsDash() ? this._dashedQuadraticTo(t, e, i, n) : this._ctx.quadraticCurveTo(t, e, i, n)), this._xi = i, this._yi = n, this;
    },
    arc: function arc(t, e, i, n, r, a) {
      return this.addData(Wm.A, t, e, i, i, n, r - n, 0, a ? 0 : 1), this._ctx && this._ctx.arc(t, e, i, n, r, a), this._xi = jm(r) * i + t, this._yi = qm(r) * i + e, this;
    },
    arcTo: function arcTo(t, e, i, n, r) {
      return this._ctx && this._ctx.arcTo(t, e, i, n, r), this;
    },
    rect: function rect(t, e, i, n) {
      return this._ctx && this._ctx.rect(t, e, i, n), this.addData(Wm.R, t, e, i, n), this;
    },
    closePath: function closePath() {
      this.addData(Wm.Z);
      var t = this._ctx,
          e = this._x0,
          i = this._y0;
      return t && (this._needsDash() && this._dashedLineTo(e, i), t.closePath()), this._xi = e, this._yi = i, this;
    },
    fill: function fill(t) {
      t && t.fill(), this.toStatic();
    },
    stroke: function stroke(t) {
      t && t.stroke(), this.toStatic();
    },
    setLineDash: function setLineDash(t) {
      if (t instanceof Array) {
        this._lineDash = t, this._dashIdx = 0;

        for (var e = 0, i = 0; i < t.length; i++) e += t[i];

        this._dashSum = e;
      }

      return this;
    },
    setLineDashOffset: function setLineDashOffset(t) {
      return this._dashOffset = t, this;
    },
    len: function len() {
      return this._len;
    },
    setData: function setData(t) {
      var e = t.length;
      this.data && this.data.length === e || !Qm || (this.data = new Float32Array(e));

      for (var i = 0; e > i; i++) this.data[i] = t[i];

      this._len = e;
    },
    appendPath: function appendPath(t) {
      t instanceof Array || (t = [t]);

      for (var e = t.length, i = 0, n = this._len, r = 0; e > r; r++) i += t[r].len();

      Qm && this.data instanceof Float32Array && (this.data = new Float32Array(n + i));

      for (var r = 0; e > r; r++) for (var a = t[r].data, o = 0; o < a.length; o++) this.data[n++] = a[o];

      this._len = n;
    },
    addData: function addData(t) {
      if (this._saveData) {
        var e = this.data;
        this._len + arguments.length > e.length && (this._expandData(), e = this.data);

        for (var i = 0; i < arguments.length; i++) e[this._len++] = arguments[i];

        this._prevCmd = t;
      }
    },
    _expandData: function _expandData() {
      if (!(this.data instanceof Array)) {
        for (var t = [], e = 0; e < this._len; e++) t[e] = this.data[e];

        this.data = t;
      }
    },
    _needsDash: function _needsDash() {
      return this._lineDash;
    },
    _dashedLineTo: function _dashedLineTo(t, e) {
      var i,
          n,
          r = this._dashSum,
          a = this._dashOffset,
          o = this._lineDash,
          s = this._ctx,
          l = this._xi,
          u = this._yi,
          h = t - l,
          c = e - u,
          d = Km(h * h + c * c),
          f = l,
          p = u,
          g = o.length;

      for (h /= d, c /= d, 0 > a && (a = r + a), a %= r, f -= a * h, p -= a * c; h > 0 && t >= f || 0 > h && f >= t || 0 === h && (c > 0 && e >= p || 0 > c && p >= e);) n = this._dashIdx, i = o[n], f += h * i, p += c * i, this._dashIdx = (n + 1) % g, h > 0 && l > f || 0 > h && f > l || c > 0 && u > p || 0 > c && p > u || s[n % 2 ? "moveTo" : "lineTo"](h >= 0 ? Ym(f, t) : Um(f, t), c >= 0 ? Ym(p, e) : Um(p, e));

      h = f - t, c = p - e, this._dashOffset = -Km(h * h + c * c);
    },
    _dashedBezierTo: function _dashedBezierTo(t, e, i, n, r, a) {
      var o,
          s,
          l,
          u,
          h,
          c = this._dashSum,
          d = this._dashOffset,
          f = this._lineDash,
          p = this._ctx,
          g = this._xi,
          v = this._yi,
          m = Mr,
          y = 0,
          x = this._dashIdx,
          _ = f.length,
          w = 0;

      for (0 > d && (d = c + d), d %= c, o = 0; 1 > o; o += .1) s = m(g, t, i, r, o + .1) - m(g, t, i, r, o), l = m(v, e, n, a, o + .1) - m(v, e, n, a, o), y += Km(s * s + l * l);

      for (; _ > x && (w += f[x], !(w > d)); x++);

      for (o = (w - d) / y; 1 >= o;) u = m(g, t, i, r, o), h = m(v, e, n, a, o), x % 2 ? p.moveTo(u, h) : p.lineTo(u, h), o += f[x] / y, x = (x + 1) % _;

      x % 2 !== 0 && p.lineTo(r, a), s = r - u, l = a - h, this._dashOffset = -Km(s * s + l * l);
    },
    _dashedQuadraticTo: function _dashedQuadraticTo(t, e, i, n) {
      var r = i,
          a = n;
      i = (i + 2 * t) / 3, n = (n + 2 * e) / 3, t = (this._xi + 2 * t) / 3, e = (this._yi + 2 * e) / 3, this._dashedBezierTo(t, e, i, n, r, a);
    },
    toStatic: function toStatic() {
      var t = this.data;
      t instanceof Array && (t.length = this._len, Qm && (this.data = new Float32Array(t)));
    },
    getBoundingRect: function getBoundingRect() {
      Gm[0] = Gm[1] = Zm[0] = Zm[1] = Number.MAX_VALUE, Hm[0] = Hm[1] = Xm[0] = Xm[1] = -Number.MAX_VALUE;

      for (var t = this.data, e = 0, i = 0, n = 0, r = 0, a = 0; a < t.length;) {
        var o = t[a++];

        switch (1 === a && (e = t[a], i = t[a + 1], n = e, r = i), o) {
          case Wm.M:
            n = t[a++], r = t[a++], e = n, i = r, Zm[0] = n, Zm[1] = r, Xm[0] = n, Xm[1] = r;
            break;

          case Wm.L:
            Rr(e, i, t[a], t[a + 1], Zm, Xm), e = t[a++], i = t[a++];
            break;

          case Wm.C:
            Nr(e, i, t[a++], t[a++], t[a++], t[a++], t[a], t[a + 1], Zm, Xm), e = t[a++], i = t[a++];
            break;

          case Wm.Q:
            Fr(e, i, t[a++], t[a++], t[a], t[a + 1], Zm, Xm), e = t[a++], i = t[a++];
            break;

          case Wm.A:
            var s = t[a++],
                l = t[a++],
                u = t[a++],
                h = t[a++],
                c = t[a++],
                d = t[a++] + c;
            a += 1;
            var f = 1 - t[a++];
            1 === a && (n = jm(c) * u + s, r = qm(c) * h + l), Vr(s, l, u, h, c, d, f, Zm, Xm), e = jm(d) * u + s, i = qm(d) * h + l;
            break;

          case Wm.R:
            n = e = t[a++], r = i = t[a++];
            var p = t[a++],
                g = t[a++];
            Rr(n, r, n + p, r + g, Zm, Xm);
            break;

          case Wm.Z:
            e = n, i = r;
        }

        oe(Gm, Gm, Zm), se(Hm, Hm, Xm);
      }

      return 0 === a && (Gm[0] = Gm[1] = Hm[0] = Hm[1] = 0), new Ci(Gm[0], Gm[1], Hm[0] - Gm[0], Hm[1] - Gm[1]);
    },
    rebuildPath: function rebuildPath(t) {
      for (var e, i, n, r, a, o, s = this.data, l = this._ux, u = this._uy, h = this._len, c = 0; h > c;) {
        var d = s[c++];

        switch (1 === c && (n = s[c], r = s[c + 1], e = n, i = r), d) {
          case Wm.M:
            e = n = s[c++], i = r = s[c++], t.moveTo(n, r);
            break;

          case Wm.L:
            a = s[c++], o = s[c++], ($m(a - n) > l || $m(o - r) > u || c === h - 1) && (t.lineTo(a, o), n = a, r = o);
            break;

          case Wm.C:
            t.bezierCurveTo(s[c++], s[c++], s[c++], s[c++], s[c++], s[c++]), n = s[c - 2], r = s[c - 1];
            break;

          case Wm.Q:
            t.quadraticCurveTo(s[c++], s[c++], s[c++], s[c++]), n = s[c - 2], r = s[c - 1];
            break;

          case Wm.A:
            var f = s[c++],
                p = s[c++],
                g = s[c++],
                v = s[c++],
                m = s[c++],
                y = s[c++],
                x = s[c++],
                _ = s[c++],
                w = g > v ? g : v,
                b = g > v ? 1 : g / v,
                S = g > v ? v / g : 1,
                M = Math.abs(g - v) > .001,
                I = m + y;
            M ? (t.translate(f, p), t.rotate(x), t.scale(b, S), t.arc(0, 0, w, m, I, 1 - _), t.scale(1 / b, 1 / S), t.rotate(-x), t.translate(-f, -p)) : t.arc(f, p, w, m, I, 1 - _), 1 === c && (e = jm(m) * g + f, i = qm(m) * v + p), n = jm(I) * g + f, r = qm(I) * v + p;
            break;

          case Wm.R:
            e = n = s[c], i = r = s[c + 1], t.rect(s[c++], s[c++], s[c++], s[c++]);
            break;

          case Wm.Z:
            t.closePath(), n = e, r = i;
        }
      }
    }
  }, Jm.CMD = Wm;
  var ty = 2 * Math.PI,
      ey = 2 * Math.PI,
      iy = Jm.CMD,
      ny = 2 * Math.PI,
      ry = 1e-4,
      ay = [-1, -1, -1],
      oy = [-1, -1],
      sy = bv.prototype.getCanvasPattern,
      ly = Math.abs,
      uy = new Jm(!0);
  ea.prototype = {
    constructor: ea,
    type: "path",
    __dirtyPath: !0,
    strokeContainThreshold: 5,
    segmentIgnoreThreshold: 0,
    subPixelOptimize: !1,
    brush: function brush(t, e) {
      var i = this.style,
          n = this.path || uy,
          r = i.hasStroke(),
          a = i.hasFill(),
          o = i.fill,
          s = i.stroke,
          l = a && !!o.colorStops,
          u = r && !!s.colorStops,
          h = a && !!o.image,
          c = r && !!s.image;

      if (i.bind(t, this, e), this.setTransform(t), this.__dirty) {
        var d;
        l && (d = d || this.getBoundingRect(), this._fillGradient = i.getGradient(t, o, d)), u && (d = d || this.getBoundingRect(), this._strokeGradient = i.getGradient(t, s, d));
      }

      l ? t.fillStyle = this._fillGradient : h && (t.fillStyle = sy.call(o, t)), u ? t.strokeStyle = this._strokeGradient : c && (t.strokeStyle = sy.call(s, t));
      var f = i.lineDash,
          p = i.lineDashOffset,
          g = !!t.setLineDash,
          v = this.getGlobalScale();
      if (n.setScale(v[0], v[1], this.segmentIgnoreThreshold), this.__dirtyPath || f && !g && r ? (n.beginPath(t), f && !g && (n.setLineDash(f), n.setLineDashOffset(p)), this.buildPath(n, this.shape, !1), this.path && (this.__dirtyPath = !1)) : (t.beginPath(), this.path.rebuildPath(t)), a) if (null != i.fillOpacity) {
        var m = t.globalAlpha;
        t.globalAlpha = i.fillOpacity * i.opacity, n.fill(t), t.globalAlpha = m;
      } else n.fill(t);
      if (f && g && (t.setLineDash(f), t.lineDashOffset = p), r) if (null != i.strokeOpacity) {
        var m = t.globalAlpha;
        t.globalAlpha = i.strokeOpacity * i.opacity, n.stroke(t), t.globalAlpha = m;
      } else n.stroke(t);
      f && g && t.setLineDash([]), null != i.text && (this.restoreTransform(t), this.drawRectText(t, this.getBoundingRect()));
    },
    buildPath: function buildPath() {},
    createPathProxy: function createPathProxy() {
      this.path = new Jm();
    },
    getBoundingRect: function getBoundingRect() {
      var t = this._rect,
          e = this.style,
          i = !t;

      if (i) {
        var n = this.path;
        n || (n = this.path = new Jm()), this.__dirtyPath && (n.beginPath(), this.buildPath(n, this.shape, !1)), t = n.getBoundingRect();
      }

      if (this._rect = t, e.hasStroke()) {
        var r = this._rectWithStroke || (this._rectWithStroke = t.clone());

        if (this.__dirty || i) {
          r.copy(t);
          var a = e.lineWidth,
              o = e.strokeNoScale ? this.getLineScale() : 1;
          e.hasFill() || (a = Math.max(a, this.strokeContainThreshold || 4)), o > 1e-10 && (r.width += a / o, r.height += a / o, r.x -= a / o / 2, r.y -= a / o / 2);
        }

        return r;
      }

      return t;
    },
    contain: function contain(t, e) {
      var i = this.transformCoordToLocal(t, e),
          n = this.getBoundingRect(),
          r = this.style;

      if (t = i[0], e = i[1], n.contain(t, e)) {
        var a = this.path.data;

        if (r.hasStroke()) {
          var o = r.lineWidth,
              s = r.strokeNoScale ? this.getLineScale() : 1;
          if (s > 1e-10 && (r.hasFill() || (o = Math.max(o, this.strokeContainThreshold)), ta(a, o / s, t, e))) return !0;
        }

        if (r.hasFill()) return Jr(a, t, e);
      }

      return !1;
    },
    dirty: function dirty(t) {
      null == t && (t = !0), t && (this.__dirtyPath = t, this._rect = null), this.__dirty = this.__dirtyText = !0, this.__zr && this.__zr.refresh(), this.__clipTarget && this.__clipTarget.dirty();
    },
    animateShape: function animateShape(t) {
      return this.animate("shape", t);
    },
    attrKV: function attrKV(t, e) {
      "shape" === t ? (this.setShape(e), this.__dirtyPath = !0, this._rect = null) : Tn.prototype.attrKV.call(this, t, e);
    },
    setShape: function setShape(t, e) {
      var i = this.shape;

      if (i) {
        if (S(t)) for (var n in t) t.hasOwnProperty(n) && (i[n] = t[n]);else i[t] = e;
        this.dirty(!0);
      }

      return this;
    },
    getLineScale: function getLineScale() {
      var t = this.transform;
      return t && ly(t[0] - 1) > 1e-10 && ly(t[3] - 1) > 1e-10 ? Math.sqrt(ly(t[0] * t[3] - t[2] * t[1])) : 1;
    }
  }, ea.extend = function (t) {
    var e = function e(_e2) {
      ea.call(this, _e2), t.style && this.style.extendFrom(t.style, !1);
      var i = t.shape;

      if (i) {
        this.shape = this.shape || {};
        var n = this.shape;

        for (var r in i) !n.hasOwnProperty(r) && i.hasOwnProperty(r) && (n[r] = i[r]);
      }

      t.init && t.init.call(this, _e2);
    };

    h(e, ea);

    for (var i in t) "style" !== i && "shape" !== i && (e.prototype[i] = t[i]);

    return e;
  }, h(ea, Tn);

  var hy = Jm.CMD,
      cy = [[], [], []],
      dy = Math.sqrt,
      fy = Math.atan2,
      py = function py(t, e) {
    var i,
        n,
        r,
        a,
        o,
        s,
        l = t.data,
        u = hy.M,
        h = hy.C,
        c = hy.L,
        d = hy.R,
        f = hy.A,
        p = hy.Q;

    for (r = 0, a = 0; r < l.length;) {
      switch (i = l[r++], a = r, n = 0, i) {
        case u:
          n = 1;
          break;

        case c:
          n = 1;
          break;

        case h:
          n = 3;
          break;

        case p:
          n = 2;
          break;

        case f:
          var g = e[4],
              v = e[5],
              m = dy(e[0] * e[0] + e[1] * e[1]),
              y = dy(e[2] * e[2] + e[3] * e[3]),
              x = fy(-e[1] / y, e[0] / m);
          l[r] *= m, l[r++] += g, l[r] *= y, l[r++] += v, l[r++] *= m, l[r++] *= y, l[r++] += x, l[r++] += x, r += 2, a = r;
          break;

        case d:
          s[0] = l[r++], s[1] = l[r++], ae(s, s, e), l[a++] = s[0], l[a++] = s[1], s[0] += l[r++], s[1] += l[r++], ae(s, s, e), l[a++] = s[0], l[a++] = s[1];
      }

      for (o = 0; n > o; o++) {
        var s = cy[o];
        s[0] = l[r++], s[1] = l[r++], ae(s, s, e), l[a++] = s[0], l[a++] = s[1];
      }
    }
  },
      gy = Math.sqrt,
      vy = Math.sin,
      my = Math.cos,
      yy = Math.PI,
      xy = function xy(t) {
    return Math.sqrt(t[0] * t[0] + t[1] * t[1]);
  },
      _y = function _y(t, e) {
    return (t[0] * e[0] + t[1] * e[1]) / (xy(t) * xy(e));
  },
      wy = function wy(t, e) {
    return (t[0] * e[1] < t[1] * e[0] ? -1 : 1) * Math.acos(_y(t, e));
  },
      by = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/gi,
      Sy = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g,
      My = function My(t) {
    Tn.call(this, t);
  };

  My.prototype = {
    constructor: My,
    type: "text",
    brush: function brush(t, e) {
      var i = this.style;
      this.__dirty && un(i, !0), i.fill = i.stroke = i.shadowBlur = i.shadowColor = i.shadowOffsetX = i.shadowOffsetY = null;
      var n = i.text;
      return null != n && (n += ""), Cn(n, i) ? (this.setTransform(t), cn(this, t, n, i, null, e), void this.restoreTransform(t)) : void (t.__attrCachedBy = gv.NONE);
    },
    getBoundingRect: function getBoundingRect() {
      var t = this.style;

      if (this.__dirty && un(t, !0), !this._rect) {
        var e = t.text;
        null != e ? e += "" : e = "";
        var i = Xi(t.text + "", t.font, t.textAlign, t.textVerticalAlign, t.textPadding, t.textLineHeight, t.rich);

        if (i.x += t.x || 0, i.y += t.y || 0, bn(t.textStroke, t.textStrokeWidth)) {
          var n = t.textStrokeWidth;
          i.x -= n / 2, i.y -= n / 2, i.width += n, i.height += n;
        }

        this._rect = i;
      }

      return this._rect;
    }
  }, h(My, Tn);

  var Iy = ea.extend({
    type: "circle",
    shape: {
      cx: 0,
      cy: 0,
      r: 0
    },
    buildPath: function buildPath(t, e, i) {
      i && t.moveTo(e.cx + e.r, e.cy), t.arc(e.cx, e.cy, e.r, 0, 2 * Math.PI, !0);
    }
  }),
      Cy = [["shadowBlur", 0], ["shadowColor", "#000"], ["shadowOffsetX", 0], ["shadowOffsetY", 0]],
      Ty = function Ty(t) {
    return qp.browser.ie && qp.browser.version >= 11 ? function () {
      var e,
          i = this.__clipPaths,
          n = this.style;
      if (i) for (var r = 0; r < i.length; r++) {
        var a = i[r],
            o = a && a.shape,
            s = a && a.type;

        if (o && ("sector" === s && o.startAngle === o.endAngle || "rect" === s && (!o.width || !o.height))) {
          for (var l = 0; l < Cy.length; l++) Cy[l][2] = n[Cy[l][0]], n[Cy[l][0]] = Cy[l][1];

          e = !0;
          break;
        }
      }
      if (t.apply(this, arguments), e) for (var l = 0; l < Cy.length; l++) n[Cy[l][0]] = Cy[l][2];
    } : t;
  },
      Ay = ea.extend({
    type: "sector",
    shape: {
      cx: 0,
      cy: 0,
      r0: 0,
      r: 0,
      startAngle: 0,
      endAngle: 2 * Math.PI,
      clockwise: !0
    },
    brush: Ty(ea.prototype.brush),
    buildPath: function buildPath(t, e) {
      var i = e.cx,
          n = e.cy,
          r = Math.max(e.r0 || 0, 0),
          a = Math.max(e.r, 0),
          o = e.startAngle,
          s = e.endAngle,
          l = e.clockwise,
          u = Math.cos(o),
          h = Math.sin(o);
      t.moveTo(u * r + i, h * r + n), t.lineTo(u * a + i, h * a + n), t.arc(i, n, a, o, s, !l), t.lineTo(Math.cos(s) * r + i, Math.sin(s) * r + n), 0 !== r && t.arc(i, n, r, s, o, l), t.closePath();
    }
  }),
      Dy = ea.extend({
    type: "ring",
    shape: {
      cx: 0,
      cy: 0,
      r: 0,
      r0: 0
    },
    buildPath: function buildPath(t, e) {
      var i = e.cx,
          n = e.cy,
          r = 2 * Math.PI;
      t.moveTo(i + e.r, n), t.arc(i, n, e.r, 0, r, !1), t.moveTo(i + e.r0, n), t.arc(i, n, e.r0, 0, r, !0);
    }
  }),
      ky = function ky(t, e) {
    for (var i = t.length, n = [], r = 0, a = 1; i > a; a++) r += ee(t[a - 1], t[a]);

    var o = r / 2;
    o = i > o ? i : o;

    for (var a = 0; o > a; a++) {
      var s,
          l,
          u,
          h = a / (o - 1) * (e ? i : i - 1),
          c = Math.floor(h),
          d = h - c,
          f = t[c % i];
      e ? (s = t[(c - 1 + i) % i], l = t[(c + 1) % i], u = t[(c + 2) % i]) : (s = t[0 === c ? c : c - 1], l = t[c > i - 2 ? i - 1 : c + 1], u = t[c > i - 3 ? i - 1 : c + 2]);
      var p = d * d,
          g = d * p;
      n.push([la(s[0], f[0], l[0], u[0], d, p, g), la(s[1], f[1], l[1], u[1], d, p, g)]);
    }

    return n;
  },
      Py = function Py(t, e, i, n) {
    var r,
        a,
        o,
        s,
        l = [],
        u = [],
        h = [],
        c = [];

    if (n) {
      o = [1 / 0, 1 / 0], s = [-1 / 0, -1 / 0];

      for (var d = 0, f = t.length; f > d; d++) oe(o, o, t[d]), se(s, s, t[d]);

      oe(o, o, n[0]), se(s, s, n[1]);
    }

    for (var d = 0, f = t.length; f > d; d++) {
      var p = t[d];
      if (i) r = t[d ? d - 1 : f - 1], a = t[(d + 1) % f];else {
        if (0 === d || d === f - 1) {
          l.push(H(t[d]));
          continue;
        }

        r = t[d - 1], a = t[d + 1];
      }
      U(u, a, r), J(u, u, e);
      var g = ee(p, r),
          v = ee(p, a),
          m = g + v;
      0 !== m && (g /= m, v /= m), J(h, u, -g), J(c, u, v);
      var y = X([], p, h),
          x = X([], p, c);
      n && (se(y, y, o), oe(y, y, s), se(x, x, o), oe(x, x, s)), l.push(y), l.push(x);
    }

    return i && l.push(l.shift()), l;
  },
      Oy = ea.extend({
    type: "polygon",
    shape: {
      points: null,
      smooth: !1,
      smoothConstraint: null
    },
    buildPath: function buildPath(t, e) {
      ua(t, e, !0);
    }
  }),
      Ly = ea.extend({
    type: "polyline",
    shape: {
      points: null,
      smooth: !1,
      smoothConstraint: null
    },
    style: {
      stroke: "#000",
      fill: null
    },
    buildPath: function buildPath(t, e) {
      ua(t, e, !1);
    }
  }),
      zy = Math.round,
      By = {},
      Ey = ea.extend({
    type: "rect",
    shape: {
      r: 0,
      x: 0,
      y: 0,
      width: 0,
      height: 0
    },
    buildPath: function buildPath(t, e) {
      var i, n, r, a;
      this.subPixelOptimize ? (ca(By, e, this.style), i = By.x, n = By.y, r = By.width, a = By.height, By.r = e.r, e = By) : (i = e.x, n = e.y, r = e.width, a = e.height), e.r ? ln(t, e) : t.rect(i, n, r, a), t.closePath();
    }
  }),
      Ry = {},
      Ny = ea.extend({
    type: "line",
    shape: {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: 0,
      percent: 1
    },
    style: {
      stroke: "#000",
      fill: null
    },
    buildPath: function buildPath(t, e) {
      var i, n, r, a;
      this.subPixelOptimize ? (ha(Ry, e, this.style), i = Ry.x1, n = Ry.y1, r = Ry.x2, a = Ry.y2) : (i = e.x1, n = e.y1, r = e.x2, a = e.y2);
      var o = e.percent;
      0 !== o && (t.moveTo(i, n), 1 > o && (r = i * (1 - o) + r * o, a = n * (1 - o) + a * o), t.lineTo(r, a));
    },
    pointAt: function pointAt(t) {
      var e = this.shape;
      return [e.x1 * (1 - t) + e.x2 * t, e.y1 * (1 - t) + e.y2 * t];
    }
  }),
      Fy = [],
      Vy = ea.extend({
    type: "bezier-curve",
    shape: {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: 0,
      cpx1: 0,
      cpy1: 0,
      percent: 1
    },
    style: {
      stroke: "#000",
      fill: null
    },
    buildPath: function buildPath(t, e) {
      var i = e.x1,
          n = e.y1,
          r = e.x2,
          a = e.y2,
          o = e.cpx1,
          s = e.cpy1,
          l = e.cpx2,
          u = e.cpy2,
          h = e.percent;
      0 !== h && (t.moveTo(i, n), null == l || null == u ? (1 > h && (zr(i, o, r, h, Fy), o = Fy[1], r = Fy[2], zr(n, s, a, h, Fy), s = Fy[1], a = Fy[2]), t.quadraticCurveTo(o, s, r, a)) : (1 > h && (Ar(i, o, l, r, h, Fy), o = Fy[1], l = Fy[2], r = Fy[3], Ar(n, s, u, a, h, Fy), s = Fy[1], u = Fy[2], a = Fy[3]), t.bezierCurveTo(o, s, l, u, r, a)));
    },
    pointAt: function pointAt(t) {
      return fa(this.shape, t, !1);
    },
    tangentAt: function tangentAt(t) {
      var e = fa(this.shape, t, !0);
      return te(e, e);
    }
  }),
      Wy = ea.extend({
    type: "arc",
    shape: {
      cx: 0,
      cy: 0,
      r: 0,
      startAngle: 0,
      endAngle: 2 * Math.PI,
      clockwise: !0
    },
    style: {
      stroke: "#000",
      fill: null
    },
    buildPath: function buildPath(t, e) {
      var i = e.cx,
          n = e.cy,
          r = Math.max(e.r, 0),
          a = e.startAngle,
          o = e.endAngle,
          s = e.clockwise,
          l = Math.cos(a),
          u = Math.sin(a);
      t.moveTo(l * r + i, u * r + n), t.arc(i, n, r, a, o, !s);
    }
  }),
      Gy = ea.extend({
    type: "compound",
    shape: {
      paths: null
    },
    _updatePathDirty: function _updatePathDirty() {
      for (var t = this.__dirtyPath, e = this.shape.paths, i = 0; i < e.length; i++) t = t || e[i].__dirtyPath;

      this.__dirtyPath = t, this.__dirty = this.__dirty || t;
    },
    beforeBrush: function beforeBrush() {
      this._updatePathDirty();

      for (var t = this.shape.paths || [], e = this.getGlobalScale(), i = 0; i < t.length; i++) t[i].path || t[i].createPathProxy(), t[i].path.setScale(e[0], e[1], t[i].segmentIgnoreThreshold);
    },
    buildPath: function buildPath(t, e) {
      for (var i = e.paths || [], n = 0; n < i.length; n++) i[n].buildPath(t, i[n].shape, !0);
    },
    afterBrush: function afterBrush() {
      for (var t = this.shape.paths || [], e = 0; e < t.length; e++) t[e].__dirtyPath = !1;
    },
    getBoundingRect: function getBoundingRect() {
      return this._updatePathDirty(), ea.prototype.getBoundingRect.call(this);
    }
  }),
      Hy = function Hy(t) {
    this.colorStops = t || [];
  };

  Hy.prototype = {
    constructor: Hy,
    addColorStop: function addColorStop(t, e) {
      this.colorStops.push({
        offset: t,
        color: e
      });
    }
  };

  var Zy = function Zy(t, e, i, n, r, a) {
    this.x = null == t ? 0 : t, this.y = null == e ? 0 : e, this.x2 = null == i ? 1 : i, this.y2 = null == n ? 0 : n, this.type = "linear", this.global = a || !1, Hy.call(this, r);
  };

  Zy.prototype = {
    constructor: Zy
  }, h(Zy, Hy);

  var Xy = function Xy(t, e, i, n, r) {
    this.x = null == t ? .5 : t, this.y = null == e ? .5 : e, this.r = null == i ? .5 : i, this.type = "radial", this.global = r || !1, Hy.call(this, n);
  };

  Xy.prototype = {
    constructor: Xy
  }, h(Xy, Hy), pa.prototype.incremental = !0, pa.prototype.clearDisplaybles = function () {
    this._displayables = [], this._temporaryDisplayables = [], this._cursor = 0, this.dirty(), this.notClear = !1;
  }, pa.prototype.addDisplayable = function (t, e) {
    e ? this._temporaryDisplayables.push(t) : this._displayables.push(t), this.dirty();
  }, pa.prototype.addDisplayables = function (t, e) {
    e = e || !1;

    for (var i = 0; i < t.length; i++) this.addDisplayable(t[i], e);
  }, pa.prototype.eachPendingDisplayable = function (t) {
    for (var e = this._cursor; e < this._displayables.length; e++) t && t(this._displayables[e]);

    for (var e = 0; e < this._temporaryDisplayables.length; e++) t && t(this._temporaryDisplayables[e]);
  }, pa.prototype.update = function () {
    this.updateTransform();

    for (var t = this._cursor; t < this._displayables.length; t++) {
      var e = this._displayables[t];
      e.parent = this, e.update(), e.parent = null;
    }

    for (var t = 0; t < this._temporaryDisplayables.length; t++) {
      var e = this._temporaryDisplayables[t];
      e.parent = this, e.update(), e.parent = null;
    }
  }, pa.prototype.brush = function (t) {
    for (var e = this._cursor; e < this._displayables.length; e++) {
      var i = this._displayables[e];
      i.beforeBrush && i.beforeBrush(t), i.brush(t, e === this._cursor ? null : this._displayables[e - 1]), i.afterBrush && i.afterBrush(t);
    }

    this._cursor = e;

    for (var e = 0; e < this._temporaryDisplayables.length; e++) {
      var i = this._temporaryDisplayables[e];
      i.beforeBrush && i.beforeBrush(t), i.brush(t, 0 === e ? null : this._temporaryDisplayables[e - 1]), i.afterBrush && i.afterBrush(t);
    }

    this._temporaryDisplayables = [], this.notClear = !0;
  };
  var Yy = [];
  pa.prototype.getBoundingRect = function () {
    if (!this._rect) {
      for (var t = new Ci(1 / 0, 1 / 0, -1 / 0, -1 / 0), e = 0; e < this._displayables.length; e++) {
        var i = this._displayables[e],
            n = i.getBoundingRect().clone();
        i.needLocalTransform() && n.applyTransform(i.getLocalTransform(Yy)), t.union(n);
      }

      this._rect = t;
    }

    return this._rect;
  }, pa.prototype.contain = function (t, e) {
    var i = this.transformCoordToLocal(t, e),
        n = this.getBoundingRect();
    if (n.contain(i[0], i[1])) for (var r = 0; r < this._displayables.length; r++) {
      var a = this._displayables[r];
      if (a.contain(t, e)) return !0;
    }
    return !1;
  }, h(pa, Tn);
  var Uy = Math.max,
      jy = Math.min,
      qy = {},
      Ky = 1,
      $y = {
    color: "textFill",
    textBorderColor: "textStroke",
    textBorderWidth: "textStrokeWidth"
  },
      Qy = "emphasis",
      Jy = "normal",
      tx = 1,
      ex = {},
      ix = {},
      nx = sa,
      rx = da,
      ax = N(),
      ox = 0;
  ma("circle", Iy), ma("sector", Ay), ma("ring", Dy), ma("polygon", Oy), ma("polyline", Ly), ma("rect", Ey), ma("line", Ny), ma("bezierCurve", Vy), ma("arc", Wy);
  var sx = (Object.freeze || Object)({
    Z2_EMPHASIS_LIFT: Ky,
    CACHED_LABEL_STYLE_PROPERTIES: $y,
    extendShape: ga,
    extendPath: va,
    registerShape: ma,
    getShapeClass: ya,
    makePath: xa,
    makeImage: _a,
    mergePath: nx,
    resizePath: ba,
    subPixelOptimizeLine: Sa,
    subPixelOptimizeRect: Ma,
    subPixelOptimize: rx,
    setElementHoverStyle: Oa,
    setHoverStyle: Na,
    setAsHighDownDispatcher: Fa,
    isHighDownDispatcher: Va,
    getHighlightDigit: Wa,
    setLabelStyle: Ga,
    modifyLabelStyle: Ha,
    setTextStyle: Za,
    setText: Xa,
    getFont: Qa,
    updateProps: to,
    initProps: eo,
    getTransform: io,
    applyTransform: no,
    transformDirection: ro,
    groupTransition: ao,
    clipPointsByRect: oo,
    clipRectByRect: so,
    createIcon: lo,
    linePolygonIntersect: uo,
    lineLineIntersect: ho,
    Group: uv,
    Image: An,
    Text: My,
    Circle: Iy,
    Sector: Ay,
    Ring: Dy,
    Polygon: Oy,
    Polyline: Ly,
    Rect: Ey,
    Line: Ny,
    BezierCurve: Vy,
    Arc: Wy,
    IncrementalDisplayable: pa,
    CompoundPath: Gy,
    LinearGradient: Zy,
    RadialGradient: Xy,
    BoundingRect: Ci
  }),
      lx = ["textStyle", "color"],
      ux = {
    getTextColor: function getTextColor(t) {
      var e = this.ecModel;
      return this.getShallow("color") || (!t && e ? e.get(lx) : null);
    },
    getFont: function getFont() {
      return Qa({
        fontStyle: this.getShallow("fontStyle"),
        fontWeight: this.getShallow("fontWeight"),
        fontSize: this.getShallow("fontSize"),
        fontFamily: this.getShallow("fontFamily")
      }, this.ecModel);
    },
    getTextRect: function getTextRect(t) {
      return Xi(t, this.getFont(), this.getShallow("align"), this.getShallow("verticalAlign") || this.getShallow("baseline"), this.getShallow("padding"), this.getShallow("lineHeight"), this.getShallow("rich"), this.getShallow("truncateText"));
    }
  },
      hx = mm([["fill", "color"], ["stroke", "borderColor"], ["lineWidth", "borderWidth"], ["opacity"], ["shadowBlur"], ["shadowOffsetX"], ["shadowOffsetY"], ["shadowColor"], ["textPosition"], ["textAlign"]]),
      cx = {
    getItemStyle: function getItemStyle(t, e) {
      var i = hx(this, t, e),
          n = this.getBorderLineDash();
      return n && (i.lineDash = n), i;
    },
    getBorderLineDash: function getBorderLineDash() {
      var t = this.get("borderType");
      return "solid" === t || null == t ? null : "dashed" === t ? [5, 5] : [1, 1];
    }
  },
      dx = c,
      fx = ur();
  po.prototype = {
    constructor: po,
    init: null,
    mergeOption: function mergeOption(t) {
      r(this.option, t, !0);
    },
    get: function get(t, e) {
      return null == t ? this.option : go(this.option, this.parsePath(t), !e && vo(this, t));
    },
    getShallow: function getShallow(t, e) {
      var i = this.option,
          n = null == i ? i : i[t],
          r = !e && vo(this, t);
      return null == n && r && (n = r.getShallow(t)), n;
    },
    getModel: function getModel(t, e) {
      var i,
          n = null == t ? this.option : go(this.option, t = this.parsePath(t));
      return e = e || (i = vo(this, t)) && i.getModel(t), new po(n, e, this.ecModel);
    },
    isEmpty: function isEmpty() {
      return null == this.option;
    },
    restoreData: function restoreData() {},
    clone: function clone() {
      var t = this.constructor;
      return new t(n(this.option));
    },
    setReadOnly: function setReadOnly() {},
    parsePath: function parsePath(t) {
      return "string" == typeof t && (t = t.split(".")), t;
    },
    customizeGetParent: function customizeGetParent(t) {
      fx(this).getParent = t;
    },
    isAnimationEnabled: function isAnimationEnabled() {
      if (!qp.node) {
        if (null != this.option.animation) return !!this.option.animation;
        if (this.parentModel) return this.parentModel.isAnimationEnabled();
      }
    }
  }, mr(po), yr(po), dx(po, xm), dx(po, wm), dx(po, ux), dx(po, cx);

  var px = 0,
      gx = 1e-4,
      vx = 9007199254740991,
      mx = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d\d)(?::(\d\d)(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/,
      yx = (Object.freeze || Object)({
    linearMap: wo,
    parsePercent: bo,
    round: So,
    asc: Mo,
    getPrecision: Io,
    getPrecisionSafe: Co,
    getPixelPrecision: To,
    getPercentWithPrecision: Ao,
    MAX_SAFE_INTEGER: vx,
    remRadian: Do,
    isRadianAroundZero: ko,
    parseDate: Po,
    quantity: Oo,
    quantityExponent: Lo,
    nice: zo,
    quantile: Bo,
    reformIntervals: Eo,
    isNumeric: Ro
  }),
      xx = O,
      _x = /([&<>"'])/g,
      bx = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  },
      Sx = ["a", "b", "c", "d", "e", "f", "g"],
      Mx = function Mx(t, e) {
    return "{" + t + (null == e ? "" : e) + "}";
  },
      Ix = $i,
      Cx = (Object.freeze || Object)({
    addCommas: No,
    toCamelCase: Fo,
    normalizeCssArray: xx,
    encodeHTML: Vo,
    formatTpl: Wo,
    formatTplSimple: Go,
    getTooltipMarker: Ho,
    formatTime: Xo,
    capitalFirst: Yo,
    truncateText: Ix,
    getTextBoundingRect: Uo,
    getTextRect: jo
  }),
      Tx = f,
      Ax = ["left", "right", "top", "bottom", "width", "height"],
      Dx = [["width", "left", "right"], ["height", "top", "bottom"]],
      kx = qo,
      Px = (x(qo, "vertical"), x(qo, "horizontal"), {
    getBoxLayoutParams: function getBoxLayoutParams() {
      return {
        left: this.get("left"),
        top: this.get("top"),
        right: this.get("right"),
        bottom: this.get("bottom"),
        width: this.get("width"),
        height: this.get("height")
      };
    }
  }),
      Ox = ur(),
      Lx = po.extend({
    type: "component",
    id: "",
    name: "",
    mainType: "",
    subType: "",
    componentIndex: 0,
    defaultOption: null,
    ecModel: null,
    dependentModels: [],
    uid: null,
    layoutMode: null,
    $constructor: function $constructor(t, e, i, n) {
      po.call(this, t, e, i, n), this.uid = mo("ec_cpt_model");
    },
    init: function init(t, e, i) {
      this.mergeDefaultAndTheme(t, i);
    },
    mergeDefaultAndTheme: function mergeDefaultAndTheme(t, e) {
      var i = this.layoutMode,
          n = i ? Qo(t) : {},
          a = e.getTheme();
      r(t, a.get(this.mainType)), r(t, this.getDefaultOption()), i && $o(t, n, i);
    },
    mergeOption: function mergeOption(t) {
      r(this.option, t, !0);
      var e = this.layoutMode;
      e && $o(this.option, t, e);
    },
    optionUpdated: function optionUpdated() {},
    getDefaultOption: function getDefaultOption() {
      var t = Ox(this);

      if (!t.defaultOption) {
        for (var e = [], i = this.constructor; i;) {
          var n = i.prototype.defaultOption;
          n && e.push(n), i = i.superClass;
        }

        for (var a = {}, o = e.length - 1; o >= 0; o--) a = r(a, e[o], !0);

        t.defaultOption = a;
      }

      return t.defaultOption;
    },
    getReferringComponents: function getReferringComponents(t) {
      return this.ecModel.queryComponents({
        mainType: t,
        index: this.get(t + "Index", !0),
        id: this.get(t + "Id", !0)
      });
    }
  });

  wr(Lx, {
    registerWhenExtend: !0
  }), yo(Lx), xo(Lx, ts), c(Lx, Px);
  var zx = "";
  "undefined" != typeof navigator && (zx = navigator.platform || "");
  var Bx = {
    color: ["#c23531", "#2f4554", "#61a0a8", "#d48265", "#91c7ae", "#749f83", "#ca8622", "#bda29a", "#6e7074", "#546570", "#c4ccd3"],
    gradientColor: ["#f6efa6", "#d88273", "#bf444c"],
    textStyle: {
      fontFamily: zx.match(/^Win/) ? "Microsoft YaHei" : "sans-serif",
      fontSize: 12,
      fontStyle: "normal",
      fontWeight: "normal"
    },
    blendMode: null,
    animation: "auto",
    animationDuration: 1e3,
    animationDurationUpdate: 300,
    animationEasing: "exponentialOut",
    animationEasingUpdate: "cubicOut",
    animationThreshold: 2e3,
    progressiveThreshold: 3e3,
    progressive: 400,
    hoverLayerThreshold: 3e3,
    useUTC: !1
  },
      Ex = ur(),
      Rx = {
    clearColorPalette: function clearColorPalette() {
      Ex(this).colorIdx = 0, Ex(this).colorNameMap = {};
    },
    getColorFromPalette: function getColorFromPalette(t, e, i) {
      e = e || this;
      var n = Ex(e),
          r = n.colorIdx || 0,
          a = n.colorNameMap = n.colorNameMap || {};
      if (a.hasOwnProperty(t)) return a[t];
      var o = tr(this.get("color", !0)),
          s = this.get("colorLayer", !0),
          l = null != i && s ? es(s, i) : o;

      if (l = l || o, l && l.length) {
        var u = l[r];
        return t && (a[t] = u), n.colorIdx = (r + 1) % l.length, u;
      }
    }
  },
      Nx = "original",
      Fx = "arrayRows",
      Vx = "objectRows",
      Wx = "keyedColumns",
      Gx = "unknown",
      Hx = "typedArray",
      Zx = "column",
      Xx = "row";
  is.seriesDataToSource = function (t) {
    return new is({
      data: t,
      sourceFormat: I(t) ? Hx : Nx,
      fromDataset: !1
    });
  }, yr(is);
  var Yx = {
    Must: 1,
    Might: 2,
    Not: 3
  },
      Ux = ur(),
      jx = "\x00_ec_inner",
      qx = po.extend({
    init: function init(t, e, i, n) {
      i = i || {}, this.option = null, this._theme = new po(i), this._optionManager = n;
    },
    setOption: function setOption(t, e) {
      L(!(jx in t), "please use chart.getOption()"), this._optionManager.setOption(t, e), this.resetOption(null);
    },
    resetOption: function resetOption(t) {
      var e = !1,
          i = this._optionManager;

      if (!t || "recreate" === t) {
        var n = i.mountOption("recreate" === t);
        this.option && "recreate" !== t ? (this.restoreData(), this.mergeOption(n)) : ms.call(this, n), e = !0;
      }

      if (("timeline" === t || "media" === t) && this.restoreData(), !t || "recreate" === t || "timeline" === t) {
        var r = i.getTimelineOption(this);
        r && (this.mergeOption(r), e = !0);
      }

      if (!t || "recreate" === t || "media" === t) {
        var a = i.getMediaOption(this, this._api);
        a.length && f(a, function (t) {
          this.mergeOption(t, e = !0);
        }, this);
      }

      return e;
    },
    mergeOption: function mergeOption(t) {
      function e(e, n) {
        var r = tr(t[e]),
            s = rr(a.get(e), r);
        ar(s), f(s, function (t) {
          var i = t.option;
          S(i) && (t.keyInfo.mainType = e, t.keyInfo.subType = xs(e, i, t.exist));
        });
        var l = ys(a, n);
        i[e] = [], a.set(e, []), f(s, function (t, n) {
          var r = t.exist,
              s = t.option;

          if (L(S(s) || r, "Empty component definition"), s) {
            var u = Lx.getClass(e, t.keyInfo.subType, !0);
            if (r && r.constructor === u) r.name = t.keyInfo.name, r.mergeOption(s, this), r.optionUpdated(s, !1);else {
              var h = o({
                dependentModels: l,
                componentIndex: n
              }, t.keyInfo);
              r = new u(s, this, this, h), o(r, h), r.init(s, this, this, h), r.optionUpdated(null, !0);
            }
          } else r.mergeOption({}, this), r.optionUpdated({}, !1);

          a.get(e)[n] = r, i[e][n] = r.option;
        }, this), "series" === e && _s(this, a.get("series"));
      }

      var i = this.option,
          a = this._componentsMap,
          s = [];
      as(this), f(t, function (t, e) {
        null != t && (Lx.hasClass(e) ? e && s.push(e) : i[e] = null == i[e] ? n(t) : r(i[e], t, !0));
      }), Lx.topologicalTravel(s, Lx.getAllClassMainTypes(), e, this), this._seriesIndicesMap = N(this._seriesIndices = this._seriesIndices || []);
    },
    getOption: function getOption() {
      var t = n(this.option);
      return f(t, function (e, i) {
        if (Lx.hasClass(i)) {
          for (var e = tr(e), n = e.length - 1; n >= 0; n--) sr(e[n]) && e.splice(n, 1);

          t[i] = e;
        }
      }), delete t[jx], t;
    },
    getTheme: function getTheme() {
      return this._theme;
    },
    getComponent: function getComponent(t, e) {
      var i = this._componentsMap.get(t);

      return i ? i[e || 0] : void 0;
    },
    queryComponents: function queryComponents(t) {
      var e = t.mainType;
      if (!e) return [];

      var i = t.index,
          n = t.id,
          r = t.name,
          a = this._componentsMap.get(e);

      if (!a || !a.length) return [];
      var o;
      if (null != i) _(i) || (i = [i]), o = v(p(i, function (t) {
        return a[t];
      }), function (t) {
        return !!t;
      });else if (null != n) {
        var s = _(n);

        o = v(a, function (t) {
          return s && u(n, t.id) >= 0 || !s && t.id === n;
        });
      } else if (null != r) {
        var l = _(r);

        o = v(a, function (t) {
          return l && u(r, t.name) >= 0 || !l && t.name === r;
        });
      } else o = a.slice();
      return ws(o, t);
    },
    findComponents: function findComponents(t) {
      function e(t) {
        var e = r + "Index",
            i = r + "Id",
            n = r + "Name";
        return !t || null == t[e] && null == t[i] && null == t[n] ? null : {
          mainType: r,
          index: t[e],
          id: t[i],
          name: t[n]
        };
      }

      function i(e) {
        return t.filter ? v(e, t.filter) : e;
      }

      var n = t.query,
          r = t.mainType,
          a = e(n),
          o = a ? this.queryComponents(a) : this._componentsMap.get(r);
      return i(ws(o, t));
    },
    eachComponent: function eachComponent(t, e, i) {
      var n = this._componentsMap;
      if ("function" == typeof t) i = e, e = t, n.each(function (t, n) {
        f(t, function (t, r) {
          e.call(i, n, t, r);
        });
      });else if (b(t)) f(n.get(t), e, i);else if (S(t)) {
        var r = this.findComponents(t);
        f(r, e, i);
      }
    },
    getSeriesByName: function getSeriesByName(t) {
      var e = this._componentsMap.get("series");

      return v(e, function (e) {
        return e.name === t;
      });
    },
    getSeriesByIndex: function getSeriesByIndex(t) {
      return this._componentsMap.get("series")[t];
    },
    getSeriesByType: function getSeriesByType(t) {
      var e = this._componentsMap.get("series");

      return v(e, function (e) {
        return e.subType === t;
      });
    },
    getSeries: function getSeries() {
      return this._componentsMap.get("series").slice();
    },
    getSeriesCount: function getSeriesCount() {
      return this._componentsMap.get("series").length;
    },
    eachSeries: function eachSeries(t, e) {
      f(this._seriesIndices, function (i) {
        var n = this._componentsMap.get("series")[i];

        t.call(e, n, i);
      }, this);
    },
    eachRawSeries: function eachRawSeries(t, e) {
      f(this._componentsMap.get("series"), t, e);
    },
    eachSeriesByType: function eachSeriesByType(t, e, i) {
      f(this._seriesIndices, function (n) {
        var r = this._componentsMap.get("series")[n];

        r.subType === t && e.call(i, r, n);
      }, this);
    },
    eachRawSeriesByType: function eachRawSeriesByType(t, e, i) {
      return f(this.getSeriesByType(t), e, i);
    },
    isSeriesFiltered: function isSeriesFiltered(t) {
      return null == this._seriesIndicesMap.get(t.componentIndex);
    },
    getCurrentSeriesIndices: function getCurrentSeriesIndices() {
      return (this._seriesIndices || []).slice();
    },
    filterSeries: function filterSeries(t, e) {
      var i = v(this._componentsMap.get("series"), t, e);

      _s(this, i);
    },
    restoreData: function restoreData(t) {
      var e = this._componentsMap;

      _s(this, e.get("series"));

      var i = [];
      e.each(function (t, e) {
        i.push(e);
      }), Lx.topologicalTravel(i, Lx.getAllClassMainTypes(), function (i) {
        f(e.get(i), function (e) {
          ("series" !== i || !gs(e, t)) && e.restoreData();
        });
      });
    }
  });
  c(qx, Rx);
  var Kx = ["getDom", "getZr", "getWidth", "getHeight", "getDevicePixelRatio", "dispatchAction", "isDisposed", "on", "off", "getDataURL", "getConnectedDataURL", "getModel", "getOption", "getViewOfComponentModel", "getViewOfSeriesModel"],
      $x = {};
  Ss.prototype = {
    constructor: Ss,
    create: function create(t, e) {
      var i = [];
      f($x, function (n) {
        var r = n.create(t, e);
        i = i.concat(r || []);
      }), this._coordinateSystems = i;
    },
    update: function update(t, e) {
      f(this._coordinateSystems, function (i) {
        i.update && i.update(t, e);
      });
    },
    getCoordinateSystems: function getCoordinateSystems() {
      return this._coordinateSystems.slice();
    }
  }, Ss.register = function (t, e) {
    $x[t] = e;
  }, Ss.get = function (t) {
    return $x[t];
  };
  var Qx = f,
      Jx = n,
      t_ = p,
      e_ = r,
      i_ = /^(min|max)?(.+)$/;
  Ms.prototype = {
    constructor: Ms,
    setOption: function setOption(t, e) {
      t && f(tr(t.series), function (t) {
        t && t.data && I(t.data) && B(t.data);
      }), t = Jx(t);
      var i = this._optionBackup,
          n = Is.call(this, t, e, !i);
      this._newBaseOption = n.baseOption, i ? (Ds(i.baseOption, n.baseOption), n.timelineOptions.length && (i.timelineOptions = n.timelineOptions), n.mediaList.length && (i.mediaList = n.mediaList), n.mediaDefault && (i.mediaDefault = n.mediaDefault)) : this._optionBackup = n;
    },
    mountOption: function mountOption(t) {
      var e = this._optionBackup;
      return this._timelineOptions = t_(e.timelineOptions, Jx), this._mediaList = t_(e.mediaList, Jx), this._mediaDefault = Jx(e.mediaDefault), this._currentMediaIndices = [], Jx(t ? e.baseOption : this._newBaseOption);
    },
    getTimelineOption: function getTimelineOption(t) {
      var e,
          i = this._timelineOptions;

      if (i.length) {
        var n = t.getComponent("timeline");
        n && (e = Jx(i[n.getCurrentIndex()], !0));
      }

      return e;
    },
    getMediaOption: function getMediaOption() {
      var t = this._api.getWidth(),
          e = this._api.getHeight(),
          i = this._mediaList,
          n = this._mediaDefault,
          r = [],
          a = [];

      if (!i.length && !n) return a;

      for (var o = 0, s = i.length; s > o; o++) Cs(i[o].query, t, e) && r.push(o);

      return !r.length && n && (r = [-1]), r.length && !As(r, this._currentMediaIndices) && (a = t_(r, function (t) {
        return Jx(-1 === t ? n.option : i[t].option);
      })), this._currentMediaIndices = r, a;
    }
  };

  var n_ = f,
      r_ = S,
      a_ = ["areaStyle", "lineStyle", "nodeStyle", "linkStyle", "chordStyle", "label", "labelLine"],
      o_ = function o_(t, e) {
    n_(Es(t.series), function (t) {
      r_(t) && Bs(t);
    });
    var i = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "parallelAxis", "radar"];
    e && i.push("valueAxis", "categoryAxis", "logAxis", "timeAxis"), n_(i, function (e) {
      n_(Es(t[e]), function (t) {
        t && (Ls(t, "axisLabel"), Ls(t.axisPointer, "label"));
      });
    }), n_(Es(t.parallel), function (t) {
      var e = t && t.parallelAxisDefault;
      Ls(e, "axisLabel"), Ls(e && e.axisPointer, "label");
    }), n_(Es(t.calendar), function (t) {
      Ps(t, "itemStyle"), Ls(t, "dayLabel"), Ls(t, "monthLabel"), Ls(t, "yearLabel");
    }), n_(Es(t.radar), function (t) {
      Ls(t, "name");
    }), n_(Es(t.geo), function (t) {
      r_(t) && (zs(t), n_(Es(t.regions), function (t) {
        zs(t);
      }));
    }), n_(Es(t.timeline), function (t) {
      zs(t), Ps(t, "label"), Ps(t, "itemStyle"), Ps(t, "controlStyle", !0);
      var e = t.data;
      _(e) && f(e, function (t) {
        S(t) && (Ps(t, "label"), Ps(t, "itemStyle"));
      });
    }), n_(Es(t.toolbox), function (t) {
      Ps(t, "iconStyle"), n_(t.feature, function (t) {
        Ps(t, "iconStyle");
      });
    }), Ls(Rs(t.axisPointer), "label"), Ls(Rs(t.tooltip).axisPointer, "label");
  },
      s_ = [["x", "left"], ["y", "top"], ["x2", "right"], ["y2", "bottom"]],
      l_ = ["grid", "geo", "parallel", "legend", "toolbox", "title", "visualMap", "dataZoom", "timeline"],
      u_ = function u_(t, e) {
    o_(t, e), t.series = tr(t.series), f(t.series, function (t) {
      if (S(t)) {
        var e = t.type;
        if ("line" === e) null != t.clipOverflow && (t.clip = t.clipOverflow);else if ("pie" === e || "gauge" === e) null != t.clockWise && (t.clockwise = t.clockWise);else if ("gauge" === e) {
          var i = Ns(t, "pointer.color");
          null != i && Fs(t, "itemStyle.color", i);
        }
        Vs(t);
      }
    }), t.dataRange && (t.visualMap = t.dataRange), f(l_, function (e) {
      var i = t[e];
      i && (_(i) || (i = [i]), f(i, function (t) {
        Vs(t);
      }));
    });
  },
      h_ = function h_(t) {
    var e = N();
    t.eachSeries(function (t) {
      var i = t.get("stack");

      if (i) {
        var n = e.get(i) || e.set(i, []),
            r = t.getData(),
            a = {
          stackResultDimension: r.getCalculationInfo("stackResultDimension"),
          stackedOverDimension: r.getCalculationInfo("stackedOverDimension"),
          stackedDimension: r.getCalculationInfo("stackedDimension"),
          stackedByDimension: r.getCalculationInfo("stackedByDimension"),
          isStackedByIndex: r.getCalculationInfo("isStackedByIndex"),
          data: r,
          seriesModel: t
        };
        if (!a.stackedDimension || !a.isStackedByIndex && !a.stackedByDimension) return;
        n.length && r.setCalculationInfo("stackedOnSeries", n[n.length - 1].seriesModel), n.push(a);
      }
    }), e.each(Ws);
  },
      c_ = Gs.prototype;

  c_.pure = !1, c_.persistent = !0, c_.getSource = function () {
    return this._source;
  };
  var d_ = {
    arrayRows_column: {
      pure: !0,
      count: function count() {
        return Math.max(0, this._data.length - this._source.startIndex);
      },
      getItem: function getItem(t) {
        return this._data[t + this._source.startIndex];
      },
      appendData: Xs
    },
    arrayRows_row: {
      pure: !0,
      count: function count() {
        var t = this._data[0];
        return t ? Math.max(0, t.length - this._source.startIndex) : 0;
      },
      getItem: function getItem(t) {
        t += this._source.startIndex;

        for (var e = [], i = this._data, n = 0; n < i.length; n++) {
          var r = i[n];
          e.push(r ? r[t] : null);
        }

        return e;
      },
      appendData: function appendData() {
        throw new Error('Do not support appendData when set seriesLayoutBy: "row".');
      }
    },
    objectRows: {
      pure: !0,
      count: Hs,
      getItem: Zs,
      appendData: Xs
    },
    keyedColumns: {
      pure: !0,
      count: function count() {
        var t = this._source.dimensionsDefine[0].name,
            e = this._data[t];
        return e ? e.length : 0;
      },
      getItem: function getItem(t) {
        for (var e = [], i = this._source.dimensionsDefine, n = 0; n < i.length; n++) {
          var r = this._data[i[n].name];
          e.push(r ? r[t] : null);
        }

        return e;
      },
      appendData: function appendData(t) {
        var e = this._data;
        f(t, function (t, i) {
          for (var n = e[i] || (e[i] = []), r = 0; r < (t || []).length; r++) n.push(t[r]);
        });
      }
    },
    original: {
      count: Hs,
      getItem: Zs,
      appendData: Xs
    },
    typedArray: {
      persistent: !1,
      pure: !0,
      count: function count() {
        return this._data ? this._data.length / this._dimSize : 0;
      },
      getItem: function getItem(t, e) {
        t -= this._offset, e = e || [];

        for (var i = this._dimSize * t, n = 0; n < this._dimSize; n++) e[n] = this._data[i + n];

        return e;
      },
      appendData: function appendData(t) {
        this._data = t;
      },
      clean: function clean() {
        this._offset += this.count(), this._data = null;
      }
    }
  },
      f_ = {
    arrayRows: Ys,
    objectRows: function objectRows(t, e, i, n) {
      return null != i ? t[n] : t;
    },
    keyedColumns: Ys,
    original: function original(t, e, i) {
      var n = ir(t);
      return null != i && n instanceof Array ? n[i] : n;
    },
    typedArray: Ys
  },
      p_ = {
    arrayRows: Us,
    objectRows: function objectRows(t, e) {
      return js(t[e], this._dimensionInfos[e]);
    },
    keyedColumns: Us,
    original: function original(t, e, i, n) {
      var r = t && (null == t.value ? t : t.value);
      return !this._rawData.pure && nr(t) && (this.hasItemOption = !0), js(r instanceof Array ? r[n] : r, this._dimensionInfos[e]);
    },
    typedArray: function typedArray(t, e, i, n) {
      return t[n];
    }
  },
      g_ = /\{@(.+?)\}/g,
      v_ = {
    getDataParams: function getDataParams(t, e) {
      var i = this.getData(e),
          n = this.getRawValue(t, e),
          r = i.getRawIndex(t),
          a = i.getName(t),
          o = i.getRawDataItem(t),
          s = i.getItemVisual(t, "color"),
          l = i.getItemVisual(t, "borderColor"),
          u = this.ecModel.getComponent("tooltip"),
          h = u && u.get("renderMode"),
          c = pr(h),
          d = this.mainType,
          f = "series" === d,
          p = i.userOutput;
      return {
        componentType: d,
        componentSubType: this.subType,
        componentIndex: this.componentIndex,
        seriesType: f ? this.subType : null,
        seriesIndex: this.seriesIndex,
        seriesId: f ? this.id : null,
        seriesName: f ? this.name : null,
        name: a,
        dataIndex: r,
        data: o,
        dataType: e,
        value: n,
        color: s,
        borderColor: l,
        dimensionNames: p ? p.dimensionNames : null,
        encode: p ? p.encode : null,
        marker: Ho({
          color: s,
          renderMode: c
        }),
        $vars: ["seriesName", "name", "value"]
      };
    },
    getFormattedLabel: function getFormattedLabel(t, e, i, n, r) {
      e = e || "normal";
      var a = this.getData(i),
          o = a.getItemModel(t),
          s = this.getDataParams(t, i);
      null != n && s.value instanceof Array && (s.value = s.value[n]);
      var l = o.get("normal" === e ? [r || "label", "formatter"] : [e, r || "label", "formatter"]);
      if ("function" == typeof l) return s.status = e, s.dimensionIndex = n, l(s);

      if ("string" == typeof l) {
        var u = Wo(l, s);
        return u.replace(g_, function (e, i) {
          var n = i.length;
          return "[" === i.charAt(0) && "]" === i.charAt(n - 1) && (i = +i.slice(1, n - 1)), qs(a, t, i);
        });
      }
    },
    getRawValue: function getRawValue(t, e) {
      return qs(this.getData(e), t);
    },
    formatTooltip: function formatTooltip() {}
  },
      m_ = $s.prototype;

  m_.perform = function (t) {
    function e(t) {
      return !(t >= 1) && (t = 1), t;
    }

    var i = this._upstream,
        n = t && t.skip;

    if (this._dirty && i) {
      var r = this.context;
      r.data = r.outputData = i.context.outputData;
    }

    this.__pipeline && (this.__pipeline.currentTask = this);
    var a;
    this._plan && !n && (a = this._plan(this.context));
    var o = e(this._modBy),
        s = this._modDataCount || 0,
        l = e(t && t.modBy),
        u = t && t.modDataCount || 0;
    (o !== l || s !== u) && (a = "reset");
    var h;
    (this._dirty || "reset" === a) && (this._dirty = !1, h = Js(this, n)), this._modBy = l, this._modDataCount = u;
    var c = t && t.step;

    if (this._dueEnd = i ? i._outputDueEnd : this._count ? this._count(this.context) : 1 / 0, this._progress) {
      var d = this._dueIndex,
          f = Math.min(null != c ? this._dueIndex + c : 1 / 0, this._dueEnd);

      if (!n && (h || f > d)) {
        var p = this._progress;
        if (_(p)) for (var g = 0; g < p.length; g++) Qs(this, p[g], d, f, l, u);else Qs(this, p, d, f, l, u);
      }

      this._dueIndex = f;
      var v = null != this._settedOutputEnd ? this._settedOutputEnd : f;
      this._outputDueEnd = v;
    } else this._dueIndex = this._outputDueEnd = null != this._settedOutputEnd ? this._settedOutputEnd : this._dueEnd;

    return this.unfinished();
  };

  var y_ = function () {
    function t() {
      return i > n ? n++ : null;
    }

    function e() {
      var t = n % o * r + Math.ceil(n / o),
          e = n >= i ? null : a > t ? t : n;
      return n++, e;
    }

    var i,
        n,
        r,
        a,
        o,
        s = {
      reset: function reset(l, u, h, c) {
        n = l, i = u, r = h, a = c, o = Math.ceil(a / r), s.next = r > 1 && a > 0 ? e : t;
      }
    };
    return s;
  }();

  m_.dirty = function () {
    this._dirty = !0, this._onDirty && this._onDirty(this.context);
  }, m_.unfinished = function () {
    return this._progress && this._dueIndex < this._dueEnd;
  }, m_.pipe = function (t) {
    (this._downstream !== t || this._dirty) && (this._downstream = t, t._upstream = this, t.dirty());
  }, m_.dispose = function () {
    this._disposed || (this._upstream && (this._upstream._downstream = null), this._downstream && (this._downstream._upstream = null), this._dirty = !1, this._disposed = !0);
  }, m_.getUpstream = function () {
    return this._upstream;
  }, m_.getDownstream = function () {
    return this._downstream;
  }, m_.setOutputEnd = function (t) {
    this._outputDueEnd = this._settedOutputEnd = t;
  };

  var x_ = ur(),
      __ = Lx.extend({
    type: "series.__base__",
    seriesIndex: 0,
    coordinateSystem: null,
    defaultOption: null,
    legendVisualProvider: null,
    visualColorAccessPath: "itemStyle.color",
    visualBorderColorAccessPath: "itemStyle.borderColor",
    layoutMode: null,
    init: function init(t, e, i) {
      this.seriesIndex = this.componentIndex, this.dataTask = Ks({
        count: il,
        reset: nl
      }), this.dataTask.context = {
        model: this
      }, this.mergeDefaultAndTheme(t, i), os(this);
      var n = this.getInitialData(t, i);
      al(n, this), this.dataTask.context.data = n, x_(this).dataBeforeProcessed = n, tl(this);
    },
    mergeDefaultAndTheme: function mergeDefaultAndTheme(t, e) {
      var i = this.layoutMode,
          n = i ? Qo(t) : {},
          a = this.subType;
      Lx.hasClass(a) && (a += "Series"), r(t, e.getTheme().get(this.subType)), r(t, this.getDefaultOption()), er(t, "label", ["show"]), this.fillDataTextStyle(t.data), i && $o(t, n, i);
    },
    mergeOption: function mergeOption(t, e) {
      t = r(this.option, t, !0), this.fillDataTextStyle(t.data);
      var i = this.layoutMode;
      i && $o(this.option, t, i), os(this);
      var n = this.getInitialData(t, e);
      al(n, this), this.dataTask.dirty(), this.dataTask.context.data = n, x_(this).dataBeforeProcessed = n, tl(this);
    },
    fillDataTextStyle: function fillDataTextStyle(t) {
      if (t && !I(t)) for (var e = ["show"], i = 0; i < t.length; i++) t[i] && t[i].label && er(t[i], "label", e);
    },
    getInitialData: function getInitialData() {},
    appendData: function appendData(t) {
      var e = this.getRawData();
      e.appendData(t.data);
    },
    getData: function getData(t) {
      var e = sl(this);

      if (e) {
        var i = e.context.data;
        return null == t ? i : i.getLinkedData(t);
      }

      return x_(this).data;
    },
    setData: function setData(t) {
      var e = sl(this);

      if (e) {
        var i = e.context;
        i.data !== t && e.modifyOutputEnd && e.setOutputEnd(t.count()), i.outputData = t, e !== this.dataTask && (i.data = t);
      }

      x_(this).data = t;
    },
    getSource: function getSource() {
      return rs(this);
    },
    getRawData: function getRawData() {
      return x_(this).dataBeforeProcessed;
    },
    getBaseAxis: function getBaseAxis() {
      var t = this.coordinateSystem;
      return t && t.getBaseAxis && t.getBaseAxis();
    },
    formatTooltip: function formatTooltip(t, e, i, n) {
      function r(i) {
        function r(t, i) {
          var r = c.getDimensionInfo(i);

          if (r && r.otherDims.tooltip !== !1) {
            var d = r.type,
                f = "sub" + o.seriesIndex + "at" + h,
                p = Ho({
              color: y,
              type: "subItem",
              renderMode: n,
              markerId: f
            }),
                g = "string" == typeof p ? p : p.content,
                v = (a ? g + Vo(r.displayName || "-") + ": " : "") + Vo("ordinal" === d ? t + "" : "time" === d ? e ? "" : Xo("yyyy/MM/dd hh:mm:ss", t) : No(t));
            v && s.push(v), l && (u[f] = y, ++h);
          }
        }

        var a = g(i, function (t, e, i) {
          var n = c.getDimensionInfo(i);
          return t |= n && n.tooltip !== !1 && null != n.displayName;
        }, 0),
            s = [];
        d.length ? f(d, function (e) {
          r(qs(c, t, e), e);
        }) : f(i, r);
        var p = a ? l ? "\n" : "<br/>" : "",
            v = p + s.join(p || ", ");
        return {
          renderMode: n,
          content: v,
          style: u
        };
      }

      function a(t) {
        return {
          renderMode: n,
          content: Vo(No(t)),
          style: u
        };
      }

      var o = this;
      n = n || "html";

      var s = "html" === n ? "<br/>" : "\n",
          l = "richText" === n,
          u = {},
          h = 0,
          c = this.getData(),
          d = c.mapDimension("defaultedTooltip", !0),
          p = d.length,
          v = this.getRawValue(t),
          m = _(v),
          y = c.getItemVisual(t, "color");

      S(y) && y.colorStops && (y = (y.colorStops[0] || {}).color), y = y || "transparent";
      var x = p > 1 || m && !p ? r(v) : a(p ? qs(c, t, d[0]) : m ? v[0] : v),
          w = x.content,
          b = o.seriesIndex + "at" + h,
          M = Ho({
        color: y,
        type: "item",
        renderMode: n,
        markerId: b
      });
      u[b] = y, ++h;
      var I = c.getName(t),
          C = this.name;
      or(this) || (C = ""), C = C ? Vo(C) + (e ? ": " : s) : "";
      var T = "string" == typeof M ? M : M.content,
          A = e ? T + C + w : C + T + (I ? Vo(I) + ": " + w : w);
      return {
        html: A,
        markers: u
      };
    },
    isAnimationEnabled: function isAnimationEnabled() {
      if (qp.node) return !1;
      var t = this.getShallow("animation");
      return t && this.getData().count() > this.getShallow("animationThreshold") && (t = !1), t;
    },
    restoreData: function restoreData() {
      this.dataTask.dirty();
    },
    getColorFromPalette: function getColorFromPalette(t, e, i) {
      var n = this.ecModel,
          r = Rx.getColorFromPalette.call(this, t, e, i);
      return r || (r = n.getColorFromPalette(t, e, i)), r;
    },
    coordDimToDataDim: function coordDimToDataDim(t) {
      return this.getRawData().mapDimension(t, !0);
    },
    getProgressive: function getProgressive() {
      return this.get("progressive");
    },
    getProgressiveThreshold: function getProgressiveThreshold() {
      return this.get("progressiveThreshold");
    },
    getAxisTooltipData: null,
    getTooltipPosition: null,
    pipeTask: null,
    preventIncremental: null,
    pipelineContext: null
  });

  c(__, v_), c(__, Rx);

  var w_ = function w_() {
    this.group = new uv(), this.uid = mo("viewComponent");
  };

  w_.prototype = {
    constructor: w_,
    init: function init() {},
    render: function render() {},
    dispose: function dispose() {},
    filterForExposedEvent: null
  };
  var b_ = w_.prototype;
  b_.updateView = b_.updateLayout = b_.updateVisual = function () {}, mr(w_), wr(w_, {
    registerWhenExtend: !0
  });

  var S_ = function S_() {
    var t = ur();
    return function (e) {
      var i = t(e),
          n = e.pipelineContext,
          r = i.large,
          a = i.progressiveRender,
          o = i.large = n && n.large,
          s = i.progressiveRender = n && n.progressiveRender;
      return !!(r ^ o || a ^ s) && "reset";
    };
  },
      M_ = ur(),
      I_ = S_();

  ll.prototype = {
    type: "chart",
    init: function init() {},
    render: function render() {},
    highlight: function highlight(t, e, i, n) {
      hl(t.getData(), n, "emphasis");
    },
    downplay: function downplay(t, e, i, n) {
      hl(t.getData(), n, "normal");
    },
    remove: function remove() {
      this.group.removeAll();
    },
    dispose: function dispose() {},
    incrementalPrepareRender: null,
    incrementalRender: null,
    updateTransform: null,
    filterForExposedEvent: null
  };
  var C_ = ll.prototype;
  C_.updateView = C_.updateLayout = C_.updateVisual = function (t, e, i, n) {
    this.render(t, e, i, n);
  }, mr(ll, ["dispose"]), wr(ll, {
    registerWhenExtend: !0
  }), ll.markUpdateMethod = function (t, e) {
    M_(t).updateMethod = e;
  };

  var T_ = {
    incrementalPrepareRender: {
      progress: function progress(t, e) {
        e.view.incrementalRender(t, e.model, e.ecModel, e.api, e.payload);
      }
    },
    render: {
      forceFirstProgress: !0,
      progress: function progress(t, e) {
        e.view.render(e.model, e.ecModel, e.api, e.payload);
      }
    }
  },
      A_ = "\x00__throttleOriginMethod",
      D_ = "\x00__throttleRate",
      k_ = "\x00__throttleType",
      P_ = {
    createOnAllSeries: !0,
    performRawSeries: !0,
    reset: function reset(t, e) {
      var i = t.getData(),
          n = (t.visualColorAccessPath || "itemStyle.color").split("."),
          r = t.get(n),
          a = !w(r) || r instanceof Hy ? null : r;
      (!r || a) && (r = t.getColorFromPalette(t.name, null, e.getSeriesCount())), i.setVisual("color", r);
      var o = (t.visualBorderColorAccessPath || "itemStyle.borderColor").split("."),
          s = t.get(o);

      if (i.setVisual("borderColor", s), !e.isSeriesFiltered(t)) {
        a && i.each(function (e) {
          i.setItemVisual(e, "color", a(t.getDataParams(e)));
        });

        var l = function l(t, e) {
          var i = t.getItemModel(e),
              r = i.get(n, !0),
              a = i.get(o, !0);
          null != r && t.setItemVisual(e, "color", r), null != a && t.setItemVisual(e, "borderColor", a);
        };

        return {
          dataEach: i.hasItemOption ? l : null
        };
      }
    }
  },
      O_ = {
    legend: {
      selector: {
        all: "全选",
        inverse: "反选"
      }
    },
    toolbox: {
      brush: {
        title: {
          rect: "矩形选择",
          polygon: "圈选",
          lineX: "横向选择",
          lineY: "纵向选择",
          keep: "保持选择",
          clear: "清除选择"
        }
      },
      dataView: {
        title: "数据视图",
        lang: ["数据视图", "关闭", "刷新"]
      },
      dataZoom: {
        title: {
          zoom: "区域缩放",
          back: "区域缩放还原"
        }
      },
      magicType: {
        title: {
          line: "切换为折线图",
          bar: "切换为柱状图",
          stack: "切换为堆叠",
          tiled: "切换为平铺"
        }
      },
      restore: {
        title: "还原"
      },
      saveAsImage: {
        title: "保存为图片",
        lang: ["右键另存为图片"]
      }
    },
    series: {
      typeNames: {
        pie: "饼图",
        bar: "柱状图",
        line: "折线图",
        scatter: "散点图",
        effectScatter: "涟漪散点图",
        radar: "雷达图",
        tree: "树图",
        treemap: "矩形树图",
        boxplot: "箱型图",
        candlestick: "K线图",
        k: "K线图",
        heatmap: "热力图",
        map: "地图",
        parallel: "平行坐标图",
        lines: "线图",
        graph: "关系图",
        sankey: "桑基图",
        funnel: "漏斗图",
        gauge: "仪表盘图",
        pictorialBar: "象形柱图",
        themeRiver: "主题河流图",
        sunburst: "旭日图"
      }
    },
    aria: {
      general: {
        withTitle: "这是一个关于“{title}”的图表。",
        withoutTitle: "这是一个图表，"
      },
      series: {
        single: {
          prefix: "",
          withName: "图表类型是{seriesType}，表示{seriesName}。",
          withoutName: "图表类型是{seriesType}。"
        },
        multiple: {
          prefix: "它由{seriesCount}个图表系列组成。",
          withName: "第{seriesId}个系列是一个表示{seriesName}的{seriesType}，",
          withoutName: "第{seriesId}个系列是一个{seriesType}，",
          separator: {
            middle: "；",
            end: "。"
          }
        }
      },
      data: {
        allData: "其数据是——",
        partialData: "其中，前{displayCnt}项是——",
        withName: "{name}的数据是{value}",
        withoutName: "{value}",
        separator: {
          middle: "，",
          end: ""
        }
      }
    }
  },
      L_ = function L_(t, e) {
    function i(t, e) {
      if ("string" != typeof t) return t;
      var i = t;
      return f(e, function (t, e) {
        i = i.replace(new RegExp("\\{\\s*" + e + "\\s*\\}", "g"), t);
      }), i;
    }

    function n(t) {
      var e = o.get(t);

      if (null == e) {
        for (var i = t.split("."), n = O_.aria, r = 0; r < i.length; ++r) n = n[i[r]];

        return n;
      }

      return e;
    }

    function r() {
      var t = e.getModel("title").option;
      return t && t.length && (t = t[0]), t && t.text;
    }

    function a(t) {
      return O_.series.typeNames[t] || "自定义图";
    }

    var o = e.getModel("aria");

    if (o.get("show")) {
      if (o.get("description")) return void t.setAttribute("aria-label", o.get("description"));
      var s = 0;
      e.eachSeries(function () {
        ++s;
      }, this);
      var l,
          u = o.get("data.maxCount") || 10,
          h = o.get("series.maxCount") || 10,
          c = Math.min(s, h);

      if (!(1 > s)) {
        var d = r();
        l = d ? i(n("general.withTitle"), {
          title: d
        }) : n("general.withoutTitle");
        var p = [],
            g = s > 1 ? "series.multiple.prefix" : "series.single.prefix";
        l += i(n(g), {
          seriesCount: s
        }), e.eachSeries(function (t, e) {
          if (c > e) {
            var r,
                o = t.get("name"),
                l = "series." + (s > 1 ? "multiple" : "single") + ".";
            r = n(o ? l + "withName" : l + "withoutName"), r = i(r, {
              seriesId: t.seriesIndex,
              seriesName: t.get("name"),
              seriesType: a(t.subType)
            });
            var h = t.getData();
            window.data = h, r += h.count() > u ? i(n("data.partialData"), {
              displayCnt: u
            }) : n("data.allData");

            for (var d = [], f = 0; f < h.count(); f++) if (u > f) {
              var g = h.getName(f),
                  v = qs(h, f);
              d.push(i(n(g ? "data.withName" : "data.withoutName"), {
                name: g,
                value: v
              }));
            }

            r += d.join(n("data.separator.middle")) + n("data.separator.end"), p.push(r);
          }
        }), l += p.join(n("series.multiple.separator.middle")) + n("series.multiple.separator.end"), t.setAttribute("aria-label", l);
      }
    }
  },
      z_ = Math.PI,
      B_ = function B_(t, e) {
    e = e || {}, s(e, {
      text: "loading",
      color: "#c23531",
      textColor: "#000",
      maskColor: "rgba(255, 255, 255, 0.8)",
      zlevel: 0
    });
    var i = new Ey({
      style: {
        fill: e.maskColor
      },
      zlevel: e.zlevel,
      z: 1e4
    }),
        n = new Wy({
      shape: {
        startAngle: -z_ / 2,
        endAngle: -z_ / 2 + .1,
        r: 10
      },
      style: {
        stroke: e.color,
        lineCap: "round",
        lineWidth: 5
      },
      zlevel: e.zlevel,
      z: 10001
    }),
        r = new Ey({
      style: {
        fill: "none",
        text: e.text,
        textPosition: "right",
        textDistance: 10,
        textFill: e.textColor
      },
      zlevel: e.zlevel,
      z: 10001
    });
    n.animateShape(!0).when(1e3, {
      endAngle: 3 * z_ / 2
    }).start("circularInOut"), n.animateShape(!0).when(1e3, {
      startAngle: 3 * z_ / 2
    }).delay(300).start("circularInOut");
    var a = new uv();
    return a.add(n), a.add(r), a.add(i), a.resize = function () {
      var e = t.getWidth() / 2,
          a = t.getHeight() / 2;
      n.setShape({
        cx: e,
        cy: a
      });
      var o = n.shape.r;
      r.setShape({
        x: e - o,
        y: a - o,
        width: 2 * o,
        height: 2 * o
      }), i.setShape({
        x: 0,
        y: 0,
        width: t.getWidth(),
        height: t.getHeight()
      });
    }, a.resize(), a;
  },
      E_ = vl.prototype;

  E_.restoreData = function (t, e) {
    t.restoreData(e), this._stageTaskMap.each(function (t) {
      var e = t.overallTask;
      e && e.dirty();
    });
  }, E_.getPerformArgs = function (t, e) {
    if (t.__pipeline) {
      var i = this._pipelineMap.get(t.__pipeline.id),
          n = i.context,
          r = !e && i.progressiveEnabled && (!n || n.progressiveRender) && t.__idxInPipeline > i.blockIndex,
          a = r ? i.step : null,
          o = n && n.modDataCount,
          s = null != o ? Math.ceil(o / a) : null;

      return {
        step: a,
        modBy: s,
        modDataCount: o
      };
    }
  }, E_.getPipeline = function (t) {
    return this._pipelineMap.get(t);
  }, E_.updateStreamModes = function (t, e) {
    var i = this._pipelineMap.get(t.uid),
        n = t.getData(),
        r = n.count(),
        a = i.progressiveEnabled && e.incrementalPrepareRender && r >= i.threshold,
        o = t.get("large") && r >= t.get("largeThreshold"),
        s = "mod" === t.get("progressiveChunkMode") ? r : null;

    t.pipelineContext = i.context = {
      progressiveRender: a,
      modDataCount: s,
      large: o
    };
  }, E_.restorePipelines = function (t) {
    var e = this,
        i = e._pipelineMap = N();
    t.eachSeries(function (t) {
      var n = t.getProgressive(),
          r = t.uid;
      i.set(r, {
        id: r,
        head: null,
        tail: null,
        threshold: t.getProgressiveThreshold(),
        progressiveEnabled: n && !(t.preventIncremental && t.preventIncremental()),
        blockIndex: -1,
        step: Math.round(n || 700),
        count: 0
      }), Al(e, t, t.dataTask);
    });
  }, E_.prepareStageTasks = function () {
    var t = this._stageTaskMap,
        e = this.ecInstance.getModel(),
        i = this.api;
    f(this._allHandlers, function (n) {
      var r = t.get(n.uid) || t.set(n.uid, []);
      n.reset && yl(this, n, r, e, i), n.overallReset && xl(this, n, r, e, i);
    }, this);
  }, E_.prepareView = function (t, e, i, n) {
    var r = t.renderTask,
        a = r.context;
    a.model = e, a.ecModel = i, a.api = n, r.__block = !t.incrementalPrepareRender, Al(this, e, r);
  }, E_.performDataProcessorTasks = function (t, e) {
    ml(this, this._dataProcessorHandlers, t, e, {
      block: !0
    });
  }, E_.performVisualTasks = function (t, e, i) {
    ml(this, this._visualHandlers, t, e, i);
  }, E_.performSeriesTasks = function (t) {
    var e;
    t.eachSeries(function (t) {
      e |= t.dataTask.perform();
    }), this.unfinished |= e;
  }, E_.plan = function () {
    this._pipelineMap.each(function (t) {
      var e = t.tail;

      do {
        if (e.__block) {
          t.blockIndex = e.__idxInPipeline;
          break;
        }

        e = e.getUpstream();
      } while (e);
    });
  };

  var R_ = E_.updatePayload = function (t, e) {
    "remain" !== e && (t.context.payload = e);
  },
      N_ = Cl(0);

  vl.wrapStageHandler = function (t, e) {
    return w(t) && (t = {
      overallReset: t,
      seriesType: Dl(t)
    }), t.uid = mo("stageHandler"), e && (t.visualType = e), t;
  };

  var F_,
      V_ = {},
      W_ = {};
  kl(V_, qx), kl(W_, bs), V_.eachSeriesByType = V_.eachRawSeriesByType = function (t) {
    F_ = t;
  }, V_.eachComponent = function (t) {
    "series" === t.mainType && t.subType && (F_ = t.subType);
  };

  var G_ = ["#37A2DA", "#32C5E9", "#67E0E3", "#9FE6B8", "#FFDB5C", "#ff9f7f", "#fb7293", "#E062AE", "#E690D1", "#e7bcf3", "#9d96f5", "#8378EA", "#96BFFF"],
      H_ = {
    color: G_,
    colorLayer: [["#37A2DA", "#ffd85c", "#fd7b5f"], ["#37A2DA", "#67E0E3", "#FFDB5C", "#ff9f7f", "#E062AE", "#9d96f5"], ["#37A2DA", "#32C5E9", "#9FE6B8", "#FFDB5C", "#ff9f7f", "#fb7293", "#e7bcf3", "#8378EA", "#96BFFF"], G_]
  },
      Z_ = "#eee",
      X_ = function X_() {
    return {
      axisLine: {
        lineStyle: {
          color: Z_
        }
      },
      axisTick: {
        lineStyle: {
          color: Z_
        }
      },
      axisLabel: {
        textStyle: {
          color: Z_
        }
      },
      splitLine: {
        lineStyle: {
          type: "dashed",
          color: "#aaa"
        }
      },
      splitArea: {
        areaStyle: {
          color: Z_
        }
      }
    };
  },
      Y_ = ["#dd6b66", "#759aa0", "#e69d87", "#8dc1a9", "#ea7e53", "#eedd78", "#73a373", "#73b9bc", "#7289ab", "#91ca8c", "#f49f42"],
      U_ = {
    color: Y_,
    backgroundColor: "#333",
    tooltip: {
      axisPointer: {
        lineStyle: {
          color: Z_
        },
        crossStyle: {
          color: Z_
        },
        label: {
          color: "#000"
        }
      }
    },
    legend: {
      textStyle: {
        color: Z_
      }
    },
    textStyle: {
      color: Z_
    },
    title: {
      textStyle: {
        color: Z_
      }
    },
    toolbox: {
      iconStyle: {
        normal: {
          borderColor: Z_
        }
      }
    },
    dataZoom: {
      textStyle: {
        color: Z_
      }
    },
    visualMap: {
      textStyle: {
        color: Z_
      }
    },
    timeline: {
      lineStyle: {
        color: Z_
      },
      itemStyle: {
        normal: {
          color: Y_[1]
        }
      },
      label: {
        normal: {
          textStyle: {
            color: Z_
          }
        }
      },
      controlStyle: {
        normal: {
          color: Z_,
          borderColor: Z_
        }
      }
    },
    timeAxis: X_(),
    logAxis: X_(),
    valueAxis: X_(),
    categoryAxis: X_(),
    line: {
      symbol: "circle"
    },
    graph: {
      color: Y_
    },
    gauge: {
      title: {
        textStyle: {
          color: Z_
        }
      }
    },
    candlestick: {
      itemStyle: {
        normal: {
          color: "#FD1050",
          color0: "#0CF49B",
          borderColor: "#FD1050",
          borderColor0: "#0CF49B"
        }
      }
    }
  };

  U_.categoryAxis.splitLine.show = !1, Lx.extend({
    type: "dataset",
    defaultOption: {
      seriesLayoutBy: Zx,
      sourceHeader: null,
      dimensions: null,
      source: null
    },
    optionUpdated: function optionUpdated() {
      ns(this);
    }
  }), w_.extend({
    type: "dataset"
  });
  var j_ = ea.extend({
    type: "ellipse",
    shape: {
      cx: 0,
      cy: 0,
      rx: 0,
      ry: 0
    },
    buildPath: function buildPath(t, e) {
      var i = .5522848,
          n = e.cx,
          r = e.cy,
          a = e.rx,
          o = e.ry,
          s = a * i,
          l = o * i;
      t.moveTo(n - a, r), t.bezierCurveTo(n - a, r - l, n - s, r - o, n, r - o), t.bezierCurveTo(n + s, r - o, n + a, r - l, n + a, r), t.bezierCurveTo(n + a, r + l, n + s, r + o, n, r + o), t.bezierCurveTo(n - s, r + o, n - a, r + l, n - a, r), t.closePath();
    }
  }),
      q_ = /[\s,]+/;
  Ol.prototype.parse = function (t, e) {
    e = e || {};
    var i = Pl(t);
    if (!i) throw new Error("Illegal svg");
    var n = new uv();
    this._root = n;
    var r = i.getAttribute("viewBox") || "",
        a = parseFloat(i.getAttribute("width") || e.width),
        o = parseFloat(i.getAttribute("height") || e.height);
    isNaN(a) && (a = null), isNaN(o) && (o = null), El(i, n, null, !0);

    for (var s = i.firstChild; s;) this._parseNode(s, n), s = s.nextSibling;

    var l, u;

    if (r) {
      var h = z(r).split(q_);
      h.length >= 4 && (l = {
        x: parseFloat(h[0] || 0),
        y: parseFloat(h[1] || 0),
        width: parseFloat(h[2]),
        height: parseFloat(h[3])
      });
    }

    if (l && null != a && null != o && (u = Vl(l, a, o), !e.ignoreViewBox)) {
      var c = n;
      n = new uv(), n.add(c), c.scale = u.scale.slice(), c.position = u.position.slice();
    }

    return e.ignoreRootClip || null == a || null == o || n.setClipPath(new Ey({
      shape: {
        x: 0,
        y: 0,
        width: a,
        height: o
      }
    })), {
      root: n,
      width: a,
      height: o,
      viewBoxRect: l,
      viewBoxTransform: u
    };
  }, Ol.prototype._parseNode = function (t, e) {
    var i = t.nodeName.toLowerCase();
    "defs" === i ? this._isDefine = !0 : "text" === i && (this._isText = !0);
    var n;

    if (this._isDefine) {
      var r = $_[i];

      if (r) {
        var a = r.call(this, t),
            o = t.getAttribute("id");
        o && (this._defs[o] = a);
      }
    } else {
      var r = K_[i];
      r && (n = r.call(this, t, e), e.add(n));
    }

    for (var s = t.firstChild; s;) 1 === s.nodeType && this._parseNode(s, n), 3 === s.nodeType && this._isText && this._parseText(s, n), s = s.nextSibling;

    "defs" === i ? this._isDefine = !1 : "text" === i && (this._isText = !1);
  }, Ol.prototype._parseText = function (t, e) {
    if (1 === t.nodeType) {
      var i = t.getAttribute("dx") || 0,
          n = t.getAttribute("dy") || 0;
      this._textX += parseFloat(i), this._textY += parseFloat(n);
    }

    var r = new My({
      style: {
        text: t.textContent,
        transformText: !0
      },
      position: [this._textX || 0, this._textY || 0]
    });
    zl(e, r), El(t, r, this._defs);
    var a = r.style.fontSize;
    a && 9 > a && (r.style.fontSize = 9, r.scale = r.scale || [1, 1], r.scale[0] *= a / 9, r.scale[1] *= a / 9);
    var o = r.getBoundingRect();
    return this._textX += o.width, e.add(r), r;
  };
  var K_ = {
    g: function g(t, e) {
      var i = new uv();
      return zl(e, i), El(t, i, this._defs), i;
    },
    rect: function rect(t, e) {
      var i = new Ey();
      return zl(e, i), El(t, i, this._defs), i.setShape({
        x: parseFloat(t.getAttribute("x") || 0),
        y: parseFloat(t.getAttribute("y") || 0),
        width: parseFloat(t.getAttribute("width") || 0),
        height: parseFloat(t.getAttribute("height") || 0)
      }), i;
    },
    circle: function circle(t, e) {
      var i = new Iy();
      return zl(e, i), El(t, i, this._defs), i.setShape({
        cx: parseFloat(t.getAttribute("cx") || 0),
        cy: parseFloat(t.getAttribute("cy") || 0),
        r: parseFloat(t.getAttribute("r") || 0)
      }), i;
    },
    line: function line(t, e) {
      var i = new Ny();
      return zl(e, i), El(t, i, this._defs), i.setShape({
        x1: parseFloat(t.getAttribute("x1") || 0),
        y1: parseFloat(t.getAttribute("y1") || 0),
        x2: parseFloat(t.getAttribute("x2") || 0),
        y2: parseFloat(t.getAttribute("y2") || 0)
      }), i;
    },
    ellipse: function ellipse(t, e) {
      var i = new j_();
      return zl(e, i), El(t, i, this._defs), i.setShape({
        cx: parseFloat(t.getAttribute("cx") || 0),
        cy: parseFloat(t.getAttribute("cy") || 0),
        rx: parseFloat(t.getAttribute("rx") || 0),
        ry: parseFloat(t.getAttribute("ry") || 0)
      }), i;
    },
    polygon: function polygon(t, e) {
      var i = t.getAttribute("points");
      i && (i = Bl(i));
      var n = new Oy({
        shape: {
          points: i || []
        }
      });
      return zl(e, n), El(t, n, this._defs), n;
    },
    polyline: function polyline(t, e) {
      var i = new ea();
      zl(e, i), El(t, i, this._defs);
      var n = t.getAttribute("points");
      n && (n = Bl(n));
      var r = new Ly({
        shape: {
          points: n || []
        }
      });
      return r;
    },
    image: function image(t, e) {
      var i = new An();
      return zl(e, i), El(t, i, this._defs), i.setStyle({
        image: t.getAttribute("xlink:href"),
        x: t.getAttribute("x"),
        y: t.getAttribute("y"),
        width: t.getAttribute("width"),
        height: t.getAttribute("height")
      }), i;
    },
    text: function text(t, e) {
      var i = t.getAttribute("x") || 0,
          n = t.getAttribute("y") || 0,
          r = t.getAttribute("dx") || 0,
          a = t.getAttribute("dy") || 0;
      this._textX = parseFloat(i) + parseFloat(r), this._textY = parseFloat(n) + parseFloat(a);
      var o = new uv();
      return zl(e, o), El(t, o, this._defs), o;
    },
    tspan: function tspan(t, e) {
      var i = t.getAttribute("x"),
          n = t.getAttribute("y");
      null != i && (this._textX = parseFloat(i)), null != n && (this._textY = parseFloat(n));
      var r = t.getAttribute("dx") || 0,
          a = t.getAttribute("dy") || 0,
          o = new uv();
      return zl(e, o), El(t, o, this._defs), this._textX += r, this._textY += a, o;
    },
    path: function path(t, e) {
      var i = t.getAttribute("d") || "",
          n = aa(i);
      return zl(e, n), El(t, n, this._defs), n;
    }
  },
      $_ = {
    lineargradient: function lineargradient(t) {
      var e = parseInt(t.getAttribute("x1") || 0, 10),
          i = parseInt(t.getAttribute("y1") || 0, 10),
          n = parseInt(t.getAttribute("x2") || 10, 10),
          r = parseInt(t.getAttribute("y2") || 0, 10),
          a = new Zy(e, i, n, r);
      return Ll(t, a), a;
    },
    radialgradient: function radialgradient() {}
  },
      Q_ = {
    fill: "fill",
    stroke: "stroke",
    "stroke-width": "lineWidth",
    opacity: "opacity",
    "fill-opacity": "fillOpacity",
    "stroke-opacity": "strokeOpacity",
    "stroke-dasharray": "lineDash",
    "stroke-dashoffset": "lineDashOffset",
    "stroke-linecap": "lineCap",
    "stroke-linejoin": "lineJoin",
    "stroke-miterlimit": "miterLimit",
    "font-family": "fontFamily",
    "font-size": "fontSize",
    "font-style": "fontStyle",
    "font-weight": "fontWeight",
    "text-align": "textAlign",
    "alignment-baseline": "textBaseline"
  },
      J_ = /url\(\s*#(.*?)\)/,
      tw = /(translate|scale|rotate|skewX|skewY|matrix)\(([\-\s0-9\.e,]*)\)/g,
      ew = /([^\s:;]+)\s*:\s*([^:;]+)/g,
      iw = N(),
      nw = {
    registerMap: function registerMap(t, e, i) {
      var n;
      return _(e) ? n = e : e.svg ? n = [{
        type: "svg",
        source: e.svg,
        specialAreas: e.specialAreas
      }] : (e.geoJson && !e.features && (i = e.specialAreas, e = e.geoJson), n = [{
        type: "geoJSON",
        source: e,
        specialAreas: i
      }]), f(n, function (t) {
        var e = t.type;
        "geoJson" === e && (e = t.type = "geoJSON");
        var i = rw[e];
        i(t);
      }), iw.set(t, n);
    },
    retrieveMap: function retrieveMap(t) {
      return iw.get(t);
    }
  },
      rw = {
    geoJSON: function geoJSON(t) {
      var e = t.source;
      t.geoJSON = b(e) ? "undefined" != typeof JSON && JSON.parse ? JSON.parse(e) : new Function("return (" + e + ");")() : e;
    },
    svg: function svg(t) {
      t.svgXML = Pl(t.source);
    }
  },
      aw = L,
      ow = f,
      sw = w,
      lw = S,
      uw = Lx.parseClassType,
      hw = "4.7.0",
      cw = {
    zrender: "4.3.0"
  },
      dw = 1,
      fw = 1e3,
      pw = 800,
      gw = 900,
      vw = 5e3,
      mw = 1e3,
      yw = 1100,
      xw = 2e3,
      _w = 3e3,
      ww = 3500,
      bw = 4e3,
      Sw = 5e3,
      Mw = {
    PROCESSOR: {
      FILTER: fw,
      SERIES_FILTER: pw,
      STATISTIC: vw
    },
    VISUAL: {
      LAYOUT: mw,
      PROGRESSIVE_LAYOUT: yw,
      GLOBAL: xw,
      CHART: _w,
      POST_CHART_LAYOUT: ww,
      COMPONENT: bw,
      BRUSH: Sw
    }
  },
      Iw = "__flagInMainProcess",
      Cw = "__optionUpdated",
      Tw = /^[a-zA-Z0-9_]+$/;
  Gl.prototype.on = Wl("on", !0), Gl.prototype.off = Wl("off", !0), Gl.prototype.one = Wl("one", !0), c(Gl, mg);
  var Aw = Hl.prototype;
  Aw._onframe = function () {
    if (!this._disposed) {
      var t = this._scheduler;

      if (this[Cw]) {
        var e = this[Cw].silent;
        this[Iw] = !0, Xl(this), Dw.update.call(this), this[Iw] = !1, this[Cw] = !1, ql.call(this, e), Kl.call(this, e);
      } else if (t.unfinished) {
        var i = dw,
            n = this._model,
            r = this._api;
        t.unfinished = !1;

        do {
          var a = +new Date();
          t.performSeriesTasks(n), t.performDataProcessorTasks(n), Ul(this, n), t.performVisualTasks(n), iu(this, this._model, r, "remain"), i -= +new Date() - a;
        } while (i > 0 && t.unfinished);

        t.unfinished || this._zr.flush();
      }
    }
  }, Aw.getDom = function () {
    return this._dom;
  }, Aw.getZr = function () {
    return this._zr;
  }, Aw.setOption = function (t, e, i) {
    if (!this._disposed) {
      var n;

      if (lw(e) && (i = e.lazyUpdate, n = e.silent, e = e.notMerge), this[Iw] = !0, !this._model || e) {
        var r = new Ms(this._api),
            a = this._theme,
            o = this._model = new qx();
        o.scheduler = this._scheduler, o.init(null, null, a, r);
      }

      this._model.setOption(t, zw), i ? (this[Cw] = {
        silent: n
      }, this[Iw] = !1) : (Xl(this), Dw.update.call(this), this._zr.flush(), this[Cw] = !1, this[Iw] = !1, ql.call(this, n), Kl.call(this, n));
    }
  }, Aw.setTheme = function () {
    console.error("ECharts#setTheme() is DEPRECATED in ECharts 3.0");
  }, Aw.getModel = function () {
    return this._model;
  }, Aw.getOption = function () {
    return this._model && this._model.getOption();
  }, Aw.getWidth = function () {
    return this._zr.getWidth();
  }, Aw.getHeight = function () {
    return this._zr.getHeight();
  }, Aw.getDevicePixelRatio = function () {
    return this._zr.painter.dpr || window.devicePixelRatio || 1;
  }, Aw.getRenderedCanvas = function (t) {
    if (qp.canvasSupported) {
      t = t || {}, t.pixelRatio = t.pixelRatio || 1, t.backgroundColor = t.backgroundColor || this._model.get("backgroundColor");
      var e = this._zr;
      return e.painter.getRenderedCanvas(t);
    }
  }, Aw.getSvgDataUrl = function () {
    if (qp.svgSupported) {
      var t = this._zr,
          e = t.storage.getDisplayList();
      return f(e, function (t) {
        t.stopAnimation(!0);
      }), t.painter.pathToDataUrl();
    }
  }, Aw.getDataURL = function (t) {
    if (!this._disposed) {
      t = t || {};
      var e = t.excludeComponents,
          i = this._model,
          n = [],
          r = this;
      ow(e, function (t) {
        i.eachComponent({
          mainType: t
        }, function (t) {
          var e = r._componentsMap[t.__viewId];
          e.group.ignore || (n.push(e), e.group.ignore = !0);
        });
      });
      var a = "svg" === this._zr.painter.getType() ? this.getSvgDataUrl() : this.getRenderedCanvas(t).toDataURL("image/" + (t && t.type || "png"));
      return ow(n, function (t) {
        t.group.ignore = !1;
      }), a;
    }
  }, Aw.getConnectedDataURL = function (t) {
    if (!this._disposed && qp.canvasSupported) {
      var e = this.group,
          i = Math.min,
          r = Math.max,
          a = 1 / 0;

      if (Vw[e]) {
        var o = a,
            s = a,
            l = -a,
            u = -a,
            h = [],
            c = t && t.pixelRatio || 1;
        f(Fw, function (a) {
          if (a.group === e) {
            var c = a.getRenderedCanvas(n(t)),
                d = a.getDom().getBoundingClientRect();
            o = i(d.left, o), s = i(d.top, s), l = r(d.right, l), u = r(d.bottom, u), h.push({
              dom: c,
              left: d.left,
              top: d.top
            });
          }
        }), o *= c, s *= c, l *= c, u *= c;
        var d = l - o,
            p = u - s,
            g = og();
        g.width = d, g.height = p;
        var v = qn(g);
        return t.connectedBackgroundColor && v.add(new Ey({
          shape: {
            x: 0,
            y: 0,
            width: d,
            height: p
          },
          style: {
            fill: t.connectedBackgroundColor
          }
        })), ow(h, function (t) {
          var e = new An({
            style: {
              x: t.left * c - o,
              y: t.top * c - s,
              image: t.dom
            }
          });
          v.add(e);
        }), v.refreshImmediately(), g.toDataURL("image/" + (t && t.type || "png"));
      }

      return this.getDataURL(t);
    }
  }, Aw.convertToPixel = x(Zl, "convertToPixel"), Aw.convertFromPixel = x(Zl, "convertFromPixel"), Aw.containPixel = function (t, e) {
    if (!this._disposed) {
      var i,
          n = this._model;
      return t = hr(n, t), f(t, function (t, n) {
        n.indexOf("Models") >= 0 && f(t, function (t) {
          var r = t.coordinateSystem;
          if (r && r.containPoint) i |= !!r.containPoint(e);else if ("seriesModels" === n) {
            var a = this._chartsMap[t.__viewId];
            a && a.containPoint && (i |= a.containPoint(e, t));
          }
        }, this);
      }, this), !!i;
    }
  }, Aw.getVisual = function (t, e) {
    var i = this._model;
    t = hr(i, t, {
      defaultMainType: "series"
    });
    var n = t.seriesModel,
        r = n.getData(),
        a = t.hasOwnProperty("dataIndexInside") ? t.dataIndexInside : t.hasOwnProperty("dataIndex") ? r.indexOfRawIndex(t.dataIndex) : null;
    return null != a ? r.getItemVisual(a, e) : r.getVisual(e);
  }, Aw.getViewOfComponentModel = function (t) {
    return this._componentsMap[t.__viewId];
  }, Aw.getViewOfSeriesModel = function (t) {
    return this._chartsMap[t.__viewId];
  };
  var Dw = {
    prepareAndUpdate: function prepareAndUpdate(t) {
      Xl(this), Dw.update.call(this, t);
    },
    update: function update(t) {
      var e = this._model,
          i = this._api,
          n = this._zr,
          r = this._coordSysMgr,
          a = this._scheduler;

      if (e) {
        a.restoreData(e, t), a.performSeriesTasks(e), r.create(e, i), a.performDataProcessorTasks(e, t), Ul(this, e), r.update(e, i), Jl(e), a.performVisualTasks(e, t), tu(this, e, i, t);
        var o = e.get("backgroundColor") || "transparent";
        if (qp.canvasSupported) n.setBackgroundColor(o);else {
          var s = ti(o);
          o = ui(s, "rgb"), 0 === s[3] && (o = "transparent");
        }
        nu(e, i);
      }
    },
    updateTransform: function updateTransform(t) {
      var e = this._model,
          i = this,
          n = this._api;

      if (e) {
        var r = [];
        e.eachComponent(function (a, o) {
          var s = i.getViewOfComponentModel(o);
          if (s && s.__alive) if (s.updateTransform) {
            var l = s.updateTransform(o, e, n, t);
            l && l.update && r.push(s);
          } else r.push(s);
        });
        var a = N();
        e.eachSeries(function (r) {
          var o = i._chartsMap[r.__viewId];

          if (o.updateTransform) {
            var s = o.updateTransform(r, e, n, t);
            s && s.update && a.set(r.uid, 1);
          } else a.set(r.uid, 1);
        }), Jl(e), this._scheduler.performVisualTasks(e, t, {
          setDirty: !0,
          dirtyMap: a
        }), iu(i, e, n, t, a), nu(e, this._api);
      }
    },
    updateView: function updateView(t) {
      var e = this._model;
      e && (ll.markUpdateMethod(t, "updateView"), Jl(e), this._scheduler.performVisualTasks(e, t, {
        setDirty: !0
      }), tu(this, this._model, this._api, t), nu(e, this._api));
    },
    updateVisual: function updateVisual(t) {
      Dw.update.call(this, t);
    },
    updateLayout: function updateLayout(t) {
      Dw.update.call(this, t);
    }
  };
  Aw.resize = function (t) {
    if (!this._disposed) {
      this._zr.resize(t);

      var e = this._model;

      if (this._loadingFX && this._loadingFX.resize(), e) {
        var i = e.resetOption("media"),
            n = t && t.silent;
        this[Iw] = !0, i && Xl(this), Dw.update.call(this), this[Iw] = !1, ql.call(this, n), Kl.call(this, n);
      }
    }
  }, Aw.showLoading = function (t, e) {
    if (!this._disposed && (lw(t) && (e = t, t = ""), t = t || "default", this.hideLoading(), Nw[t])) {
      var i = Nw[t](this._api, e),
          n = this._zr;
      this._loadingFX = i, n.add(i);
    }
  }, Aw.hideLoading = function () {
    this._disposed || (this._loadingFX && this._zr.remove(this._loadingFX), this._loadingFX = null);
  }, Aw.makeActionFromEvent = function (t) {
    var e = o({}, t);
    return e.type = Ow[t.type], e;
  }, Aw.dispatchAction = function (t, e) {
    if (!this._disposed && (lw(e) || (e = {
      silent: !!e
    }), Pw[t.type] && this._model)) {
      if (this[Iw]) return void this._pendingActions.push(t);
      jl.call(this, t, e.silent), e.flush ? this._zr.flush(!0) : e.flush !== !1 && qp.browser.weChat && this._throttledZrFlush(), ql.call(this, e.silent), Kl.call(this, e.silent);
    }
  }, Aw.appendData = function (t) {
    if (!this._disposed) {
      var e = t.seriesIndex,
          i = this.getModel(),
          n = i.getSeriesByIndex(e);
      n.appendData(t), this._scheduler.unfinished = !0;
    }
  }, Aw.on = Wl("on", !1), Aw.off = Wl("off", !1), Aw.one = Wl("one", !1);
  var kw = ["click", "dblclick", "mouseover", "mouseout", "mousemove", "mousedown", "mouseup", "globalout", "contextmenu"];
  Aw._initEvents = function () {
    ow(kw, function (t) {
      var e = function e(_e3) {
        var i,
            n = this.getModel(),
            r = _e3.target,
            a = "globalout" === t;
        if (a) i = {};else if (r && null != r.dataIndex) {
          var s = r.dataModel || n.getSeriesByIndex(r.seriesIndex);
          i = s && s.getDataParams(r.dataIndex, r.dataType, r) || {};
        } else r && r.eventData && (i = o({}, r.eventData));

        if (i) {
          var l = i.componentType,
              u = i.componentIndex;
          ("markLine" === l || "markPoint" === l || "markArea" === l) && (l = "series", u = i.seriesIndex);
          var h = l && null != u && n.getComponent(l, u),
              c = h && this["series" === h.mainType ? "_chartsMap" : "_componentsMap"][h.__viewId];
          i.event = _e3, i.type = t, this._ecEventProcessor.eventInfo = {
            targetEl: r,
            packedEvent: i,
            model: h,
            view: c
          }, this.trigger(t, i);
        }
      };

      e.zrEventfulCallAtLast = !0, this._zr.on(t, e, this);
    }, this), ow(Ow, function (t, e) {
      this._messageCenter.on(e, function (t) {
        this.trigger(e, t);
      }, this);
    }, this);
  }, Aw.isDisposed = function () {
    return this._disposed;
  }, Aw.clear = function () {
    this._disposed || this.setOption({
      series: []
    }, !0);
  }, Aw.dispose = function () {
    if (!this._disposed) {
      this._disposed = !0, dr(this.getDom(), Hw, "");
      var t = this._api,
          e = this._model;
      ow(this._componentsViews, function (i) {
        i.dispose(e, t);
      }), ow(this._chartsViews, function (i) {
        i.dispose(e, t);
      }), this._zr.dispose(), delete Fw[this.id];
    }
  }, c(Hl, mg), lu.prototype = {
    constructor: lu,
    normalizeQuery: function normalizeQuery(t) {
      var e = {},
          i = {},
          n = {};

      if (b(t)) {
        var r = uw(t);
        e.mainType = r.main || null, e.subType = r.sub || null;
      } else {
        var a = ["Index", "Name", "Id"],
            o = {
          name: 1,
          dataIndex: 1,
          dataType: 1
        };
        f(t, function (t, r) {
          for (var s = !1, l = 0; l < a.length; l++) {
            var u = a[l],
                h = r.lastIndexOf(u);

            if (h > 0 && h === r.length - u.length) {
              var c = r.slice(0, h);
              "data" !== c && (e.mainType = c, e[u.toLowerCase()] = t, s = !0);
            }
          }

          o.hasOwnProperty(r) && (i[r] = t, s = !0), s || (n[r] = t);
        });
      }

      return {
        cptQuery: e,
        dataQuery: i,
        otherQuery: n
      };
    },
    filter: function filter(t, e) {
      function i(t, e, i, n) {
        return null == t[i] || e[n || i] === t[i];
      }

      var n = this.eventInfo;
      if (!n) return !0;
      var r = n.targetEl,
          a = n.packedEvent,
          o = n.model,
          s = n.view;
      if (!o || !s) return !0;
      var l = e.cptQuery,
          u = e.dataQuery;
      return i(l, o, "mainType") && i(l, o, "subType") && i(l, o, "index", "componentIndex") && i(l, o, "name") && i(l, o, "id") && i(u, a, "name") && i(u, a, "dataIndex") && i(u, a, "dataType") && (!s.filterForExposedEvent || s.filterForExposedEvent(t, e.otherQuery, r, a));
    },
    afterTrigger: function afterTrigger() {
      this.eventInfo = null;
    }
  };
  var Pw = {},
      Ow = {},
      Lw = [],
      zw = [],
      Bw = [],
      Ew = [],
      Rw = {},
      Nw = {},
      Fw = {},
      Vw = {},
      Ww = new Date() - 0,
      Gw = new Date() - 0,
      Hw = "_echarts_instance_",
      Zw = du;
  Mu(xw, P_), mu(u_), yu(gw, h_), Cu("default", B_), _u({
    type: "highlight",
    event: "highlight",
    update: "highlight"
  }, V), _u({
    type: "downplay",
    event: "downplay",
    update: "downplay"
  }, V), vu("light", H_), vu("dark", U_);
  var Xw = {};
  Bu.prototype = {
    constructor: Bu,
    add: function add(t) {
      return this._add = t, this;
    },
    update: function update(t) {
      return this._update = t, this;
    },
    remove: function remove(t) {
      return this._remove = t, this;
    },
    execute: function execute() {
      var t,
          e = this._old,
          i = this._new,
          n = {},
          r = {},
          a = [],
          o = [];

      for (Eu(e, n, a, "_oldKeyGetter", this), Eu(i, r, o, "_newKeyGetter", this), t = 0; t < e.length; t++) {
        var s = a[t],
            l = r[s];

        if (null != l) {
          var u = l.length;
          u ? (1 === u && (r[s] = null), l = l.shift()) : r[s] = null, this._update && this._update(l, t);
        } else this._remove && this._remove(t);
      }

      for (var t = 0; t < o.length; t++) {
        var s = o[t];

        if (r.hasOwnProperty(s)) {
          var l = r[s];
          if (null == l) continue;
          if (l.length) for (var h = 0, u = l.length; u > h; h++) this._add && this._add(l[h]);else this._add && this._add(l);
        }
      }
    }
  };

  var Yw = N(["tooltip", "label", "itemName", "itemId", "seriesName"]),
      Uw = S,
      jw = "undefined",
      qw = -1,
      Kw = "e\x00\x00",
      $w = {
    "float": (typeof Float64Array === "undefined" ? "undefined" : _typeof2(Float64Array)) === jw ? Array : Float64Array,
    "int": (typeof Int32Array === "undefined" ? "undefined" : _typeof2(Int32Array)) === jw ? Array : Int32Array,
    ordinal: Array,
    number: Array,
    time: Array
  },
      Qw = (typeof Uint32Array === "undefined" ? "undefined" : _typeof2(Uint32Array)) === jw ? Array : Uint32Array,
      Jw = (typeof Int32Array === "undefined" ? "undefined" : _typeof2(Int32Array)) === jw ? Array : Int32Array,
      tb = (typeof Uint16Array === "undefined" ? "undefined" : _typeof2(Uint16Array)) === jw ? Array : Uint16Array,
      eb = ["hasItemOption", "_nameList", "_idList", "_invertedIndicesMap", "_rawData", "_chunkSize", "_chunkCount", "_dimValueGetter", "_count", "_rawCount", "_nameDimIdx", "_idDimIdx"],
      ib = ["_extent", "_approximateExtent", "_rawExtent"],
      nb = function nb(t, e) {
    t = t || ["x", "y"];

    for (var i = {}, n = [], r = {}, a = 0; a < t.length; a++) {
      var o = t[a];
      b(o) ? o = new Wu({
        name: o
      }) : o instanceof Wu || (o = new Wu(o));
      var s = o.name;
      o.type = o.type || "float", o.coordDim || (o.coordDim = s, o.coordDimIndex = 0), o.otherDims = o.otherDims || {}, n.push(s), i[s] = o, o.index = a, o.createInvertedIndices && (r[s] = []);
    }

    this.dimensions = n, this._dimensionInfos = i, this.hostModel = e, this.dataType, this._indices = null, this._count = 0, this._rawCount = 0, this._storage = {}, this._nameList = [], this._idList = [], this._optionModels = [], this._visual = {}, this._layout = {}, this._itemVisuals = [], this.hasItemVisual = {}, this._itemLayouts = [], this._graphicEls = [], this._chunkSize = 1e5, this._chunkCount = 0, this._rawData, this._rawExtent = {}, this._extent = {}, this._approximateExtent = {}, this._dimensionsSummary = Ru(this), this._invertedIndicesMap = r, this._calculationInfo = {}, this.userOutput = this._dimensionsSummary.userOutput;
  },
      rb = nb.prototype;

  rb.type = "list", rb.hasItemOption = !0, rb.getDimension = function (t) {
    return ("number" == typeof t || !isNaN(t) && !this._dimensionInfos.hasOwnProperty(t)) && (t = this.dimensions[t]), t;
  }, rb.getDimensionInfo = function (t) {
    return this._dimensionInfos[this.getDimension(t)];
  }, rb.getDimensionsOnCoord = function () {
    return this._dimensionsSummary.dataDimsOnCoord.slice();
  }, rb.mapDimension = function (t, e) {
    var i = this._dimensionsSummary;
    if (null == e) return i.encodeFirstDimNotExtra[t];
    var n = i.encode[t];
    return e === !0 ? (n || []).slice() : n && n[e];
  }, rb.initData = function (t, e, i) {
    var n = is.isInstance(t) || d(t);
    n && (t = new Gs(t, this.dimensions.length)), this._rawData = t, this._storage = {}, this._indices = null, this._nameList = e || [], this._idList = [], this._nameRepeatCount = {}, i || (this.hasItemOption = !1), this.defaultDimValueGetter = p_[this._rawData.getSource().sourceFormat], this._dimValueGetter = i = i || this.defaultDimValueGetter, this._dimValueGetterArrayRows = p_.arrayRows, this._rawExtent = {}, this._initDataFromProvider(0, t.count()), t.pure && (this.hasItemOption = !1);
  }, rb.getProvider = function () {
    return this._rawData;
  }, rb.appendData = function (t) {
    var e = this._rawData,
        i = this.count();
    e.appendData(t);
    var n = e.count();
    e.persistent || (n += i), this._initDataFromProvider(i, n);
  }, rb.appendValues = function (t, e) {
    for (var i = this._chunkSize, n = this._storage, r = this.dimensions, a = r.length, o = this._rawExtent, s = this.count(), l = s + Math.max(t.length, e ? e.length : 0), u = this._chunkCount, h = 0; a > h; h++) {
      var c = r[h];
      o[c] || (o[c] = th()), n[c] || (n[c] = []), Xu(n, this._dimensionInfos[c], i, u, l), this._chunkCount = n[c].length;
    }

    for (var d = new Array(a), f = s; l > f; f++) {
      for (var p = f - s, g = Math.floor(f / i), v = f % i, m = 0; a > m; m++) {
        var c = r[m],
            y = this._dimValueGetterArrayRows(t[p] || d, c, p, m);

        n[c][g][v] = y;
        var x = o[c];
        y < x[0] && (x[0] = y), y > x[1] && (x[1] = y);
      }

      e && (this._nameList[f] = e[p]);
    }

    this._rawCount = this._count = l, this._extent = {}, Yu(this);
  }, rb._initDataFromProvider = function (t, e) {
    if (!(t >= e)) {
      for (var i, n = this._chunkSize, r = this._rawData, a = this._storage, o = this.dimensions, s = o.length, l = this._dimensionInfos, u = this._nameList, h = this._idList, c = this._rawExtent, d = this._nameRepeatCount = {}, f = this._chunkCount, p = 0; s > p; p++) {
        var g = o[p];
        c[g] || (c[g] = th());
        var v = l[g];
        0 === v.otherDims.itemName && (i = this._nameDimIdx = p), 0 === v.otherDims.itemId && (this._idDimIdx = p), a[g] || (a[g] = []), Xu(a, v, n, f, e), this._chunkCount = a[g].length;
      }

      for (var m = new Array(s), y = t; e > y; y++) {
        m = r.getItem(y, m);

        for (var x = Math.floor(y / n), _ = y % n, w = 0; s > w; w++) {
          var g = o[w],
              b = a[g][x],
              S = this._dimValueGetter(m, g, y, w);

          b[_] = S;
          var M = c[g];
          S < M[0] && (M[0] = S), S > M[1] && (M[1] = S);
        }

        if (!r.pure) {
          var I = u[y];
          if (m && null == I) if (null != m.name) u[y] = I = m.name;else if (null != i) {
            var C = o[i],
                T = a[C][x];

            if (T) {
              I = T[_];
              var A = l[C].ordinalMeta;
              A && A.categories.length && (I = A.categories[I]);
            }
          }
          var D = null == m ? null : m.id;
          null == D && null != I && (d[I] = d[I] || 0, D = I, d[I] > 0 && (D += "__ec__" + d[I]), d[I]++), null != D && (h[y] = D);
        }
      }

      !r.persistent && r.clean && r.clean(), this._rawCount = this._count = e, this._extent = {}, Yu(this);
    }
  }, rb.count = function () {
    return this._count;
  }, rb.getIndices = function () {
    var t,
        e = this._indices;

    if (e) {
      var i = e.constructor,
          n = this._count;

      if (i === Array) {
        t = new i(n);

        for (var r = 0; n > r; r++) t[r] = e[r];
      } else t = new i(e.buffer, 0, n);
    } else for (var i = Gu(this), t = new i(this.count()), r = 0; r < t.length; r++) t[r] = r;

    return t;
  }, rb.get = function (t, e) {
    if (!(e >= 0 && e < this._count)) return 0 / 0;
    var i = this._storage;
    if (!i[t]) return 0 / 0;
    e = this.getRawIndex(e);
    var n = Math.floor(e / this._chunkSize),
        r = e % this._chunkSize,
        a = i[t][n],
        o = a[r];
    return o;
  }, rb.getByRawIndex = function (t, e) {
    if (!(e >= 0 && e < this._rawCount)) return 0 / 0;
    var i = this._storage[t];
    if (!i) return 0 / 0;
    var n = Math.floor(e / this._chunkSize),
        r = e % this._chunkSize,
        a = i[n];
    return a[r];
  }, rb._getFast = function (t, e) {
    var i = Math.floor(e / this._chunkSize),
        n = e % this._chunkSize,
        r = this._storage[t][i];
    return r[n];
  }, rb.getValues = function (t, e) {
    var i = [];
    _(t) || (e = t, t = this.dimensions);

    for (var n = 0, r = t.length; r > n; n++) i.push(this.get(t[n], e));

    return i;
  }, rb.hasValue = function (t) {
    for (var e = this._dimensionsSummary.dataDimsOnCoord, i = 0, n = e.length; n > i; i++) if (isNaN(this.get(e[i], t))) return !1;

    return !0;
  }, rb.getDataExtent = function (t) {
    t = this.getDimension(t);
    var e = this._storage[t],
        i = th();
    if (!e) return i;
    var n,
        r = this.count(),
        a = !this._indices;
    if (a) return this._rawExtent[t].slice();
    if (n = this._extent[t]) return n.slice();
    n = i;

    for (var o = n[0], s = n[1], l = 0; r > l; l++) {
      var u = this._getFast(t, this.getRawIndex(l));

      o > u && (o = u), u > s && (s = u);
    }

    return n = [o, s], this._extent[t] = n, n;
  }, rb.getApproximateExtent = function (t) {
    return t = this.getDimension(t), this._approximateExtent[t] || this.getDataExtent(t);
  }, rb.setApproximateExtent = function (t, e) {
    e = this.getDimension(e), this._approximateExtent[e] = t.slice();
  }, rb.getCalculationInfo = function (t) {
    return this._calculationInfo[t];
  }, rb.setCalculationInfo = function (t, e) {
    Uw(t) ? o(this._calculationInfo, t) : this._calculationInfo[t] = e;
  }, rb.getSum = function (t) {
    var e = this._storage[t],
        i = 0;
    if (e) for (var n = 0, r = this.count(); r > n; n++) {
      var a = this.get(t, n);
      isNaN(a) || (i += a);
    }
    return i;
  }, rb.getMedian = function (t) {
    var e = [];
    this.each(t, function (t) {
      isNaN(t) || e.push(t);
    });
    var i = [].concat(e).sort(function (t, e) {
      return t - e;
    }),
        n = this.count();
    return 0 === n ? 0 : n % 2 === 1 ? i[(n - 1) / 2] : (i[n / 2] + i[n / 2 - 1]) / 2;
  }, rb.rawIndexOf = function (t, e) {
    var i = t && this._invertedIndicesMap[t],
        n = i[e];
    return null == n || isNaN(n) ? qw : n;
  }, rb.indexOfName = function (t) {
    for (var e = 0, i = this.count(); i > e; e++) if (this.getName(e) === t) return e;

    return -1;
  }, rb.indexOfRawIndex = function (t) {
    if (t >= this._rawCount || 0 > t) return -1;
    if (!this._indices) return t;
    var e = this._indices,
        i = e[t];
    if (null != i && i < this._count && i === t) return t;

    for (var n = 0, r = this._count - 1; r >= n;) {
      var a = (n + r) / 2 | 0;
      if (e[a] < t) n = a + 1;else {
        if (!(e[a] > t)) return a;
        r = a - 1;
      }
    }

    return -1;
  }, rb.indicesOfNearest = function (t, e, i) {
    var n = this._storage,
        r = n[t],
        a = [];
    if (!r) return a;
    null == i && (i = 1 / 0);

    for (var o = 1 / 0, s = -1, l = 0, u = 0, h = this.count(); h > u; u++) {
      var c = e - this.get(t, u),
          d = Math.abs(c);
      i >= d && ((o > d || d === o && c >= 0 && 0 > s) && (o = d, s = c, l = 0), c === s && (a[l++] = u));
    }

    return a.length = l, a;
  }, rb.getRawIndex = ju, rb.getRawDataItem = function (t) {
    if (this._rawData.persistent) return this._rawData.getItem(this.getRawIndex(t));

    for (var e = [], i = 0; i < this.dimensions.length; i++) {
      var n = this.dimensions[i];
      e.push(this.get(n, t));
    }

    return e;
  }, rb.getName = function (t) {
    var e = this.getRawIndex(t);
    return this._nameList[e] || Uu(this, this._nameDimIdx, e) || "";
  }, rb.getId = function (t) {
    return Ku(this, this.getRawIndex(t));
  }, rb.each = function (t, e, i, n) {
    if (this._count) {
      "function" == typeof t && (n = i, i = e, e = t, t = []), i = i || n || this, t = p($u(t), this.getDimension, this);

      for (var r = t.length, a = 0; a < this.count(); a++) switch (r) {
        case 0:
          e.call(i, a);
          break;

        case 1:
          e.call(i, this.get(t[0], a), a);
          break;

        case 2:
          e.call(i, this.get(t[0], a), this.get(t[1], a), a);
          break;

        default:
          for (var o = 0, s = []; r > o; o++) s[o] = this.get(t[o], a);

          s[o] = a, e.apply(i, s);
      }
    }
  }, rb.filterSelf = function (t, e, i, n) {
    if (this._count) {
      "function" == typeof t && (n = i, i = e, e = t, t = []), i = i || n || this, t = p($u(t), this.getDimension, this);

      for (var r = this.count(), a = Gu(this), o = new a(r), s = [], l = t.length, u = 0, h = t[0], c = 0; r > c; c++) {
        var d,
            f = this.getRawIndex(c);
        if (0 === l) d = e.call(i, c);else if (1 === l) {
          var g = this._getFast(h, f);

          d = e.call(i, g, c);
        } else {
          for (var v = 0; l > v; v++) s[v] = this._getFast(h, f);

          s[v] = c, d = e.apply(i, s);
        }
        d && (o[u++] = f);
      }

      return r > u && (this._indices = o), this._count = u, this._extent = {}, this.getRawIndex = this._indices ? qu : ju, this;
    }
  }, rb.selectRange = function (t) {
    if (this._count) {
      var e = [];

      for (var i in t) t.hasOwnProperty(i) && e.push(i);

      var n = e.length;

      if (n) {
        var r = this.count(),
            a = Gu(this),
            o = new a(r),
            s = 0,
            l = e[0],
            u = t[l][0],
            h = t[l][1],
            c = !1;

        if (!this._indices) {
          var d = 0;

          if (1 === n) {
            for (var f = this._storage[e[0]], p = 0; p < this._chunkCount; p++) for (var g = f[p], v = Math.min(this._count - p * this._chunkSize, this._chunkSize), m = 0; v > m; m++) {
              var y = g[m];
              (y >= u && h >= y || isNaN(y)) && (o[s++] = d), d++;
            }

            c = !0;
          } else if (2 === n) {
            for (var f = this._storage[l], x = this._storage[e[1]], _ = t[e[1]][0], w = t[e[1]][1], p = 0; p < this._chunkCount; p++) for (var g = f[p], b = x[p], v = Math.min(this._count - p * this._chunkSize, this._chunkSize), m = 0; v > m; m++) {
              var y = g[m],
                  S = b[m];
              (y >= u && h >= y || isNaN(y)) && (S >= _ && w >= S || isNaN(S)) && (o[s++] = d), d++;
            }

            c = !0;
          }
        }

        if (!c) if (1 === n) for (var m = 0; r > m; m++) {
          var M = this.getRawIndex(m),
              y = this._getFast(l, M);

          (y >= u && h >= y || isNaN(y)) && (o[s++] = M);
        } else for (var m = 0; r > m; m++) {
          for (var I = !0, M = this.getRawIndex(m), p = 0; n > p; p++) {
            var C = e[p],
                y = this._getFast(i, M);

            (y < t[C][0] || y > t[C][1]) && (I = !1);
          }

          I && (o[s++] = this.getRawIndex(m));
        }
        return r > s && (this._indices = o), this._count = s, this._extent = {}, this.getRawIndex = this._indices ? qu : ju, this;
      }
    }
  }, rb.mapArray = function (t, e, i, n) {
    "function" == typeof t && (n = i, i = e, e = t, t = []), i = i || n || this;
    var r = [];
    return this.each(t, function () {
      r.push(e && e.apply(this, arguments));
    }, i), r;
  }, rb.map = function (t, e, i, n) {
    i = i || n || this, t = p($u(t), this.getDimension, this);
    var r = Qu(this, t);
    r._indices = this._indices, r.getRawIndex = r._indices ? qu : ju;

    for (var a = r._storage, o = [], s = this._chunkSize, l = t.length, u = this.count(), h = [], c = r._rawExtent, d = 0; u > d; d++) {
      for (var f = 0; l > f; f++) h[f] = this.get(t[f], d);

      h[l] = d;
      var g = e && e.apply(i, h);

      if (null != g) {
        "object" != _typeof2(g) && (o[0] = g, g = o);

        for (var v = this.getRawIndex(d), m = Math.floor(v / s), y = v % s, x = 0; x < g.length; x++) {
          var _ = t[x],
              w = g[x],
              b = c[_],
              S = a[_];
          S && (S[m][y] = w), w < b[0] && (b[0] = w), w > b[1] && (b[1] = w);
        }
      }
    }

    return r;
  }, rb.downSample = function (t, e, i, n) {
    for (var r = Qu(this, [t]), a = r._storage, o = [], s = Math.floor(1 / e), l = a[t], u = this.count(), h = this._chunkSize, c = r._rawExtent[t], d = new (Gu(this))(u), f = 0, p = 0; u > p; p += s) {
      s > u - p && (s = u - p, o.length = s);

      for (var g = 0; s > g; g++) {
        var v = this.getRawIndex(p + g),
            m = Math.floor(v / h),
            y = v % h;
        o[g] = l[m][y];
      }

      var x = i(o),
          _ = this.getRawIndex(Math.min(p + n(o, x) || 0, u - 1)),
          w = Math.floor(_ / h),
          b = _ % h;

      l[w][b] = x, x < c[0] && (c[0] = x), x > c[1] && (c[1] = x), d[f++] = _;
    }

    return r._count = f, r._indices = d, r.getRawIndex = qu, r;
  }, rb.getItemModel = function (t) {
    var e = this.hostModel;
    return new po(this.getRawDataItem(t), e, e && e.ecModel);
  }, rb.diff = function (t) {
    var e = this;
    return new Bu(t ? t.getIndices() : [], this.getIndices(), function (e) {
      return Ku(t, e);
    }, function (t) {
      return Ku(e, t);
    });
  }, rb.getVisual = function (t) {
    var e = this._visual;
    return e && e[t];
  }, rb.setVisual = function (t, e) {
    if (Uw(t)) for (var i in t) t.hasOwnProperty(i) && this.setVisual(i, t[i]);else this._visual = this._visual || {}, this._visual[t] = e;
  }, rb.setLayout = function (t, e) {
    if (Uw(t)) for (var i in t) t.hasOwnProperty(i) && this.setLayout(i, t[i]);else this._layout[t] = e;
  }, rb.getLayout = function (t) {
    return this._layout[t];
  }, rb.getItemLayout = function (t) {
    return this._itemLayouts[t];
  }, rb.setItemLayout = function (t, e, i) {
    this._itemLayouts[t] = i ? o(this._itemLayouts[t] || {}, e) : e;
  }, rb.clearItemLayouts = function () {
    this._itemLayouts.length = 0;
  }, rb.getItemVisual = function (t, e, i) {
    var n = this._itemVisuals[t],
        r = n && n[e];
    return null != r || i ? r : this.getVisual(e);
  }, rb.setItemVisual = function (t, e, i) {
    var n = this._itemVisuals[t] || {},
        r = this.hasItemVisual;
    if (this._itemVisuals[t] = n, Uw(e)) for (var a in e) e.hasOwnProperty(a) && (n[a] = e[a], r[a] = !0);else n[e] = i, r[e] = !0;
  }, rb.clearAllVisual = function () {
    this._visual = {}, this._itemVisuals = [], this.hasItemVisual = {};
  };

  var ab = function ab(t) {
    t.seriesIndex = this.seriesIndex, t.dataIndex = this.dataIndex, t.dataType = this.dataType;
  };

  rb.setItemGraphicEl = function (t, e) {
    var i = this.hostModel;
    e && (e.dataIndex = t, e.dataType = this.dataType, e.seriesIndex = i && i.seriesIndex, "group" === e.type && e.traverse(ab, e)), this._graphicEls[t] = e;
  }, rb.getItemGraphicEl = function (t) {
    return this._graphicEls[t];
  }, rb.eachItemGraphicEl = function (t, e) {
    f(this._graphicEls, function (i, n) {
      i && t && t.call(e, i, n);
    });
  }, rb.cloneShallow = function (t) {
    if (!t) {
      var e = p(this.dimensions, this.getDimensionInfo, this);
      t = new nb(e, this.hostModel);
    }

    if (t._storage = this._storage, Zu(t, this), this._indices) {
      var i = this._indices.constructor;
      t._indices = new i(this._indices);
    } else t._indices = null;

    return t.getRawIndex = t._indices ? qu : ju, t;
  }, rb.wrapMethod = function (t, e) {
    var i = this[t];
    "function" == typeof i && (this.__wrappedMethods = this.__wrappedMethods || [], this.__wrappedMethods.push(t), this[t] = function () {
      var t = i.apply(this, arguments);
      return e.apply(this, [t].concat(P(arguments)));
    });
  }, rb.TRANSFERABLE_METHODS = ["cloneShallow", "downSample", "map"], rb.CHANGABLE_METHODS = ["filterSelf", "selectRange"];

  var ob = function ob(t, e) {
    return e = e || {}, eh(e.coordDimensions || [], t, {
      dimsDef: e.dimensionsDefine || t.dimensionsDefine,
      encodeDef: e.encodeDefine || t.encodeDefine,
      dimCount: e.dimensionsCount,
      encodeDefaulter: e.encodeDefaulter,
      generateCoord: e.generateCoord,
      generateCoordCount: e.generateCoordCount
    });
  },
      sb = {
    cartesian2d: function cartesian2d(t, e, i, n) {
      var r = t.getReferringComponents("xAxis")[0],
          a = t.getReferringComponents("yAxis")[0];
      e.coordSysDims = ["x", "y"], i.set("x", r), i.set("y", a), oh(r) && (n.set("x", r), e.firstCategoryDimIndex = 0), oh(a) && (n.set("y", a), null == e.firstCategoryDimIndex & (e.firstCategoryDimIndex = 1));
    },
    singleAxis: function singleAxis(t, e, i, n) {
      var r = t.getReferringComponents("singleAxis")[0];
      e.coordSysDims = ["single"], i.set("single", r), oh(r) && (n.set("single", r), e.firstCategoryDimIndex = 0);
    },
    polar: function polar(t, e, i, n) {
      var r = t.getReferringComponents("polar")[0],
          a = r.findAxisModel("radiusAxis"),
          o = r.findAxisModel("angleAxis");
      e.coordSysDims = ["radius", "angle"], i.set("radius", a), i.set("angle", o), oh(a) && (n.set("radius", a), e.firstCategoryDimIndex = 0), oh(o) && (n.set("angle", o), null == e.firstCategoryDimIndex && (e.firstCategoryDimIndex = 1));
    },
    geo: function geo(t, e) {
      e.coordSysDims = ["lng", "lat"];
    },
    parallel: function parallel(t, e, i, n) {
      var r = t.ecModel,
          a = r.getComponent("parallel", t.get("parallelIndex")),
          o = e.coordSysDims = a.dimensions.slice();
      f(a.parallelAxisIndex, function (t, a) {
        var s = r.getComponent("parallelAxis", t),
            l = o[a];
        i.set(l, s), oh(s) && null == e.firstCategoryDimIndex && (n.set(l, s), e.firstCategoryDimIndex = a);
      });
    }
  };

  fh.prototype.parse = function (t) {
    return t;
  }, fh.prototype.getSetting = function (t) {
    return this._setting[t];
  }, fh.prototype.contain = function (t) {
    var e = this._extent;
    return t >= e[0] && t <= e[1];
  }, fh.prototype.normalize = function (t) {
    var e = this._extent;
    return e[1] === e[0] ? .5 : (t - e[0]) / (e[1] - e[0]);
  }, fh.prototype.scale = function (t) {
    var e = this._extent;
    return t * (e[1] - e[0]) + e[0];
  }, fh.prototype.unionExtent = function (t) {
    var e = this._extent;
    t[0] < e[0] && (e[0] = t[0]), t[1] > e[1] && (e[1] = t[1]);
  }, fh.prototype.unionExtentFromData = function (t, e) {
    this.unionExtent(t.getApproximateExtent(e));
  }, fh.prototype.getExtent = function () {
    return this._extent.slice();
  }, fh.prototype.setExtent = function (t, e) {
    var i = this._extent;
    isNaN(t) || (i[0] = t), isNaN(e) || (i[1] = e);
  }, fh.prototype.isBlank = function () {
    return this._isBlank;
  }, fh.prototype.setBlank = function (t) {
    this._isBlank = t;
  }, fh.prototype.getLabel = null, mr(fh), wr(fh, {
    registerWhenExtend: !0
  }), ph.createByAxisModel = function (t) {
    var e = t.option,
        i = e.data,
        n = i && p(i, vh);
    return new ph({
      categories: n,
      needCollect: !n,
      deduplication: e.dedplication !== !1
    });
  };
  var lb = ph.prototype;
  lb.getOrdinal = function (t) {
    return gh(this).get(t);
  }, lb.parseAndCollect = function (t) {
    var e,
        i = this._needCollect;
    if ("string" != typeof t && !i) return t;
    if (i && !this._deduplication) return e = this.categories.length, this.categories[e] = t, e;
    var n = gh(this);
    return e = n.get(t), null == e && (i ? (e = this.categories.length, this.categories[e] = t, n.set(t, e)) : e = 0 / 0), e;
  };
  var ub = fh.prototype,
      hb = fh.extend({
    type: "ordinal",
    init: function init(t, e) {
      (!t || _(t)) && (t = new ph({
        categories: t
      })), this._ordinalMeta = t, this._extent = e || [0, t.categories.length - 1];
    },
    parse: function parse(t) {
      return "string" == typeof t ? this._ordinalMeta.getOrdinal(t) : Math.round(t);
    },
    contain: function contain(t) {
      return t = this.parse(t), ub.contain.call(this, t) && null != this._ordinalMeta.categories[t];
    },
    normalize: function normalize(t) {
      return ub.normalize.call(this, this.parse(t));
    },
    scale: function scale(t) {
      return Math.round(ub.scale.call(this, t));
    },
    getTicks: function getTicks() {
      for (var t = [], e = this._extent, i = e[0]; i <= e[1];) t.push(i), i++;

      return t;
    },
    getLabel: function getLabel(t) {
      return this.isBlank() ? void 0 : this._ordinalMeta.categories[t];
    },
    count: function count() {
      return this._extent[1] - this._extent[0] + 1;
    },
    unionExtentFromData: function unionExtentFromData(t, e) {
      this.unionExtent(t.getApproximateExtent(e));
    },
    getOrdinalMeta: function getOrdinalMeta() {
      return this._ordinalMeta;
    },
    niceTicks: V,
    niceExtent: V
  });

  hb.create = function () {
    return new hb();
  };

  var cb = So,
      db = So,
      fb = fh.extend({
    type: "interval",
    _interval: 0,
    _intervalPrecision: 2,
    setExtent: function setExtent(t, e) {
      var i = this._extent;
      isNaN(t) || (i[0] = parseFloat(t)), isNaN(e) || (i[1] = parseFloat(e));
    },
    unionExtent: function unionExtent(t) {
      var e = this._extent;
      t[0] < e[0] && (e[0] = t[0]), t[1] > e[1] && (e[1] = t[1]), fb.prototype.setExtent.call(this, e[0], e[1]);
    },
    getInterval: function getInterval() {
      return this._interval;
    },
    setInterval: function setInterval(t) {
      this._interval = t, this._niceExtent = this._extent.slice(), this._intervalPrecision = yh(t);
    },
    getTicks: function getTicks(t) {
      var e = this._interval,
          i = this._extent,
          n = this._niceExtent,
          r = this._intervalPrecision,
          a = [];
      if (!e) return a;
      var o = 1e4;
      i[0] < n[0] && a.push(t ? db(n[0] - e, r) : i[0]);

      for (var s = n[0]; s <= n[1] && (a.push(s), s = db(s + e, r), s !== a[a.length - 1]);) if (a.length > o) return [];

      var l = a.length ? a[a.length - 1] : n[1];
      return i[1] > l && a.push(t ? db(l + e, r) : i[1]), a;
    },
    getMinorTicks: function getMinorTicks(t) {
      for (var e = this.getTicks(!0), i = [], n = this.getExtent(), r = 1; r < e.length; r++) {
        for (var a = e[r], o = e[r - 1], s = 0, l = [], u = a - o, h = u / t; t - 1 > s;) {
          var c = So(o + (s + 1) * h);
          c > n[0] && c < n[1] && l.push(c), s++;
        }

        i.push(l);
      }

      return i;
    },
    getLabel: function getLabel(t, e) {
      if (null == t) return "";
      var i = e && e.precision;
      return null == i ? i = Co(t) || 0 : "auto" === i && (i = this._intervalPrecision), t = db(t, i, !0), No(t);
    },
    niceTicks: function niceTicks(t, e, i) {
      t = t || 5;
      var n = this._extent,
          r = n[1] - n[0];

      if (isFinite(r)) {
        0 > r && (r = -r, n.reverse());
        var a = mh(n, t, e, i);
        this._intervalPrecision = a.intervalPrecision, this._interval = a.interval, this._niceExtent = a.niceTickExtent;
      }
    },
    niceExtent: function niceExtent(t) {
      var e = this._extent;
      if (e[0] === e[1]) if (0 !== e[0]) {
        var i = e[0];
        t.fixMax ? e[0] -= i / 2 : (e[1] += i / 2, e[0] -= i / 2);
      } else e[1] = 1;
      var n = e[1] - e[0];
      isFinite(n) || (e[0] = 0, e[1] = 1), this.niceTicks(t.splitNumber, t.minInterval, t.maxInterval);
      var r = this._interval;
      t.fixMin || (e[0] = db(Math.floor(e[0] / r) * r)), t.fixMax || (e[1] = db(Math.ceil(e[1] / r) * r));
    }
  });

  fb.create = function () {
    return new fb();
  };

  var pb = "__ec_stack_",
      gb = .5,
      vb = "undefined" != typeof Float32Array ? Float32Array : Array,
      mb = {
    seriesType: "bar",
    plan: S_(),
    reset: function reset(t) {
      function e(t, e) {
        for (var i, d = t.count, f = new vb(2 * d), p = new vb(2 * d), g = new vb(d), v = [], m = [], y = 0, x = 0; null != (i = t.next());) m[h] = e.get(s, i), m[1 - h] = e.get(l, i), v = n.dataToPoint(m, null, v), p[y] = u ? r.x + r.width : v[0], f[y++] = v[0], p[y] = u ? v[1] : r.y + r.height, f[y++] = v[1], g[x++] = i;

        e.setLayout({
          largePoints: f,
          largeDataIndices: g,
          largeBackgroundPoints: p,
          barWidth: c,
          valueAxisStart: Ph(a, o, !1),
          backgroundStart: u ? r.x : r.y,
          valueAxisHorizontal: u
        });
      }

      if (Dh(t) && kh(t)) {
        var i = t.getData(),
            n = t.coordinateSystem,
            r = n.grid.getRect(),
            a = n.getBaseAxis(),
            o = n.getOtherAxis(a),
            s = i.mapDimension(o.dim),
            l = i.mapDimension(a.dim),
            u = o.isHorizontal(),
            h = u ? 0 : 1,
            c = Th(Ih([t]), a, t).width;
        return c > gb || (c = gb), {
          progress: e
        };
      }
    }
  },
      yb = fb.prototype,
      xb = Math.ceil,
      _b = Math.floor,
      wb = 1e3,
      bb = 60 * wb,
      Sb = 60 * bb,
      Mb = 24 * Sb,
      Ib = function Ib(t, e, i, n) {
    for (; n > i;) {
      var r = i + n >>> 1;
      t[r][1] < e ? i = r + 1 : n = r;
    }

    return i;
  },
      Cb = fb.extend({
    type: "time",
    getLabel: function getLabel(t) {
      var e = this._stepLvl,
          i = new Date(t);
      return Xo(e[0], i, this.getSetting("useUTC"));
    },
    niceExtent: function niceExtent(t) {
      var e = this._extent;

      if (e[0] === e[1] && (e[0] -= Mb, e[1] += Mb), e[1] === -1 / 0 && 1 / 0 === e[0]) {
        var i = new Date();
        e[1] = +new Date(i.getFullYear(), i.getMonth(), i.getDate()), e[0] = e[1] - Mb;
      }

      this.niceTicks(t.splitNumber, t.minInterval, t.maxInterval);
      var n = this._interval;
      t.fixMin || (e[0] = So(_b(e[0] / n) * n)), t.fixMax || (e[1] = So(xb(e[1] / n) * n));
    },
    niceTicks: function niceTicks(t, e, i) {
      t = t || 10;
      var n = this._extent,
          r = n[1] - n[0],
          a = r / t;
      null != e && e > a && (a = e), null != i && a > i && (a = i);
      var o = Tb.length,
          s = Ib(Tb, a, 0, o),
          l = Tb[Math.min(s, o - 1)],
          u = l[1];

      if ("year" === l[0]) {
        var h = r / u,
            c = zo(h / t, !0);
        u *= c;
      }

      var d = this.getSetting("useUTC") ? 0 : 60 * new Date(+n[0] || +n[1]).getTimezoneOffset() * 1e3,
          f = [Math.round(xb((n[0] - d) / u) * u + d), Math.round(_b((n[1] - d) / u) * u + d)];
      _h(f, n), this._stepLvl = l, this._interval = u, this._niceExtent = f;
    },
    parse: function parse(t) {
      return +Po(t);
    }
  });

  f(["contain", "normalize"], function (t) {
    Cb.prototype[t] = function (e) {
      return yb[t].call(this, this.parse(e));
    };
  });
  var Tb = [["hh:mm:ss", wb], ["hh:mm:ss", 5 * wb], ["hh:mm:ss", 10 * wb], ["hh:mm:ss", 15 * wb], ["hh:mm:ss", 30 * wb], ["hh:mm\nMM-dd", bb], ["hh:mm\nMM-dd", 5 * bb], ["hh:mm\nMM-dd", 10 * bb], ["hh:mm\nMM-dd", 15 * bb], ["hh:mm\nMM-dd", 30 * bb], ["hh:mm\nMM-dd", Sb], ["hh:mm\nMM-dd", 2 * Sb], ["hh:mm\nMM-dd", 6 * Sb], ["hh:mm\nMM-dd", 12 * Sb], ["MM-dd\nyyyy", Mb], ["MM-dd\nyyyy", 2 * Mb], ["MM-dd\nyyyy", 3 * Mb], ["MM-dd\nyyyy", 4 * Mb], ["MM-dd\nyyyy", 5 * Mb], ["MM-dd\nyyyy", 6 * Mb], ["week", 7 * Mb], ["MM-dd\nyyyy", 10 * Mb], ["week", 14 * Mb], ["week", 21 * Mb], ["month", 31 * Mb], ["week", 42 * Mb], ["month", 62 * Mb], ["week", 70 * Mb], ["quarter", 95 * Mb], ["month", 31 * Mb * 4], ["month", 31 * Mb * 5], ["half-year", 380 * Mb / 2], ["month", 31 * Mb * 8], ["month", 31 * Mb * 10], ["year", 380 * Mb]];

  Cb.create = function (t) {
    return new Cb({
      useUTC: t.ecModel.get("useUTC")
    });
  };

  var Ab = fh.prototype,
      Db = fb.prototype,
      kb = Co,
      Pb = So,
      Ob = Math.floor,
      Lb = Math.ceil,
      zb = Math.pow,
      Bb = Math.log,
      Eb = fh.extend({
    type: "log",
    base: 10,
    $constructor: function $constructor() {
      fh.apply(this, arguments), this._originalScale = new fb();
    },
    getTicks: function getTicks(t) {
      var e = this._originalScale,
          i = this._extent,
          n = e.getExtent();
      return p(Db.getTicks.call(this, t), function (t) {
        var r = So(zb(this.base, t));
        return r = t === i[0] && e.__fixMin ? Oh(r, n[0]) : r, r = t === i[1] && e.__fixMax ? Oh(r, n[1]) : r;
      }, this);
    },
    getMinorTicks: Db.getMinorTicks,
    getLabel: Db.getLabel,
    scale: function scale(t) {
      return t = Ab.scale.call(this, t), zb(this.base, t);
    },
    setExtent: function setExtent(t, e) {
      var i = this.base;
      t = Bb(t) / Bb(i), e = Bb(e) / Bb(i), Db.setExtent.call(this, t, e);
    },
    getExtent: function getExtent() {
      var t = this.base,
          e = Ab.getExtent.call(this);
      e[0] = zb(t, e[0]), e[1] = zb(t, e[1]);
      var i = this._originalScale,
          n = i.getExtent();
      return i.__fixMin && (e[0] = Oh(e[0], n[0])), i.__fixMax && (e[1] = Oh(e[1], n[1])), e;
    },
    unionExtent: function unionExtent(t) {
      this._originalScale.unionExtent(t);

      var e = this.base;
      t[0] = Bb(t[0]) / Bb(e), t[1] = Bb(t[1]) / Bb(e), Ab.unionExtent.call(this, t);
    },
    unionExtentFromData: function unionExtentFromData(t, e) {
      this.unionExtent(t.getApproximateExtent(e));
    },
    niceTicks: function niceTicks(t) {
      t = t || 10;
      var e = this._extent,
          i = e[1] - e[0];

      if (!(1 / 0 === i || 0 >= i)) {
        var n = Oo(i),
            r = t / i * n;

        for (.5 >= r && (n *= 10); !isNaN(n) && Math.abs(n) < 1 && Math.abs(n) > 0;) n *= 10;

        var a = [So(Lb(e[0] / n) * n), So(Ob(e[1] / n) * n)];
        this._interval = n, this._niceExtent = a;
      }
    },
    niceExtent: function niceExtent(t) {
      Db.niceExtent.call(this, t);
      var e = this._originalScale;
      e.__fixMin = t.fixMin, e.__fixMax = t.fixMax;
    }
  });
  f(["contain", "normalize"], function (t) {
    Eb.prototype[t] = function (e) {
      return e = Bb(e) / Bb(this.base), Ab[t].call(this, e);
    };
  }), Eb.create = function () {
    return new Eb();
  };
  var Rb = {
    getMin: function getMin(t) {
      var e = this.option,
          i = t || null == e.rangeStart ? e.min : e.rangeStart;
      return this.axis && null != i && "dataMin" !== i && "function" != typeof i && !T(i) && (i = this.axis.scale.parse(i)), i;
    },
    getMax: function getMax(t) {
      var e = this.option,
          i = t || null == e.rangeEnd ? e.max : e.rangeEnd;
      return this.axis && null != i && "dataMax" !== i && "function" != typeof i && !T(i) && (i = this.axis.scale.parse(i)), i;
    },
    getNeedCrossZero: function getNeedCrossZero() {
      var t = this.option;
      return null != t.rangeStart || null != t.rangeEnd ? !1 : !t.scale;
    },
    getCoordSysModel: V,
    setRange: function setRange(t, e) {
      this.option.rangeStart = t, this.option.rangeEnd = e;
    },
    resetRange: function resetRange() {
      this.option.rangeStart = this.option.rangeEnd = null;
    }
  },
      Nb = ga({
    type: "triangle",
    shape: {
      cx: 0,
      cy: 0,
      width: 0,
      height: 0
    },
    buildPath: function buildPath(t, e) {
      var i = e.cx,
          n = e.cy,
          r = e.width / 2,
          a = e.height / 2;
      t.moveTo(i, n - a), t.lineTo(i + r, n + a), t.lineTo(i - r, n + a), t.closePath();
    }
  }),
      Fb = ga({
    type: "diamond",
    shape: {
      cx: 0,
      cy: 0,
      width: 0,
      height: 0
    },
    buildPath: function buildPath(t, e) {
      var i = e.cx,
          n = e.cy,
          r = e.width / 2,
          a = e.height / 2;
      t.moveTo(i, n - a), t.lineTo(i + r, n), t.lineTo(i, n + a), t.lineTo(i - r, n), t.closePath();
    }
  }),
      Vb = ga({
    type: "pin",
    shape: {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    },
    buildPath: function buildPath(t, e) {
      var i = e.x,
          n = e.y,
          r = e.width / 5 * 3,
          a = Math.max(r, e.height),
          o = r / 2,
          s = o * o / (a - o),
          l = n - a + o + s,
          u = Math.asin(s / o),
          h = Math.cos(u) * o,
          c = Math.sin(u),
          d = Math.cos(u),
          f = .6 * o,
          p = .7 * o;
      t.moveTo(i - h, l + s), t.arc(i, l, o, Math.PI - u, 2 * Math.PI + u), t.bezierCurveTo(i + h - c * f, l + s + d * f, i, n - p, i, n), t.bezierCurveTo(i, n - p, i - h + c * f, l + s + d * f, i - h, l + s), t.closePath();
    }
  }),
      Wb = ga({
    type: "arrow",
    shape: {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    },
    buildPath: function buildPath(t, e) {
      var i = e.height,
          n = e.width,
          r = e.x,
          a = e.y,
          o = n / 3 * 2;
      t.moveTo(r, a), t.lineTo(r + o, a + i), t.lineTo(r, a + i / 4 * 3), t.lineTo(r - o, a + i), t.lineTo(r, a), t.closePath();
    }
  }),
      Gb = {
    line: Ny,
    rect: Ey,
    roundRect: Ey,
    square: Ey,
    circle: Iy,
    diamond: Fb,
    pin: Vb,
    arrow: Wb,
    triangle: Nb
  },
      Hb = {
    line: function line(t, e, i, n, r) {
      r.x1 = t, r.y1 = e + n / 2, r.x2 = t + i, r.y2 = e + n / 2;
    },
    rect: function rect(t, e, i, n, r) {
      r.x = t, r.y = e, r.width = i, r.height = n;
    },
    roundRect: function roundRect(t, e, i, n, r) {
      r.x = t, r.y = e, r.width = i, r.height = n, r.r = Math.min(i, n) / 4;
    },
    square: function square(t, e, i, n, r) {
      var a = Math.min(i, n);
      r.x = t, r.y = e, r.width = a, r.height = a;
    },
    circle: function circle(t, e, i, n, r) {
      r.cx = t + i / 2, r.cy = e + n / 2, r.r = Math.min(i, n) / 2;
    },
    diamond: function diamond(t, e, i, n, r) {
      r.cx = t + i / 2, r.cy = e + n / 2, r.width = i, r.height = n;
    },
    pin: function pin(t, e, i, n, r) {
      r.x = t + i / 2, r.y = e + n / 2, r.width = i, r.height = n;
    },
    arrow: function arrow(t, e, i, n, r) {
      r.x = t + i / 2, r.y = e + n / 2, r.width = i, r.height = n;
    },
    triangle: function triangle(t, e, i, n, r) {
      r.cx = t + i / 2, r.cy = e + n / 2, r.width = i, r.height = n;
    }
  },
      Zb = {};
  f(Gb, function (t, e) {
    Zb[e] = new t();
  });
  var Xb = ga({
    type: "symbol",
    shape: {
      symbolType: "",
      x: 0,
      y: 0,
      width: 0,
      height: 0
    },
    calculateTextPosition: function calculateTextPosition(t, e, i) {
      var n = Ki(t, e, i),
          r = this.shape;
      return r && "pin" === r.symbolType && "inside" === e.textPosition && (n.y = i.y + .4 * i.height), n;
    },
    buildPath: function buildPath(t, e, i) {
      var n = e.symbolType;

      if ("none" !== n) {
        var r = Zb[n];
        r || (n = "rect", r = Zb[n]), Hb[n](e.x, e.y, e.width, e.height, r.shape), r.buildPath(t, r.shape, i);
      }
    }
  }),
      Yb = {
    isDimensionStacked: lh,
    enableDataStack: sh,
    getStackedDimension: uh
  },
      Ub = (Object.freeze || Object)({
    createList: Yh,
    getLayoutRect: Ko,
    dataStack: Yb,
    createScale: Uh,
    mixinAxisModelCommonMethods: jh,
    completeDimensions: eh,
    createDimensions: ob,
    createSymbol: Xh
  }),
      jb = 1e-8;
  $h.prototype = {
    constructor: $h,
    properties: null,
    getBoundingRect: function getBoundingRect() {
      var t = this._rect;
      if (t) return t;

      for (var e = Number.MAX_VALUE, i = [e, e], n = [-e, -e], r = [], a = [], o = this.geometries, s = 0; s < o.length; s++) if ("polygon" === o[s].type) {
        var l = o[s].exterior;
        Er(l, r, a), oe(i, i, r), se(n, n, a);
      }

      return 0 === s && (i[0] = i[1] = n[0] = n[1] = 0), this._rect = new Ci(i[0], i[1], n[0] - i[0], n[1] - i[1]);
    },
    contain: function contain(t) {
      var e = this.getBoundingRect(),
          i = this.geometries;
      if (!e.contain(t[0], t[1])) return !1;

      t: for (var n = 0, r = i.length; r > n; n++) if ("polygon" === i[n].type) {
        var a = i[n].exterior,
            o = i[n].interiors;

        if (Kh(a, t[0], t[1])) {
          for (var s = 0; s < (o ? o.length : 0); s++) if (Kh(o[s])) continue t;

          return !0;
        }
      }

      return !1;
    },
    transformTo: function transformTo(t, e, i, n) {
      var r = this.getBoundingRect(),
          a = r.width / r.height;
      i ? n || (n = i / a) : i = a * n;

      for (var o = new Ci(t, e, i, n), s = r.calculateTransform(o), l = this.geometries, u = 0; u < l.length; u++) if ("polygon" === l[u].type) {
        for (var h = l[u].exterior, c = l[u].interiors, d = 0; d < h.length; d++) ae(h[d], h[d], s);

        for (var f = 0; f < (c ? c.length : 0); f++) for (var d = 0; d < c[f].length; d++) ae(c[f][d], c[f][d], s);
      }

      r = this._rect, r.copy(o), this.center = [r.x + r.width / 2, r.y + r.height / 2];
    },
    cloneShallow: function cloneShallow(t) {
      null == t && (t = this.name);
      var e = new $h(t, this.geometries, this.center);
      return e._rect = this._rect, e.transformTo = null, e;
    }
  };

  var qb = function qb(t) {
    return Qh(t), p(v(t.features, function (t) {
      return t.geometry && t.properties && t.geometry.coordinates.length > 0;
    }), function (t) {
      var e = t.properties,
          i = t.geometry,
          n = i.coordinates,
          r = [];
      "Polygon" === i.type && r.push({
        type: "polygon",
        exterior: n[0],
        interiors: n.slice(1)
      }), "MultiPolygon" === i.type && f(n, function (t) {
        t[0] && r.push({
          type: "polygon",
          exterior: t[0],
          interiors: t.slice(1)
        });
      });
      var a = new $h(e.name, r, e.cp);
      return a.properties = e, a;
    });
  },
      Kb = ur(),
      $b = [0, 1],
      Qb = function Qb(t, e, i) {
    this.dim = t, this.scale = e, this._extent = i || [0, 0], this.inverse = !1, this.onBand = !1;
  };

  Qb.prototype = {
    constructor: Qb,
    contain: function contain(t) {
      var e = this._extent,
          i = Math.min(e[0], e[1]),
          n = Math.max(e[0], e[1]);
      return t >= i && n >= t;
    },
    containData: function containData(t) {
      return this.scale.contain(t);
    },
    getExtent: function getExtent() {
      return this._extent.slice();
    },
    getPixelPrecision: function getPixelPrecision(t) {
      return To(t || this.scale.getExtent(), this._extent);
    },
    setExtent: function setExtent(t, e) {
      var i = this._extent;
      i[0] = t, i[1] = e;
    },
    dataToCoord: function dataToCoord(t, e) {
      var i = this._extent,
          n = this.scale;
      return t = n.normalize(t), this.onBand && "ordinal" === n.type && (i = i.slice(), pc(i, n.count())), wo(t, $b, i, e);
    },
    coordToData: function coordToData(t, e) {
      var i = this._extent,
          n = this.scale;
      this.onBand && "ordinal" === n.type && (i = i.slice(), pc(i, n.count()));
      var r = wo(t, i, $b, e);
      return this.scale.scale(r);
    },
    pointToData: function pointToData() {},
    getTicksCoords: function getTicksCoords(t) {
      t = t || {};
      var e = t.tickModel || this.getTickModel(),
          i = ec(this, e),
          n = i.ticks,
          r = p(n, function (t) {
        return {
          coord: this.dataToCoord(t),
          tickValue: t
        };
      }, this),
          a = e.get("alignWithLabel");
      return gc(this, r, a, t.clamp), r;
    },
    getMinorTicksCoords: function getMinorTicksCoords() {
      if ("ordinal" === this.scale.type) return [];
      var t = this.model.getModel("minorTick"),
          e = t.get("splitNumber");
      e > 0 && 100 > e || (e = 5);
      var i = this.scale.getMinorTicks(e),
          n = p(i, function (t) {
        return p(t, function (t) {
          return {
            coord: this.dataToCoord(t),
            tickValue: t
          };
        }, this);
      }, this);
      return n;
    },
    getViewLabels: function getViewLabels() {
      return tc(this).labels;
    },
    getLabelModel: function getLabelModel() {
      return this.model.getModel("axisLabel");
    },
    getTickModel: function getTickModel() {
      return this.model.getModel("axisTick");
    },
    getBandWidth: function getBandWidth() {
      var t = this._extent,
          e = this.scale.getExtent(),
          i = e[1] - e[0] + (this.onBand ? 1 : 0);
      0 === i && (i = 1);
      var n = Math.abs(t[1] - t[0]);
      return Math.abs(n) / i;
    },
    isHorizontal: null,
    getRotate: null,
    calculateCategoryInterval: function calculateCategoryInterval() {
      return hc(this);
    }
  };
  var Jb = qb,
      tS = {};
  f(["map", "each", "filter", "indexOf", "inherits", "reduce", "filter", "bind", "curry", "isArray", "isString", "isObject", "isFunction", "extend", "defaults", "clone", "merge"], function (t) {
    tS[t] = ug[t];
  });
  var eS = {};
  f(["extendShape", "extendPath", "makePath", "makeImage", "mergePath", "resizePath", "createIcon", "setHoverStyle", "setLabelStyle", "setTextStyle", "setText", "getFont", "updateProps", "initProps", "getTransform", "clipPointsByRect", "clipRectByRect", "registerShape", "getShapeClass", "Group", "Image", "Text", "Circle", "Sector", "Ring", "Polygon", "Polyline", "Rect", "Line", "BezierCurve", "Arc", "IncrementalDisplayable", "CompoundPath", "LinearGradient", "RadialGradient", "BoundingRect"], function (t) {
    eS[t] = sx[t];
  });

  var iS = function iS(t) {
    this._axes = {}, this._dimList = [], this.name = t || "";
  };

  iS.prototype = {
    constructor: iS,
    type: "cartesian",
    getAxis: function getAxis(t) {
      return this._axes[t];
    },
    getAxes: function getAxes() {
      return p(this._dimList, vc, this);
    },
    getAxesByScale: function getAxesByScale(t) {
      return t = t.toLowerCase(), v(this.getAxes(), function (e) {
        return e.scale.type === t;
      });
    },
    addAxis: function addAxis(t) {
      var e = t.dim;
      this._axes[e] = t, this._dimList.push(e);
    },
    dataToCoord: function dataToCoord(t) {
      return this._dataCoordConvert(t, "dataToCoord");
    },
    coordToData: function coordToData(t) {
      return this._dataCoordConvert(t, "coordToData");
    },
    _dataCoordConvert: function _dataCoordConvert(t, e) {
      for (var i = this._dimList, n = t instanceof Array ? [] : {}, r = 0; r < i.length; r++) {
        var a = i[r],
            o = this._axes[a];
        n[a] = o[e](t[a]);
      }

      return n;
    }
  }, mc.prototype = {
    constructor: mc,
    type: "cartesian2d",
    dimensions: ["x", "y"],
    getBaseAxis: function getBaseAxis() {
      return this.getAxesByScale("ordinal")[0] || this.getAxesByScale("time")[0] || this.getAxis("x");
    },
    containPoint: function containPoint(t) {
      var e = this.getAxis("x"),
          i = this.getAxis("y");
      return e.contain(e.toLocalCoord(t[0])) && i.contain(i.toLocalCoord(t[1]));
    },
    containData: function containData(t) {
      return this.getAxis("x").containData(t[0]) && this.getAxis("y").containData(t[1]);
    },
    dataToPoint: function dataToPoint(t, e, i) {
      var n = this.getAxis("x"),
          r = this.getAxis("y");
      return i = i || [], i[0] = n.toGlobalCoord(n.dataToCoord(t[0])), i[1] = r.toGlobalCoord(r.dataToCoord(t[1])), i;
    },
    clampData: function clampData(t, e) {
      var i = this.getAxis("x").scale,
          n = this.getAxis("y").scale,
          r = i.getExtent(),
          a = n.getExtent(),
          o = i.parse(t[0]),
          s = n.parse(t[1]);
      return e = e || [], e[0] = Math.min(Math.max(Math.min(r[0], r[1]), o), Math.max(r[0], r[1])), e[1] = Math.min(Math.max(Math.min(a[0], a[1]), s), Math.max(a[0], a[1])), e;
    },
    pointToData: function pointToData(t, e) {
      var i = this.getAxis("x"),
          n = this.getAxis("y");
      return e = e || [], e[0] = i.coordToData(i.toLocalCoord(t[0])), e[1] = n.coordToData(n.toLocalCoord(t[1])), e;
    },
    getOtherAxis: function getOtherAxis(t) {
      return this.getAxis("x" === t.dim ? "y" : "x");
    },
    getArea: function getArea() {
      var t = this.getAxis("x").getGlobalExtent(),
          e = this.getAxis("y").getGlobalExtent(),
          i = Math.min(t[0], t[1]),
          n = Math.min(e[0], e[1]),
          r = Math.max(t[0], t[1]) - i,
          a = Math.max(e[0], e[1]) - n,
          o = new Ci(i, n, r, a);
      return o;
    }
  }, h(mc, iS);

  var nS = function nS(t, e, i, n, r) {
    Qb.call(this, t, e, i), this.type = n || "value", this.position = r || "bottom";
  };

  nS.prototype = {
    constructor: nS,
    index: 0,
    getAxesOnZeroOf: null,
    model: null,
    isHorizontal: function isHorizontal() {
      var t = this.position;
      return "top" === t || "bottom" === t;
    },
    getGlobalExtent: function getGlobalExtent(t) {
      var e = this.getExtent();
      return e[0] = this.toGlobalCoord(e[0]), e[1] = this.toGlobalCoord(e[1]), t && e[0] > e[1] && e.reverse(), e;
    },
    getOtherAxis: function getOtherAxis() {
      this.grid.getOtherAxis();
    },
    pointToData: function pointToData(t, e) {
      return this.coordToData(this.toLocalCoord(t["x" === this.dim ? 0 : 1]), e);
    },
    toLocalCoord: null,
    toGlobalCoord: null
  }, h(nS, Qb);
  var rS = {
    show: !0,
    zlevel: 0,
    z: 0,
    inverse: !1,
    name: "",
    nameLocation: "end",
    nameRotate: null,
    nameTruncate: {
      maxWidth: null,
      ellipsis: "...",
      placeholder: "."
    },
    nameTextStyle: {},
    nameGap: 15,
    silent: !1,
    triggerEvent: !1,
    tooltip: {
      show: !1
    },
    axisPointer: {},
    axisLine: {
      show: !0,
      onZero: !0,
      onZeroAxisIndex: null,
      lineStyle: {
        color: "#333",
        width: 1,
        type: "solid"
      },
      symbol: ["none", "none"],
      symbolSize: [10, 15]
    },
    axisTick: {
      show: !0,
      inside: !1,
      length: 5,
      lineStyle: {
        width: 1
      }
    },
    axisLabel: {
      show: !0,
      inside: !1,
      rotate: 0,
      showMinLabel: null,
      showMaxLabel: null,
      margin: 8,
      fontSize: 12
    },
    splitLine: {
      show: !0,
      lineStyle: {
        color: ["#ccc"],
        width: 1,
        type: "solid"
      }
    },
    splitArea: {
      show: !1,
      areaStyle: {
        color: ["rgba(250,250,250,0.3)", "rgba(200,200,200,0.3)"]
      }
    }
  },
      aS = {};
  aS.categoryAxis = r({
    boundaryGap: !0,
    deduplication: null,
    splitLine: {
      show: !1
    },
    axisTick: {
      alignWithLabel: !1,
      interval: "auto"
    },
    axisLabel: {
      interval: "auto"
    }
  }, rS), aS.valueAxis = r({
    boundaryGap: [0, 0],
    splitNumber: 5,
    minorTick: {
      show: !1,
      splitNumber: 5,
      length: 3,
      lineStyle: {}
    },
    minorSplitLine: {
      show: !1,
      lineStyle: {
        color: "#eee",
        width: 1
      }
    }
  }, rS), aS.timeAxis = s({
    scale: !0,
    min: "dataMin",
    max: "dataMax"
  }, aS.valueAxis), aS.logAxis = s({
    scale: !0,
    logBase: 10
  }, aS.valueAxis);

  var oS = ["value", "category", "time", "log"],
      sS = function sS(t, e, i, n) {
    f(oS, function (o) {
      e.extend({
        type: t + "Axis." + o,
        mergeDefaultAndTheme: function mergeDefaultAndTheme(e, n) {
          var a = this.layoutMode,
              s = a ? Qo(e) : {},
              l = n.getTheme();
          r(e, l.get(o + "Axis")), r(e, this.getDefaultOption()), e.type = i(t, e), a && $o(e, s, a);
        },
        optionUpdated: function optionUpdated() {
          var t = this.option;
          "category" === t.type && (this.__ordinalMeta = ph.createByAxisModel(this));
        },
        getCategories: function getCategories(t) {
          var e = this.option;
          return "category" === e.type ? t ? e.data : this.__ordinalMeta.categories : void 0;
        },
        getOrdinalMeta: function getOrdinalMeta() {
          return this.__ordinalMeta;
        },
        defaultOption: a([{}, aS[o + "Axis"], n], !0)
      });
    }), Lx.registerSubTypeDefaulter(t + "Axis", x(i, t));
  },
      lS = Lx.extend({
    type: "cartesian2dAxis",
    axis: null,
    init: function init() {
      lS.superApply(this, "init", arguments), this.resetRange();
    },
    mergeOption: function mergeOption() {
      lS.superApply(this, "mergeOption", arguments), this.resetRange();
    },
    restoreData: function restoreData() {
      lS.superApply(this, "restoreData", arguments), this.resetRange();
    },
    getCoordSysModel: function getCoordSysModel() {
      return this.ecModel.queryComponents({
        mainType: "grid",
        index: this.option.gridIndex,
        id: this.option.gridId
      })[0];
    }
  });

  r(lS.prototype, Rb);
  var uS = {
    offset: 0
  };
  sS("x", lS, yc, uS), sS("y", lS, yc, uS), Lx.extend({
    type: "grid",
    dependencies: ["xAxis", "yAxis"],
    layoutMode: "box",
    coordinateSystem: null,
    defaultOption: {
      show: !1,
      zlevel: 0,
      z: 0,
      left: "10%",
      top: 60,
      right: "10%",
      bottom: 60,
      containLabel: !1,
      backgroundColor: "rgba(0,0,0,0)",
      borderWidth: 1,
      borderColor: "#ccc"
    }
  });
  var hS = _c.prototype;
  hS.type = "grid", hS.axisPointerEnabled = !0, hS.getRect = function () {
    return this._rect;
  }, hS.update = function (t, e) {
    var i = this._axesMap;
    this._updateScale(t, this.model), f(i.x, function (t) {
      Bh(t.scale, t.model);
    }), f(i.y, function (t) {
      Bh(t.scale, t.model);
    });
    var n = {};
    f(i.x, function (t) {
      wc(i, "y", t, n);
    }), f(i.y, function (t) {
      wc(i, "x", t, n);
    }), this.resize(this.model, e);
  }, hS.resize = function (t, e, i) {
    function n() {
      f(a, function (t) {
        var e = t.isHorizontal(),
            i = e ? [0, r.width] : [0, r.height],
            n = t.inverse ? 1 : 0;
        t.setExtent(i[n], i[1 - n]), Sc(t, e ? r.x : r.y);
      });
    }

    var r = Ko(t.getBoxLayoutParams(), {
      width: e.getWidth(),
      height: e.getHeight()
    });
    this._rect = r;
    var a = this._axesList;
    n(), !i && t.get("containLabel") && (f(a, function (t) {
      if (!t.model.get("axisLabel.inside")) {
        var e = Vh(t);

        if (e) {
          var i = t.isHorizontal() ? "height" : "width",
              n = t.model.get("axisLabel.margin");
          r[i] -= e[i] + n, "top" === t.position ? r.y += e.height + n : "left" === t.position && (r.x += e.width + n);
        }
      }
    }), n());
  }, hS.getAxis = function (t, e) {
    var i = this._axesMap[t];

    if (null != i) {
      if (null == e) for (var n in i) if (i.hasOwnProperty(n)) return i[n];
      return i[e];
    }
  }, hS.getAxes = function () {
    return this._axesList.slice();
  }, hS.getCartesian = function (t, e) {
    if (null != t && null != e) {
      var i = "x" + t + "y" + e;
      return this._coordsMap[i];
    }

    S(t) && (e = t.yAxisIndex, t = t.xAxisIndex);

    for (var n = 0, r = this._coordsList; n < r.length; n++) if (r[n].getAxis("x").index === t || r[n].getAxis("y").index === e) return r[n];
  }, hS.getCartesians = function () {
    return this._coordsList.slice();
  }, hS.convertToPixel = function (t, e, i) {
    var n = this._findConvertTarget(t, e);

    return n.cartesian ? n.cartesian.dataToPoint(i) : n.axis ? n.axis.toGlobalCoord(n.axis.dataToCoord(i)) : null;
  }, hS.convertFromPixel = function (t, e, i) {
    var n = this._findConvertTarget(t, e);

    return n.cartesian ? n.cartesian.pointToData(i) : n.axis ? n.axis.coordToData(n.axis.toLocalCoord(i)) : null;
  }, hS._findConvertTarget = function (t, e) {
    var i,
        n,
        r = e.seriesModel,
        a = e.xAxisModel || r && r.getReferringComponents("xAxis")[0],
        o = e.yAxisModel || r && r.getReferringComponents("yAxis")[0],
        s = e.gridModel,
        l = this._coordsList;
    if (r) i = r.coordinateSystem, u(l, i) < 0 && (i = null);else if (a && o) i = this.getCartesian(a.componentIndex, o.componentIndex);else if (a) n = this.getAxis("x", a.componentIndex);else if (o) n = this.getAxis("y", o.componentIndex);else if (s) {
      var h = s.coordinateSystem;
      h === this && (i = this._coordsList[0]);
    }
    return {
      cartesian: i,
      axis: n
    };
  }, hS.containPoint = function (t) {
    var e = this._coordsList[0];
    return e ? e.containPoint(t) : void 0;
  }, hS._initCartesian = function (t, e) {
    function i(i) {
      return function (o, s) {
        if (xc(o, t, e)) {
          var l = o.get("position");
          "x" === i ? "top" !== l && "bottom" !== l && (l = n.bottom ? "top" : "bottom") : "left" !== l && "right" !== l && (l = n.left ? "right" : "left"), n[l] = !0;
          var u = new nS(i, Eh(o), [0, 0], o.get("type"), l),
              h = "category" === u.type;
          u.onBand = h && o.get("boundaryGap"), u.inverse = o.get("inverse"), o.axis = u, u.model = o, u.grid = this, u.index = s, this._axesList.push(u), r[i][s] = u, a[i]++;
        }
      };
    }

    var n = {
      left: !1,
      right: !1,
      top: !1,
      bottom: !1
    },
        r = {
      x: {},
      y: {}
    },
        a = {
      x: 0,
      y: 0
    };
    return e.eachComponent("xAxis", i("x"), this), e.eachComponent("yAxis", i("y"), this), a.x && a.y ? (this._axesMap = r, void f(r.x, function (e, i) {
      f(r.y, function (n, r) {
        var a = "x" + i + "y" + r,
            o = new mc(a);
        o.grid = this, o.model = t, this._coordsMap[a] = o, this._coordsList.push(o), o.addAxis(e), o.addAxis(n);
      }, this);
    }, this)) : (this._axesMap = {}, void (this._axesList = []));
  }, hS._updateScale = function (t, e) {
    function i(t, e) {
      f(t.mapDimension(e.dim, !0), function (i) {
        e.scale.unionExtentFromData(t, uh(t, i));
      });
    }

    f(this._axesList, function (t) {
      t.scale.setExtent(1 / 0, -1 / 0);
    }), t.eachSeries(function (n) {
      if (Ic(n)) {
        var r = Mc(n, t),
            a = r[0],
            o = r[1];
        if (!xc(a, e, t) || !xc(o, e, t)) return;
        var s = this.getCartesian(a.componentIndex, o.componentIndex),
            l = n.getData(),
            u = s.getAxis("x"),
            h = s.getAxis("y");
        "list" === l.type && (i(l, u, n), i(l, h, n));
      }
    }, this);
  }, hS.getTooltipAxes = function (t) {
    var e = [],
        i = [];
    return f(this.getCartesians(), function (n) {
      var r = null != t && "auto" !== t ? n.getAxis(t) : n.getBaseAxis(),
          a = n.getOtherAxis(r);
      u(e, r) < 0 && e.push(r), u(i, a) < 0 && i.push(a);
    }), {
      baseAxes: e,
      otherAxes: i
    };
  };
  var cS = ["xAxis", "yAxis"];
  _c.create = function (t, e) {
    var i = [];
    return t.eachComponent("grid", function (n, r) {
      var a = new _c(n, t, e);
      a.name = "grid_" + r, a.resize(n, e, !0), n.coordinateSystem = a, i.push(a);
    }), t.eachSeries(function (e) {
      if (Ic(e)) {
        var i = Mc(e, t),
            n = i[0],
            r = i[1],
            a = n.getCoordSysModel(),
            o = a.coordinateSystem;
        e.coordinateSystem = o.getCartesian(n.componentIndex, r.componentIndex);
      }
    }), i;
  }, _c.dimensions = _c.prototype.dimensions = mc.prototype.dimensions, Ss.register("cartesian2d", _c);

  var dS = __.extend({
    type: "series.__base_bar__",
    getInitialData: function getInitialData() {
      return hh(this.getSource(), this, {
        useEncodeDefaulter: !0
      });
    },
    getMarkerPosition: function getMarkerPosition(t) {
      var e = this.coordinateSystem;

      if (e) {
        var i = e.dataToPoint(e.clampData(t)),
            n = this.getData(),
            r = n.getLayout("offset"),
            a = n.getLayout("size"),
            o = e.getBaseAxis().isHorizontal() ? 0 : 1;
        return i[o] += r + a / 2, i;
      }

      return [0 / 0, 0 / 0];
    },
    defaultOption: {
      zlevel: 0,
      z: 2,
      coordinateSystem: "cartesian2d",
      legendHoverLink: !0,
      barMinHeight: 0,
      barMinAngle: 0,
      large: !1,
      largeThreshold: 400,
      progressive: 3e3,
      progressiveChunkMode: "mod",
      itemStyle: {},
      emphasis: {}
    }
  });

  dS.extend({
    type: "series.bar",
    dependencies: ["grid", "polar"],
    brushSelector: "rect",
    getProgressive: function getProgressive() {
      return this.get("large") ? this.get("progressive") : !1;
    },
    getProgressiveThreshold: function getProgressiveThreshold() {
      var t = this.get("progressiveThreshold"),
          e = this.get("largeThreshold");
      return e > t && (t = e), t;
    },
    defaultOption: {
      clip: !0,
      roundCap: !1,
      showBackground: !1,
      backgroundStyle: {
        color: "rgba(180, 180, 180, 0.2)",
        borderColor: null,
        borderWidth: 0,
        borderType: "solid",
        borderRadius: 0,
        shadowBlur: 0,
        shadowColor: null,
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        opacity: 1
      }
    }
  });
  var fS = mm([["fill", "color"], ["stroke", "borderColor"], ["lineWidth", "borderWidth"], ["stroke", "barBorderColor"], ["lineWidth", "barBorderWidth"], ["opacity"], ["shadowBlur"], ["shadowOffsetX"], ["shadowOffsetY"], ["shadowColor"]]),
      pS = {
    getBarItemStyle: function getBarItemStyle(t) {
      var e = fS(this, t);

      if (this.getBorderLineDash) {
        var i = this.getBorderLineDash();
        i && (e.lineDash = i);
      }

      return e;
    }
  },
      gS = ga({
    type: "sausage",
    shape: {
      cx: 0,
      cy: 0,
      r0: 0,
      r: 0,
      startAngle: 0,
      endAngle: 2 * Math.PI,
      clockwise: !0
    },
    buildPath: function buildPath(t, e) {
      var i = e.cx,
          n = e.cy,
          r = Math.max(e.r0 || 0, 0),
          a = Math.max(e.r, 0),
          o = .5 * (a - r),
          s = r + o,
          l = e.startAngle,
          u = e.endAngle,
          h = e.clockwise,
          c = Math.cos(l),
          d = Math.sin(l),
          f = Math.cos(u),
          p = Math.sin(u),
          g = h ? u - l < 2 * Math.PI : l - u < 2 * Math.PI;
      g && (t.moveTo(c * r + i, d * r + n), t.arc(c * s + i, d * s + n, o, -Math.PI + l, l, !h)), t.arc(i, n, a, l, u, !h), t.moveTo(f * a + i, p * a + n), t.arc(f * s + i, p * s + n, o, u - 2 * Math.PI, u - Math.PI, !h), 0 !== r && (t.arc(i, n, r, u, l, h), t.moveTo(c * r + i, p * r + n)), t.closePath();
    }
  }),
      vS = ["itemStyle", "barBorderWidth"],
      mS = [0, 0];
  o(po.prototype, pS), ku({
    type: "bar",
    render: function render(t, e, i) {
      this._updateDrawMode(t);

      var n = t.get("coordinateSystem");
      return ("cartesian2d" === n || "polar" === n) && (this._isLargeDraw ? this._renderLarge(t, e, i) : this._renderNormal(t, e, i)), this.group;
    },
    incrementalPrepareRender: function incrementalPrepareRender(t) {
      this._clear(), this._updateDrawMode(t);
    },
    incrementalRender: function incrementalRender(t, e) {
      this._incrementalRenderLarge(t, e);
    },
    _updateDrawMode: function _updateDrawMode(t) {
      var e = t.pipelineContext.large;
      (null == this._isLargeDraw || e ^ this._isLargeDraw) && (this._isLargeDraw = e, this._clear());
    },
    _renderNormal: function _renderNormal(t) {
      var e,
          i = this.group,
          n = t.getData(),
          r = this._data,
          a = t.coordinateSystem,
          o = a.getBaseAxis();
      "cartesian2d" === a.type ? e = o.isHorizontal() : "polar" === a.type && (e = "angle" === o.dim);
      var s = t.isAnimationEnabled() ? t : null,
          l = t.get("clip", !0),
          u = Oc(a, n);
      i.removeClipPath();
      var h = t.get("roundCap", !0),
          c = t.get("showBackground", !0),
          d = t.getModel("backgroundStyle"),
          f = [],
          p = this._backgroundEls || [];
      n.diff(r).add(function (r) {
        var o = n.getItemModel(r),
            p = bS[a.type](n, r, o);

        if (c) {
          var g = Hc(a, e, p);
          g.useStyle(d.getBarItemStyle()), f[r] = g;
        }

        if (n.hasValue(r)) {
          if (l) {
            var v = _S[a.type](u, p);

            if (v) return void i.remove(m);
          }

          var m = wS[a.type](r, p, e, s, !1, h);
          n.setItemGraphicEl(r, m), i.add(m), Ec(m, n, r, o, p, t, e, "polar" === a.type);
        }
      }).update(function (o, g) {
        var v = n.getItemModel(o),
            m = bS[a.type](n, o, v);

        if (c) {
          var y = p[g];
          y.useStyle(d.getBarItemStyle()), f[o] = y;
          var x = Gc(e, m, a);
          to(y, {
            shape: x
          }, s, o);
        }

        var _ = r.getItemGraphicEl(g);

        if (!n.hasValue(o)) return void i.remove(_);

        if (l) {
          var w = _S[a.type](u, m);

          if (w) return void i.remove(_);
        }

        _ ? to(_, {
          shape: m
        }, s, o) : _ = wS[a.type](o, m, e, s, !0, h), n.setItemGraphicEl(o, _), i.add(_), Ec(_, n, o, v, m, t, e, "polar" === a.type);
      }).remove(function (t) {
        var e = r.getItemGraphicEl(t);
        "cartesian2d" === a.type ? e && Lc(t, s, e) : e && zc(t, s, e);
      }).execute();
      var g = this._backgroundGroup || (this._backgroundGroup = new uv());
      g.removeAll();

      for (var v = 0; v < f.length; ++v) g.add(f[v]);

      i.add(g), this._backgroundEls = f, this._data = n;
    },
    _renderLarge: function _renderLarge(t) {
      this._clear(), Nc(t, this.group);
      var e = t.get("clip", !0) ? Pc(t.coordinateSystem, !1, t) : null;
      e ? this.group.setClipPath(e) : this.group.removeClipPath();
    },
    _incrementalRenderLarge: function _incrementalRenderLarge(t, e) {
      this._removeBackground(), Nc(e, this.group, !0);
    },
    dispose: V,
    remove: function remove(t) {
      this._clear(t);
    },
    _clear: function _clear(t) {
      var e = this.group,
          i = this._data;
      t && t.get("animation") && i && !this._isLargeDraw ? (this._removeBackground(), this._backgroundEls = [], i.eachItemGraphicEl(function (e) {
        "sector" === e.type ? zc(e.dataIndex, t, e) : Lc(e.dataIndex, t, e);
      })) : e.removeAll(), this._data = null;
    },
    _removeBackground: function _removeBackground() {
      this.group.remove(this._backgroundGroup), this._backgroundGroup = null;
    }
  });

  var yS = Math.max,
      xS = Math.min,
      _S = {
    cartesian2d: function cartesian2d(t, e) {
      var i = e.width < 0 ? -1 : 1,
          n = e.height < 0 ? -1 : 1;
      0 > i && (e.x += e.width, e.width = -e.width), 0 > n && (e.y += e.height, e.height = -e.height);
      var r = yS(e.x, t.x),
          a = xS(e.x + e.width, t.x + t.width),
          o = yS(e.y, t.y),
          s = xS(e.y + e.height, t.y + t.height);
      e.x = r, e.y = o, e.width = a - r, e.height = s - o;
      var l = e.width < 0 || e.height < 0;
      return 0 > i && (e.x += e.width, e.width = -e.width), 0 > n && (e.y += e.height, e.height = -e.height), l;
    },
    polar: function polar() {
      return !1;
    }
  },
      wS = {
    cartesian2d: function cartesian2d(t, e, i, n, r) {
      var a = new Ey({
        shape: o({}, e),
        z2: 1
      });

      if (a.name = "item", n) {
        var s = a.shape,
            l = i ? "height" : "width",
            u = {};
        s[l] = 0, u[l] = e[l], sx[r ? "updateProps" : "initProps"](a, {
          shape: u
        }, n, t);
      }

      return a;
    },
    polar: function polar(t, e, i, n, r, a) {
      var o = e.startAngle < e.endAngle,
          l = !i && a ? gS : Ay,
          u = new l({
        shape: s({
          clockwise: o
        }, e),
        z2: 1
      });

      if (u.name = "item", n) {
        var h = u.shape,
            c = i ? "r" : "endAngle",
            d = {};
        h[c] = i ? 0 : e.startAngle, d[c] = e[c], sx[r ? "updateProps" : "initProps"](u, {
          shape: d
        }, n, t);
      }

      return u;
    }
  },
      bS = {
    cartesian2d: function cartesian2d(t, e, i) {
      var n = t.getItemLayout(e),
          r = Rc(i, n),
          a = n.width > 0 ? 1 : -1,
          o = n.height > 0 ? 1 : -1;
      return {
        x: n.x + a * r / 2,
        y: n.y + o * r / 2,
        width: n.width - a * r,
        height: n.height - o * r
      };
    },
    polar: function polar(t, e) {
      var i = t.getItemLayout(e);
      return {
        cx: i.cx,
        cy: i.cy,
        r0: i.r0,
        r: i.r,
        startAngle: i.startAngle,
        endAngle: i.endAngle
      };
    }
  },
      SS = ea.extend({
    type: "largeBar",
    shape: {
      points: []
    },
    buildPath: function buildPath(t, e) {
      for (var i = e.points, n = this.__startPoint, r = this.__baseDimIdx, a = 0; a < i.length; a += 2) n[r] = i[a + r], t.moveTo(n[0], n[1]), t.lineTo(i[a], i[a + 1]);
    }
  }),
      MS = fl(function (t) {
    var e = this,
        i = Fc(e, t.offsetX, t.offsetY);
    e.dataIndex = i >= 0 ? i : null;
  }, 30, !1),
      IS = Math.PI,
      CS = function CS(t, e) {
    this.opt = e, this.axisModel = t, s(e, {
      labelOffset: 0,
      nameDirection: 1,
      tickDirection: 1,
      labelDirection: 1,
      silent: !0
    }), this.group = new uv();
    var i = new uv({
      position: e.position.slice(),
      rotation: e.rotation
    });
    i.updateTransform(), this._transform = i.transform, this._dumbGroup = i;
  };

  CS.prototype = {
    constructor: CS,
    hasBuilder: function hasBuilder(t) {
      return !!TS[t];
    },
    add: function add(t) {
      TS[t].call(this);
    },
    getGroup: function getGroup() {
      return this.group;
    }
  };

  var TS = {
    axisLine: function axisLine() {
      var t = this.opt,
          e = this.axisModel;

      if (e.get("axisLine.show")) {
        var i = this.axisModel.axis.getExtent(),
            n = this._transform,
            r = [i[0], 0],
            a = [i[1], 0];
        n && (ae(r, r, n), ae(a, a, n));
        var s = o({
          lineCap: "round"
        }, e.getModel("axisLine.lineStyle").getLineStyle());
        this.group.add(new Ny({
          anid: "line",
          subPixelOptimize: !0,
          shape: {
            x1: r[0],
            y1: r[1],
            x2: a[0],
            y2: a[1]
          },
          style: s,
          strokeContainThreshold: t.strokeContainThreshold || 5,
          silent: !0,
          z2: 1
        }));
        var l = e.get("axisLine.symbol"),
            u = e.get("axisLine.symbolSize"),
            h = e.get("axisLine.symbolOffset") || 0;

        if ("number" == typeof h && (h = [h, h]), null != l) {
          "string" == typeof l && (l = [l, l]), ("string" == typeof u || "number" == typeof u) && (u = [u, u]);
          var c = u[0],
              d = u[1];
          f([{
            rotate: t.rotation + Math.PI / 2,
            offset: h[0],
            r: 0
          }, {
            rotate: t.rotation - Math.PI / 2,
            offset: h[1],
            r: Math.sqrt((r[0] - a[0]) * (r[0] - a[0]) + (r[1] - a[1]) * (r[1] - a[1]))
          }], function (e, i) {
            if ("none" !== l[i] && null != l[i]) {
              var n = Xh(l[i], -c / 2, -d / 2, c, d, s.stroke, !0),
                  a = e.r + e.offset,
                  o = [r[0] + a * Math.cos(t.rotation), r[1] - a * Math.sin(t.rotation)];
              n.attr({
                rotation: e.rotate,
                position: o,
                silent: !0,
                z2: 11
              }), this.group.add(n);
            }
          }, this);
        }
      }
    },
    axisTickLabel: function axisTickLabel() {
      var t = this.axisModel,
          e = this.opt,
          i = Kc(this, t, e),
          n = Qc(this, t, e);
      Xc(t, n, i), $c(this, t, e);
    },
    axisName: function axisName() {
      var t = this.opt,
          e = this.axisModel,
          i = A(t.axisName, e.get("name"));

      if (i) {
        var n,
            r = e.get("nameLocation"),
            a = t.nameDirection,
            s = e.getModel("nameTextStyle"),
            l = e.get("nameGap") || 0,
            u = this.axisModel.axis.getExtent(),
            h = u[0] > u[1] ? -1 : 1,
            c = ["start" === r ? u[0] - h * l : "end" === r ? u[1] + h * l : (u[0] + u[1]) / 2, jc(r) ? t.labelOffset + a * l : 0],
            d = e.get("nameRotate");
        null != d && (d = d * IS / 180);
        var f;
        jc(r) ? n = DS(t.rotation, null != d ? d : t.rotation, a) : (n = Zc(t, r, d || 0, u), f = t.axisNameAvailableWidth, null != f && (f = Math.abs(f / Math.sin(n.rotation)), !isFinite(f) && (f = null)));
        var p = s.getFont(),
            g = e.get("nameTruncate", !0) || {},
            v = g.ellipsis,
            m = A(t.nameTruncateMaxWidth, g.maxWidth, f),
            y = null != v && null != m ? Ix(i, m, p, v, {
          minChar: 2,
          placeholder: g.placeholder
        }) : i,
            x = e.get("tooltip", !0),
            _ = e.mainType,
            w = {
          componentType: _,
          name: i,
          $vars: ["name"]
        };
        w[_ + "Index"] = e.componentIndex;
        var b = new My({
          anid: "name",
          __fullText: i,
          __truncatedText: y,
          position: c,
          rotation: n.rotation,
          silent: kS(e),
          z2: 1,
          tooltip: x && x.show ? o({
            content: i,
            formatter: function formatter() {
              return i;
            },
            formatterParams: w
          }, x) : null
        });
        Za(b.style, s, {
          text: y,
          textFont: p,
          textFill: s.getTextColor() || e.get("axisLine.lineStyle.color"),
          textAlign: s.get("align") || n.textAlign,
          textVerticalAlign: s.get("verticalAlign") || n.textVerticalAlign
        }), e.get("triggerEvent") && (b.eventData = AS(e), b.eventData.targetType = "axisName", b.eventData.name = i), this._dumbGroup.add(b), b.updateTransform(), this.group.add(b), b.decomposeTransform();
      }
    }
  },
      AS = CS.makeAxisEventDataBase = function (t) {
    var e = {
      componentType: t.mainType,
      componentIndex: t.componentIndex
    };
    return e[t.mainType + "Index"] = t.componentIndex, e;
  },
      DS = CS.innerTextLayout = function (t, e, i) {
    var n,
        r,
        a = Do(e - t);
    return ko(a) ? (r = i > 0 ? "top" : "bottom", n = "center") : ko(a - IS) ? (r = i > 0 ? "bottom" : "top", n = "center") : (r = "middle", n = a > 0 && IS > a ? i > 0 ? "right" : "left" : i > 0 ? "left" : "right"), {
      rotation: a,
      textAlign: n,
      textVerticalAlign: r
    };
  },
      kS = CS.isLabelSilent = function (t) {
    var e = t.get("tooltip");
    return t.get("silent") || !(t.get("triggerEvent") || e && e.show);
  },
      PS = f,
      OS = x,
      LS = Au({
    type: "axis",
    _axisPointer: null,
    axisPointerClass: null,
    render: function render(t, e, i, n) {
      this.axisPointerClass && ad(t), LS.superApply(this, "render", arguments), hd(this, t, e, i, n, !0);
    },
    updateAxisPointer: function updateAxisPointer(t, e, i, n) {
      hd(this, t, e, i, n, !1);
    },
    remove: function remove(t, e) {
      var i = this._axisPointer;
      i && i.remove(e), LS.superApply(this, "remove", arguments);
    },
    dispose: function dispose(t, e) {
      cd(this, e), LS.superApply(this, "dispose", arguments);
    }
  }),
      zS = [];

  LS.registerAxisPointerClass = function (t, e) {
    zS[t] = e;
  }, LS.getAxisPointerClass = function (t) {
    return t && zS[t];
  };
  var BS = ["axisLine", "axisTickLabel", "axisName"],
      ES = ["splitArea", "splitLine", "minorSplitLine"],
      RS = LS.extend({
    type: "cartesianAxis",
    axisPointerClass: "CartesianAxisPointer",
    render: function render(t, e, i, n) {
      this.group.removeAll();
      var r = this._axisGroup;

      if (this._axisGroup = new uv(), this.group.add(this._axisGroup), t.get("show")) {
        var a = t.getCoordSysModel(),
            o = dd(a, t),
            s = new CS(t, o);
        f(BS, s.add, s), this._axisGroup.add(s.getGroup()), f(ES, function (e) {
          t.get(e + ".show") && this["_" + e](t, a);
        }, this), ao(r, this._axisGroup, t), RS.superCall(this, "render", t, e, i, n);
      }
    },
    remove: function remove() {
      pd(this);
    },
    _splitLine: function _splitLine(t, e) {
      var i = t.axis;

      if (!i.scale.isBlank()) {
        var n = t.getModel("splitLine"),
            r = n.getModel("lineStyle"),
            a = r.get("color");
        a = _(a) ? a : [a];

        for (var o = e.coordinateSystem.getRect(), l = i.isHorizontal(), u = 0, h = i.getTicksCoords({
          tickModel: n
        }), c = [], d = [], f = r.getLineStyle(), p = 0; p < h.length; p++) {
          var g = i.toGlobalCoord(h[p].coord);
          l ? (c[0] = g, c[1] = o.y, d[0] = g, d[1] = o.y + o.height) : (c[0] = o.x, c[1] = g, d[0] = o.x + o.width, d[1] = g);
          var v = u++ % a.length,
              m = h[p].tickValue;

          this._axisGroup.add(new Ny({
            anid: null != m ? "line_" + h[p].tickValue : null,
            subPixelOptimize: !0,
            shape: {
              x1: c[0],
              y1: c[1],
              x2: d[0],
              y2: d[1]
            },
            style: s({
              stroke: a[v]
            }, f),
            silent: !0
          }));
        }
      }
    },
    _minorSplitLine: function _minorSplitLine(t, e) {
      var i = t.axis,
          n = t.getModel("minorSplitLine"),
          r = n.getModel("lineStyle"),
          a = e.coordinateSystem.getRect(),
          o = i.isHorizontal(),
          s = i.getMinorTicksCoords();
      if (s.length) for (var l = [], u = [], h = r.getLineStyle(), c = 0; c < s.length; c++) for (var d = 0; d < s[c].length; d++) {
        var f = i.toGlobalCoord(s[c][d].coord);
        o ? (l[0] = f, l[1] = a.y, u[0] = f, u[1] = a.y + a.height) : (l[0] = a.x, l[1] = f, u[0] = a.x + a.width, u[1] = f), this._axisGroup.add(new Ny({
          anid: "minor_line_" + s[c][d].tickValue,
          subPixelOptimize: !0,
          shape: {
            x1: l[0],
            y1: l[1],
            x2: u[0],
            y2: u[1]
          },
          style: h,
          silent: !0
        }));
      }
    },
    _splitArea: function _splitArea(t, e) {
      fd(this, this._axisGroup, t, e);
    }
  });
  RS.extend({
    type: "xAxis"
  }), RS.extend({
    type: "yAxis"
  }), Au({
    type: "grid",
    render: function render(t) {
      this.group.removeAll(), t.get("show") && this.group.add(new Ey({
        shape: t.coordinateSystem.getRect(),
        style: s({
          fill: t.get("backgroundColor")
        }, t.getItemStyle()),
        silent: !0,
        z2: -1
      }));
    }
  }), mu(function (t) {
    t.xAxis && t.yAxis && !t.grid && (t.grid = {});
  }), Su(Mw.VISUAL.LAYOUT, x(Ah, "bar")), Su(Mw.VISUAL.PROGRESSIVE_LAYOUT, mb), Mu({
    seriesType: "bar",
    reset: function reset(t) {
      t.getData().setVisual("legendSymbol", "roundRect");
    }
  }), __.extend({
    type: "series.line",
    dependencies: ["grid", "polar"],
    getInitialData: function getInitialData() {
      return hh(this.getSource(), this, {
        useEncodeDefaulter: !0
      });
    },
    defaultOption: {
      zlevel: 0,
      z: 2,
      coordinateSystem: "cartesian2d",
      legendHoverLink: !0,
      hoverAnimation: !0,
      clip: !0,
      label: {
        position: "top"
      },
      lineStyle: {
        width: 2,
        type: "solid"
      },
      step: !1,
      smooth: !1,
      smoothMonotone: null,
      symbol: "emptyCircle",
      symbolSize: 4,
      symbolRotate: null,
      showSymbol: !0,
      showAllSymbol: "auto",
      connectNulls: !1,
      sampling: "none",
      animationEasing: "linear",
      progressive: 0,
      hoverLayerThreshold: 1 / 0
    }
  });

  var NS = gd.prototype,
      FS = gd.getSymbolSize = function (t, e) {
    var i = t.getItemVisual(e, "symbolSize");
    return i instanceof Array ? i.slice() : [+i, +i];
  };

  NS._createSymbol = function (t, e, i, n, r) {
    this.removeAll();
    var a = e.getItemVisual(i, "color"),
        o = Xh(t, -1, -1, 2, 2, a, r);
    o.attr({
      z2: 100,
      culling: !0,
      scale: vd(n)
    }), o.drift = md, this._symbolType = t, this.add(o);
  }, NS.stopSymbolAnimation = function (t) {
    this.childAt(0).stopAnimation(t);
  }, NS.getSymbolPath = function () {
    return this.childAt(0);
  }, NS.getScale = function () {
    return this.childAt(0).scale;
  }, NS.highlight = function () {
    this.childAt(0).trigger("emphasis");
  }, NS.downplay = function () {
    this.childAt(0).trigger("normal");
  }, NS.setZ = function (t, e) {
    var i = this.childAt(0);
    i.zlevel = t, i.z = e;
  }, NS.setDraggable = function (t) {
    var e = this.childAt(0);
    e.draggable = t, e.cursor = t ? "move" : e.cursor;
  }, NS.updateData = function (t, e, i) {
    this.silent = !1;
    var n = t.getItemVisual(e, "symbol") || "circle",
        r = t.hostModel,
        a = FS(t, e),
        o = n !== this._symbolType;

    if (o) {
      var s = t.getItemVisual(e, "symbolKeepAspect");

      this._createSymbol(n, t, e, a, s);
    } else {
      var l = this.childAt(0);
      l.silent = !1, to(l, {
        scale: vd(a)
      }, r, e);
    }

    if (this._updateCommon(t, e, a, i), o) {
      var l = this.childAt(0),
          u = i && i.fadeIn,
          h = {
        scale: l.scale.slice()
      };
      u && (h.style = {
        opacity: l.style.opacity
      }), l.scale = [0, 0], u && (l.style.opacity = 0), eo(l, h, r, e);
    }

    this._seriesModel = r;
  };
  var VS = ["itemStyle"],
      WS = ["emphasis", "itemStyle"],
      GS = ["label"],
      HS = ["emphasis", "label"];
  NS._updateCommon = function (t, e, i, n) {
    function r(e) {
      return b ? t.getName(e) : Cc(t, e);
    }

    var a = this.childAt(0),
        s = t.hostModel,
        l = t.getItemVisual(e, "color");
    "image" !== a.type ? a.useStyle({
      strokeNoScale: !0
    }) : a.setStyle({
      opacity: null,
      shadowBlur: null,
      shadowOffsetX: null,
      shadowOffsetY: null,
      shadowColor: null
    });
    var u = n && n.itemStyle,
        h = n && n.hoverItemStyle,
        c = n && n.symbolRotate,
        d = n && n.symbolOffset,
        f = n && n.labelModel,
        p = n && n.hoverLabelModel,
        g = n && n.hoverAnimation,
        v = n && n.cursorStyle;

    if (!n || t.hasItemOption) {
      var m = n && n.itemModel ? n.itemModel : t.getItemModel(e);
      u = m.getModel(VS).getItemStyle(["color"]), h = m.getModel(WS).getItemStyle(), c = m.getShallow("symbolRotate"), d = m.getShallow("symbolOffset"), f = m.getModel(GS), p = m.getModel(HS), g = m.getShallow("hoverAnimation"), v = m.getShallow("cursor");
    } else h = o({}, h);

    var y = a.style;
    a.attr("rotation", (c || 0) * Math.PI / 180 || 0), d && a.attr("position", [bo(d[0], i[0]), bo(d[1], i[1])]), v && a.attr("cursor", v), a.setColor(l, n && n.symbolInnerColor), a.setStyle(u);
    var x = t.getItemVisual(e, "opacity");
    null != x && (y.opacity = x);

    var _ = t.getItemVisual(e, "liftZ"),
        w = a.__z2Origin;

    null != _ ? null == w && (a.__z2Origin = a.z2, a.z2 += _) : null != w && (a.z2 = w, a.__z2Origin = null);
    var b = n && n.useNameLabel;
    Ga(y, h, f, p, {
      labelFetcher: s,
      labelDataIndex: e,
      defaultText: r,
      isRectText: !0,
      autoColor: l
    }), a.__symbolOriginalScale = vd(i), a.hoverStyle = h, a.highDownOnUpdate = g && s.isAnimationEnabled() ? yd : null, Na(a);
  }, NS.fadeOut = function (t, e) {
    var i = this.childAt(0);
    this.silent = i.silent = !0, !(e && e.keepLabel) && (i.style.text = null), to(i, {
      style: {
        opacity: 0
      },
      scale: [0, 0]
    }, this._seriesModel, this.dataIndex, t);
  }, h(gd, uv);
  var ZS = xd.prototype;
  ZS.updateData = function (t, e) {
    e = wd(e);
    var i = this.group,
        n = t.hostModel,
        r = this._data,
        a = this._symbolCtor,
        o = bd(t);
    r || i.removeAll(), t.diff(r).add(function (n) {
      var r = t.getItemLayout(n);

      if (_d(t, r, n, e)) {
        var s = new a(t, n, o);
        s.attr("position", r), t.setItemGraphicEl(n, s), i.add(s);
      }
    }).update(function (s, l) {
      var u = r.getItemGraphicEl(l),
          h = t.getItemLayout(s);
      return _d(t, h, s, e) ? (u ? (u.updateData(t, s, o), to(u, {
        position: h
      }, n)) : (u = new a(t, s), u.attr("position", h)), i.add(u), void t.setItemGraphicEl(s, u)) : void i.remove(u);
    }).remove(function (t) {
      var e = r.getItemGraphicEl(t);
      e && e.fadeOut(function () {
        i.remove(e);
      });
    }).execute(), this._data = t;
  }, ZS.isPersistent = function () {
    return !0;
  }, ZS.updateLayout = function () {
    var t = this._data;
    t && t.eachItemGraphicEl(function (e, i) {
      var n = t.getItemLayout(i);
      e.attr("position", n);
    });
  }, ZS.incrementalPrepareUpdate = function (t) {
    this._seriesScope = bd(t), this._data = null, this.group.removeAll();
  }, ZS.incrementalUpdate = function (t, e, i) {
    function n(t) {
      t.isGroup || (t.incremental = t.useHoverLayer = !0);
    }

    i = wd(i);

    for (var r = t.start; r < t.end; r++) {
      var a = e.getItemLayout(r);

      if (_d(e, a, r, i)) {
        var o = new this._symbolCtor(e, r, this._seriesScope);
        o.traverse(n), o.attr("position", a), this.group.add(o), e.setItemGraphicEl(r, o);
      }
    }
  }, ZS.remove = function (t) {
    var e = this.group,
        i = this._data;
    i && t ? i.eachItemGraphicEl(function (t) {
      t.fadeOut(function () {
        e.remove(t);
      });
    }) : e.removeAll();
  };

  var XS = function XS(t, e, i, n, r, a, o, s) {
    for (var l = Cd(t, e), u = [], h = [], c = [], d = [], f = [], p = [], g = [], v = Sd(r, e, o), m = Sd(a, t, s), y = 0; y < l.length; y++) {
      var x = l[y],
          _ = !0;

      switch (x.cmd) {
        case "=":
          var w = t.getItemLayout(x.idx),
              b = e.getItemLayout(x.idx1);
          (isNaN(w[0]) || isNaN(w[1])) && (w = b.slice()), u.push(w), h.push(b), c.push(i[x.idx]), d.push(n[x.idx1]), g.push(e.getRawIndex(x.idx1));
          break;

        case "+":
          var S = x.idx;
          u.push(r.dataToPoint([e.get(v.dataDimsForPoint[0], S), e.get(v.dataDimsForPoint[1], S)])), h.push(e.getItemLayout(S).slice()), c.push(Id(v, r, e, S)), d.push(n[S]), g.push(e.getRawIndex(S));
          break;

        case "-":
          var S = x.idx,
              M = t.getRawIndex(S);
          M !== S ? (u.push(t.getItemLayout(S)), h.push(a.dataToPoint([t.get(m.dataDimsForPoint[0], S), t.get(m.dataDimsForPoint[1], S)])), c.push(i[S]), d.push(Id(m, a, t, S)), g.push(M)) : _ = !1;
      }

      _ && (f.push(x), p.push(p.length));
    }

    p.sort(function (t, e) {
      return g[t] - g[e];
    });

    for (var I = [], C = [], T = [], A = [], D = [], y = 0; y < p.length; y++) {
      var S = p[y];
      I[y] = u[S], C[y] = h[S], T[y] = c[S], A[y] = d[S], D[y] = f[S];
    }

    return {
      current: I,
      next: C,
      stackedOnCurrent: T,
      stackedOnNext: A,
      status: D
    };
  },
      YS = oe,
      US = se,
      jS = Y,
      qS = G,
      KS = [],
      $S = [],
      QS = [],
      JS = ea.extend({
    type: "ec-polyline",
    shape: {
      points: [],
      smooth: 0,
      smoothConstraint: !0,
      smoothMonotone: null,
      connectNulls: !1
    },
    style: {
      fill: null,
      stroke: "#000"
    },
    brush: Ty(ea.prototype.brush),
    buildPath: function buildPath(t, e) {
      var i = e.points,
          n = 0,
          r = i.length,
          a = Pd(i, e.smoothConstraint);

      if (e.connectNulls) {
        for (; r > 0 && Td(i[r - 1]); r--);

        for (; r > n && Td(i[n]); n++);
      }

      for (; r > n;) n += Ad(t, i, n, r, r, 1, a.min, a.max, e.smooth, e.smoothMonotone, e.connectNulls) + 1;
    }
  }),
      tM = ea.extend({
    type: "ec-polygon",
    shape: {
      points: [],
      stackedOnPoints: [],
      smooth: 0,
      stackedOnSmooth: 0,
      smoothConstraint: !0,
      smoothMonotone: null,
      connectNulls: !1
    },
    brush: Ty(ea.prototype.brush),
    buildPath: function buildPath(t, e) {
      var i = e.points,
          n = e.stackedOnPoints,
          r = 0,
          a = i.length,
          o = e.smoothMonotone,
          s = Pd(i, e.smoothConstraint),
          l = Pd(n, e.smoothConstraint);

      if (e.connectNulls) {
        for (; a > 0 && Td(i[a - 1]); a--);

        for (; a > r && Td(i[r]); r++);
      }

      for (; a > r;) {
        var u = Ad(t, i, r, a, a, 1, s.min, s.max, e.smooth, o, e.connectNulls);
        Ad(t, n, r + u - 1, u, a, -1, l.min, l.max, e.stackedOnSmooth, o, e.connectNulls), r += u + 1, t.closePath();
      }
    }
  });

  ll.extend({
    type: "line",
    init: function init() {
      var t = new uv(),
          e = new xd();
      this.group.add(e.group), this._symbolDraw = e, this._lineGroup = t;
    },
    render: function render(t, e, i) {
      var n = t.coordinateSystem,
          r = this.group,
          a = t.getData(),
          o = t.getModel("lineStyle"),
          l = t.getModel("areaStyle"),
          u = a.mapArray(a.getItemLayout),
          h = "polar" === n.type,
          c = this._coordSys,
          d = this._symbolDraw,
          f = this._polyline,
          p = this._polygon,
          g = this._lineGroup,
          v = t.get("animation"),
          m = !l.isEmpty(),
          y = l.get("origin"),
          x = Sd(n, a, y),
          _ = zd(n, a, x),
          w = t.get("showSymbol"),
          b = w && !h && Rd(t, a, n),
          S = this._data;

      S && S.eachItemGraphicEl(function (t, e) {
        t.__temp && (r.remove(t), S.setItemGraphicEl(e, null));
      }), w || d.remove(), r.add(g);
      var M,
          I = !h && t.get("step");
      n && n.getArea && t.get("clip", !0) && (M = n.getArea(), null != M.width ? (M.x -= .1, M.y -= .1, M.width += .2, M.height += .2) : M.r0 && (M.r0 -= .5, M.r1 += .5)), this._clipShapeForSymbol = M, f && c.type === n.type && I === this._step ? (m && !p ? p = this._newPolygon(u, _, n, v) : p && !m && (g.remove(p), p = this._polygon = null), g.setClipPath(Fd(n, !1, t)), w && d.updateData(a, {
        isIgnore: b,
        clipShape: M
      }), a.eachItemGraphicEl(function (t) {
        t.stopAnimation(!0);
      }), Od(this._stackedOnPoints, _) && Od(this._points, u) || (v ? this._updateAnimation(a, _, n, i, I, y) : (I && (u = Bd(u, n, I), _ = Bd(_, n, I)), f.setShape({
        points: u
      }), p && p.setShape({
        points: u,
        stackedOnPoints: _
      })))) : (w && d.updateData(a, {
        isIgnore: b,
        clipShape: M
      }), I && (u = Bd(u, n, I), _ = Bd(_, n, I)), f = this._newPolyline(u, n, v), m && (p = this._newPolygon(u, _, n, v)), g.setClipPath(Fd(n, !0, t)));
      var C = Ed(a, n) || a.getVisual("color");
      f.useStyle(s(o.getLineStyle(), {
        fill: "none",
        stroke: C,
        lineJoin: "bevel"
      }));
      var T = t.get("smooth");

      if (T = Ld(t.get("smooth")), f.setShape({
        smooth: T,
        smoothMonotone: t.get("smoothMonotone"),
        connectNulls: t.get("connectNulls")
      }), p) {
        var A = a.getCalculationInfo("stackedOnSeries"),
            D = 0;
        p.useStyle(s(l.getAreaStyle(), {
          fill: C,
          opacity: .7,
          lineJoin: "bevel"
        })), A && (D = Ld(A.get("smooth"))), p.setShape({
          smooth: T,
          stackedOnSmooth: D,
          smoothMonotone: t.get("smoothMonotone"),
          connectNulls: t.get("connectNulls")
        });
      }

      this._data = a, this._coordSys = n, this._stackedOnPoints = _, this._points = u, this._step = I, this._valueOrigin = y;
    },
    dispose: function dispose() {},
    highlight: function highlight(t, e, i, n) {
      var r = t.getData(),
          a = lr(r, n);

      if (!(a instanceof Array) && null != a && a >= 0) {
        var o = r.getItemGraphicEl(a);

        if (!o) {
          var s = r.getItemLayout(a);
          if (!s) return;
          if (this._clipShapeForSymbol && !this._clipShapeForSymbol.contain(s[0], s[1])) return;
          o = new gd(r, a), o.position = s, o.setZ(t.get("zlevel"), t.get("z")), o.ignore = isNaN(s[0]) || isNaN(s[1]), o.__temp = !0, r.setItemGraphicEl(a, o), o.stopSymbolAnimation(!0), this.group.add(o);
        }

        o.highlight();
      } else ll.prototype.highlight.call(this, t, e, i, n);
    },
    downplay: function downplay(t, e, i, n) {
      var r = t.getData(),
          a = lr(r, n);

      if (null != a && a >= 0) {
        var o = r.getItemGraphicEl(a);
        o && (o.__temp ? (r.setItemGraphicEl(a, null), this.group.remove(o)) : o.downplay());
      } else ll.prototype.downplay.call(this, t, e, i, n);
    },
    _newPolyline: function _newPolyline(t) {
      var e = this._polyline;
      return e && this._lineGroup.remove(e), e = new JS({
        shape: {
          points: t
        },
        silent: !0,
        z2: 10
      }), this._lineGroup.add(e), this._polyline = e, e;
    },
    _newPolygon: function _newPolygon(t, e) {
      var i = this._polygon;
      return i && this._lineGroup.remove(i), i = new tM({
        shape: {
          points: t,
          stackedOnPoints: e
        },
        silent: !0
      }), this._lineGroup.add(i), this._polygon = i, i;
    },
    _updateAnimation: function _updateAnimation(t, e, i, n, r, a) {
      var o = this._polyline,
          s = this._polygon,
          l = t.hostModel,
          u = XS(this._data, t, this._stackedOnPoints, e, this._coordSys, i, this._valueOrigin, a),
          h = u.current,
          c = u.stackedOnCurrent,
          d = u.next,
          f = u.stackedOnNext;
      r && (h = Bd(u.current, i, r), c = Bd(u.stackedOnCurrent, i, r), d = Bd(u.next, i, r), f = Bd(u.stackedOnNext, i, r)), o.shape.__points = u.current, o.shape.points = h, to(o, {
        shape: {
          points: d
        }
      }, l), s && (s.setShape({
        points: h,
        stackedOnPoints: c
      }), to(s, {
        shape: {
          points: d,
          stackedOnPoints: f
        }
      }, l));

      for (var p = [], g = u.status, v = 0; v < g.length; v++) {
        var m = g[v].cmd;

        if ("=" === m) {
          var y = t.getItemGraphicEl(g[v].idx1);
          y && p.push({
            el: y,
            ptIdx: v
          });
        }
      }

      o.animators && o.animators.length && o.animators[0].during(function () {
        for (var t = 0; t < p.length; t++) {
          var e = p[t].el;
          e.attr("position", o.shape.__points[p[t].ptIdx]);
        }
      });
    },
    remove: function remove() {
      var t = this.group,
          e = this._data;
      this._lineGroup.removeAll(), this._symbolDraw.remove(!0), e && e.eachItemGraphicEl(function (i, n) {
        i.__temp && (t.remove(i), e.setItemGraphicEl(n, null));
      }), this._polyline = this._polygon = this._coordSys = this._points = this._stackedOnPoints = this._data = null;
    }
  });

  var eM = function eM(t, e, i) {
    return {
      seriesType: t,
      performRawSeries: !0,
      reset: function reset(t, n) {
        function r(e, i) {
          if (c) {
            var n = t.getRawValue(i),
                r = t.getDataParams(i);
            u && e.setItemVisual(i, "symbol", o(n, r)), h && e.setItemVisual(i, "symbolSize", s(n, r));
          }

          if (e.hasItemOption) {
            var a = e.getItemModel(i),
                l = a.getShallow("symbol", !0),
                d = a.getShallow("symbolSize", !0),
                f = a.getShallow("symbolKeepAspect", !0);
            null != l && e.setItemVisual(i, "symbol", l), null != d && e.setItemVisual(i, "symbolSize", d), null != f && e.setItemVisual(i, "symbolKeepAspect", f);
          }
        }

        var a = t.getData(),
            o = t.get("symbol"),
            s = t.get("symbolSize"),
            l = t.get("symbolKeepAspect"),
            u = w(o),
            h = w(s),
            c = u || h,
            d = !u && o ? o : e,
            f = h ? null : s;
        return a.setVisual({
          legendSymbol: i || d,
          symbol: d,
          symbolSize: f,
          symbolKeepAspect: l
        }), n.isSeriesFiltered(t) ? void 0 : {
          dataEach: a.hasItemOption || c ? r : null
        };
      }
    };
  },
      iM = function iM(t) {
    return {
      seriesType: t,
      plan: S_(),
      reset: function reset(t) {
        function e(t, e) {
          for (var i = t.end - t.start, r = a && new Float32Array(i * s), l = t.start, u = 0, h = [], c = []; l < t.end; l++) {
            var d;

            if (1 === s) {
              var f = e.get(o[0], l);
              d = !isNaN(f) && n.dataToPoint(f, null, c);
            } else {
              var f = h[0] = e.get(o[0], l),
                  p = h[1] = e.get(o[1], l);
              d = !isNaN(f) && !isNaN(p) && n.dataToPoint(h, null, c);
            }

            a ? (r[u++] = d ? d[0] : 0 / 0, r[u++] = d ? d[1] : 0 / 0) : e.setItemLayout(l, d && d.slice() || [0 / 0, 0 / 0]);
          }

          a && e.setLayout("symbolPoints", r);
        }

        var i = t.getData(),
            n = t.coordinateSystem,
            r = t.pipelineContext,
            a = r.large;

        if (n) {
          var o = p(n.dimensions, function (t) {
            return i.mapDimension(t);
          }).slice(0, 2),
              s = o.length,
              l = i.getCalculationInfo("stackResultDimension");
          return lh(i, o[0]) && (o[0] = l), lh(i, o[1]) && (o[1] = l), s && {
            progress: e
          };
        }
      }
    };
  },
      nM = {
    average: function average(t) {
      for (var e = 0, i = 0, n = 0; n < t.length; n++) isNaN(t[n]) || (e += t[n], i++);

      return 0 === i ? 0 / 0 : e / i;
    },
    sum: function sum(t) {
      for (var e = 0, i = 0; i < t.length; i++) e += t[i] || 0;

      return e;
    },
    max: function max(t) {
      for (var e = -1 / 0, i = 0; i < t.length; i++) t[i] > e && (e = t[i]);

      return isFinite(e) ? e : 0 / 0;
    },
    min: function min(t) {
      for (var e = 1 / 0, i = 0; i < t.length; i++) t[i] < e && (e = t[i]);

      return isFinite(e) ? e : 0 / 0;
    },
    nearest: function nearest(t) {
      return t[0];
    }
  },
      rM = function rM(t) {
    return Math.round(t.length / 2);
  },
      aM = function aM(t) {
    return {
      seriesType: t,
      modifyOutputEnd: !0,
      reset: function reset(t) {
        var e = t.getData(),
            i = t.get("sampling"),
            n = t.coordinateSystem;

        if ("cartesian2d" === n.type && i) {
          var r = n.getBaseAxis(),
              a = n.getOtherAxis(r),
              o = r.getExtent(),
              s = o[1] - o[0],
              l = Math.round(e.count() / s);

          if (l > 1) {
            var u;
            "string" == typeof i ? u = nM[i] : "function" == typeof i && (u = i), u && t.setData(e.downSample(e.mapDimension(a.dim), 1 / l, u, rM));
          }
        }
      }
    };
  };

  Mu(eM("line", "circle", "line")), Su(iM("line")), yu(Mw.PROCESSOR.STATISTIC, aM("line")), Tu({
    type: "title",
    layoutMode: {
      type: "box",
      ignoreSize: !0
    },
    defaultOption: {
      zlevel: 0,
      z: 6,
      show: !0,
      text: "",
      target: "blank",
      subtext: "",
      subtarget: "blank",
      left: 0,
      top: 0,
      backgroundColor: "rgba(0,0,0,0)",
      borderColor: "#ccc",
      borderWidth: 0,
      padding: 5,
      itemGap: 10,
      textStyle: {
        fontSize: 18,
        fontWeight: "bolder",
        color: "#333"
      },
      subtextStyle: {
        color: "#aaa"
      }
    }
  }), Au({
    type: "title",
    render: function render(t, e, i) {
      if (this.group.removeAll(), t.get("show")) {
        var n = this.group,
            r = t.getModel("textStyle"),
            a = t.getModel("subtextStyle"),
            o = t.get("textAlign"),
            s = D(t.get("textBaseline"), t.get("textVerticalAlign")),
            l = new My({
          style: Za({}, r, {
            text: t.get("text"),
            textFill: r.getTextColor()
          }, {
            disableBox: !0
          }),
          z2: 10
        }),
            u = l.getBoundingRect(),
            h = t.get("subtext"),
            c = new My({
          style: Za({}, a, {
            text: h,
            textFill: a.getTextColor(),
            y: u.height + t.get("itemGap"),
            textVerticalAlign: "top"
          }, {
            disableBox: !0
          }),
          z2: 10
        }),
            d = t.get("link"),
            f = t.get("sublink"),
            p = t.get("triggerEvent", !0);
        l.silent = !d && !p, c.silent = !f && !p, d && l.on("click", function () {
          window.open(d, "_" + t.get("target"));
        }), f && c.on("click", function () {
          window.open(f, "_" + t.get("subtarget"));
        }), l.eventData = c.eventData = p ? {
          componentType: "title",
          componentIndex: t.componentIndex
        } : null, n.add(l), h && n.add(c);
        var g = n.getBoundingRect(),
            v = t.getBoxLayoutParams();
        v.width = g.width, v.height = g.height;
        var m = Ko(v, {
          width: i.getWidth(),
          height: i.getHeight()
        }, t.get("padding"));
        o || (o = t.get("left") || t.get("right"), "middle" === o && (o = "center"), "right" === o ? m.x += m.width : "center" === o && (m.x += m.width / 2)), s || (s = t.get("top") || t.get("bottom"), "center" === s && (s = "middle"), "bottom" === s ? m.y += m.height : "middle" === s && (m.y += m.height / 2), s = s || "top"), n.attr("position", [m.x, m.y]);
        var y = {
          textAlign: o,
          textVerticalAlign: s
        };
        l.setStyle(y), c.setStyle(y), g = n.getBoundingRect();

        var x = m.margin,
            _ = t.getItemStyle(["color", "opacity"]);

        _.fill = t.get("backgroundColor");
        var w = new Ey({
          shape: {
            x: g.x - x[3],
            y: g.y - x[0],
            width: g.width + x[1] + x[3],
            height: g.height + x[0] + x[2],
            r: t.get("borderRadius")
          },
          style: _,
          subPixelOptimize: !0,
          silent: !0
        });
        n.add(w);
      }
    }
  });
  var oM = O_.legend.selector,
      sM = {
    all: {
      type: "all",
      title: n(oM.all)
    },
    inverse: {
      type: "inverse",
      title: n(oM.inverse)
    }
  },
      lM = Tu({
    type: "legend.plain",
    dependencies: ["series"],
    layoutMode: {
      type: "box",
      ignoreSize: !0
    },
    init: function init(t, e, i) {
      this.mergeDefaultAndTheme(t, i), t.selected = t.selected || {}, this._updateSelector(t);
    },
    mergeOption: function mergeOption(t) {
      lM.superCall(this, "mergeOption", t), this._updateSelector(t);
    },
    _updateSelector: function _updateSelector(t) {
      var e = t.selector;
      e === !0 && (e = t.selector = ["all", "inverse"]), _(e) && f(e, function (t, i) {
        b(t) && (t = {
          type: t
        }), e[i] = r(t, sM[t.type]);
      });
    },
    optionUpdated: function optionUpdated() {
      this._updateData(this.ecModel);

      var t = this._data;

      if (t[0] && "single" === this.get("selectedMode")) {
        for (var e = !1, i = 0; i < t.length; i++) {
          var n = t[i].get("name");

          if (this.isSelected(n)) {
            this.select(n), e = !0;
            break;
          }
        }

        !e && this.select(t[0].get("name"));
      }
    },
    _updateData: function _updateData(t) {
      var e = [],
          i = [];
      t.eachRawSeries(function (n) {
        var r = n.name;
        i.push(r);
        var a;

        if (n.legendVisualProvider) {
          var o = n.legendVisualProvider,
              s = o.getAllNames();
          t.isSeriesFiltered(n) || (i = i.concat(s)), s.length ? e = e.concat(s) : a = !0;
        } else a = !0;

        a && or(n) && e.push(n.name);
      }), this._availableNames = i;
      var n = this.get("data") || e,
          r = p(n, function (t) {
        return ("string" == typeof t || "number" == typeof t) && (t = {
          name: t
        }), new po(t, this, this.ecModel);
      }, this);
      this._data = r;
    },
    getData: function getData() {
      return this._data;
    },
    select: function select(t) {
      var e = this.option.selected,
          i = this.get("selectedMode");

      if ("single" === i) {
        var n = this._data;
        f(n, function (t) {
          e[t.get("name")] = !1;
        });
      }

      e[t] = !0;
    },
    unSelect: function unSelect(t) {
      "single" !== this.get("selectedMode") && (this.option.selected[t] = !1);
    },
    toggleSelected: function toggleSelected(t) {
      var e = this.option.selected;
      e.hasOwnProperty(t) || (e[t] = !0), this[e[t] ? "unSelect" : "select"](t);
    },
    allSelect: function allSelect() {
      var t = this._data,
          e = this.option.selected;
      f(t, function (t) {
        e[t.get("name", !0)] = !0;
      });
    },
    inverseSelect: function inverseSelect() {
      var t = this._data,
          e = this.option.selected;
      f(t, function (t) {
        var i = t.get("name", !0);
        e.hasOwnProperty(i) || (e[i] = !0), e[i] = !e[i];
      });
    },
    isSelected: function isSelected(t) {
      var e = this.option.selected;
      return !(e.hasOwnProperty(t) && !e[t]) && u(this._availableNames, t) >= 0;
    },
    getOrient: function getOrient() {
      return "vertical" === this.get("orient") ? {
        index: 1,
        name: "vertical"
      } : {
        index: 0,
        name: "horizontal"
      };
    },
    defaultOption: {
      zlevel: 0,
      z: 4,
      show: !0,
      orient: "horizontal",
      left: "center",
      top: 0,
      align: "auto",
      backgroundColor: "rgba(0,0,0,0)",
      borderColor: "#ccc",
      borderRadius: 0,
      borderWidth: 0,
      padding: 5,
      itemGap: 10,
      itemWidth: 25,
      itemHeight: 14,
      inactiveColor: "#ccc",
      inactiveBorderColor: "#ccc",
      itemStyle: {
        borderWidth: 0
      },
      textStyle: {
        color: "#333"
      },
      selectedMode: !0,
      selector: !1,
      selectorLabel: {
        show: !0,
        borderRadius: 10,
        padding: [3, 5, 3, 5],
        fontSize: 12,
        fontFamily: " sans-serif",
        color: "#666",
        borderWidth: 1,
        borderColor: "#666"
      },
      emphasis: {
        selectorLabel: {
          show: !0,
          color: "#eee",
          backgroundColor: "#666"
        }
      },
      selectorPosition: "auto",
      selectorItemGap: 7,
      selectorButtonGap: 10,
      tooltip: {
        show: !1
      }
    }
  });
  _u("legendToggleSelect", "legendselectchanged", x(Vd, "toggleSelected")), _u("legendAllSelect", "legendselectall", x(Vd, "allSelect")), _u("legendInverseSelect", "legendinverseselect", x(Vd, "inverseSelect")), _u("legendSelect", "legendselected", x(Vd, "select")), _u("legendUnSelect", "legendunselected", x(Vd, "unSelect"));

  var uM = x,
      hM = f,
      cM = uv,
      dM = Au({
    type: "legend.plain",
    newlineDisabled: !1,
    init: function init() {
      this.group.add(this._contentGroup = new cM()), this._backgroundEl, this.group.add(this._selectorGroup = new cM()), this._isFirstRender = !0;
    },
    getContentGroup: function getContentGroup() {
      return this._contentGroup;
    },
    getSelectorGroup: function getSelectorGroup() {
      return this._selectorGroup;
    },
    render: function render(t, e, i) {
      var n = this._isFirstRender;

      if (this._isFirstRender = !1, this.resetInner(), t.get("show", !0)) {
        var r = t.get("align"),
            a = t.get("orient");
        r && "auto" !== r || (r = "right" === t.get("left") && "vertical" === a ? "right" : "left");
        var o = t.get("selector", !0),
            l = t.get("selectorPosition", !0);
        !o || l && "auto" !== l || (l = "horizontal" === a ? "end" : "start"), this.renderInner(r, t, e, i, o, a, l);
        var u = t.getBoxLayoutParams(),
            h = {
          width: i.getWidth(),
          height: i.getHeight()
        },
            c = t.get("padding"),
            d = Ko(u, h, c),
            f = this.layoutInner(t, r, d, n, o, l),
            p = Ko(s({
          width: f.width,
          height: f.height
        }, u), h, c);
        this.group.attr("position", [p.x - f.x, p.y - f.y]), this.group.add(this._backgroundEl = Wd(f, t));
      }
    },
    resetInner: function resetInner() {
      this.getContentGroup().removeAll(), this._backgroundEl && this.group.remove(this._backgroundEl), this.getSelectorGroup().removeAll();
    },
    renderInner: function renderInner(t, e, i, n, r, a, o) {
      var s = this.getContentGroup(),
          l = N(),
          u = e.get("selectedMode"),
          h = [];
      i.eachRawSeries(function (t) {
        !t.get("legendHoverLink") && h.push(t.id);
      }), hM(e.getData(), function (r, a) {
        var o = r.get("name");
        if (!this.newlineDisabled && ("" === o || "\n" === o)) return void s.add(new cM({
          newline: !0
        }));
        var c = i.getSeriesByName(o)[0];
        if (!l.get(o)) if (c) {
          var d = c.getData(),
              f = d.getVisual("color"),
              p = d.getVisual("borderColor");
          "function" == typeof f && (f = f(c.getDataParams(0))), "function" == typeof p && (p = p(c.getDataParams(0)));

          var g = d.getVisual("legendSymbol") || "roundRect",
              v = d.getVisual("symbol"),
              m = this._createItem(o, a, r, e, g, v, t, f, p, u);

          m.on("click", uM(Hd, o, null, n, h)).on("mouseover", uM(Zd, c.name, null, n, h)).on("mouseout", uM(Xd, c.name, null, n, h)), l.set(o, !0);
        } else i.eachRawSeries(function (i) {
          if (!l.get(o) && i.legendVisualProvider) {
            var s = i.legendVisualProvider;
            if (!s.containName(o)) return;

            var c = s.indexOfName(o),
                d = s.getItemVisual(c, "color"),
                f = s.getItemVisual(c, "borderColor"),
                p = "roundRect",
                g = this._createItem(o, a, r, e, p, null, t, d, f, u);

            g.on("click", uM(Hd, null, o, n, h)).on("mouseover", uM(Zd, null, o, n, h)).on("mouseout", uM(Xd, null, o, n, h)), l.set(o, !0);
          }
        }, this);
      }, this), r && this._createSelector(r, e, n, a, o);
    },
    _createSelector: function _createSelector(t, e, i) {
      function n(t) {
        var n = t.type,
            a = new My({
          style: {
            x: 0,
            y: 0,
            align: "center",
            verticalAlign: "middle"
          },
          onclick: function onclick() {
            i.dispatchAction({
              type: "all" === n ? "legendAllSelect" : "legendInverseSelect"
            });
          }
        });
        r.add(a);
        var o = e.getModel("selectorLabel"),
            s = e.getModel("emphasis.selectorLabel");
        Ga(a.style, a.hoverStyle = {}, o, s, {
          defaultText: t.title,
          isRectText: !1
        }), Na(a);
      }

      var r = this.getSelectorGroup();
      hM(t, function (t) {
        n(t);
      });
    },
    _createItem: function _createItem(t, e, i, n, r, a, s, l, u, h) {
      var c = n.get("itemWidth"),
          d = n.get("itemHeight"),
          f = n.get("inactiveColor"),
          p = n.get("inactiveBorderColor"),
          g = n.get("symbolKeepAspect"),
          v = n.getModel("itemStyle"),
          m = n.isSelected(t),
          y = new cM(),
          x = i.getModel("textStyle"),
          _ = i.get("icon"),
          w = i.getModel("tooltip"),
          b = w.parentModel;

      r = _ || r;
      var S = Xh(r, 0, 0, c, d, m ? l : f, null == g ? !0 : g);

      if (y.add(Gd(S, r, v, u, p, m)), !_ && a && (a !== r || "none" === a)) {
        var M = .8 * d;
        "none" === a && (a = "circle");
        var I = Xh(a, (c - M) / 2, (d - M) / 2, M, M, m ? l : f, null == g ? !0 : g);
        y.add(Gd(I, a, v, u, p, m));
      }

      var C = "left" === s ? c + 5 : -5,
          T = s,
          A = n.get("formatter"),
          D = t;
      "string" == typeof A && A ? D = A.replace("{name}", null != t ? t : "") : "function" == typeof A && (D = A(t)), y.add(new My({
        style: Za({}, x, {
          text: D,
          x: C,
          y: d / 2,
          textFill: m ? x.getTextColor() : f,
          textAlign: T,
          textVerticalAlign: "middle"
        })
      }));
      var k = new Ey({
        shape: y.getBoundingRect(),
        invisible: !0,
        tooltip: w.get("show") ? o({
          content: t,
          formatter: b.get("formatter", !0) || function () {
            return t;
          },
          formatterParams: {
            componentType: "legend",
            legendIndex: n.componentIndex,
            name: t,
            $vars: ["name"]
          }
        }, w.option) : null
      });
      return y.add(k), y.eachChild(function (t) {
        t.silent = !0;
      }), k.silent = !h, this.getContentGroup().add(y), Na(y), y.__legendDataIndex = e, y;
    },
    layoutInner: function layoutInner(t, e, i, n, r, a) {
      var o = this.getContentGroup(),
          s = this.getSelectorGroup();
      kx(t.get("orient"), o, t.get("itemGap"), i.width, i.height);
      var l = o.getBoundingRect(),
          u = [-l.x, -l.y];

      if (r) {
        kx("horizontal", s, t.get("selectorItemGap", !0));
        var h = s.getBoundingRect(),
            c = [-h.x, -h.y],
            d = t.get("selectorButtonGap", !0),
            f = t.getOrient().index,
            p = 0 === f ? "width" : "height",
            g = 0 === f ? "height" : "width",
            v = 0 === f ? "y" : "x";
        "end" === a ? c[f] += l[p] + d : u[f] += h[p] + d, c[1 - f] += l[g] / 2 - h[g] / 2, s.attr("position", c), o.attr("position", u);
        var m = {
          x: 0,
          y: 0
        };
        return m[p] = l[p] + d + h[p], m[g] = Math.max(l[g], h[g]), m[v] = Math.min(0, h[v] + c[1 - f]), m;
      }

      return o.attr("position", u), this.group.getBoundingRect();
    },
    remove: function remove() {
      this.getContentGroup().removeAll(), this._isFirstRender = !0;
    }
  }),
      fM = function fM(t) {
    var e = t.findComponents({
      mainType: "legend"
    });
    e && e.length && t.filterSeries(function (t) {
      for (var i = 0; i < e.length; i++) if (!e[i].isSelected(t.name)) return !1;

      return !0;
    });
  };

  yu(Mw.PROCESSOR.SERIES_FILTER, fM), Lx.registerSubTypeDefaulter("legend", function () {
    return "plain";
  });
  var pM = lM.extend({
    type: "legend.scroll",
    setScrollDataIndex: function setScrollDataIndex(t) {
      this.option.scrollDataIndex = t;
    },
    defaultOption: {
      scrollDataIndex: 0,
      pageButtonItemGap: 5,
      pageButtonGap: null,
      pageButtonPosition: "end",
      pageFormatter: "{current}/{total}",
      pageIcons: {
        horizontal: ["M0,0L12,-10L12,10z", "M0,0L-12,-10L-12,10z"],
        vertical: ["M0,0L20,0L10,-20z", "M0,0L20,0L10,20z"]
      },
      pageIconColor: "#2f4554",
      pageIconInactiveColor: "#aaa",
      pageIconSize: 15,
      pageTextStyle: {
        color: "#333"
      },
      animationDurationUpdate: 800
    },
    init: function init(t, e, i, n) {
      var r = Qo(t);
      pM.superCall(this, "init", t, e, i, n), Yd(this, t, r);
    },
    mergeOption: function mergeOption(t, e) {
      pM.superCall(this, "mergeOption", t, e), Yd(this, this.option, t);
    }
  }),
      gM = uv,
      vM = ["width", "height"],
      mM = ["x", "y"],
      yM = dM.extend({
    type: "legend.scroll",
    newlineDisabled: !0,
    init: function init() {
      yM.superCall(this, "init"), this._currentIndex = 0, this.group.add(this._containerGroup = new gM()), this._containerGroup.add(this.getContentGroup()), this.group.add(this._controllerGroup = new gM()), this._showController;
    },
    resetInner: function resetInner() {
      yM.superCall(this, "resetInner"), this._controllerGroup.removeAll(), this._containerGroup.removeClipPath(), this._containerGroup.__rectSize = null;
    },
    renderInner: function renderInner(t, e, i, n, r, a, o) {
      function s(t, i) {
        var r = t + "DataIndex",
            a = lo(e.get("pageIcons", !0)[e.getOrient().name][i], {
          onclick: y(l._pageGo, l, r, e, n)
        }, {
          x: -h[0] / 2,
          y: -h[1] / 2,
          width: h[0],
          height: h[1]
        });
        a.name = t, u.add(a);
      }

      var l = this;
      yM.superCall(this, "renderInner", t, e, i, n, r, a, o);
      var u = this._controllerGroup,
          h = e.get("pageIconSize", !0);
      _(h) || (h = [h, h]), s("pagePrev", 0);
      var c = e.getModel("pageTextStyle");
      u.add(new My({
        name: "pageText",
        style: {
          textFill: c.getTextColor(),
          font: c.getFont(),
          textVerticalAlign: "middle",
          textAlign: "center"
        },
        silent: !0
      })), s("pageNext", 1);
    },
    layoutInner: function layoutInner(t, e, i, r, a, o) {
      var s = this.getSelectorGroup(),
          l = t.getOrient().index,
          u = vM[l],
          h = mM[l],
          c = vM[1 - l],
          d = mM[1 - l];
      a && kx("horizontal", s, t.get("selectorItemGap", !0));
      var f = t.get("selectorButtonGap", !0),
          p = s.getBoundingRect(),
          g = [-p.x, -p.y],
          v = n(i);
      a && (v[u] = i[u] - p[u] - f);

      var m = this._layoutContentAndController(t, r, v, l, u, c, d);

      if (a) {
        if ("end" === o) g[l] += m[u] + f;else {
          var y = p[u] + f;
          g[l] -= y, m[h] -= y;
        }
        m[u] += p[u] + f, g[1 - l] += m[d] + m[c] / 2 - p[c] / 2, m[c] = Math.max(m[c], p[c]), m[d] = Math.min(m[d], p[d] + g[1 - l]), s.attr("position", g);
      }

      return m;
    },
    _layoutContentAndController: function _layoutContentAndController(t, e, i, n, r, a, o) {
      var s = this.getContentGroup(),
          l = this._containerGroup,
          u = this._controllerGroup;
      kx(t.get("orient"), s, t.get("itemGap"), n ? i.width : null, n ? null : i.height), kx("horizontal", u, t.get("pageButtonItemGap", !0));
      var h = s.getBoundingRect(),
          c = u.getBoundingRect(),
          d = this._showController = h[r] > i[r],
          f = [-h.x, -h.y];
      e || (f[n] = s.position[n]);
      var p = [0, 0],
          g = [-c.x, -c.y],
          v = D(t.get("pageButtonGap", !0), t.get("itemGap", !0));

      if (d) {
        var m = t.get("pageButtonPosition", !0);
        "end" === m ? g[n] += i[r] - c[r] : p[n] += c[r] + v;
      }

      g[1 - n] += h[a] / 2 - c[a] / 2, s.attr("position", f), l.attr("position", p), u.attr("position", g);
      var y = {
        x: 0,
        y: 0
      };

      if (y[r] = d ? i[r] : h[r], y[a] = Math.max(h[a], c[a]), y[o] = Math.min(0, c[o] + g[1 - n]), l.__rectSize = i[r], d) {
        var x = {
          x: 0,
          y: 0
        };
        x[r] = Math.max(i[r] - c[r] - v, 0), x[a] = y[a], l.setClipPath(new Ey({
          shape: x
        })), l.__rectSize = x[r];
      } else u.eachChild(function (t) {
        t.attr({
          invisible: !0,
          silent: !0
        });
      });

      var _ = this._getPageInfo(t);

      return null != _.pageIndex && to(s, {
        position: _.contentPosition
      }, d ? t : !1), this._updatePageInfoView(t, _), y;
    },
    _pageGo: function _pageGo(t, e, i) {
      var n = this._getPageInfo(e)[t];

      null != n && i.dispatchAction({
        type: "legendScroll",
        scrollDataIndex: n,
        legendId: e.id
      });
    },
    _updatePageInfoView: function _updatePageInfoView(t, e) {
      var i = this._controllerGroup;
      f(["pagePrev", "pageNext"], function (n) {
        var r = null != e[n + "DataIndex"],
            a = i.childOfName(n);
        a && (a.setStyle("fill", r ? t.get("pageIconColor", !0) : t.get("pageIconInactiveColor", !0)), a.cursor = r ? "pointer" : "default");
      });
      var n = i.childOfName("pageText"),
          r = t.get("pageFormatter"),
          a = e.pageIndex,
          o = null != a ? a + 1 : 0,
          s = e.pageCount;
      n && r && n.setStyle("text", b(r) ? r.replace("{current}", o).replace("{total}", s) : r({
        current: o,
        total: s
      }));
    },
    _getPageInfo: function _getPageInfo(t) {
      function e(t) {
        if (t) {
          var e = t.getBoundingRect(),
              i = e[l] + t.position[o];
          return {
            s: i,
            e: i + e[s],
            i: t.__legendDataIndex
          };
        }
      }

      function i(t, e) {
        return t.e >= e && t.s <= e + a;
      }

      var n = t.get("scrollDataIndex", !0),
          r = this.getContentGroup(),
          a = this._containerGroup.__rectSize,
          o = t.getOrient().index,
          s = vM[o],
          l = mM[o],
          u = this._findTargetItemIndex(n),
          h = r.children(),
          c = h[u],
          d = h.length,
          f = d ? 1 : 0,
          p = {
        contentPosition: r.position.slice(),
        pageCount: f,
        pageIndex: f - 1,
        pagePrevDataIndex: null,
        pageNextDataIndex: null
      };

      if (!c) return p;
      var g = e(c);
      p.contentPosition[o] = -g.s;

      for (var v = u + 1, m = g, y = g, x = null; d >= v; ++v) x = e(h[v]), (!x && y.e > m.s + a || x && !i(x, m.s)) && (m = y.i > m.i ? y : x, m && (null == p.pageNextDataIndex && (p.pageNextDataIndex = m.i), ++p.pageCount)), y = x;

      for (var v = u - 1, m = g, y = g, x = null; v >= -1; --v) x = e(h[v]), x && i(y, x.s) || !(m.i < y.i) || (y = m, null == p.pagePrevDataIndex && (p.pagePrevDataIndex = m.i), ++p.pageCount, ++p.pageIndex), m = x;

      return p;
    },
    _findTargetItemIndex: function _findTargetItemIndex(t) {
      if (!this._showController) return 0;
      var e,
          i,
          n = this.getContentGroup();
      return n.eachChild(function (n, r) {
        var a = n.__legendDataIndex;
        null == i && null != a && (i = r), a === t && (e = r);
      }), null != e ? e : i;
    }
  });

  _u("legendScroll", "legendscroll", function (t, e) {
    var i = t.scrollDataIndex;
    null != i && e.eachComponent({
      mainType: "legend",
      subType: "scroll",
      query: t
    }, function (t) {
      t.setScrollDataIndex(i);
    });
  });

  var xM = function xM(t, e) {
    var i,
        n = [],
        r = t.seriesIndex;
    if (null == r || !(i = e.getSeriesByIndex(r))) return {
      point: []
    };
    var a = i.getData(),
        o = lr(a, t);
    if (null == o || 0 > o || _(o)) return {
      point: []
    };
    var s = a.getItemGraphicEl(o),
        l = i.coordinateSystem;
    if (i.getTooltipPosition) n = i.getTooltipPosition(o) || [];else if (l && l.dataToPoint) n = l.dataToPoint(a.getValues(p(l.dimensions, function (t) {
      return a.mapDimension(t);
    }), o, !0)) || [];else if (s) {
      var u = s.getBoundingRect().clone();
      u.applyTransform(s.transform), n = [u.x + u.width / 2, u.y + u.height / 2];
    }
    return {
      point: n,
      el: s
    };
  },
      _M = f,
      wM = x,
      bM = ur(),
      SM = function SM(t, e, i) {
    var n = t.currTrigger,
        r = [t.x, t.y],
        a = t,
        o = t.dispatchAction || y(i.dispatchAction, i),
        s = e.getComponent("axisPointer").coordSysAxesInfo;

    if (s) {
      nf(r) && (r = xM({
        seriesIndex: a.seriesIndex,
        dataIndex: a.dataIndex
      }, e).point);
      var l = nf(r),
          u = a.axesInfo,
          h = s.axesInfo,
          c = "leave" === n || nf(r),
          d = {},
          f = {},
          p = {
        list: [],
        map: {}
      },
          g = {
        showPointer: wM(qd, f),
        showTooltip: wM(Kd, p)
      };

      _M(s.coordSysMap, function (t, e) {
        var i = l || t.containPoint(r);

        _M(s.coordSysAxesInfo[e], function (t) {
          var e = t.axis,
              n = tf(u, t);

          if (!c && i && (!u || n)) {
            var a = n && n.value;
            null != a || l || (a = e.pointToData(r)), null != a && Ud(t, a, g, !1, d);
          }
        });
      });

      var v = {};
      return _M(h, function (t, e) {
        var i = t.linkGroup;
        i && !f[e] && _M(i.axesInfo, function (e, n) {
          var r = f[n];

          if (e !== t && r) {
            var a = r.value;
            i.mapper && (a = t.axis.scale.parse(i.mapper(a, ef(e), ef(t)))), v[t.key] = a;
          }
        });
      }), _M(v, function (t, e) {
        Ud(h[e], t, g, !0, d);
      }), $d(f, h, d), Qd(p, r, t, o), Jd(h, o, i), d;
    }
  },
      MM = (Tu({
    type: "axisPointer",
    coordSysAxesInfo: null,
    defaultOption: {
      show: "auto",
      triggerOn: null,
      zlevel: 0,
      z: 50,
      type: "line",
      snap: !1,
      triggerTooltip: !0,
      value: null,
      status: null,
      link: [],
      animation: null,
      animationDurationUpdate: 200,
      lineStyle: {
        color: "#aaa",
        width: 1,
        type: "solid"
      },
      shadowStyle: {
        color: "rgba(150,150,150,0.3)"
      },
      label: {
        show: !0,
        formatter: null,
        precision: "auto",
        margin: 3,
        color: "#fff",
        padding: [5, 7, 5, 7],
        backgroundColor: "auto",
        borderColor: null,
        borderWidth: 0,
        shadowBlur: 3,
        shadowColor: "#aaa"
      },
      handle: {
        show: !1,
        icon: "M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7v-1.2h6.6z M13.3,22H6.7v-1.2h6.6z M13.3,19.6H6.7v-1.2h6.6z",
        size: 45,
        margin: 50,
        color: "#333",
        shadowBlur: 3,
        shadowColor: "#aaa",
        shadowOffsetX: 0,
        shadowOffsetY: 2,
        throttle: 40
      }
    }
  }), ur()),
      IM = f,
      CM = Au({
    type: "axisPointer",
    render: function render(t, e, i) {
      var n = e.getComponent("tooltip"),
          r = t.get("triggerOn") || n && n.get("triggerOn") || "mousemove|click";
      rf("axisPointer", i, function (t, e, i) {
        "none" !== r && ("leave" === t || r.indexOf(t) >= 0) && i({
          type: "updateAxisPointer",
          currTrigger: t,
          x: e && e.offsetX,
          y: e && e.offsetY
        });
      });
    },
    remove: function remove(t, e) {
      hf(e.getZr(), "axisPointer"), CM.superApply(this._model, "remove", arguments);
    },
    dispose: function dispose(t, e) {
      hf("axisPointer", e), CM.superApply(this._model, "dispose", arguments);
    }
  }),
      TM = ur(),
      AM = n,
      DM = y;

  cf.prototype = {
    _group: null,
    _lastGraphicKey: null,
    _handle: null,
    _dragging: !1,
    _lastValue: null,
    _lastStatus: null,
    _payloadInfo: null,
    animationThreshold: 15,
    render: function render(t, e, i, n) {
      var r = e.get("value"),
          a = e.get("status");

      if (this._axisModel = t, this._axisPointerModel = e, this._api = i, n || this._lastValue !== r || this._lastStatus !== a) {
        this._lastValue = r, this._lastStatus = a;
        var o = this._group,
            s = this._handle;
        if (!a || "hide" === a) return o && o.hide(), void (s && s.hide());
        o && o.show(), s && s.show();
        var l = {};
        this.makeElOption(l, r, t, e, i);
        var u = l.graphicKey;
        u !== this._lastGraphicKey && this.clear(i), this._lastGraphicKey = u;
        var h = this._moveAnimation = this.determineAnimation(t, e);

        if (o) {
          var c = x(df, e, h);
          this.updatePointerEl(o, l, c, e), this.updateLabelEl(o, l, c, e);
        } else o = this._group = new uv(), this.createPointerEl(o, l, t, e), this.createLabelEl(o, l, t, e), i.getZr().add(o);

        vf(o, e, !0), this._renderHandle(r);
      }
    },
    remove: function remove(t) {
      this.clear(t);
    },
    dispose: function dispose(t) {
      this.clear(t);
    },
    determineAnimation: function determineAnimation(t, e) {
      var i = e.get("animation"),
          n = t.axis,
          r = "category" === n.type,
          a = e.get("snap");
      if (!a && !r) return !1;

      if ("auto" === i || null == i) {
        var o = this.animationThreshold;
        if (r && n.getBandWidth() > o) return !0;

        if (a) {
          var s = od(t).seriesDataCount,
              l = n.getExtent();
          return Math.abs(l[0] - l[1]) / s > o;
        }

        return !1;
      }

      return i === !0;
    },
    makeElOption: function makeElOption() {},
    createPointerEl: function createPointerEl(t, e) {
      var i = e.pointer;

      if (i) {
        var n = TM(t).pointerEl = new sx[i.type](AM(e.pointer));
        t.add(n);
      }
    },
    createLabelEl: function createLabelEl(t, e, i, n) {
      if (e.label) {
        var r = TM(t).labelEl = new Ey(AM(e.label));
        t.add(r), pf(r, n);
      }
    },
    updatePointerEl: function updatePointerEl(t, e, i) {
      var n = TM(t).pointerEl;
      n && e.pointer && (n.setStyle(e.pointer.style), i(n, {
        shape: e.pointer.shape
      }));
    },
    updateLabelEl: function updateLabelEl(t, e, i, n) {
      var r = TM(t).labelEl;
      r && (r.setStyle(e.label.style), i(r, {
        shape: e.label.shape,
        position: e.label.position
      }), pf(r, n));
    },
    _renderHandle: function _renderHandle(t) {
      if (!this._dragging && this.updateHandleTransform) {
        var e = this._axisPointerModel,
            i = this._api.getZr(),
            n = this._handle,
            r = e.getModel("handle"),
            a = e.get("status");

        if (!r.get("show") || !a || "hide" === a) return n && i.remove(n), void (this._handle = null);
        var o;
        this._handle || (o = !0, n = this._handle = lo(r.get("icon"), {
          cursor: "move",
          draggable: !0,
          onmousemove: function onmousemove(t) {
            Mg(t.event);
          },
          onmousedown: DM(this._onHandleDragMove, this, 0, 0),
          drift: DM(this._onHandleDragMove, this),
          ondragend: DM(this._onHandleDragEnd, this)
        }), i.add(n)), vf(n, e, !1);
        var s = ["color", "borderColor", "borderWidth", "opacity", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"];
        n.setStyle(r.getItemStyle(null, s));
        var l = r.get("size");
        _(l) || (l = [l, l]), n.attr("scale", [l[0] / 2, l[1] / 2]), pl(this, "_doDispatchAxisPointer", r.get("throttle") || 0, "fixRate"), this._moveHandleToValue(t, o);
      }
    },
    _moveHandleToValue: function _moveHandleToValue(t, e) {
      df(this._axisPointerModel, !e && this._moveAnimation, this._handle, gf(this.getHandleTransform(t, this._axisModel, this._axisPointerModel)));
    },
    _onHandleDragMove: function _onHandleDragMove(t, e) {
      var i = this._handle;

      if (i) {
        this._dragging = !0;
        var n = this.updateHandleTransform(gf(i), [t, e], this._axisModel, this._axisPointerModel);
        this._payloadInfo = n, i.stopAnimation(), i.attr(gf(n)), TM(i).lastProp = null, this._doDispatchAxisPointer();
      }
    },
    _doDispatchAxisPointer: function _doDispatchAxisPointer() {
      var t = this._handle;

      if (t) {
        var e = this._payloadInfo,
            i = this._axisModel;

        this._api.dispatchAction({
          type: "updateAxisPointer",
          x: e.cursorPoint[0],
          y: e.cursorPoint[1],
          tooltipOption: e.tooltipOption,
          axesInfo: [{
            axisDim: i.axis.dim,
            axisIndex: i.componentIndex
          }]
        });
      }
    },
    _onHandleDragEnd: function _onHandleDragEnd() {
      this._dragging = !1;
      var t = this._handle;

      if (t) {
        var e = this._axisPointerModel.get("value");

        this._moveHandleToValue(e), this._api.dispatchAction({
          type: "hideTip"
        });
      }
    },
    getHandleTransform: null,
    updateHandleTransform: null,
    clear: function clear(t) {
      this._lastValue = null, this._lastStatus = null;
      var e = t.getZr(),
          i = this._group,
          n = this._handle;
      e && i && (this._lastGraphicKey = null, i && e.remove(i), n && e.remove(n), this._group = null, this._handle = null, this._payloadInfo = null);
    },
    doClear: function doClear() {},
    buildLabel: function buildLabel(t, e, i) {
      return i = i || 0, {
        x: t[i],
        y: t[1 - i],
        width: e[i],
        height: e[1 - i]
      };
    }
  }, cf.prototype.constructor = cf, mr(cf);
  var kM = cf.extend({
    makeElOption: function makeElOption(t, e, i, n, r) {
      var a = i.axis,
          o = a.grid,
          s = n.get("type"),
          l = If(o, a).getOtherAxis(a).getGlobalExtent(),
          u = a.toGlobalCoord(a.dataToCoord(e, !0));

      if (s && "none" !== s) {
        var h = mf(n),
            c = PM[s](a, u, l);
        c.style = h, t.graphicKey = c.type, t.pointer = c;
      }

      var d = dd(o.model, i);
      bf(e, t, d, i, n, r);
    },
    getHandleTransform: function getHandleTransform(t, e, i) {
      var n = dd(e.axis.grid.model, e, {
        labelInside: !1
      });
      return n.labelMargin = i.get("handle.margin"), {
        position: wf(e.axis, t, n),
        rotation: n.rotation + (n.labelDirection < 0 ? Math.PI : 0)
      };
    },
    updateHandleTransform: function updateHandleTransform(t, e, i) {
      var n = i.axis,
          r = n.grid,
          a = n.getGlobalExtent(!0),
          o = If(r, n).getOtherAxis(n).getGlobalExtent(),
          s = "x" === n.dim ? 0 : 1,
          l = t.position;
      l[s] += e[s], l[s] = Math.min(a[1], l[s]), l[s] = Math.max(a[0], l[s]);
      var u = (o[1] + o[0]) / 2,
          h = [u, u];
      h[s] = l[s];
      var c = [{
        verticalAlign: "middle"
      }, {
        align: "center"
      }];
      return {
        position: l,
        rotation: t.rotation,
        cursorPoint: h,
        tooltipOption: c[s]
      };
    }
  }),
      PM = {
    line: function line(t, e, i) {
      var n = Sf([e, i[0]], [e, i[1]], Cf(t));
      return {
        type: "Line",
        subPixelOptimize: !0,
        shape: n
      };
    },
    shadow: function shadow(t, e, i) {
      var n = Math.max(1, t.getBandWidth()),
          r = i[1] - i[0];
      return {
        type: "Rect",
        shape: Mf([e - n / 2, i[0]], [n, r], Cf(t))
      };
    }
  };
  LS.registerAxisPointerClass("CartesianAxisPointer", kM), mu(function (t) {
    if (t) {
      (!t.axisPointer || 0 === t.axisPointer.length) && (t.axisPointer = {});
      var e = t.axisPointer.link;
      e && !_(e) && (t.axisPointer.link = [e]);
    }
  }), yu(Mw.PROCESSOR.STATISTIC, function (t, e) {
    t.getComponent("axisPointer").coordSysAxesInfo = Jc(t, e);
  }), _u({
    type: "updateAxisPointer",
    event: "updateAxisPointer",
    update: ":updateAxisPointer"
  }, SM), Tu({
    type: "tooltip",
    dependencies: ["axisPointer"],
    defaultOption: {
      zlevel: 0,
      z: 60,
      show: !0,
      showContent: !0,
      trigger: "item",
      triggerOn: "mousemove|click",
      alwaysShowContent: !1,
      displayMode: "single",
      renderMode: "auto",
      confine: !1,
      showDelay: 0,
      hideDelay: 100,
      transitionDuration: .4,
      enterable: !1,
      backgroundColor: "rgba(50,50,50,0.7)",
      borderColor: "#333",
      borderRadius: 4,
      borderWidth: 0,
      padding: 5,
      extraCssText: "",
      axisPointer: {
        type: "line",
        axis: "auto",
        animation: "auto",
        animationDurationUpdate: 200,
        animationEasingUpdate: "exponentialOut",
        crossStyle: {
          color: "#999",
          width: 1,
          type: "dashed",
          textStyle: {}
        }
      },
      textStyle: {
        color: "#fff",
        fontSize: 14
      }
    }
  });
  var OM = f,
      LM = Fo,
      zM = ["", "-webkit-", "-moz-", "-o-"],
      BM = "position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;";
  Pf.prototype = {
    constructor: Pf,
    _enterable: !0,
    update: function update() {
      var t = this._container,
          e = t.currentStyle || document.defaultView.getComputedStyle(t),
          i = t.style;
      "absolute" !== i.position && "absolute" !== e.position && (i.position = "relative");
    },
    show: function show(t) {
      clearTimeout(this._hideTimeout);
      var e = this.el,
          i = this._styleCoord;
      e.style.cssText = BM + Df(t) + ";left:" + i[0] + "px;top:" + i[1] + "px;" + (t.get("extraCssText") || ""), e.style.display = e.innerHTML ? "block" : "none", e.style.pointerEvents = this._enterable ? "auto" : "none", this._show = !0;
    },
    setContent: function setContent(t) {
      this.el.innerHTML = null == t ? "" : t;
    },
    setEnterable: function setEnterable(t) {
      this._enterable = t;
    },
    getSize: function getSize() {
      var t = this.el;
      return [t.clientWidth, t.clientHeight];
    },
    moveTo: function moveTo(t, e) {
      var i = this._styleCoord;
      kf(i, this._zr, this._appendToBody, t, e);
      var n = this.el.style;
      n.left = i[0] + "px", n.top = i[1] + "px";
    },
    hide: function hide() {
      this.el.style.display = "none", this._show = !1;
    },
    hideLater: function hideLater(t) {
      !this._show || this._inContent && this._enterable || (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(y(this.hide, this), t)) : this.hide());
    },
    isShow: function isShow() {
      return this._show;
    },
    dispose: function dispose() {
      this.el.parentNode.removeChild(this.el);
    },
    getOuterSize: function getOuterSize() {
      var t = this.el.clientWidth,
          e = this.el.clientHeight;

      if (document.defaultView && document.defaultView.getComputedStyle) {
        var i = document.defaultView.getComputedStyle(this.el);
        i && (t += parseInt(i.borderLeftWidth, 10) + parseInt(i.borderRightWidth, 10), e += parseInt(i.borderTopWidth, 10) + parseInt(i.borderBottomWidth, 10));
      }

      return {
        width: t,
        height: e
      };
    }
  }, Of.prototype = {
    constructor: Of,
    _enterable: !0,
    update: function update() {},
    show: function show() {
      this._hideTimeout && clearTimeout(this._hideTimeout), this.el.attr("show", !0), this._show = !0;
    },
    setContent: function setContent(t, e, i) {
      this.el && this._zr.remove(this.el);

      for (var n = {}, r = t, a = "{marker", o = "|}", s = r.indexOf(a); s >= 0;) {
        var l = r.indexOf(o),
            u = r.substr(s + a.length, l - s - a.length);
        n["marker" + u] = u.indexOf("sub") > -1 ? {
          textWidth: 4,
          textHeight: 4,
          textBorderRadius: 2,
          textBackgroundColor: e[u],
          textOffset: [3, 0]
        } : {
          textWidth: 10,
          textHeight: 10,
          textBorderRadius: 5,
          textBackgroundColor: e[u]
        }, r = r.substr(l + 1), s = r.indexOf("{marker");
      }

      this.el = new My({
        style: {
          rich: n,
          text: t,
          textLineHeight: 20,
          textBackgroundColor: i.get("backgroundColor"),
          textBorderRadius: i.get("borderRadius"),
          textFill: i.get("textStyle.color"),
          textPadding: i.get("padding")
        },
        z: i.get("z")
      }), this._zr.add(this.el);
      var h = this;
      this.el.on("mouseover", function () {
        h._enterable && (clearTimeout(h._hideTimeout), h._show = !0), h._inContent = !0;
      }), this.el.on("mouseout", function () {
        h._enterable && h._show && h.hideLater(h._hideDelay), h._inContent = !1;
      });
    },
    setEnterable: function setEnterable(t) {
      this._enterable = t;
    },
    getSize: function getSize() {
      var t = this.el.getBoundingRect();
      return [t.width, t.height];
    },
    moveTo: function moveTo(t, e) {
      this.el && this.el.attr("position", [t, e]);
    },
    hide: function hide() {
      this.el && this.el.hide(), this._show = !1;
    },
    hideLater: function hideLater(t) {
      !this._show || this._inContent && this._enterable || (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(y(this.hide, this), t)) : this.hide());
    },
    isShow: function isShow() {
      return this._show;
    },
    getOuterSize: function getOuterSize() {
      var t = this.getSize();
      return {
        width: t[0],
        height: t[1]
      };
    }
  };
  var EM = y,
      RM = f,
      NM = bo,
      FM = new Ey({
    shape: {
      x: -1,
      y: -1,
      width: 2,
      height: 2
    }
  });
  Au({
    type: "tooltip",
    init: function init(t, e) {
      if (!qp.node) {
        var i = t.getComponent("tooltip"),
            n = i.get("renderMode");
        this._renderMode = pr(n);
        var r;
        "html" === this._renderMode ? (r = new Pf(e.getDom(), e, {
          appendToBody: i.get("appendToBody", !0)
        }), this._newLine = "<br/>") : (r = new Of(e), this._newLine = "\n"), this._tooltipContent = r;
      }
    },
    render: function render(t, e, i) {
      if (!qp.node) {
        this.group.removeAll(), this._tooltipModel = t, this._ecModel = e, this._api = i, this._lastDataByCoordSys = null, this._alwaysShowContent = t.get("alwaysShowContent");
        var n = this._tooltipContent;
        n.update(), n.setEnterable(t.get("enterable")), this._initGlobalListener(), this._keepShow();
      }
    },
    _initGlobalListener: function _initGlobalListener() {
      var t = this._tooltipModel,
          e = t.get("triggerOn");
      rf("itemTooltip", this._api, EM(function (t, i, n) {
        "none" !== e && (e.indexOf(t) >= 0 ? this._tryShow(i, n) : "leave" === t && this._hide(n));
      }, this));
    },
    _keepShow: function _keepShow() {
      var t = this._tooltipModel,
          e = this._ecModel,
          i = this._api;

      if (null != this._lastX && null != this._lastY && "none" !== t.get("triggerOn")) {
        var n = this;
        clearTimeout(this._refreshUpdateTimeout), this._refreshUpdateTimeout = setTimeout(function () {
          !i.isDisposed() && n.manuallyShowTip(t, e, i, {
            x: n._lastX,
            y: n._lastY
          });
        });
      }
    },
    manuallyShowTip: function manuallyShowTip(t, e, i, n) {
      if (n.from !== this.uid && !qp.node) {
        var r = zf(n, i);
        this._ticket = "";
        var a = n.dataByCoordSys;

        if (n.tooltip && null != n.x && null != n.y) {
          var o = FM;
          o.position = [n.x, n.y], o.update(), o.tooltip = n.tooltip, this._tryShow({
            offsetX: n.x,
            offsetY: n.y,
            target: o
          }, r);
        } else if (a) this._tryShow({
          offsetX: n.x,
          offsetY: n.y,
          position: n.position,
          dataByCoordSys: n.dataByCoordSys,
          tooltipOption: n.tooltipOption
        }, r);else if (null != n.seriesIndex) {
          if (this._manuallyAxisShowTip(t, e, i, n)) return;
          var s = xM(n, e),
              l = s.point[0],
              u = s.point[1];
          null != l && null != u && this._tryShow({
            offsetX: l,
            offsetY: u,
            position: n.position,
            target: s.el
          }, r);
        } else null != n.x && null != n.y && (i.dispatchAction({
          type: "updateAxisPointer",
          x: n.x,
          y: n.y
        }), this._tryShow({
          offsetX: n.x,
          offsetY: n.y,
          position: n.position,
          target: i.getZr().findHover(n.x, n.y).target
        }, r));
      }
    },
    manuallyHideTip: function manuallyHideTip(t, e, i, n) {
      var r = this._tooltipContent;
      !this._alwaysShowContent && this._tooltipModel && r.hideLater(this._tooltipModel.get("hideDelay")), this._lastX = this._lastY = null, n.from !== this.uid && this._hide(zf(n, i));
    },
    _manuallyAxisShowTip: function _manuallyAxisShowTip(t, e, i, n) {
      var r = n.seriesIndex,
          a = n.dataIndex,
          o = e.getComponent("axisPointer").coordSysAxesInfo;

      if (null != r && null != a && null != o) {
        var s = e.getSeriesByIndex(r);

        if (s) {
          var l = s.getData(),
              t = Lf([l.getItemModel(a), s, (s.coordinateSystem || {}).model, t]);
          if ("axis" === t.get("trigger")) return i.dispatchAction({
            type: "updateAxisPointer",
            seriesIndex: r,
            dataIndex: a,
            position: n.position
          }), !0;
        }
      }
    },
    _tryShow: function _tryShow(t, e) {
      var i = t.target,
          n = this._tooltipModel;

      if (n) {
        this._lastX = t.offsetX, this._lastY = t.offsetY;
        var r = t.dataByCoordSys;
        r && r.length ? this._showAxisTooltip(r, t) : i && null != i.dataIndex ? (this._lastDataByCoordSys = null, this._showSeriesItemTooltip(t, i, e)) : i && i.tooltip ? (this._lastDataByCoordSys = null, this._showComponentItemTooltip(t, i, e)) : (this._lastDataByCoordSys = null, this._hide(e));
      }
    },
    _showOrMove: function _showOrMove(t, e) {
      var i = t.get("showDelay");
      e = y(e, this), clearTimeout(this._showTimout), i > 0 ? this._showTimout = setTimeout(e, i) : e();
    },
    _showAxisTooltip: function _showAxisTooltip(t, e) {
      var i = this._ecModel,
          n = this._tooltipModel,
          a = [e.offsetX, e.offsetY],
          o = [],
          s = [],
          l = Lf([e.tooltipOption, n]),
          u = this._renderMode,
          h = this._newLine,
          c = {};
      RM(t, function (t) {
        RM(t.dataByAxis, function (t) {
          var e = i.getComponent(t.axisDim + "Axis", t.axisIndex),
              n = t.value,
              a = [];

          if (e && null != n) {
            var l = _f(n, e.axis, i, t.seriesDataIndices, t.valueLabelOpt);

            f(t.seriesDataIndices, function (o) {
              var h = i.getSeriesByIndex(o.seriesIndex),
                  d = o.dataIndexInside,
                  f = h && h.getDataParams(d);

              if (f.axisDim = t.axisDim, f.axisIndex = t.axisIndex, f.axisType = t.axisType, f.axisId = t.axisId, f.axisValue = Fh(e.axis, n), f.axisValueLabel = l, f) {
                s.push(f);
                var p,
                    g = h.formatTooltip(d, !0, null, u);

                if (S(g)) {
                  p = g.html;
                  var v = g.markers;
                  r(c, v);
                } else p = g;

                a.push(p);
              }
            });
            var d = l;
            o.push("html" !== u ? a.join(h) : (d ? Vo(d) + h : "") + a.join(h));
          }
        });
      }, this), o.reverse(), o = o.join(this._newLine + this._newLine);
      var d = e.position;

      this._showOrMove(l, function () {
        this._updateContentNotChangedOnAxis(t) ? this._updatePosition(l, d, a[0], a[1], this._tooltipContent, s) : this._showTooltipContent(l, o, s, Math.random(), a[0], a[1], d, void 0, c);
      });
    },
    _showSeriesItemTooltip: function _showSeriesItemTooltip(t, e, i) {
      var n = this._ecModel,
          r = e.seriesIndex,
          a = n.getSeriesByIndex(r),
          o = e.dataModel || a,
          s = e.dataIndex,
          l = e.dataType,
          u = o.getData(),
          h = Lf([u.getItemModel(s), o, a && (a.coordinateSystem || {}).model, this._tooltipModel]),
          c = h.get("trigger");

      if (null == c || "item" === c) {
        var d,
            f,
            p = o.getDataParams(s, l),
            g = o.formatTooltip(s, !1, l, this._renderMode);
        S(g) ? (d = g.html, f = g.markers) : (d = g, f = null);
        var v = "item_" + o.name + "_" + s;
        this._showOrMove(h, function () {
          this._showTooltipContent(h, d, p, v, t.offsetX, t.offsetY, t.position, t.target, f);
        }), i({
          type: "showTip",
          dataIndexInside: s,
          dataIndex: u.getRawIndex(s),
          seriesIndex: r,
          from: this.uid
        });
      }
    },
    _showComponentItemTooltip: function _showComponentItemTooltip(t, e, i) {
      var n = e.tooltip;

      if ("string" == typeof n) {
        var r = n;
        n = {
          content: r,
          formatter: r
        };
      }

      var a = new po(n, this._tooltipModel, this._ecModel),
          o = a.get("content"),
          s = Math.random();
      this._showOrMove(a, function () {
        this._showTooltipContent(a, o, a.get("formatterParams") || {}, s, t.offsetX, t.offsetY, t.position, e);
      }), i({
        type: "showTip",
        from: this.uid
      });
    },
    _showTooltipContent: function _showTooltipContent(t, e, i, n, r, a, o, s, l) {
      if (this._ticket = "", t.get("showContent") && t.get("show")) {
        var u = this._tooltipContent,
            h = t.get("formatter");
        o = o || t.get("position");
        var c = e;
        if (h && "string" == typeof h) c = Wo(h, i, !0);else if ("function" == typeof h) {
          var d = EM(function (e, n) {
            e === this._ticket && (u.setContent(n, l, t), this._updatePosition(t, o, r, a, u, i, s));
          }, this);
          this._ticket = n, c = h(i, n, d);
        }
        u.setContent(c, l, t), u.show(t), this._updatePosition(t, o, r, a, u, i, s);
      }
    },
    _updatePosition: function _updatePosition(t, e, i, n, r, a, o) {
      var s = this._api.getWidth(),
          l = this._api.getHeight();

      e = e || t.get("position");
      var u = r.getSize(),
          h = t.get("align"),
          c = t.get("verticalAlign"),
          d = o && o.getBoundingRect().clone();
      if (o && d.applyTransform(o.transform), "function" == typeof e && (e = e([i, n], a, r.el, d, {
        viewSize: [s, l],
        contentSize: u.slice()
      })), _(e)) i = NM(e[0], s), n = NM(e[1], l);else if (S(e)) {
        e.width = u[0], e.height = u[1];
        var f = Ko(e, {
          width: s,
          height: l
        });
        i = f.x, n = f.y, h = null, c = null;
      } else if ("string" == typeof e && o) {
        var p = Rf(e, d, u);
        i = p[0], n = p[1];
      } else {
        var p = Bf(i, n, r, s, l, h ? null : 20, c ? null : 20);
        i = p[0], n = p[1];
      }

      if (h && (i -= Nf(h) ? u[0] / 2 : "right" === h ? u[0] : 0), c && (n -= Nf(c) ? u[1] / 2 : "bottom" === c ? u[1] : 0), t.get("confine")) {
        var p = Ef(i, n, r, s, l);
        i = p[0], n = p[1];
      }

      r.moveTo(i, n);
    },
    _updateContentNotChangedOnAxis: function _updateContentNotChangedOnAxis(t) {
      var e = this._lastDataByCoordSys,
          i = !!e && e.length === t.length;
      return i && RM(e, function (e, n) {
        var r = e.dataByAxis || {},
            a = t[n] || {},
            o = a.dataByAxis || [];
        i &= r.length === o.length, i && RM(r, function (t, e) {
          var n = o[e] || {},
              r = t.seriesDataIndices || [],
              a = n.seriesDataIndices || [];
          i &= t.value === n.value && t.axisType === n.axisType && t.axisId === n.axisId && r.length === a.length, i && RM(r, function (t, e) {
            var n = a[e];
            i &= t.seriesIndex === n.seriesIndex && t.dataIndex === n.dataIndex;
          });
        });
      }), this._lastDataByCoordSys = t, !!i;
    },
    _hide: function _hide(t) {
      this._lastDataByCoordSys = null, t({
        type: "hideTip",
        from: this.uid
      });
    },
    dispose: function dispose(t, e) {
      qp.node || (this._tooltipContent.dispose(), hf("itemTooltip", e));
    }
  }), _u({
    type: "showTip",
    event: "showTip",
    update: "tooltip:manuallyShowTip"
  }, function () {}), _u({
    type: "hideTip",
    event: "hideTip",
    update: "tooltip:manuallyHideTip"
  }, function () {});
  var VM = No,
      WM = Vo,
      GM = Tu({
    type: "marker",
    dependencies: ["series", "grid", "polar", "geo"],
    init: function init(t, e, i) {
      this.mergeDefaultAndTheme(t, i), this._mergeOption(t, i, !1, !0);
    },
    isAnimationEnabled: function isAnimationEnabled() {
      if (qp.node) return !1;
      var t = this.__hostSeries;
      return this.getShallow("animation") && t && t.isAnimationEnabled();
    },
    mergeOption: function mergeOption(t, e) {
      this._mergeOption(t, e, !1, !1);
    },
    _mergeOption: function _mergeOption(t, e, i, n) {
      var r = this.constructor,
          a = this.mainType + "Model";
      i || e.eachSeries(function (t) {
        var i = t.get(this.mainType, !0),
            s = t[a];
        return i && i.data ? (s ? s._mergeOption(i, e, !0) : (n && Ff(i), f(i.data, function (t) {
          t instanceof Array ? (Ff(t[0]), Ff(t[1])) : Ff(t);
        }), s = new r(i, this, e), o(s, {
          mainType: this.mainType,
          seriesIndex: t.seriesIndex,
          name: t.name,
          createdBySelf: !0
        }), s.__hostSeries = t), void (t[a] = s)) : void (t[a] = null);
      }, this);
    },
    formatTooltip: function formatTooltip(t) {
      var e = this.getData(),
          i = this.getRawValue(t),
          n = _(i) ? p(i, VM).join(", ") : VM(i),
          r = e.getName(t),
          a = WM(this.name);
      return (null != i || r) && (a += "<br />"), r && (a += WM(r), null != i && (a += " : ")), null != i && (a += WM(n)), a;
    },
    getData: function getData() {
      return this._data;
    },
    setData: function setData(t) {
      this._data = t;
    }
  });
  c(GM, v_), GM.extend({
    type: "markLine",
    defaultOption: {
      zlevel: 0,
      z: 5,
      symbol: ["circle", "arrow"],
      symbolSize: [8, 16],
      precision: 2,
      tooltip: {
        trigger: "item"
      },
      label: {
        show: !0,
        position: "end",
        distance: 5
      },
      lineStyle: {
        type: "dashed"
      },
      emphasis: {
        label: {
          show: !0
        },
        lineStyle: {
          width: 3
        }
      },
      animationEasing: "linear"
    }
  });
  var HM = u,
      ZM = x,
      XM = {
    min: ZM(Gf, "min"),
    max: ZM(Gf, "max"),
    average: ZM(Gf, "average")
  },
      YM = Ny.prototype,
      UM = Vy.prototype,
      jM = ga({
    type: "ec-line",
    style: {
      stroke: "#000",
      fill: null
    },
    shape: {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: 0,
      percent: 1,
      cpx1: null,
      cpy1: null
    },
    buildPath: function buildPath(t, e) {
      this[qf(e) ? "_buildPathLine" : "_buildPathCurve"](t, e);
    },
    _buildPathLine: YM.buildPath,
    _buildPathCurve: UM.buildPath,
    pointAt: function pointAt(t) {
      return this[qf(this.shape) ? "_pointAtLine" : "_pointAtCurve"](t);
    },
    _pointAtLine: YM.pointAt,
    _pointAtCurve: UM.pointAt,
    tangentAt: function tangentAt(t) {
      var e = this.shape,
          i = qf(e) ? [e.x2 - e.x1, e.y2 - e.y1] : this._tangentAtCurve(t);
      return te(i, i);
    },
    _tangentAtCurve: UM.tangentAt
  }),
      qM = ["fromSymbol", "toSymbol"],
      KM = ep.prototype;
  KM.beforeUpdate = tp, KM._createLine = function (t, e, i) {
    var n = t.hostModel,
        r = t.getItemLayout(e),
        a = Qf(r);
    a.shape.percent = 0, eo(a, {
      shape: {
        percent: 1
      }
    }, n, e), this.add(a);
    var o = new My({
      name: "label",
      lineLabelOriginalOpacity: 1
    });
    this.add(o), f(qM, function (i) {
      var n = $f(i, t, e);
      this.add(n), this[Kf(i)] = t.getItemVisual(e, i);
    }, this), this._updateCommonStl(t, e, i);
  }, KM.updateData = function (t, e, i) {
    var n = t.hostModel,
        r = this.childOfName("line"),
        a = t.getItemLayout(e),
        o = {
      shape: {}
    };
    Jf(o.shape, a), to(r, o, n, e), f(qM, function (i) {
      var n = t.getItemVisual(e, i),
          r = Kf(i);

      if (this[r] !== n) {
        this.remove(this.childOfName(i));
        var a = $f(i, t, e);
        this.add(a);
      }

      this[r] = n;
    }, this), this._updateCommonStl(t, e, i);
  }, KM._updateCommonStl = function (t, e, i) {
    var n = t.hostModel,
        r = this.childOfName("line"),
        a = i && i.lineStyle,
        o = i && i.hoverLineStyle,
        l = i && i.labelModel,
        u = i && i.hoverLabelModel;

    if (!i || t.hasItemOption) {
      var h = t.getItemModel(e);
      a = h.getModel("lineStyle").getLineStyle(), o = h.getModel("emphasis.lineStyle").getLineStyle(), l = h.getModel("label"), u = h.getModel("emphasis.label");
    }

    var c = t.getItemVisual(e, "color"),
        d = k(t.getItemVisual(e, "opacity"), a.opacity, 1);
    r.useStyle(s({
      strokeNoScale: !0,
      fill: "none",
      stroke: c,
      opacity: d
    }, a)), r.hoverStyle = o, f(qM, function (t) {
      var e = this.childOfName(t);
      e && (e.setColor(c), e.setStyle({
        opacity: d
      }));
    }, this);
    var p,
        g,
        v = l.getShallow("show"),
        m = u.getShallow("show"),
        y = this.childOfName("label");

    if ((v || m) && (p = c || "#000", g = n.getFormattedLabel(e, "normal", t.dataType), null == g)) {
      var x = n.getRawValue(e);
      g = null == x ? t.getName(e) : isFinite(x) ? So(x) : x;
    }

    var w = v ? g : null,
        b = m ? D(n.getFormattedLabel(e, "emphasis", t.dataType), g) : null,
        S = y.style;

    if (null != w || null != b) {
      Za(y.style, l, {
        text: w
      }, {
        autoColor: p
      }), y.__textAlign = S.textAlign, y.__verticalAlign = S.textVerticalAlign, y.__position = l.get("position") || "middle";
      var M = l.get("distance");
      _(M) || (M = [M, M]), y.__labelDistance = M;
    }

    y.hoverStyle = null != b ? {
      text: b,
      textFill: u.getTextColor(!0),
      fontStyle: u.getShallow("fontStyle"),
      fontWeight: u.getShallow("fontWeight"),
      fontSize: u.getShallow("fontSize"),
      fontFamily: u.getShallow("fontFamily")
    } : {
      text: null
    }, y.ignore = !v && !m, Na(this);
  }, KM.highlight = function () {
    this.trigger("emphasis");
  }, KM.downplay = function () {
    this.trigger("normal");
  }, KM.updateLayout = function (t, e) {
    this.setLinePoints(t.getItemLayout(e));
  }, KM.setLinePoints = function (t) {
    var e = this.childOfName("line");
    Jf(e.shape, t), e.dirty();
  }, h(ep, uv);
  var $M = ip.prototype;
  $M.isPersistent = function () {
    return !0;
  }, $M.updateData = function (t) {
    var e = this,
        i = e.group,
        n = e._lineData;
    e._lineData = t, n || i.removeAll();
    var r = ap(t);
    t.diff(n).add(function (i) {
      np(e, t, i, r);
    }).update(function (i, a) {
      rp(e, n, t, a, i, r);
    }).remove(function (t) {
      i.remove(n.getItemGraphicEl(t));
    }).execute();
  }, $M.updateLayout = function () {
    var t = this._lineData;
    t && t.eachItemGraphicEl(function (e, i) {
      e.updateLayout(t, i);
    }, this);
  }, $M.incrementalPrepareUpdate = function (t) {
    this._seriesScope = ap(t), this._lineData = null, this.group.removeAll();
  }, $M.incrementalUpdate = function (t, e) {
    function i(t) {
      t.isGroup || (t.incremental = t.useHoverLayer = !0);
    }

    for (var n = t.start; n < t.end; n++) {
      var r = e.getItemLayout(n);

      if (sp(r)) {
        var a = new this._ctor(e, n, this._seriesScope);
        a.traverse(i), this.group.add(a), e.setItemGraphicEl(n, a);
      }
    }
  }, $M.remove = function () {
    this._clearIncremental(), this._incremental = null, this.group.removeAll();
  }, $M._clearIncremental = function () {
    var t = this._incremental;
    t && t.clearDisplaybles();
  };

  var QM = Au({
    type: "marker",
    init: function init() {
      this.markerGroupMap = N();
    },
    render: function render(t, e, i) {
      var n = this.markerGroupMap;
      n.each(function (t) {
        t.__keep = !1;
      });
      var r = this.type + "Model";
      e.eachSeries(function (t) {
        var n = t[r];
        n && this.renderSeries(t, n, e, i);
      }, this), n.each(function (t) {
        !t.__keep && this.group.remove(t.group);
      }, this);
    },
    renderSeries: function renderSeries() {}
  }),
      JM = function JM(t, e, i, a) {
    var s = t.getData(),
        l = a.type;

    if (!_(a) && ("min" === l || "max" === l || "average" === l || "median" === l || null != a.xAxis || null != a.yAxis)) {
      var u, h;
      if (null != a.yAxis || null != a.xAxis) u = e.getAxis(null != a.yAxis ? "y" : "x"), h = A(a.yAxis, a.xAxis);else {
        var c = Zf(a, s, e, t);
        u = c.valueAxis;
        var d = uh(s, c.valueDataDim);
        h = jf(s, d, l);
      }
      var f = "x" === u.dim ? 0 : 1,
          p = 1 - f,
          g = n(a),
          v = {};
      g.type = null, g.coord = [], v.coord = [], g.coord[p] = -1 / 0, v.coord[p] = 1 / 0;
      var m = i.get("precision");
      m >= 0 && "number" == typeof h && (h = +h.toFixed(Math.min(m, 20))), g.coord[f] = v.coord[f] = h, a = [g, v, {
        type: l,
        valueIndex: a.valueIndex,
        value: h
      }];
    }

    return a = [Hf(t, a[0]), Hf(t, a[1]), o({}, a[2])], a[2].type = a[2].type || "", r(a[2], a[0]), r(a[2], a[1]), a;
  };

  QM.extend({
    type: "markLine",
    updateTransform: function updateTransform(t, e, i) {
      e.eachSeries(function (t) {
        var e = t.markLineModel;

        if (e) {
          var n = e.getData(),
              r = e.__from,
              a = e.__to;
          r.each(function (e) {
            cp(r, e, !0, t, i), cp(a, e, !1, t, i);
          }), n.each(function (t) {
            n.setItemLayout(t, [r.getItemLayout(t), a.getItemLayout(t)]);
          }), this.markerGroupMap.get(t.id).updateLayout();
        }
      }, this);
    },
    renderSeries: function renderSeries(t, e, i, n) {
      function r(e, i, r) {
        var a = e.getItemModel(i);
        cp(e, i, r, t, n), e.setItemVisual(i, {
          symbolSize: a.get("symbolSize") || g[r ? 0 : 1],
          symbol: a.get("symbol", !0) || p[r ? 0 : 1],
          color: a.get("itemStyle.color") || s.getVisual("color")
        });
      }

      var a = t.coordinateSystem,
          o = t.id,
          s = t.getData(),
          l = this.markerGroupMap,
          u = l.get(o) || l.set(o, new ip());
      this.group.add(u.group);
      var h = dp(a, t, e),
          c = h.from,
          d = h.to,
          f = h.line;
      e.__from = c, e.__to = d, e.setData(f);
      var p = e.get("symbol"),
          g = e.get("symbolSize");
      _(p) || (p = [p, p]), "number" == typeof g && (g = [g, g]), h.from.each(function (t) {
        r(c, t, !0), r(d, t, !1);
      }), f.each(function (t) {
        var e = f.getItemModel(t).get("lineStyle.color");
        f.setItemVisual(t, {
          color: e || c.getItemVisual(t, "color")
        }), f.setItemLayout(t, [c.getItemLayout(t), d.getItemLayout(t)]), f.setItemVisual(t, {
          fromSymbolSize: c.getItemVisual(t, "symbolSize"),
          fromSymbol: c.getItemVisual(t, "symbol"),
          toSymbolSize: d.getItemVisual(t, "symbolSize"),
          toSymbol: d.getItemVisual(t, "symbol")
        });
      }), u.updateData(f), h.line.eachItemGraphicEl(function (t) {
        t.traverse(function (t) {
          t.dataModel = e;
        });
      }), u.__keep = !0, u.group.silent = e.get("silent") || t.get("silent");
    }
  }), mu(function (t) {
    t.markLine = t.markLine || {};
  }), Lx.registerSubTypeDefaulter("dataZoom", function () {
    return "slider";
  });

  var tI = ["x", "y", "z", "radius", "angle", "single"],
      eI = ["cartesian2d", "polar", "singleAxis"],
      iI = pp(tI, ["axisIndex", "axis", "index", "id"]),
      nI = function nI(t, e, i, n, r, a) {
    t = t || 0;
    var o = i[1] - i[0];

    if (null != r && (r = mp(r, [0, o])), null != a && (a = Math.max(a, null != r ? r : 0)), "all" === n) {
      var s = Math.abs(e[1] - e[0]);
      s = mp(s, [0, o]), r = a = mp(s, [r, a]), n = 0;
    }

    e[0] = mp(e[0], i), e[1] = mp(e[1], i);
    var l = vp(e, n);
    e[n] += t;
    var u = r || 0,
        h = i.slice();
    l.sign < 0 ? h[0] += u : h[1] -= u, e[n] = mp(e[n], h);
    var c = vp(e, n);
    null != r && (c.sign !== l.sign || c.span < r) && (e[1 - n] = e[n] + l.sign * r);
    var c = vp(e, n);
    return null != a && c.span > a && (e[1 - n] = e[n] + c.sign * a), e;
  },
      rI = f,
      aI = Mo,
      oI = function oI(t, e, i, n) {
    this._dimName = t, this._axisIndex = e, this._valueWindow, this._percentWindow, this._dataExtent, this._minMaxSpan, this.ecModel = n, this._dataZoomModel = i;
  };

  oI.prototype = {
    constructor: oI,
    hostedBy: function hostedBy(t) {
      return this._dataZoomModel === t;
    },
    getDataValueWindow: function getDataValueWindow() {
      return this._valueWindow.slice();
    },
    getDataPercentWindow: function getDataPercentWindow() {
      return this._percentWindow.slice();
    },
    getTargetSeriesModels: function getTargetSeriesModels() {
      var t = [],
          e = this.ecModel;
      return e.eachSeries(function (i) {
        if (fp(i.get("coordinateSystem"))) {
          var n = this._dimName,
              r = e.queryComponents({
            mainType: n + "Axis",
            index: i.get(n + "AxisIndex"),
            id: i.get(n + "AxisId")
          })[0];
          this._axisIndex === (r && r.componentIndex) && t.push(i);
        }
      }, this), t;
    },
    getAxisModel: function getAxisModel() {
      return this.ecModel.getComponent(this._dimName + "Axis", this._axisIndex);
    },
    getOtherAxisModel: function getOtherAxisModel() {
      var t,
          e,
          i = this._dimName,
          n = this.ecModel,
          r = this.getAxisModel(),
          a = "x" === i || "y" === i;
      a ? (e = "gridIndex", t = "x" === i ? "y" : "x") : (e = "polarIndex", t = "angle" === i ? "radius" : "angle");
      var o;
      return n.eachComponent(t + "Axis", function (t) {
        (t.get(e) || 0) === (r.get(e) || 0) && (o = t);
      }), o;
    },
    getMinMaxSpan: function getMinMaxSpan() {
      return n(this._minMaxSpan);
    },
    calculateDataWindow: function calculateDataWindow(t) {
      function e(t, e, i, n, r) {
        var o = r ? "Span" : "ValueSpan";
        nI(0, t, i, "all", h["min" + o], h["max" + o]);

        for (var s = 0; 2 > s; s++) e[s] = wo(t[s], i, n, !0), r && (e[s] = a.parse(e[s]));
      }

      var i,
          n = this._dataExtent,
          r = this.getAxisModel(),
          a = r.axis.scale,
          o = this._dataZoomModel.getRangePropMode(),
          s = [0, 100],
          l = [],
          u = [];

      rI(["start", "end"], function (e, r) {
        var h = t[e],
            c = t[e + "Value"];
        "percent" === o[r] ? (null == h && (h = s[r]), c = a.parse(wo(h, s, n))) : (i = !0, c = null == c ? n[r] : a.parse(c), h = wo(c, n, s)), u[r] = c, l[r] = h;
      }), aI(u), aI(l);
      var h = this._minMaxSpan;
      return i ? e(u, l, n, s, !1) : e(l, u, s, n, !0), {
        valueWindow: u,
        percentWindow: l
      };
    },
    reset: function reset(t) {
      if (t === this._dataZoomModel) {
        var e = this.getTargetSeriesModels();
        this._dataExtent = yp(this, this._dimName, e), wp(this);
        var i = this.calculateDataWindow(t.settledOption);
        this._valueWindow = i.valueWindow, this._percentWindow = i.percentWindow, _p(this);
      }
    },
    restore: function restore(t) {
      t === this._dataZoomModel && (this._valueWindow = this._percentWindow = null, _p(this, !0));
    },
    filterData: function filterData(t) {
      function e(t) {
        return t >= a[0] && t <= a[1];
      }

      if (t === this._dataZoomModel) {
        var i = this._dimName,
            n = this.getTargetSeriesModels(),
            r = t.get("filterMode"),
            a = this._valueWindow;
        "none" !== r && rI(n, function (t) {
          var n = t.getData(),
              o = n.mapDimension(i, !0);
          o.length && ("weakFilter" === r ? n.filterSelf(function (t) {
            for (var e, i, r, s = 0; s < o.length; s++) {
              var l = n.get(o[s], t),
                  u = !isNaN(l),
                  h = l < a[0],
                  c = l > a[1];
              if (u && !h && !c) return !0;
              u && (r = !0), h && (e = !0), c && (i = !0);
            }

            return r && e && i;
          }) : rI(o, function (i) {
            if ("empty" === r) t.setData(n = n.map(i, function (t) {
              return e(t) ? t : 0 / 0;
            }));else {
              var o = {};
              o[i] = a, n.selectRange(o);
            }
          }), rI(o, function (t) {
            n.setApproximateExtent(a, t);
          }));
        });
      }
    }
  };
  var sI = f,
      lI = iI,
      uI = Tu({
    type: "dataZoom",
    dependencies: ["xAxis", "yAxis", "zAxis", "radiusAxis", "angleAxis", "singleAxis", "series"],
    defaultOption: {
      zlevel: 0,
      z: 4,
      orient: null,
      xAxisIndex: null,
      yAxisIndex: null,
      filterMode: "filter",
      throttle: null,
      start: 0,
      end: 100,
      startValue: null,
      endValue: null,
      minSpan: null,
      maxSpan: null,
      minValueSpan: null,
      maxValueSpan: null,
      rangeMode: null
    },
    init: function init(t, e, i) {
      this._dataIntervalByAxis = {}, this._dataInfo = {}, this._axisProxies = {}, this.textStyleModel, this._autoThrottle = !0, this._rangePropMode = ["percent", "percent"];
      var n = bp(t);
      this.settledOption = n, this.mergeDefaultAndTheme(t, i), this.doInit(n);
    },
    mergeOption: function mergeOption(t) {
      var e = bp(t);
      r(this.option, t, !0), r(this.settledOption, e, !0), this.doInit(e);
    },
    doInit: function doInit(t) {
      var e = this.option;
      qp.canvasSupported || (e.realtime = !1), this._setDefaultThrottle(t), Sp(this, t);
      var i = this.settledOption;
      sI([["start", "startValue"], ["end", "endValue"]], function (t, n) {
        "value" === this._rangePropMode[n] && (e[t[0]] = i[t[0]] = null);
      }, this), this.textStyleModel = this.getModel("textStyle"), this._resetTarget(), this._giveAxisProxies();
    },
    _giveAxisProxies: function _giveAxisProxies() {
      var t = this._axisProxies;
      this.eachTargetAxis(function (e, i, n, r) {
        var a = this.dependentModels[e.axis][i],
            o = a.__dzAxisProxy || (a.__dzAxisProxy = new oI(e.name, i, this, r));
        t[e.name + "_" + i] = o;
      }, this);
    },
    _resetTarget: function _resetTarget() {
      var t = this.option,
          e = this._judgeAutoMode();

      lI(function (e) {
        var i = e.axisIndex;
        t[i] = tr(t[i]);
      }, this), "axisIndex" === e ? this._autoSetAxisIndex() : "orient" === e && this._autoSetOrient();
    },
    _judgeAutoMode: function _judgeAutoMode() {
      var t = this.option,
          e = !1;
      lI(function (i) {
        null != t[i.axisIndex] && (e = !0);
      }, this);
      var i = t.orient;
      return null == i && e ? "orient" : e ? void 0 : (null == i && (t.orient = "horizontal"), "axisIndex");
    },
    _autoSetAxisIndex: function _autoSetAxisIndex() {
      var t = !0,
          e = this.get("orient", !0),
          i = this.option,
          n = this.dependentModels;

      if (t) {
        var r = "vertical" === e ? "y" : "x";
        n[r + "Axis"].length ? (i[r + "AxisIndex"] = [0], t = !1) : sI(n.singleAxis, function (n) {
          t && n.get("orient", !0) === e && (i.singleAxisIndex = [n.componentIndex], t = !1);
        });
      }

      t && lI(function (e) {
        if (t) {
          var n = [],
              r = this.dependentModels[e.axis];
          if (r.length && !n.length) for (var a = 0, o = r.length; o > a; a++) "category" === r[a].get("type") && n.push(a);
          i[e.axisIndex] = n, n.length && (t = !1);
        }
      }, this), t && this.ecModel.eachSeries(function (t) {
        this._isSeriesHasAllAxesTypeOf(t, "value") && lI(function (e) {
          var n = i[e.axisIndex],
              r = t.get(e.axisIndex),
              a = t.get(e.axisId),
              o = t.ecModel.queryComponents({
            mainType: e.axis,
            index: r,
            id: a
          })[0];
          r = o.componentIndex, u(n, r) < 0 && n.push(r);
        });
      }, this);
    },
    _autoSetOrient: function _autoSetOrient() {
      var t;
      this.eachTargetAxis(function (e) {
        !t && (t = e.name);
      }, this), this.option.orient = "y" === t ? "vertical" : "horizontal";
    },
    _isSeriesHasAllAxesTypeOf: function _isSeriesHasAllAxesTypeOf(t, e) {
      var i = !0;
      return lI(function (n) {
        var r = t.get(n.axisIndex),
            a = this.dependentModels[n.axis][r];
        a && a.get("type") === e || (i = !1);
      }, this), i;
    },
    _setDefaultThrottle: function _setDefaultThrottle(t) {
      if (t.hasOwnProperty("throttle") && (this._autoThrottle = !1), this._autoThrottle) {
        var e = this.ecModel.option;
        this.option.throttle = e.animation && e.animationDurationUpdate > 0 ? 100 : 20;
      }
    },
    getFirstTargetAxisModel: function getFirstTargetAxisModel() {
      var t;
      return lI(function (e) {
        if (null == t) {
          var i = this.get(e.axisIndex);
          i.length && (t = this.dependentModels[e.axis][i[0]]);
        }
      }, this), t;
    },
    eachTargetAxis: function eachTargetAxis(t, e) {
      var i = this.ecModel;
      lI(function (n) {
        sI(this.get(n.axisIndex), function (r) {
          t.call(e, n, r, this, i);
        }, this);
      }, this);
    },
    getAxisProxy: function getAxisProxy(t, e) {
      return this._axisProxies[t + "_" + e];
    },
    getAxisModel: function getAxisModel(t, e) {
      var i = this.getAxisProxy(t, e);
      return i && i.getAxisModel();
    },
    setRawRange: function setRawRange(t) {
      var e = this.option,
          i = this.settledOption;
      sI([["start", "startValue"], ["end", "endValue"]], function (n) {
        (null != t[n[0]] || null != t[n[1]]) && (e[n[0]] = i[n[0]] = t[n[0]], e[n[1]] = i[n[1]] = t[n[1]]);
      }, this), Sp(this, t);
    },
    setCalculatedRange: function setCalculatedRange(t) {
      var e = this.option;
      sI(["start", "startValue", "end", "endValue"], function (i) {
        e[i] = t[i];
      });
    },
    getPercentRange: function getPercentRange() {
      var t = this.findRepresentativeAxisProxy();
      return t ? t.getDataPercentWindow() : void 0;
    },
    getValueRange: function getValueRange(t, e) {
      if (null != t || null != e) return this.getAxisProxy(t, e).getDataValueWindow();
      var i = this.findRepresentativeAxisProxy();
      return i ? i.getDataValueWindow() : void 0;
    },
    findRepresentativeAxisProxy: function findRepresentativeAxisProxy(t) {
      if (t) return t.__dzAxisProxy;
      var e = this._axisProxies;

      for (var i in e) if (e.hasOwnProperty(i) && e[i].hostedBy(this)) return e[i];

      for (var i in e) if (e.hasOwnProperty(i) && !e[i].hostedBy(this)) return e[i];
    },
    getRangePropMode: function getRangePropMode() {
      return this._rangePropMode.slice();
    }
  }),
      hI = w_.extend({
    type: "dataZoom",
    render: function render(t, e, i) {
      this.dataZoomModel = t, this.ecModel = e, this.api = i;
    },
    getTargetCoordInfo: function getTargetCoordInfo() {
      function t(t, e, i, n) {
        for (var r, a = 0; a < i.length; a++) if (i[a].model === t) {
          r = i[a];
          break;
        }

        r || i.push(r = {
          model: t,
          axisModels: [],
          coordIndex: n
        }), r.axisModels.push(e);
      }

      var e = this.dataZoomModel,
          i = this.ecModel,
          n = {};
      return e.eachTargetAxis(function (e, r) {
        var a = i.getComponent(e.axis, r);

        if (a) {
          var o = a.getCoordSysModel();
          o && t(o, a, n[o.mainType] || (n[o.mainType] = []), o.componentIndex);
        }
      }, this), n;
    }
  }),
      cI = (uI.extend({
    type: "dataZoom.slider",
    layoutMode: "box",
    defaultOption: {
      show: !0,
      right: "ph",
      top: "ph",
      width: "ph",
      height: "ph",
      left: null,
      bottom: null,
      backgroundColor: "rgba(47,69,84,0)",
      dataBackground: {
        lineStyle: {
          color: "#2f4554",
          width: .5,
          opacity: .3
        },
        areaStyle: {
          color: "rgba(47,69,84,0.3)",
          opacity: .3
        }
      },
      borderColor: "#ddd",
      fillerColor: "rgba(167,183,204,0.4)",
      handleIcon: "M8.2,13.6V3.9H6.3v9.7H3.1v14.9h3.3v9.7h1.8v-9.7h3.3V13.6H8.2z M9.7,24.4H4.8v-1.4h4.9V24.4z M9.7,19.1H4.8v-1.4h4.9V19.1z",
      handleSize: "100%",
      handleStyle: {
        color: "#a7b7cc"
      },
      labelPrecision: null,
      labelFormatter: null,
      showDetail: !0,
      showDataShadow: "auto",
      realtime: !0,
      zoomLock: !1,
      textStyle: {
        color: "#333"
      }
    }
  }), Ey),
      dI = wo,
      fI = Mo,
      pI = y,
      gI = f,
      vI = 7,
      mI = 1,
      yI = 30,
      xI = "horizontal",
      _I = "vertical",
      wI = 5,
      bI = ["line", "bar", "candlestick", "scatter"],
      SI = hI.extend({
    type: "dataZoom.slider",
    init: function init(t, e) {
      this._displayables = {}, this._orient, this._range, this._handleEnds, this._size, this._handleWidth, this._handleHeight, this._location, this._dragging, this._dataShadowInfo, this.api = e;
    },
    render: function render(t, e, i, n) {
      return SI.superApply(this, "render", arguments), pl(this, "_dispatchZoomAction", this.dataZoomModel.get("throttle"), "fixRate"), this._orient = t.get("orient"), this.dataZoomModel.get("show") === !1 ? void this.group.removeAll() : (n && "dataZoom" === n.type && n.from === this.uid || this._buildView(), void this._updateView());
    },
    remove: function remove() {
      SI.superApply(this, "remove", arguments), gl(this, "_dispatchZoomAction");
    },
    dispose: function dispose() {
      SI.superApply(this, "dispose", arguments), gl(this, "_dispatchZoomAction");
    },
    _buildView: function _buildView() {
      var t = this.group;
      t.removeAll(), this._resetLocation(), this._resetInterval();
      var e = this._displayables.barGroup = new uv();
      this._renderBackground(), this._renderHandle(), this._renderDataShadow(), t.add(e), this._positionGroup();
    },
    _resetLocation: function _resetLocation() {
      var t = this.dataZoomModel,
          e = this.api,
          i = this._findCoordRect(),
          n = {
        width: e.getWidth(),
        height: e.getHeight()
      },
          r = this._orient === xI ? {
        right: n.width - i.x - i.width,
        top: n.height - yI - vI,
        width: i.width,
        height: yI
      } : {
        right: vI,
        top: i.y,
        width: yI,
        height: i.height
      },
          a = Qo(t.option);

      f(["right", "top", "width", "height"], function (t) {
        "ph" === a[t] && (a[t] = r[t]);
      });
      var o = Ko(a, n, t.padding);
      this._location = {
        x: o.x,
        y: o.y
      }, this._size = [o.width, o.height], this._orient === _I && this._size.reverse();
    },
    _positionGroup: function _positionGroup() {
      var t = this.group,
          e = this._location,
          i = this._orient,
          n = this.dataZoomModel.getFirstTargetAxisModel(),
          r = n && n.get("inverse"),
          a = this._displayables.barGroup,
          o = (this._dataShadowInfo || {}).otherAxisInverse;
      a.attr(i !== xI || r ? i === xI && r ? {
        scale: o ? [-1, 1] : [-1, -1]
      } : i !== _I || r ? {
        scale: o ? [-1, -1] : [-1, 1],
        rotation: Math.PI / 2
      } : {
        scale: o ? [1, -1] : [1, 1],
        rotation: Math.PI / 2
      } : {
        scale: o ? [1, 1] : [1, -1]
      });
      var s = t.getBoundingRect([a]);
      t.attr("position", [e.x - s.x, e.y - s.y]);
    },
    _getViewExtent: function _getViewExtent() {
      return [0, this._size[0]];
    },
    _renderBackground: function _renderBackground() {
      var t = this.dataZoomModel,
          e = this._size,
          i = this._displayables.barGroup;
      i.add(new cI({
        silent: !0,
        shape: {
          x: 0,
          y: 0,
          width: e[0],
          height: e[1]
        },
        style: {
          fill: t.get("backgroundColor")
        },
        z2: -40
      })), i.add(new cI({
        shape: {
          x: 0,
          y: 0,
          width: e[0],
          height: e[1]
        },
        style: {
          fill: "transparent"
        },
        z2: 0,
        onclick: y(this._onClickPanelClick, this)
      }));
    },
    _renderDataShadow: function _renderDataShadow() {
      var t = this._dataShadowInfo = this._prepareDataShadowInfo();

      if (t) {
        var e = this._size,
            i = t.series,
            n = i.getRawData(),
            r = i.getShadowDim ? i.getShadowDim() : t.otherDim;

        if (null != r) {
          var a = n.getDataExtent(r),
              o = .3 * (a[1] - a[0]);
          a = [a[0] - o, a[1] + o];
          var l,
              u = [0, e[1]],
              h = [0, e[0]],
              c = [[e[0], 0], [0, 0]],
              d = [],
              f = h[1] / (n.count() - 1),
              p = 0,
              g = Math.round(n.count() / e[0]);
          n.each([r], function (t, e) {
            if (g > 0 && e % g) return void (p += f);
            var i = null == t || isNaN(t) || "" === t,
                n = i ? 0 : dI(t, a, u, !0);
            i && !l && e ? (c.push([c[c.length - 1][0], 0]), d.push([d[d.length - 1][0], 0])) : !i && l && (c.push([p, 0]), d.push([p, 0])), c.push([p, n]), d.push([p, n]), p += f, l = i;
          });
          var v = this.dataZoomModel;
          this._displayables.barGroup.add(new Oy({
            shape: {
              points: c
            },
            style: s({
              fill: v.get("dataBackgroundColor")
            }, v.getModel("dataBackground.areaStyle").getAreaStyle()),
            silent: !0,
            z2: -20
          })), this._displayables.barGroup.add(new Ly({
            shape: {
              points: d
            },
            style: v.getModel("dataBackground.lineStyle").getLineStyle(),
            silent: !0,
            z2: -19
          }));
        }
      }
    },
    _prepareDataShadowInfo: function _prepareDataShadowInfo() {
      var t = this.dataZoomModel,
          e = t.get("showDataShadow");

      if (e !== !1) {
        var i,
            n = this.ecModel;
        return t.eachTargetAxis(function (r, a) {
          var o = t.getAxisProxy(r.name, a).getTargetSeriesModels();
          f(o, function (t) {
            if (!(i || e !== !0 && u(bI, t.get("type")) < 0)) {
              var o,
                  s = n.getComponent(r.axis, a).axis,
                  l = Mp(r.name),
                  h = t.coordinateSystem;
              null != l && h.getOtherAxis && (o = h.getOtherAxis(s).inverse), l = t.getData().mapDimension(l), i = {
                thisAxis: s,
                series: t,
                thisDim: r.name,
                otherDim: l,
                otherAxisInverse: o
              };
            }
          }, this);
        }, this), i;
      }
    },
    _renderHandle: function _renderHandle() {
      var t = this._displayables,
          e = t.handles = [],
          i = t.handleLabels = [],
          n = this._displayables.barGroup,
          r = this._size,
          a = this.dataZoomModel;
      n.add(t.filler = new cI({
        draggable: !0,
        cursor: Ip(this._orient),
        drift: pI(this._onDragMove, this, "all"),
        ondragstart: pI(this._showDataInfo, this, !0),
        ondragend: pI(this._onDragEnd, this),
        onmouseover: pI(this._showDataInfo, this, !0),
        onmouseout: pI(this._showDataInfo, this, !1),
        style: {
          fill: a.get("fillerColor"),
          textPosition: "inside"
        }
      })), n.add(new cI({
        silent: !0,
        subPixelOptimize: !0,
        shape: {
          x: 0,
          y: 0,
          width: r[0],
          height: r[1]
        },
        style: {
          stroke: a.get("dataBackgroundColor") || a.get("borderColor"),
          lineWidth: mI,
          fill: "rgba(0,0,0,0)"
        }
      })), gI([0, 1], function (t) {
        var r = lo(a.get("handleIcon"), {
          cursor: Ip(this._orient),
          draggable: !0,
          drift: pI(this._onDragMove, this, t),
          ondragend: pI(this._onDragEnd, this),
          onmouseover: pI(this._showDataInfo, this, !0),
          onmouseout: pI(this._showDataInfo, this, !1)
        }, {
          x: -1,
          y: 0,
          width: 2,
          height: 2
        }),
            o = r.getBoundingRect();
        this._handleHeight = bo(a.get("handleSize"), this._size[1]), this._handleWidth = o.width / o.height * this._handleHeight, r.setStyle(a.getModel("handleStyle").getItemStyle());
        var s = a.get("handleColor");
        null != s && (r.style.fill = s), n.add(e[t] = r);
        var l = a.textStyleModel;
        this.group.add(i[t] = new My({
          silent: !0,
          invisible: !0,
          style: {
            x: 0,
            y: 0,
            text: "",
            textVerticalAlign: "middle",
            textAlign: "center",
            textFill: l.getTextColor(),
            textFont: l.getFont()
          },
          z2: 10
        }));
      }, this);
    },
    _resetInterval: function _resetInterval() {
      var t = this._range = this.dataZoomModel.getPercentRange(),
          e = this._getViewExtent();

      this._handleEnds = [dI(t[0], [0, 100], e, !0), dI(t[1], [0, 100], e, !0)];
    },
    _updateInterval: function _updateInterval(t, e) {
      var i = this.dataZoomModel,
          n = this._handleEnds,
          r = this._getViewExtent(),
          a = i.findRepresentativeAxisProxy().getMinMaxSpan(),
          o = [0, 100];

      nI(e, n, r, i.get("zoomLock") ? "all" : t, null != a.minSpan ? dI(a.minSpan, o, r, !0) : null, null != a.maxSpan ? dI(a.maxSpan, o, r, !0) : null);
      var s = this._range,
          l = this._range = fI([dI(n[0], r, o, !0), dI(n[1], r, o, !0)]);
      return !s || s[0] !== l[0] || s[1] !== l[1];
    },
    _updateView: function _updateView(t) {
      var e = this._displayables,
          i = this._handleEnds,
          n = fI(i.slice()),
          r = this._size;
      gI([0, 1], function (t) {
        var n = e.handles[t],
            a = this._handleHeight;
        n.attr({
          scale: [a / 2, a / 2],
          position: [i[t], r[1] / 2 - a / 2]
        });
      }, this), e.filler.setShape({
        x: n[0],
        y: 0,
        width: n[1] - n[0],
        height: r[1]
      }), this._updateDataInfo(t);
    },
    _updateDataInfo: function _updateDataInfo(t) {
      function e(t) {
        var e = io(n.handles[t].parent, this.group),
            i = ro(0 === t ? "right" : "left", e),
            s = this._handleWidth / 2 + wI,
            l = no([c[t] + (0 === t ? -s : s), this._size[1] / 2], e);
        r[t].setStyle({
          x: l[0],
          y: l[1],
          textVerticalAlign: a === xI ? "middle" : i,
          textAlign: a === xI ? i : "center",
          text: o[t]
        });
      }

      var i = this.dataZoomModel,
          n = this._displayables,
          r = n.handleLabels,
          a = this._orient,
          o = ["", ""];

      if (i.get("showDetail")) {
        var s = i.findRepresentativeAxisProxy();

        if (s) {
          var l = s.getAxisModel().axis,
              u = this._range,
              h = t ? s.calculateDataWindow({
            start: u[0],
            end: u[1]
          }).valueWindow : s.getDataValueWindow();
          o = [this._formatLabel(h[0], l), this._formatLabel(h[1], l)];
        }
      }

      var c = fI(this._handleEnds.slice());
      e.call(this, 0), e.call(this, 1);
    },
    _formatLabel: function _formatLabel(t, e) {
      var i = this.dataZoomModel,
          n = i.get("labelFormatter"),
          r = i.get("labelPrecision");
      (null == r || "auto" === r) && (r = e.getPixelPrecision());
      var a = null == t || isNaN(t) ? "" : "category" === e.type || "time" === e.type ? e.scale.getLabel(Math.round(t)) : t.toFixed(Math.min(r, 20));
      return w(n) ? n(t, a) : b(n) ? n.replace("{value}", a) : a;
    },
    _showDataInfo: function _showDataInfo(t) {
      t = this._dragging || t;
      var e = this._displayables.handleLabels;
      e[0].attr("invisible", !t), e[1].attr("invisible", !t);
    },
    _onDragMove: function _onDragMove(t, e, i, n) {
      this._dragging = !0, Mg(n.event);

      var r = this._displayables.barGroup.getLocalTransform(),
          a = no([e, i], r, !0),
          o = this._updateInterval(t, a[0]),
          s = this.dataZoomModel.get("realtime");

      this._updateView(!s), o && s && this._dispatchZoomAction();
    },
    _onDragEnd: function _onDragEnd() {
      this._dragging = !1, this._showDataInfo(!1);
      var t = this.dataZoomModel.get("realtime");
      !t && this._dispatchZoomAction();
    },
    _onClickPanelClick: function _onClickPanelClick(t) {
      var e = this._size,
          i = this._displayables.barGroup.transformCoordToLocal(t.offsetX, t.offsetY);

      if (!(i[0] < 0 || i[0] > e[0] || i[1] < 0 || i[1] > e[1])) {
        var n = this._handleEnds,
            r = (n[0] + n[1]) / 2,
            a = this._updateInterval("all", i[0] - r);

        this._updateView(), a && this._dispatchZoomAction();
      }
    },
    _dispatchZoomAction: function _dispatchZoomAction() {
      var t = this._range;
      this.api.dispatchAction({
        type: "dataZoom",
        from: this.uid,
        dataZoomId: this.dataZoomModel.id,
        start: t[0],
        end: t[1]
      });
    },
    _findCoordRect: function _findCoordRect() {
      var t;

      if (gI(this.getTargetCoordInfo(), function (e) {
        if (!t && e.length) {
          var i = e[0].model.coordinateSystem;
          t = i.getRect && i.getRect();
        }
      }), !t) {
        var e = this.api.getWidth(),
            i = this.api.getHeight();
        t = {
          x: .2 * e,
          y: .2 * i,
          width: .6 * e,
          height: .6 * i
        };
      }

      return t;
    }
  });
  yu({
    getTargetSeries: function getTargetSeries(t) {
      var e = N();
      return t.eachComponent("dataZoom", function (t) {
        t.eachTargetAxis(function (t, i, n) {
          var r = n.getAxisProxy(t.name, i);
          f(r.getTargetSeriesModels(), function (t) {
            e.set(t.uid, t);
          });
        });
      }), e;
    },
    modifyOutputEnd: !0,
    overallReset: function overallReset(t, e) {
      t.eachComponent("dataZoom", function (t) {
        t.eachTargetAxis(function (t, i, n) {
          n.getAxisProxy(t.name, i).reset(n, e);
        }), t.eachTargetAxis(function (t, i, n) {
          n.getAxisProxy(t.name, i).filterData(n, e);
        });
      }), t.eachComponent("dataZoom", function (t) {
        var e = t.findRepresentativeAxisProxy(),
            i = e.getDataPercentWindow(),
            n = e.getDataValueWindow();
        t.setCalculatedRange({
          start: i[0],
          end: i[1],
          startValue: n[0],
          endValue: n[1]
        });
      });
    }
  }), _u("dataZoom", function (t, e) {
    var i = gp(y(e.eachComponent, e, "dataZoom"), iI, function (t, e) {
      return t.get(e.axisIndex);
    }),
        n = [];
    e.eachComponent({
      mainType: "dataZoom",
      query: t
    }, function (t) {
      n.push.apply(n, i(t).nodes);
    }), f(n, function (e) {
      e.setRawRange({
        start: t.start,
        end: t.end,
        startValue: t.startValue,
        endValue: t.endValue
      });
    });
  }), uI.extend({
    type: "dataZoom.inside",
    defaultOption: {
      disabled: !1,
      zoomLock: !1,
      zoomOnMouseWheel: !0,
      moveOnMouseMove: !0,
      moveOnMouseWheel: !1,
      preventDefaultMouseMove: !0
    }
  });
  var MI = "\x00_ec_interaction_mutex";
  _u({
    type: "takeGlobalCursor",
    event: "globalCursorTaken",
    update: "update"
  }, function () {}), c(Ap, mg);
  var II = "\x00_ec_dataZoom_roams",
      CI = y,
      TI = hI.extend({
    type: "dataZoom.inside",
    init: function init() {
      this._range;
    },
    render: function render(t, e, i) {
      TI.superApply(this, "render", arguments), this._range = t.getPercentRange(), f(this.getTargetCoordInfo(), function (e, n) {
        var r = p(e, function (t) {
          return Fp(t.model);
        });
        f(e, function (e) {
          var a = e.model,
              o = {};
          f(["pan", "zoom", "scrollMove"], function (t) {
            o[t] = CI(AI[t], this, e, n);
          }, this), Rp(i, {
            coordId: Fp(a),
            allCoordIds: r,
            containsPoint: function containsPoint(t, e, i) {
              return a.coordinateSystem.containPoint([e, i]);
            },
            dataZoomId: t.id,
            dataZoomModel: t,
            getRange: o
          });
        }, this);
      }, this);
    },
    dispose: function dispose() {
      Np(this.api, this.dataZoomModel.id), TI.superApply(this, "dispose", arguments), this._range = null;
    }
  }),
      AI = {
    zoom: function zoom(t, e, i, n) {
      var r = this._range,
          a = r.slice(),
          o = t.axisModels[0];

      if (o) {
        var s = DI[e](null, [n.originX, n.originY], o, i, t),
            l = (s.signal > 0 ? s.pixelStart + s.pixelLength - s.pixel : s.pixel - s.pixelStart) / s.pixelLength * (a[1] - a[0]) + a[0],
            u = Math.max(1 / n.scale, 0);
        a[0] = (a[0] - l) * u + l, a[1] = (a[1] - l) * u + l;
        var h = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
        return nI(0, a, [0, 100], 0, h.minSpan, h.maxSpan), this._range = a, r[0] !== a[0] || r[1] !== a[1] ? a : void 0;
      }
    },
    pan: Xp(function (t, e, i, n, r, a) {
      var o = DI[n]([a.oldX, a.oldY], [a.newX, a.newY], e, r, i);
      return o.signal * (t[1] - t[0]) * o.pixel / o.pixelLength;
    }),
    scrollMove: Xp(function (t, e, i, n, r, a) {
      var o = DI[n]([0, 0], [a.scrollDelta, a.scrollDelta], e, r, i);
      return o.signal * (t[1] - t[0]) * a.scrollDelta;
    })
  },
      DI = {
    grid: function grid(t, e, i, n, r) {
      var a = i.axis,
          o = {},
          s = r.model.coordinateSystem.getRect();
      return t = t || [0, 0], "x" === a.dim ? (o.pixel = e[0] - t[0], o.pixelLength = s.width, o.pixelStart = s.x, o.signal = a.inverse ? 1 : -1) : (o.pixel = e[1] - t[1], o.pixelLength = s.height, o.pixelStart = s.y, o.signal = a.inverse ? -1 : 1), o;
    },
    polar: function polar(t, e, i, n, r) {
      var a = i.axis,
          o = {},
          s = r.model.coordinateSystem,
          l = s.getRadiusAxis().getExtent(),
          u = s.getAngleAxis().getExtent();
      return t = t ? s.pointToCoord(t) : [0, 0], e = s.pointToCoord(e), "radiusAxis" === i.mainType ? (o.pixel = e[0] - t[0], o.pixelLength = l[1] - l[0], o.pixelStart = l[0], o.signal = a.inverse ? 1 : -1) : (o.pixel = e[1] - t[1], o.pixelLength = u[1] - u[0], o.pixelStart = u[0], o.signal = a.inverse ? -1 : 1), o;
    },
    singleAxis: function singleAxis(t, e, i, n, r) {
      var a = i.axis,
          o = r.model.coordinateSystem.getRect(),
          s = {};
      return t = t || [0, 0], "horizontal" === a.orient ? (s.pixel = e[0] - t[0], s.pixelLength = o.width, s.pixelStart = o.x, s.signal = a.inverse ? 1 : -1) : (s.pixel = e[1] - t[1], s.pixelLength = o.height, s.pixelStart = o.y, s.signal = a.inverse ? -1 : 1), s;
    }
  };
  t.version = hw, t.dependencies = cw, t.PRIORITY = Mw, t.init = hu, t.connect = cu, t.disConnect = du, t.disconnect = Zw, t.dispose = fu, t.getInstanceByDom = pu, t.getInstanceById = gu, t.registerTheme = vu, t.registerPreprocessor = mu, t.registerProcessor = yu, t.registerPostUpdate = xu, t.registerAction = _u, t.registerCoordinateSystem = wu, t.getCoordinateSystemDimensions = bu, t.registerLayout = Su, t.registerVisual = Mu, t.registerLoading = Cu, t.extendComponentModel = Tu, t.extendComponentView = Au, t.extendSeriesModel = Du, t.extendChartView = ku, t.setCanvasCreator = Pu, t.registerMap = Ou, t.getMap = Lu, t.dataTool = Xw, t.zrender = sm, t.number = yx, t.format = Cx, t.throttle = fl, t.helper = Ub, t.matrix = Pg, t.vector = gg, t.color = Kg, t.parseGeoJSON = qb, t.parseGeoJson = Jb, t.util = tS, t.graphic = eS, t.List = nb, t.Model = po, t.Axis = Qb, t.env = qp;
});
},{isPage:false,isComponent:false,currentFile:'modules/trails/miniprogram_npm/@tencent/ec-canvas/echarts.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/miniprogram_npm/@tencent/ec-canvas/wx-canvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass");exports.default=function(){return t((function t(n,i,a,c){e(this,t),this.ctx=n,this.canvasId=i,this.chart=null,this.isNew=a,a?this.canvasNode=c:this._initStyle(n),this._initEvent()}),[{key:"getContext",value:function(e){if("2d"===e)return this.ctx}},{key:"setChart",value:function(e){this.chart=e}},{key:"attachEvent",value:function(){}},{key:"detachEvent",value:function(){}},{key:"_initCanvas",value:function(e,t){e.util.getContext=function(){return t},e.util.$override("measureText",(function(e,n){return t.font=n||"12px sans-serif",t.measureText(e)}))}},{key:"_initStyle",value:function(e){var t=arguments,n=["fillStyle","strokeStyle","globalAlpha","textAlign","textBaseAlign","shadow","lineWidth","lineCap","lineJoin","lineDash","miterLimit","fontSize"];n.forEach((function(t){Object.defineProperty(e,t,{set:function(n){("fillStyle"!==t&&"strokeStyle"!==t||"none"!==n&&null!==n)&&e["set".concat(t.charAt(0).toUpperCase()).concat(t.slice(1))](n)}})})),e.createRadialGradient=function(){return e.createCircularGradient(t)}}},{key:"_initEvent",value:function(){var e=this;this.event={};[{wxName:"touchStart",ecName:"mousedown"},{wxName:"touchMove",ecName:"mousemove"},{wxName:"touchEnd",ecName:"mouseup"},{wxName:"touchEnd",ecName:"click"}].forEach((function(t){e.event[t.wxName]=function(n){var i=n.touches[0];e.chart.getZr().handler.dispatch(t.ecName,{zrX:"tap"===t.wxName?i.clientX:i.x,zrY:"tap"===t.wxName?i.clientY:i.y})}}))}},{key:"width",get:function(){return this.canvasNode?this.canvasNode.width:0},set:function(e){this.canvasNode&&(this.canvasNode.width=e)}},{key:"height",get:function(){return this.canvasNode?this.canvasNode.height:0},set:function(e){this.canvasNode&&(this.canvasNode.height=e)}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/miniprogram_npm/@tencent/ec-canvas/wx-canvas.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/lifeserver/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.haversineDistance=I,exports.request=l,exports.requestAlongWayByAlongPoi=function(e,t,n,a,r){return p.apply(this,arguments)},exports.requestDPDetail=function(e,t){var r={finished:!0,semantic:null,searchType:{subType:"POI_RICH",type:"POI"},keyword:null,skipMode:!1,reqHead:null,appHead:null,queryType:0,busiDetail:JSON.stringify({needUrl:!0,poiType:0,uid:e})};return new Promise(function(){var e=a(n.default.mark((function e(a,o){var c,s;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,l("https://gw.tai.qq.com/searchsvc/wecarsearch",r);case 3:if(!((c=e.sent).data&&c.data.searchRspDataList&&c.data.searchRspDataList.length)){e.next=11;break}return e.next=7,g(c.data.searchRspDataList[0].baseData,t);case 7:s=e.sent,a(s),e.next=12;break;case 11:o("error");case 12:e.next=17;break;case 14:e.prev=14,e.t0=e.catch(0),o(e.t0);case 17:case"end":return e.stop()}}),e,null,[[0,14]])})));return function(t,n){return e.apply(this,arguments)}}())},exports.requestLbsType=function(e){return x.apply(this,arguments)},exports.requestQrcode=function(e){return m.apply(this,arguments)},exports.rsearchAlongDPData=function(e,t,n,a,r){return d.apply(this,arguments)},exports.searchDPData=function(e,t,r,o){var c={finished:!0,semantic:null,searchType:{subType:"POI_NEARBY_DIANPING",type:"POI"},keyword:e,skipMode:!1,reqHead:null,appHead:null,queryType:0,busiDetail:JSON.stringify({location:{cityName:"",curPos:{lat:t,lng:r}},commonAssistParam:{range:o},cutPage:{pageNum:0,resultNum:50},searchWord:e})};return new Promise(function(){var e=a(n.default.mark((function e(t,a){var r,o;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,l("https://gw.tai.qq.com/searchsvc/wecarsearch",c);case 3:(r=e.sent)&&r.data&&0===r.data.errCode?(o=h(r.data.searchRspDataList[0].baseData),t(o)):a("error"),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),a(e.t0);case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t,n){return e.apply(this,arguments)}}())},exports.searchRouteData=function(e){return f.apply(this,arguments)},exports.setChannelId=function(e){r=e},exports.setIsPhoneEnv=function(){u=!0},exports.setWecarId=function(e){o=e};var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),n=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../@babel/runtime/helpers/asyncToGenerator");var r,o,c=getApp({allowDefault:!0}).tms.md5,s=wx.getSystemInfoSync().platform,i=wx.getLogManager({level:1}),u=!1;function l(e,t){return new Promise(function(){var o=a(n.default.mark((function a(o,l){var p,d,f,m,h;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!u&&"devtools"!==s){n.next=20;break}if(p=(new Date).getTime(),d=Math.floor(1e6*Math.random()),f="".concat(p,"-").concat(d),n.t0=f,n.t1=r,n.t1){n.next=10;break}return n.next=9,b();case 9:n.t1=n.sent;case 10:n.t2=n.t1,n.t3=p,n.t4=T(16),m={"X-TAI-Version":4,"X-TAI-SeqId":n.t0,"X-TAI-ChannelId":n.t2,"X-TAI-ClientId":"mycar","X-TAI-Timestamp":n.t3,"X-TAI-Nonce":n.t4},h="X-TAI-Version=".concat(m["X-TAI-Version"],";X-TAI-SeqId=").concat(m["X-TAI-SeqId"],";X-TAI-ChannelId=").concat(m["X-TAI-ChannelId"],";X-TAI-ClientId=").concat(m["X-TAI-ClientId"],";X-TAI-Timestamp=").concat(m["X-TAI-Timestamp"],";X-TAI-Nonce=").concat(m["X-TAI-Nonce"]),m["X-TAI-ValidSign"]=c(h),i.log({key:"taarequest",path:e,header:m,param:t}),wx.request({header:m,url:e,data:t,method:"post",success:function(e){o(e.data)},fail:function(e){l(e)}}),n.next=21;break;case 20:wx.request({url:e,data:t,method:"TAA",success:function(e){o(e.data)},fail:function(e){l(e)}});case 21:case"end":return n.stop()}}),a)})));return function(e,t){return o.apply(this,arguments)}}())}function p(){return(p=a(n.default.mark((function e(t,a,c,s,i){var u,p,d;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=JSON.parse(t),p=[],u.forEach((function(e){p.push({lat:e.latitude,lon:e.longitude})})),r&&o){e.next=6;break}return e.next=6,Promise.all([b(),k()]);case 6:return d={header:{wecarId:o,channel:r,traceId:(new Date).getTime()},fromLocation:{lat:a,lon:c},toLocation:{lat:s,lon:i},passLocations:p},e.abrupt("return",l("https://gw.tai.qq.com/navisvc/twoPointsDist",d));case 8:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function d(){return(d=a(n.default.mark((function e(t,r,o,c,s){var i,u,p;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(null!=o&&null!=c){e.next=6;break}return e.next=3,w(wx.getLocation)({type:"gcj02"});case 3:i=e.sent,e.next=7;break;case 6:i={latitude:o,longitude:c};case 7:return u=y(s,i),console.log("findNearestPointIndex:",s.length,"---",u),p={finished:!0,semantic:null,searchType:{subType:"POI_ALONG",type:"POI"},keyword:t,skipMode:!1,reqHead:null,appHead:null,queryType:0,busiDetail:JSON.stringify({reqType:2,gpsReq:{index:0,searchWord:t,points:[]},routeReq:{needUrl:!0,fromSource:"car",index:u,searchWord:t,curPos:{lat:i.latitude,lng:i.longitude},routeId:r}})},e.abrupt("return",new Promise(function(){var e=a(n.default.mark((function e(t,a){var o,c;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,l("https://gw.tai.qq.com/searchsvc/wecarsearch",p);case 3:(o=e.sent)&&o.data&&0===o.data.errCode?(c=h(o.data.searchRspDataList[0].baseData,r),t(c)):a("error"),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),a(e.t0);case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t,n){return e.apply(this,arguments)}}()));case 11:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function f(){return(f=a(n.default.mark((function e(t){var c;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r&&o){e.next=3;break}return e.next=3,Promise.all([b(),k()]);case 3:return c={channel:r,packageName:"",protoVersion:"1.0.0",routeId:t,traceId:(new Date).getTime(),userId:"",wecarId:o},e.abrupt("return",new Promise(function(){var e=a(n.default.mark((function e(t,a){var r;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,l("https://gw.tai.qq.com/navisvc/getNaviRouteData",c);case 3:r=e.sent,t(r),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),a(e.t0);case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t,n){return e.apply(this,arguments)}}()));case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function m(){return(m=a(n.default.mark((function e(t){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r&&o){e.next=3;break}return e.next=3,Promise.all([b(),k()]);case 3:return t.channelId=r,t.wecarId=o,e.abrupt("return",new Promise(function(){var e=a(n.default.mark((function e(a,r){var o;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,l("https://gw.tai.qq.com/wxilinkdevicesvc/getDianPingQrcode",t);case 3:o=e.sent,a(o),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),r(e.t0);case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t,n){return e.apply(this,arguments)}}()));case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function h(e,t){var n=JSON.parse(e);console.log(n);var a=n.poiInfoList,r=n.poiExtraInfoList,o=[],c=["全部美食"],s=0,i=0,u=Number.MAX_SAFE_INTEGER,l=1,p=Number.MAX_SAFE_INTEGER;return a.forEach((function(e,n){var a={};null===e.wxProgInfo||e.wxProgInfo.length;var d=JSON.parse(e.wxProgInfo[0].extInfo);a.price=Number(d.avgPrice),a.starLevel=Number(d.starLevel),d.RecommendPicUrl?a.pic=d.RecommendPicUrl:a.pic="",a.poiId=e.uid,a.name=e.name,a.distance=e.distance,a.type="";for(var f=e.catalog.split(":"),m=1;m<f.length;m++)a.type+=f[m]+":",c.push(f[m]);a.type=a.type.substr(0,a.type.length-1),a.point=e.point,a.addr=e.addr,a.tag=0,r[n].deltaTime<p&&(p=r[n].deltaTime,l=s),r[n].arriveTime<u&&(u=r[n].arriveTime,i=s),t&&(a.deltaTime=r[n].deltaTime,a.deltaDistance=r[n].deltaDistance,a.arriveTime=r[n].arriveTime),o.push(a),s+=1})),t&&o.length&&(o[i].tag=2,o[l].tag=3),o}function g(e,t){return v.apply(this,arguments)}function v(){return(v=a(n.default.mark((function e(t,a){var r,o,c,s,i,u,l,p,d,f,m,h,g,v,x,y,b,k,T,q,P,A,D,M,N,S,C,X,L,O,R,E,W;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=JSON.parse(t),console.log("baseDatabaseData",r),o=r.poiInfo,c=o.name,s=o.phone,i=o.addr,u=o.catalog,l=o.wxProgInfo,p=o.rawRichInfo,d=l.find((function(e){return"wx734c1ad7b3562129"===e.id})),d&&JSON.parse(d.extInfo)||{},f=JSON.parse(p),m=f.poiinfo,console.log("progInfoprogInfo",d),console.log("richInforichInfo",f),h=m.lat,g=m.lng,null!=a){e.next=17;break}return e.next=15,w(wx.getLocation)({type:"gcj02"});case 15:v=e.sent,a=1e3*I(h,g,v.latitude,v.longitude);case 17:if(x=m.restaurant&&m.restaurant.dianping?m.restaurant.dianping:null,y=m.bangdan,b=m.bangdan_new,k=[],x&&x.recommend_menu&&x.recommend_menu.length&&(k=x.recommend_menu),T=[],m.comment&&m.comment.length&&(m.comment.forEach((function(e){e.comment_content_text=e.comment_content.join(""),e.comment_time_text=_(new Date(1e3*e.comment_time))})),T=m.comment),q="",P=!1,A=!1,x&&x.booking&&1===x.booking.bookable&&(P=!0),x&&x.queue&&1===x.queue.queueable&&(A=!0),x&&x.shop_info_url&&x.shop_info_url.app_url?(D=/shopuuid=([^&]+)/.exec(x.shop_info_url.app_url))&&(M=D[1],q="/pages/poi/poi?shopUuid="+M):m.comments_more&&m.comments_more.app_url&&(D=/referid=([^&]+)/.exec(m.comments_more.app_url))&&(M=D[1],q="/pages/poi/poi?shopUuid="+M),N="",(S=m.scenery&&m.scenery.recommend?m.scenery.recommend:null)&&S.scenery_grade&&/^A+$/.test(S.scenery_grade)&&(N=S.scenery_grade.split("A").length-1+"A"),C=[],S&&S.tags&&S.tags.forEach((function(e){N&&e==N+"景区"||C.push({name:e})})),X={},!m.miniapp_info||!m.miniapp_info.op_wx_app){e.next=46;break}L=0;case 38:if(!(L<m.miniapp_info.op_wx_app.length)){e.next=46;break}if("wx"!=(O=m.miniapp_info.op_wx_app[L]).platform||!O.service||!O.service.length){e.next=43;break}return X=O,e.abrupt("break",46);case 43:L++,e.next=38;break;case 46:return R={},m.audio&&m.audio.scenery&&m.audio.scenery.op_tts_audio&&m.audio.scenery.op_tts_audio.audio_bags&&m.audio.scenery.op_tts_audio.audio_bags.forEach((function(e){e.speaker_intro&&e.audio&&e.audio.length&&(R=e)})),E=[],S&&S.collections&&(E=S.collections),W=[],m.pic&&m.pic.length&&(W=m.pic),m.head&&m.head.pic_url&&(W.length&&m.head.pic_url==W[0].pic_url||W.unshift(m.head)),e.abrupt("return",{title:c,address:i,imagelen:W.length,phoneNumber:s?s.split(";"):[],imageSrc:W.length?W[0].pic_url:"https://moss.tai.qq.com/mini-template/placeholder.png",pics:W,rate:(n=void 0,J=void 0,U=void 0,H=void 0,H=null===(n=m.common)||void 0===n||null===(J=n.mark_score)||void 0===J?void 0:J.level_1,Number(H||(null===(U=m.common)||void 0===U?void 0:U.star_level)||0)),price:"¥".concat(m.common.avg_price,"/人"),commentNum:m.common.dp_review_count,type:[x&&x.categories&&x.categories.join("/")||u.replace(/\:/g,"/")],rankText:y&&y[0]?"".concat(y[0].bname,"第").concat(y[0].rank,"名"):b&&b[0]?"".concat(b[0].ranklist_name,"第").concat(b[0].poi_order,"名"):"",timeType:"营业时间",timeNum:m.common.open_time.replace(/\n/g," "),latitude:h,longitude:g,distance:parseFloat(a)>1e3?"".concat((a/1e3).toFixed(2),"公里"):"".concat(parseInt(a),"米"),rank:"",tag:m.external_tags&&m.external_tags.dianping&&m.external_tags.dianping.details?m.external_tags.dianping.details:[],evaluationTag:m.tags?m.tags:[],recommend:k,evaluations:T,bookable:P,queueable:A,qrcodeurl:q,scenery_grade:N,scenery_tag:C,miniapp:X,scenery_audio:R,collections:E});case 54:case"end":return e.stop()}var n,J,U,H}),e)})))).apply(this,arguments)}function x(){return(x=a(n.default.mark((function e(t){var r;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={title:t.title,location:"".concat(t.lat,",").concat(t.lng)},e.abrupt("return",new Promise(function(){var e=a(n.default.mark((function e(t,a){var o;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,l("https://gw.tai.qq.com/MobileCarMsgServer/getPoiInformation",r);case 3:o=e.sent,t(o),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),a(e.t0);case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t,n){return e.apply(this,arguments)}}()));case 2:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function w(e){return function(n){for(var a=arguments.length,r=new Array(a>1?a-1:0),o=1;o<a;o++)r[o-1]=arguments[o];return new Promise((function(a,o){e.apply(void 0,[t(t({},n),{},{success:a,fail:o})].concat(r))}))}}function I(e,t,n,a){var r=(n-e)*(Math.PI/180),o=(a-t)*(Math.PI/180),c=Math.sin(r/2)*Math.sin(r/2)+Math.cos(e*Math.PI/180)*Math.cos(n*Math.PI/180)*Math.sin(o/2)*Math.sin(o/2);return 6371*(2*Math.atan2(Math.sqrt(c),Math.sqrt(1-c)))}function y(e,t){for(var n=0,a=e.length-1;n<a;){var r=Math.floor((n+a)/2),o=e[r],c=e[r+1];I(o.lat,o.lng,t.latitude,t.longitude)<I(c.lat,c.lng,t.latitude,t.longitude)?a=r:n=r+1}return n}function _(e){return"".concat(e.getFullYear(),"年").concat(e.getMonth()+1,"月").concat(e.getDate(),"日")}function b(){return new Promise((function(e,t){wx.canIUse("getMossApi")?(console.log("----支持----getMossChannel----:"),wx.getMossApi({type:"image-compress",success:function(n){console.log("-----getMossChannel----success:",n);var a=n.url.match(/channel=(\S*)(?=&)/);a.length>=2?(r=a[1].split("&")[0],e(r)):t("")},fail:function(e){console.log("-----getMossChannel----fail:",e),t("")},complete:function(){}})):(console.log("-不支持----getMossChannel----:"),e(r="009000"))}))}function k(){return new Promise((function(e,t){wx.canIUse("getWeCarID")?(console.log("----支持----getWeCarID----"),wx.getWeCarID({success:function(t){console.log("-----getWeCarID----success:",t),o=t.wecarId,e(o)},fail:function(e){console.log("-----getWeCarID----fail:",e),t("")}})):(console.log("----不支持----getWeCarID----"),e(o="0123456789"))}))}function T(e){for(var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n="",a=0;a<e;a++)n+=t.charAt(Math.floor(Math.random()*t.length));return n}
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/lifeserver/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/qyindex/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.request=u,exports.sendDiss=function(e){return i.apply(this,arguments)},exports.setChannelId=function(e){r=e},exports.setIsPhoneEnv=function(){c=!0};require("../../../../@babel/runtime/helpers/objectSpread2");var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../@babel/runtime/helpers/asyncToGenerator");var r,a=getApp({allowDefault:!0}).tms.md5,o=wx.getSystemInfoSync().platform,s=wx.getLogManager({level:1}),c=!1;function u(e,u){return new Promise(function(){var i=n(t.default.mark((function n(i,f){var p,d,h,I,m;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!c&&"devtools"!==o){t.next=20;break}if(p=(new Date).getTime(),d=Math.floor(1e6*Math.random()),h="".concat(p,"-").concat(d),t.t0=h,t.t1=r,t.t1){t.next=10;break}return t.next=9,new Promise((function(e,t){wx.canIUse("getMossApi")?(console.log("----支持----getMossChannel----:"),wx.getMossApi({type:"image-compress",success:function(n){console.log("-----getMossChannel----success:",n);var a=n.url.match(/channel=(\S*)(?=&)/);a.length>=2?(r=a[1].split("&")[0],e(r)):t("")},fail:function(e){console.log("-----getMossChannel----fail:",e),t("")},complete:function(){}})):(console.log("-不支持----getMossChannel----:"),e(r="009000"))}));case 9:t.t1=t.sent;case 10:t.t2=t.t1,t.t3=p,t.t4=l(16),I={"X-TAI-Version":4,"X-TAI-SeqId":t.t0,"X-TAI-ChannelId":t.t2,"X-TAI-ClientId":"mycar","X-TAI-Timestamp":t.t3,"X-TAI-Nonce":t.t4},m="X-TAI-Version=".concat(I["X-TAI-Version"],";X-TAI-SeqId=").concat(I["X-TAI-SeqId"],";X-TAI-ChannelId=").concat(I["X-TAI-ChannelId"],";X-TAI-ClientId=").concat(I["X-TAI-ClientId"],";X-TAI-Timestamp=").concat(I["X-TAI-Timestamp"],";X-TAI-Nonce=").concat(I["X-TAI-Nonce"]),I["X-TAI-ValidSign"]=a(m),s.log({key:"taarequest",path:e,header:I,param:u}),wx.request({header:I,url:e,data:u,method:"post",success:function(e){i(e.data)},fail:function(e){f(e)}}),t.next=21;break;case 20:wx.request({url:e,data:u,method:"TAA",success:function(e){i(e.data)},fail:function(e){f(e)}});case 21:case"end":return t.stop()}}),n)})));return function(e,t){return i.apply(this,arguments)}}())}function i(){return(i=n(t.default.mark((function e(r){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise(function(){var e=n(t.default.mark((function e(n,a){var o;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,u("https://devgw.tai.qq.com/wxilinkdevicesvc/sendIotMsg",r);case 3:o=e.sent,n(o),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),a(e.t0);case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t,n){return e.apply(this,arguments)}}()));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function l(e){for(var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n="",r=0;r<e;r++)n+=t.charAt(Math.floor(Math.random()*t.length));return n}
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/qyindex/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/selectcar/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.updatePushDate=exports.send2car=exports.report=exports.getMyCars=exports.checkBeyondMaxTimesOnOneDay=exports.PUSH_INFO_KEY_IN_STORAGE=void 0;var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/asyncToGenerator");var n=getApp({allowDefault:!0}).tms,o=n.createRequest({withAuth:!0}),a=n.getReporter(),s=(exports.report=function(e){a.report(e)},exports.PUSH_INFO_KEY_IN_STORAGE="pushLocToCarData");exports.getMyCars=function(){var e=r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){o.post("trails/shareloc/carlist").then((function(t){0===t.errCode?e(t.resData.cars):wx.showToast({title:"服务器错误，请稍后重试",icon:"none"})}))})));case 1:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),exports.send2car=function(){var e=r(t.default.mark((function e(r,n,a,s,u,c){var i;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i={wecarId:u,channel:c,poi:{latitude:r,longitude:n,name:a,label:s}},e.abrupt("return",new Promise((function(e){o.post("trails/shareloc/send",i).then((function(t){0!==t.errCode?410!==t.errCode?wx.showToast({title:"发送失败，请稍后重试",icon:"none"}):wx.showModal({showCancel:!1,content:"已向当前车辆发送多次位置，请确认信息，避免重复发送",confirmText:"好的",confirmColor:"#337efe"}):e()}))})));case 2:case"end":return e.stop()}}),e)})));return function(t,r,n,o,a,s){return e.apply(this,arguments)}}(),exports.checkBeyondMaxTimesOnOneDay=function(){var e=wx.getStorageSync(s);if(!e)return!1;var t=e.date,r=e.count;return t===n.dateToString()&&r>=10},exports.updatePushDate=function(){var e=wx.getStorageSync(s);if(e){var t=e.date,r=e.count;t===n.dateToString()?wx.setStorageSync(s,{date:n.dateToString(),count:r+1}):wx.setStorageSync(s,{date:n.dateToString(),count:1})}else wx.setStorageSync(s,{date:n.dateToString(),count:1})};
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/selectcar/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/send2carintro/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=s(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),u=s(require("./Model"));function s(e){return e&&e.__esModule?e:{default:e}}var l=exports.default=function(){function s(){n(this,s)}return a(s,null,[{key:"getUserId",value:function(){return u.default.queryUserId()}},{key:"getUserInfo",value:(o=t(e.default.mark((function t(){var n,a,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.next=4,s.getUserId();case 4:return a=e.sent,e.t0=r,e.t1=r({userId:a},n),e.next=9,u.default.queryUserInfo(a);case 9:e.t2=e.sent,n=(0,e.t0)(e.t1,e.t2),e.next=18;break;case 13:e.prev=13,e.t3=e.catch(1),l={name:"getUserInfo",param:{},err:e.t3},s.RTLOG.info(JSON.stringify(l)),s.LOG.log(l);case 18:return e.abrupt("return",n);case 19:case"end":return e.stop()}}),t,null,[[1,13]])}))),function(){return o.apply(this,arguments)})},{key:"getCarInfo",value:(f=t(e.default.mark((function r(t){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.queryCarInfo(t);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getCarInfo",param:{wecarId:t},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),r,null,[[1,7]])}))),function(e){return f.apply(this,arguments)})},{key:"getChannelConf",value:(c=t(e.default.mark((function r(t){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.queryChannelConf(t);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getChannelConf",param:{wecarId:t},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),r,null,[[1,7]])}))),function(e){return c.apply(this,arguments)})},{key:"setUserInfo",value:(l=t(e.default.mark((function r(t,n){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.doSetUserInfo(t,n));case 1:case"end":return e.stop()}}),r)}))),function(e,r){return l.apply(this,arguments)})}]);var l,c,f,o}();l.report=u.default.report,l.LOG=u.default.LOG,l.RTLOG=u.default.RTLOG;
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/send2carintro/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/send2carintro/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),t=getApp({allowDefault:!0}),n=(t.tms.getEnvInfo().wxAppId,exports.default=function(){function n(){e(this,n)}return r(n,null,[{key:"doRequest",value:function(e,r,n){return t.tms.createRequest()[n](e,r).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserId",value:function(){return t.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryUserInfo",value:function(e){return n.doRequest("user/getinfo",{searchUserId:e},"post")}},{key:"queryChannelConf",value:function(e){return n.doRequest("acct/channelconf",{wecarId:e},"post")}},{key:"queryCarInfo",value:function(e){return n.doRequest("car/getbasicinfo",{wecarId:e},"post")}},{key:"doSetUserInfo",value:function(e,r){return n.doRequest("user/info",{nickName:e,avatarUrl:r},"post")}}])}());n.LOG=t.tms.getLogManager(),n.RTLOG=t.tms.getRealtimeLogManager(),n.report=t.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/send2carintro/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/shareloc/maphelper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=require("../../../../@babel/runtime/helpers/slicedToArray"),a=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/classCallCheck"),s=require("../../../../@babel/runtime/helpers/createClass"),o=require("./utils");var u=(0,o.rpxToPx)(84),c=(0,o.rpxToPx)(138),h=[300,120,320,120].map((function(e){return(0,o.rpxToPx)(e)}));exports.default=function(){return s((function e(t){n(this,e),this.carDelay=3e3,this.userDelay=1e3,this.markers=[],this.iconLoading=!1,this.moving=!1,this.queue=[],this.page=t}),[{key:"setCarLocation",value:function(e,t){var a=this;this.carLocation=e,this.isTimely=t,this.userInfo&&(0===this.markers.length?this.iconLoading||this.addMarker(!0):this.updateCarIcon((function(){a.translateMarker(0,e,a.carDelay)})))}},{key:"setShareType",value:function(e){this.shareType=e}},{key:"setUserInfo",value:function(e){this.userInfo=e,this.carLocation&&this.setCarLocation(this.carLocation,this.isTimely)}},{key:"setUserLocation",value:function(e){this.userLocation||(this.isMapDrag=!1,clearTimeout(this.timer)),this.userLocation=e,1===this.markers.length?this.iconLoading||this.addMarker(!1):this.translateMarker(1,e,this.userDelay)}},{key:"onMapTouchStart",value:function(){this.isMapDrag||(this.isMapDrag=!0,this.page.setData({maxScale:20}),clearTimeout(this.timer))}},{key:"onMapTouchEnd",value:function(){var e=this;clearTimeout(this.timer),this.timer=setTimeout((function(){e.isMapDrag=!1,e.page.setData({maxScale:16}),e.includePoints()}),1e4)}},{key:"getMapCtx",value:function(){return this.mapCtx||(this.mapCtx=wx.createMapContext("map")),this.mapCtx}},{key:"includePoints",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;this.isMapDrag?e():1===this.markers.length?this.page.setData({scale:16,startLat:this.markers[0].latitude,startLng:this.markers[0].longitude},e):this.getMapCtx().includePoints({padding:h,points:this.markers,complete:e})}},{key:"addMarker",value:(e=i(a.default.mark((function e(t){var i,n,s;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.iconLoading=!0,!t){e.next=5;break}i=this.getCarMarkerIcon(),e.next=8;break;case 5:return e.next=7,this.getUserMarkerIcon();case 7:i=e.sent;case 8:n=t?this.carLocation:this.userLocation,s=r(r({iconPath:i,width:u,height:c},n),{},{id:t?0:1,label:t?this.getCarLabel():null}),this.markers.push(s),this.page.setData({markers:this.markers}),1!==this.shareType&&this.includePoints(),this.iconLoading=!1;case 14:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)})},{key:"getCarLabel",value:function(){if(this.isTimely)return null;var e=(0,o.rpxToPx)(22),t={content:" 无位置更新 ",fontSize:e,color:"#fff",bgColor:"#3b637d",textAlign:"center",borderRadius:e,padding:(0,o.rpxToPx)(8)};return o.isAndroid&&(t.anchorX=-(" 无位置更新 ".length-1)*e/2),t}},{key:"updateCarIcon",value:function(e){var t=this.getCarMarkerIcon(),a=this.markers[0];a.iconPath!==t?(a.iconPath=t,a.label=this.getCarLabel(),this.page.setData({markers:this.markers},e)):e()}},{key:"translateEnd",value:function(e,t){var a=this;Object.assign(this.markers[e],t),this.includePoints((function(){if(a.moving=!1,a.queue.length){var e=a.queue.shift();a.translateMarker(e.id,e.destination,e.duration)}}))}},{key:"translateMarker",value:function(e,t,a){var r=this;if(this.moving){var i={id:e,destination:t,duration:a},n=this.queue.findIndex((function(t){return t.id===e}));-1!==n?this.queue[n]=i:this.queue.push(i)}else{var s=this.markers[e];s.latitude===t.latitude&&s.longitude===t.longitude||(this.moving=!0,this.getMapCtx().translateMarker({duration:a,destination:t,markerId:e,rotate:0,autoRotate:!1,fail:function(){1!==r.shareType&&r.translateEnd(e,t)},animationEnd:function(){1!==r.shareType&&r.translateEnd(e,t)}}))}}},{key:"getCarMarkerIcon",value:function(){var e="".concat(o.cdn,"drawing2.png"),t="".concat(o.cdn,"drawing-not-timely2.png");return this.isTimely?e:t}},{key:"getUserMarkerIcon",value:function(){var e=this;return this.userIconPromise||(this.userIconPromise=new Promise(function(){var r=i(a.default.mark((function r(i){var n,s,o,u,c,h;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.userInfo.avatarUrl.replace(/^https?/,"https"),s=[n].map((function(e){return new Promise((function(t){wx.getImageInfo({src:e,success:t})}))})),a.next=5,Promise.all(s);case 5:o=a.sent,u=t(o,1),c=u[0],(h=wx.createCanvasContext("canvas")).save(),h.beginPath(),h.arc(20,20,20,0,2*Math.PI,!1),h.clip(),h.drawImage(c.path,0,0,40,40),h.restore(),h.draw(!1,(function(){wx.canvasToTempFilePath({canvasId:"canvas",success:function(e){return i(e.tempFilePath)}})}));case 16:case"end":return a.stop()}}),r)})));return function(e){return r.apply(this,arguments)}}())),this.userIconPromise}}]);var e}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/shareloc/maphelper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/shareloc/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.saveUserInfo=exports.rpxToPx=exports.isAndroid=exports.getUserInfo=exports.getShareLocTravel=exports.getPoiGeo=exports.getLocation=exports.getDistanceStr=exports.getCarInfo=exports.cdn=void 0;var t,e=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(t=require("../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},o=require("../../../../@babel/runtime/helpers/asyncToGenerator");var i=getApp({allowDefault:!0}).tms,c=(exports.rpxToPx=i.rpxToPx,i.getLocationManager()),s=i.createRequest({withAuth:!0}),u=exports.cdn="https://static.img.tai.qq.com/mp/trails/",l=(exports.getUserInfo=function(){var t=o(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t){s.post("user/getinfo").then((function(e){if(0===e.errCode){var n=e.resData,r=n.nickname,a=n.headImgUrl;t("微信用户"!==r&&a?{nickName:r,avatarUrl:a}:null)}else wx.showToast({title:"服务器错误，请稍后重试",icon:"none"})})).catch((function(){wx.showToast({title:"服务器错误，请稍后重试",icon:"none"})}))})));case 1:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),exports.saveUserInfo=function(t){var e=t.nickName,n=t.avatarUrl;s.post("user/info",{nickName:e,avatarUrl:n})},exports.getCarInfo=function(t,e){return new Promise((function(n,r){s.post("trails/shareloc/info",{wecarId:t,wxLocationShareId:e}).then((function(t){var e=t.errCode,a=t.resData;if(410===e||420===e)n({location:{latitude:40.105526,longitude:116.2903},isTimely:!1});else if(0===e){var o=Math.floor(Date.now()/1e3)-a.locationTime<60,i={latitude:a.coordinate.lag,longitude:a.coordinate.lng};n({location:i,isTimely:o})}else r()}))}))},exports.getShareLocTravel=function(t){return new Promise((function(e,n){s.post("trails/shareloc/travel",r({},t)).then((function(t){var i=t.errCode,c=t.resData,s=void 0===c?{}:c;if(0===i){var u=Math.floor(Date.now()/1e3)-s.locationTime<60;o(a.default.mark((function t(){var n,o;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f(s);case 2:n=t.sent,o=h(n),e(r(r({},o),{},{isTimely:u}));case 5:case"end":return t.stop()}}),t)})))()}else n({})}))}))},exports.getPoiGeo=function(t){return new Promise((function(e){s.post("trails/shareloc/getpoigeo",r({},t)).then((function(t){var n=d(t);e(n)}))}))}),d=function(t){var e=t.errCode,n=t.resData,r=void 0===n?{}:n;if(0===e&&r){var a=r.dtCarPoi,o=void 0===a?{}:a;return o&&o.lat&&o.lng?o:{}}return{}},f=function(){var t=o(a.default.mark((function t(e){var o,i,c,s,u,l,d,f,h,g,m,P,x;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=e.currPoi,i=e.endPoi,c=e.shareType,s=o||{},u=i||{},l=r(r({},e),{},{currPoi:s,endPoi:u,passPois:[]}),1===c){t.next=6;break}return t.abrupt("return",l);case 6:return d=[s,u],o&&(d[0]=p(s)),i&&(d[1]=p(u)),t.next=11,Promise.all(d);case 11:if(f=t.sent,h=n(f,2),g=h[0],m=h[1],P=[],!e.passPois||!e.passPois.length){t.next=22;break}return x=e.passPois.map((function(t){return p(t)})),t.next=20,Promise.all(x);case 20:t.sent.forEach((function(t,n){P.push(v(e.passPois[n],t))}));case 22:return l=r(r({},e),{},{currPoi:v(s,g),endPoi:v(u,m),passPois:P}),t.abrupt("return",l);case 25:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}(),p=function(t){return t.name&&t.addr?{}:t.poiId?(e=t,new Promise((function(t){s.post("trails/shareloc/getpoirich",r({},e)).then((function(e){var n=d(e);t(n)}))}))):l(t);var e},v=function(t,e){var n={};return Object.keys(t||{}).forEach((function(r){n[r]=t[r]||e[r]})),n},h=function(t){var e=w(t);e.currPoi=w(e.currPoi),e.startPoi=w(e.startPoi);var n={lat:0,lng:0};if(e.coordinate){var a=e.coordinate,o=a.lag,i=void 0===o?0:o,c=a.lng;n={lat:i,lng:void 0===c?0:c}}e.coordinate=n,e.location=w(e.coordinate),e.endPoi=w(e.endPoi),e.passPois=(e.passPois||[]).map((function(t){return w(t)})),e.pointList=(e.pointList||[]).map((function(t){return w(t)})),e.currPoi=g(e),e.polyline=m(e),e.markers=b(e),e.remainPoi=x(e);var s=T(e),u=s.travelEndPoiTime,l=s.travelDistance,d=s.ifDay,f=s.travelEndPoiDay;return r(r({},e),{},{travelEndPoiTime:u,travelDistance:l,ifDay:d,travelEndPoiDay:f})},g=function(t){var e=t.pointList.map((function(e){var n=Math.abs(0x2488c3ee34de68*(t.currPoi.lat-e.lat)),a=Math.abs(0x27b035c96a0ba0*(t.currPoi.lng-e.lng));return r(r({},e),{},{abDistance:Math.sqrt(n*n+a*a)})})).sort((function(t,e){return t.abDistance-e.abDistance})),n=new Date,a=new Date(1e3*t.locationTime),o=a.getHours(),i=a.getMinutes(),c="".concat(o,":").concat(i),s=n.getTime()-a.getTime();s<6e4?c="刚刚":s<6e5&&(c="".concat(Math.ceil(s/6e4),"分钟前")),c="".concat(c,"更新");var u=e[0]||{},l=u.latitude,d=u.lat,f=u.longitude,p=u.lng,v=r(r({},t.currPoi),{},{updateTime:c});return e.length&&(v=r(r({},v),{},{latitude:l,lat:d,longitude:f,lng:p})),v},m=function(t){var e=["#00cc6d","#f5d400","#f54955","#55bcf6","#992529","#8ca8b0"],n=["#00994c","#b48e07","#b82b35","#1e90b6","#751316","#4e6b75"],a={points:[],width:10,arrowLine:!0,borderWidth:3,color:""},o=P(t),i=o+1,c=(t.trafficInfoList||[]).map((function(i){var c=[],s=i.to+1;if(o<s){var u=i.from&&i.from<o?o:i.from;c=t.pointList.slice(u,s)}var l={color:e[i.color],borderColor:n[i.color],points:c};return r(r({},a),l)})),s=r(r({},a),{},{color:"#8ca8b0",borderColor:"#4e6b75",points:t.pointList.slice(0,i)});return 2===t.travelStatus&&(s.points=t.pointList),o>0&&c.push(s),c},P=function(t){var e=t.currPoi,n=e.latitude,r=e.longitude;return t.pointList.findIndex((function(t){var e=t.latitude,a=t.longitude;return 1e6*n==1e6*e&&1e6*r==1e6*a}))},x=function(t){var e=P(t);return t.pointList.slice(e,t.pointList.length)||[]},b=function(t){var n=[{latitude:0,longitude:0}].concat(e(t.passPois),[t.startPoi,t.endPoi,t.currPoi]);return n.map((function(e,a){var o={id:a+1e4,iconPath:"".concat(u,"share-pass.png?v=1"),width:38,height:43,anchor:{x:.5,y:.75},type:"pass",zIndex:2};if(a===n.length-3&&(o=r(r({},o),{},{iconPath:"".concat(u,"share-start.png?v=1"),width:38,height:46,type:"start",zIndex:3})),a===n.length-2)o=r(r({},o),{},{iconPath:"".concat(u,"share-end.png?v=1"),width:38,height:46,type:"end",zIndex:1});else if(a===n.length-1){var i={};1===t.travelStatus&&(i={content:t.currPoi.updateTime,color:"#fff",fontSize:12,borderRadius:13,bgColor:"#5d6c7d",padding:5,anchorY:5,display:"ALWAYS"}),o=r(r({},o),{},{iconPath:"".concat(u,"share-mycar.png?v=1"),width:40,height:40,type:"mycar",anchor:{x:.5,y:.5},callout:i,zIndex:4})}return a||(o={id:10999}),r(r(r({},o),e),{},{name:null,addrName:e.name})}))},w=function(t){var e=t||{},n=e.distance,a=void 0===n?0:n,o=e.duration,i=void 0===o?0:o,c=e.lat,s=void 0===c?0:c,u=e.lng,l=void 0===u?0:u,d=D(a||0),f=d.value,p=d.unit,v=y(i||0),h="km"===p?f:0;return r(r({},t),{},{distanceName:"".concat(f).concat(p),km:h,durationName:v,latitude:s,longitude:l})},D=function(t){return t>1e3?{value:(t/1e3).toFixed(1).replace(/\.0$/g,""),unit:"km"}:{value:Math.round(t),unit:"米"}},y=function(t){if(t<3600){var e=Math.ceil(t/60);return"".concat(e,"分钟")}var n=Math.floor(t/3600),r=Math.ceil((t-3600*n)/60);return"".concat(n,"小时").concat(r,"分钟")},T=function(t){var e=(t.distance/1e3).toFixed(1).replace(/\.0$/g,""),n=new Date,r=n.getTime(),a=n.getFullYear(),o=n.getMonth()+1,i=n.getDate(),c=new Date(a,o,0),s=t.endPoiTime||0,u=new Date(1e3*t.duration+r);2===t.travelStatus&&(u=new Date(1e3*s));var l=u.getMonth()+1,d=u.getDate(),f=u.getHours();f=M(f);var p=u.getMinutes();p=M(p);var v=u.getTime(),h=u.getDay(),g=v-r,m=new Date("".concat(a,"/").concat(o,"/").concat(i+1));i===c&&(m=new Date("".concat(a,"/").concat(o+1,"/1")),12===o&&(m=new Date("".concat(a+1,"/1/1")))),m=m.getTime()-r;var P="".concat(f,":").concat(p),x=P;return g>m&&2!==t.travelStatus&&(x="明天 ".concat(P),g>m+864e5&&(x="后天 ".concat(P),g>m+1728e5&&(x="星期".concat(["日","一","二","三","四","五","六"][h]," ").concat(P)))),{travelEndPoiTime:x,travelDistance:e,ifDay:d!==i,travelEndPoiDay:"".concat(l,"月").concat(d,"日")}},M=function(t){return t<10?"0".concat(t):t},L=(exports.getLocation=function(){return c.getLocation(!0)},function(t){return t*Math.PI/180}),I=function(t){var e=Math.sin(t/2);return e*e};exports.getDistanceStr=function(t,e){var n=function(t,e){var n=L(t.latitude),r=L(t.longitude),a=L(e.latitude),o=L(e.longitude),i=Math.abs(r-o),c=Math.abs(n-a),s=I(c)+Math.cos(n)*Math.cos(a)*I(i);return 1e3*(12742*Math.asin(Math.sqrt(s)))}(t,e);return n>1e3?{value:(n/1e3).toFixed(1).replace(/\.0$/g,""),unit:"km",distance:n}:{value:Math.round(n),unit:"米",distance:n}},exports.isAndroid=-1!==i.getSystemInfoSync().system.indexOf("Android");
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/shareloc/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/pages/weekly/chartOptionCfg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),r=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=a();if(t&&t.has(e))return t.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){var i=n?Object.getOwnPropertyDescriptor(e,o):null;i&&(i.get||i.set)?Object.defineProperty(r,o,i):r[o]=e[o]}r.default=e,t&&t.set(e,r);return r}(require("@tencent/ec-canvas/echarts"));function a(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return a=function(){return e},e}var n=function(e){return 0===e?80:e%4==0?e:e<=4?4:4*(parseInt(e/4,10)+1)};(exports.default=function(){function a(){e(this,a)}return t(a,null,[{key:"getOptionCfg",value:function(){return{color:"rgba(255, 255, 255, .42)",yAxis:{type:"value",position:"left",max:function(e){return n(e.max)},interval:n(Math.max.apply(null,a.barData))/4||0,splitNumber:4,scale:!0,axisLine:{show:!1,onZero:!1},splitLine:{lineStyle:{color:"rgba(255, 255, 255, .04)",type:"dotted"}},axisLabel:{formatter:function(e){return 0===e?"":"".concat(e.toFixed(0)," km")},color:"rgba(255, 255, 255, .42)",fontSize:11,align:"left",margin:2,showMaxLabel:!0}},xAxis:{axisTick:{show:!1},axisLabel:{color:"rgba(255, 255, 255, .42)",fontSize:11},interval:1,axisLine:{onZero:!1,lineStyle:{color:"rgba(255, 255, 255, .15)"}},data:["","周一","周二","周三","周四","周五","周六","周日"]},series:[{name:"里程",type:"bar",data:a.barData,barWidth:"6px",itemStyle:{color:new r.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"#29fbff"},{offset:1,color:"#404653"}])}}]}}}])}()).barData=[];
},{isPage:false,isComponent:false,currentFile:'modules/trails/pages/weekly/chartOptionCfg.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/renameHandler.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.renameSuccess=exports.renameFail=void 0;var e,t=(e=require("./tooltip"))&&e.__esModule?e:{default:e};exports.renameSuccess=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"保存成功",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1500;t.default.showToast({title:e}),setTimeout(wx.navigateBack,a)},exports.renameFail=function(){t.default.showToast({title:"保存失败，请稍后重试",image:"https://static.img.tai.qq.com/mp/trails/fail.png"})};
},{isPage:false,isComponent:false,currentFile:'modules/trails/renameHandler.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/shareImageContext.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.pictureCrop=function(t){var e=Object.assign({},t.shift()),i=this.width,a=this.height,s=Math.max(i/e.width,a/e.height),l=s*e.width,h=s*e.height,o=(i-l)/2,r=(a-h)/2;this.drawImage(e.path,o,r,l,h),this.beginPath(),this.setLineJoin("round"),this.setStrokeStyle("white"),this.setLineWidth(10),this.strokeRect(0,0,i,a),this.moveTo(0,5),this.lineTo(5,0),this.moveTo(i-5,0),this.lineTo(i,5),this.moveTo(i,a-5),this.lineTo(i-5,a),this.moveTo(0,a-5),this.lineTo(5,a),this.stroke()},exports.pictureCut=function(t){var e=Object.assign({},s,t.shift()),i=Math.max(620/e.width,348/e.height),a=i*e.width,l=i*e.height,h=(620-a)/2,o=(348-l)/2;this.drawImage(e.path,h,o,a,l)},exports.series=function(t){var e=this,i=Object.assign({},s,t.shift());(t.length?t.pop():["background","map","headpic","titile","dateTime","travelInfo","picture","qrcode"]).forEach((function(t){h[t].call(e,i)}))},exports.setScale=function(t){e=t};var t=require("../../@babel/runtime/helpers/slicedToArray"),e=1,i=function(t){return Math.floor(t*e/2)},a=Math.PI,s={width:750,height:3310,bgColor:"white",map_width:750,map_height:625,map_left:0,map_top:0,avatar:"",avatar_width:128,avatar_left:311,avatar_top:563,cover_width:140,cover_left:305,cover_top:557,nickName:"",titile_size:30,titile_color:"rgba(255, 255, 255, 0.8)",titile_left:375,titile_top:800,titile_doc:"{{@dateTime}}的驾车轨迹",date_time:"",date_size:38,date_color:"white",date_left:375,date_top:730,dist_title:"行驶公里",dist_unit:"km",time_title:"行驶时长",time_unit:"mins",maxspe_title:"最高时速",speed_title:"平均时速",speed_unit:"km/h",travel_top:1366,travel_size:24,title_color:"rgba(255,255,255,0.6)",travel_top2:1314,travel_size2:40,travel_color:"white",qrc_width:144,qrc_height:144,logo_width:72,logo_height:72,logo_left:339,logo_top:888,slogan_size:28,slogan_color:"white",slogan_name:"腾讯我的车",slogan_text:"连接你与未来车生活"},l=function(t,e,i,s,l){var h=Math.min(i,s),o=l;return o>h/2&&(o=h/2),this.beginPath(),this.arc(t+o,e+o,o,a,1.5*a),this.lineTo(t+i-o,e),this.arc(t+i-o,e+o,o,1.5*a,2*a),this.lineTo(t+i,e+s-o),this.arc(t+i-o,e+s-o,o,0,.5*a),this.lineTo(t+o,e+s),this.arc(t+o,e+s-o,o,.5*a,a),this.lineTo(t,e+o),this.closePath(),this},h={background:function(t){var e=this.createLinearGradient(0,0,0,Math.floor(t.saveHeight));e.addColorStop(0,"#323336"),e.addColorStop(1,"#121111"),this.setFillStyle(e),this.fillRect(0,i(t.map_height),i(t.width),Math.floor(t.height))},map:function(t){this.drawImage(t.mapPath,i(t.map_left),i(t.map_top),i(t.map_width),i(t.map_height))},headpic:function(t){if(Object.assign(t,{avatar_height:t.avatar_width,cover_height:t.cover_width}),!this.clip)return this.drawImage(t.avatar,i(t.avatar_left),i(t.avatar_top),i(t.avatar_width),i(t.avatar_height)),void this.drawImage(t.avatarCover,i(t.cover_left),i(t.cover_top),i(t.cover_width),i(t.cover_height));var e=t.avatar_width/2;this.setLineWidth(i(8)),this.setStrokeStyle("white"),this.setFillStyle("white"),this.beginPath(),this.arc(i(t.avatar_left+e),i(t.avatar_top+e),i(e),0,2*a),this.stroke()},titile:function(t){var e=t.nickName,a=Math.floor(t.width/t.titile_size);e.length>a&&(e="".concat(e.substr(0,a-2),"...")),this.setFontSize(i(t.titile_size)),this.setFillStyle(t.titile_color),this.setTextAlign("center"),this.setTextBaseline("top"),this.fillText(e,i(t.titile_left),i(t.titile_top)),t.carLogoWidth||Object.assign(t,{carLogoWidth:t.logo_width,carLogoHeight:t.logo_height});var s=t.logo_height*t.carLogoHeight/t.carLogoWidth,l=(t.logo_height-s)/2,h="".concat(t.brandName," ").concat(t.seriesName),o=this.measureText(h).width;o*=2,Object.assign(t,{logo_left:(t.width-o-t.logo_width-32)/2}),this.drawImage(t.carLogo,i(t.logo_left),i(t.logo_top+l),i(t.logo_width),i(s));var r=(t.width+t.logo_width)/2;this.setFontSize(i(t.titile_size)),this.setFillStyle(t.date_color),this.setTextAlign("center"),this.setTextBaseline("top"),this.fillText(h,i(r),i(t.logo_top+14)),this.setStrokeStyle("rgba(0, 0, 0, 0.3)"),this.setLineWidth(i(2)),this.beginPath();var n=i(923),c=Math.max(t.logo_left-40,40),_=Math.max(r+o/2+40,480);this.moveTo(i(40),n),this.lineTo(i(c),n),this.moveTo(i(_),n),this.lineTo(i(710),n),this.moveTo(i(40),i(1459)),this.lineTo(i(710),i(1459)),this.stroke()},dateTime:function(t){var e=t.titile_doc.replace(/\{\{@dateTime\}\}/g,t.date_time);e=t.tripName?t.tripName:e,this.setFontSize(i(t.date_size)),this.setFillStyle(t.date_color),this.setTextAlign("center"),this.fillText(e,i(t.date_left),i(t.date_top))},travelInfo:function(e){var a=this,s=e.width-30,h=15+1*s/6,o=15+3*s/6,r=15+5*s/6,n=e.end_time-e.begin_time,c=function(t){var e=Math.floor(t);return(e>9?"":"0")+e};Object.assign(e,{time:"".concat(c(n/3600),":").concat(c(n%3600/60),":").concat(c(n%60))});var _=function(t,s){a.setTextAlign("center"),a.setTextBaseline("top"),a.setFillStyle(e.travel_color),a.setFontSize(i(32)),a.fillText(t,i(o),i(1180)),a.setFontSize(i(80));var l=Number(s).toFixed(0);a.fillText(l,i(o),i(1090))},d=function(t,s,l){a.setTextAlign("center"),a.setTextBaseline("top"),a.setFillStyle(e.title_color),a.setFontSize(i(e.travel_size)),a.fillText(t,i(l),i(e.travel_top)),a.setFillStyle(e.travel_color),a.setFontSize(i(e.travel_size2)),a.fillText(s,i(l),i(e.travel_top2))};({timeStyle:function(){d(e.dist_title,e.distence,h),d(e.maxspe_title,e.maxSpeed,o),d(e.speed_title,e.speed,r);var s=a.createLinearGradient(0,i(1028),0,i(1204));s.addColorStop(0,"rgba(0, 0, 0, 0.5)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),a.setFillStyle(s),l.call(a,i(105),i(1028),i(156),i(160),i(15)),a.fill(),l.call(a,i(298),i(1028),i(156),i(160),i(15)),a.fill(),l.call(a,i(492),i(1028),i(156),i(160),i(15)),a.fill();var n=e.time.split(":"),c=t(n,3),_=c[0],g=c[1],m=c[2];a.setFontSize(i(32)),a.fillText(e.time_title,i(o),i(1206)),a.setFontSize(i(80)),a.fillText(_,i(180),i(1060)),a.fillText(g,i(376),i(1060)),a.fillText(m,i(569),i(1060)),a.fillText(":",i(280),i(1053)),a.fillText(":",i(474),i(1053))},maxSpeedStyle:function(){_(e.maxspe_title,e.maxSpeed),d(e.dist_title,e.distence,h),d(e.time_title,e.time,o),d(e.speed_title,e.speed,r),a.drawImage(e.shareFeatureImg,i(241),i(1020),i(270),i(230))},speedStyle:function(){_(e.speed_title,e.speed),d(e.dist_title,e.distence,h),d(e.time_title,e.time,o),d(e.maxspe_title,e.maxSpeed,r),a.drawImage(e.shareFeatureImg,i(241),i(1020),i(270),i(230))},normalStyle:function(){_(e.dist_title,e.distence),d(e.maxspe_title,e.maxSpeed,h),d(e.time_title,e.time,o),d(e.speed_title,e.speed,r),a.drawImage(e.shareFeatureImg,i(241),i(1020),i(270),i(230))}})[e.shareFeatureType]()},picture:function(t){var e,s=this,l=t.pictures,h=i(1629),o=i(472),r=i(1556),n=r+o*l.length+100;this.setFillStyle("white"),this.setStrokeStyle("white"),this.setLineWidth(i(2)),this.beginPath();for(var c=r;c<=n;c+=i(4))(e=!e)?this.moveTo(i(47),c):this.lineTo(i(47),c);this.stroke(),this.closePath(),l.forEach((function(t){s.setFontSize(i(26)),s.setFillStyle("white"),s.setTextAlign("left"),s.fillText(t.address,i(90),h+i(6)),s.drawImage(t.path,i(90),h+i(64),i(620),i(348)),s.drawImage("https://static.img.tai.qq.com/mp/trails/book_sharephoto_small.png",i(28),h,i(40),i(40)),h+=o})),this.moveTo(i(57),r),this.setLineWidth(i(3)),this.beginPath(),this.arc(i(47),r,i(10),0,2*a),this.setFillStyle("#15bc19"),this.fill(),this.arc(i(47),r,i(10),0,2*a),this.setStrokeStyle("#109614"),this.stroke(),this.moveTo(i(57),n),this.setLineWidth(i(3)),this.beginPath(),this.arc(i(47),n,i(10),0,2*a),this.setFillStyle("#ed4e1f"),this.fill(),this.arc(i(47),n,i(10),0,2*a),this.setStrokeStyle("#c23f19"),this.stroke(),this.setFontSize(i(26)),this.setTextBaseline("middle"),this.setTextAlign("left"),this.setFillStyle("white"),this.fillText(t.begin_addr,i(90),r),this.fillText(t.end_addr,i(90),n)},qrcode:function(t){var e=i(t.width),s=(e-i(t.qrc_width))/2,l=i(1693+472*t.pictures.length+163),h=i(t.qrc_width/2);if(this.setFillStyle("white"),this.beginPath(),this.arc(s+h,l+h,h,0,2*a),this.closePath(),this.fill(),this.save(),this.clip){this.beginPath(),this.arc(s+h,l+h,h,0,2*a);var o=i(t.avatar_width/2);this.arc(i(t.avatar_left)+o,i(t.avatar_top)+o,o,0,2*a),this.closePath(),this.clip(),this.drawImage(t.qrcode,s+i(3),l+i(3),i(t.qrc_width-8),i(t.qrc_height-8)),this.drawImage(t.avatar,i(t.avatar_left),i(t.avatar_top),i(t.avatar_width),i(t.avatar_height))}else this.drawImage(t.qrcode,s+i(4),l+i(4),i(t.qrc_width-8),i(t.qrc_height-8)),this.setFillStyle("#151414"),this.beginPath(),this.arc(s+h,l+h,h,0,2*a),this.lineTo(s+2*h,l),this.lineTo(s,l),this.lineTo(s,l+2*h),this.lineTo(s+2*h,l+2*h),this.closePath(),this.fill();this.restore(),this.setFontSize(i(t.slogan_size)),this.setFillStyle(t.slogan_color),this.setTextAlign("center"),this.fillText(t.slogan_name,e/2,l+i(t.qrc_height+37)),this.fillText(t.slogan_text,e/2,l+i(t.qrc_height+77))}};
},{isPage:false,isComponent:false,currentFile:'modules/trails/shareImageContext.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/tooltip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,i=require("../../@babel/runtime/helpers/typeof"),o={OFFLINE_MODAL:{title:"提示",content:"当前没有网络，请检查您的网络设置",complete:function(){t=!1}},OFFLINE_TOAST:{title:"网络异常",image:"https://static.img.tai.qq.com/mp/trails/fail.png"}},e=function(t){return"object"===i(t)?t:o[t]||null},s={showFail:function(t){this.showToast({title:t,image:"https://static.img.tai.qq.com/mp/trails/fail.png"})},showSuccess:function(t){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.showToast({title:t,mask:i,image:"https://static.img.tai.qq.com/mp/trails/success.png"})},showNotice:function(t){this.showToast({title:t,image:"https://static.img.tai.qq.com/mp/trails/notice.png"})},showToast:function(t){wx.showToast(e(t))},hideToast:function(){wx.hideToast()},showLoading:function(t){var i=t||{title:"加载中"};wx.showLoading(e(i))},hideLoading:function(){wx.hideLoading()},showModal:function(i){if("OFFLINE_MODAL"===i){if(t)return;t=!0}wx.showModal(e(i))},showResult:function(t){var i=t.text,o=t.content,e=void 0===o?"":o,s=t.title,a="/modules/account/pages/showresult/showresult";a+="?title=".concat(void 0===s?"温馨提示":s,"&text=").concat(i,"&content=").concat(e),t.redirect?wx.redirectTo({url:a}):wx.navigateTo({url:a})}};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'modules/trails/tooltip.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t){return t*Math.PI/180},n=function(t){var n=Math.sin(t/2);return n*n};module.exports={zeroize:function(t){return t<10?"0".concat(t):t},formatTime:function(t){if("number"!=typeof t)return t;var n="";if(t>=86400)n="".concat(Math.floor(t/86400),"天");else if(t<3600)n="".concat(Math.ceil(t/60),"分钟");else{n="".concat(Math.floor(t/3600),"小时");var r=t%3600;r>0&&(n+="".concat(Math.ceil(r/60),"分钟"))}return n},subStrAddress:function(t,n){var r,e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2,a=t;if((null===(r=a)||void 0===r?void 0:r.length)<=n)return a;for(var o=e,c=["省","市","区"],i=0;a.length>n;){if(i>=c.length){a="".concat(a.substr(0,n-o),"...");break}var u=a.substr(a.indexOf(c[i])+1);if(u.length<3){a="".concat(a.substr(0,n-o),"...");break}a=u,i+=1}return a},formatTimeWithDetails:function(t){var n=t;if("number"!=typeof n)return n;if(isNaN(n))throw new Error("formatTimeWithDetails方法的参数seconds必须时一个非NaN数字，现在的值为".concat(n));var r="";if(n>=86400&&(r="".concat(Math.floor(n/86400),"天"),n%=86400),n<3600)r&&(r+="0小时"),r+="".concat(Math.ceil(n/60),"分");else{r+="".concat(Math.floor(n/3600),"小时");var e=n%3600;e>0&&(r+="".concat(Math.ceil(e/60),"分"))}return r},secondToString:function(t){var n=new Date(1e3*t);return"".concat(n.getFullYear(),"年").concat(n.getMonth()+1,"月").concat(n.getDate(),"日")},getDistance:function(r,e){var a=t(r.latitude),o=t(r.longitude),c=t(e.latitude),i=t(e.longitude),u=Math.abs(o-i),f=Math.abs(a-c),s=n(f)+Math.cos(a)*Math.cos(c)*n(u);return 1e3*(12742*Math.asin(Math.sqrt(s)))},compare:function(t){return function(n,r){var e=n[t],a=r[t];return a>e?1:a<e?-1:0}}};
},{isPage:false,isComponent:false,currentFile:'modules/trails/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/trails/weeklyentrance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass"),a=!1;exports.default=function(){return t((function t(){e(this,t)}),null,[{key:"setWeeklyTxt",value:function(e){var t=e.cityCount,a=e.longestDistance,r=e.highestSpeed,n=e.averageSpeed,l=e.tripDay,o=e.totalTravelDistance,u=[],s=[];return t>=2&&a>=100?(u=["跨越千山万水"],s=["跨越千山万水，查看上周出行周报"]):r>130?(u=["一不小心纵情撒欢"],s=["最高时速达到".concat(r," km/h！查看上周出行周报")]):n>=30?(u=["道路畅通，跑赢国内".concat(70+Math.floor(20*Math.random()),"%车友")],s=["道路畅通的一周，查看上周出行周报"]):n<=10&&n>0?(u=["慢悠悠的开，堵车不堵心"],s=["慢悠悠的一周，查看上周出行周报"]):l<=2?(u=["节能减排的一周"],s=["节能减排的一周，查看上周出行周报"]):(u=["爱车本周伴你出行"],s=["累计行驶".concat((o/1e3).toFixed(0),"KM，查看上周出行周报")]),{title:u,weeklyEntranceTxt:s}}},{key:"isNewWeek",value:function(){var e=(new Date).getDay(),t=(new Date).getHours();return a||!(1===e&&t>9||2===e||3===e&&t<10)}},{key:"storeCloseState",value:function(){a=!0}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/trails/weeklyentrance.js'});