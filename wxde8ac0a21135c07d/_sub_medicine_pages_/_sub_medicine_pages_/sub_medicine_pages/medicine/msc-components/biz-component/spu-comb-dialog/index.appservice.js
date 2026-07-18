$gwx63_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_59 || [];
function gz$gwx63_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modalCommonAction'])
Z([3,'comb_list'])
Z([[7],[3,'modalStatus']])
Z([1,true])
Z([3,'type-actionsheet'])
Z([3,'dialog'])
Z([3,'dialog-content'])
Z([3,'onImagePreview'])
Z([[7],[3,'hasSpuInCart']])
Z([[7],[3,'imgList']])
Z([[7],[3,'isPriceOpt825']])
Z([[7],[3,'newPrice']])
Z([[6],[[7],[3,'comboList']],[[7],[3,'selectedCombIndex']]])
Z([3,'scroll'])
Z([3,'true'])
Z([3,'index'])
Z([[7],[3,'comboList']])
Z(z[15])
Z([3,'onCombItemSelected'])
Z([3,'comb-item-container'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'is_stockout']])
Z([[6],[[7],[3,'item']],[3,'multi_product_discount_info']])
Z([[6],[[6],[[7],[3,'item']],[3,'multi_product_discount_info']],[3,'lowest_unit_price']])
Z([3,'discount-price'])
Z([a,[3,'color:#'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'selectedCombIndex']]],[1,'FF8000'],[1,'FF4A26']]])
Z(z[10])
Z([3,'cell-price-new-container'])
Z([[6],[[7],[3,'item']],[3,'lowestUnitPriceInfo']])
Z([3,'onCountChangeWithStepper'])
Z([[7],[3,'selectCount']])
Z([[6],[[6],[[7],[3,'comboList']],[[7],[3,'selectedCombIndex']]],[3,'is_stockout']])
Z([[7],[3,'loading']])
Z([[7],[3,'backGroundColor']])
Z([[7],[3,'isContentAtBottom']])
Z([1,false])
Z([[7],[3,'loadingConfig']])
Z([[7],[3,'hudloading']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_59=true;
var x=['./sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_59_1()
var oT1=_n('view')
var hW1=_mz(z,'modal-rich',['bind:onCommonAction',0,'modalID',1,'modalStatus',1,'showClose',2,'type',3],[],e,s,gg)
var oX1=_mz(z,'view',['class',5,'slot',1],[],e,s,gg)
var cY1=_mz(z,'header',['bind:onImagePreview',7,'hasSpuInCart',1,'imageList',2,'isPriceOpt825',3,'newPrice',4,'selectedSpu',5],[],e,s,gg)
_(oX1,cY1)
var oZ1=_mz(z,'scroll-view',['class',13,'scrollY',1],[],e,s,gg)
var l11=_v()
_(oZ1,l11)
var a21=function(e41,t31,b51,gg){
var x71=_mz(z,'view',['bindtap',18,'class',1,'data-newselindex',2],[],e41,t31,gg)
var o81=_v()
_(x71,o81)
if(_oz(z,21,e41,t31,gg)){o81.wxVkey=1
}
var f91=_v()
_(x71,f91)
if(_oz(z,22,e41,t31,gg)){f91.wxVkey=1
var c01=_v()
_(f91,c01)
if(_oz(z,23,e41,t31,gg)){c01.wxVkey=1
var hA2=_mz(z,'view',['class',24,'style',1],[],e41,t31,gg)
var oB2=_v()
_(hA2,oB2)
if(_oz(z,26,e41,t31,gg)){oB2.wxVkey=1
var cC2=_mz(z,'cell-price-new',['class',27,'priceInfo',1],[],e41,t31,gg)
_(oB2,cC2)
}
else{oB2.wxVkey=2
}
oB2.wxXCkey=1
oB2.wxXCkey=3
_(c01,hA2)
}
c01.wxXCkey=1
c01.wxXCkey=3
}
o81.wxXCkey=1
f91.wxXCkey=1
f91.wxXCkey=3
_(b51,x71)
return b51
}
l11.wxXCkey=4
_2z(z,16,a21,e,s,gg,l11,'item','index','index')
_(oX1,oZ1)
var oD2=_mz(z,'spu-count',['bind:countChange',29,'selectCount',1,'soldOut',2],[],e,s,gg)
_(oX1,oD2)
_(hW1,oX1)
_(oT1,hW1)
var fU1=_v()
_(oT1,fU1)
if(_oz(z,32,e,s,gg)){fU1.wxVkey=1
var lE2=_mz(z,'loading-view',['backGroundColor',33,'isContentAtBottom',1,'isShowBack',2,'loadingConfig',3],[],e,s,gg)
_(fU1,lE2)
}
var cV1=_v()
_(oT1,cV1)
if(_oz(z,37,e,s,gg)){cV1.wxVkey=1
var aF2=_n('hudloading-view')
_(cV1,aF2)
}
fU1.wxXCkey=1
fU1.wxXCkey=3
cV1.wxXCkey=1
cV1.wxXCkey=3
_(r,oT1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.wxml'] = [$gwx63_XC_59, './sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.wxml'] = $gwx63_XC_59( './sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.js";define("sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../msc-utils/business/spu-image-viewer-behavior.js"),r=require("../../../base/logan/index.js"),s=require("../../../utils/time-tool.js"),a=require("../../../base/owl/owlReportManger.js"),u=e(require("../../../base/provisional/storm-horn-ab.js")),d=require("../../../msc-utils/business/ad-params.js"),c=e(require("../../../base/mtad/index.js")),p=e(require("../../../utils/ipx.js")),l=e(require("../../../api/index.js")),_=require("./spu-comb-operation.js"),h=require("../cart/cart-manager/operate.js"),m=require("../cart/cart-manager/index.js"),f=e(require("../../component/modal-rich/modal-require.js")),b=e(require("../../../base/commonComponent-require.js")),v=require("../cart/cart-ui/judas/judas-constants.js"),C=e(require("../cart/cart-ui/judas/lx-for-shopcart.js")),I=e(require("../cart/cart-ui/component/add-and-purchase-now/buy-now.js")),S=require("../biz-product-cell/cell-price-new/handle-cell-price.js"),g=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),O=l.default.SPU_COMB_INFO,x=l.default.STORM_SPU_COMB_INFO,w=m.CartSubscription.subscribeEvent,y=0,T=1,P=2;Component({behaviors:[f.default,b.default,C.default,I.default,n.SpuPreviewBehavior],data:{imgList:[],defaultPreviewImageIndex:0,comboList:[],stid:"",selectedCombIndex:0,selectCount:0,typeIpx:(0,p.default)()?"type-ipx":"",hasSpuInCart:!0,poiId:"",poiIdStr:"",bottomBtnEnableText:"加入购物车",newPrice:!1,isPriceOpt825:!1},lifetimes:{ready:function(){this.spuObj={},this.sceneType=_.SpuCombType.AddShopCart,this.subscribeCartEvent(),this.onBottomBtnClick=(0,s.debounceImmediate)(this.onBottomBtnClick.bind(this),1e3)}},methods:{subscribeCartEvent:function(){var e=this;w(_.EVENT_OPEN_SPU_COMBO,(function(t){e.show(t)})),w(_.EVENT_EDIT_COUNT_CONFIRMED_COMBO,(function(t){e.onCountChangeWithEdit(t.count)}))},show:function(e){var t,o=this;e&&(this.buyNowInfo=e.buyNowInfo,this.drugExtra=e.drug_extra,this.spuObj=e.spuObj,this.sceneType=e.sceneType,this.poiId=e.poiId,this.poiIdStr=e.poiIdStr,this.setData({hasSpuInCart:(null===(t=m.Model.getCartModel())||void 0===t?void 0:t.foodCount)>0,bottomBtnEnableText:e.sceneType===_.SpuCombType.BuyNow?"立即购买":"加入购物车",selectCount:0},(function(){o.init()})))},onImagePreview:function(){this.spuImagePreview({defaultIndex:this.data.defaultPreviewImageIndex,spuList:this.data.comboList,hasSpuInCart:this.data.hasSpuInCart,newPrice:this.data.newPrice,showPrice:!0})},loadSpuComb:function(e,t){var n=this;return i(o().mark((function i(){var s,a,d;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return e===y?n.setData({loading:!0,loadingConfig:{isRotateLoading:!0,loadingText:""},backGroundColor:"#00000000",isContentAtBottom:!0}):n.setData({hudloading:!0}),s=!0,o.prev=2,o.next=5,(0,u.default)();case 5:s=o.sent,o.next=11;break;case 8:o.prev=8,o.t0=o.catch(2),console.warn(o.t0);case 11:return o.prev=11,o.next=14,(s?x:O)(t);case 14:return a=o.sent,d=a.data,e===y&&d&&d.combo_list&&d.combo_list.length>0&&d.combo_list.map((function(e){var t;return String(null==e?void 0:e.spu_id)===String(null===(t=n.spuObj)||void 0===t?void 0:t.id)&&(e.spu=n.spuObj),e})),o.abrupt("return",d);case 20:return o.prev=20,o.t1=o.catch(11),(0,r.loganWrite)({prefix:"SpuCombo-Failed",info:{type:"spu-combo-type:".concat(e),params:JSON.stringify(t||{}),error:{code:null===o.t1||void 0===o.t1?void 0:o.t1.code,msg:null===o.t1||void 0===o.t1?void 0:o.t1.message}}}),n.apiException=o.t1,o.abrupt("return",null);case 25:case"end":return o.stop()}}),i,null,[[2,8],[11,20]])})))()},init:function(){var e=this;return i(o().mark((function t(){var i,n,r,s,a;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s={poi_id:e.poiId,poi_id_str:e.poiIdStr,spu_id:null===(i=e.spuObj)||void 0===i?void 0:i.id,sku_id:null===(n=e.spuObj)||void 0===n||null===(r=n.skus[0])||void 0===r?void 0:r.id,action_type:y,scene_type:e.sceneType},t.next=3,e.loadSpuComb(y,s);case 3:a=t.sent,e._handleResponse(y,a);case 5:case"end":return t.stop()}}),t)})))()},onClose:function(){this.closeModalRich("comb_list",!0)},onCountChangeWithEdit:function(e){var t=this;return i(o().mark((function i(){var n,r,s,a,u;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(e){o.next=3;break}return t._toast("请输入大于0的数字"),o.abrupt("return");case 3:if(!(String(e).length>9)){o.next=6;break}return t._toast("输入数字过大，请重新输入"),o.abrupt("return");case 6:return s=t.data.comboList[t.data.selectedCombIndex],a=(null===(n=s.spu)||void 0===n||null===(r=n.skus[0])||void 0===r?void 0:r.min_order_count)||1,u=Math.max(e,a),o.next=11,t.onCountChange(s,u);case 11:case"end":return o.stop()}}),i)})))()},onCountChangeWithStepper:function(e){var t=this;return i(o().mark((function i(){var n,r,s;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return n=e.detail.isAdd,r=t.data.comboList[t.data.selectedCombIndex],s=t._getAddSpuCount(n),o.next=5,t.onCountChange(r,s);case 5:case"end":return o.stop()}}),i)})))()},onCountChange:function(e,t){var n=this;return i(o().mark((function i(){var r,s,u,d,c;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return(0,a.owlSetMetric)("MEDShopCartCombServiceBegin","组包请求开始"),o.prev=1,d={poi_id:n.poiId,poi_id_str:n.poiIdStr,spu_id:null===(r=n.spuObj)||void 0===r?void 0:r.id,sku_id:null===(s=n.spuObj)||void 0===s||null===(u=s.skus[0])||void 0===u?void 0:u.id,action_type:P,selected_spu_id:null==e?void 0:e.spu_id,selected_sku_id:null==e?void 0:e.sku_id,selected_count:t,scene_type:n.sceneType},o.next=5,n.loadSpuComb(P,d);case 5:c=o.sent,n._handleResponse(P,c),(0,a.owlSetMetric)("MEDShopCartCombServiceSuccess","组包请求完成"),o.next=13;break;case 10:o.prev=10,o.t0=o.catch(1),(0,a.owlSetMetric)("MEDShopCartCombServiceFail","组包失败",{error_code:o.t0.code||-1,error_msg:o.t0.message||""});case 13:case"end":return o.stop()}}),i,null,[[1,10]])})))()},_handleResponse:function(e,t){var o=this;if(this.setData({loading:!1,hudloading:!1}),t&&t.combo_list&&t.combo_list.length>0){var i,n,r,s,u=((null===(i=t.price_opt_ab)||void 0===i?void 0:i.price_update_group)||"").length>0,d=t.combo_list.find((function(e){return null==e?void 0:e.selected}))||t.combo_list[0],c=0;if(e===y&&(c=t.combo_list.findIndex((function(e){return null==e?void 0:e.selected}))),e===P||e===T)(c=null===(s=this.data.comboList)||void 0===s?void 0:s.findIndex((function(e){return e.sku_id===(null==d?void 0:d.sku_id)})))>=0&&(this.data.comboList[c]=d);c=Math.max(c,0);var p=this.generateListWithUniquePriceInfo(e===y?t.combo_list:this.data.comboList),l=[];p.forEach((function(e){var t=null==e?void 0:e.picture;t&&l.push(t)}));var h=this.data.bottomBtnEnableText;if(this.sceneType===_.SpuCombType.BuyNow)if(d&&d.hand_price_info&&d.hand_price_info.actual_price_coupons){if("string"==typeof d.hand_price_info.actual_price_coupons)try{d.hand_price_info.actual_price_coupons=JSON.parse(d.hand_price_info.actual_price_coupons)}catch(e){d.hand_price_info.actual_price_coupons=[]}if(d.hand_price_info.actual_price_coupons[0]){var m={sgItemCouponActivityId:d.hand_price_info.actual_price_coupons[0].activityId||"",sgItemCouponViewId:d.hand_price_info.actual_price_coupons[0].couponId||""};this._handleRecommendCouponInfo(m),h="领券购买"}else this._handleRecommendCouponInfo({sgItemCouponActivityId:"",sgItemCouponViewId:""})}else this._handleRecommendCouponInfo({sgItemCouponActivityId:"",sgItemCouponViewId:""});this.setData({newPrice:u,comboList:p,selectedCombIndex:c,selectCount:d.legal_count,stid:(null===(n=t.api_response_extra_info)||void 0===n?void 0:n.api_stids)||"-999",imgList:l,defaultPreviewImageIndex:c,bottomBtnEnableText:h,isPriceOpt825:null===(r=t.experiment)||void 0===r?void 0:r.price_opt_825},(function(){if(e===y){var t=o.sceneType===_.SpuCombType.BuyNow?v.JUDAS_BID.SPU_COMBO_TYPE_BUY_NOW_DIALOG_VIEW:v.JUDAS_BID.SPU_COMBO_TYPE_ADD_SHOPCART_DIALOG_VIEW;o.lxView(t,{poi_id:o.getOfficialPoiId(),stid:o.data.stid,spu_id:o.spuObj.id}),o.showModalRich("comb_list")}var i=o.data.comboList;Array.isArray(i)&&i.length>0&&(0,a.owlSetMetric)("MEDShopCartCombRender","组包弹窗渲染成功")})),(t.tip_message||"").length>0&&this._toast(t.tip_message)}else this._handleError(e)},_handleRecommendCouponInfo:function(e){if(this.buyNowInfo.recommend_coupon_info)if("string"==typeof this.buyNowInfo.recommend_coupon_info){var t={};try{t=JSON.parse(this.buyNowInfo.recommend_coupon_info)||{}}catch(e){t={}}Object.assign(t,e),this.buyNowInfo.recommend_coupon_info=JSON.stringify(t)}else Object.assign(this.buyNowInfo.recommend_coupon_info,e),this.buyNowInfo.recommend_coupon_info=JSON.stringify(this.buyNowInfo.recommend_coupon_info);else this.buyNowInfo.recommend_coupon_info=JSON.stringify(e)},_handleError:function(e){var t;e===y?(this.onClose(),this._handleBottomClick(!0)):this._toast((null===(t=this.apiException)||void 0===t?void 0:t.message)||"当前环境异常，请稍后再试")},_getAddSpuCount:function(e){var t,o,i=this.data.comboList[this.data.selectedCombIndex],n=this.data.selectCount,r=(null===(t=i.spu)||void 0===t||null===(o=t.skus[0])||void 0===o?void 0:o.min_order_count)||1,s=e?n+1:n-1;return Math.max(s,r)},onCombItemSelected:function(e){var t=this;return i(o().mark((function i(){var n,r,s,a,u,d,c,p;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if((n=e.currentTarget.dataset.newselindex)===t.data.selectedCombIndex){o.next=10;break}return u=t.data.comboList[n],d={poi_id:t.poiId,poi_id_str:t.poiIdStr,spu_id:null===(r=t.spuObj)||void 0===r?void 0:r.id,sku_id:null===(s=t.spuObj)||void 0===s||null===(a=s.skus[0])||void 0===a?void 0:a.id,action_type:T,selected_spu_id:null==u?void 0:u.spu_id,selected_sku_id:null==u?void 0:u.sku_id,scene_type:t.sceneType},o.next=6,t.loadSpuComb(T,d);case 6:c=o.sent,t._handleResponse(T,c),p=t.sceneType===_.SpuCombType.BuyNow?v.JUDAS_BID.SPU_COMBO_TYPE_BUY_NOW_CHANGE_COMBO_ITEM_CLICK:v.JUDAS_BID.SPU_COMBO_TYPE_ADD_SHOPCART_CHANGE_COMBO_ITEM_CLICK,t.lxClick(p,{poi_id:t.poiIdStr,product_index:n,product_name:null==u?void 0:u.name});case 10:case"end":return o.stop()}}),i)})))()},generateListWithUniquePriceInfo:function(e){return e.map((function(e){var o;return t(t({},e),{},{uniquePriceInfo:(0,S.handleNewPriceInfo)(e.unique_price,{fontSize:44,fontWeight:700},S.DescShowPos.RIGHT),lowestUnitPriceInfo:(0,S.handleNewPriceInfo)({amount:null===(o=e.multi_product_discount_info)||void 0===o?void 0:o.lowest_unit_price},{fontSize:28,fontWeight:700})})}))},onBottomBtnClick:function(){var e=this.data.comboList[this.data.selectedCombIndex];if(!e.is_stockout){var o,i,n=String(this.spuObj.id)===String(e.spu_id);this._handleBottomClick(n);var r="",s=!1;this.sceneType===_.SpuCombType.BuyNow?r=n?v.JUDAS_BID.SPU_COMBO_TYPE_BUY_NOW_SINGLE_SPU_CLICK:v.JUDAS_BID.SPU_COMBO_TYPE_BUY_NOW_COMBO_SPU_CLICK:(r=n?v.JUDAS_BID.SPU_COMBO_TYPE_ADD_SHOPCART_SINGLE_SPU_CLICK:v.JUDAS_BID.SPU_COMBO_TYPE_ADD_SHOPCART_COMBO_SPU_CLICK,s=!0);var a,u,p,l,h=s?(0,d.getAdParams)(this.spuObj):{},m=t({poi_id:this.getOfficialPoiId(),stid:this.data.stid,index:this.data.selectedCombIndex,spu_id:e.spu_id},h||{});if(s&&null!==(o=this.spuObj)&&void 0!==o&&null!==(i=o.ad_info)&&void 0!==i&&i.isNeedCharge&&null!==c.default&&void 0!==c.default&&c.default.reportAdEvent)m=c.default.reportAdEvent("click",{bid:r,lab:m,adInfo:{adType:null===(a=this.spuObj)||void 0===a||null===(u=a.ad_info)||void 0===u?void 0:u.adType,adChargeInfo:null===(p=this.spuObj)||void 0===p||null===(l=p.ad_info)||void 0===l?void 0:l.adChargeInfo}});this.lxClick(r,m,!0)}},_handleBottomClick:function(){var e=arguments,t=this;return i(o().mark((function i(){var n,r,s,a;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(n=e.length>0&&void 0!==e[0]&&e[0],o.prev=1,t.sceneType!==_.SpuCombType.BuyNow){o.next=11;break}return r=n?t.spuObj:t.data.comboList[t.data.selectedCombIndex].spu,s=r.skus[0],a=t.data.selectCount>0?t.data.selectCount:s.min_order_count,o.next=8,t.buyNow(r,s,r.attrs,0,a,-1,t.buyNowInfo,t.drugExtra);case 8:t.onClose(),o.next=12;break;case 11:t._addToShopCart(n);case 12:o.next=17;break;case 14:o.prev=14,o.t0=o.catch(1),t._toast((null===o.t0||void 0===o.t0?void 0:o.t0.message)||(null===o.t0||void 0===o.t0?void 0:o.t0.msg)||"出错了,请稍后再试！");case 17:case"end":return o.stop()}}),i,null,[[1,14]])})))()},_addToShopCart:function(e){var t=this;return i(o().mark((function i(){var n,r,s,a,u,d,c,p,l,_;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(r=e?t.spuObj:t.data.comboList[t.data.selectedCombIndex].spu,s=r.skus[0],a=s.id,u=t.data.selectCount,d=((null===(n=m.Model.getCartModel())||void 0===n?void 0:n.skuCountMap)||{})[a]||0,0===t.data.selectCount&&(c=s.min_order_count,u=Math.max(c-d,1)),p=Number(d)+u,l=s.real_stock,_=!1,l>0&&l<p&&(u=l-d,_=!0),!(u>0)){o.next=22;break}return _&&t._toast("已为您加购可买的最大数量"),o.prev=12,o.next=15,(0,h.addOperation)({id:a,attrs:r.attrs,addCount:u,spuObj:r,skuObj:s});case 15:o.next=20;break;case 17:o.prev=17,o.t0=o.catch(12),console.warn(o.t0);case 20:o.next=23;break;case 22:t._toast("商品已达库存上限");case 23:t.onClose();case 24:case"end":return o.stop()}}),i,null,[[12,17]])})))()},_toast:function(e){g.showToast&&g.showToast({title:e,icon:"none",duration:2e3})}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.js'});require("sub_medicine_pages/medicine/msc-components/biz-component/spu-comb-dialog/index.js");