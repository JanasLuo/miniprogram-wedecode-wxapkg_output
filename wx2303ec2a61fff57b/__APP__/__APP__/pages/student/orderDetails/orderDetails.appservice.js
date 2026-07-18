$gwx_XC_172=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_172 || [];
function gz$gwx_XC_172_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_172_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_172_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_172_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'state-container'])
Z([3,'state-bg'])
Z([3,'/miniprogram/orderStateBg.png'])
Z([3,'desc'])
Z([[2,'==='],[[6],[[6],[[7],[3,'orderDetail']],[3,'orderStatus']],[3,'status']],[1,'OBLIGATION']])
Z([3,'剩 mm:ss 自动关闭'])
Z([[12],[[6],[[7],[3,'utils']],[3,'getMillisecondsRemaining']],[[5],[[6],[[7],[3,'orderDetail']],[3,'paymentDeadTime']]]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'orderDetail']],[3,'orderStatus']],[3,'status']],[1,'PAID']],[[2,'==='],[[6],[[6],[[7],[3,'orderDetail']],[3,'orderStatus']],[3,'status']],[1,'PART_CONSUMED']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'orderDetail']],[3,'orderStatus']],[3,'status']],[1,'FINISH']])
Z([[2,'==='],[[6],[[6],[[7],[3,'orderDetail']],[3,'orderStatus']],[3,'status']],[1,'CANCELED']])
Z([[2,'==='],[[6],[[7],[3,'orderDetail']],[3,'closeType']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'orderDetail']],[3,'closeType']],[1,3]])
Z([3,'order-details'])
Z([3,'coach'])
Z([3,'none'])
Z([a,[3,'/pages/coach/details/details?id\x3d'],[[6],[[6],[[7],[3,'orderDetail']],[3,'coachInfo']],[3,'coachId']]])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'orderDetail']],[3,'coachInfo']],[3,'avatarUrl']])
Z([[12],[[6],[[7],[3,'compute']],[3,'isShowApplyRefundBtn']],[[5],[[7],[3,'orderDetail']]]])
Z([[6],[[7],[3,'orderDetail']],[3,'paymentTime']])
Z([[12],[[6],[[7],[3,'compute']],[3,'isShowFooter']],[[5],[[7],[3,'orderDetail']]]])
Z([3,'fixed safe-area-bottom'])
Z(z[8])
Z(z[5])
Z([3,'mm:ss'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_172_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_172_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_172=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_172=true;
var x=['./pages/student/orderDetails/orderDetails.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_172_1()
var cLVB=_n('view')
_rz(z,cLVB,'class',0,e,s,gg)
var oNVB=_n('view')
_rz(z,oNVB,'class',1,e,s,gg)
var cOVB=_mz(z,'oss-image',['class',2,'url',1],[],e,s,gg)
_(oNVB,cOVB)
var oPVB=_n('view')
_rz(z,oPVB,'class',4,e,s,gg)
var lQVB=_v()
_(oPVB,lQVB)
if(_oz(z,5,e,s,gg)){lQVB.wxVkey=1
var bUVB=_mz(z,'van-count-down',['format',6,'time',1],[],e,s,gg)
_(lQVB,bUVB)
}
var aRVB=_v()
_(oPVB,aRVB)
if(_oz(z,8,e,s,gg)){aRVB.wxVkey=1
}
var tSVB=_v()
_(oPVB,tSVB)
if(_oz(z,9,e,s,gg)){tSVB.wxVkey=1
}
var eTVB=_v()
_(oPVB,eTVB)
if(_oz(z,10,e,s,gg)){eTVB.wxVkey=1
var oVVB=_v()
_(eTVB,oVVB)
if(_oz(z,11,e,s,gg)){oVVB.wxVkey=1
}
var xWVB=_v()
_(eTVB,xWVB)
if(_oz(z,12,e,s,gg)){xWVB.wxVkey=1
}
oVVB.wxXCkey=1
xWVB.wxXCkey=1
}
lQVB.wxXCkey=1
lQVB.wxXCkey=3
aRVB.wxXCkey=1
tSVB.wxXCkey=1
eTVB.wxXCkey=1
_(oNVB,oPVB)
_(cLVB,oNVB)
var oXVB=_n('view')
_rz(z,oXVB,'class',13,e,s,gg)
var cZVB=_mz(z,'navigator',['class',14,'hoverClass',1,'url',2],[],e,s,gg)
var o2VB=_mz(z,'oss-image',['mode',17,'url',1],[],e,s,gg)
_(cZVB,o2VB)
var h1VB=_v()
_(cZVB,h1VB)
if(_oz(z,19,e,s,gg)){h1VB.wxVkey=1
}
h1VB.wxXCkey=1
_(oXVB,cZVB)
var fYVB=_v()
_(oXVB,fYVB)
if(_oz(z,20,e,s,gg)){fYVB.wxVkey=1
}
fYVB.wxXCkey=1
_(cLVB,oXVB)
var hMVB=_v()
_(cLVB,hMVB)
if(_oz(z,21,e,s,gg)){hMVB.wxVkey=1
var c3VB=_n('view')
_rz(z,c3VB,'class',22,e,s,gg)
var o4VB=_v()
_(c3VB,o4VB)
if(_oz(z,23,e,s,gg)){o4VB.wxVkey=1
}
var l5VB=_v()
_(c3VB,l5VB)
if(_oz(z,24,e,s,gg)){l5VB.wxVkey=1
var a6VB=_mz(z,'van-count-down',['format',25,'time',1],[],e,s,gg)
_(l5VB,a6VB)
}
o4VB.wxXCkey=1
l5VB.wxXCkey=1
l5VB.wxXCkey=3
_(hMVB,c3VB)
}
hMVB.wxXCkey=1
hMVB.wxXCkey=3
_(r,cLVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_172";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_172();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/student/orderDetails/orderDetails.wxml'] = [$gwx_XC_172, './pages/student/orderDetails/orderDetails.wxml'];else __wxAppCode__['pages/student/orderDetails/orderDetails.wxml'] = $gwx_XC_172( './pages/student/orderDetails/orderDetails.wxml' );
	;__wxRoute = "pages/student/orderDetails/orderDetails";__wxRouteBegin = true;__wxAppCurrentFile__="pages/student/orderDetails/orderDetails.js";define("pages/student/orderDetails/orderDetails.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("@/request/trade-server"),r=require("@/request/pay"),a=require("@/utils/common"),o=require("@/common/openCustomerServiceChat"),i=require("@/utils/validators");Page({data:{orderId:null,time:108e6,orderDetail:null,orderItem:null},onLoad:function(e){(0,i.validateParameters)(e,["id"])&&(this.setData({orderId:e.id}),this.getOrderDetail())},getOrderDetail:function(){var e=this,r={id:this.data.orderId};(0,t.reqOrderDetails)(r).then((function(t){var r=t.data;e.setData({orderDetail:r,orderItem:r.orderItemList[0]})}))},onMakePhoneCall:function(){wx.makePhoneCall({phoneNumber:this.data.orderDetail.coachInfo.mobile})},onSetClipboardData:function(e){var t=e.currentTarget.dataset.text;wx.setClipboardData({data:t})},goToApplyRefundPage:function(){var e=(0,a.objectToQueryString)({orderId:this.data.orderId,orderItemId:this.data.orderDetail.orderItemList[0].id});wx.navigateTo({url:"/pages/student/applyRefund/applyRefund?"+e})},handleRequestPayment:function(){wx.showLoading();var t={orderId:this.data.orderId,paymentType:"WECHAT_PAY",paymentSource:"wxminapp"};(0,r.reqPayment)(t).then((function(t){var r=t.data;wx.requestPayment(e(e({},r.payload),{},{success:function(){wx.hideLoading(),wx.requestSubscribeMessage({tmplIds:["1Y8giAlmBE6pMQhA_ouwOHLXD4UQ2XU7Cr5FF_Zgewk"],complete:function(){wx.navigateTo({url:"/pages/payment/success/success?orderId="+this.data.orderId})}})},fail:function(){wx.hideLoading()}}))})).catch((function(){wx.hideLoading()}))},onOpenCustomerServiceChat:function(){(0,o.openCustomerServiceChat)()}});
},{isPage:true,isComponent:true,currentFile:'pages/student/orderDetails/orderDetails.js'});require("pages/student/orderDetails/orderDetails.js");