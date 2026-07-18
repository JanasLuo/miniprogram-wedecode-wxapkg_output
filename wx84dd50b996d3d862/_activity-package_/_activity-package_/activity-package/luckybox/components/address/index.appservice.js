$gwx2_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_36 || [];
function gz$gwx2_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_36=true;
var x=['./activity-package/luckybox/components/address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/components/address/index.wxml'] = [$gwx2_XC_36, './activity-package/luckybox/components/address/index.wxml'];else __wxAppCode__['activity-package/luckybox/components/address/index.wxml'] = $gwx2_XC_36( './activity-package/luckybox/components/address/index.wxml' );
	;__wxRoute = "activity-package/luckybox/components/address/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/luckybox/components/address/index.js";define("activity-package/luckybox/components/address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../../utils/debounce.js")),s=i(require("../../../../utils/util.js")),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=a(t);if(r&&r.has(e))return r.get(e);var s={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(s,i,o):s[i]=e[i]}s.default=e,r&&r.set(e,s);return s}(require("../../../api/api.js"));function a(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(a=function(e){return e?r:t})(e)}function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{recordId:{type:Number,value:0},result:{type:Object,value:null}},data:{cityInfo:null},lifetimes:{attached:function(){var e=this,t=this.data.result;if(t){var r=t.name,s=t.phone,n=t.address;this.setData({setName:r,setPhone:s,setAddress:n||"请输入详细地址"},(function(){if("请输入详细地址"===e.data.setAddress)var t=setTimeout((function(){e.setData({setAddress:""}),clearTimeout(t)}),50)}))}else this.setData({setAddress:"请输入详细地址"},(function(){var t=setTimeout((function(){e.setData({setAddress:""}),clearTimeout(t)}),50)}))}},methods:{submitAddressClick:(0,r.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_gacha_window_click",{typeid:4});var t=e.detail,r=t.value,n=t.value,a=n.address,i=n.name,o=n.phone,u=s.default.regExpName(i),d=s.default.regExpPhone(o),c=!(a.length>0)&&"请填写详细地址";u||d||c?wx.showToast({icon:"none",title:u||d||c}):this.submitInfo(r)}),300),submitInfo:function(r){var s=this;return t(e().mark((function t(){var a,i,o,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.data,i=a.result,o=a.recordId,r.addressid=0,r.recordid=o,i&&(r.addressid=i.id,r.recordid=i.recordId),e.prev=4,e.next=7,n.setUserAddress(r);case 7:0===(u=e.sent).returncode?(wx.showToast({icon:"success",title:"保存成功"}),i&&s.triggerEvent("success",{current:i._index,data:{id:u.result,name:r.name,phone:r.phone,address:r.address}}),s.triggerEvent("close")):wx.showToast({title:u.message,icon:"none"}),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(4),console.error(e.t0);case 14:case"end":return e.stop()}}),t,null,[[4,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/luckybox/components/address/index.js'});require("activity-package/luckybox/components/address/index.js");