$gwx54_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_41 || [];
function gz$gwx54_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'list'])
Z([[2,'>'],[[6],[[7],[3,'userList']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'users']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_41=true;
var x=['./pages/farm/pages/FriendAssistNewToast/userList/userList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_41_1()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',1,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,2,e,s,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,3,e,s,gg)){hGH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
_(oDH,fEH)
}
oDH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/FriendAssistNewToast/userList/userList.wxml'] = [$gwx54_XC_41, './pages/farm/pages/FriendAssistNewToast/userList/userList.wxml'];else __wxAppCode__['pages/farm/pages/FriendAssistNewToast/userList/userList.wxml'] = $gwx54_XC_41( './pages/farm/pages/FriendAssistNewToast/userList/userList.wxml' );
	;__wxRoute = "pages/farm/pages/FriendAssistNewToast/userList/userList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/FriendAssistNewToast/userList/userList.js";define("pages/farm/pages/FriendAssistNewToast/userList/userList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=(void 0===e?"undefined":n(e))&&"function"!=typeof e?t:e}function r(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":n(e)));t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0});var o,i,s,a,u=function(){function t(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}return function(e,r,n){return r&&t(e.prototype,r),n&&t(e,n),e}}(),l=function t(e,r,n){null===e&&(e=Function.prototype);var o=Object.getOwnPropertyDescriptor(e,r);if(void 0===o){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,r,n)}if("value"in o)return o.value;var s=o.get;return void 0!==s?s.call(n):void 0},c=require("../../../npm/@tarojs/taro-weapp/index.js"),p=(function(t){t&&t.__esModule}(c),require("../../../npm/@tarojs/redux/index.js"));(0,require("../../../redux/store/index.js").getGardenStore)();var f=(o=(0,p.connect)(function(t){return{}},function(t){return{}}))((a=s=function(){function n(){var r,o,i;t(this,n);for(var s=arguments.length,a=Array(s),u=0;u<s;u++)a[u]=arguments[u];return(o=i=e(this,(r=n.__proto__||Object.getPrototypeOf(n)).call.apply(r,[this].concat(a)))).$usedState=["loopArray20","userList","users","hasAssistFull"],i.customComponents=[],e(i,o)}return r(n,c.Component),u(n,[{key:"_constructor",value:function(t){l(n.prototype.__proto__||Object.getPrototypeOf(n.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"_createData",value:function(t,e,r){this.__state=t||this.state||{},this.__props=e||this.props||{},this.$prefix;var n=this.__props,o=n.userList,i=void 0===o?[]:o,s=(n.hasAssistFull,[1,2,3,4]);s=4<=i.length?[]:i.length<=0?[1,2,3,4]:s.slice(0,4-i.length);var a=0<i.length?i.map(function(t,e){return t={$original:(0,c.internal_get_original)(t)},{$loopState__temp2:0<i.length?t.$original.nickName?5<t.$original.nickName.length?t.$original.nickName.slice(0,5)+"...":t.$original.nickName:"农场用户":null,$original:t.$original}}):[];return Object.assign(this.__state,{loopArray20:a,userList:i,users:s}),this.__state}}]),n}(),s.$$events=[],s.$$componentPath="pages/FriendAssistNewToast/userList/userList",i=a))||i;exports.default=f,Component(require("../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(f));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/FriendAssistNewToast/userList/userList.js'});require("pages/farm/pages/FriendAssistNewToast/userList/userList.js");