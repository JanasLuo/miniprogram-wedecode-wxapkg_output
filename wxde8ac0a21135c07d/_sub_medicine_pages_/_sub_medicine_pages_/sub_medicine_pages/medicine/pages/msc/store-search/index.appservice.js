$gwx63_XC_178=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_178 || [];
function gz$gwx63_XC_178_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_178_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_178_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_178_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'store-search-page'])
Z([[7],[3,'keyword']])
Z([3,'searchInputWordChange'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'errorView']],[[6],[[7],[3,'errorView']],[3,'code']]],[[6],[[7],[3,'errorView']],[3,'message']]])
Z([[7],[3,'placeHolderText']])
Z([[7],[3,'poiInfo']])
Z([[2,'!'],[[7],[3,'keyword']]])
Z([1,true])
Z(z[7])
Z([3,'height: 100%; display: flex; flex-direction: column;'])
Z([[2,'>'],[[6],[[7],[3,'historyKw']],[3,'length']],[1,0]])
Z([3,'onHistorySearchClear'])
Z(z[2])
Z([[6],[[7],[3,'pageConfig']],[3,'cid']])
Z([[7],[3,'historyKw']])
Z([3,'store-search'])
Z(z[5])
Z([3,'width: 100%'])
Z([1,0])
Z([[2,'>'],[[6],[[7],[3,'hotWords']],[3,'length']],[1,0]])
Z(z[2])
Z([[7],[3,'hotWords']])
Z(z[15])
Z(z[5])
Z(z[17])
Z([1,1])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'keyword']],[[7],[3,'renderList']]],[[2,'>'],[[6],[[7],[3,'renderList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'searchErrorView']]]])
Z([3,'width: 100%; display: flex; flex-direction: column;'])
Z([[2,'&&'],[[7],[3,'sortTypes']],[[6],[[7],[3,'sortTypes']],[3,'length']]])
Z([3,'clickSortSearch'])
Z([[7],[3,'commonReportParams']])
Z([[7],[3,'sortType']])
Z([[7],[3,'sortTypes']])
Z([[2,'&&'],[[7],[3,'filterTypes']],[[6],[[7],[3,'filterTypes']],[3,'length']]])
Z([3,'clickFilterSearch'])
Z(z[30])
Z([[7],[3,'filterTypes']])
Z([[7],[3,'searchTime']])
Z([3,'width: 100%; overflow: hidden;'])
Z([3,'loadMoreSearch'])
Z([3,'recordSearchListRenderStatus'])
Z([[7],[3,'containerHeight']])
Z([3,'search-list'])
Z([[7],[3,'renderList']])
Z([[2,'&&'],[[7],[3,'keyword']],[[7],[3,'otherStoreRecommendParam']]])
Z([[7],[3,'otherStoreRecommendParam']])
Z([3,'height: 100%'])
Z([[2,'&&'],[[7],[3,'keyword']],[[7],[3,'noResultInfo']]])
Z([[7],[3,'noResultInfo']])
Z([[7],[3,'loading']])
Z([[7],[3,'searchErrorView']])
Z([3,'reSearch'])
Z([3,'search-error-view'])
Z(z[50])
Z([1,false])
Z(z[54])
Z(z[7])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'renderList']],[[6],[[7],[3,'renderList']],[3,'length']]],[[7],[3,'otherStoreRecommendParam']]],[1,''],[1,'no-cart-height']])
Z([[2,'!'],[[2,'||'],[[2,'&&'],[[7],[3,'renderList']],[[6],[[7],[3,'renderList']],[3,'length']]],[[7],[3,'otherStoreRecommendParam']]]])
Z([3,'cart'])
Z([[7],[3,'pageConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_178_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_178_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_178=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_178=true;
var x=['./sub_medicine_pages/medicine/pages/msc/store-search/index.wxml','../../../msc-components/component/base-view/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_178_1()
var lI4B=_n('view')
_rz(z,lI4B,'class',0,e,s,gg)
var aJ4B=e_[x[0]].j
var fQ4B=_mz(z,'search-bar',['autoSearchKeyWord',1,'bind:searchInputWordChange',1,'isPageError',2,'placeHolderText',3,'poiInfo',4],[],e,s,gg)
_(lI4B,fQ4B)
var tK4B=_v()
_(lI4B,tK4B)
if(_oz(z,6,e,s,gg)){tK4B.wxVkey=1
var cR4B=_mz(z,'scroll-view',['enhanced',7,'scrollY',1,'style',2],[],e,s,gg)
var hS4B=_v()
_(cR4B,hS4B)
if(_oz(z,10,e,s,gg)){hS4B.wxVkey=1
var cU4B=_mz(z,'keywords-list-view',['bind:onClearClick',11,'bind:onKeywordsClick',1,'cid',2,'keywordsList',3,'pageName',4,'poiInfo',5,'style',6,'type',7],[],e,s,gg)
_(hS4B,cU4B)
}
var oT4B=_v()
_(cR4B,oT4B)
if(_oz(z,19,e,s,gg)){oT4B.wxVkey=1
var oV4B=_mz(z,'keywords-list-view',['bind:onKeywordsClick',20,'keywordsList',1,'pageName',2,'poiInfo',3,'style',4,'type',5],[],e,s,gg)
_(oT4B,oV4B)
}
hS4B.wxXCkey=1
hS4B.wxXCkey=3
oT4B.wxXCkey=1
oT4B.wxXCkey=3
_(tK4B,cR4B)
}
var eL4B=_v()
_(lI4B,eL4B)
if(_oz(z,26,e,s,gg)){eL4B.wxVkey=1
var lW4B=_n('view')
_rz(z,lW4B,'style',27,e,s,gg)
var aX4B=_v()
_(lW4B,aX4B)
if(_oz(z,28,e,s,gg)){aX4B.wxVkey=1
var eZ4B=_mz(z,'sort-bar',['bind:clickSortSearch',29,'commonReportParams',1,'selectedSortType',2,'sortTypes',3],[],e,s,gg)
_(aX4B,eZ4B)
}
var tY4B=_v()
_(lW4B,tY4B)
if(_oz(z,33,e,s,gg)){tY4B.wxVkey=1
var b14B=_mz(z,'sort-filter',['bind:clickFilterSearch',34,'commonReportParams',1,'filterTypes',2,'searchTime',3,'style',4],[],e,s,gg)
_(tY4B,b14B)
}
var o24B=_mz(z,'search-list',['bind:loadMoreSearch',39,'bind:recordSearchListRenderStatus',1,'containerHeight',2,'id',3,'productList',4],[],e,s,gg)
_(lW4B,o24B)
aX4B.wxXCkey=1
aX4B.wxXCkey=3
tY4B.wxXCkey=1
tY4B.wxXCkey=3
_(eL4B,lW4B)
}
var bM4B=_v()
_(lI4B,bM4B)
if(_oz(z,44,e,s,gg)){bM4B.wxVkey=1
var x34B=_mz(z,'no-result-view',['otherStoreRecommendParam',45,'style',1],[],e,s,gg)
_(bM4B,x34B)
}
var oN4B=_v()
_(lI4B,oN4B)
if(_oz(z,47,e,s,gg)){oN4B.wxVkey=1
var o44B=_n('empty-view')
_rz(z,o44B,'emptyView',48,e,s,gg)
_(oN4B,o44B)
}
var xO4B=_v()
_(lI4B,xO4B)
if(_oz(z,49,e,s,gg)){xO4B.wxVkey=1
var f54B=_n('loading-view')
_(xO4B,f54B)
}
var oP4B=_v()
_(lI4B,oP4B)
if(_oz(z,50,e,s,gg)){oP4B.wxVkey=1
var c64B=_mz(z,'error-view',['bind:reload',51,'class',1,'errorView',2,'isFullPage',3,'isShowBack',4],[],e,s,gg)
_(oP4B,c64B)
}
var h74B=_mz(z,'cart-ui',['addNeedShowSmartOrderDialog',56,'class',1,'hiddenCart',2,'id',3,'pageConfig',4],[],e,s,gg)
_(lI4B,h74B)
_ic(x[1],e_,x[0],e,s,lI4B,gg);
tK4B.wxXCkey=1
tK4B.wxXCkey=3
eL4B.wxXCkey=1
eL4B.wxXCkey=3
bM4B.wxXCkey=1
bM4B.wxXCkey=3
oN4B.wxXCkey=1
oN4B.wxXCkey=3
xO4B.wxXCkey=1
xO4B.wxXCkey=3
oP4B.wxXCkey=1
oP4B.wxXCkey=3
aJ4B.pop()
_(r,lI4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_178";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_178();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/pages/msc/store-search/index.wxml'] = [$gwx63_XC_178, './sub_medicine_pages/medicine/pages/msc/store-search/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/pages/msc/store-search/index.wxml'] = $gwx63_XC_178( './sub_medicine_pages/medicine/pages/msc/store-search/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/pages/msc/store-search/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/pages/msc/store-search/index.js";define("sub_medicine_pages/medicine/pages/msc/store-search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../@babel/runtime/helpers/defineProperty");require("../../../app.js");var s=require("../../../msc-components/biz-component/cart/cart-manager/constant/cache-key.js"),n=e(require("../../../base/commonComponent-require.js")),o=e(require("../../../base/get-official-poi-id.js")),c=require("../../../base/net/common/param.js"),u=require("../../../base/owl/owl-debounce-report.js"),l=require("../../../msc-components/biz-component/cart/cart-ui/constant/bussiness-constants.js"),d=require("../../../msc-components/biz-component/cart/cart-manager/index.js"),p=e(require("../../../base/system-info.js")),h=require("../../../msc-components/biz-component/load-more-view/utils/index.js"),_=require("../../../utils/time-tool.js"),S=require("../../../msc-components/component/rlist-component/constants/rlist-events-channal.js"),f=require("../../../base/owl/owlReportManger.js"),m=require("../../../constants/msc-page-type.js"),g=e(require("../../../base/page.js")),v=require("./service/index.js"),R=require("./utils/judas-constants.js"),y=require("./utils/generate-global-id.js"),E=require("./utils/search-history.js"),I=require("./service/generate-store-search-data.js"),x=e(require("./components/search-list/behaviors/rlist-handle-data.js")),T=require("./service/generate-global-search-data.js"),w=require("./utils/common-report-params.js"),b=require("./components/search-list/constants/rlist-events-channal.js"),D=p.default.screenHeight,L=p.default.screenWidth,C=p.default.statusBarHeight,A={pageName:m.PAGE_TYPE.STORE_SEARCH,mapPoiIdToCart:function(e){return{poi_id:e.poi_id,poi_id_str:e.poi_id_str}},mapEventIdToRlist:function(){return i(i({},S.R_LIST_OPERATION,b.R_LIST_SEARCH_OPERATION),S.R_LIST_UPDATE,b.R_LIST_SEARCH_UPDATE)},cid:R.JUDAS_CID,behaviors:[n.default,x.default],data:{loading:!1,containerWidth:L,containerHeight:700,statusBarHeight:C,pageConfig:{cid:R.JUDAS_CID,pageSource:l.PAGE_SOURCE.STORE_SEARCH},isFirstEnterPage:!0,poiInfo:{},topPoiImInfo:{},keyword:"",searchGlobalId:"",uuid:"",poiCategoryId:22,sortType:0,categoryTypeArray:[],renderList:[],hotWords:[],historyKw:[],sortTypes:[],filterTypes:[],noResultInfo:null,otherStoreRecommendParam:null,placeHolderText:"",loadMoreState:h.LoadingStatus.hiddenState,JUDAS_BID:R.JUDAS_BID,searchResultLxParams:{},searchErrorView:null},resultList:[],searchListRenderSuccess:!1,currentPageIndex:0,cacheSearchListTop:0,expandDelivery:"",onLoad:function(e){(0,f.owlSetMetric)("MEDDrugStoreSearchMSCCreateSuccess","店内搜索页创建成功"),this.init(e);var t=e.poi_id,r=e.poi_id_str;this.setData({poiInfo:{id:t,poi_id_str:r}})},handleCartChange:function(){var e=this;return a(r().mark((function t(){var a,i,s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.resultList,i=e.data.loadMoreState,s=a.map((function(t){var r=t.data;return e._handleAddCartCount(r),t})),e.resultList=s,t.next=6,(0,_.delay)(100);case 6:e.setData({renderList:e._wrapRenderList(e.resultList,i)});case 7:case"end":return t.stop()}}),t)})))()},onShow:function(){var e=this.data,t=e.poiInfo,r=e.keyword,a=e.renderList,i=e.otherStoreRecommendParam,s=e.noResultInfo,n=e.searchResultLxParams,c={poi_id:(0,o.default)(null==t?void 0:t.id,null==t?void 0:t.poi_id_str),stid:"",keyword:r,if_med_poi:0};this.lx.pv(c),this._emitRlistLxView(),r&&n&&(null!=a&&a.length||i||s)&&this.lx.view(R.JUDAS_BID.STORE_SEARCH_PAGE_SEARCH_RESULT_VIEW,n)},init:function(e){var t=this;return a(r().mark((function a(){var i,n,o,u,p,h,_,S,f,m,g,R,E,I;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.poi_id,n=e.poi_id_str,o=e.poi_search_placeholder,u=e.extra,p=e.expand_delivery,r.prev=1,t.fetchHistoryWords(),t.fetchHotWords({wm_poi_id:i,poi_id_str:n}),r.next=6,(0,c.commonParam)();case 6:return _=r.sent,r.next=9,(0,v.requestShoppingCartInfoGql)({wm_poi_id:i,poi_id_str:n,page_source:110,extra:u,expand_delivery:p});case 9:S=r.sent,f=(null==S?void 0:S.data)||{},m=f.cart_info,g=f.shopping_cart,R=m.poi||{},p&&(R.expand_delivery=p,t.expandDelivery=p),d.ShoppingCart.initShoppingCart(R,g),d.Model.setCartCacheData(s.expandDelivery,p),E=null===(h=null==g?void 0:g.is_show_im_entrance)||void 0===h||h,I={id:null==R?void 0:R.id,poi_id_str:null==R?void 0:R.poi_id_str,status:null==R?void 0:R.status,cart_type:null==g?void 0:g.cart_type,phone_list:null==R?void 0:R.phone_list,topPoiImInfo:null==R?void 0:R.top_poi_im_info,showImEntranceNav:E&&(null==R?void 0:R.top_poi_im_info)&&(null==R?void 0:R.top_poi_im_info.poi_im_entrance_status)!==l.POI_IM_ENTRANCESTATUS.POI_IM_STATUS_NOT_OPEN},t.setData({searchGlobalId:(0,y.updateGlobalId)(null==_?void 0:_.uuid),loading:!1,poiInfo:I,isFirstEnterPage:!1,uuid:null==_?void 0:_.uuid,placeHolderText:o||"搜索店内商品"}),r.next=23;break;case 20:r.prev=20,r.t0=r.catch(1),t.handleRequestError(r.t0,"errorView");case 23:case"end":return r.stop()}}),a,null,[[1,20]])})))()},fetchHotWords:function(e){var t=this;(0,v.requestHotWords)(e).then((function(e){t.setData({hotWords:e},(function(){var e=null==t?void 0:t.perfFMP;e&&e()}))})).catch((function(e){(0,u.reportWarn)({type:"requestHotWords fail",content:e.stack||e}),console.error(e)}))},searchInputWordChange:function(e){var t=this,r=e.detail.keyword;if((r||"").length<=0){var a=this.data.uuid;this.setData({searchGlobalId:(0,y.updateGlobalId)(a)})}this.currentPageIndex=0;var i=this.data,s=i.poiCategoryId,n=i.poiInfo;(0,E.storageSearchHistory)(r,(0,o.default)(n.id,n.poi_id_str),s).then((function(e){t.renderHistoryKeywords(e)})),this.setData({keyword:r,categoryTypeArray:[],pageIndex:0,sortType:0,renderList:[],otherStoreRecommendParam:null,noResultInfo:null,searchErrorView:null},(function(){t.resultList=[],t.launchStoreSearchRequest()}))},renderHistoryKeywords:function(e){this.setData({historyKw:e})},onHistorySearchClear:function(){this.setData({historyKw:[]});var e=this.data.poiCategoryId;(0,E.clearStorageSearchHistoryList)(e)},clickSortSearch:function(e){var t=this;return a(r().mark((function a(){var i;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=e.detail.selectedSortType,t.data.sortType!==i){r.next=3;break}return r.abrupt("return");case 3:return t.lxClean(R.JUDAS_BID.STORE_SEARCH_PAGE_FILTER_ITEM_VIEW),t.setData({sortType:i}),t.currentPageIndex=0,t._emitRlistToTop(),r.next=9,t.launchStoreSearchRequest();case 9:t._emitRlistLxView(),t.searchListRenderSuccess&&t.lx.view(R.JUDAS_BID.STORE_SEARCH_PAGE_SEARCH_RESULT_VIEW,t.data.searchResultLxParams),t.setData({searchTime:Date.now()});case 12:case"end":return r.stop()}}),a)})))()},clickFilterSearch:function(e){var t=this;return a(r().mark((function a(){var i,s,n,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.detail,s=i.selectedCategoryType,n=i.selected,(o=[]).push(s),t.lxClean(R.JUDAS_BID.STORE_SEARCH_PAGE_FILTER_ITEM_VIEW),t.setData({categoryTypeArray:n?[]:o}),t.currentPageIndex=0,t._emitRlistToTop(),r.next=9,t.launchStoreSearchRequest();case 9:t._emitRlistLxView(),t.searchListRenderSuccess&&t.lx.view(R.JUDAS_BID.STORE_SEARCH_PAGE_SEARCH_RESULT_VIEW,t.data.searchResultLxParams),t.setData({searchTime:Date.now()});case 12:case"end":return r.stop()}}),a)})))()},loadMoreSearch:function(){var e=this.data,r=e.loadMoreState,a=e.renderList;if(r!==h.LoadingStatus.noMoreState){this.currentPageIndex++;var s=a.length-1,n=a[s];n.data.loadMoreState=h.LoadingStatus.loadingState,this.setData(i({},"renderList[".concat(s,"]"),t({},n))),this.launchStoreSearchRequest(!0),this._emitRlistLxView()}},launchStoreSearchRequest:function(){var e=arguments,t=this;return a(r().mark((function a(){var i,s,n,c,u,l,d,p,_,S,m,g,v,y,E,x,b,D,L,C,A,P,q,H,k,j,M,G,U;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=e.length>0&&void 0!==e[0]&&e[0],n=t.data,c=n.searchGlobalId,u=n.poiInfo,l=n.keyword,d=n.categoryTypeArray,p=void 0===d?[]:d,_=n.sortType,S=void 0===_?0:_,!((l||"").length<=0)){r.next=4;break}return r.abrupt("return");case 4:return!i&&t.setData({hudloading:!0}),m=t.currentPageIndex,g=(p||[]).length>0?JSON.stringify(p):"",r.next=9,t.performStoreSearchResult(l,u,m,c,S,g);case 9:if(v=r.sent){r.next=12;break}return r.abrupt("return");case 12:return y=v.inshop_search_response_v2,E=v.exp_ab_info,x=y.has_next_page,b=(0,w.generateCommonReportParams)(v,{keyword:l,searchGlobalId:c,poiInfo:u}),D=b.poisearch_global_id,L=b.poisearch_log_id,C=b.stid,A=b.is_time_out,P={keyword:l,poisearch_global_id:D,poisearch_log_id:L,stid:C,is_time_out:A,poi_id:(0,o.default)(u.id,u.poi_id_str),has_result:(null==y||null===(s=y.product_spu_list)||void 0===s?void 0:s.length)>0?"1":"0"},r.next=19,t.performGlobalSearchResult(null==y?void 0:y.product_spu_list,null==y?void 0:y.global_search_info,i);case 19:q=r.sent,H=(0,I.generateStoreSearchListData)(y),k=(0,T.generateNoResultRecomPageData)(q,y,b),j=x?h.LoadingStatus.loadedState:h.LoadingStatus.noMoreState,t.isPriceUpdateGroup="priceupdate_group1"===(null==E?void 0:E.priceupdate),M=0===m?t.formatRlistData(H,b,t.expandDelivery):t.formatRlistData(t.resultList.concat(H),b,t.expandDelivery),t.resultList=M,G=null!=M&&M.length||null!=q&&q.length?null:{desc:(null==y?void 0:y.no_result_text)||"抱歉，没有找到相关商品，尝试其他词试试"},t.updateFilterTypes(null==y?void 0:y.filter_types,b),U=1,null!=q&&q.length?U=2:G&&(U=3),(0,f.owlSetMetric)("MEDDrugStoreSearchMSCRenderStart","店内搜索页渲染开始",{search_result_type:U}),t.setData({commonReportParams:b,sortTypes:(null==y?void 0:y.sort_types)||[],filterTypes:(null==y?void 0:y.filter_types)||[],renderList:t._wrapRenderList(t.resultList,j),otherStoreRecommendParam:k,loadMoreState:j,hudloading:!1,noResultInfo:G,searchResultLxParams:P},(function(){!i&&t._emitRlistToTop(),t.computeRlistContainerHeight(),1!==U&&t.lx.view(R.JUDAS_BID.STORE_SEARCH_PAGE_SEARCH_RESULT_VIEW,P),(0,f.owlSetMetric)("MEDDrugStoreSearchMSCRenderSuccess","店内搜索页渲染成功",{search_result_type:U})}));case 32:case"end":return r.stop()}}),a)})))()},performStoreSearchResult:function(e,t,i,s,n,o){var c=this;return a(r().mark((function a(){var u,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,(0,v.requestInShopSearchResult)(e,t.id,t.poi_id_str,i,s,n,o);case 3:if(r.t0=r.sent,r.t0){r.next=6;break}r.t0={};case 6:return u=r.t0,l=u.data,r.abrupt("return",l);case 11:r.prev=11,r.t1=r.catch(0),c.handleRequestError(r.t1,"searchErrorView");case 14:return r.abrupt("return",null);case 15:case"end":return r.stop()}}),a,null,[[0,11]])})))()},performGlobalSearchResult:function(e,t,i){var s=this;return a(r().mark((function a(){var n,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!((e||[]).length<=0)||i){r.next=17;break}if(t){r.next=3;break}return r.abrupt("return",[]);case 3:return r.prev=3,r.next=6,(0,v.requestGlobalSearchResult)(t.query,t.search_category_type,t.navigate_type,t.category_type,t.sub_category_type,t.category_text,t.search_source,t.entrance_id);case 6:if(r.t0=r.sent,r.t0){r.next=9;break}r.t0=[];case 9:return n=r.t0,o=n.moduleList,r.abrupt("return",o);case 14:r.prev=14,r.t1=r.catch(3),s.setData({hudloading:!1,noResultInfo:{desc:"抱歉，没有找到相关商品"}});case 17:return r.abrupt("return",[]);case 18:case"end":return r.stop()}}),a,null,[[3,14]])})))()},updateFilterTypes:function(e,t){(e||[]).forEach((function(e,r){var a={index:r,type:e.tag_name,codes:e.tag_id,poisearch_log_id:t.poisearch_log_id,if_med_poi:t.if_med_poi,poisearch_global_id:t.poisearch_global_id,stid:t.stid,poi_id:(0,o.default)(t.poi_id,t.poi_id_str),keyword:t.keyword};e.lxParams=a}))},recordSearchListRenderStatus:function(e){var t;"success"===(null==e||null===(t=e.detail)||void 0===t?void 0:t.searchListRenderStatus)?(this.searchListRenderSuccess=!0,this.lx.view(R.JUDAS_BID.STORE_SEARCH_PAGE_SEARCH_RESULT_VIEW,this.data.searchResultLxParams)):(this.searchListRenderSuccess=!1,(0,u.reportWarn)({type:"store-search render rlist fail",content:null==e?void 0:e.detail}))},computeRlistContainerHeight:function(){var e=this,t=this.data,r=t.keyword,a=t.renderList;r&&a&&a.length>0&&this.createSelectorQuery(this).select("#list-container").boundingClientRect((function(t){if(t){var r=t.top;if(r===e.cacheSearchListTop)return;e.cacheSearchListTop=r,e.setData({containerHeight:D-56-r+20})}})).exec()},fetchHistoryWords:function(){var e=this,t=this.data.poiCategoryId;(0,E.getSearchHistoryList)(t).then((function(t){e.renderHistoryKeywords(t)}))},reSearch:function(){var e=this.data.keyword;this.searchInputWordChange({detail:{keyword:e}})},handleRequestError:function(e,t){this.setData(i(i({},t,{code:(null==e?void 0:e.code)||-9999,message:(null==e?void 0:e.msg)||"出错了，请稍后重试"}),"hudloading",!1))}};d.CartContainer.withCartPage(A,m.PAGE_TYPE.STORE_SEARCH,g.default);
},{isPage:true,isComponent:true,currentFile:'sub_medicine_pages/medicine/pages/msc/store-search/index.js'});require("sub_medicine_pages/medicine/pages/msc/store-search/index.js");