$gwx11_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_10 || [];
function gz$gwx11_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'page-container page-container-abs fst-root'])
Z([3,'onScrollBottom'])
Z([3,'page-scroll'])
Z([3,'true'])
Z([[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]])
Z([3,'index'])
Z([[7],[3,'coupons']])
Z([[6],[[7],[3,'coupon']],[3,'id']])
Z([[9],[[8],'coupon',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'coupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_10=true;
var x=['./sub-inner/my-coupons/my-coupons.wxml','../../components/coupon/coupon.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_10_1()
var cJD=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var hKD=e_[x[0]].i
var oLD=e_[x[0]].j
_ai(hKD,x[1],e_,x[0],1,111)
_ic(x[2],e_,x[0],e,s,cJD,gg);
var cMD=_mz(z,'scroll-view',['bindscrolltolower',2,'class',1,'scrollY',2],[],e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,5,e,s,gg)){oND.wxVkey=1
var lOD=_v()
_(oND,lOD)
var aPD=function(eRD,tQD,bSD,gg){
var xUD=_v()
_(bSD,xUD)
var oVD=_oz(z,10,eRD,tQD,gg)
var fWD=_gd(x[0],oVD,e_,d_)
if(fWD){
var cXD=_1z(z,9,eRD,tQD,gg) || {}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[0],1,343)
return bSD
}
lOD.wxXCkey=2
_2z(z,7,aPD,e,s,gg,lOD,'item','index','{{coupon.id}}')
}
oND.wxXCkey=1
_(cJD,cMD)
hKD.pop()
oLD.pop()
_(r,cJD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/my-coupons/my-coupons.wxml'] = [$gwx11_XC_10, './sub-inner/my-coupons/my-coupons.wxml'];else __wxAppCode__['sub-inner/my-coupons/my-coupons.wxml'] = $gwx11_XC_10( './sub-inner/my-coupons/my-coupons.wxml' );
	;__wxRoute = "sub-inner/my-coupons/my-coupons";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/my-coupons/my-coupons.js";define("sub-inner/my-coupons/my-coupons.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/slicedToArray"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),r=e(require("../../api/current-limiting-utils.js")),i=require("../../adapter/index.js"),s=i.wxAPI.navigateTo,u=require("../../api/analytics.js"),c=u.event,p=u.manual_pv,l=require("../../pages/base.js"),d=require("../../utils/split-float.js"),m=require("../../api/index.js").getPoiCouponList,v=l({data:{empty:!1,more:!0,coupon_total_num:0,coupons:[]},index:1,onPreLoad:function(e){var o=e.source,t=void 0===o?0:o,n=e.valid,a=void 0===n||n,r=e.pageIndex,i=void 0===r?1:r,s=e.pageSize;return m({source:t,valid:a,pageIndex:i,pageSize:void 0===s?100:s})},load:function(){var e=this;return a(t().mark((function o(){var a,i,s,u,c,p,l,m,v,_,g,b,h,f,x,w,q,y,M;return t().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return e.loading(!0),o.prev=1,a=e.index,i=e.data.coupons,o.next=5,e.onPreLoad({source:0,valid:!0,pageIndex:a,pageSize:100});case 5:if(s=o.sent,u=s.pageVo,c=u.hasMore,p=u.total,l=s.user_coupon_list,e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:"coupon_list"}),v=p,m=l){o.next=14;break}throw{code:"error",message:"啊哦, 出错了, 请重试"};case 14:for(_=m.length-1;_>-1;--_)g=m[_],b=g.amount,h=d(b),f=n(h,2),g.amount=f[0],g.tail=f[1];if(0!==(x=i.concat(m)).length){o.next=19;break}throw e.uploadCouponInfoEvent(!1),{code:"no-coupon",message:"您当前没有红包哦~"};case 19:1===e.index&&e.uploadCouponInfoEvent(!0),e.index=a+1,e.setData({empty:!1,coupon_total_num:v,coupons:x,more:1===c}),e.error({}),o.next=30;break;case 25:o.prev=25,o.t0=o.catch(1),w=o.t0.code,q=o.t0.message,0===e.data.coupons.length?(y="no-coupon"!==w?"重试":"",M="no-coupon"!==w?"您的手机网络不太顺畅哦":q,e.error({img:"no-coupon",message:"no-coupon"!==w?(0,r.default)(w,M):M,textOK:y,ok:function(){e.index=0,e.load()}}),e.setData({empty:!0})):e.toast({message:(0,r.default)(w,q)});case 30:e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.end(),e.loading(!1);case 32:case"end":return o.stop()}}),o,null,[[1,25]])})))()},onSelectCoupon:function(){},onLoad:function(){this.load(),this.pageMetricsHandler=this.startMetricsPoint("page_load_speed")},onShow:function(){p({c_id:"c_waimai_xpvmq1nd",val_lab:{}})},onClickShowMoreRules:function(e){var t=e.currentTarget.dataset.index;this.setData(o({},"coupons[".concat(t,"].showMoreRules"),!this.data.coupons[t].showMoreRules))},onScrollBottom:function(){this.data.more?this.load():this.uploadNomoreEvent()},onClickGotoCouponExpire:function(){c({event_type:"click",val_bid:"b_waimai_4pkxxadl_mc",val_lab:{custom:{tab_code:3}}}),s({url:"/sub-inner/my-coupons-expired/my-coupons-expired?source=0"})},uploadNomoreEvent:function(){wx.createIntersectionObserver&&!this.observer&&(this.observer=wx.createIntersectionObserver(),this.observer.relativeToViewport().observe(".no-more",(function(){c({event_type:"view",val_bid:"b_waimai_zph42mqo_mv",val_lab:{custom:{tab_code:3}}})})))},uploadCouponInfoEvent:function(e){c({event_type:"view",val_bid:"b_waimai_sk3gjmny_mv",val_lab:{custom:{coupon_source:3,has_coupon:e?1:0}}})},onShareAppMessage:function(){return{title:"超市便利，最快30分钟送达",path:"/pages/index/index?from=wxapp_coupons&us=16012"}}});(0,i.InitPage)(v);
},{isPage:true,isComponent:true,currentFile:'sub-inner/my-coupons/my-coupons.js'});require("sub-inner/my-coupons/my-coupons.js");