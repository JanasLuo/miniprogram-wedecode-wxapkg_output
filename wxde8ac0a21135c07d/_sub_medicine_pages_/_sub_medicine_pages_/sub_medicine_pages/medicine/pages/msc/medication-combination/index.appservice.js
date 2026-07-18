$gwx63_XC_165=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_165 || [];
function gz$gwx63_XC_165_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_165_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_165_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_165_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-purchase-page'])
Z([3,'onGoBack'])
Z([3,'onChangeTab'])
Z([3,'nav'])
Z([[7],[3,'NAV_HEIGHT']])
Z([a,[3,'background-color: '],[[6],[[7],[3,'navConfig']],[3,'navBgValue']],[3,';']])
Z([[6],[[7],[3,'navConfig']],[3,'navTabList']])
Z([[6],[[7],[3,'imEntranceLxParams']],[3,'click']])
Z([3,'display: flex;'])
Z([[2,'&&'],[[7],[3,'showImEntrance']],[[2,'!'],[[7],[3,'expand']]]])
Z([3,'root'])
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'handleScroll'])
Z([3,'handleScrollTolower'])
Z([3,'scroll-view'])
Z([3,'match-purchase-list'])
Z([a,[3,'height: '],[[7],[3,'scrollViewHeight']],[3,'px;']])
Z([3,'list-container'])
Z([a,[3,'padding-top: '],[[7],[3,'paddingTop']],z[16][3]])
Z([3,'scroll-bg'])
Z([[7],[3,'background']])
Z([3,'goToIm'])
Z([[6],[[7],[3,'headerConfig']],[3,'imEntrance']])
Z([[6],[[7],[3,'headerConfig']],[3,'leftItem']])
Z([[6],[[7],[3,'headerConfig']],[3,'middleItem']])
Z([[6],[[7],[3,'headerConfig']],[3,'styleType']])
Z([[7],[3,'list']])
Z([[7],[3,'index']])
Z([3,'match-purchase-item'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'pageName']],[[6],[[7],[3,'PAGE_SOURCE']],[3,'ADULT_MATCH']]]])
Z([3,'adult-first-item-bg'])
Z([3,'https://p0.meituan.net/thypharmacist/13a52c88aa53d73f78b7eb2846b8883c7691.png'])
Z([[6],[[7],[3,'item']],[3,'match_purchase_title']])
Z([[2,'&&'],[[7],[3,'subTitleKey']],[[6],[[7],[3,'item']],[[7],[3,'subTitleKey']]]])
Z([[6],[[7],[3,'item']],[3,'match_purchase_icon']])
Z([3,'sub-title-icon'])
Z([3,'aspectFit'])
Z(z[34])
Z([[7],[3,'isPriceUpdateGroup']])
Z([[7],[3,'item']])
Z([[7],[3,'poiInfo']])
Z([[7],[3,'complianceText']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'empty-view-container'])
Z([[7],[3,'gestureModalStatus']])
Z([3,'cart'])
Z([[7],[3,'pageConfig']])
Z([[7],[3,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_165_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_165_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_165=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_165=true;
var x=['./sub_medicine_pages/medicine/pages/msc/medication-combination/index.wxml','../../../msc-components/component/base-view/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_165_1()
var oLZB=_n('view')
_rz(z,oLZB,'class',0,e,s,gg)
var lMZB=e_[x[0]].j
var tOZB=_mz(z,'navigation-bar',['bind:handleGoBack',1,'bind:handleTabChange',1,'class',2,'navHeight',3,'style',4,'tabList',5],[],e,s,gg)
_(oLZB,tOZB)
var ePZB=_mz(z,'lx-event',['click',7,'fixStyle',1],[],e,s,gg)
var bQZB=_v()
_(ePZB,bQZB)
if(_oz(z,9,e,s,gg)){bQZB.wxVkey=1
}
bQZB.wxXCkey=1
_(oLZB,ePZB)
var oRZB=_n('view')
_rz(z,oRZB,'class',10,e,s,gg)
var xSZB=_v()
_(oRZB,xSZB)
if(_oz(z,11,e,s,gg)){xSZB.wxVkey=1
var fUZB=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',12,'bindscrolltolower',1,'class',2,'id',3,'style',4],[],e,s,gg)
var hWZB=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var oXZB=_mz(z,'image-view',['class',19,'src',1],[],e,s,gg)
_(hWZB,oXZB)
var cYZB=_mz(z,'header',['bind:goToIm',21,'imEntrance',1,'leftItem',2,'middleItem',3,'styleType',4],[],e,s,gg)
_(hWZB,cYZB)
var oZZB=_v()
_(hWZB,oZZB)
var l1ZB=function(t3ZB,a2ZB,e4ZB,gg){
var o6ZB=_n('view')
_rz(z,o6ZB,'class',28,t3ZB,a2ZB,gg)
var x7ZB=_v()
_(o6ZB,x7ZB)
if(_oz(z,29,t3ZB,a2ZB,gg)){x7ZB.wxVkey=1
var c0ZB=_mz(z,'image',['class',30,'src',1],[],t3ZB,a2ZB,gg)
_(x7ZB,c0ZB)
}
var o8ZB=_v()
_(o6ZB,o8ZB)
if(_oz(z,32,t3ZB,a2ZB,gg)){o8ZB.wxVkey=1
}
var f9ZB=_v()
_(o6ZB,f9ZB)
if(_oz(z,33,t3ZB,a2ZB,gg)){f9ZB.wxVkey=1
var hA1B=_v()
_(f9ZB,hA1B)
if(_oz(z,34,t3ZB,a2ZB,gg)){hA1B.wxVkey=1
var oB1B=_mz(z,'image',['class',35,'mode',1,'src',2],[],t3ZB,a2ZB,gg)
_(hA1B,oB1B)
}
hA1B.wxXCkey=1
hA1B.wxXCkey=3
}
var cC1B=_mz(z,'medication-combination-row',['isPriceUpdateGroup',38,'matchPurchaseItem',1,'poiInfo',2],[],t3ZB,a2ZB,gg)
_(o6ZB,cC1B)
x7ZB.wxXCkey=1
x7ZB.wxXCkey=3
o8ZB.wxXCkey=1
f9ZB.wxXCkey=1
f9ZB.wxXCkey=3
_(e4ZB,o6ZB)
return e4ZB
}
oZZB.wxXCkey=4
_2z(z,26,l1ZB,e,s,gg,oZZB,'item','index','{{index}}')
_(fUZB,hWZB)
var cVZB=_v()
_(fUZB,cVZB)
if(_oz(z,41,e,s,gg)){cVZB.wxVkey=1
}
cVZB.wxXCkey=1
_(xSZB,fUZB)
}
var oTZB=_v()
_(oRZB,oTZB)
if(_oz(z,42,e,s,gg)){oTZB.wxVkey=1
var oD1B=_n('empty-view')
_rz(z,oD1B,'class',43,e,s,gg)
_(oTZB,oD1B)
}
xSZB.wxXCkey=1
xSZB.wxXCkey=3
oTZB.wxXCkey=1
oTZB.wxXCkey=3
_(oLZB,oRZB)
var lE1B=_mz(z,'cart-ui',['gestureModalStatus',44,'id',1,'pageConfig',2],[],e,s,gg)
_(oLZB,lE1B)
var aNZB=_v()
_(oLZB,aNZB)
if(_oz(z,47,e,s,gg)){aNZB.wxVkey=1
var aF1B=_n('loading-view')
_(aNZB,aF1B)
}
_ic(x[1],e_,x[0],e,s,oLZB,gg);
aNZB.wxXCkey=1
aNZB.wxXCkey=3
lMZB.pop()
_(r,oLZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_165";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_165();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/pages/msc/medication-combination/index.wxml'] = [$gwx63_XC_165, './sub_medicine_pages/medicine/pages/msc/medication-combination/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/pages/msc/medication-combination/index.wxml'] = $gwx63_XC_165( './sub_medicine_pages/medicine/pages/msc/medication-combination/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/pages/msc/medication-combination/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/pages/msc/medication-combination/index.js";define("sub_medicine_pages/medicine/pages/msc/medication-combination/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../app.js");var r=require("../../../msc-components/biz-component/cart/cart-manager/constant/cache-key.js"),o=require("../../../msc-components/biz-component/cart/cart-manager/constant/page-cache-key.js"),s=e(require("../../../base/commonComponent-require.js")),c=e(require("../../../base/get-official-poi-id.js")),d=e(require("../../../base/context/index.js")),u=require("../../../utils/im-entrance-behavior.js"),l=require("../../../base/logan/index.js"),p=e(require("../../../base/store/index.js")),_=require("../../../base/store/constants.js"),m=require("../../../msc-components/biz-component/biz-product-cell/cell-price-new/handle-cell-price.js"),h=e(require("../../../msc-components/drug-component/base/gesture-modal/behaviors/gesture-modal-behavior.js")),g=require("../../../msc-components/biz-component/medication-combination-row/wrap-with-lx.js"),f=require("../../../utils/rpx2px.js"),v=require("../../../constants/msc-page-type.js"),b=require("../../../msc-components/biz-component/cart/cart-manager/index.js"),x=e(require("../../../base/page.js")),P=require("../../../utils/time-tool.js"),C=e(require("../../../base/lx/lx.js")),E=e(require("../../../api/index.js")),I=require("./model/type.js"),q=require("./model/page-config.js"),w=require("./service/handle-request-params.js"),S=require("./service/handle-config.js"),A=require("../../../msc-components/biz-component/cart/cart-ui/constant/bussiness-constants.js"),k=d.default.systemInfo,T=k.screenHeight,N=k.screenWidth,j=k.statusBarHeight,B=E.default.CART_INFO_GQL,L={pageName:v.PAGE_TYPE.MED_COMBINATION,mapPoiIdToCart:function(e){return{poi_id:e.wm_poi_id,poi_id_str:e.poi_id_str}},getCid:function(e){var i,a=(e||{}).pageSource,t=void 0===a?0:a;return this.configMap=(0,q.getConfig)(t)||{},null===(i=this.configMap.lxConfig)||void 0===i?void 0:i.cid},behaviors:[s.default,u.DrugImEntranceBehavior,h.default],data:{loading:!0,width:N,containerHeight:T,pageConfig:null,isFirstEnterPage:!0,scrollViewHeight:600,isPriceUpdateGroup:!1,statusBarHeight:j,expand:!0,haveNextPage:!1,showImEntrance:!1,buttonText:"免费咨询",medCombinationParams:{},list:[],pageIndex:1,spuForIm:{},imEntranceLxParams:{},poiInfo:{},lxCommonLab:{},NAV_STYLE:I.NAV_STYLE,NAV_HEIGHT:88,navConfig:{},headerConfig:{},background:"",paddingTop:(0,f.rpxToPx)(88)+j,PAGE_SOURCE:q.PAGE_SOURCE,pageName:"",subTitleKey:""},onLoad:function(e){var i=this;return n(t().mark((function a(){var n,r,o,s,c,d,u,l;return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.pageSource,o=void 0===r?0:r,s=(0,q.getPageSourceName)(o),i.cid=null===(n=i.configMap.lxConfig)||void 0===n?void 0:n.cid,i.setData({pageConfig:{cid:i.cid,pageSource:A.PAGE_SOURCE[i.configMap.pageSourceKey]},pageName:s,loading:!0,subTitleKey:i.configMap.subTitleKey}),i.init(e),c=e.poi_id_str,d=e.sku_id,u=e.stid,l=e.spu_id,i.judasPV({poi_id:c,page_sku_id:d,stid:u,spu_id:l,sku_id:d}),i.handleScrollTolower=(0,P.debounceImmediate)(i.handleScrollTolower,500);case 8:case"end":return a.stop()}}),a)})))()},onShow:function(){this.data.isFirstEnterPage||this.judasPV(this.data.lxCommonLab)},judasPV:function(e){C.default.manual_pv({c_id:this.cid,val_lab:e})},onGoBack:function(){var e,i=this.data.lxCommonLab,a=i.poi_id,t=i.stid,n=i.page_sku_id;C.default.event({cid:this.cid,val_lab:{poi_id:a,stid:t,page_sku_id:n},val_bid:null===(e=this.configMap.lxConfig)||void 0===e?void 0:e.goBackClickBid,event_type:"click"})},init:function(e){var i=this;return n(t().mark((function a(){var n,s,d,u,p,_,m,h,g,f,v,x,P,C,I,A,k,T,N,j,L,y,M,O,R,D,G,V,U,H,z,F;return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.wm_poi_id,s=e.poi_id_str,d=e.spu_id,u=e.sku_id,p=e.spu_name,_=e.spu_picture,m=e.upc_code,h=e.is_prescription,g=e.expand_delivery,f=e.pageSource,a.prev=1,a.next=4,B({wm_poi_id:n,poi_id_str:s,page_source:990,planKey:"cart-info-data",expand_delivery:g});case 4:return I=a.sent,A=(null==I?void 0:I.data)||{},k=A.cart_info,T=A.shopping_cart,N=k.poi||{},g&&(N.expand_delivery=g),b.ShoppingCart.initShoppingCart(N,T),b.Model.setCartCacheData(r.expandDelivery,g),j={id:null==N?void 0:N.id,poi_id_str:null==N?void 0:N.poi_id_str,status:null==N?void 0:N.status},L=(0,w.generateCurrentPageRequestParams)(f,e),i.setAdInfoToRequestParams(L.requestParams),i.defaultRequestInfo=L,a.next=16,E.default[L.apiUrl](L.requestParams);case 16:y=a.sent,M=y.data||{},O={poi_id:(0,c.default)(N.id,N.poi_id_str),stid:null===(v=M.api_response_extra_info)||void 0===v?void 0:v.api_stids,trace_id:M.trace_id,page_sku_id:u,spu_id:d,sku_id:u,button_module_type:2},R=(0,S.getHeaderConfig)(f,M||{},O),D=(0,S.getNavConfig)(e),G=i.data.pageName===q.PAGE_SOURCE.ADULT_MATCH?M.background_pic:i.configMap.background,V=i.data.pageName===q.PAGE_SOURCE.COMBINATION?M.compliance_text:null,U=i.getImEntranceLxParams(O),null===(x=M.match_purchase_list)||void 0===x||x.forEach((function(e){i.assemble825PriceInfo(null==e?void 0:e.spus)})),H=M.match_purchase_list||[],z=!(null===(P=M.price_opt_ab)||void 0===P||!P.price_update_group),b.Model.setCartPageCacheData(o.isPriceOpt825,null===(C=M.experiment)||void 0===C?void 0:C.price_opt_825),F={id:Number(d),name:p,picture:_,skus:[{upccode:m}],is_prescription:"true"===h},i.setProductLxParams(H,j,O,z,e.title),i.setData({loading:!1,haveNextPage:M.have_next_page,showImEntrance:M.show_im_entrance,imEntranceScheme:M.im_entrance_scheme,buttonText:M.im_entrance_text,complianceText:V,medCombinationParams:L,list:H,spuForIm:F,poiInfo:j,imEntranceLxParams:U,lxCommonLab:O,isFirstEnterPage:!1,isPriceUpdateGroup:z,headerConfig:R,navConfig:D,background:G},(function(){i.getScrollViewHeight()})),M.trace_id||(0,l.loganWrite)({prefix:"medication-combination",info:{type:"no_trace_id_behavior",params:O}}),a.next=37;break;case 34:a.prev=34,a.t0=a.catch(1),i.handleRequestError(a.t0);case 37:case"end":return a.stop()}}),a,null,[[1,34]])})))()},setAdInfoToRequestParams:function(e){var i=p.default.getCache(_.GLOBAL_DATA_KEY.medication_combination_cache);if(i){var a=null==i?void 0:i.select_match_purchase_spu_map_with_ad_info;if(a)try{e.select_match_purchase_spu_map_with_ad_info=JSON.stringify(a)}catch(i){e.select_match_purchase_spu_map_with_ad_info=""}p.default.clearCache(_.GLOBAL_DATA_KEY.medication_combination_cache)}},getImEntranceLxParams:function(e){var i,a=e.poi_id,t=e.stid,n=e.trace_id,r=e.sku_id,o=e.spu_id,s=(null===(i=this.configMap.lxConfig)||void 0===i?void 0:i.imEntrance)||{},c={poi_id:a,stid:t,trace_id:n,sku_id:r,spu_id:o};return{view:{bid:s.viewBid,lab:c},click:{bid:s.clickBid,lab:c}}},handleScroll:function(e){var i=(null==e?void 0:e.detail).scrollTop,a=this.data,t=a.navConfig,n=a.expand,r=i>30,o=r?"rgba(255, 255, 255, 1)":"rgba(255, 255, 255, 0)",s={};(null==t?void 0:t.navBgValue)!==o&&(s["navConfig.navBgValue"]=o),((null==t?void 0:t.navBgStyle)===I.NAV_STYLE.NORMAL&&n&&r||(null==t?void 0:t.navBgStyle)===I.NAV_STYLE.NORMAL&&!n&&i<30)&&(s.expand=!n),Object.keys(s).length>0&&this.setData(s)},handleScrollTolower:function(){var e=this;return n(t().mark((function i(){var n,r,o,s,c,d,u,l,p,_,m,h,g;return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!e.data.haveNextPage){i.next=13;break}return i.prev=1,r=e.data.pageIndex,i.next=5,e.loadMore(r);case 5:o=i.sent,(null==(s=o.data)||null===(n=s.match_purchase_list)||void 0===n?void 0:n.length)>0?(p=e.data.list,null===(c=s.match_purchase_list)||void 0===c||c.forEach((function(i){e.assemble825PriceInfo(null==i?void 0:i.spus)})),_=e.data,m=_.poiInfo,h=_.lxCommonLab,g=_.isPriceUpdateGroup,e.setProductLxParams(s.match_purchase_list,m,h,g,null===(d=e.data.navConfig)||void 0===d||null===(u=d.navTabList)||void 0===u||null===(l=u[0])||void 0===l?void 0:l.tabName),e.setData({list:[].concat(a(p),a(s.match_purchase_list)),haveNextPage:s.have_next_page,showImEntrance:s.show_im_entrance,pageIndex:r+1})):e.setData({haveNextPage:!1,showImEntrance:null==s?void 0:s.show_im_entrance}),i.next=13;break;case 10:i.prev=10,i.t0=i.catch(1),e.errorToast({code:(null===i.t0||void 0===i.t0?void 0:i.t0.code)||-9999,message:(null===i.t0||void 0===i.t0?void 0:i.t0.msg)||"出错了，请稍后重试"});case 13:case"end":return i.stop()}}),i,null,[[1,10]])})))()},loadMore:function(e){var a=this;return n(t().mark((function n(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,E.default[a.defaultRequestInfo.apiUrl](i(i({},a.defaultRequestInfo.requestParams),{},{page_index:e}));case 2:return r=t.sent,t.abrupt("return",r);case 4:case"end":return t.stop()}}),n)})))()},handleRequestError:function(e){this.setData({errorView:{code:(null==e?void 0:e.code)||-9999,message:(null==e?void 0:e.msg)||"出错了，请稍后重试"},loading:!1})},getScrollViewHeight:function(){var e=this;this.createSelectorQuery(this).select("#match-purchase-list").boundingClientRect((function(i){if(i){var a=i.top;e.setData({scrollViewHeight:T-a})}})).exec()},goToIm:function(){this.data.imEntranceScheme?this.openLink(this.data.imEntranceScheme):this.requestForSchemeAndJump(this.data.poiInfo.id,this.data.poiInfo.poi_id_str,u.DrugImPageSource.PAGE_SOURCE_MED_COMBINATION_PAGE,this.data.spuForIm)},assemble825PriceInfo:function(e){null==e||e.forEach((function(e){null!=e&&e.unique_price&&(e.uniquePriceInfo825=(0,m.handleNewPriceInfo)(e.unique_price,{fontSize:28}))}))},onBeforeUnload:function(){},setProductLxParams:function(){var e,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>2?arguments[2]:void 0,t=arguments.length>3?arguments[3]:void 0,n=arguments.length>4?arguments[4]:void 0,r=(null===(e=this.configMap.lxConfig)||void 0===e?void 0:e.productItem)||{};i.forEach((function(e,i){((null==e?void 0:e.spus)||[]).forEach((function(o,s){(0,g.lxHandleCellProductInfo)({productInfo:o,matchPurchaseItem:e,baseLab:a,index:s,cellMvBid:r.viewBid||"",cellMcBid:r.clickBid||"",addCartMcBid:r.addClickBid||"",rowIndex:i,tabName:n,isPriceUpdateGroup:t,uniqueKey:String(o.id)})})),(0,g.setAddCartWithBatchLxParams)({matchPurchaseItem:e,baseLab:a,rowIndex:i,mvBid:r.matchAddViewBid||"",mcBid:r.matchAddClickBid||""})}))}};b.CartContainer.withCartPage(L,v.PAGE_TYPE.MED_COMBINATION,x.default);
},{isPage:true,isComponent:true,currentFile:'sub_medicine_pages/medicine/pages/msc/medication-combination/index.js'});require("sub_medicine_pages/medicine/pages/msc/medication-combination/index.js");