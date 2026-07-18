$gwx102_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_38 || [];
function gz$gwx102_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'section service-section'])
Z([3,'debounce'])
Z([3,'border-bottom: 1rpx solid #f0f0f0;'])
Z([3,'toCouponList-1000'])
Z([[6],[[7],[3,'coupon']],[3,'placeholder']])
Z([[6],[[7],[3,'coupon']],[3,'text']])
Z([3,'color: #FB4E44;'])
Z([[6],[[7],[3,'coupon']],[3,'title']])
Z(z[1])
Z([3,'openTipSlide-1000'])
Z([[6],[[7],[3,'tip']],[3,'placeholder']])
Z([[6],[[7],[3,'tip']],[3,'text']])
Z([3,'color: #333;'])
Z([[6],[[7],[3,'tip']],[3,'title']])
Z([3,'clickTipCancel'])
Z(z[14])
Z([3,'tip-fee-slide'])
Z([1,true])
Z([1,false])
Z([[6],[[7],[3,'tipSlide']],[3,'show']])
Z([[6],[[7],[3,'tipSlide']],[3,'slideStatus']])
Z([3,'小费'])
Z([3,'slideContent'])
Z(z[22])
Z([3,'tipConfirm'])
Z([3,'setTipValue'])
Z(z[19])
Z([[6],[[7],[3,'tipSlide']],[3,'state']])
Z([[6],[[7],[3,'tipSlide']],[3,'tipFee']])
Z([[6],[[7],[3,'tipSlide']],[3,'tipTags']])
Z([[6],[[7],[3,'tipSlide']],[3,'tipfeeMax']])
Z([3,'onTipModalClosed'])
Z([3,'onTipModalConfirmed'])
Z([3,'确定'])
Z([[6],[[7],[3,'tipModal']],[3,'maximumTip']])
Z(z[18])
Z([3,'orderBuy'])
Z([[6],[[7],[3,'tipModal']],[3,'supplementaryNotes']])
Z([[7],[3,'tipModalVisible']])
Z([[6],[[7],[3,'tipModal']],[3,'tipPurposeNote']])
Z([[6],[[7],[3,'tipModal']],[3,'tipTags']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_38=true;
var x=['./paotui/order/pages/orderBuy/components/cost/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_38_1()
var x7M=_n('view')
_rz(z,x7M,'class',0,e,s,gg)
var o8M=_mz(z,'card-item',['bind:tap',1,'cardItemStyle',1,'data-tap-method',2,'placeholder',3,'text',4,'textStyle',5,'title',6],[],e,s,gg)
_(x7M,o8M)
var f9M=_mz(z,'card-item',['bind:tap',8,'data-tap-method',1,'placeholder',2,'text',3,'textStyle',4,'title',5],[],e,s,gg)
_(x7M,f9M)
var c0M=_mz(z,'foot-slide',['bind:click-bg',14,'bind:click-cancel',1,'class',2,'disableRight',3,'hasSubmit',4,'show',5,'slideStatus',6,'title',7],[],e,s,gg)
var hAN=_mz(z,'view',['class',22,'slot',1],[],e,s,gg)
var oBN=_mz(z,'tip-content',['bind:click-confirm',24,'bind:confirm',1,'show',2,'state',3,'tipFee',4,'tipTags',5,'tipfeeMax',6],[],e,s,gg)
_(hAN,oBN)
_(c0M,hAN)
_(x7M,c0M)
var cCN=_mz(z,'tip-modal',['bind:close-button-clicked',31,'bind:confirmation-button-clicked',1,'confirmationButtonText',2,'maximumTip',3,'showPaidTipStatus',4,'source',5,'supplementaryNotes',6,'tipModalVisible',7,'tipPurposeNote',8,'tipTags',9],[],e,s,gg)
_(x7M,cCN)
_(r,x7M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/components/cost/index.wxml'] = [$gwx102_XC_38, './paotui/order/pages/orderBuy/components/cost/index.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/components/cost/index.wxml'] = $gwx102_XC_38( './paotui/order/pages/orderBuy/components/cost/index.wxml' );
	;__wxRoute = "paotui/order/pages/orderBuy/components/cost/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/order/pages/orderBuy/components/cost/index.js";define("paotui/order/pages/orderBuy/components/cost/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../npm/tslib/tslib.es6.js"),i=require("../../../../../modules/utils/abtest.js"),o=require("../../../../../constants.js"),n=e(require("../../../../../modules/api/lx.js")),u=e(require("../../../../../modules/utils/util.js")),s=require("../../store/index.js"),a=require("../../utils/index.js"),r=e(require("../../../../../modules/customComponent.js")),d=require("../../../../../modules/utils/serialize.js");(0,r.default)({attached:function(){(0,s.useStore)(this,["coupon","tip","tipSlide","tipModal"])},data:{tipModalVisible:!1},methods:{toCouponList:function(){return(0,t.__awaiter)(this,void 0,void 0,(function(){var e,i,r,l,c,p,f,h,m,g,v,S,T;return(0,t.__generator)(this,(function(){return n.default.click("b_fwa25zk7"),e=(0,s.getState)((function(e){return e.previewData})),i=(0,s.getState)((function(e){return e.coupon})),r=(0,s.getState)((function(e){return e.addressSection})),l=e.deliveryFeeView.totalAmount||0,c=i.couponTipMessage,p=i.selectedId||"",f=(0,a.getFetchLocation)(r.buy),h=r.recipient,m=u.default.locFormat(f.longitude),g=u.default.locFormat(f.latitude),v=u.default.locFormat(h.longitude),S=u.default.locFormat(h.latitude),T=(0,d.serializeQueryUrl)("/preference/pages/couponList/couponList",{couponTipMessage:c,dispatchAmount:l,selectedId:encodeURIComponent(p),businessType:o.BUSINESS_TYPE_BUY,businessTypeTag:(0,a.getBusinessTypeTag)(r.buy.addressType),fetchLongitude:m,fetchLatitude:g,recipientLongitude:v,recipientLatitude:S,orderToken:e.orderToken?e.orderToken:""}),(0,s.dispatch)((function(e){return e.openOrderModifyPage}),T).then((function(e){(0,s.dispatchNoFreshState)({userChoosedCoupon:!0}),(0,s.dispatch)({hasEdited:!0,"coupon.selectedId":e.data.id})})),[2]}))}))},openTipSlide:function(){var e,t;n.default.click("b_ul65mqom"),(null===(t=null===(e=null==i.globalConfig?void 0:i.globalConfig.funcConfigResult)||void 0===e?void 0:e.commonTipFeeDegrade)||void 0===t?void 0:t.support)?(0,s.dispatch)({"tipSlide.show":!0,"tipSlide.slideStatus":"visible","tipSlide.state":0}):this.setData({tipModalVisible:!0}),(0,s.dispatch)((function(e){return e.preview})),(0,s.dispatch)((function(e){return e.setTotalPrice}))},onTipModalConfirmed:function(e){var t=e.detail.amount,i=t>0?"￥"+t:"";this.setData({tipModalVisible:!1}),(0,s.dispatch)({"tip.text":i,"tip.value":t,"tipSlide.tipFee":t}),(0,s.dispatch)((function(e){return e.preview})),(0,s.dispatch)((function(e){return e.setTotalPrice})),console.log(e)},onTipModalClosed:function(){this.setData({tipModalVisible:!1})},tipConfirm:function(){(0,s.dispatch)((function(e){return e.tipConfirm}))},clickTipCancel:function(){(0,s.dispatch)({"tipSlide.show":!1,"tipSlide.state":-1,"tipSlide.slideStatus":"hidden"})},setTipValue:function(e){var t=e.detail.value;(0,s.dispatch)({"tip.text":t>0?"￥"+t:"","tip.value":t,"tipSlide.tipFee":t}),(0,s.dispatch)((function(e){return e.preview})),(0,s.dispatch)((function(e){return e.setTotalPrice}))}}});
},{isPage:false,isComponent:true,currentFile:'paotui/order/pages/orderBuy/components/cost/index.js'});require("paotui/order/pages/orderBuy/components/cost/index.js");