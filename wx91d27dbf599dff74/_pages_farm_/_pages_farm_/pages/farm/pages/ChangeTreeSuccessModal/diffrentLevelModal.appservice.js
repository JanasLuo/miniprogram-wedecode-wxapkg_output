$gwx54_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_33 || [];
function gz$gwx54_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__63']])
Z([[2,'!=='],[[6],[[7],[3,'exchangeGoodData']],[3,'totalEnergy']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_33=true;
var x=['./pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_33_1()
var oJF=_v()
_(r,oJF)
if(_oz(z,0,e,s,gg)){oJF.wxVkey=1
var cKF=_n('common-modal')
_rz(z,cKF,'compid',1,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,2,e,s,gg)){oLF.wxVkey=1
}
oLF.wxXCkey=1
_(oJF,cKF)
}
oJF.wxXCkey=1
oJF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.wxml'] = [$gwx54_XC_33, './pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.wxml'];else __wxAppCode__['pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.wxml'] = $gwx54_XC_33( './pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.wxml' );
	;__wxRoute = "pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.js";define("pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":r(t))&&"function"!=typeof t?e:t}function n(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":r(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var o,a,i,c,u=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],r=!0,o=!1,a=void 0;try{for(var i,c=e[Symbol.iterator]();!(r=(i=c.next()).done)&&(n.push(i.value),!t||n.length!==t);r=!0);}catch(e){o=!0,a=e}finally{try{!r&&c.return&&c.return()}finally{if(o)throw a}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},s=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),l=function e(t,n,r){null===t&&(t=Function.prototype);var o=Object.getOwnPropertyDescriptor(t,n);if(void 0===o){var a=Object.getPrototypeOf(t);return null===a?void 0:e(a,n,r)}if("value"in o)return o.value;var i=o.get;return void 0!==i?i.call(r):void 0},p=require("../../npm/@tarojs/taro-weapp/index.js"),f=(function(e){e&&e.__esModule}(p),require("../../npm/@tarojs/redux/index.js")),g=require("../../redux/store/index.js"),_=require("../../libs/common/ImageUrlMap.js"),m=require("../../adapters/newReport/index.weapp.js"),d=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../redux/action/MainPageAction.js")),h=require("../../redux/action/ChangeTreeLevelAction.js");(0,g.getGardenStore)();var y=(o=(0,f.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,exchangeGoodData:e.ChangeTreeLevelReduce.exchangeGoodData,afterPrizeLevel:e.ChangeTreeLevelReduce.afterPrizeLevel,currentLevel:e.ChangeTreeLevelReduce.currentLevel}},function(e){return{Hide_Change_Success_Modal:function(){e((0,h.hideChangeSuccessModal)())},Add_Total_Energy:function(){e(d.Add_Total())},Fetch_Init_For_Farm:function(){e(d.Async_Refresh_Init_Data())}}}))((c=i=function(){function r(){var n,o,a;e(this,r);for(var i=arguments.length,c=Array(i),u=0;u<i;u++)c[u]=arguments[u];return(o=a=t(this,(n=r.__proto__||Object.getPrototypeOf(r)).call.apply(n,[this].concat(c)))).$usedState=["anonymousState__temp","anonymousState__temp6","loopArray30","$compid__63","arr","exchangeGoodData","tip","btnText","bottomText","afterPrizeLevel","currentLevel","Fetch_Init_For_Farm","Hide_Change_Success_Modal","farmImgConfig","stage"],a.customComponents=["CommonModal"],t(a,o)}return n(r,p.Component),s(r,[{key:"_constructor",value:function(e){l(r.prototype.__proto__||Object.getPrototypeOf(r.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"handleClose",value:function(){var e=this.props,t=e.exchangeGoodData,n=void 0===t?{}:t,r=e.afterPrizeLevel,o=e.currentLevel,a=n.stage;5===a&&this.props.Fetch_Init_For_Farm(),this.props.Hide_Change_Success_Modal();var i="";if(r<o)i=5===a?1:2;else switch(a){case 1:i=3;break;case 2:i=4;break;case 3:i=5;break;case 4:i=6;break;case 5:i=7}(0,m.universalReportClick)({eventId:"Babel_dev_other_DDNC_ExchangeResultFloat_Button",eventParam:"00600381_"+i,eid:"W_jdgwxcx_farm_HomeExchangePopup",pageId:"W_jdgwxcx_farm_home",eparam:{type:String(o===r?0:1)}})}},{key:"stageMapName",value:function(e){var t="",n="继续种植",r="所浇水滴已为您100%保留";switch(e){case 1:t="新的果树进入种植阶段了!";break;case 2:t="新的果树进入发芽阶段了!";break;case 3:t="新的果树进入开花阶段了!";break;case 4:t="新的果树进入结果阶段了!";break;case 5:t="新的果树已成熟，可直接兑换奖品!",n="去收获奖品",r="多余水滴已退还到水壶，可浇灌下一棵树"}return{tip:t,btnText:n,bottomText:r}}},{key:"getIconImg",value:function(e){var t=this.props,n=t.farmImgConfig,r=t.stage;return 5===r&&5===e?(0,_.getImgUrl)(n,"changeTreeSuccessGiftIcon"):5===e?(0,_.getImgUrl)(n,"changeTreeSuccessLockIcon"):e<=r?(0,_.getImgUrl)(n,"changeTreeSuccessCheckIcon"):(0,_.getImgUrl)(n,"changeTreeSuccessIcon")}},{key:"getIconText",value:function(e){var t="";switch(e){case 1:t="种植";break;case 2:t="发芽";break;case 3:t="开花";break;case 4:t="结果";break;case 5:t=""}return t}},{key:"_createData",value:function(e,t,n){var r=this;this.__state=e||this.state||{},this.__props=t||this.props||{};var o=this.$prefix,a=(0,p.genCompid)(o+"$compid__63"),i=u(a,2),c=i[0],s=i[1],l=this.__props,f=l.farmImgConfig,g=l.exchangeGoodData,m=void 0===g?{}:g,d=l.stage,h=[1,2,3,4,5],y=this.stageMapName(d),v=y.tip,b=y.btnText,x=y.bottomText;this.anonymousFunc0=function(){r.handleClose()};var I=(0,p.internal_inline_style)({backgroundImage:"url("+(0,_.getImgUrl)(f,"changeTreeSuccessProgressBg")+")"});this.anonymousFunc1=function(){r.handleClose()};var C=0!==m.totalEnergy?(0,_.getImgUrl)(f,"changeModalIcon"):null,S=h.map(function(e,t){return e={$original:(0,p.internal_get_original)(e)},{$loopState__temp3:r.getIconImg(e.$original),$loopState__temp5:r.getIconText(e.$original),$original:e.$original}});return p.propsManager.set({onClose:this.anonymousFunc0},s,c),Object.assign(this.__state,{anonymousState__temp:I,anonymousState__temp6:C,loopArray30:S,$compid__63:s,arr:h,exchangeGoodData:m,tip:v,btnText:b,bottomText:x}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){}}]),r}(),i.$$events=["anonymousFunc1"],i.$$componentPath="pages/ChangeTreeSuccessModal/diffrentLevelModal",a=c))||a;exports.default=y,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(y));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.js'});require("pages/farm/pages/ChangeTreeSuccessModal/diffrentLevelModal.js");