$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeResultPopup'])
Z([3,'confirmExchange'])
Z([[7],[3,'exchangeShow']])
Z(z[0])
Z([3,'toStroePage'])
Z([3,'看看其他商品'])
Z([[7],[3,'exchangeNoStockShow']])
Z(z[0])
Z([3,'toActivityPage'])
Z([3,'去赚积分'])
Z([[7],[3,'exchangeFailedShow']])
Z(z[0])
Z([3,'writeAddressClick'])
Z([3,'填写地址'])
Z([[2,'&&'],[[7],[3,'exchangeSuccessShow']],[[2,'==='],[[6],[[7],[3,'productInfo']],[3,'productType']],[1,1]]])
Z(z[0])
Z([3,'toMyExchange'])
Z([3,'前往我的兑换查看'])
Z([[2,'&&'],[[7],[3,'exchangeSuccessShow']],[[2,'!=='],[[6],[[7],[3,'productInfo']],[3,'productType']],[1,1]]])
Z(z[0])
Z([3,'submitExchangeInfo'])
Z([[7],[3,'userProductId']])
Z([[7],[3,'addressShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./component/activity/exchange-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var hG=_mz(z,'store-popup',['closeable',-1,'showCancel',-1,'bind:cancel',0,'bind:confirm',1,'show',1],[],e,s,gg)
_(r,hG)
var oH=_mz(z,'store-popup',['closeable',-1,'showCancel',-1,'bind:cancel',3,'bind:confirm',1,'confirmText',2,'show',3],[],e,s,gg)
_(r,oH)
var cI=_mz(z,'store-popup',['closeable',-1,'showCancel',-1,'bind:cancel',7,'bind:confirm',1,'confirmText',2,'show',3],[],e,s,gg)
_(r,cI)
var oJ=_mz(z,'store-popup',['closeable',-1,'bind:cancel',11,'bind:confirm',1,'confirmText',2,'show',3],[],e,s,gg)
_(r,oJ)
var lK=_mz(z,'store-popup',['closeable',-1,'bind:cancel',15,'bind:confirm',1,'confirmText',2,'show',3],[],e,s,gg)
_(r,lK)
var aL=_mz(z,'store-address',['bind:cancel',19,'bind:success',1,'recordId',2,'show',3],[],e,s,gg)
_(r,aL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/activity/exchange-box/index.wxml'] = [$gwx_XC_0, './component/activity/exchange-box/index.wxml'];else __wxAppCode__['component/activity/exchange-box/index.wxml'] = $gwx_XC_0( './component/activity/exchange-box/index.wxml' );
	;__wxRoute = "component/activity/exchange-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/activity/exchange-box/index.js";define("component/activity/exchange-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=c(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var i=n?Object.getOwnPropertyDescriptor(e,o):null;i&&(i.get||i.set)?Object.defineProperty(r,o,i):r[o]=e[o]}r.default=e,a&&a.set(e,r);return r}(require("../../../service/complex/api.js")),n=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e},o=require("../../../service/complex/activity-helper.js");function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(c=function(e){return e?a:t})(e)}Component({properties:{productInfo:{type:Object,value:{},observer:function(e){var t=e.integralCount,a=e.stock;(e||"{}"!==JSON.stringify(e))&&(0===a&&this.setData({exchangeShow:!1,exchangeNoStockShow:!0}),(0,o.getCurrentUserScore)()<t&&this.setData({exchangeShow:!1,exchangeFailedShow:!0}))}}},data:{isExchangeing:!1,exchangeShow:!0,exchangeNoStockShow:!1,exchangeFailedShow:!1,exchangeSuccessShow:!1,addressShow:!1,userProductId:0},methods:{confirmExchange:(0,n.default)((function(){var e=this.data,t=e.isExchangeing,a=e.productInfo.exchangeId;t?console.log("还没兑换完"):(this.data.isExchangeing=!0,this._exchangeGoods(a))}),500),_exchangeGoods:function(e){var n=this;return a(t().mark((function a(){var o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.exchangeGoods({exchange_id:e});case 3:o=t.sent,n.triggerEvent("refresh"),n.setData({userProductId:o.result,exchangeShow:!1,exchangeSuccessShow:!0}),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(0),console.error("兑换结果",t.t0),t.t0&&-3===t.t0.returncode?n.setData({exchangeShow:!1,exchangeNoStockShow:!0}):t.t0&&-1===t.t0.returncode?wx.showToast({icon:"none",title:"网络错误"}):t.t0&&[-2,-10,-11,-12].includes(t.t0.returncode)?wx.showToast({icon:"none",title:t.t0.message}):n.setData({exchangeShow:!1,exchangeFailedShow:!0});case 12:return t.prev=12,n.data.isExchangeing=!1,t.finish(12);case 15:case"end":return t.stop()}}),a,null,[[0,8,12,15]])})))()},toStroePage:(0,n.default)((function(){this.closeResultPopup();var e=getCurrentPages(),t=e.map((function(e){return e.route})).indexOf("activity-package/welfare/store/index");0!==t&&(t>0?wx.navigateBack({delta:e.length-t-1}):wx.redirectTo({url:"/activity-package/welfare/store/index"}))}),500),toActivityPage:(0,n.default)((function(){this.closeResultPopup();var e=getCurrentPages(),t=e.map((function(e){return e.route})).indexOf("activity-package/welfare/index/index");0!==t&&(t>0?wx.navigateBack({delta:e.length-t-1}):wx.navigateTo({url:"/activity-package/welfare/index/index"}))}),500),toMyExchange:(0,n.default)((function(){this.closeResultPopup(),wx.navigateTo({url:"/activity-package/welfare/my-order/index?tabIndex=2"})}),500),writeAddressClick:(0,n.default)((function(){this.setData({exchangeSuccessShow:!1,addressShow:!0})}),500),submitExchangeInfo:(0,n.default)((function(){this.closeResultPopup(),(0,o.asyncUserScoreTotal)()}),500),closeResultPopup:function(){this.setData({userProductId:0,addressShow:!1,exchangeShow:!1,exchangeSuccessShow:!1,exchangeFailedShow:!1,exchangeNoStockShow:!1}),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'component/activity/exchange-box/index.js'});require("component/activity/exchange-box/index.js");