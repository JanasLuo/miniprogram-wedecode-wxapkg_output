$gwx54_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_59 || [];
function gz$gwx54_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__42']])
Z([[7],[3,'addEnergy']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_59=true;
var x=['./pages/farm/pages/PayResultModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_59_1()
var f1N=_v()
_(r,f1N)
if(_oz(z,0,e,s,gg)){f1N.wxVkey=1
var c2N=_n('new-common-modal')
_rz(z,c2N,'compid',1,e,s,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,2,e,s,gg)){h3N.wxVkey=1
}
h3N.wxXCkey=1
_(f1N,c2N)
}
f1N.wxXCkey=1
f1N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/PayResultModal/index.wxml'] = [$gwx54_XC_59, './pages/farm/pages/PayResultModal/index.wxml'];else __wxAppCode__['pages/farm/pages/PayResultModal/index.wxml'] = $gwx54_XC_59( './pages/farm/pages/PayResultModal/index.wxml' );
	;__wxRoute = "pages/farm/pages/PayResultModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/PayResultModal/index.js";define("pages/farm/pages/PayResultModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":n(t))&&"function"!=typeof t?e:t}function o(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":n(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var r,a,i,u,s=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var o=[],n=!0,r=!1,a=void 0;try{for(var i,u=e[Symbol.iterator]();!(n=(i=u.next()).done)&&(o.push(i.value),!t||o.length!==t);n=!0);}catch(e){r=!0,a=e}finally{try{!n&&u.return&&u.return()}finally{if(r)throw a}}return o}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},c=function(){function e(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,o,n){return o&&e(t.prototype,o),n&&e(t,n),t}}(),l=function e(t,o,n){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,o);if(void 0===r){var a=Object.getPrototypeOf(t);return null===a?void 0:e(a,o,n)}if("value"in r)return r.value;var i=r.get;return void 0!==i?i.call(n):void 0},p=require("../../npm/@tarojs/taro-weapp/index.js"),f=(function(e){e&&e.__esModule}(p),require("../../npm/@tarojs/redux/index.js")),y=require("../../redux/store/index.js"),d=require("../../libs/common/ImageUrlMap.js"),_=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../redux/action/MainPageAction.js"));(0,y.getGardenStore)();var m=(r=(0,f.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,getOrderPayLotteryWaterData:e.MainPageReduce.getOrderPayLotteryWaterData}},function(e){return{closeModal:function(){e(_.Hide_Pay_Result_Modal()),e(_.Async_Refresh_Init_Data())},Show_Next_Popou:function(){e(_.onActionInitSuccess())}}}))((u=i=function(){function n(){var o,r,a;e(this,n);for(var i=arguments.length,u=Array(i),s=0;s<i;s++)u[s]=arguments[s];return(r=a=t(this,(o=n.__proto__||Object.getPrototypeOf(n)).call.apply(o,[this].concat(u)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__42","addEnergy","closeModal","Show_Next_Popou","farmImgConfig","getOrderPayLotteryWaterData"],a.customComponents=["NewCommonModal"],t(a,r)}return o(n,p.Component),c(n,[{key:"_constructor",value:function(e){l(n.prototype.__proto__||Object.getPrototypeOf(n.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"handleClose",value:function(){this.props.closeModal(),this.props.Show_Next_Popou()}},{key:"_createData",value:function(e,t,o){var n=this;this.__state=e||this.state||{},this.__props=t||this.props||{};var r=this.$prefix,a=(0,p.genCompid)(r+"$compid__42"),i=s(a,2),u=i[0],c=i[1],l=this.__props,f=l.farmImgConfig,y=l.getOrderPayLotteryWaterData,_=(void 0===y?{}:y).addEnergy;this.anonymousFunc0=function(){n.handleClose()};var m=(0,p.internal_inline_style)({backgroundImage:"url("+(0,d.getImgUrl)(f,"awardWaterTipBg")+")"}),h=(0,d.getImgUrl)(f,"friendWaterIcon");return this.anonymousFunc1=function(){n.handleClose()},p.propsManager.set({onClose:this.anonymousFunc0},c,u),Object.assign(this.__state,{anonymousState__temp:m,anonymousState__temp2:h,$compid__42:c,addEnergy:_}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){}}]),n}(),i.$$events=["anonymousFunc1"],i.$$componentPath="pages/PayResultModal/index",a=u))||a;exports.default=m,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(m));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/PayResultModal/index.js'});require("pages/farm/pages/PayResultModal/index.js");