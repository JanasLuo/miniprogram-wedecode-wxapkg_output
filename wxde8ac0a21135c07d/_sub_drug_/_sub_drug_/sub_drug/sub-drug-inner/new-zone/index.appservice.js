$gwx59_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_63 || [];
function gz$gwx59_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_63=true;
var x=['./sub_drug/sub-drug-inner/new-zone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_63_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/new-zone/index.wxml'] = [$gwx59_XC_63, './sub_drug/sub-drug-inner/new-zone/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/new-zone/index.wxml'] = $gwx59_XC_63( './sub_drug/sub-drug-inner/new-zone/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/new-zone/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/new-zone/index.js";define("sub_drug/sub-drug-inner/new-zone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../../shangou/utils/throttle.js")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),o=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s=require("../../../shangou/pages/base.js"),i=require("../../../shangou/adapter/index.js"),u=i.InitPage,c=i.Jsguard,p=i.Login,g=require("../../../shangou/weapp-redux/index.js").connect,d=require("../../../shangou/utils/mix.js"),h=require("../../../shangou/api/index.js"),l=h.newZone,f=h.getThisCoupon,_=require("../component/wm-sticky/index.outlet.js"),v=require("../../../shangou/api/analytics.js").manual_pv,w="shangou/sub-drug/new-zone/index",y="sub-drug/new-zone/index";u(d(s({data:{categoryList:[],cateId:-1,newUserRegion:{},couponInfo:{},poiList:[],productList:[],pageLoading:{show:!0},showModal:!1},onLoad:function(e){var a=this;return r(t().mark((function r(){var n,o,s,i,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a.isFirst=!0,n=e.category_type,o=e.stid,s=e.source_type,i=e.auto_receive,u=e.autoGetCoupon,a.category_type=Number(n)||0,a.stid=o||"",a.source_type=s||"",a.auto_receive=i||u||"",a.initRequestParams(),t.next=9,a.initPageData();case 9:a.loading(!1),a.isFirst=!1,v({c_id:"c_waimai_deue2qok",val_lab:{stid:o,source_type:s,category_type:n}});case 12:case"end":return t.stop()}}),r)})))()},onShow:function(){var e=this;return r(t().mark((function r(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.initRequestParams(),a=getApp(),"page-refresh"!==a.afterLoginAction){t.next=9;break}return getApp().afterLoginAction="",t.next=6,e.initPageData();case 6:e.data.couponInfo&&0===e.data.couponInfo.coupon_status&&e._receiveCoupon(),t.next=10;break;case 9:e.isFirst||e.initPageData(!1);case 10:case"end":return t.stop()}}),r)})))()},_handleStickyReady:function(e){e.detail&&"true"===this.auto_receive&&this.data.couponInfo&&0===this.data.couponInfo.coupon_status&&this._receiveCoupon()},_getTabScrollTop:function(e){var t=e.detail,r=t.top,a=t.height;this._scrollTop=r,this._height=a},_scrollToTop:function(){var e=this,t=this.createSelectorQuery();t.select(".sticky").boundingClientRect(),t.exec((function(t){t[0]&&t[0].top&&n.pageScrollTo({scrollTop:t[0].top+e._pageScrollTop})}))},_handleTabChange:function(e){var a=this;return r(t().mark((function r(){var n,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.detail,o=n.cateId,s=n.clientY,a.requestParams.request_type=0!==o?2:1,a.requestParams.cateId=o,a.setData({cateId:o}),t.next=6,a.initPageData(!1);case 6:setTimeout((function(){s>a._height&&a._scrollToTop()}));case 7:case"end":return t.stop()}}),r)})))()},initRequestParams:function(){this.requestParams={request_type:1,cateId:0,category_type:this.category_type,extra:"",fingerprint:""}},_getLxParams:function(){var e=this.data;return{has_coupon:e.newUserRegion.newUserCouponList&&e.newUserRegion.newUserCouponList.length?1:0,has_package:e.newUserRegion.drug_chest?1:0,stid:this.stid,category_type:this.category_type,source_type:this.source_type}},_handleReceive:function(e){var a=this;return r(t().mark((function r(){var n,o,s,i,u,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,n=e.coupon_type,o=e.coupon_id,s=e.extra_data,t.next=4,f({coupon_type:n,coupon_id:o,extra_data:s});case 4:i=t.sent,u=i.newUserCouponList[0],c=!1,a.data.couponInfo.amount_text_prefix?c=!0:a.toast({message:"领取成功"}),a.setData({couponInfo:u,showModal:c}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(0),401===t.t0.code?p({afterLoginAction:"page-refresh"}):a.toast({message:t.t0.msg});case 15:case"end":return t.stop()}}),r,null,[[0,11]])})))()},_receiveCoupon:function(){this._handleReceive(this.data.newUserRegion.newUserCouponList[0])},initPageData:function(){var e=arguments,a=this;return r(t().mark((function r(){var n,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=!(e.length>0&&void 0!==e[0])||e[0],t.prev=1,t.next=4,c.getFinger();case 4:return o=t.sent,a.requestParams.fingerprint=o,t.next=8,l(a.requestParams);case 8:if(t.t0=t.sent,t.t0){t.next=11;break}t.t0={};case 11:s=t.t0,n?a.setData({categoryList:s.categoryList,poiList:s.poiList,productList:s.productList,newUserRegion:s.newUserRegion,couponInfo:s.newUserRegion.newUserCouponList[0]||{},pageLoading:{show:!1},cateId:s.categoryList[0]&&s.categoryList[0].cateId}):a.setData({poiList:s.poiList,productList:s.productList}),t.next=19;break;case 15:t.prev=15,t.t1=t.catch(1),5===t.t1.code?p({afterLoginAction:"page-refresh"}):a.setData({pageLoading:{show:!1}});case 19:case"end":return t.stop()}}),r,null,[[1,15]])})))()},onPageScroll:(0,a.default)((function(e){var t=e.scrollTop,r=w||y;_.triggerScroll(this.route||this.page||r,t),this._pageScrollTop=t}),12)}),g()),o);
},{isPage:true,isComponent:true,currentFile:'sub_drug/sub-drug-inner/new-zone/index.js'});require("sub_drug/sub-drug-inner/new-zone/index.js");