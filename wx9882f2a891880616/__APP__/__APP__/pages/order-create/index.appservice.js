$gwx_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_69 || [];
function gz$gwx_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-create-order'])
Z([3,'#F7F7F7'])
Z([3,'购买宝贝'])
Z([[7],[3,'hasInit']])
Z([3,'order-wrapper'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isCouponOrder']]],[[6],[[7],[3,'pageVO']],[3,'address']]])
Z([3,'handleAddressChange'])
Z([[6],[[7],[3,'pageVO']],[3,'address']])
Z([3,'handleBuyAmountChange'])
Z([[7],[3,'pageVO']])
Z([3,'doConfirmFromBottom'])
Z([[6],[[7],[3,'pageVO']],[3,'confirmBuy']])
Z([[7],[3,'isCouponOrder']])
Z([3,'doConfirmFromCouponDialog'])
Z([3,'handleCouponAccountChange'])
Z([[7],[3,'showCouponAccountConfirm']])
Z([[7],[3,'couponData']])
Z([3,'handleCloseWechatPayDialog'])
Z([[7],[3,'itemId']])
Z([[7],[3,'peerUserId']])
Z([[7],[3,'openWechatPayTitle']])
Z([[2,'!'],[[2,'!'],[[7],[3,'openWechatPayTitle']]]])
Z([3,'handleCloseOverMaxBuyPriceDialog'])
Z([3,'handleClickCopyTaoCode'])
Z([[7],[3,'overMaxBuyPriceDesc']])
Z([3,'复制宝贝口令'])
Z([[7],[3,'overMaxBuyPriceTitle']])
Z([[2,'!'],[[2,'!'],[[7],[3,'overMaxBuyPriceTitle']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_69=true;
var x=['./pages/order-create/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_69_1()
var tOT=_n('view')
_rz(z,tOT,'class',0,e,s,gg)
var bQT=_mz(z,'navbar',['backgroundColor',1,'title',1],[],e,s,gg)
_(tOT,bQT)
var ePT=_v()
_(tOT,ePT)
if(_oz(z,3,e,s,gg)){ePT.wxVkey=1
var oRT=_n('view')
_rz(z,oRT,'class',4,e,s,gg)
var xST=_v()
_(oRT,xST)
if(_oz(z,5,e,s,gg)){xST.wxVkey=1
var fUT=_mz(z,'order-create-address',['bind:addressUpdate',6,'voData',1],[],e,s,gg)
_(xST,fUT)
}
var cVT=_mz(z,'order-create-item',['bind:buyAmountChange',8,'voData',1],[],e,s,gg)
_(oRT,cVT)
var hWT=_mz(z,'order-create-bottom-bar',['bind:confirmBuy',10,'voData',1],[],e,s,gg)
_(oRT,hWT)
var oTT=_v()
_(oRT,oTT)
if(_oz(z,12,e,s,gg)){oTT.wxVkey=1
var oXT=_mz(z,'order-create-coupon-account',['bind:confirmBuy',13,'bind:couponAccountChange',1,'showConfirmDrawer',2,'voData',3],[],e,s,gg)
_(oTT,oXT)
}
xST.wxXCkey=1
xST.wxXCkey=3
oTT.wxXCkey=1
oTT.wxXCkey=3
_(ePT,oRT)
}
var cYT=_mz(z,'open-wechat-pay-dialog',['bind:hideDrawer',17,'itemId',1,'sellerId',2,'title',3,'visible',4],[],e,s,gg)
_(tOT,cYT)
var oZT=_mz(z,'common-bottom-drawer',['bind:clickLeft',22,'bind:clickRight',1,'desc',2,'text4Right',3,'title',4,'visible',5],[],e,s,gg)
_(tOT,oZT)
ePT.wxXCkey=1
ePT.wxXCkey=3
_(r,tOT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order-create/index.wxml'] = [$gwx_XC_69, './pages/order-create/index.wxml'];else __wxAppCode__['pages/order-create/index.wxml'] = $gwx_XC_69( './pages/order-create/index.wxml' );
	;__wxRoute = "pages/order-create/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order-create/index.js";define("pages/order-create/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[6546],{"9GJp":function(e,i,t){var o=t("3+UJ");Page({query:{},couponAccount:{},data:{hasInit:!1,pageVO:{},couponData:{},isCouponOrder:!1,showCouponAccountConfirm:!1,openWechatPayTitle:"",overMaxBuyPriceTitle:"",overMaxBuyPriceDesc:"",itemId:"",peerUserId:""},onLoad:function(e){this.query=null!=e?e:{},this.fetchOrder()},fetchOrder:function(){var e=this,i=this.query,t=i.itemId,a=i.buyQuantity,n=void 0===a?-1:a,d=i.inventory,r=void 0===d?-1:d,u=i.skuId,l=i.skuInfo;if(t){var c={itemId:t,buyQuantity:n,inventory:r};u&&(c.skuId=u),l&&(c.skuInfo=decodeURIComponent(l)),(0,o.Up)({api:"mtop.taobao.idle.trade.order.wx.render",v:"1.0",data:c}).then((function(i){var t,o,a,n,d,r=null!==(o=null===(t=i.data)||void 0===t?void 0:t.pageVO)&&void 0!==o?o:{},u=null===(d=null===(n=null===(a=r.kunEmber)||void 0===a?void 0:a.data)||void 0===n?void 0:n.content)||void 0===d?void 0:d.virtualDeliveryTemplateInfo;e.setData({hasInit:!0,pageVO:r,couponData:u,isCouponOrder:!!u})}),(function(i){var a,n,d=null===(n=null===(a=i.ret)||void 0===a?void 0:a[0])||void 0===n?void 0:n.split("::"),r=d[0],u=d[1];"FAIL_BIZ_NEED_OPEN_WECHAT_PAY"===r?e.setData({openWechatPayTitle:"卖家未开通微信收款，暂时无法购买",itemId:t,peerUserId:u}):(0,o.CF)(u)}))}else(0,o.CF)("缺少参数商品id")},handleCloseWechatPayDialog:function(){setTimeout((function(){wx.navigateBack()}),300)},handleBuyAmountChange:function(e){var i=this,t=e.detail.newAmount;return wx.showLoading({title:""}),(0,o.Up)({api:"mtop.taobao.idle.trade.order.wx.buyquantity.update",v:"1.0",data:{buyQuantity:t,pageVOJSONString:JSON.stringify(this.data.pageVO)}}).then((function(e){var t,o;wx.hideLoading(),i.setData({pageVO:null!==(o=null===(t=e.data)||void 0===t?void 0:t.pageVO)&&void 0!==o?o:i.data.pageVO})}),(function(){wx.hideLoading()}))},handleAddressChange:function(e){var i,t=this,a=null!==(i=e.detail)&&void 0!==i?i:{};wx.showLoading({title:""}),(0,o.Up)({api:"mtop.taobao.idle.trade.order.wx.address.update",data:{deliverId:a.deliverId,area:a.area,city:a.city,country:a.country,mobile:a.mobile,province:a.province,addressDetail:a.addressDetail,fullName:a.fullName,divisionCode:a.divisionCode,pageVOJSONString:JSON.stringify(this.data.pageVO)}}).then((function(e){var i,o;wx.hideLoading(),t.setData({pageVO:null!==(o=null===(i=e.data)||void 0===i?void 0:i.pageVO)&&void 0!==o?o:t.data.pageVO})}),(function(){wx.hideLoading()}))},handleCouponAccountChange:function(e){var i;this.couponAccount=null!==(i=e.detail)&&void 0!==i?i:{}},doConfirmFromBottom:function(){this.data.isCouponOrder?this.setData({showCouponAccountConfirm:!0}):this.doCreateOrder()},doConfirmFromCouponDialog:function(){this.doCreateOrder()},doCreateOrder:function(){var e=this,i=this.data,t=i.isCouponOrder,a=i.pageVO.confirmBuy||{},n=a.deliverId,d=a.itemId,r=a.skuId,u=a.buyQuantity;if(t||n){var l={buyQuantity:u,deliverId:n,itemId:d,skuId:r};t&&(l.extraData=JSON.stringify({virtualDeliveryData:{account:this.couponAccount.account}})),o.ap.clkReport("/idleFishWechatMiniProgram.Page_xyBuy.Page_xyBuy_Button_Confirm",l),wx.showLoading({title:"",mask:!0}),(0,o.OR)(l).then((function(e){var i,t,a=null===(i=e.data)||void 0===i?void 0:i.bizOrderId,n=null===(t=(0,o.BP)(d))||void 0===t?void 0:t.formScene;(0,o.Gg)(a,{itemId:d,formScene:n}),(0,o.wd)({orderId:a}).then((function(e){}))}),(function(i){var t,o,a=null===(o=null===(t=null==i?void 0:i.ret)||void 0===t?void 0:t[0])||void 0===o?void 0:o.split("::"),n=a[0],d=a[1];"FAIL_BIZ_WX_OVER_MAX_CAN_BUY_PRICE"===n&&e.setData({overMaxBuyPriceTitle:"下单失败，单笔支付额度超上限",overMaxBuyPriceDesc:[null!=d?d:"下单失败","你可以复制宝贝口令前往闲鱼APP下单购买"].join("，")})}))}else(0,o.ef)()},handleClickCopyTaoCode:function(){(0,o.b4)({itemId:this.query.itemId})}})}},function(e){e.O(0,[9986,2993],(function(){return"9GJp",e(e.s="9GJp")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/order-create/index.js'});require("pages/order-create/index.js");