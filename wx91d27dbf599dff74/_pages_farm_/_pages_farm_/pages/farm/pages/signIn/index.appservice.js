$gwx54_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_92 || [];
function gz$gwx54_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'signin-container'])
Z([[2,'&&'],[[7],[3,'venderCoupons']],[[2,'>'],[[6],[[7],[3,'venderCoupons']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_92=true;
var x=['./pages/farm/pages/signIn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_92_1()
var t9U=_v()
_(r,t9U)
if(_oz(z,0,e,s,gg)){t9U.wxVkey=1
var e0U=_n('view')
_rz(z,e0U,'class',1,e,s,gg)
var oBV=_n('sign-in-view')
_(e0U,oBV)
var bAV=_v()
_(e0U,bAV)
if(_oz(z,2,e,s,gg)){bAV.wxVkey=1
var xCV=_n('coupon-view')
_(bAV,xCV)
}
bAV.wxXCkey=1
bAV.wxXCkey=3
_(t9U,e0U)
}
t9U.wxXCkey=1
t9U.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/signIn/index.wxml'] = [$gwx54_XC_92, './pages/farm/pages/signIn/index.wxml'];else __wxAppCode__['pages/farm/pages/signIn/index.wxml'] = $gwx54_XC_92( './pages/farm/pages/signIn/index.wxml' );
	;__wxRoute = "pages/farm/pages/signIn/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/signIn/index.js";define("pages/farm/pages/signIn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function n(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function t(e,n){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!n||"object"!=(void 0===n?"undefined":r(n))&&"function"!=typeof n?e:n}function o(e,n){if("function"!=typeof n&&null!==n)throw new TypeError("Super expression must either be null or a function, not "+(void 0===n?"undefined":r(n)));e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),n&&(Object.setPrototypeOf?Object.setPrototypeOf(e,n):e.__proto__=n)}var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var a,i,u,s,c=function(){function e(e,n){for(var t=0;t<n.length;t++){var o=n[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(n,t,o){return t&&e(n.prototype,t),o&&e(n,o),n}}(),l=function e(n,t,o){null===n&&(n=Function.prototype);var r=Object.getOwnPropertyDescriptor(n,t);if(void 0===r){var a=Object.getPrototypeOf(n);return null===a?void 0:e(a,t,o)}if("value"in r)return r.value;var i=r.get;return void 0!==i?i.call(o):void 0},f=require("../../npm/@tarojs/taro-weapp/index.js"),p=e(f),d=require("../../npm/@tarojs/redux/index.js"),_=require("../../redux/store/index.js"),g=require("../../libs/common/ImageUrlMap.js"),m=require("../../adapters/redirect.js"),y=require("../../adapters/newReport/index.weapp.js"),v=require("../../adapters/lbs/index.weapp.js"),h=e(require("../../libs/common/riskHandle.js")),I=require("../../redux/action/SignInAction.js"),S=function(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}(require("../../redux/action/MainPageAction.js"));(0,_.getGardenStore)();var k=(a=(0,d.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,clockInConfig:e.SignInReduce.clockInConfig,venderCoupons:e.SignInReduce.venderCoupons,themes:e.SignInReduce.themes,feeds:e.SignInReduce.feeds}},function(e){return{fetchClockInFollow:function(n,t,o,r){var a=1<arguments.length&&void 0!==t?t:1,i=o,u=3<arguments.length&&void 0!==r?r:"theme";e((0,I.asynClockInFollow)({id:n,type:u,step:a,link:i}))},fetchSignInInit:function(){e((0,I.asyncGetSignInInit)())},hideSignInPage:function(){e((0,I.closeSignInPage)()),e(S.Async_Refresh_Init_Data())}}}))((s=u=function(){function e(){var o,r,a;n(this,e);for(var i=arguments.length,u=Array(i),s=0;s<i;s++)u[s]=arguments[s];return(r=a=t(this,(o=e.__proto__||Object.getPrototypeOf(e)).call.apply(o,[this].concat(u)))).$usedState=["anonymousState__temp","anonymousState__temp2","venderCoupons","clockInConfig","fetchClockInFollow","hideSignInPage","farmImgConfig","themes","feeds"],a.config={navigationBarTitleText:"免费水果"},a.customComponents=["SignInView","CouponView"],t(a,r)}return o(e,f.Component),c(e,[{key:"_constructor",value:function(n){l(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,n),this.$$refs=[]}},{key:"componentWillMount",value:function(){var e=this.$router.params||{};y.logUtil.set({urlParam:e,pageId:"W_jdgwxcx_farm_signIn"}),(0,h.default)(e)}},{key:"componentDidShow",value:function(){(0,y.universalReportPv)({pageId:"W_jdgwxcx_farm_signIn",pparam:{area:(0,v.getLBSArea)()}})}},{key:"handleChannelTaskBack",value:function(e){var n=p.default.getStorageSync("Channel_Browse_Start_Time"),t=p.default.getStorageSync("Channel_Browse_Task_Id"),o=p.default.getStorageSync("Channel_Browse_Task_Link");if(n&&t&&o){var r=(new Date).getTime()-n,a=this.props.clockInConfig;r<(a&&a.followTime?1e3*a.followTime:5e3)?p.default.showToast({title:"浏览时间不足，还差一点哦",icon:"none"}):this.props.fetchClockInFollow(t,1,o),p.default.setStorageSync("Channel_Browse_Start_Time",null),p.default.setStorageSync("Channel_Browse_Task_Id",null),p.default.setStorageSync("Channel_Browse_Task_Link",null)}}},{key:"handleSKUClick",value:function(e,n){(0,y.universalReportClick)({eventId:"Babel_dev_sku_DDNC_NewSignGoods",eventParam:"00600381_"+e.skuId+"_1",eid:"W_jdgwxcx_farm_SigninPageFeeds",pageId:"W_jdgwxcx_farm_signIn",eparam:{skuid:e.skuId}}),(0,m.toSKU)(e.skuId)}},{key:"backToMain",value:function(){(0,y.universalReportClick)({eventId:"Babel_dev_other_DDNC_NewSignReturn",eventParam:"00431259_6601352581_03451415_1",eid:"W_jdgwxcx_farm_SigninPageBackFloating",pageId:"W_jdgwxcx_farm_signIn"}),this.props.hideSignInPage(),(0,m.toHomePage)()}},{key:"reportSkuExposure",value:function(e){(0,y.universalExpose)({eventId:"Babel_dev_sku_DDNC_NewSignGoodsExpo",eventParam:"00600381_"+e.skuId+"_1",eid:"W_jdgwxcx_farm_SigninPageFeedsExpo",pageId:"W_jdgwxcx_farm_signIn",eparam:{skuid:e.skuId}})}},{key:"_createData",value:function(e,n,t){var o=this;this.__state=e||this.state||{},this.__props=n||this.props||{},this.$prefix;var r=this.__props,a=r.farmImgConfig,i=r.venderCoupons,u=(r.themes,r.feeds,(0,g.getImgUrl)(a,"signInBg")),s=(0,g.getImgUrl)(a,"signInBackIcon");return this.anonymousFunc0=function(){return o.backToMain()},Object.assign(this.__state,{anonymousState__temp:u,anonymousState__temp2:s,venderCoupons:i}),this.__state}},{key:"anonymousFunc0",value:function(e){}}]),e}(),u.$$events=["anonymousFunc0"],u.$$componentPath="pages/signIn/index",i=s))||i;exports.default=k,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(k,!0));
},{isPage:true,isComponent:true,currentFile:'pages/farm/pages/signIn/index.js'});require("pages/farm/pages/signIn/index.js");