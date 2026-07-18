$gwx_XC_168=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_168 || [];
function gz$gwx_XC_168_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_168_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_168_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_168_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'afterSaleData']],[3,'orderItem']],[3,'imageUrl']])
Z([3,'onUploaderChange'])
Z([3,'uploader'])
Z([[7],[3,'fileList']])
Z([3,'jpg|png|gif|jpeg'])
Z([3,'9'])
Z([[2,'*'],[1,10240],[1,1024]])
Z([3,'144rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_168_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_168_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_168=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_168=true;
var x=['./pages/student/applyRefund/applyRefund.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_168_1()
var cIUB=_n('view')
_rz(z,cIUB,'class',0,e,s,gg)
var oJUB=_mz(z,'oss-image',['mode',1,'url',1],[],e,s,gg)
_(cIUB,oJUB)
var lKUB=_mz(z,'uploader',['bind:change',3,'class',1,'fileList',2,'fileType',3,'maxCount',4,'maxSize',5,'previewSize',6],[],e,s,gg)
_(cIUB,lKUB)
_(r,cIUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_168";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_168();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/student/applyRefund/applyRefund.wxml'] = [$gwx_XC_168, './pages/student/applyRefund/applyRefund.wxml'];else __wxAppCode__['pages/student/applyRefund/applyRefund.wxml'] = $gwx_XC_168( './pages/student/applyRefund/applyRefund.wxml' );
	;__wxRoute = "pages/student/applyRefund/applyRefund";__wxRouteBegin = true;__wxAppCurrentFile__="pages/student/applyRefund/applyRefund.js";define("pages/student/applyRefund/applyRefund.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("@/request/trade-server"),a=require("@/utils/validators");var r=new(((e=require("async-validator"))&&e.__esModule?e:{default:e}).default)({refundReason:{required:!0,message:"请选择退款原因"}});Page({data:{refundReasonOptions:[{label:"临时有事",value:1},{label:"教练无法联系",value:2},{label:"身体原因",value:3},{label:"天气原因",value:4},{label:"不想上课了",value:5},{label:"线下更优惠",value:6}],form:{refundReason:"",refundExplain:"",mediaUrls:[]},fileList:[],orderId:null,orderItemId:null,afterSaleData:null},onLoad:function(e){var t=e.orderId,r=e.orderItemId;(0,a.validateParameters)(e,["orderId","orderItemId"])&&(this.setData({orderId:t,orderItemId:r}),this.getAfterSaleApplyInfo())},getAfterSaleApplyInfo:function(){var e=this,a={orderId:this.data.orderId,orderItemId:this.data.orderItemId};(0,t.reqUserAfterSaleApplicationForm)(a).then((function(t){var a=t.data;e.setData({afterSaleData:a})}))},toggleCheck:function(e){var t=e.currentTarget.dataset.option;this.setData({"form.refundReason":t.value})},onTextareaInput:function(e){this.setData({"form.refundExplain":e.detail.value})},getSubmitData:function(){var e=JSON.parse(JSON.stringify(this.data.form));return e.mediaUrls=this.data.fileList.map((function(e){return e.path})),e.orderId=this.data.orderId,e.orderItemId=this.data.orderItemId,e},onSubmit:function(){var e=this;wx.showLoading({title:"加载中...",mask:!0});var a=this.getSubmitData();r.validate(a).then((function(){(0,t.reqUserInitiateAfterSaleApply)(a).then((function(t){var a=t.data;wx.showModal({content:"退款申请已提交",showCancel:!1,success:function(t){t.confirm&&e.goToRefundOrderDetailPage(a)}})})).finally((function(){wx.hideLoading()}))})).catch((function(e){var t=e.errors;wx.hideLoading(),wx.showToast({title:t[0].message,icon:"none"})}))},goToRefundOrderDetailPage:function(e){wx.redirectTo({url:"/pages/student/refundOrderDetails/refundOrderDetails?id="+e})},onUploaderChange:function(e){var t=e.detail.fileList;this.setData({fileList:t})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/student/applyRefund/applyRefund.js'});require("pages/student/applyRefund/applyRefund.js");