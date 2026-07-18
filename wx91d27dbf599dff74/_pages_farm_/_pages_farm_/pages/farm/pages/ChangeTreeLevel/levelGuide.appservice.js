$gwx54_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_29 || [];
function gz$gwx54_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'showChangeLevelGuid']])
Z([[7],[3,'showSelectLevelGuid']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_29=true;
var x=['./pages/farm/pages/ChangeTreeLevel/levelGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_29_1()
var fAE=_v()
_(r,fAE)
if(_oz(z,0,e,s,gg)){fAE.wxVkey=1
var cBE=_n('view')
var hCE=_v()
_(cBE,hCE)
if(_oz(z,1,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,2,e,s,gg)){oDE.wxVkey=1
}
hCE.wxXCkey=1
oDE.wxXCkey=1
_(fAE,cBE)
}
fAE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/ChangeTreeLevel/levelGuide.wxml'] = [$gwx54_XC_29, './pages/farm/pages/ChangeTreeLevel/levelGuide.wxml'];else __wxAppCode__['pages/farm/pages/ChangeTreeLevel/levelGuide.wxml'] = $gwx54_XC_29( './pages/farm/pages/ChangeTreeLevel/levelGuide.wxml' );
	;__wxRoute = "pages/farm/pages/ChangeTreeLevel/levelGuide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/ChangeTreeLevel/levelGuide.js";define("pages/farm/pages/ChangeTreeLevel/levelGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":o(t))&&"function"!=typeof t?e:t}function n(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":o(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var r,a,i,u,l=function(){function e(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,n,o){return n&&e(t.prototype,n),o&&e(t,o),t}}(),s=function e(t,n,o){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,n);if(void 0===r){var a=Object.getPrototypeOf(t);return null===a?void 0:e(a,n,o)}if("value"in r)return r.value;var i=r.get;return void 0!==i?i.call(o):void 0},c=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},_=require("../../npm/@tarojs/taro-weapp/index.js"),p=(function(e){e&&e.__esModule}(_),require("../../npm/@tarojs/redux/index.js")),d=require("../../redux/store/index.js"),m=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../adapters/report.js")),f=require("../../npm/redux/lib/redux.js"),v=require("../../redux/action/GuideAction.js"),y=require("../../libs/common/ImageUrlMap.js");(0,d.getGardenStore)();var g=(r=(0,p.connect)(function(e){return{treeState:e.MainPageReduce.treeState,farmUserPro:e.MainPageReduce.farmUserPro,farmImgConfig:e.ConfigReduce.farmImgConfig,showSelectLevelGuid:e.GuideReducer.showSelectLevelGuid,showChangeLevelGuid:e.GuideReducer.showChangeLevelGuid}},function(e){var t=v.Actions.onActionShowReceive;return v.Actions.onActionEnd,c({Hide_Change_Level_Guide:function(){e((0,v.hideChangeLevelGuid)())},Hide_Select_Level_Guide:function(){e((0,v.hideSelectLevelGuid)()),e((0,v.showChangeLevelGuid)())}},(0,f.bindActionCreators)({onActionShowReceive:t},e))}))((u=i=function(){function o(){var n,r,a;e(this,o);for(var i=arguments.length,u=Array(i),l=0;l<i;l++)u[l]=arguments[l];return(r=a=t(this,(n=o.__proto__||Object.getPrototypeOf(o)).call.apply(n,[this].concat(u)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","showChangeLevelGuid","showSelectLevelGuid","Close_Modal","afterPrizeLevel","afterSkuId","afterGoodsType","Fetch_Exchange_Good","Hide_Select_Level_Guide","Hide_Change_Level_Guide","farmImgConfig"],a.customComponents=[],t(a,r)}return n(o,_.Component),l(o,[{key:"_constructor",value:function(e){s(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,e),this.state={},this.$$refs=[]}},{key:"componentDidMount",value:function(){}},{key:"componentDidShow",value:function(){}},{key:"componentWillUnmount",value:function(){}},{key:"componentDidHide",value:function(){}},{key:"handleClose",value:function(){this.props.Close_Modal()}},{key:"handleBtnClick",value:function(){var e=this.props,t=e.afterPrizeLevel,n=e.afterSkuId,o=e.afterGoodsType;this.props.Fetch_Exchange_Good({afterPrizeLevel:t,afterSkuId:n,afterGoodsType:o})}},{key:"onSelectLevelClick",value:function(){this.props.Hide_Select_Level_Guide(),m.universalReportClick({ptag:"138695.4.3",eventId:"Babel_dev_other_DDNC_FirstGuide_Next",eventParam:"00600381_1501424740_03451415_1"})}},{key:"onChangeLevelClick",value:function(){this.props.Hide_Change_Level_Guide(),m.universalReportClick({ptag:"138695.4.4",eventId:"Babel_dev_other_DDNC_FirstGuide_Gotit",eventParam:"00600381_1501424741_03451415_1"})}},{key:"_createData",value:function(e,t,n){var o=this;this.__state=e||this.state||{},this.__props=t||this.props||{},this.$prefix;var r=this.__props,a=r.farmImgConfig,i=r.showChangeLevelGuid,u=r.showSelectLevelGuid,l=(0,_.internal_inline_style)({backgroundImage:"url("+(0,y.getImgUrl)(a,"xsldFingerPoint")+")"}),s=(0,_.internal_inline_style)({backgroundImage:"url("+(0,y.getImgUrl)(a,"xsldFinger")+")"});this.anonymousFunc0=function(){o.onChangeLevelClick()};var c=(0,y.getImgUrl)(a,"changeProgressArrow"),p=(0,y.getImgUrl)(a,"changeProgressArrow"),d=(0,y.getImgUrl)(a,"changeTreeGuidBtn");this.anonymousFunc1=function(){return o.onSelectLevelClick()};var m=(0,y.getImgUrl)(a,"middlePlant4"),f=(0,_.internal_inline_style)({backgroundImage:"url("+(0,y.getImgUrl)(a,"changeSwiperDownMusk")+")"}),v=(0,y.getImgUrl)(a,"changeSwiperLeverIcon2"),g=(0,y.getImgUrl)(a,"changeSwiperStar"),h=(0,_.internal_inline_style)({backgroundImage:"url("+(0,y.getImgUrl)(a,"selectTreeGuidTip")+")"});return Object.assign(this.__state,{anonymousState__temp:l,anonymousState__temp2:s,anonymousState__temp3:c,anonymousState__temp4:p,anonymousState__temp5:d,anonymousState__temp6:m,anonymousState__temp7:f,anonymousState__temp8:v,anonymousState__temp9:g,anonymousState__temp10:h,showChangeLevelGuid:i,showSelectLevelGuid:u}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){}}]),o}(),i.$$events=["anonymousFunc0","anonymousFunc1"],i.$$componentPath="pages/ChangeTreeLevel/levelGuide",a=u))||a;exports.default=g,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(g));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/ChangeTreeLevel/levelGuide.js'});require("pages/farm/pages/ChangeTreeLevel/levelGuide.js");