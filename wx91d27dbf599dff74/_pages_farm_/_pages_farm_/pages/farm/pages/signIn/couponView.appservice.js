$gwx54_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_91 || [];
function gz$gwx54_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'>'],[[6],[[7],[3,'venderCoupons']],[3,'length']],[1,0]])
Z([3,'itemIndex'])
Z([3,'data'])
Z([[7],[3,'loopArray1']])
Z([[6],[[7],[3,'data']],[3,'$compid__12']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_91=true;
var x=['./pages/farm/pages/signIn/couponView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_91_1()
var xYU=_v()
_(r,xYU)
if(_oz(z,0,e,s,gg)){xYU.wxVkey=1
var oZU=_v()
_(xYU,oZU)
if(_oz(z,1,e,s,gg)){oZU.wxVkey=1
var f1U=_v()
_(oZU,f1U)
var c2U=function(o4U,h3U,c5U,gg){
var l7U=_n('coupon')
_rz(z,l7U,'compid',5,o4U,h3U,gg)
_(c5U,l7U)
return c5U
}
f1U.wxXCkey=4
_2z(z,4,c2U,e,s,gg,f1U,'data','itemIndex','')
}
oZU.wxXCkey=1
oZU.wxXCkey=3
}
xYU.wxXCkey=1
xYU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/signIn/couponView.wxml'] = [$gwx54_XC_91, './pages/farm/pages/signIn/couponView.wxml'];else __wxAppCode__['pages/farm/pages/signIn/couponView.wxml'] = $gwx54_XC_91( './pages/farm/pages/signIn/couponView.wxml' );
	;__wxRoute = "pages/farm/pages/signIn/couponView";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/signIn/couponView.js";define("pages/farm/pages/signIn/couponView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":n(t))&&"function"!=typeof t?e:t}function o(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":n(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var r,i,u,a,p=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var o=[],n=!0,r=!1,i=void 0;try{for(var u,a=e[Symbol.iterator]();!(n=(u=a.next()).done)&&(o.push(u.value),!t||o.length!==t);n=!0);}catch(e){r=!0,i=e}finally{try{!n&&a.return&&a.return()}finally{if(r)throw i}}return o}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},c=function(){function e(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,o,n){return o&&e(t.prototype,o),n&&e(t,n),t}}(),l=function e(t,o,n){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,o);if(void 0===r){var i=Object.getPrototypeOf(t);return null===i?void 0:e(i,o,n)}if("value"in r)return r.value;var u=r.get;return void 0!==u?u.call(n):void 0},s=require("../../npm/@tarojs/taro-weapp/index.js"),f=(function(e){e&&e.__esModule}(s),require("../../npm/@tarojs/redux/index.js")),g=require("../../redux/store/index.js"),m=require("../../libs/common/ImageUrlMap.js");(0,g.getGardenStore)();var y=(r=(0,f.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,clockInConfig:e.SignInReduce.clockInConfig,venderCoupons:e.SignInReduce.venderCoupons}},function(e){return{}}))((a=u=function(){function n(){var o,r,i;e(this,n);for(var u=arguments.length,a=Array(u),p=0;p<u;p++)a[p]=arguments[p];return(r=i=t(this,(o=n.__proto__||Object.getPrototypeOf(n)).call.apply(o,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","loopArray1","venderCoupons","couponAward","couponsLimit","farmImgConfig","clockInConfig"],i.customComponents=["Coupon"],t(i,r)}return o(n,s.Component),c(n,[{key:"_constructor",value:function(e){l(n.prototype.__proto__||Object.getPrototypeOf(n.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"_createData",value:function(e,t,o){this.__state=e||this.state||{},this.__props=t||this.props||{};var n=this.$prefix,r=this.__props,i=r.farmImgConfig,u=r.venderCoupons,a=r.clockInConfig,c=void 0===a?{}:a,l=(c.followAward,c.followLimit,c.followTime,c.couponAward),f=c.couponsLimit,g=(0,s.internal_inline_style)({backgroundImage:"url("+(0,m.getImgUrl)(i,"getCouponBg1")+"), url("+(0,m.getImgUrl)(i,"getCouponBg3")+"), url("+(0,m.getImgUrl)(i,"getCouponBg2")+")"}),y=(0,m.getImgUrl)(i,"getCouponTitle"),d=0<u.length?u.map(function(e,t){e={$original:(0,s.internal_get_original)(e)};var o=(0,s.genCompid)(n+"bzzzzzzzzz"+t,!0),r=p(o,2),i=r[0],u=r[1];return s.propsManager.set({couponInfo:e.$original,itemIndex:t},u,i),{$compid__12:u,$original:e.$original}}):[];return Object.assign(this.__state,{anonymousState__temp:g,anonymousState__temp2:y,loopArray1:d,venderCoupons:u,couponAward:l,couponsLimit:f}),this.__state}}]),n}(),u.$$events=[],u.$$componentPath="pages/signIn/couponView",i=a))||i;exports.default=y,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(y));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/signIn/couponView.js'});require("pages/farm/pages/signIn/couponView.js");