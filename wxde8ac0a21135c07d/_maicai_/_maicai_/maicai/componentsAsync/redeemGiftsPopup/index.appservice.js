$gwx61_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_67 || [];
function gz$gwx61_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([[7],[3,'show']])
Z([3,'bottom'])
Z([1,99])
Z([3,'redeem-gifts-popup'])
Z(z[0])
Z([3,'redeem-gifts-popup__close'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/price-detail-popup-close.3fa294.png'])
Z([3,'redeem-gifts-popup__body'])
Z([3,'giftCouponIndex'])
Z([3,'giftCoupon'])
Z([[7],[3,'list']])
Z(z[9])
Z([3,'redeem-gifts-popup__coupon'])
Z([[8],'wxParseData',[[6],[[7],[3,'giftCoupon']],[3,'title']]])
Z([3,'wxParse'])
Z([[6],[[7],[3,'giftCoupon']],[3,'items']])
Z([3,'skuId'])
Z([3,'handleSkuSelect'])
Z([[7],[3,'item']])
Z([[7],[3,'giftCouponIndex']])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_67=true;
var x=['./maicai/componentsAsync/redeemGiftsPopup/index.wxml','../../lib/wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_67_1()
var cX6=e_[x[0]].i
_ai(cX6,x[1],e_,x[0],1,1)
var hY6=_mz(z,'pop-base',['catchtouchmove',-1,'isFullScreen',-1,'bind:maskclick',0,'show',1,'type',1,'zIndex',2],[],e,s,gg)
var oZ6=_mz(z,'view',['catchtouchmove',-1,'class',4],[],e,s,gg)
var c16=_mz(z,'image',['bind:tap',5,'class',1,'src',2],[],e,s,gg)
_(oZ6,c16)
var o26=_mz(z,'scroll-view',['scrollY',-1,'class',8],[],e,s,gg)
var l36=_v()
_(o26,l36)
var a46=function(e66,t56,b76,gg){
var x96=_n('view')
_rz(z,x96,'class',13,e66,t56,gg)
var o06=_v()
_(x96,o06)
var fA7=_oz(z,15,e66,t56,gg)
var cB7=_gd(x[0],fA7,e_,d_)
if(cB7){
var hC7=_1z(z,14,e66,t56,gg) || {}
var cur_globalf=gg.f
o06.wxXCkey=3
cB7(hC7,hC7,o06,gg)
gg.f=cur_globalf
}
else _w(fA7,x[0],1,831)
var oD7=_v()
_(x96,oD7)
var cE7=function(lG7,oF7,aH7,gg){
var eJ7=_mz(z,'cart-sku-item',['bind:skuSelect',18,'data',1,'data-index',2,'data-item',3],[],lG7,oF7,gg)
_(aH7,eJ7)
return aH7
}
oD7.wxXCkey=4
_2z(z,16,cE7,e66,t56,gg,oD7,'item','index','skuId')
_(b76,x96)
return b76
}
l36.wxXCkey=4
_2z(z,11,a46,e,s,gg,l36,'giftCoupon','giftCouponIndex','giftCouponIndex')
_(oZ6,o26)
_(hY6,oZ6)
_(r,hY6)
cX6.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/componentsAsync/redeemGiftsPopup/index.wxml'] = [$gwx61_XC_67, './maicai/componentsAsync/redeemGiftsPopup/index.wxml'];else __wxAppCode__['maicai/componentsAsync/redeemGiftsPopup/index.wxml'] = $gwx61_XC_67( './maicai/componentsAsync/redeemGiftsPopup/index.wxml' );
	;__wxRoute = "maicai/componentsAsync/redeemGiftsPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/componentsAsync/redeemGiftsPopup/index.js";define("maicai/componentsAsync/redeemGiftsPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../mt-app-adaptor").getApp,t=require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default;exports.__esModule=!0,exports.default=void 0;var a=t(require("../../npm/@babel/runtime/regenerator/index.js")),r=t(require("../../npm/@babel/runtime/helpers/asyncToGenerator.js")),i=require("../../utils/logger.js"),s=require("../../utils/parse.js"),o=require("../../utils/request.js"),n=require("../../utils/component.js"),l=e(),u=function(){this.methods={getData:function(){var e=this;return(0,r.default)(a.default.mark((function t(){var r,n,u;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!e.data.loading){t.next=3;break}return t.abrupt("return");case 3:return e.data.loading=!0,l.page().loading(!0),n=e.data.filterGiftCouponCodes?{poi:l.$poiId,filterGiftCouponCodes:e.data.filterGiftCouponCodes}:{poi:l.$poiId},t.next=8,(0,o.get)({url:"/malluser/cart/"+n.poi+"/giftCouponItems",params:n});case 8:if(u=t.sent,null===(r=u.giftCouponItemList)||void 0===r?void 0:r.length){t.next=12;break}throw i.log.warn("赠品券赠品列表返回数据为空",u),new Error(u);case 12:l.page().loading(!1),u.giftCouponItemList.forEach((function(t){var a;t.title=(0,s.parse)(t.title),null===(a=t.items)||void 0===a||a.forEach((function(t){t.selected&&e.setData({selectedSkuId:t.skuId||""})}))})),e.setData({list:u.giftCouponItemList,loading:!1}),t.next=24;break;case 17:t.prev=17,t.t0=t.catch(0),i.log.warn("赠品券赠品列表获取失败",t.t0),l.page().loading(!1),l.page().toast("赠品列表获取失败，请稍后重试~"),e.setData({loading:!1}),e.handleClose();case 24:case"end":return t.stop()}}),t,null,[[0,17]])})))()},handleSkuSelect:function(e){var t=e.currentTarget.dataset,a=t.index,r=t.item,i=this.data.list[a];if(null==i?void 0:i.valid){this.setData({selectedSkuId:(null==r?void 0:r.selected)?"":(null==r?void 0:r.skuId)||""});var s=e.detail||{};if(s.skuId){l.$lxLog.mc("b_chaoshi_1mqobllf_mc",{sku_id:s.skuId});var o=s.skuId,n=s.type;this.data.list.forEach((function(e,t){e.items.forEach((function(e){t===a&&o===e.skuId?e.selected=!e.selected:e.selected=!1}))})),this.setData({list:this.data.list,operateCartParams:{cartOpType:"REDEMPTION",opTarget:{subType:1,opTargets:"SELECT"===n?[{skuId:o,subType:1}]:[]}}})}}else l.page().toast("未满足兑换条件")},handleClose:function(){this.triggerEvent("close"),this.setData({list:[]})},handleConfirm:function(){l.$lxLog.mc("b_chaoshi_744q6td4_mc",{sku_id:this.data.selectedSkuId||""}),this.data.operateCartParams.cartOpType?this.triggerEvent("confirm",this.data.operateCartParams):this.triggerEvent("confirm",{cartOpType:"REFRESH"}),this.handleClose()}},this.properties={show:{type:Boolean,observer:function(e){e&&(this.data.operateCartParams={},this.getData(),l.$lxLog.mv("b_chaoshi_4mnij02j_mv"))}},filterGiftCouponCodes:{type:String}},this.data={list:[],operateCartParams:{},loading:!1,selectedSkuId:""}};exports.default=u,n(new u);
},{isPage:false,isComponent:true,currentFile:'maicai/componentsAsync/redeemGiftsPopup/index.js'});require("maicai/componentsAsync/redeemGiftsPopup/index.js");