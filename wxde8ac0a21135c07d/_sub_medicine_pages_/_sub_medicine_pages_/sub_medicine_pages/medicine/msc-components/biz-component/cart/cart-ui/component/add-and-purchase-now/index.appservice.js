$gwx63_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_7 || [];
function gz$gwx63_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCartBuyClick'])
Z([3,'purchase-now-background purchase-now-container'])
Z([a,[3,'width: '],[[2,'?:'],[[7],[3,'showWiderStyle']],[1,236],[1,176]],[3,'rpx']])
Z([[6],[[6],[[7],[3,'addAndBuyButtonInfo']],[3,'buyNowInfo']],[3,'buy_now_tip']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_7=true;
var x=['./sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_7_1()
var c9C=_mz(z,'view',['catchtap',0,'class',1,'style',1],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,3,e,s,gg)){o0C.wxVkey=1
}
o0C.wxXCkey=1
_(r,c9C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.wxml'] = [$gwx63_XC_7, './sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.wxml'] = $gwx63_XC_7( './sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.js";define("sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../../../utils/time-tool.js"),a=require("../../../../../../base/owl/owlReportManger.js"),d=require("../../../../../../base/owl/constants.js"),i=require("../../../../medicine-combo-dialog/spu-compose-operation.js"),r=require("../../../../product-series-dialog/operation.js"),u=require("../../../cart-manager/constant/page-cache-key.js"),n=require("../../../../../../msc-utils/business/scene-type.js"),s=require("../../../../../../base/owl/owl-debounce-report.js"),l=require("../../../../../../utils/isEmpty/index.js"),p=t(require("../../../cart-manager/bridge.js")),c=require("../../../../spu-comb-dialog/spu-comb-operation.js"),y=t(require("./buy-now.js")),B=require("../multi-standard/context.js"),f=require("../../../cart-manager/index.js"),h=t(require("../../../cart-manager/constant/logan.js")),g=require("../../../cart-manager/constant/cache-key.js"),m=require("../../../cart-manager/constant/opetate-from-type.js"),I=(require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),p.default.purchaseNow),v=f.CartUtils.cartLoganWrite;Component({behaviors:[y.default],properties:{addAndBuyButtonInfo:{type:Object,value:{},observer:function(t,o){(0,l.isEmpty)(null==o?void 0:o.goodsSpu)&&!(0,l.isEmpty)(null==t?void 0:t.goodsSpu)&&(this.triggerEvent("exposeAddToShopCart"),this.triggerEvent("exposeBuyNowButton"))}},lxCartExtraData:{type:Object,value:B.DEFAULT_LX_EXTRA_PARAMS},isSpecialDrug:{type:Boolean,value:!1},isSpecialDrugDetail:{type:Boolean,value:!1,observer:function(t){if(t)try{this.onCartBuyClick()}catch(t){v(h.default.PURCHASE_SPECIAL_DRUG_FAIL,t)}}},isLoadHolder:{type:Boolean,value:!1},showWiderStyle:{type:Boolean,value:!1}},lifetimes:{attached:function(){this.onCartAddClick=(0,e.debounceImmediate)(this.onCartAddClick,500)}},methods:{onCartAddClick:function(t){var o;if(!this.properties.isLoadHolder){this.triggerEvent("clickAddToShopCart");var e=null===(o=this.data.addAndBuyButtonInfo)||void 0===o?void 0:o.goodsSpu,a=this.data.addAndBuyButtonInfo;if(a&&e&&e&&e.skus&&!(e.skus.length<=0)){var d=2===a.cartType?0:1,i=f.Model.getCartPageCacheData(g.multiDiscountProductCount);if(!this.addAndBuyNowPreCheck(e,c.SpuCombType.AddShopCart,d)){var r,u,n={x:null==t||null===(r=t.detail)||void 0===r?void 0:r.x,y:null==t||null===(u=t.detail)||void 0===u?void 0:u.y};this.addProductToCart({goodsSpu:e,selectSku:null,attrs:null,addShopcartFrom:d,count:i>1?i:0,needForbidCollect:!1,origin:n,operationType:i>1?m.ADD_OPERATE_TYPE.FROM_CART_BAR_FOR_BATCH:m.ADD_OPERATE_TYPE.FROM_CART_BAR})}}}},showComboDialog:function(t){var o,e=null===(o=this.data.addAndBuyButtonInfo)||void 0===o?void 0:o.goodsSpu;e&&(0,c.openSpuComb)({poiId:this.data.addAndBuyButtonInfo.poiId,poiIdStr:this.data.addAndBuyButtonInfo.poiIdStr,spuObj:e,sceneType:t,buyNowInfo:this.data.addAndBuyButtonInfo.buyNowInfo,drug_extra:this.data.addAndBuyButtonInfo.drug_extra})},showComposeDialog:function(t){var o,e=null===(o=this.data.addAndBuyButtonInfo)||void 0===o?void 0:o.goodsSpu;e&&(0,i.openSpuCompose)({poiId:this.data.addAndBuyButtonInfo.poiId,poiIdStr:this.data.addAndBuyButtonInfo.poiIdStr,spuObj:e,sceneType:t,buyNowInfo:this.data.addAndBuyButtonInfo.buyNowInfo,drugExtra:this.data.addAndBuyButtonInfo.drug_extra})},addAndBuyNowPreCheck:function(t,o){var e,a=f.Model.getCartPageCacheData(u.isMultiAb829),d=!0;o===c.SpuCombType.BuyNow&&(d=null===(e=this.data.addAndBuyButtonInfo.buyNowInfo)||void 0===e?void 0:e.show_popup);var i,l,p,y=!(f.Model.getCartPageCacheData(g.multiDiscountProductCount)>1)&&d,h=t&&!!t.exist_series&&y;if(this.data.addAndBuyButtonInfo&&(a&&(0,B.judgeIsMultiStandard)(t)||h)){var m,I,v,S={from:null===(m=this.getCurrentPage())||void 0===m||null===(I=m.data.pageConfig)||void 0===I?void 0:I.pageSource,poiId:this.data.addAndBuyButtonInfo.poiId,poiIdStr:this.data.addAndBuyButtonInfo.poiIdStr,modalStyle:h?r.SeriesModalStyle.ProductSeriesStyle:r.SeriesModalStyle.MutiSkuNewStyle,spuObj:t,sceneType:o===c.SpuCombType.BuyNow?n.SceneType.BuyNow:n.SceneType.AddShopCart,drugExtra:o===c.SpuCombType.BuyNow?this.data.addAndBuyButtonInfo.drug_extra:null,buyNowInfo:o===c.SpuCombType.BuyNow?this.data.addAndBuyButtonInfo.buyNowInfo:null,addShopcartFrom:2===this.data.addAndBuyButtonInfo.cartType?0:1,extraParams:{cid:null===(v=this.getCurrentPage())||void 0===v?void 0:v.cid,params:this.properties.lxCartExtraData}};return(0,r.openProductSeries)(S),S.poiIdStr||(0,s.reportWarn)({type:"系列弹层poiIdStr为空-商详页点加购或立即购买",content:JSON.stringify({addAndBuyButtonInfo:this.data.addAndBuyButtonInfo})}),!0}if((0,B.judgeIsMultiStandard)(t))return(0,B.openMultiStandard)({show:!0,params:{from:(0,B.getFromByPageSource)(null===(i=this.getCurrentPage())||void 0===i||null===(l=i.data.pageConfig)||void 0===l?void 0:l.pageSource),buyNowInfo:o===c.SpuCombType.BuyNow?this.data.addAndBuyButtonInfo.buyNowInfo:null,drugExtra:o===c.SpuCombType.BuyNow?this.data.addAndBuyButtonInfo.drug_extra:null,poi:{poi_id_str:this.data.addAndBuyButtonInfo.poiIdStr,id:this.data.addAndBuyButtonInfo.poiId},extraParams:{cid:null===(p=this.getCurrentPage())||void 0===p?void 0:p.cid,params:this.properties.lxCartExtraData},spu:t},drug_extra:this.data.addAndBuyButtonInfo.drug_extra,volleyTAG:""}),!0;if(y){if(t.exist_combo)return this.showComboDialog(o),!0;if(t.match_purchase_popup_show)return this.showComposeDialog(o),!0}return!1},onCartBuyClick:function(t){var e;if(!this.properties.isLoadHolder){this.triggerEvent("clickBuyNowButton");var i=null===(e=this.data.addAndBuyButtonInfo)||void 0===e?void 0:e.goodsSpu,r=this.data.addAndBuyButtonInfo;if(r&&i){var u=2===r.cartType?0:1;if(!this.addAndBuyNowPreCheck(i,c.SpuCombType.BuyNow,u))if(this.commonBuyNowPreCheck({goodsSpu:i,selectSku:i.skus[0],attrs:null,diffPrice:r.buyNowInfo.collect_price,addShopcartFrom:u,count:-1,collectType:r.buyNowInfo.collect_type,fromBottomBar:!0})){var n,s=r.goodsSpu,l=f.Model.getCartPageCacheData(g.multiDiscountProductCount);if(l>1){var p;if(!(l<=(null===(p=s.skus[0])||void 0===p?void 0:p.real_stock)))return void this.toast({message:"库存仅剩".concat(s.skus[0].real_stock,"件")});s=o(o({},r.goodsSpu),{},{in_cart_count:l})}var y=[s],B=((null==t?void 0:t.detail)||{}).detail,m=void 0===B?{}:B,S=m.x,C=void 0===S?void 0:S,A=m.y,_=void 0===A?void 0:A;I({jsonInfo:{poi_id:String(r.poiId),poi_id_str:r.poiIdStr,product_list:JSON.stringify(y),drug_extra:r.drug_extra,cart_recommend_couponInfo:(null===(n=this.data.addAndBuyButtonInfo.buyNowInfo)||void 0===n?void 0:n.recommend_coupon_info)||""},wx:{productList:y,touchPoint:"".concat(C,",").concat(_)}}).catch((function(t){v(h.default.PURCHASE_BRIDGE_FAIL,t),(0,a.owlErrorReport)({sec_category:h.default.PURCHASE_BRIDGE_FAIL,content:t.stack,category:d.OwlCategoryEnum.CART,level:d.OwlLevelEnum.WARN})}))}}}}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.js'});require("sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/add-and-purchase-now/index.js");