$gwx4_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_35 || [];
function gz$gwx4_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'right data-v-465d86dc'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'linkToCoupon']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'__l'])
Z([3,'data-v-465d86dc'])
Z([3,'arrow-right'])
Z([3,'20'])
Z([3,'f0c59efe-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_35=true;
var x=['./packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_35_1()
var oRN=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var lSN=_mz(z,'u-icon',['bind:__l',3,'class',1,'name',2,'size',3,'vueId',4],[],e,s,gg)
_(oRN,lSN)
_(r,oRN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.wxml'] = [$gwx4_XC_35, './packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.wxml'];else __wxAppCode__['packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.wxml'] = $gwx4_XC_35( './packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.wxml' );
	;__wxRoute = "packageTicket/TicketSubmit/components/OrderConfirmTicketInfo";__wxRouteBegin = true;__wxAppCurrentFile__="packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.js";define("packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageTicket/TicketSubmit/components/OrderConfirmTicketInfo"],{"095d":function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return c})),n.d(t,"a",(function(){return o}));var o={uIcon:function(){return n.e("node-modules/uview-ui/components/u-icon/u-icon").then(n.bind(null,"f86b"))}},r=function(){var e=this,t=(e.$createElement,e._self._c,e.getColor()),n=e.checkedCoupon?null:e.enableFlowList.length,o=!e.checkedCoupon&&n>0?e.enableFlowList.length:null;e.$mp.data=Object.assign({},{$root:{m0:t,g0:n,g1:o}})},c=[]},"1cd9":function(t,n,o){(function(t){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c=o("9ab4"),i=function(e){return e&&e.__esModule?e:{default:e}}(o("66fd")),u=o("60a3"),a=o("4bb5");function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function l(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,p(o.key),o)}}function p(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function d(e,t,n){return t=b(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],b(e).constructor):t.apply(e,n))}function b(e){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function s(e,t){return(s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var m=(0,a.namespace)("orderConfirm"),y=(0,a.namespace)("train"),v=function(e){function n(){return f(this,n),d(this,n,arguments)}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&s(e,t)}(n,e),function(e,t,n){t&&l(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(n,[{key:"getColor",get:function(){var e=this;return function(){return e.checkedCoupon||e.enableFlowList&&e.enableFlowList.length>0?"#ea364c":"#999"}}},{key:"linkToCoupon",value:function(){t.$emit("openCouponPopup")}}]),n}(i.default);(0,c.__decorate)([y.State("enableFlowList")],v.prototype,"enableFlowList",void 0),(0,c.__decorate)([m.State("ticketDetail")],v.prototype,"ticketDetail",void 0),(0,c.__decorate)([m.State("orderTotal")],v.prototype,"orderTotal",void 0),(0,c.__decorate)([m.State("FenXiaoDisCountModel")],v.prototype,"FenXiaoDisCountModel",void 0),(0,c.__decorate)([(0,u.Prop)({default:null})],v.prototype,"checkedCoupon",void 0),v=(0,c.__decorate)([(0,u.Component)({components:{Divider:function(){o.e("components/Divider/Divider").then(function(){return resolve(o("b10c"))}.bind(null,o)).catch(o.oe)}}})],v),n.default=v}).call(this,o("543d").default)},3598:function(e,t,n){var o=n("f74a");n.n(o).a},c526:function(e,t,n){n.r(t);var o=n("095d"),r=n("ccaf");for(var c in r)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(c);n("3598");var i=n("f0c5"),u=Object(i.a)(r.default,o.b,o.c,!1,null,"465d86dc",null,!1,o.a,void 0);t.default=u.exports},ccaf:function(e,t,n){n.r(t);var o=n("1cd9"),r=n.n(o);for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);t.default=r.a},f74a:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageTicket/TicketSubmit/components/OrderConfirmTicketInfo-create-component",{"packageTicket/TicketSubmit/components/OrderConfirmTicketInfo-create-component":function(e,t,n){n("543d").createComponent(n("c526"))}},[["packageTicket/TicketSubmit/components/OrderConfirmTicketInfo-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.js'});require("packageTicket/TicketSubmit/components/OrderConfirmTicketInfo.js");