$gwx2_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_40 || [];
function gz$gwx2_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'orderDetail']],[3,'order']])
Z([3,'ticket-info data-v-6eb41790'])
Z([[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'orderAmount']],[[2,'=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'orderAmount']],[1,0]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'extraParams']],[[2,'||'],[[6],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'extraParams']],[3,'channelPreferAmount']],[[2,'=='],[[6],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'extraParams']],[3,'channelPreferAmount']],[1,0]]]])
Z([[2,'&&'],[[6],[[7],[3,'orderDetail']],[3,'order']],[[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'preferenceAmount']],[[2,'=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'preferenceAmount']],[1,0]]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payAmount']],[[2,'=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payAmount']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'realChannelName']],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'ORDER_CLOSED']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_CANCEL']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_WAIT']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payTime']],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'ORDER_CLOSED']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_CANCEL']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_WAIT']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_40=true;
var x=['./packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_40_1()
var cOP=_v()
_(r,cOP)
if(_oz(z,0,e,s,gg)){cOP.wxVkey=1
var oPP=_n('view')
_rz(z,oPP,'class',1,e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,2,e,s,gg)){lQP.wxVkey=1
}
var aRP=_v()
_(oPP,aRP)
if(_oz(z,3,e,s,gg)){aRP.wxVkey=1
}
var tSP=_v()
_(oPP,tSP)
if(_oz(z,4,e,s,gg)){tSP.wxVkey=1
}
var eTP=_v()
_(oPP,eTP)
if(_oz(z,5,e,s,gg)){eTP.wxVkey=1
}
var bUP=_v()
_(oPP,bUP)
if(_oz(z,6,e,s,gg)){bUP.wxVkey=1
}
var oVP=_v()
_(oPP,oVP)
if(_oz(z,7,e,s,gg)){oVP.wxVkey=1
}
lQP.wxXCkey=1
aRP.wxXCkey=1
tSP.wxXCkey=1
eTP.wxXCkey=1
bUP.wxXCkey=1
oVP.wxXCkey=1
_(cOP,oPP)
}
cOP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'] = [$gwx2_XC_40, './packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'];else __wxAppCode__['packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'] = $gwx2_XC_40( './packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml' );
	;__wxRoute = "packageSVS/SVSOrderDetail/components/SVSOrderInfo";__wxRouteBegin = true;__wxAppCurrentFile__="packageSVS/SVSOrderDetail/components/SVSOrderInfo.js";define("packageSVS/SVSOrderDetail/components/SVSOrderInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageSVS/SVSOrderDetail/components/SVSOrderInfo"],{"54e5":function(r,t,o){function n(r){return(n="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(r){return e(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":e(r)})(r)}Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var a=o("9ab4"),u=function(e){return e&&e.__esModule?e:{default:e}}(o("66fd")),d=o("60a3"),i=o("4bb5"),l=o("a3cc");function c(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}function f(e,r,t){return r=p(r),function(e,r){if(r&&("object"===n(r)||"function"==typeof r))return r;if(void 0!==r)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(r,t||[],p(e).constructor):r.apply(e,t))}function p(e){return(p=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function s(e,r){return(s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,r){return e.__proto__=r,e})(e,r)}var m=(0,i.namespace)("newsvs"),b=function(e){function r(){var e;return c(this,r),(e=f(this,r,arguments)).payChannel=l.payChannel,e}return function(e,r){if("function"!=typeof r&&null!==r)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),r&&s(e,r)}(r,e),function(e,r,t){return Object.defineProperty(e,"prototype",{writable:!1}),e}(r)}(u.default);(0,a.__decorate)([m.State("svsOrderDetail")],b.prototype,"orderDetail",void 0),b=(0,a.__decorate)([d.Component],b),t.default=b},afe9:function(e,r,t){t.d(r,"b",(function(){return o})),t.d(r,"c",(function(){return n})),t.d(r,"a",(function(){}));var o=function(){var e=this,r=(e.$createElement,e._self._c,e.orderDetail.order&&(e.orderDetail.order.orderAmount||0==e.orderDetail.order.orderAmount)?Number(e.orderDetail.order.orderAmount/100).toFixed(2):null),t=e.orderDetail.order&&e.orderDetail.order.extraParams&&(e.orderDetail.order.extraParams.channelPreferAmount||0==e.orderDetail.order.extraParams.channelPreferAmount)&&e.orderDetail.order.extraParams.channelPreferAmount>0?Number(e.orderDetail.order.extraParams.channelPreferAmount/100).toFixed(2):null,o=!e.orderDetail.order||!e.orderDetail.order.extraParams||!e.orderDetail.order.extraParams.channelPreferAmount&&0!=e.orderDetail.order.extraParams.channelPreferAmount||e.orderDetail.order.extraParams.channelPreferAmount>0?null:Number(e.orderDetail.order.extraParams.channelPreferAmount/100).toFixed(2),n=e.orderDetail.order&&e.orderDetail.order&&(e.orderDetail.order.preferenceAmount||0==e.orderDetail.order.preferenceAmount)&&e.orderDetail.order.preferenceAmount>0?Number(e.orderDetail.order.preferenceAmount/100).toFixed(2):null,a=!e.orderDetail.order||!e.orderDetail.order||!e.orderDetail.order.preferenceAmount&&0!=e.orderDetail.order.preferenceAmount||e.orderDetail.order.preferenceAmount>0?null:Number(e.orderDetail.order.preferenceAmount/100).toFixed(2),u=e.orderDetail.order&&(e.orderDetail.order.payAmount||0==e.orderDetail.order.payAmount)?["PAY_WAIT","PAY_CANCEL","ORDER_CLOSED","CREATED"].includes(e.orderDetail.order.payStatus):null,d=e.orderDetail.order&&(e.orderDetail.order.payAmount||0==e.orderDetail.order.payAmount)?Number(e.orderDetail.order.payAmount/100).toFixed(2):null;e.$mp.data=Object.assign({},{$root:{g0:r,g1:t,g2:o,g3:n,g4:a,g5:u,g6:d}})},n=[]},be09:function(e,r,t){t.r(r);var o=t("afe9"),n=t("f50c");for(var a in n)["default"].indexOf(a)<0&&function(e){t.d(r,e,(function(){return n[e]}))}(a);t("c4012");var u=t("f0c5"),d=Object(u.a)(n.default,o.b,o.c,!1,null,"6eb41790",null,!1,o.a,void 0);r.default=d.exports},c4012:function(e,r,t){var o=t("d547");t.n(o).a},d547:function(e,r,t){},f50c:function(e,r,t){t.r(r);var o=t("54e5"),n=t.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){t.d(r,e,(function(){return o[e]}))}(a);r.default=n.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageSVS/SVSOrderDetail/components/SVSOrderInfo-create-component",{"packageSVS/SVSOrderDetail/components/SVSOrderInfo-create-component":function(e,r,t){t("543d").createComponent(t("be09"))}},[["packageSVS/SVSOrderDetail/components/SVSOrderInfo-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageSVS/SVSOrderDetail/components/SVSOrderInfo.js'});require("packageSVS/SVSOrderDetail/components/SVSOrderInfo.js");