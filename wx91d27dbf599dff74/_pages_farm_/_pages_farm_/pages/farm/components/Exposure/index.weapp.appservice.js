$gwx54_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_6 || [];
function gz$gwx54_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'flag']])
Z([3,'funPrivateeczzz'])
Z([3,'exposureContainer'])
Z([[7],[3,'idstr']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_6=true;
var x=['./pages/farm/components/Exposure/index.weapp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_6_1()
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
var tEB=_v()
_(aDB,tEB)
if(_oz(z,1,e,s,gg)){tEB.wxVkey=1
var eFB=_mz(z,'view',['bindtap',2,'class',1,'id',2],[],e,s,gg)
var bGB=_n('slot')
_(eFB,bGB)
_(tEB,eFB)
}
else{tEB.wxVkey=2
var oHB=_n('slot')
_(tEB,oHB)
}
tEB.wxXCkey=1
}
aDB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/components/Exposure/index.weapp.wxml'] = [$gwx54_XC_6, './pages/farm/components/Exposure/index.weapp.wxml'];else __wxAppCode__['pages/farm/components/Exposure/index.weapp.wxml'] = $gwx54_XC_6( './pages/farm/components/Exposure/index.weapp.wxml' );
	;__wxRoute = "pages/farm/components/Exposure/index.weapp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/components/Exposure/index.weapp.js";define("pages/farm/components/Exposure/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=(void 0===e?"undefined":n(e))&&"function"!=typeof e?t:e}function o(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":n(e)));t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0});var r,i,c=function(){function t(t,e){for(var o=0;o<e.length;o++){var n=e[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}return function(e,o,n){return o&&t(e.prototype,o),n&&t(e,n),e}}(),u=function t(e,o,n){null===e&&(e=Function.prototype);var r=Object.getOwnPropertyDescriptor(e,o);if(void 0===r){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,o,n)}if("value"in r)return r.value;var c=r.get;return void 0!==c?c.call(n):void 0},s=require("../../npm/@tarojs/taro-weapp/index.js"),p=(function(t){t&&t.__esModule}(s),i=r=function(){function n(){var o,r,i;t(this,n);for(var c=arguments.length,u=Array(c),s=0;s<c;s++)u[s]=arguments[s];return(r=i=e(this,(o=n.__proto__||Object.getPrototypeOf(n)).call.apply(o,[this].concat(u)))).$usedState=["flag","idstr","viewId","reportExpoFunc","bindOnClick","children","__fn_onClick"],i.customComponents=[],e(i,r)}return o(n,s.Component),c(n,[{key:"_constructor",value:function(t){u(n.prototype.__proto__||Object.getPrototypeOf(n.prototype),"_constructor",this).call(this,t),this.idstr="",this.ob=null,this.$$refs=[]}},{key:"componentWillMount",value:function(){var t=this.props.viewId;this.idstr="exposure-"+(t||this.getRandomKey())}},{key:"componentDidMount",value:function(){var t=this;try{this.ob=this.$scope.createIntersectionObserver(),setTimeout(function(){t.ob?t.ob.relativeToViewport().observe("#"+t.idstr,function(e){var o=e||{},n=o.boundingClientRect,r=o.intersectionRatio;n&&n.height<1||0<r&&new Promise(function(t){return t()}).then(function(){t.reportExpo(),t.stopObserver()}).catch(function(){})}):t.reportExpo()},100)}catch(t){this.reportExpo()}}},{key:"componentWillUnmount",value:function(){this.stopObserver()}},{key:"getRandomKey",value:function(){return"xxxx-4xxx-yxxx-xxxxxxx".replace(/[xy]/g,function(t){var e=16*Math.random()|0;return("x"==t?e:3&e|8).toString(16)})}},{key:"stopObserver",value:function(){try{this.ob&&(this.ob.disconnect(),this.ob=null)}catch(t){}}},{key:"reportExpo",value:function(){try{var t=this.props.reportExpoFunc;t&&"function"==typeof t&&t()}catch(t){}}},{key:"_createData",value:function(t,e,o){this.__state=t||this.state||{},this.__props=e||this.props||{},this.$prefix;var n=this.idstr,r=this.__props,i=r.bindOnClick,c=(r.children,Boolean(i));return Object.assign(this.__state,{flag:c,idstr:n}),this.__state}},{key:"funPrivateeczzz",value:function(){return this.props.bindOnClick.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),n}(),r.$$events=["funPrivateeczzz"],r.$$componentPath="components/Exposure/index.weapp",i);exports.default=p,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(p));
},{isPage:false,isComponent:true,currentFile:'pages/farm/components/Exposure/index.weapp.js'});require("pages/farm/components/Exposure/index.weapp.js");