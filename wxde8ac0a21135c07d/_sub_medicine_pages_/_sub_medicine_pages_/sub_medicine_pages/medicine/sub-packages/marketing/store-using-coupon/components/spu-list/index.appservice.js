$gwx63_XC_201=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_201 || [];
function gz$gwx63_XC_201_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_201_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_201_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_201_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scroll'])
Z([3,'handleScrolltolower'])
Z([3,'spu-list'])
Z([[7],[3,'renderList']])
Z([3,'rlist-item'])
Z([[7],[3,'domId']])
Z([1,200])
Z([a,[3,'width: 100%;max-height: '],[[7],[3,'rlistMaxHeight']]])
Z([1,10])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_201_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_201_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_201=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_201=true;
var x=['./sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_201_1()
var b39B=_mz(z,'r-list',['bindscroll',0,'bindscrolltolower',1,'class',1,'dataSource',2,'id',4,'lowerThreshold',5,'style',6,'upperThreshold',7],['wx-listItem',3],e,s,gg)
_(r,b39B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_201";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_201();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.wxml'] = [$gwx63_XC_201, './sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.wxml'] = $gwx63_XC_201( './sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.js";define("sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../../../../@babel/runtime/helpers/objectSpread2");require("../../../../../../../@babel/runtime/helpers/Arrayincludes");var n=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),r=e(require("../../../../../base/commonComponent-require.js")),o=e(require("../../../../../msc-components/biz-component/biz-product-cell/behaivors/cart-operation-import.js")),s=e(require("../../../../../msc-components/component/rlist-component/container/with-rlist-component.js")),l=require("../../../../../npm/@mtfe/r-list/src/index.js"),a=require("../../../../../msc-components/biz-component/cart/cart-ui/component/multi-standard/context.js"),d=require("../../../../../msc-components/biz-component/cart/cart-manager/index.js"),u=(require("../../../../../msc-utils/data-cache.js"),require("../../../../../msc-components/component/rlist-component/constants/rlist-events-channal.js")),c=e(require("../../../../../base/router/index.js")),m=require("../../../../../utils/time-tool.js"),p=require("../../../../../base/owl/owl-debounce-report.js"),h=require("../../constants/rlist-events-channal.js"),_=require("../../constants/index.js"),v=require("../../constants/judas.js"),I=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("medicine",{privacyMode:!0});(0,s.default)({behaviors:[o.default,r.default],properties:{renderList:{type:Array,value:[]},canSelectSkuList:{type:Array,value:[]},commonLxData:{type:Object,value:{}}},data:{rlistMaxHeight:"none",domId:_.SPU_RLIST_DOM_ID},lifetimes:{attached:function(){},ready:function(){var e=this;this.cacheExposureSet=new Set,this.handleScrolltolower=(0,m.debounceImmediate)(this.handleScrolltolower,500),this.queryListItemVisibility((function(){var i=e.firstVisibleIndex,t=void 0===i?-1:i,n=e.lastVisibleIndex,r=void 0===n?-1:n;"fail"===("number"==typeof t&&t>=0&&"number"==typeof r&&r>=0?"success":"fail")&&(0,p.reportWarn)({type:"store-search render rlist fail",content:{firstVisibleIndex:t,lastVisibleIndex:r}}),e.computeExposureProductList()}))}},methods:{scrollRlistToIndex:function(e){var i=this;I.nextTick((function(){i.rlist=(0,l.createRListContext)({owner:i,domId:_.SPU_RLIST_DOM_ID}),i.rlist.scrollToIndex(e,{})}))},handleMessage:function(e,i){var t;switch(e){case h.R_LIST_OPERATION_MAP.ADD_MULTI_STANDARD:this.lxClick(v.JUDAS_BID.PRODUCT_MULTI_STANDARD_CLICK,this.getCommonLxLab((null==i?void 0:i.item)||{})),this.handleMultiSpu(i.item);break;case h.R_LIST_OPERATION_MAP.ROUTER_GO:this.lxClick(v.JUDAS_BID.PRODUCT_CARD_CLICK,this.getCommonLxLab(i)),this.handleRouterGo(i);break;case h.R_LIST_OPERATION_MAP.ADD_OPETATION:this.lxClick(v.JUDAS_BID.PRODUCT_CARD_CART_CLICK,this.getCommonLxLab((null===(t=i.detail)||void 0===t?void 0:t.item)||{})),this.onClickAddFood(i)}},handleScrolltolower:function(){this.triggerEvent("handleScrolltolower")},scroll:function(e){var i=null==e?void 0:e.detail,t=i.firstVisibleIndex,n=i.lastVisibleIndex;this.firstVisibleIndex===t&&this.lastVisibleIndex===n||(this.firstVisibleIndex=t,this.lastVisibleIndex=n,this.onViewableItemsChanged(!0))},onViewableItemsChanged:function(e){this.computeExposureProductList(e)},computeExposureProductList:function(){var e,i,t,n,r,o,s,l,a,d,u=arguments.length>0&&void 0!==arguments[0]&&arguments[0],c=this.data.renderList,m=this.firstVisibleIndex,p=this.lastVisibleIndex,h=this.cacheExposureSet;if(u&&h&&h.has(null==c||null===(e=c[m])||void 0===e||null===(i=e.data)||void 0===i?void 0:i.id)&&(null!==(t=c[p])&&void 0!==t&&null!==(n=t.data)&&void 0!==n&&n.id&&h.has(null===(r=c[p])||void 0===r||null===(o=r.data)||void 0===o?void 0:o.id)||(null===(s=c[p])||void 0===s||null===(l=s.data)||void 0===l||!l.id)&&h.has(null===(a=c[p-1])||void 0===a||null===(d=a.data)||void 0===d?void 0:d.id)))return null;for(var _=[],I=m;I<=p;I++){var x,b=(null===(x=c[I])||void 0===x?void 0:x.data)||{};b&&b.id&&!h.has(b.id)&&(h.add(b.id),this.lxView(v.JUDAS_BID.PRODUCT_CARD_VIEW,this.getCommonLxLab(b)),_.push(I))}return _},calculateRListHeight:function(){var e=this;setTimeout((function(){Promise.all([new Promise((function(i){e.rlist=(0,l.createRListContext)({owner:e,domId:_.SPU_RLIST_DOM_ID}),e.rlist.createSelectorQuery().selectAll(e.properties.renderList.length-1,".list-item").boundingClientRect().exec((function(e){i(e)}))})),new Promise((function(i){e.createSelectorQuery().select("#".concat(_.SPU_RLIST_DOM_ID)).boundingClientRect().exec((function(e){i(e)}))}))]).then((function(i){var t,r=n(i,2),o=r[0],s=r[1];if(null!=o&&null!==(t=o[0])&&void 0!==t&&t[0]&&null!=s&&s[0]){e.rlistInitialHeight||(e.rlistInitialHeight=s[0].height);var l=o[0][0].bottom-s[0].top;l<e.rlistInitialHeight?e.setData({rlistMaxHeight:"".concat(l-1,"px")}):e.setData({rlistMaxHeight:"none"})}else e.setData({rlistMaxHeight:"none"})}))}),200)},resertExposureCatch:function(){this.cacheExposureSet&&this.cacheExposureSet.clear()},handleRouterGo:function(e){c.default.navigateTo({url:e.detail_scheme})},handleMultiSpu:function(e){var i,t,n,r,o,s=this;Array.isArray(e.skus)&&e.skus.length>0&&(e.skus=e.skus.map((function(e){var i;e&&(e.single_standard_price=e.price>0?String(e.price):"",e.member_icon=e.vip_member_pic,e.underline_price=e.underline_price>0?String(e.underline_price):"",e.$$toast=null!==(i=s.properties.canSelectSkuList)&&void 0!==i&&i.includes(e.id)?void 0:"抱歉，该规格不在该券使用范围～");return e}))),(0,a.openMultiStandard)({show:!0,params:{from:(0,a.getFromByPageSource)(null===(i=this.getCurrentPage())||void 0===i||null===(t=i.data.pageConfig)||void 0===t?void 0:t.pageSource),buyNowInfo:null,poi:{poi_id_str:null===(n=d.Model.getCartPoiInfo())||void 0===n?void 0:n.poi_id_str,id:null===(r=d.Model.getCartPoiInfo())||void 0===r?void 0:r.id},extraParams:{cid:null===(o=this.getCurrentPage())||void 0===o?void 0:o.cid,params:{}},spu:e},volleyTAG:""})},getCommonLxLab:function(e){var i,n,r;return t(t({},this.properties.commonLxData),{},{poi_id:(null==e||null===(i=e.poiInfo)||void 0===i?void 0:i.poi_id_str)||this.properties.commonLxData.poi_id||"-999",index:e.rIndex,sku_id:null===(n=e.skus)||void 0===n||null===(r=n[0])||void 0===r?void 0:r.id,spu_id:e.id})}}},i(i({},u.R_LIST_OPERATION,h.R_LIST_COUPON_OPERATION),u.R_LIST_UPDATE,h.R_LIST_COUPON_UPDATE));
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.js'});require("sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/spu-list/index.js");