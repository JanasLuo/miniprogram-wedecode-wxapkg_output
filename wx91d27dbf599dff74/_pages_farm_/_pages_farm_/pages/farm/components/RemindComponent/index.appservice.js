$gwx54_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_14 || [];
function gz$gwx54_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_14=true;
var x=['./pages/farm/components/RemindComponent/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_14_1()
var cGC=_v()
_(r,cGC)
if(_oz(z,0,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/components/RemindComponent/index.wxml'] = [$gwx54_XC_14, './pages/farm/components/RemindComponent/index.wxml'];else __wxAppCode__['pages/farm/components/RemindComponent/index.wxml'] = $gwx54_XC_14( './pages/farm/components/RemindComponent/index.wxml' );
	;__wxRoute = "pages/farm/components/RemindComponent/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/components/RemindComponent/index.js";define("pages/farm/components/RemindComponent/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function n(e,n){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!n||"object"!=(void 0===n?"undefined":i(n))&&"function"!=typeof n?e:n}function t(e,n){if("function"!=typeof n&&null!==n)throw new TypeError("Super expression must either be null or a function, not "+(void 0===n?"undefined":i(n)));e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),n&&(Object.setPrototypeOf?Object.setPrototypeOf(e,n):e.__proto__=n)}var i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var r,o,a,s,c=function(){function e(e,n){for(var t=0;t<n.length;t++){var i=n[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,i.key,i)}}return function(n,t,i){return t&&e(n.prototype,t),i&&e(n,i),n}}(),u=function e(n,t,i){null===n&&(n=Function.prototype);var r=Object.getOwnPropertyDescriptor(n,t);if(void 0===r){var o=Object.getPrototypeOf(n);return null===o?void 0:e(o,t,i)}if("value"in r)return r.value;var a=r.get;return void 0!==a?a.call(i):void 0},p=require("../../npm/@tarojs/taro-weapp/index.js"),d=(function(e){e&&e.__esModule}(p),require("../../npm/@tarojs/redux/index.js")),m=require("../../libs/common/ImageUrlMap.js"),l=require("../../libs/common/constant.js"),f=require("../../adapters/report.js"),_=require("../../adapters/subscribe/index.weapp.js"),R=require("../../adapters/newReport/index.weapp.js"),g=require("../../redux/action/RemindAction.js");(0,require("../../redux/store/index.js").getGardenStore)();var h=(r=(0,d.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,isH5SignInRemindOpen:e.RemindReduce.isH5SignInRemindOpen,isWXSignInRemindOpen:e.RemindReduce.isWXSignInRemindOpen,isH5UserBackRemindOpen:e.RemindReduce.isH5UserBackRemindOpen,isWXUserBackRemindOpen:e.RemindReduce.isWXUserBackRemindOpen,newOldState:e.MainPageReduce.newOldState,oldUserState:e.MainPageReduce.oldUserState,userCurSendWaterText:e.MainPageReduce.userCurSendWaterText}},function(e){return{H5_Open_Remind:function(n){e((0,g.fetchOpenRemind)(n))},H5_Close_Remind:function(n){e((0,g.fetchCloseRemind)(n))},WX_Open_Remind:function(n,t){var i=1<arguments.length&&void 0!==t?t:2;e((0,g.fetchOpenRemind)(n,i))},WX_Close_Remind:function(n,t){var i=1<arguments.length&&void 0!==t?t:2;e((0,g.fetchCloseRemind)(n,i))},Update_Remind_Authorization:function(n,t){e((0,g.updataRemindAuthorization)(n,t))}}}))((s=a=function(){function i(){var t,r,o;e(this,i);for(var a=arguments.length,s=Array(a),c=0;c<a;c++)s[c]=arguments[c];return(r=o=n(this,(t=i.__proto__||Object.getPrototypeOf(i)).call.apply(t,[this].concat(s)))).$usedState=["anonymousState__temp","anonymousState__temp2","remindOpen","farmImgConfig","remindType","isH5SignInRemindOpen","isWXSignInRemindOpen","isH5UserBackRemindOpen","isWXUserBackRemindOpen","newOldState","oldUserState","userCurSendWaterText","WX_Open_Remind","WX_Close_Remind"],o.customComponents=[],n(o,r)}return t(i,p.Component),c(i,[{key:"_constructor",value:function(e){u(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"componentDidMount",value:function(){}},{key:"_createData",value:function(e,n,t){var i=this;this.__state=e||this.state||{},this.__props=n||this.props||{},this.$prefix;var r=this.__props.farmImgConfig,o=this.isRemindOpen(),a=(0,p.internal_inline_style)({backgroundImage:"url("+(0,m.getImgUrl)(r,"signInSwitchBg")+")"});this.anonymousFunc0=function(){return i.handleRemindClick()};var s=(0,m.getImgUrl)(r,o?"signInSwitchOpenIcon":"signInSwitchCloseIcon");return Object.assign(this.__state,{anonymousState__temp:a,anonymousState__temp2:s,remindOpen:o}),this.__state}},{key:"isRemindOpen",value:function(){var e=this.props,n=e.remindType,t=(e.isH5SignInRemindOpen,e.isWXSignInRemindOpen),i=(e.isH5UserBackRemindOpen,e.isWXUserBackRemindOpen),r=!1;switch(n){case 1:t&&(r=t);break;case 4:case 5:i&&(r=i)}return r}},{key:"newOldBackRewardDay",value:function(){var e=this.props,n=e.newOldState,t=e.oldUserState,i=(e.userCurSendWaterText,"1");return t?i=n%2==1?"4":"3":-2===n?i="1":-1===n&&(i="2"),i}},{key:"handleRemindClick",value:function(){switch(this.props.remindType){case 1:this.props.isWXSignInRemindOpen?(this.cancelSubscribe(),(0,R.universalReportClick)({eid:"W_jdgwxcx_farm_SigninPageReminder",pageId:"W_jdgwxcx_farm_signIn",eparam:{button_state:"0"}})):(this.doSubscribe(),(0,R.universalReportClick)({eid:"W_jdgwxcx_farm_SigninPageReminder",pageId:"W_jdgwxcx_farm_signIn",eparam:{button_state:"1"}}));break;case 4:case 5:var e=this.newOldBackRewardDay(),n="";if(this.props.isWXUserBackRemindOpen){switch(this.cancelSubscribe(),e){case"1":n="138695.3.78";break;case"2":n="138695.3.80";break;case"3":n="138695.3.82";break;case"4":n="138695.3.84"}(0,f.universalReportClick)({ptag:n})}else{switch(this.doSubscribe(),e){case"1":n="138695.3.77";break;case"2":n="138695.3.79";break;case"3":n="138695.3.81";break;case"4":n="138695.3.83"}(0,f.universalReportClick)({ptag:n})}}}},{key:"doSubscribe",value:function(){var e=this;(0,_.addSubscribe)(l.tmplIdsList,this.props.remindType).then(function(n){"ok"===n.status&&e.props.WX_Open_Remind(e.props.remindType)})}},{key:"cancelSubscribe",value:function(){this.props.WX_Close_Remind(this.props.remindType)}},{key:"anonymousFunc0",value:function(e){}}]),i}(),a.$$events=["anonymousFunc0"],a.$$componentPath="components/RemindComponent/index",o=s))||o;exports.default=h,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(h));
},{isPage:false,isComponent:true,currentFile:'pages/farm/components/RemindComponent/index.js'});require("pages/farm/components/RemindComponent/index.js");