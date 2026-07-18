$gwx_XC_173=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_173 || [];
function gz$gwx_XC_173_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_173_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_173_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_173_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'bg'])
Z([3,'/miniprogram/orderStateBg.png'])
Z([3,'progress'])
Z([[6],[[7],[3,'steps']],[3,'current']])
Z([[6],[[7],[3,'steps']],[3,'status']])
Z([3,'提交申请'])
Z([3,'教练审核'])
Z([3,'平台审核'])
Z([3,'完成'])
Z([3,'step-description'])
Z([[2,'==='],[[6],[[7],[3,'steps']],[3,'current']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'steps']],[3,'current']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'steps']],[3,'status']],[1,'process']])
Z([3,'HH时mm分'])
Z([[12],[[6],[[7],[3,'utils']],[3,'getMillisecondsRemaining']],[[5],[[6],[[7],[3,'afterSalesData']],[3,'auditDeadTime']]]])
Z([[2,'==='],[[6],[[7],[3,'steps']],[3,'status']],[1,'error']])
Z([[2,'==='],[[6],[[7],[3,'steps']],[3,'current']],[1,2]])
Z(z[13])
Z(z[14])
Z([[12],[[6],[[7],[3,'utils']],[3,'getMillisecondsRemaining']],[[5],[[6],[[7],[3,'afterSalesData']],[3,'platformAuditDeadTime']]]])
Z(z[16])
Z([[2,'==='],[[6],[[7],[3,'steps']],[3,'current']],[1,3]])
Z([3,'order-details'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'afterSalesData']],[3,'coachInfo']],[3,'avatarUrl']])
Z([[6],[[7],[3,'afterSalesData']],[3,'mediaUrls']])
Z([3,'index'])
Z([3,'handleImagePreview'])
Z(z[24])
Z([[7],[3,'item']])
Z([[2,'||'],[[7],[3,'isShowCancelRefundBtn']],[[7],[3,'isShowReapplyBtn']]])
Z([3,'fixed safe-area-bottom'])
Z([[7],[3,'isShowCancelRefundBtn']])
Z([[7],[3,'isShowReapplyBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_173_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_173_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_173=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_173=true;
var x=['./pages/student/refundOrderDetails/refundOrderDetails.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_173_1()
var e8VB=_n('view')
_rz(z,e8VB,'class',0,e,s,gg)
var o0VB=_mz(z,'oss-image',['class',1,'url',1],[],e,s,gg)
_(e8VB,o0VB)
var xAWB=_n('view')
_rz(z,xAWB,'class',3,e,s,gg)
var oBWB=_mz(z,'steps',['current',4,'currentStatus',1],[],e,s,gg)
var fCWB=_n('step-item')
_rz(z,fCWB,'title',6,e,s,gg)
_(oBWB,fCWB)
var cDWB=_n('step-item')
_rz(z,cDWB,'title',7,e,s,gg)
_(oBWB,cDWB)
var hEWB=_n('step-item')
_rz(z,hEWB,'title',8,e,s,gg)
_(oBWB,hEWB)
var oFWB=_n('step-item')
_rz(z,oFWB,'title',9,e,s,gg)
_(oBWB,oFWB)
_(xAWB,oBWB)
var cGWB=_n('view')
_rz(z,cGWB,'class',10,e,s,gg)
var oHWB=_v()
_(cGWB,oHWB)
if(_oz(z,11,e,s,gg)){oHWB.wxVkey=1
}
var lIWB=_v()
_(cGWB,lIWB)
if(_oz(z,12,e,s,gg)){lIWB.wxVkey=1
var eLWB=_v()
_(lIWB,eLWB)
if(_oz(z,13,e,s,gg)){eLWB.wxVkey=1
var oNWB=_mz(z,'van-count-down',['format',14,'time',1],[],e,s,gg)
_(eLWB,oNWB)
}
var bMWB=_v()
_(lIWB,bMWB)
if(_oz(z,16,e,s,gg)){bMWB.wxVkey=1
}
eLWB.wxXCkey=1
eLWB.wxXCkey=3
bMWB.wxXCkey=1
}
var aJWB=_v()
_(cGWB,aJWB)
if(_oz(z,17,e,s,gg)){aJWB.wxVkey=1
var xOWB=_v()
_(aJWB,xOWB)
if(_oz(z,18,e,s,gg)){xOWB.wxVkey=1
var fQWB=_mz(z,'van-count-down',['format',19,'time',1],[],e,s,gg)
_(xOWB,fQWB)
}
var oPWB=_v()
_(aJWB,oPWB)
if(_oz(z,21,e,s,gg)){oPWB.wxVkey=1
}
xOWB.wxXCkey=1
xOWB.wxXCkey=3
oPWB.wxXCkey=1
}
var tKWB=_v()
_(cGWB,tKWB)
if(_oz(z,22,e,s,gg)){tKWB.wxVkey=1
}
oHWB.wxXCkey=1
lIWB.wxXCkey=1
lIWB.wxXCkey=3
aJWB.wxXCkey=1
aJWB.wxXCkey=3
tKWB.wxXCkey=1
_(xAWB,cGWB)
_(e8VB,xAWB)
var cRWB=_n('view')
_rz(z,cRWB,'class',23,e,s,gg)
var hSWB=_mz(z,'oss-image',['mode',24,'url',1],[],e,s,gg)
_(cRWB,hSWB)
var oTWB=_v()
_(cRWB,oTWB)
var cUWB=function(lWWB,oVWB,aXWB,gg){
var eZWB=_mz(z,'oss-image',['bind:tap',28,'mode',1,'url',2],[],lWWB,oVWB,gg)
_(aXWB,eZWB)
return aXWB
}
oTWB.wxXCkey=4
_2z(z,26,cUWB,e,s,gg,oTWB,'item','index','index')
_(e8VB,cRWB)
var b9VB=_v()
_(e8VB,b9VB)
if(_oz(z,31,e,s,gg)){b9VB.wxVkey=1
var b1WB=_n('view')
_rz(z,b1WB,'class',32,e,s,gg)
var o2WB=_v()
_(b1WB,o2WB)
if(_oz(z,33,e,s,gg)){o2WB.wxVkey=1
}
var x3WB=_v()
_(b1WB,x3WB)
if(_oz(z,34,e,s,gg)){x3WB.wxVkey=1
}
o2WB.wxXCkey=1
x3WB.wxXCkey=1
_(b9VB,b1WB)
}
b9VB.wxXCkey=1
_(r,e8VB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_173";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_173();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/student/refundOrderDetails/refundOrderDetails.wxml'] = [$gwx_XC_173, './pages/student/refundOrderDetails/refundOrderDetails.wxml'];else __wxAppCode__['pages/student/refundOrderDetails/refundOrderDetails.wxml'] = $gwx_XC_173( './pages/student/refundOrderDetails/refundOrderDetails.wxml' );
	;__wxRoute = "pages/student/refundOrderDetails/refundOrderDetails";__wxRouteBegin = true;__wxAppCurrentFile__="pages/student/refundOrderDetails/refundOrderDetails.js";define("pages/student/refundOrderDetails/refundOrderDetails.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("@/utils/validators"),a=require("@/request/trade-server"),e=require("@/utils/common"),r=require("@/common/openCustomerServiceChat"),s=require("@/config/env").IMG_URL;Page({data:{afterSalesId:null,afterSalesData:null,status:{APPLIED:"退款中",AGREED:"退款成功",REFUSED:"拒绝退款",CANCELED:"取消退款",REVIEWED:"退款中"},steps:{current:0,status:"default"},isShowCancelRefundBtn:!1,isShowReapplyBtn:!1},onLoad:function(a){(0,t.validateParameters)(a,["id"])&&(this.setData({afterSalesId:a.id}),this.init())},init:function(){this.getAfterSaleOrderData()},getAfterSaleOrderData:function(){var t=this,e={id:this.data.afterSalesId};(0,a.reqAfterSaleOrderDetail)(e).then((function(a){var e=a.data;t.setData({afterSalesData:e},(function(){t.handleRefundProgress(),t.handleBtnShowLogic()}))}))},onSetClipboardData:function(t){var a=t.currentTarget.dataset.text;wx.setClipboardData({data:a})},handleBtnShowLogic:function(){var t=this.data.afterSalesData.afterSaleStatus.status;this.setData({isShowCancelRefundBtn:"APPLIED"===t||"REFUSED"===t||"REVIEWED"===t,isShowReapplyBtn:"CANCELED"===t})},handleRefundProgress:function(){var t={current:1,status:"process"},a=this.data.afterSalesData.afterSaleStatus,e=this.data.afterSalesData.coachAuditStatus,r=this.data.afterSalesData.platformAuditStatus;"CANCELED"===a.status&&(t.current=0,t.status="default"),"REFUSED"===a.status&&("REFUSED"===e&&(t.current=1,t.status="error"),"REFUSED"===r&&(t.current=2,t.status="error")),"APPLIED"===a.status&&(t.current=1,t.status="process"),"REVIEWED"===a.status&&(t.current=2,t.status="process"),"AGREED"===a.status&&(t.current=3,t.status="finish"),this.setData({steps:t})},handleImagePreview:function(t){var a=t.currentTarget.dataset,e=a.images,r=a.index,n=e.map((function(t){return{url:s+t}}));wx.previewMedia({sources:n,current:r})},goToApplyRefundPage:function(){var t=(0,e.objectToQueryString)({orderId:this.data.afterSalesData.orderId,orderItemId:this.data.afterSalesData.orderItemId});wx.navigateTo({url:"/pages/student/applyRefund/applyRefund?"+t})},onCancelRefund:function(){var t=this;wx.showModal({content:"您确认要取消退款吗？",success:function(e){if(e.confirm){var r={id:t.data.afterSalesData.id};(0,a.reqUserCancelRefund)(r).then((function(){wx.showToast({title:"取消退款成功"}),t.onRefresh()}))}}})},onRefresh:function(){this.init();var t=getCurrentPages(),a=t[t.length-2];a&&(a.data.backRefresh=!0)},onOpenCustomerServiceChat:function(){(0,r.openCustomerServiceChat)()}});
},{isPage:true,isComponent:true,currentFile:'pages/student/refundOrderDetails/refundOrderDetails.js'});require("pages/student/refundOrderDetails/refundOrderDetails.js");