$gwx23_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_42 || [];
function gz$gwx23_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-con'])
Z([3,'onFocus'])
Z([3,'onKeyInput'])
Z([3,'searchData'])
Z([3,'search'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'keyWords']]],[[2,'!'],[[7],[3,'showSearchData']]]])
Z([3,'search-keys'])
Z([[2,'&&'],[[7],[3,'keyHistory']],[[2,'>'],[[6],[[7],[3,'keyHistory']],[3,'length']],[1,0]]])
Z([[7],[3,'keyHistory']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,12]])
Z([[2,'&&'],[[7],[3,'hotWords']],[[2,'>'],[[6],[[7],[3,'hotWords']],[3,'length']],[1,0]]])
Z([[7],[3,'hotWords']])
Z(z[9])
Z([[2,'<'],[[7],[3,'index']],[1,10]])
Z([[7],[3,'showSearchData']])
Z([3,'result-con'])
Z([[2,'>'],[[6],[[7],[3,'prodList']],[3,'length']],[1,0]])
Z([3,'tabChange'])
Z([3,'sort'])
Z(z[17])
Z([3,'loadMoreData'])
Z([3,'list'])
Z([3,'60'])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'isScroll']])
Z([3,'productItem'])
Z([[7],[3,'prodList']])
Z([3,'skuId'])
Z([3,'onCartUpdate'])
Z([3,'showKeyboard'])
Z([3,'showSpec'])
Z([3,'jumpDetail'])
Z([[7],[3,'range']])
Z(z[4])
Z([[7],[3,'productItem']])
Z([[2,'?:'],[[6],[[7],[3,'productItem']],[3,'hasSales']],[[6],[[7],[3,'specNums']],[[6],[[7],[3,'productItem']],[3,'productId']]],[[6],[[7],[3,'skuNums']],[[6],[[7],[3,'productItem']],[3,'skuId']]]])
Z([[7],[3,'storeStatus']])
Z([[2,'&&'],[[7],[3,'cartInfo']],[[6],[[7],[3,'cartInfo']],[3,'tipTypeCode']]])
Z([[7],[3,'hasMore']])
Z([3,'changePlace'])
Z([3,'onShowStatus'])
Z([[7],[3,'bottomData']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'=='],[[6],[[7],[3,'prodList']],[3,'length']],[1,0]]])
Z([3,'refresh'])
Z([[7],[3,'noData']])
Z([3,'dotDownEnd'])
Z([3,'cartDot'])
Z([3,'closeCartLayer'])
Z([3,'openCartLayer'])
Z(z[40])
Z(z[29])
Z([[7],[3,'cartInfo']])
Z([3,'carts'])
Z([[7],[3,'keyboardShow']])
Z([3,'addressLayer'])
Z([3,'addCartSuccess'])
Z([[7],[3,'query']])
Z([3,'true'])
Z([[7],[3,'showSpecModal']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_42=true;
var x=['./pages/mendian_taro/pages/store/search/search.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_42_1()
var cBS=_n('view')
_rz(z,cBS,'class',0,e,s,gg)
var hCS=e_[x[0]].i
var oFS=_mz(z,'search',['bindfocus',1,'bindinput',1,'bindsearch',2,'id',3],[],e,s,gg)
_(cBS,oFS)
var oDS=_v()
_(cBS,oDS)
if(_oz(z,5,e,s,gg)){oDS.wxVkey=1
var lGS=_n('view')
_rz(z,lGS,'class',6,e,s,gg)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,7,e,s,gg)){aHS.wxVkey=1
var eJS=_v()
_(aHS,eJS)
var bKS=function(xMS,oLS,oNS,gg){
var cPS=_v()
_(oNS,cPS)
if(_oz(z,10,xMS,oLS,gg)){cPS.wxVkey=1
}
cPS.wxXCkey=1
return oNS
}
eJS.wxXCkey=2
_2z(z,8,bKS,e,s,gg,eJS,'item','index','index')
}
var tIS=_v()
_(lGS,tIS)
if(_oz(z,11,e,s,gg)){tIS.wxVkey=1
var hQS=_v()
_(tIS,hQS)
var oRS=function(oTS,cSS,lUS,gg){
var tWS=_v()
_(lUS,tWS)
if(_oz(z,14,oTS,cSS,gg)){tWS.wxVkey=1
}
tWS.wxXCkey=1
return lUS
}
hQS.wxXCkey=2
_2z(z,12,oRS,e,s,gg,hQS,'item','index','index')
}
aHS.wxXCkey=1
tIS.wxXCkey=1
_(oDS,lGS)
}
var cES=_v()
_(cBS,cES)
if(_oz(z,15,e,s,gg)){cES.wxVkey=1
var eXS=_n('view')
_rz(z,eXS,'class',16,e,s,gg)
var bYS=_v()
_(eXS,bYS)
if(_oz(z,17,e,s,gg)){bYS.wxVkey=1
var f3S=_mz(z,'sort',['bind:tabChange',18,'class',1],[],e,s,gg)
_(bYS,f3S)
}
var oZS=_v()
_(eXS,oZS)
if(_oz(z,20,e,s,gg)){oZS.wxVkey=1
var c4S=_mz(z,'scroll-view',['bindscrolltolower',21,'class',1,'lowerThreshold',2,'scrollTop',3,'scrollY',4],[],e,s,gg)
var o6S=_v()
_(c4S,o6S)
var c7S=function(l9S,o8S,a0S,gg){
var eBT=_mz(z,'pro-item',['bind:cartUpdate',29,'bind:showKeyboard',1,'bind:showSpec',2,'binddetail',3,'deliveryRange',4,'pageType',5,'productItem',6,'skuNumItem',7,'storeStatus',8,'tipTypeCode',9],[],l9S,o8S,gg)
_(a0S,eBT)
return a0S
}
o6S.wxXCkey=4
_2z(z,27,c7S,e,s,gg,o6S,'productItem','index','skuId')
var h5S=_v()
_(c4S,h5S)
if(_oz(z,39,e,s,gg)){h5S.wxVkey=1
var bCT=_n('mloading')
_(h5S,bCT)
}
else{h5S.wxVkey=2
var oDT=_n('no-more')
_(h5S,oDT)
}
h5S.wxXCkey=1
h5S.wxXCkey=3
h5S.wxXCkey=3
_(oZS,c4S)
}
var xET=_mz(z,'bottom-tab',['bindchangeplace',40,'bindshowevent',1,'bottomData',2],[],e,s,gg)
_(eXS,xET)
var x1S=_v()
_(eXS,x1S)
if(_oz(z,43,e,s,gg)){x1S.wxVkey=1
var oFT=_mz(z,'no-data',['bindevent',44,'showInformation',1],[],e,s,gg)
_(x1S,oFT)
}
var fGT=_mz(z,'cart-dot',['bind:downEnd',46,'id',1],[],e,s,gg)
_(eXS,fGT)
var cHT=_mz(z,'carts',['bind:closeCartLayer',48,'bind:showCartPop',1,'bindchangeplace',2,'bindupdate',3,'cartInfo',4,'id',5],[],e,s,gg)
_(eXS,cHT)
var o2S=_v()
_(eXS,o2S)
if(_oz(z,54,e,s,gg)){o2S.wxVkey=1
}
bYS.wxXCkey=1
bYS.wxXCkey=3
oZS.wxXCkey=1
oZS.wxXCkey=3
x1S.wxXCkey=1
x1S.wxXCkey=3
o2S.wxXCkey=1
_(cES,eXS)
}
var hIT=_n('address-layer')
_rz(z,hIT,'id',55,e,s,gg)
_(cBS,hIT)
var oJT=_mz(z,'spec-modal',['bindaddCartSuccess',56,'query',1,'resetOnClose',2,'showSpecModal',3],[],e,s,gg)
_(cBS,oJT)
_ai(hCS,x[1],e_,x[0],68,4)
var cKT=_v()
_(cBS,cKT)
var oLT=_oz(z,61,e,s,gg)
var lMT=_gd(x[0],oLT,e_,d_)
if(lMT){
var aNT=_1z(z,60,e,s,gg) || {}
var cur_globalf=gg.f
cKT.wxXCkey=3
lMT(aNT,aNT,cKT,gg)
gg.f=cur_globalf
}
else _w(oLT,x[0],69,16)
oDS.wxXCkey=1
cES.wxXCkey=1
cES.wxXCkey=3
hCS.pop()
_(r,cBS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/store/search/search.wxml'] = [$gwx23_XC_42, './pages/mendian_taro/pages/store/search/search.wxml'];else __wxAppCode__['pages/mendian_taro/pages/store/search/search.wxml'] = $gwx23_XC_42( './pages/mendian_taro/pages/store/search/search.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/store/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/store/search/search.js";define("pages/mendian_taro/pages/store/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},a=require("../../../store/index"),e=require("../../../utils/locationHelper"),o=require("../../../utils/util"),s=require("../../../utils/biz"),r=require("../../../model/basedata"),i=require("./ptag"),n=require("../../../../../bases/page"),d=require("../../../report/report"),c=require("../../../report/constant");new n.JDPage((0,a.bindStore)((0,a.combineModules)(a.search,a.cartLayer))({data:{noData:"noResult",pageNum:1,pageSize:10,hasMore:!1,isLoading:!0,showBtm:!1,range:!0,isIphoneX:(0,r.getGlobalData)().systemInfo.notch,scrollTop:0,isScroll:!0,showSpecModal:!1,skuNums:{},specNums:{},specEvent:null},serverData:["cartInfo","suggestList","keyHistory","hotWords","prodList","hasMore"],actions:["getSearchDataList","getSuggestion","getHotWord","getSearchHistory","saveSearchHistory","getCartInfo"],onLoad:function(t){s.bizHelper.pageViewReport(s.bizHelper.pageIds.search),this.initData(),(0,r.extendQuery)(t),this.initFocusNext=null},onShow:function(){if((0,r.getGlobalData)().updateCartNum){(0,r.closeJumpFlag)();var t=this.selectComponent("#cart");t&&t.updatedCartNum(),this.updateBottomTab()}else(0,r.getGlobalData)().onShowCarried&&((0,r.closeJumpFlag)(),this.updateBottomTab(!1));if((0,r.getGlobalData)().afterLoginTodoRequest){var a=(0,r.getGlobalData)("afterLoginTodoRequestNextCtrl");a&&a(),(0,r.closeLoginFlag)()}var e=this.selectComponent("#carts");e&&e.couponCartStatusUpdate(),d.REPORT.pv({pageId:c.SEARCH_PAGE_ID,pname:"门店搜索结果页"})},searchBoxBlur:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};this.selectComponent("#search").setData({isFocus:!1},t)},onHide:function(){this.searchBoxBlur()},onUnload:function(){(0,r.jumpInnerPage)()},formatNumObj:function(t){var a={},e={};t&&Array.isArray(t)&&(t.forEach(function(t){a[t.skuId]=t;var o=t.productId;e[o]||(e[o]={list:[],skuNum:0}),e[o].list.push(t),e[o].skuNum+=t.skuNum,e[o].productId=t.productId}),this.setData({skuNums:a,specNums:e}))},initData:function(){var t=(0,r.getGlobalData)(),a=t.storeId,e=t.deviceUUId,o=t.storeStatus,s=t.appId;this.setData({storeStatus:o}),this.searchComp=this.selectComponent("#search"),this.getSearchHistory(this,{storeId:a,uuid:e,appId:s}),this.updateBottomTab()},onKeyInput:function(t){var a=t.detail.value;this.setData({keyWords:a})},delHistory:function(){var t=this;(0,i.addClickPtag)(i.CLICK_PTAG.clearHistory),wx.showModal({title:"",content:"确定清空全部搜索历史吗",success:function(a){if(a.confirm){var e=(0,r.getGlobalData)(),o=e.storeId,s=e.deviceUUId,i=e.appId;t.getSearchHistory(t,{storeId:o,uuid:s,delall:1,appId:i})}else a.cancel&&console.log("用户点击取消")}})},selectKey:function(t){var a=this;wx.showLoading({title:"加载中..."}),this.waitAfterFocus().then(function(){var e=t.target.dataset,o=e.type,s=e.value;(0,i.addClickPtag)(i.CLICK_PTAG.searchHistory),a.setData({keyWords:s}),a.searchData(o),a.$setTimeout(function(){a.searchComp.setData({keyWords:s,showSuggest:!1,showClose:!1})},50)})},searchData:function(a){var e=this;wx.showLoading({title:"加载中..."}),(0,i.addClickPtag)(i.CLICK_PTAG.doSearch);var o=(0,r.getGlobalData)(),s=o.storeId,n=o.appId,d=this.data,c=d.keyWords,l=d.pageSize,u=!1;a&&a.detail&&(c=a.detail.value,u=a.detail.needClearSort),this.setData({pageNum:1,keyWords:c,showSearchData:!0,scrollTop:0,showSpecModal:!1}),u&&(this.sortParam={}),this.getSearchDataList(this,t({pageNum:1,pageSize:l,key:c,appId:n,storeId:s},this.sortParam),function(){e.loaded(),e.saveSearchHistory(e,c)},function(){e.loaded("exp")})},onFocus:function(){var t=this;this.setData({pageNum:1,showSearchData:!1,prodList:[],isLoading:!0}),this.$setTimeout(function(){"function"==typeof t.initFocusNext?t.initFocusNext():t.initFocusNext=!0},0)},waitAfterFocus:function(){var t=this;return new Promise(function(a){t.initFocusNext?a():t.initFocusNext=a})},loadMoreData:function(){var a=this;if(!this.loadedMore&&this.data.hasMore){this.loadedMore=!0;var e=(0,r.getGlobalData)(),o=e.storeId,s=e.appId,i=this.data,n=i.pageNum,d=i.pageSize,c=i.keyWords;this.getSearchDataList(this,t({pageNum:n,pageSize:d,key:c,appId:s,storeId:o},this.sortParam),function(){a.loadedMore=!1},function(){a.loadedMore=!1})}},loaded:function(t){wx.hideLoading(),this.searchBoxBlur(),this.setData({isLoading:!1}),"exp"==t?this.setData({noData:"netless"}):0==this.data.prodList.length&&((0,i.addExposure)(i.EXPOSURE_PTAG.noRes),this.setData({noData:"noResult"}))},changePlace:function(t){this.updateAddressHandler(t)},refresh:function(t){this.searchData()},jumpDetail:(0,o.throttle)(function(t){var a=t.detail,e=a.skuId,s=a.prodName,i=a.imageUrl,n=a.originalPrice,d=a.jdPrice;(0,r.getGlobalData)().jumpToNewProductDetailPageSwitch?(0,o.gotoNewProductDetailPage)(e,(0,r.getGlobalData)().storeId,(0,r.getGlobalData)().venderId):(0,o.gotoMendianItem)(e,{name:s,imgUrl:i,originalPrice:n,jdPrice:d})},300),onShowStatus:function(t){console.log("底部组件显示状态",t.detail.isShow),this.setData({showBtm:t.detail.isShow})},updateAddressHandler:function(t){console.log("--- search update address: ",t);var a=t.detail,e=a.orderLng,o=a.orderLat,s=a.locationId,i=a.addressText;(0,r.setGlobalData)({orderLng:e,orderLat:o,locationId:s,addressText:i}),this.updateBottomTab(!1)},updateBottomTab:function(){var t=this;!(arguments.length>0&&void 0!==arguments[0])||arguments[0]?(0,e.getAddress)().then(function(a){var e=a.lng,o=a.lat,s=a.locationId;(0,r.setGlobalData)({orderLng:e,orderLat:o,locationId:s}),t.getBottomTab()}).catch(function(){var a=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).errMsg;(void 0===a?"":a).includes("authorize:fail")&&(0,r.setGlobalData)({noLocationAuthorize:!0}),t.getBottomTab()}):this.getBottomTab()},cartLayerHide:function(t){this.data.cartInfo.cartGroup&&0==this.data.cartInfo.cartGroup.length&&null!=t&&t.data.cartLayerShow&&(t.cartLayerStatus(),(0,r.setGlobalData)({clearSuccess:!0}))},getBottomTab:function(){var t=this,a={},e=this.selectComponent("#carts");e&&e.data.cartLayerShow&&(a={detailFlag:1}),this.getCartInfo(this,a,function(){var a=t.data.cartInfo;a&&a.tinySkuInfos&&t.formatNumObj(a.tinySkuInfos),1==a.tipTypeCode?t.setData({range:!1}):t.setData({range:!0}),t.cartLayerHide(e)})},onShareAppMessage:function(){return(0,r.getShareInfo)()},closeCartLayer:function(){this.setData({isScroll:!0})},openCartLayer:function(){this.setData({isScroll:!1})},onCartUpdate:function(t){var a=t.detail,e=a.type,o=a.cartInfo,s=a.cartPop;"clearCart"==e?this.updateBottomTab():(o&&(this.setData({cartInfo:o}),!o.tinySkuInfos||"1"!==o.cartPop&&"cartNum"===o.triggerSource||this.formatNumObj(o.tinySkuInfos)),"add"!=e&&"modifyAdd"!=e||1==s||(this.selectComponent("#cartDot").addToCart(t.detail.e),(0,i.addClickPtag)(i.CLICK_PTAG.addCart)))},dotDownEnd:function(){this.selectComponent("#carts").dotDownEnd()},showCartModal:function(){this.data.cartLayerShow?this.setData({cartLayerShow:!1}):this.setData({cartLayerShow:!0})},showKeyboard:function(){this.setData({keyboardShow:!0})},hideKeyboard:function(){this.setData({keyboardShow:!1})},tabChange:function(t){"default"==t.detail.sortType?this.sortParam={}:this.sortParam=t.detail,this.searchData()},showSpec:function(t){this.setData({showSpecModal:!0,specEvent:t.detail.parentEv||t,query:{skuId:t.detail.skuId,storeId:(0,r.getGlobalData)().storeId,appId:(0,r.getGlobalData)().appId,locationId:(0,r.getGlobalData)().locationId,orderLng:(0,r.getGlobalData)().orderLng,orderLat:(0,r.getGlobalData)().orderLat}}),(0,i.addClickPtag)(i.CLICK_PTAG.selectSpec)},addCartSuccess:function(){(0,i.addClickPtag)(i.CLICK_PTAG.addCart),this.updateBottomTab(),this.selectComponent("#cartDot").addToCart(this.data.specEvent)}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/store/search/search.js'});require("pages/mendian_taro/pages/store/search/search.js");