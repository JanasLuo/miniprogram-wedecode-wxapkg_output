$gwx_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_5 || [];
function gz$gwx_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cancelClick'])
Z([3,'提交'])
Z([[7],[3,'show']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_5=true;
var x=['./component/activity/store-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_5_1()
var cOB=_mz(z,'store-popup',['bind:cancel',0,'confirmText',1,'show',1,'showConfirm',2],[],e,s,gg)
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/activity/store-address/index.wxml'] = [$gwx_XC_5, './component/activity/store-address/index.wxml'];else __wxAppCode__['component/activity/store-address/index.wxml'] = $gwx_XC_5( './component/activity/store-address/index.wxml' );
	;__wxRoute = "component/activity/store-address/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/activity/store-address/index.js";define("component/activity/store-address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../service/location.js")),n=o(require("../../../utils/debounce")),i=o(require("../../../utils/util")),a=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=c(t);if(r&&r.has(e))return r.get(e);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var o=i?Object.getOwnPropertyDescriptor(e,a):null;o&&(o.get||o.set)?Object.defineProperty(n,a,o):n[a]=e[a]}n.default=e,r&&r.set(e,n);return n}(require("../../../service/complex/api.js"));function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(c=function(e){return e?r:t})(e)}function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{show:{type:Boolean,value:!1,observer:"getLocation"},type:{type:Number,value:2},recordId:{type:Number,value:0}},data:{cityInfo:{provinceId:0,provinceName:"",cityId:0,cityName:""}},pageLifetimes:{show:function(){var e=getCurrentPages()[getCurrentPages().length-1],t=e.data.selectedCity;t&&this.setData({cityInfo:JSON.parse(JSON.stringify({provinceId:t.provinceid,provinceName:t.provincename,cityId:t.cityid,cityName:t.cityname}))},(function(){e.setData({selectedCity:""})}))}},methods:{getLocation:function(e){var t=this;e&&r.default.getArea().then((function(e){t.setData({cityInfo:JSON.parse(JSON.stringify({provinceId:e.provinceid,provinceName:e.provincename,cityId:e.cityid,cityName:e.cityname}))})}))},selectCity:function(){wx.navigateTo({url:"/publicPackage/pages/selectProvince/index"})},submitAddress:(0,n.default)((function(e){var t=e.detail,r=t.value,n=t.value,a=n.address,c=n.phone,o=n.name,s=i.default.regExpName(o),u=i.default.regExpPhone(c),d=!(a.length>0)&&"请填写详细地址";s||u||d?this.showToast(s||u||d):this._submitAddress(r)}),300),_submitAddress:function(r){var n=this;return t(e().mark((function t(){var i,c,o,s,u,d,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.data,c=i.type,o=i.recordId,s=i.cityInfo,u=s.provinceName,d=s.cityName,r.type=c,r.recordid=o,r.addressid=0,r.address="".concat(u," ").concat(d," ").concat(r.address),e.prev=5,e.next=8,a.submitAddress(r);case 8:if(0===(p=e.sent).returncode){e.next=11;break}throw p;case 11:wx.showToast({icon:"success",title:"保存成功"}),n.triggerEvent("success"),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(5),e.t0.returncode&&wx.showToast({icon:"none",title:e.t0.message});case 18:return e.prev=18,n.triggerEvent("cancel"),e.finish(18);case 21:case"end":return e.stop()}}),t,null,[[5,15,18,21]])})))()},cancelClick:function(){this.triggerEvent("cancel")},showToast:function(e){wx.showToast({title:e,icon:"none"})}}});
},{isPage:false,isComponent:true,currentFile:'component/activity/store-address/index.js'});require("component/activity/store-address/index.js");