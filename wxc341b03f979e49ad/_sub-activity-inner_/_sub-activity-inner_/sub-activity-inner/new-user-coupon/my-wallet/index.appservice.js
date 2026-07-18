$gwx5_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_25 || [];
function gz$gwx5_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'background-image:url(https://p0.meituan.net/travelcube/941a21d9b2ef6f5280ae0e3eba9b8e7d369143.png);background-size:750rpx 766rpx;background-position: 0 0;'])
Z([3,'我的账户'])
Z([3,'middle'])
Z([3,'font-size:36rpx;letter-spacing:0;line-height:36rpx;font-weight:500;'])
Z([3,'scrollToLower'])
Z([3,'page-wrapper'])
Z([1,150])
Z([3,'list'])
Z([[2,'>'],[[6],[[7],[3,'records']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'records']])
Z(z[11])
Z([3,'coin-list-item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,5]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_25=true;
var x=['./sub-activity-inner/new-user-coupon/my-wallet/index.wxml','../../common/page-loading/index.wxml','../../common/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_25_1()
var aVL=e_[x[0]].i
var tWL=e_[x[0]].j
_ai(aVL,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var eXL=_v()
_(r,eXL)
var bYL=_oz(z,1,e,s,gg)
var oZL=_gd(x[0],bYL,e_,d_)
if(oZL){
var x1L=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
eXL.wxXCkey=3
oZL(x1L,x1L,eXL,gg)
gg.f=cur_globalf
}
else _w(bYL,x[0],1,113)
var o2L=_mz(z,'nav-bar',['showBack',-1,'navStyle',2,'title',1,'titlePlace',2,'titleStyle',3],[],e,s,gg)
_(r,o2L)
var f3L=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',6,'class',1,'lowerThreshold',2,'type',3],[],e,s,gg)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,10,e,s,gg)){c4L.wxVkey=1
var h5L=_v()
_(c4L,h5L)
var o6L=function(o8L,c7L,l9L,gg){
var tAM=_mz(z,'view',['listItem',-1,'class',15],[],o8L,c7L,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,16,o8L,c7L,gg)){eBM.wxVkey=1
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,17,o8L,c7L,gg)){bCM.wxVkey=1
}
eBM.wxXCkey=1
bCM.wxXCkey=1
_(l9L,tAM)
return l9L
}
h5L.wxXCkey=2
_2z(z,13,o6L,e,s,gg,h5L,'item','index','index')
}
c4L.wxXCkey=1
_(r,f3L)
aVL.pop()
tWL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/my-wallet/index.wxml'] = [$gwx5_XC_25, './sub-activity-inner/new-user-coupon/my-wallet/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/my-wallet/index.wxml'] = $gwx5_XC_25( './sub-activity-inner/new-user-coupon/my-wallet/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/my-wallet/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/my-wallet/index.js";define("sub-activity-inner/new-user-coupon/my-wallet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("../../../utils/business/errorInfoReport.js")),i=require("../../../pages/base.js"),o=require("../../../adapter/index.js"),s=o.InitPage,c=o.Login,u=require("../../../api/index.js"),d=u.inviteMyWallet,l=u.inviteRecords,p=require("../../../api/analytics.js").manual_pv;s(i({data:{records:[],activityInfo:{},pageLoading:{show:!0},isLoadingRecord:!1,navVisible:!1,page:{from:0,limit:10,hasMore:!0}},onLoad:function(e){var t=e.channel_id,r=e.rule_id;this.channel_id=t||-999,this.rule_id=r||-999,wx.hideShareMenu(),this.getAwardList()},onShow:function(){var e=this;return a(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return p({c_id:"c_waimai_5384el90",val_lab:{custom:{channel_id:e.channel_id||-999,rule_id:e.rule_id||-999}}}),e.loading(!1),t.next=4,e.getBaseInfo({isFirst:!0});case 4:case"end":return t.stop()}}),t)})))()},getBaseInfo:function(){var e=this;return a(r().mark((function t(){var a,i,o,s,u,l,p,f,h,g,m,v,w,L,b,x;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,d("","GET");case 3:a=t.sent,i=a.myProcess,o=a.amount,s=a.ruleText,l=(u=i||{}).totalAmount,p=void 0===l?"0":l,f=u.onTheWay,h=void 0===f?"0":f,g=u.onTheWayText,m=void 0===g?"":g,v=u.withdrawnAmount,w=void 0===v?"0":v,e.setData({activityInfo:{myProcess:{totalAmount:p,onTheWay:h,onTheWayText:m,withdrawnAmount:w},amount:o,ruleText:s},pageLoading:{show:!1},showCountFloat:"0"!==o},(function(){n.default.raptorSetMetric("SGGetMyWalletInfoRenderedSuccess",1)})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),t.t0.code?(L=t.t0.code,b=t.t0.msg,n.default.raptorSetMetric("SGGetMyWalletInfoApiFail",1,{code:L,msg:b}),5===L?c():(e.setData({pageLoading:{show:!1}}),e.toast({message:"请求异常，请稍后重试"}))):(x=t.t0 instanceof Error?"".concat(t.t0):t.t0,n.default.reportErrorInfo("sg-get-my-wallet-info-js-error",x));case 14:case"end":return t.stop()}}),t,null,[[0,11]])})))()},getAwardList:function(){var e=arguments,i=this;return a(r().mark((function a(){var o,s,c,u,d,p,f,h,g;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=e.length>0&&void 0!==e[0]&&e[0],i.setData({isLoadingRecords:!0}),r.prev=2,s=i.data.page,c=s.from,u=s.limit,r.next=6,l({from:c,limit:u},"GET");case 6:d=r.sent,p=d.pageInfo,f=d.records,h=void 0===f?[]:f,n.default.raptorSetMetric("SGGetAwardListApiSuccess",1),g={},h&&h.length>0&&(g.records=o?h:i.data.records.concat(h)),g.page=p,g.page.from+=10,g.isLoadingRecords=!1,i.setData(t({},g),(function(){h&&n.default.raptorSetMetric("SGGetAwardListRenderedSuccess",1)})),r.next=22;break;case 19:r.prev=19,r.t0=r.catch(2),i.setData({isLoadingRecords:!1});case 22:case"end":return r.stop()}}),a,null,[[2,19]])})))()},scrollToLower:function(){var e=this.data,t=e.isLoadingRecords,r=e.page.hasMore;!t&&r&&this.getAwardList()}}));
},{isPage:true,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/my-wallet/index.js'});require("sub-activity-inner/new-user-coupon/my-wallet/index.js");