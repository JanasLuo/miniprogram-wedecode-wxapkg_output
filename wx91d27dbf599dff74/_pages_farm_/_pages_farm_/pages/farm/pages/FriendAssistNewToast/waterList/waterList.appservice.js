$gwx54_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_42 || [];
function gz$gwx54_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'water-list'])
Z([[2,'>'],[[6],[[7],[3,'assistStageList']],[3,'length']],[1,0]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_42=true;
var x=['./pages/farm/pages/FriendAssistNewToast/waterList/waterList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_42_1()
var cIH=_v()
_(r,cIH)
if(_oz(z,0,e,s,gg)){cIH.wxVkey=1
var oJH=_n('view')
_rz(z,oJH,'class',1,e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,2,e,s,gg)){lKH.wxVkey=1
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,3,e,s,gg)){aLH.wxVkey=1
}
lKH.wxXCkey=1
aLH.wxXCkey=1
_(cIH,oJH)
}
cIH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/FriendAssistNewToast/waterList/waterList.wxml'] = [$gwx54_XC_42, './pages/farm/pages/FriendAssistNewToast/waterList/waterList.wxml'];else __wxAppCode__['pages/farm/pages/FriendAssistNewToast/waterList/waterList.wxml'] = $gwx54_XC_42( './pages/farm/pages/FriendAssistNewToast/waterList/waterList.wxml' );
	;__wxRoute = "pages/farm/pages/FriendAssistNewToast/waterList/waterList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/FriendAssistNewToast/waterList/waterList.js";define("pages/farm/pages/FriendAssistNewToast/waterList/waterList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=(void 0===e?"undefined":r(e))&&"function"!=typeof e?t:e}function n(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":r(e)));t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0});var o,i,a,s,u=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),l=function t(e,n,r){null===e&&(e=Function.prototype);var o=Object.getOwnPropertyDescriptor(e,n);if(void 0===o){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,n,r)}if("value"in o)return o.value;var a=o.get;return void 0!==a?a.call(r):void 0},p=require("../../../npm/@tarojs/taro-weapp/index.js"),c=(function(t){t&&t.__esModule}(p),require("../../../npm/@tarojs/redux/index.js")),f=require("../../../redux/store/index.js"),g=require("../../../libs/common/ImageUrlMap.js");(0,f.getGardenStore)();var _=(o=(0,c.connect)(function(t){return{farmImgConfig:t.ConfigReduce.farmImgConfig}},function(t){return{}}))((s=a=function(){function r(){var n,o,i;t(this,r);for(var a=arguments.length,s=Array(a),u=0;u<a;u++)s[u]=arguments[u];return(o=i=e(this,(n=r.__proto__||Object.getPrototypeOf(r)).call.apply(n,[this].concat(s)))).$usedState=["anonymousState__temp","loopArray18","loopArray19","assistStageList","farmImgConfig"],i.customComponents=[],e(i,o)}return n(r,p.Component),u(r,[{key:"_constructor",value:function(t){l(r.prototype.__proto__||Object.getPrototypeOf(r.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"_createData",value:function(t,e,n){this.__state=t||this.state||{},this.__props=e||this.props||{},this.$prefix;var r=this.__props.assistStageList,o=void 0===r?[]:r,i=this.__props.farmImgConfig,a=(0,p.internal_inline_style)({backgroundImage:"url("+(0,g.getImgUrl)(i,"changeProgressBg")+")"}),s=0<o.length?o.map(function(t,e){return t={$original:(0,p.internal_get_original)(t)},{$loopState__temp3:0<o.length?(0,p.internal_inline_style)({width:""+t.$original.percentage}):null,$original:t.$original}}):[],u=0<o.length?o.map(function(t,e){return t={$original:(0,p.internal_get_original)(t)},{$loopState__temp5:0<o.length?(0,p.internal_inline_style)({backgroundImage:"url("+(2===t.$original.stageStaus?"https://m.360buyimg.com/babel/jfs/t1/163171/3/27216/2144/616e80fbEc0d307f6/5dec91fe721d3b75.png":"https://m.360buyimg.com/babel/jfs/t1/208852/34/4443/2170/616530ebEddbf24ea/4c38d201745e10d5.png")+")"}):null,$original:t.$original}}):[];return Object.assign(this.__state,{anonymousState__temp:a,loopArray18:s,loopArray19:u,assistStageList:o}),this.__state}}]),r}(),a.$$events=[],a.$$componentPath="pages/FriendAssistNewToast/waterList/waterList",i=s))||i;exports.default=_,Component(require("../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(_));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/FriendAssistNewToast/waterList/waterList.js'});require("pages/farm/pages/FriendAssistNewToast/waterList/waterList.js");