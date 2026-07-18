$gwx23_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_9 || [];
function gz$gwx23_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cartHide'])
Z([3,'cartPop'])
Z([3,'cartPop-content'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'cartFail']]],[[2,'!'],[[7],[3,'cartNone']]]])
Z([3,'cartPop-detail'])
Z([[2,'=='],[[6],[[7],[3,'cartData']],[3,'showCoupon']],[1,1]])
Z([[6],[[7],[3,'cartData']],[3,'deliveryInfo']])
Z([[7],[3,'isLoading']])
Z([[7],[3,'showList']])
Z([3,'cartIndex'])
Z([3,'cartInformation'])
Z([[6],[[7],[3,'cartData']],[3,'cartGroup']])
Z(z[9])
Z([[2,'=='],[[6],[[7],[3,'cartInformation']],[3,'groupType']],[1,10]])
Z([3,'productIndex'])
Z([3,'productItem'])
Z([[6],[[7],[3,'cartInformation']],[3,'skuInfos']])
Z(z[14])
Z([[2,'!='],[[6],[[7],[3,'cartInformation']],[3,'groupType']],[1,99]])
Z([3,'goDetail'])
Z([3,'cartPop-item align-start'])
Z([[7],[3,'productItem']])
Z([[6],[[7],[3,'productItem']],[3,'skuId']])
Z([3,'deleteSku'])
Z([3,'showKeyboard'])
Z([3,'updateNum'])
Z([[2,'=='],[[7],[3,'productIndex']],[[2,'-'],[[6],[[6],[[7],[3,'cartInformation']],[3,'skuInfos']],[3,'length']],[1,1]]])
Z([[4],[[5],[[7],[3,'productItem']]]])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'productItem']],[3,'skuId']],[[7],[3,'goodId']]],[[7],[3,'promotionPop']],[1,'']])
Z([3,'cartPop-pop'])
Z([[2,'+'],[1,'id'],[[6],[[7],[3,'productItem']],[3,'skuId']]])
Z([[6],[[7],[3,'productItem']],[3,'promotionLimitNum']])
Z([[6],[[7],[3,'productItem']],[3,'promotionLimitType']])
Z([[6],[[7],[3,'productItem']],[3,'stockNum']])
Z([[2,'=='],[[6],[[7],[3,'cartInformation']],[3,'groupType']],[1,99]])
Z([3,'lowerIndex'])
Z([3,'lowerItem'])
Z(z[16])
Z(z[35])
Z(z[19])
Z([3,'cartPop-good'])
Z([[7],[3,'lowerItem']])
Z([[6],[[7],[3,'lowerItem']],[3,'skuId']])
Z(z[23])
Z([[2,'=='],[[7],[3,'lowerIndex']],[[2,'-'],[[6],[[6],[[7],[3,'cartInformation']],[3,'skuInfos']],[3,'length']],[1,1]]])
Z([[4],[[5],[[7],[3,'lowerItem']]]])
Z([[7],[3,'cartNone']])
Z([3,'noResult'])
Z([[7],[3,'cartFail']])
Z([3,'refreshCart'])
Z([3,'classless'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_9=true;
var x=['./pages/mendian_taro/components/cartPop/cartPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_9_1()
var cGC=_mz(z,'popup',['catch:hideBottomPopup',0,'id',1],[],e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',2,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,3,e,s,gg)){lIC.wxVkey=1
var eLC=_n('view')
_rz(z,eLC,'class',4,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,5,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,6,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(eLC,xOC)
if(_oz(z,7,e,s,gg)){xOC.wxVkey=1
var fQC=_n('loading')
_(xOC,fQC)
}
var oPC=_v()
_(eLC,oPC)
if(_oz(z,8,e,s,gg)){oPC.wxVkey=1
var cRC=_v()
_(oPC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_v()
_(oVC,aXC)
if(_oz(z,13,cUC,oTC,gg)){aXC.wxVkey=1
}
var eZC=_v()
_(oVC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_v()
_(o4C,c6C)
if(_oz(z,18,x3C,o2C,gg)){c6C.wxVkey=1
var h7C=_mz(z,'view',['catchtap',19,'class',1,'data-product',2,'data-skuId',3],[],x3C,o2C,gg)
var c9C=_mz(z,'cartItem',['bind:deleteSku',23,'bind:showKeyboard',1,'bind:updateNum',2,'lastProduct',3,'parentArr',4],[],x3C,o2C,gg)
_(h7C,c9C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,28,x3C,o2C,gg)){o8C.wxVkey=1
var o0C=_mz(z,'productCountTips',['class',29,'id',1,'promotionLimitNum',2,'promotionLimitType',3,'stockLimit',4],[],x3C,o2C,gg)
_(o8C,o0C)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
_(c6C,h7C)
}
c6C.wxXCkey=1
c6C.wxXCkey=3
return o4C
}
eZC.wxXCkey=4
_2z(z,16,b1C,cUC,oTC,gg,eZC,'productItem','productIndex','productIndex')
var tYC=_v()
_(oVC,tYC)
if(_oz(z,34,cUC,oTC,gg)){tYC.wxVkey=1
var lAD=_v()
_(tYC,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_mz(z,'view',['catchtap',39,'class',1,'data-product',2,'data-skuId',3],[],eDD,tCD,gg)
var oHD=_mz(z,'cartItem',['bind:deleteSku',43,'lastProduct',1,'parentArr',2],[],eDD,tCD,gg)
_(xGD,oHD)
_(bED,xGD)
return bED
}
lAD.wxXCkey=4
_2z(z,37,aBD,cUC,oTC,gg,lAD,'lowerItem','lowerIndex','lowerIndex')
}
aXC.wxXCkey=1
tYC.wxXCkey=1
tYC.wxXCkey=3
return oVC
}
cRC.wxXCkey=4
_2z(z,11,hSC,e,s,gg,cRC,'cartInformation','cartIndex','cartIndex')
}
bMC.wxXCkey=1
oNC.wxXCkey=1
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
_(lIC,eLC)
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,46,e,s,gg)){aJC.wxVkey=1
var fID=_n('storeTip')
_rz(z,fID,'showInformation',47,e,s,gg)
_(aJC,fID)
}
var tKC=_v()
_(oHC,tKC)
if(_oz(z,48,e,s,gg)){tKC.wxVkey=1
var cJD=_mz(z,'storeTip',['bind:event',49,'showInformation',1],[],e,s,gg)
_(tKC,cJD)
}
lIC.wxXCkey=1
lIC.wxXCkey=3
aJC.wxXCkey=1
aJC.wxXCkey=3
tKC.wxXCkey=1
tKC.wxXCkey=3
_(cGC,oHC)
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/cartPop/cartPop.wxml'] = [$gwx23_XC_9, './pages/mendian_taro/components/cartPop/cartPop.wxml'];else __wxAppCode__['pages/mendian_taro/components/cartPop/cartPop.wxml'] = $gwx23_XC_9( './pages/mendian_taro/components/cartPop/cartPop.wxml' );
	;__wxRoute = "pages/mendian_taro/components/cartPop/cartPop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/cartPop/cartPop.js";define("pages/mendian_taro/components/cartPop/cartPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component"),e=require("../../store/index"),a=require("../../utils/util"),o=require("../../model/basedata"),r=require("../../pages/index/ptag"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),n=[],s=[],c=[];new t.JDComponent((0,e.bindComponentStore)(e.cartLayer)({properties:{cartData:Object,statusHeight:Object},data:{promotionPop:!1,goodId:"",cartFail:!1,isLoading:!0,showList:!1,winHeight:0,cartNone:!1},serverData:["layerShow"],actions:["getProductSelect","getClearCart","getCartInfo"],methods:{cartHide:function(){var t=this;1!=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"")&&(n=[],s=[],c=[]),this.selectComponent("#cartPop")&&this.selectComponent("#cartPop").hideAnimation(),this.$setTimeout(function(){t.triggerEvent("cartLayerStatus")},200)},showCoupon:function(){this.triggerEvent("showCouponCart")},goCart:(0,a.throttle)(function(){},300),goCollect:function(t){var e=t.currentTarget.dataset.promotion,a=e.promotionId,o=e.promotionType;this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+a+"&promotionType="+o,"navigateTo")},commonParam:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=(0,o.getGlobalData)(),a=e.appId,r=e.storeId,i=e.cartUUId,n={appId:a,storeId:r,orderLng:e.orderLng,orderLat:e.orderLat,locationId:e.locationId,uuid:i,detailFlag:1};return Object.assign(n,t)},mergeOrderClear:function(){"凑单页"==(0,a.currentPageId)().pageClassName&&(0,o.setGlobalData)({updateCartNum:!0})},clearCart:function(){var t=this;this.getClearCart(this,this.commonParam()).then(function(e){(0,o.setGlobalData)({clearSuccess:!0}),t.triggerEvent("update",{cartInfo:e.body}),t.cartHide(1),t.mergeOrderClear()})},emptyList:function(){var t=this;wx.showModal({title:"提示",content:"清空购物车中所有商品？",confirmText:"清空",success:function(e){e.confirm?(t.clearCart(),console.log("点击确定"),i.default.JD.events.trigger("cartrefresh")):e.cancel&&console.log("点击取消")}})},goDetail:(0,a.throttle)(function(t){var e=t.currentTarget.dataset,r=e.skuId,i=e.product,n=i.skuName,s=i.imageUrl,c=i.jdPrice;(0,o.getGlobalData)().jumpToNewProductDetailPageSwitch?(0,a.gotoNewProductDetailPage)(r||i.skuId,(0,o.getGlobalData)().storeId,(0,o.getGlobalData)().venderId):(0,a.gotoMendianItem)(r||i.skuId,{name:n,imgUrl:s,jdPrice:c})},300),getCartData:function(){var t=this,e={detailFlag:1};this.getCartInfo(this,e).then(function(e){(0,o.setGlobalData)({clearSuccess:!1}),e.body.cartGroup.length>0?t.triggerEvent("update",{cartInfo:e.body}):t.setData({cartNone:!0}),t.setData({cartFail:!1}),t.$setTimeout(function(){t.setData({isLoading:!1,showList:!0})},3)}).catch(function(e){console.error(e),t.setData({isLoading:!1,cartFail:!0})})},productSelect:function(t){var e=this;this.getProductSelect(this,this.commonParam({skuOperList:t})).then(function(t){e.triggerEvent("update",{cartInfo:t.body})}),(0,r.addClickPtag)(r.CLICK_PTAG.cartGoodsSelect)},checkItem:(0,a.throttle)(function(t){var e=t.currentTarget.dataset.product,a=e.skuId,o=e.checkType,r=e.skuUuid,n=e.stockStatus,s=e.skuStatus;if(1==n&&1==s){var c=[{skuId:a,checkType:1==o?0:1,skuUuid:r}];this.productSelect(c)}i.default.JD.events.trigger("cartrefresh")},300),checkAllData:function(t){var e=[];return this.data.cartData.cartGroup.map(function(a){99!=a.groupType&&a.skuInfos.map(function(a){if(1==a.stockStatus){var o={skuId:a.skuId,skuUuid:a.skuUuid,checkType:1==t?0:1};e.push(o)}})}),e},checkAll:(0,a.throttle)(function(t){var e=t.currentTarget.dataset.check;this.productSelect(this.checkAllData(e)),i.default.JD.events.trigger("cartrefresh")},300),hidepromotionPop:function(){this.data.promotionPop&&this.setData({promotionPop:!1})},lastGood:function(t){0==t.detail.cartInfo.cartGroup.length&&this.cartHide(1)},deleteSku:function(t){this.triggerEvent("update",t.detail),this.lastGood(t),console.log("删除",t.detail.item.skuId)},bubbleShow:function(t){var e=t.detail,a=e.targetSku,o=e.skuNum,r=e.maxCartNum;this.setData({targetSku:a}),this.selectComponent("#id"+a).updateStatus(o,r)},lastProduct:function(t){var e=t.detail,a=e.type,o=e.cartInfo;"add"!=a&&0==o.cartGroup.length&&this.cartHide(1)},updateNum:function(t){this.setData({promotionPop:!0,goodId:t.detail.targetSku}),this.bubbleShow(t),this.triggerEvent("update",t.detail),this.lastProduct(t)},showKeyboard:function(){this.triggerEvent("showKeyboard")},refreshCart:function(){this.getCartData()},elementMap:function(t,e,a){t[0].map(function(t){var o={top:parseInt(t.top),sku:t.dataset[a]};e.push(o)})},contrastTop:function(t,e,a,o,r){if(0!=t.length&&a){var i=this.data.winHeight;t.find(function(r){r.top<i&&0==e.includes(r.sku)&&(e.push(r.sku),o&&o(r.sku),t.length==e.length&&(a=!1))}),r&&r()}},productTop:function(t){var e=[];this.elementMap(t,e,"sale"),this.promotionArr=e,this.contrastTop(this.promotionArr,n,!0,"")},shortProuctTop:function(t){var e=[];this.elementMap(t,e,"sku"),this.shortArr=e,this.contrastTop(this.shortArr,s,!0,"")},allProuctTop:function(t){var e=[];this.elementMap(t,e,"skuid"),this.allArr=e,this.contrastTop(this.allArr,c,!0,"")}},created:function(){this.getCartData(),(0,a.pageHeight)(this,"winHeight","screenHeight")}}));
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/cartPop/cartPop.js'});require("pages/mendian_taro/components/cartPop/cartPop.js");