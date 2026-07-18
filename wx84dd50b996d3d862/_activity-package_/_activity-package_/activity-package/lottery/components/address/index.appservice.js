$gwx2_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_30 || [];
function gz$gwx2_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_30=true;
var x=['./activity-package/lottery/components/address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/components/address/index.wxml'] = [$gwx2_XC_30, './activity-package/lottery/components/address/index.wxml'];else __wxAppCode__['activity-package/lottery/components/address/index.wxml'] = $gwx2_XC_30( './activity-package/lottery/components/address/index.wxml' );
	;__wxRoute = "activity-package/lottery/components/address/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/lottery/components/address/index.js";define("activity-package/lottery/components/address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var n={},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var i=s?Object.getOwnPropertyDescriptor(e,a):null;i&&(i.get||i.set)?Object.defineProperty(n,a,i):n[a]=e[a]}n.default=e,r&&r.set(e,n);return n}(require("../../../api/api")),s=i(require("../../../../utils/debounce")),a=i(require("../../../../utils/util"));function i(e){return e&&e.__esModule?e:{default:e}}function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}Component({properties:{prizeInfo:Object},data:{},lifetimes:{attached:function(){this.addressInit()}},methods:{addressInit:function(){var e=this.data.prizeInfo,t=e.name,r=e.phone,n=e.address;this.setData({submitName:t,submitPhone:r,submitAddress:n})},serAdressInfo:(0,s.default)((function(e){var t=e.detail,r=t.value,n=t.value,s=n.address,i=n.name,o=n.phone,u=a.default.regExpName(i),c=a.default.regExpPhone(o),d=!(s.length>0)&&"请填写详细地址";u||c||d?this.showToast(u||c||d):this.submitInfo(r)}),300),submitInfo:function(s){var a=this;return r(e().mark((function r(){var i,o,u,c,d,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.data,o=i.prizeInfo,u=i.prizeInfo,c=u.addressid,d=u.recordId,s.addressid=c||0,s.recordid=d,e.prev=3,e.next=6,n.setUserAddress(s);case 6:0===(f=e.sent).returncode?(a.triggerEvent("success",t(t({},o),s)),a.triggerEvent("close")):wx.showToast({title:f.message,icon:"none"}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),console.error(e.t0);case 13:case"end":return e.stop()}}),r,null,[[3,10]])})))()},showToast:function(e){wx.showToast({title:e,icon:"none"})}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/lottery/components/address/index.js'});require("activity-package/lottery/components/address/index.js");