$gwx25_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_12 || [];
function gz$gwx25_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showOfflineStore']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_12=true;
var x=['./pages/item/components/offline-store/offline-store.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_12_1()
var cWO=_v()
_(r,cWO)
if(_oz(z,0,e,s,gg)){cWO.wxVkey=1
}
cWO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/offline-store/offline-store.wxml'] = [$gwx25_XC_12, './pages/item/components/offline-store/offline-store.wxml'];else __wxAppCode__['pages/item/components/offline-store/offline-store.wxml'] = $gwx25_XC_12( './pages/item/components/offline-store/offline-store.wxml' );
	;__wxRoute = "pages/item/components/offline-store/offline-store";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/offline-store/offline-store.js";define("pages/item/components/offline-store/offline-store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),r=require("../../common/js/util/util.js"),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("../../common/constants/ptag-constants")),i=require("../../common/js/model/base-model.js");new t.JDComponent({properties:{skinStyle:String,skin:{type:Object,value:{}},skuId:String,venderId:String,spAttr:{type:Object,value:{}},skumark:Number},behaviors:[],data:{showOfflineStore:!1,storeInfo:{}},observers:{skuId:function(t,e){this.updateOfflineStore(t,e)}},methods:{gotoStoreList:function(t){var e=t.currentTarget.dataset.url;r.reporter.reportClick(o.STORE_INFO_CLICK),(0,r.gotoUrl)(this,{url:e,omitH5Params:!0})},updateOfflineStore:function(t,e){e&&t==e||!t||this.getLocation()},initOfflineStore:function(){var t=this,e=this.data,r=e.venderId;return e.skuId&&r?void this.getStoreInfo().then(function(e){t.handleOfflineStoreData(e)}).catch(function(){t.setData({showOfflineStore:!1}),t.triggerEvent("onShowAsyncFloor",!1)}):(this.setData({showOfflineStore:!1}),void this.triggerEvent("onShowAsyncFloor",!1))},getLocation:function(){var t=this;this.data&&this.data.longitude&&this.data.latitude?this.initOfflineStore():e.default.getLocation({type:"gcj02",success:function(e){var r=e.longitude,o=void 0===r?"":r,i=e.latitude,s=void 0===i?"":i;t.setData({longitude:o,latitude:s},function(){t.initOfflineStore()})},fail:function(e){t.initOfflineStore()}})},getStoreInfo:function(){var t=this.data,e=t.skuId,r=t.venderId,o=t.spAttr,s=void 0===o?{}:o,n=t.skumark,a=void 0===n?0:n,d=t.longitude,u=t.latitude;return r&&s&&d?(0,i.commonRequest)({api:"storeInfo",param:{venid:r,tssp:s.tssp||"",fdms:s.fdms||"",longitude:d,latitude:u,skumark:a}}).then(function(t){if(0==t.errcode&&t.result){if(0==t.errcode&&t.result){var o=t.result,i=o.name,n=o.fullAddress,f=o.distance;return{storeName:i,storeAddress:n,storeDistance:void 0===f?0:f,moreUrl:"https://md-mobile.jd.com/storefromwxmobileqq/storeinfolistview?skuId="+e+"&venderId="+r+"&lng="+d+"&lat="+u+"&firstAddress=&secondAddress=&thirdAddress=&tssp="+(s.tssp||"")+"&fdms="+(s.fdms||"")+"&skumark="+a}}return Promise.reject()}return Promise.reject()}).catch(function(){return Promise.reject()}):Promise.reject()},handleOfflineStoreData:function(t){var e=t.storeName,i=void 0===e?"":e,s=t.storeAddress,n=void 0===s?"":s,a=t.storeDistance,d=void 0===a?0:a,u=t.moreUrl,f=void 0===u?"":u,l="";if(!i||!n||!d)return this.setData({showOfflineStore:!1}),void this.triggerEvent("onShowAsyncFloor",!1);if(d>1e3){var c=(1*d/1e3).toFixed(1);l=(c=c>999?"999+":c)+"km"}else d>0&&(l=d+"m");r.reporter.reportExposure(o.STORE_INFO_EXP),this.setData({title:"线下门店",showOfflineStore:!0,storeInfo:{name:i,address:n,distance:l},moreUrl:f}),this.triggerEvent("onShowAsyncFloor",!0)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/offline-store/offline-store.js'});require("pages/item/components/offline-store/offline-store.js");