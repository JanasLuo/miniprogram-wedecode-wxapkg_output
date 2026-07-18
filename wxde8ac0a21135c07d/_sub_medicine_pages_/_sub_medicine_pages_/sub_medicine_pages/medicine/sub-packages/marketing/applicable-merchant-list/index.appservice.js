$gwx63_XC_192=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_192 || [];
function gz$gwx63_XC_192_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'applicable-merchant-list-page product-set'])
Z([a,[3,'height:'],[[7],[3,'containerHeight']],[3,'px']])
Z([1,true])
Z([3,'flex-shrink: 0'])
Z([[7],[3,'title']])
Z([[2,'>'],[[6],[[7],[3,'poiList']],[3,'length']],[1,0]])
Z([3,'list-container'])
Z([[7],[3,'tabExpand']])
Z([[7],[3,'address']])
Z([3,'handleTabChoose'])
Z([3,'handleTabCollapse'])
Z([[7],[3,'isHMEnv']])
Z([[7],[3,'poiList']])
Z([[7],[3,'selectedTabPoiInfo']])
Z(z[9])
Z([3,'handleTabExpand'])
Z(z[11])
Z([[7],[3,'lxPoiTabExpandArrowFields']])
Z(z[12])
Z([[7],[3,'selectedTabIndex']])
Z(z[13])
Z([3,'handleScroll'])
Z([3,'product-set-list'])
Z(z[22])
Z([[7],[3,'scrollTop']])
Z([1,false])
Z([3,'true'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'px;']])
Z([[7],[3,'couponInfo']])
Z(z[9])
Z(z[15])
Z(z[11])
Z(z[17])
Z(z[12])
Z(z[19])
Z(z[13])
Z([3,'product-set-container'])
Z([a,[3,'padding-bottom: '],[[2,'?:'],[[7],[3,'isiOS']],[1,88],[1,58]],z[27][3]])
Z([[2,'!=='],[[6],[[7],[3,'productList']],[3,'length']],[1,0]])
Z([1,16])
Z([[7],[3,'currentPoiInfo']])
Z([[7],[3,'productList']])
Z([[2,'==='],[[6],[[7],[3,'productList']],[3,'length']],[1,0]])
Z([3,'no-products-empty-view'])
Z([[7],[3,'noProductEmptyView']])
Z([a,[3,'height: '],[[2,'-'],[[7],[3,'containerHeight']],[[7],[3,'poiTabTopHeight']]],z[27][3]])
Z(z[38])
Z([[7],[3,'loadingState']])
Z([3,'cart'])
Z([[7],[3,'pageConfig']])
Z([[2,'==='],[[6],[[7],[3,'poiList']],[3,'length']],[1,0]])
Z([3,'no-poi-empty-view'])
Z([[7],[3,'noPoiEmptyView']])
Z([[7],[3,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_192_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_192=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_192=true;
var x=['./sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml','../../../msc-components/component/base-view/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_192_1()
var hI7B=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oJ7B=e_[x[0]].j
var aN7B=_mz(z,'navigation-bar',['barShardowHidden',2,'style',1,'title',2],[],e,s,gg)
_(hI7B,aN7B)
var cK7B=_v()
_(hI7B,cK7B)
if(_oz(z,5,e,s,gg)){cK7B.wxVkey=1
var tO7B=_n('view')
_rz(z,tO7B,'class',6,e,s,gg)
var eP7B=_v()
_(tO7B,eP7B)
if(_oz(z,7,e,s,gg)){eP7B.wxVkey=1
var bQ7B=_mz(z,'poi-tab-expand',['address',8,'bind:handleTabChoose',1,'bind:handleTabCollapse',2,'isHMEnv',3,'poiList',4,'selectedTabPoiInfo',5],[],e,s,gg)
_(eP7B,bQ7B)
}
var oR7B=_mz(z,'poi-tab',['bind:handleTabChoose',14,'bind:handleTabExpand',1,'isHMEnv',2,'lxPoiTabExpandArrowFields',3,'poiList',4,'selectedTabIndex',5,'selectedTabPoiInfo',6],[],e,s,gg)
_(tO7B,oR7B)
var xS7B=_mz(z,'scroll-view',['bindscroll',21,'class',1,'id',2,'scrollTop',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var oT7B=_n('coupon-show')
_rz(z,oT7B,'couponInfo',28,e,s,gg)
_(xS7B,oT7B)
var fU7B=_mz(z,'poi-tab',['bind:handleTabChoose',29,'bind:handleTabExpand',1,'isHMEnv',2,'lxPoiTabExpandArrowFields',3,'poiList',4,'selectedTabIndex',5,'selectedTabPoiInfo',6],[],e,s,gg)
_(xS7B,fU7B)
var cV7B=_mz(z,'view',['class',36,'style',1],[],e,s,gg)
var hW7B=_v()
_(cV7B,hW7B)
if(_oz(z,38,e,s,gg)){hW7B.wxVkey=1
var oZ7B=_mz(z,'waterfalls-flow-view',['dividerWidth',39,'poiInfo',1,'productList',2],[],e,s,gg)
_(hW7B,oZ7B)
}
var oX7B=_v()
_(cV7B,oX7B)
if(_oz(z,42,e,s,gg)){oX7B.wxVkey=1
var l17B=_mz(z,'empty-view',['class',43,'emptyView',1,'style',2],[],e,s,gg)
_(oX7B,l17B)
}
var cY7B=_v()
_(cV7B,cY7B)
if(_oz(z,46,e,s,gg)){cY7B.wxVkey=1
var a27B=_n('load-more-view')
_rz(z,a27B,'state',47,e,s,gg)
_(cY7B,a27B)
}
hW7B.wxXCkey=1
hW7B.wxXCkey=3
oX7B.wxXCkey=1
oX7B.wxXCkey=3
cY7B.wxXCkey=1
cY7B.wxXCkey=3
_(xS7B,cV7B)
_(tO7B,xS7B)
var t37B=_mz(z,'cart-ui',['id',48,'pageConfig',1],[],e,s,gg)
_(tO7B,t37B)
eP7B.wxXCkey=1
eP7B.wxXCkey=3
_(cK7B,tO7B)
}
var oL7B=_v()
_(hI7B,oL7B)
if(_oz(z,50,e,s,gg)){oL7B.wxVkey=1
var e47B=_mz(z,'empty-view',['class',51,'emptyView',1],[],e,s,gg)
_(oL7B,e47B)
}
var lM7B=_v()
_(hI7B,lM7B)
if(_oz(z,53,e,s,gg)){lM7B.wxVkey=1
var b57B=_n('loading-view')
_(lM7B,b57B)
}
_ic(x[1],e_,x[0],e,s,hI7B,gg);
cK7B.wxXCkey=1
cK7B.wxXCkey=3
oL7B.wxXCkey=1
oL7B.wxXCkey=3
lM7B.wxXCkey=1
lM7B.wxXCkey=3
oJ7B.pop()
_(r,hI7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_192";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_192();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml'] = [$gwx63_XC_192, './sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml'] = $gwx63_XC_192( './sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.js";define("sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2");require("../../../../../@babel/runtime/helpers/Arrayincludes");var a=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../app.js");var i=e(require("../../../base/system-info.js")),o=require("../../../msc-components/biz-component/cart/cart-ui/constant/bussiness-constants.js"),s=require("../../../msc-components/biz-component/cart/cart-manager/index.js"),c=e(require("../../../base/page.js")),u=e(require("../../../api/index.js")),d=e(require("../../../base/context/index.js")),l=require("../../../constants/msc-page-type.js"),p=require("../../../msc-components/biz-component/load-more-view/utils/index.js"),h=e(require("../../../bridge/msc-bridge/index.js")),f=e(require("../../../msc-components/biz-component/activity-product-cell/behaviors/format-model-to-data.js")),m=e(require("../../../msc-components/biz-component/biz-product-cell/sku-compatible-graphql.js")),v=require("../../../base/logan/index.js"),b=e(require("../../../base/provisional/storm-horn-ab.js")),g=require("../../../msc-components/biz-component/cart/cart-manager/constant/page-cache-key.js"),_=e(require("./behaviors/handle-lx-event.js")),x=require("./utils/judas-constants.js"),P=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0}),L=u.default.APPLICABLE_POI_LIST,C=u.default.APPLICABLE_PRODUCT_LIST,T=u.default.APPLICABLE_POI_LIST_GQL,w=u.default.APPLICABLE_PRODUCT_LIST_GAL,I=i.default.screenHeight,S=i.default.screenWidth,A=h.default.wmapi,q=A.getWMPoiAddress,E=A.refreshLocation,D="applicable-merchant-list",y="90",R="91",j="92",k={pageName:l.PAGE_TYPE.APPLICABLE_MERCHANT_LIST,cid:x.CID,lazyCartInit:!0,behaviors:[f.default,_.default],data:{title:"适用商家",noProductEmptyView:{desc:"代金券可用商品被抢光了"},noPoiEmptyView:{desc:"当前没有可配送商家"},loading:!0,loadingState:p.LoadingStatus.noMoreState,itemWidth:(S-30)/2,width:S,constraintWidth:(S-30)/2-20,containerHeight:I,poiTabTopHeight:0,isCellingTop:!1,pageConfig:{cid:x.CID,pageSource:o.PAGE_SOURCE.APPLICABLE_MERCHANT_LIST},couponInfo:{},address:"",poiList:[],productList:[],tabExpand:!1,currentPoiInfo:{},selectedTabPoiInfo:{},selectedTabIndex:0,isiOS:d.default.isiOS,isFirstInit:!0,lxPoiTabExpandArrowFields:{},isHMEnv:!1},defaultRequestParam:{},isCanUseApiStorm:!1,onLoad:function(e){var t=this;return r(n().mark((function a(){var r,i;return n().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return t.defaultRequestParam=e,a.prev=1,a.next=4,(0,b.default)();case 4:r=a.sent,t.isCanUseApiStorm=r,a.next=11;break;case 8:a.prev=8,a.t0=a.catch(1),console.warn(a.t0);case 11:return a.prev=11,a.next=14,t.init(e);case 14:a.next=21;break;case 16:a.prev=16,a.t1=a.catch(11),t.handleRequestError("b",y),i={type:"".concat(D,"-fetch-data-error"),error:{code:y,msg:"初始化券适用商家信息失败"}},(0,v.loganWrite)({prefix:D,info:i});case 21:return a.prev=21,t.setData({loading:!1,hudloading:!1}),a.finish(21);case 24:case"end":return a.stop()}}),a,null,[[1,8],[11,16,21,24]])})))()},onShow:function(){this.data.isFirstInit?this.setData({isFirstInit:!1}):(this._sendPV(this.data.couponInfo),this.handleRefreshList())},init:function(e){var t=this;return r(n().mark((function r(){var i,o,s,c,u,d,l,p,h,f,v;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,t.getPoiList(e);case 2:return i=n.sent,o=i.poiList,s=i.originalProductList,n.next=7,t.caculatePoiTabTopHeight();case 7:if(!(o&&o.length>0)){n.next=25;break}return c=a(o||[],1),u=c[0],d=(u||{}).poi_id_str,l=e.extra,t.extra=l,n.next=14,t.$$unsafeCreateShoppingCart({poi_id_str:d,extra:l});case 14:return p=n.sent,h=a(p,1),f=h[0],t.isPriceUpdateGroup=!(null!=="wx.mt"&&"wx.mt".includes("wx.")),v=t.formatSkuList((0,m.default)(s),f),t.setGlobalShopCardFrom(),t.setData({isHMEnv:!1,productList:v,loading:!1,currentPoiInfo:f}),n.next=23,t.getLocationInfo();case 23:n.next=26;break;case 25:t.setData({loading:!1});case 26:case"end":return n.stop()}}),r)})))()},setGlobalShopCardFrom:function(){var e=this.defaultRequestParam,t="true"===(null==e?void 0:e.global_shop_cart_from);t&&(console.log("[ globalShopCartFrom ] >",t,e),s.Model.setCartPageCacheData(g.GLOBAL_SHOP_CART_FROM,t))},getPoiList:function(e){var a=this;return r(n().mark((function r(){var i,o,s,c,u,d,l,p,h,f,m,v,b,g,_,x,P;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s={},c=[],u=[],d={activity_id:null==e?void 0:e.activity_id,coupon_view_id:null==e?void 0:e.coupon_view_id,page_source:null!==(i=null==e?void 0:e.page_source)&&void 0!==i?i:0,biz_type:null!==(o=null==e?void 0:e.biz_type)&&void 0!==o?o:0},l="true"===(null==e?void 0:e.global_shop_cart_from),p=null==e?void 0:e.poi_id_str,l&&p&&Object.assign(d,{poi_id_str:p}),h=!a.isCanUseApiStorm&&"wx.mt".includes("wx.")?"msc":"drug",n.next=10,(a.isCanUseApiStorm?T:L)(d,h);case 10:if(n.t0=n.sent,n.t0){n.next=13;break}n.t0={};case 13:return f=n.t0,(m=f.data)?(v=m.coupon_for_use,b=m.poi_and_spus_list,v&&(s=v),b&&(c=(c=b.map((function(e){return null==e?void 0:e.poi_info}))).map((function(e,n){return t(t({},e),{},{lxFileds:a._lxHandlePoiTabItem(e,n,s)})})),u=null!==(g=null==b||null===(_=b[0])||void 0===_?void 0:_.spus)&&void 0!==g?g:[]),x=c[0],P=a._lxHandlePoiTabExpandArrow(s),a._sendPV(s),a.setData({couponInfo:s,poiList:c,selectedTabPoiInfo:x,lxPoiTabExpandArrowFields:P})):a.setData({loading:!1}),n.abrupt("return",{poiList:c,originalProductList:u});case 17:case"end":return n.stop()}}),r)})))()},getProductList:function(e){var t=this;return r(n().mark((function a(){var r,i,o,s,c,u,d,l,p,h,f;return n().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return o=(e||{}).poi_id_str,s=t.defaultRequestParam,c={activity_id:null==s?void 0:s.activity_id,coupon_view_id:null==s?void 0:s.coupon_view_id,page_source:null!==(r=null==s?void 0:s.page_source)&&void 0!==r?r:0,biz_type:null!==(i=null==s?void 0:s.biz_type)&&void 0!==i?i:0,poi_id_str:o},u=!t.isCanUseApiStorm&&"wx.mt".includes("wx.")?"msc":"drug",a.next=6,(t.isCanUseApiStorm?w:C)(c,u);case 6:if(a.t0=a.sent,a.t0){a.next=9;break}a.t0={};case 9:d=a.t0,l=d.data,p=[],l&&null!=l&&l.poi_and_spus&&(f=null==l||null===(h=l.poi_and_spus)||void 0===h?void 0:h.spus,p=t.formatSkuList((0,m.default)(f),e)),t.setData({productList:p});case 14:case"end":return a.stop()}}),a)})))()},caculatePoiTabTopHeight:function(){var e=this;return r(n().mark((function t(){var a,r;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getElementRectTop("#product-set-list");case 2:return a=t.sent,t.next=5,e.getElementRectTop("#poi-tabs");case 5:r=t.sent,e.setData({poiTabTopHeight:r-a});case 7:case"end":return t.stop()}}),t)})))()},getElementRectTop:function(e){var t=this;return new Promise((function(a){var n=t.createSelectorQuery();n&&n.select(e).boundingClientRect((function(e){e&&a((null==e?void 0:e.top)||0),a(0)})).exec()}))},getLocationInfo:function(){var e=this;return r(n().mark((function t(){var a,r,i,o,s;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,q("");case 3:if(a=t.sent,0!==((r=a.address)||"").length){t.next=13;break}return t.next=8,E({_mt:{sceneToken:"dj-abb68f78a3e7e362"}});case 8:i=t.sent,o=i.addressName,e.setData({address:o}),t.next=14;break;case 13:e.setData({address:r});case 14:t.next=20;break;case 16:t.prev=16,t.t0=t.catch(0),s={type:"".concat(D,"-get-location-error"),error:{code:R,msg:"获取定位失败"}},(0,v.loganWrite)({prefix:D,info:s});case 20:case"end":return t.stop()}}),t,null,[[0,16]])})))()},handleScroll:function(e){var t=e.detail.scrollTop,a=this.data.poiTabTopHeight<=t;this.data.isCellingTop!==a&&this.setData({isCellingTop:a})},handleCartChange:function(){var e,t,a=null===(e=s.Model.getCartModel())||void 0===e||null===(t=e.productList)||void 0===t?void 0:t.length,n=this.data.productList;this.setData({productList:n.map((function(e){return e.hasCount=a>0,e}))})},handleRequestError:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"b",t=arguments.length>1?arguments[1]:void 0;P.showToast({title:"出错啦~稍后再试试吧",icon:"none",duration:2e3}),this.errorView({message:"出错了，请稍后重试",code:t},e),this.setData({hudloading:!1})},handleTabExpand:function(){this.setData({tabExpand:!0})},handleTabCollapse:function(){this.setData({tabExpand:!1})},handleTabChoose:function(e){var t=e.detail,a=t.poiInfo,n=t.index;a&&n!==this.data.selectedTabIndex&&(this.setData({selectedTabPoiInfo:a,selectedTabIndex:n,productList:[]}),this.handleChangePoiStore(n))},handleChangePoiStore:function(e){var t=this;return r(n().mark((function r(){var i,o,s,c,u,d,l;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=t.data.poiList[e],o=(i||{}).poi_id_str,s={poi_id_str:o,extra:t.extra},t.setData({hudloading:!0}),n.prev=4,n.next=7,t.$$unsafeCreateShoppingCart(s);case 7:return c=n.sent,u=a(c,1),d=u[0],t.setGlobalShopCardFrom(),t.setData({currentPoiInfo:d}),n.next=14,t.getProductList(d);case 14:n.next=21;break;case 16:n.prev=16,n.t0=n.catch(4),t.handleRequestError("b",j),l={type:"".concat(D,"-switch-poi-error"),error:{code:j,msg:"切换商家导致获取购物车或者获取商品信息失败"}},(0,v.loganWrite)({prefix:D,info:l});case 21:return n.prev=21,t.setData({hudloading:!1}),n.finish(21);case 24:case"end":return n.stop()}}),r,null,[[4,16,21,24]])})))()},handleRefreshList:function(){this.handleChangePoiStore(this.data.selectedTabIndex)}};s.CartContainer.withCartPage(k,l.PAGE_TYPE.APPLICABLE_MERCHANT_LIST,c.default);
},{isPage:true,isComponent:true,currentFile:'sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.js'});require("sub_medicine_pages/medicine/sub-packages/marketing/applicable-merchant-list/index.js");