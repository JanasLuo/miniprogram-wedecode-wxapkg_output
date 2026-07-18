$gwx54_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_10 || [];
function gz$gwx54_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'modal-container'])
Z([[7],[3,'anonymousState__temp2']])
Z([[7],[3,'titleText']])
Z([[7],[3,'isShowCloseIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_10=true;
var x=['./pages/farm/components/NewCommonModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_10_1()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var aRB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,3,e,s,gg)){tSB.wxVkey=1
}
var bUB=_n('slot')
_(aRB,bUB)
var eTB=_v()
_(aRB,eTB)
if(_oz(z,4,e,s,gg)){eTB.wxVkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(lQB,aRB)
}
lQB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/components/NewCommonModal/index.wxml'] = [$gwx54_XC_10, './pages/farm/components/NewCommonModal/index.wxml'];else __wxAppCode__['pages/farm/components/NewCommonModal/index.wxml'] = $gwx54_XC_10( './pages/farm/components/NewCommonModal/index.wxml' );
	;__wxRoute = "pages/farm/components/NewCommonModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/components/NewCommonModal/index.js";define("pages/farm/components/NewCommonModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=(void 0===e?"undefined":o(e))&&"function"!=typeof e?t:e}function n(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":o(e)));t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0});var r,i,a,u,s=function(){function t(t,e){for(var n=0;n<e.length;n++){var o=e[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}return function(e,n,o){return n&&t(e.prototype,n),o&&t(e,o),e}}(),l=function t(e,n,o){null===e&&(e=Function.prototype);var r=Object.getOwnPropertyDescriptor(e,n);if(void 0===r){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,n,o)}if("value"in r)return r.value;var a=r.get;return void 0!==a?a.call(o):void 0},p=require("../../npm/@tarojs/taro-weapp/index.js"),c=(function(t){t&&t.__esModule}(p),require("../../npm/@tarojs/redux/index.js")),f=require("../../libs/common/ImageUrlMap.js"),m=require("../../redux/store/index.js"),y=require("../../libs/common/util.js");(0,m.getGardenStore)();var _=(r=(0,c.connect)(function(t){return{farmImgConfig:t.ConfigReduce.farmImgConfig,navBarInfo:t.ConfigReduce.navBarInfo,isSupportNav:t.ConfigReduce.isSupportNav}},function(t){return{}}))((u=a=function(){function o(){var n,r,i;t(this,o);for(var a=arguments.length,u=Array(a),s=0;s<a;s++)u[s]=arguments[s];return(r=i=e(this,(n=o.__proto__||Object.getPrototypeOf(o)).call.apply(n,[this].concat(u)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","titleText","isShowCloseIcon","children","farmImgConfig","navBarInfo","isSupportNav","titleFontSize","onClose"],i.customComponents=[],e(i,r)}return n(o,p.Component),s(o,[{key:"_constructor",value:function(t){l(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"componentDidMount",value:function(){var t=(this.props||{}).expoFunc;t&&"function"==typeof t&&t()}},{key:"componentWillUnmount",value:function(){}},{key:"_createData",value:function(t,e,n){var o=this;this.__state=t||this.state||{},this.__props=e||this.props||{},this.$prefix;var r=this.__props,i=(r.children,r.onClose),a=r.farmImgConfig,u=r.navBarInfo,s=r.isSupportNav,l=r.titleText,c=r.titleFontSize,m=void 0===c?38:c,_="function"==typeof i,d=(0,p.internal_inline_style)({paddingTop:s?u.navHeight+"px":0}),v=(0,p.internal_inline_style)({backgroundImage:"url("+(0,f.getImgUrl)(a,l?"modalBgWithTitle":"modalLongerBg")+")"}),g=l?(0,p.internal_inline_style)({fontSize:(0,y.kPxTransform)(m)}):null;this.anonymousFunc0=function(){return o.__props.onClose()};var h=_?(0,p.internal_inline_style)({backgroundImage:"url("+(0,f.getImgUrl)(a,"modalClose")+")"}):null;return Object.assign(this.__state,{anonymousState__temp:d,anonymousState__temp2:v,anonymousState__temp3:g,anonymousState__temp4:h,titleText:l,isShowCloseIcon:_}),this.__state}},{key:"anonymousFunc0",value:function(t){}}]),o}(),a.$$events=["anonymousFunc0"],a.$$componentPath="components/NewCommonModal/index",i=u))||i;_.defaultProps={title:"",onClose:null},exports.default=_,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(_));
},{isPage:false,isComponent:true,currentFile:'pages/farm/components/NewCommonModal/index.js'});require("pages/farm/components/NewCommonModal/index.js");