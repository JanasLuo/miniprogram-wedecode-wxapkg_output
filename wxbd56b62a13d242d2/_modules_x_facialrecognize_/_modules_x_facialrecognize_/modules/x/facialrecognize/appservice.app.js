/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4 || [];
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={"p_./modules/x/facialrecognize/copy-tms-ui/wxs/classnames.wxs":np_0,"p_./modules/x/facialrecognize/copy-tms-ui/wxs/event.wxs":np_1,"p_./modules/x/facialrecognize/copy-tms-ui/wxs/object.wxs":np_2,"p_./modules/x/facialrecognize/copy-tms-ui/wxs/style.wxs":np_3,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/x/facialrecognize/copy-tms-ui/loading/index.wxml']={};
f_['./modules/x/facialrecognize/copy-tms-ui/loading/index.wxml']['wxsHelper'] =f_['./modules/x/facialrecognize/copy-tms-ui/wxs/style.wxs'] || nv_require("p_./modules/x/facialrecognize/copy-tms-ui/wxs/style.wxs");
f_['./modules/x/facialrecognize/copy-tms-ui/loading/index.wxml']['wxsHelper']();

f_['./modules/x/facialrecognize/copy-tms-ui/wxs/classnames.wxs'] = nv_require("p_./modules/x/facialrecognize/copy-tms-ui/wxs/classnames.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_Object = nv_require("p_./modules/x/facialrecognize/copy-tms-ui/wxs/object.wxs")();function nv_getClassNames(nv_extraMap,nv_rootClass){var nv_arr = [];if (nv_rootClass){nv_arr.nv_push(nv_rootClass)};nv_Object.nv_keys(nv_extraMap).nv_forEach((function (nv_name){if (nv_extraMap[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){var nv_className = nv_getKebabCase(nv_name);nv_arr.nv_push(nv_className)}}));return(nv_arr.nv_join(" "))};function nv_getKebabCase(nv_str){var nv_arr = nv_str.nv_split("");nv_str = nv_arr.nv_map((function (nv_item,nv_index){if (nv_item.nv_toUpperCase() === nv_item){if (nv_index === 0){return(nv_item)};return("-" + nv_item.nv_toLowerCase())} else {return(nv_item)}}));return(nv_str.nv_join(""))};nv_module.nv_exports = nv_getClassNames;return nv_module.nv_exports;}

f_['./modules/x/facialrecognize/copy-tms-ui/wxs/event.wxs'] = nv_require("p_./modules/x/facialrecognize/copy-tms-ui/wxs/event.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_onTouchMove(nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();if (nv_state.nv_lockScroll){return(false)}};function nv_onLockScrollChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_lockScroll = nv_newValue};nv_module.nv_exports = ({nv_onTouchMove:nv_onTouchMove,nv_onLockScrollChange:nv_onLockScrollChange,});return nv_module.nv_exports;}

f_['./modules/x/facialrecognize/copy-tms-ui/wxs/object.wxs'] = nv_require("p_./modules/x/facialrecognize/copy-tms-ui/wxs/object.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_regExp = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){if (!nv_obj){return([])};var nv_str = nv_JSON.nv_stringify(nv_obj).nv_replace(nv_regExp,'');var nv_items = nv_str.nv_split(',');return(nv_items.nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports = ({nv_keys:nv_keys,nv_isArray:nv_isArray,});return nv_module.nv_exports;}

f_['./modules/x/facialrecognize/copy-tms-ui/wxs/style.wxs'] = nv_require("p_./modules/x/facialrecognize/copy-tms-ui/wxs/style.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp("^[0-9]+$");function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test("" + nv_value) ? nv_value + "px":nv_value)};function nv_setSingleStyle(nv_stylekey,nv_styleVal){if (!nv_styleVal){return("")};return(nv_stylekey + ":" + nv_styleVal + ";")};function nv_setSingleUnit(nv_stylekey,nv_styleVal){if (nv_styleVal === undefined || nv_styleVal === null || nv_styleVal === ""){return("")};return(nv_stylekey + ":" + nv_addUnit(nv_styleVal) + ";")};function nv_setMultiUnit(){arguments.nv_length=arguments.length;var nv_style = "";for(var nv_i = 0;nv_i < arguments.nv_length;nv_i++){var nv_styleItem = arguments[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];nv_style += nv_setSingleUnit(nv_styleItem[(0)],nv_styleItem[(1)])};return(nv_style)};nv_module.nv_exports = ({nv_addUnit:nv_addUnit,nv_setSingleStyle:nv_setSingleStyle,nv_setMultiUnit:nv_setMultiUnit,nv_setSingleUnit:nv_setSingleUnit,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx4();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/x/facialrecognize/copy-tms-ui/utils/classnames.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t,u){var e=[];return u&&e.push(u),t&&Object.keys(t).forEach((function(u){t[u]&&e.push(u)})),e.join(" ")};
},{isPage:false,isComponent:false,currentFile:'modules/x/facialrecognize/copy-tms-ui/utils/classnames.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/x/facialrecognize/copy-tms-ui/utils/inputBehavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={properties:{customStyle:String,confirmType:String,confirmHold:Boolean,placeholder:String,placeholderStyle:String,disabled:Boolean,readonly:Boolean,autoFocus:Boolean,focus:Boolean,maxlength:{type:Number,value:-1},customValue:{type:String,value:""},cursorSpacing:{type:Number,value:50},textAlign:{type:String,value:"left"},type:{type:String,value:"text"},clearable:{type:Boolean,value:!0},invalid:{type:Boolean,value:!1},cursor:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean,selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1}},data:{content:"",placeholderClass:"placeholder-class",focused:!1},attached:function(){this.updateValue()},methods:{updateValue:function(){this.setData({content:this.data.customValue||""})},clearInput:function(){var e=this.data,t=e.disabled,a=e.readonly;t||a||(this.setData({content:""}),this.triggerEvent("clear-input"))},onInputChange:function(e){var t=this.data,a=t.type,n=t.content,o=e.detail.value;return/number|idcard/.test(a)&&!/^\d*$/.test(o)?n:"digit"!==a||/^[0-9]*(\.?[0-9]*)?$/.test(o)?(this.setData({content:o}),void this.triggerEvent("content-change",e.detail)):n},onClick:function(e){this.triggerEvent("click",e.detail)},onBlur:function(e){this.setData({focused:!1}),this.triggerEvent("blur",e.detail)},onFocus:function(e){this.setData({focused:!0}),this.triggerEvent("focus",e.detail)},onConfirm:function(e){this.triggerEvent("confirm",e.detail)},onKeyboardHeightChange:function(e){this.triggerEvent("keyboardheightchange",e.detail)}},observers:{customValue:function(){this.updateValue()}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'modules/x/facialrecognize/copy-tms-ui/utils/inputBehavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/x/facialrecognize/copy-tms-ui/utils/rect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRect=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).select(t).boundingClientRect(n).exec()}))},exports.getRectAll=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).selectAll(t).boundingClientRect(n).exec()}))},exports.getSystemInfoSync=function(){e||(e=wx.getSystemInfoSync());return e};var e=null;
},{isPage:false,isComponent:false,currentFile:'modules/x/facialrecognize/copy-tms-ui/utils/rect.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/x/facialrecognize/copy-tms-ui/utils/style.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getNumberUnit=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"px",i=Number(e.replace(/[^0-9]/gi,"")||t),n=e.replace(/[0-9]/gi,"")||r;return[i,n]};
},{isPage:false,isComponent:false,currentFile:'modules/x/facialrecognize/copy-tms-ui/utils/style.js'});