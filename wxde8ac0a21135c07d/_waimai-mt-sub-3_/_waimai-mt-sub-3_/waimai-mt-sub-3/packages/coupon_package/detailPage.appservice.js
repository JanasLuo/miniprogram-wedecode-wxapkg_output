$gwx68_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_29 || [];
function gz$gwx68_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-root'])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'fst-root'])
Z([3,'height:100vh;'])
Z([[7],[3,'couponPackageMachId']])
Z([[7],[3,'queryObj']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_29=true;
var x=['./waimai-mt-sub-3/packages/coupon_package/detailPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_29_1()
var oBJ=_n('view')
_rz(z,oBJ,'id',0,e,s,gg)
var fCJ=_mz(z,'view',['capture-bind:touchstart',1,'class',1,'style',2],[],e,s,gg)
var cDJ=_mz(z,'coupon-detail',['machId',4,'queryObj',1],[],e,s,gg)
_(fCJ,cDJ)
_(oBJ,fCJ)
var hEJ=_n('weapp-comp-privacy')
_(oBJ,hEJ)
_(r,oBJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/packages/coupon_package/detailPage.wxml'] = [$gwx68_XC_29, './waimai-mt-sub-3/packages/coupon_package/detailPage.wxml'];else __wxAppCode__['waimai-mt-sub-3/packages/coupon_package/detailPage.wxml'] = $gwx68_XC_29( './waimai-mt-sub-3/packages/coupon_package/detailPage.wxml' );
	;__wxRoute = "waimai-mt-sub-3/packages/coupon_package/detailPage";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-3/packages/coupon_package/detailPage.js";define("waimai-mt-sub-3/packages/coupon_package/detailPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js"),a=(e.Page,e.wx),t=e.getApp,n=e.getCurrentPages,r=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),i=r(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),s=require("../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),u=require("../../../waimai-mt/npm/wmfe/waimai_perf1_0_15/index.js"),o=r(require("../../../waimai-mt/npm/analytics/wechat-sdk3_10_0/lib/index.js")),m=require("../../../npm/@fdfe/mp-cashier/dist/index.js"),c=r(require("../../../waimai-mt/pages/base.js")),p=require("../../../waimai-mt/utils/mix.js"),g=m.mtpay,d=[{step:"before_page_start",time:Date.now()}],l={pageName:"couponPackage-detailPage",query:{},data:{couponPackageMachId:"couponPackage-detailPage",queryObj:{}},getPagePerformanceData:function(){return d},onLoad:function(e){a.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),o.default.setUTM(e),this.query=e;var t="couponPackage-detailPage-"+n().length;this.setData({couponPackageMachId:t,queryObj:e})},onUnload:function(){this.machInstance&&this.machInstance.sendEvent("pageDidDisappear")},useMtPaySDK:function(e){var n,r,s,u,o,m,c,p;return i.default.async((function(d){for(;;)switch(d.prev=d.next){case 0:return n=a.getStorageSync("UUID")||"",t().globalData.uuid=n,r=a.getSystemInfoSync()||{},t().globalData.sysInfo=r,d.next=6,i.default.awrap(t().mmb.getLoginInfo());case 6:if(d.t0=d.sent,d.t0){d.next=9;break}d.t0={};case 9:return s=d.t0,u=s.userId,o=s.token,d.next=14,i.default.awrap(t().mmb.getIdInfo());case 14:if(d.t1=d.sent,d.t1){d.next=17;break}d.t1={};case 17:m=d.t1,c=m.openId,t().globalData.userId=u,t().globalData.token=o,t().globalData.openId=c,p=t().store.getState().wx||{},t().globalData.location=p,g.requestFinancePayment(e);case 25:case"end":return d.stop()}}))}};(0,s.page)(p(l,u.Page,c.default));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-3/packages/coupon_package/detailPage.js'});require("waimai-mt-sub-3/packages/coupon_package/detailPage.js");