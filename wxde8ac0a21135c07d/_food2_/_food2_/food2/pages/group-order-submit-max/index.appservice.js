$gwx54_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_62 || [];
function gz$gwx54_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d0']])
Z([3,'提交订单'])
Z([[2,'!'],[[7],[3,'_d1']]])
Z([a,z[1][1],[3,'-1']])
Z([[7],[3,'_s0']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_62=true;
var x=['./food2/pages/group-order-submit-max/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_62_1()
var cJR=_v()
_(r,cJR)
if(_oz(z,0,e,s,gg)){cJR.wxVkey=1
var hKR=_mz(z,'c-a50c9a',['__tagId',1,'popConfig',1,'title',2],[],e,s,gg)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,4,e,s,gg)){oLR.wxVkey=1
var cMR=_mz(z,'c-d92f5f',['__tagId',5,'style',1],[],e,s,gg)
_(oLR,cMR)
}
oLR.wxXCkey=1
oLR.wxXCkey=3
_(cJR,hKR)
}
cJR.wxXCkey=1
cJR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/group-order-submit-max/index.wxml'] = [$gwx54_XC_62, './food2/pages/group-order-submit-max/index.wxml'];else __wxAppCode__['food2/pages/group-order-submit-max/index.wxml'] = $gwx54_XC_62( './food2/pages/group-order-submit-max/index.wxml' );
	;__wxRoute = "food2/pages/group-order-submit-max/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/group-order-submit-max/index.js";define("food2/pages/group-order-submit-max/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../npm/_babel/runtime_7.19.0/helpers/interopRequireDefault.js"),i=require("../npm/@max/jsx2mp-runtime_1.0.17"),n=a(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),o=require("../npm/_max/max-redux_0.0.10/es/index.js"),l=require("../npm/_max/leez-context_2.5.38/lib/main/index.js"),s=require("./utils/hammer-max/report/index"),u=require("./utils/hammer-max/autoReport/index"),p=(require("./utils/hammer-max/systemInfo/mix.weapp"),require("../npm/_max/leez-theme_2.5.38/lib/main/index.js")),d=(require("../npm/_max/leez-theme-hotel_2.5.38/lib/main/index.js"),require("./constants/index")),m=require("./base/index"),v=(require("./utils/hammer-max/autoReport/navigate"),require("./utils/pageUrls"),require("./page/pageConfig/index")),h=require("./nativeEventListener/index.weapp"),f=require("./page/pageConfig/submitService.weapp"),c=require("./utils/api/index.weapp"),x=require("./utils/hammer-max/systemInfo/index"),S=new s.OwlReport(d.OWL_KEY_MAP.weapp);function g(e){var r=(0,m.usePageConfig)(e,v.pageConfig),t=r.store.getState().pageQuery,a=r.store.getState().isHotelSubmit,n={isPop:!1,isTabPage:!1,halfScreenSubmitHeight:e.halfScreenSubmitHeight,mliveHalfExpandHeight:e.mliveHalfExpandHeight,isBackLive:!1};"1"===e.backLive&&x.IS_ANDROID&&"true"===e.mliveJumpWithoutFloat&&(0,c.knbUse)("mlive.dismissMLiveFloat"),(0,l.setCustomTheme)(p.defaultTheme,{globalTheme:{colorSets:{vipColors:p.vipColors}}}),u.autoReporter.validate(t,{metricKey:d.METRIC_KEY.PROPS,errorLevel:"error",validator:function(e){if(e.isOrderToDelivery){if(!e.toDeliveryCoupons)return"先屯后送缺失 toDeliveryCoupons";if(!e.orderID)return"先屯后送缺失 orderID";if(!e.dealID)return"先屯后送缺失 dealID"}else if(e.isOrderToSelfTake){if(!e.orderID||!e.dealID)return"先买后自提 orderID 或 dealID"}else if("shopCart"!==e.scene&&!e.products&&!e.dealID&&!e.orderID)return"缺失 dealID 或 orderID"}});var s={height:"100%",display:"flex",flexDirection:"column"};E(r.store),(0,c.setNavigationBarTitle)({title:"提交订单"}),this._setChildContextProvider(new o.ReactReduxContext.Provider(r)),this._updateChildProps("0",{title:"提交订单",popConfig:n}),this._updateChildProps("1",{style:s}),this._updateData({_d0:n,_d1:a,_s0:(0,i.createStyle)(s)}),this._updateMethods({})}u.autoReporter.setOwlInstance(S);var _=g;try{(0,h.registerNativeEventListeners)(g,["onShareAppMessage","onShow"])}catch(e){u.autoReporter.reportError(e,{label:"异常-onShareAppMessage",level:"warn"})}var E=function(t){try{r.hideShareMenu()}catch(e){u.autoReporter.reportError(e,{label:"异常-wx.hideShareMenu",level:"warn"})}(0,i.useEffect)((function(){var a,i={title:"美团 | 美食",path:"/food/pages/mt/channel/channel"};try{n.default.on(f.CASHIER_PAY_SUCCESS_EVENT,(function(){a=!0}))}catch(e){u.autoReporter.reportError(e,{label:"异常-wx.event",level:"warn"})}var o=function(){a&&(n.default.off(f.CASHIER_PAY_SUCCESS_EVENT),a=!1,r.navigateBack().catch((function(e){u.autoReporter.reportError(e,{label:"回到上一页失败",level:"info"}),null===m.loadData||void 0===m.loadData||(0,m.loadData)(t,!0)})))},l=function(){return e({},i)};try{(0,h.addNativeEventListener)("onShareAppMessage",l),(0,h.addNativeEventListener)("onShow",o)}catch(e){u.autoReporter.reportError(e,{label:"异常-wx.addNativeEventListener",level:"warn"})}return function(){(0,h.removeNativeEventListener)("onShareAppMessage",l),(0,h.removeNativeEventListener)("onShow",o),n.default.off(f.CASHIER_PAY_SUCCESS_EVENT)}}),[t])};t((0,i.createPage)(_,{}));
},{isPage:true,isComponent:true,currentFile:'food2/pages/group-order-submit-max/index.js'});require("food2/pages/group-order-submit-max/index.js");