$gwx54_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_11 || [];
function gz$gwx54_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'flag']])
Z([3,'funPrivateizzzz'])
Z([[7],[3,'_$anonymousState__temp']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_11=true;
var x=['./pages/farm/components/OnceExposure/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_11_1()
var xWB=_v()
_(r,xWB)
if(_oz(z,0,e,s,gg)){xWB.wxVkey=1
var oXB=_v()
_(xWB,oXB)
if(_oz(z,1,e,s,gg)){oXB.wxVkey=1
var fYB=_mz(z,'view',['bindtap',2,'style',1],[],e,s,gg)
var cZB=_n('slot')
_(fYB,cZB)
_(oXB,fYB)
}
else{oXB.wxVkey=2
var h1B=_n('slot')
_(oXB,h1B)
}
oXB.wxXCkey=1
}
xWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/components/OnceExposure/index.wxml'] = [$gwx54_XC_11, './pages/farm/components/OnceExposure/index.wxml'];else __wxAppCode__['pages/farm/components/OnceExposure/index.wxml'] = $gwx54_XC_11( './pages/farm/components/OnceExposure/index.wxml' );
	;__wxRoute = "pages/farm/components/OnceExposure/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/components/OnceExposure/index.js";define("pages/farm/components/OnceExposure/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=(void 0===e?"undefined":o(e))&&"function"!=typeof e?t:e}function n(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":o(e)));t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0});var r,i,a=function(){function t(t,e){for(var n=0;n<e.length;n++){var o=e[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}return function(e,n,o){return n&&t(e.prototype,n),o&&t(e,o),e}}(),p=function t(e,n,o){null===e&&(e=Function.prototype);var r=Object.getOwnPropertyDescriptor(e,n);if(void 0===r){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,n,o)}if("value"in r)return r.value;var a=r.get;return void 0!==a?a.call(o):void 0},u=require("../../npm/@tarojs/taro-weapp/index.js"),c=(function(t){t&&t.__esModule}(u),i=r=function(){function o(){var n,r,i;t(this,o);for(var a=arguments.length,p=Array(a),u=0;u<a;u++)p[u]=arguments[u];return(r=i=e(this,(n=o.__proto__||Object.getPrototypeOf(o)).call.apply(n,[this].concat(p)))).$usedState=["_$anonymousState__temp","anonymousState__temp2","flag","reportExpoFunc","bindOnClick","children","__fn_onClick"],i.customComponents=[],e(i,r)}return n(o,u.Component),a(o,[{key:"_constructor",value:function(t){p(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"componentDidMount",value:function(){var t=this.props.reportExpoFunc;t&&"function"==typeof t&&t()}},{key:"_createData",value:function(t,e,n){var o;this.__state=t||this.state||{},this.__props=e||this.props||{},this.$prefix;var r=this.__props,i=r.bindOnClick,a=(r.children,Boolean(i));a&&(o=(0,u.internal_inline_style)({padding:"0",margin:"0",boxSizing:"border-box"}));var p=(0,u.internal_inline_style)({padding:"0",margin:"0",boxSizing:"border-box"});return Object.assign(this.__state,{_$anonymousState__temp:o,anonymousState__temp2:p,flag:a}),this.__state}},{key:"funPrivateizzzz",value:function(){return this.props.bindOnClick.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),o}(),r.$$events=["funPrivateizzzz"],r.$$componentPath="components/OnceExposure/index",i);exports.default=c,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(c));
},{isPage:false,isComponent:true,currentFile:'pages/farm/components/OnceExposure/index.js'});require("pages/farm/components/OnceExposure/index.js");