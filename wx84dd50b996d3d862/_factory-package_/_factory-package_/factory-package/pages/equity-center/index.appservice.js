$gwx12_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_39 || [];
function gz$gwx12_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'权益中心'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'swiperList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'couponList']],[3,'length']]]],[[2,'!'],[[6],[[7],[3,'activityList']],[3,'length']]]])
Z([3,'container'])
Z([[6],[[7],[3,'swiperList']],[3,'length']])
Z([[6],[[7],[3,'couponList']],[3,'length']])
Z([[7],[3,'couponList']])
Z([3,'index'])
Z([3,'receiveCouponClick'])
Z([[7],[3,'item']])
Z(z[14])
Z([[6],[[7],[3,'activityList']],[3,'length']])
Z([3,'receiveCouponSuccess'])
Z([3,'activityCoupon'])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'1000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_39=true;
var x=['./factory-package/pages/equity-center/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_39_1()
var cKM=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cKM)
var oLM=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oLM)
var lMM=_n('view')
_rz(z,lMM,'hidden',6,e,s,gg)
var aNM=_v()
_(lMM,aNM)
if(_oz(z,7,e,s,gg)){aNM.wxVkey=1
var tOM=_n('app-nodata')
_(aNM,tOM)
}
var ePM=_n('view')
_rz(z,ePM,'class',8,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,9,e,s,gg)){bQM.wxVkey=1
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,10,e,s,gg)){oRM.wxVkey=1
var oTM=_v()
_(oRM,oTM)
var fUM=function(hWM,cVM,oXM,gg){
var oZM=_mz(z,'coupon',['bind:click',13,'data-item',1,'itemdata',2],[],hWM,cVM,gg)
_(oXM,oZM)
return oXM
}
oTM.wxXCkey=4
_2z(z,11,fUM,e,s,gg,oTM,'item','index','index')
}
var xSM=_v()
_(ePM,xSM)
if(_oz(z,16,e,s,gg)){xSM.wxVkey=1
}
bQM.wxXCkey=1
oRM.wxXCkey=1
oRM.wxXCkey=3
xSM.wxXCkey=1
_(lMM,ePM)
aNM.wxXCkey=1
aNM.wxXCkey=3
_(r,lMM)
var l1M=_mz(z,'receive-coupon',['bind:success',17,'id',1],[],e,s,gg)
_(r,l1M)
var a2M=_mz(z,'app-user-login',['bind:success',19,'id',1,'zIndex',2],[],e,s,gg)
_(r,a2M)
var t3M=_n('app-privacy-setting')
_rz(z,t3M,'id',22,e,s,gg)
_(r,t3M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/equity-center/index.wxml'] = [$gwx12_XC_39, './factory-package/pages/equity-center/index.wxml'];else __wxAppCode__['factory-package/pages/equity-center/index.wxml'] = $gwx12_XC_39( './factory-package/pages/equity-center/index.wxml' );
	;__wxRoute = "factory-package/pages/equity-center/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/equity-center/index.js";define("factory-package/pages/equity-center/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../utils/debounce")),i=o(require("../../../service/user")),n=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=u(e);if(r&&r.has(t))return r.get(t);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in t)if("default"!==a&&Object.prototype.hasOwnProperty.call(t,a)){var o=n?Object.getOwnPropertyDescriptor(t,a):null;o&&(o.get||o.set)?Object.defineProperty(i,a,o):i[a]=t[a]}i.default=t,r&&r.set(t,i);return i}(require("../../utils/api")),a=require("../../utils/handleApiUrlToMini");function u(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(u=function(t){return t?r:e})(t)}function o(t){return t&&t.__esModule?t:{default:t}}Page({data:{networkAwait:!0,networkFailed:!1,swiperList:[],swiperAutoPlay:!1,swiperCurrent:0,couponList:[],activityList:[]},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_factory_equitycenter_pv",t),this.getEquityBanner(),this.getEquityCoupon()},onReady:function(){this.setData({networkAwait:!1})},onShow:function(){this.data.swiperAutoPlay||this.setData({swiperAutoPlay:!0})},onHide:function(){this.data.swiperAutoPlay&&this.setData({swiperAutoPlay:!1})},onShareAppMessage:function(){return{title:"权益中心",path:"/".concat(this.route)}},onSwiperChange:function(t){var e=t.detail.current;this.setData({swiperCurrent:e})},swiperClick:(0,r.default)((function(t){var e=t.currentTarget.dataset,r=e.item,n=e.index;if((getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equitycenter_swiper_click",{siteID:n+1}),r.jumpUrl.indexOf("/h5/index")>0)&&!i.default.getUser())return i.default.appLogin({statArgv:{source:0},nativeUrl:r.jumpUrl}),!1;r.jumpUrl&&wx.navigateTo({url:r.jumpUrl,fail:function(t){"navigateTo:fail webview count limit exceed"===t.errMsg&&wx.redirectTo({url:r.jumpUrl})}})}),300),receiveCouponClick:(0,r.default)((function(t){if(!i.default.getUser())return i.default.appLogin({statArgv:{source:0}}),!1;var e=t.currentTarget.dataset.item,r=this.selectComponent("#activityCoupon");r&&r.showClick({activityId:e.activityId,activityName:e.activityName,factoryId:e.factoryId,factoryName:e.factoryName,displayArea:e.displayArea,packetId:e.redPacketKey,num:e.fixedAmount,factoryUserId:e.factoryUserId})}),300),receiveCouponSuccess:function(){this.getEquityCoupon()},activityClick:(0,r.default)((function(t){var e=i.default.getUser(),r=t.currentTarget.dataset.item;if(!e)return i.default.appLogin({statArgv:{source:0},nativeUrl:r.jumpUrl}),!1;r.jumpUrl&&wx.navigateTo({url:r.jumpUrl,fail:function(t){"navigateTo:fail webview count limit exceed"===t.errMsg&&wx.redirectTo({url:r.jumpUrl})}})}),300),getEquityBanner:function(){var r=this;return e(t().mark((function e(){var i,u,o,c,s,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.getOpenBrandHomeRightsBanner();case 3:i=t.sent,u=i.result,o=u.brandActivityConfig,c=u.headConfig,s=o.map((function(t){return t.jumpUrl=(0,a.handleUrl2Path)(t.h5Url),1===t.activityType&&(t.jumpUrl=(0,a.getContentCollectPath)(t.activityId)),[2,3,4,5,6].includes(t.activityType)&&(t.jumpUrl=(0,a.getActivityH5MiniPath)(t.h5Url)),t})).filter((function(t){return t.jumpUrl})),l=c.map((function(t){return t.jumpUrl=(0,a.handleUrl2Path)(t.h5Url),1===t.activityType&&(t.jumpUrl=(0,a.getContentCollectPath)(t.activityId)),[2,3,4,5,6].includes(t.activityType)&&(t.jumpUrl=(0,a.getActivityH5MiniPath)(t.h5Url)),t})).filter((function(t){return t.jumpUrl})),r.setData({activityList:s,swiperList:l}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0),console.error(t.t0);case 13:case"end":return t.stop()}}),e,null,[[0,10]])})))()},getEquityCoupon:function(){var r=this;return e(t().mark((function e(){var a,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=i.default.getUser(),t.next=4,n.getOpenBrandHomeRightsCoupon({authorization:a?a.session:""});case 4:u=t.sent,r.setData({couponList:u.result||[]}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),e,null,[[0,8]])})))()}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/equity-center/index.js'});require("factory-package/pages/equity-center/index.js");