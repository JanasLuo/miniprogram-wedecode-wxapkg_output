$gwx96_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_38 || [];
function gz$gwx96_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-with-tabs'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'categoryStatus']],[[6],[[7],[3,'CATEGORY_STATUS']],[3,'NO_DATA']]],[[2,'>'],[[6],[[7],[3,'productList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'categoryList']],[3,'length']])
Z([3,'handleTabChange'])
Z([3,'handleTabsRendered'])
Z([[6],[[7],[3,'currentTab']],[3,'index']])
Z([1,12])
Z([1,25])
Z([[7],[3,'cid']])
Z([3,'listWithTabs'])
Z([1,false])
Z([[7],[3,'tabsSticky']])
Z([a,[[7],[3,'tabsStickyHeight']],[3,'px']])
Z([[7],[3,'categoryList']])
Z([[7],[3,'theme']])
Z([a,[3,'list-part '],[[2,'?:'],[[6],[[7],[3,'productList']],[3,'length']],[[2,'?:'],[[7],[3,'isMeTab']],[1,'no-bg'],[1,'has-list']],[1,'']]])
Z([[7],[3,'listHeightStyle']])
Z([[7],[3,'useOldWaterfalls']])
Z([3,'handleSetTag'])
Z([3,'handleListRendered'])
Z(z[8])
Z(z[5])
Z([[6],[[7],[3,'currentTab']],[3,'name']])
Z([3,'waterfall-wxs'])
Z([[7],[3,'lxParams']])
Z([[7],[3,'pageSource']])
Z([[7],[3,'productList']])
Z([[7],[3,'moreCommodity']])
Z([1,true])
Z([3,'handleRefresh'])
Z([3,'加载失败，请重试'])
Z([[7],[3,'productLoadingStatus']])
Z([1,99])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_38=true;
var x=['./mtMall/components/listWithTabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_38_1()
var xST=_n('view')
_rz(z,xST,'class',0,e,s,gg)
var oTT=_v()
_(xST,oTT)
if(_oz(z,1,e,s,gg)){oTT.wxVkey=1
}
else{oTT.wxVkey=2
var fUT=_v()
_(oTT,fUT)
if(_oz(z,2,e,s,gg)){fUT.wxVkey=1
var cVT=_mz(z,'tabs',['bind:change',3,'bind:tabsRendered',1,'defaultActiveIndex',2,'paddingBottom',3,'paddingTop',4,'pageCid',5,'pageType',6,'showTabLeftIcon',7,'sticky',8,'stickyHeight',9,'tabs',10,'theme',11],[],e,s,gg)
_(fUT,cVT)
}
fUT.wxXCkey=1
fUT.wxXCkey=3
}
var hWT=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var oXT=_v()
_(hWT,oXT)
if(_oz(z,17,e,s,gg)){oXT.wxVkey=1
var cYT=_mz(z,'waterfalls-flow',['newStyleHand',-1,'bind:componentSetTag',18,'bind:finishRender',1,'cid',2,'currentTabIndex',3,'currentTabName',4,'id',5,'lxParams',6,'pageSource',7,'sourceData',8,'updateData',9,'useNewStructure',10],[],e,s,gg)
_(oXT,cYT)
}
else{oXT.wxVkey=2
}
var oZT=_mz(z,'list-loading-young',['bind:refresh',29,'errorText',1,'status',2,'zIndex',3],[],e,s,gg)
_(hWT,oZT)
oXT.wxXCkey=1
oXT.wxXCkey=3
_(xST,hWT)
oTT.wxXCkey=1
oTT.wxXCkey=3
_(r,xST)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/listWithTabs/index.wxml'] = [$gwx96_XC_38, './mtMall/components/listWithTabs/index.wxml'];else __wxAppCode__['mtMall/components/listWithTabs/index.wxml'] = $gwx96_XC_38( './mtMall/components/listWithTabs/index.wxml' );
	;__wxRoute = "mtMall/components/listWithTabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/listWithTabs/index.js";define("mtMall/components/listWithTabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=t(require("../../utils/component.js")),o=require("../../utils/businessRequest/index.js"),c=t(require("../../utils/constantConfig.js")),u=require("../../utils/util.js"),d=t(require("../../utils/context.js")),h=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("mtMall",{privacyMode:!0}),l=c.default.LOADING_STATUS,p=l.ERROR,g=l.LOADING,f=l.NOMORE,b=l.FINISH,m=c.default.EXPOSURE_TYPE,v={BEFORE_FETCH:0,HAS_DATA:1,NO_DATA:2};(0,s.default)({properties:{pageClass:{type:String,value:"",observer:"handlePageClass"},pageSource:{type:String,value:""},theme:{type:String,value:"white"},isMeTab:{type:Boolean,value:!1},fetchParams:{type:Object,value:{}},autoFetch:{type:Boolean,value:!0},needSticky:{type:Boolean,value:!0},hasTopMargin:{type:Boolean,value:!1},topMargin:{type:Number,value:-1,observer:"handleTopMargin"},tabsToPageTopHeight:{type:Number,value:-1},cid:{type:String,value:""},gSource:{type:String,value:"",observer:function(t){t&&this.setData({"lxParams.g_source":t})}},dontRequestVajraDistrictV2:{type:Boolean,value:!1}},data:{lxParams:null,currentTab:{code:"10010",name:"热卖",index:0},CATEGORY_STATUS:v,categoryList:[],productList:[],moreCommodity:[],productLoadingStatus:g,categoryStatus:v.BEFORE_FETCH,listHeightStyle:"",useOldWaterfalls:!1},lifetimes:{attached:function(){this.init()},detached:function(){this.disconnectTabsObserver()}},attached:function(){this.init()},detached:function(){this.disconnectTabsObserver()},methods:{handlePageClass:function(t){var e=this.data.gSource;t&&this.setData({lxParams:{observeDom:"".concat(t," >>> .flow-component >>> .component-common-commodity"),relativeDom:"",commodityMVBid:"b_group_4umo8p9h_mv",commodityMCBid:"b_group_4umo8p9h_mc",view_type:m.normal,rec_global_id:(0,u.getRandomString)(),g_source:e||""}})},init:function(){this.firstLoad=!0,this.productHasMore=!0,this.productPage=0,this.tabsStickyHeight=-1,this.currentCode="10010",this.compareSDKVersion(),this.getwindowHeight(),this.data.autoFetch&&this.getTabsAndList(),this.statusWaitForRender=g},compareSDKVersion:function(){var t=this;return i(n().mark((function e(){var a,r,i,s;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t,!d.default.isMMP){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,u.getSystemInfo)();case 5:r=e.sent,i=r.SDKVersion,s=!d.default.isMMP&&!d.default.isWXIndependent,((0,u.versionCompare)(i,"2.11.2")<0||s||!d.default.isMMP)&&a.setData({useOldWaterfalls:!0});case 9:case"end":return e.stop()}}),e)})))()},getTabsAndList:function(t,e){var s=this;return i(n().mark((function i(){var o,c,u,d,h;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o={},!s.data.dontRequestVajraDistrictV2){n.next=7;break}return n.next=4,s.handleProductList({isPullDown:t,code:e});case 4:o=n.sent,n.next=14;break;case 7:return n.next=9,Promise.all([s.fetchCategoryList({isPullDown:t}),s.handleProductList({isPullDown:t,code:e})]);case 9:c=n.sent,u=r(c,2),d=u[0],h=u[1],o=a(a({},d),h);case 14:s.setData(o,(function(){s.listenTabs()}));case 15:case"end":return n.stop()}}),i)})))()},fetchCategoryList:function(t){var e=this;return i(n().mark((function r(){var i,s,c,u,d,h,l;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=t.isPullDown,!(void 0!==i&&i)){r.next=3;break}return r.abrupt("return");case 3:return s=e.properties.fetchParams.sourceType,r.next=6,(0,o.getCategoryList)(s);case 6:return c=r.sent,u=c.categoryList,h=null,(l=(d=void 0===u?[]:u)[0])&&(h={currentTab:{code:l.code,name:l.name,index:0}},e.currentCode=l.code),r.abrupt("return",a(a({categoryList:d},h),{},{categoryStatus:d.length>0?v.HAS_DATA:v.NO_DATA}));case 13:case"end":return r.stop()}}),r)})))()},parseCategoryData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"10010",r=null;if(t){var n=t.findIndex((function(t){return+t.code==+e})),i=(null==t?void 0:t[n])||{},s=i.code,o=i.name;r={currentTab:{code:s,name:o,index:n}},n<0&&(r={currentTab:{code:e||"10010",name:"热卖",index:0}}),this.currentCode=s||e||"10010"}else r={currentTab:{code:e||"10010",name:"热卖",index:0}},this.currentCode=e||"10010";return a(a({categoryList:t||[]},r),{},{categoryStatus:t&&t.length>0?v.HAS_DATA:v.NO_DATA})},handleProductList:function(t){var e=this;return i(n().mark((function a(){var r,s,o,c,u,d,h,l,p,f,b;return n().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=t.code,s=void 0===r?"10010":r,o=t.page,c=void 0===o?0:o,u=t.isMore,d=void 0!==u&&u,h=t.isPullDown,void 0!==h&&h,l=e.data,p=l.productLoadingStatus,f=l.fetchParams,!d||p!==g){a.next=4;break}return a.abrupt("return");case 4:if(!e.firstLoad){a.next=12;break}return a.next=7,e.fetchList(s,c,f,d);case 7:return b=a.sent,e.firstLoad=!1,a.abrupt("return",b);case 12:e.setData({productLoadingStatus:g},i(n().mark((function t(){var a;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.fetchList(s,c,f,d);case 2:a=t.sent,s===e.currentCode&&e.setData(a);case 4:case"end":return t.stop()}}),t)}))));case 13:case"end":return a.stop()}}),a)})))()},fetchList:function(t,e,r,s){var c=this;return i(n().mark((function i(){var u,d,l,g,m,v,y,S,T,x,P,w,L,D,C,H;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,(0,o.fetchProductList)(t,e,r);case 2:if(u=n.sent,d=u.error,l=u.productList,g=void 0===l?[]:l,m=u.totalPage,v=u.header,y=void 0===v?{}:v,S=u.couponInfo,T=u.categoryInfoList,x=void 0===T?[]:T,P=u.feedType,w=void 0===P?0:P,L=u.activeTab,D={},!d){n.next=8;break}return D.productLoadingStatus=p,n.abrupt("return",D);case 8:return c.productHasMore=c.productPage+1<m,g&&0!==g.length?c.statusWaitForRender=c.productHasMore?b:f:(D.productLoadingStatus=c.productHasMore?b:f,s?h.showToast({title:"加载失败，请重试",icon:"none",duration:2e3}):D.productLoadingStatus="errorWithImage"),c.data.dontRequestVajraDistrictV2&&(C=c.parseCategoryData(x,L),D=a(a({},D),C)),H=(0,o.getFormatedCommodityList)(g,y.trace_id),s?D.moreCommodity=H:D.productList=H,c.triggerEvent("afterFetch",{productList:g,totalPage:m,header:y,page:e,isMore:s,code:t,feedType:w,fetchParams:r,couponInfo:S}),n.abrupt("return",D);case 15:case"end":return n.stop()}}),i)})))()},loadMore:function(){var t=this.data.productLoadingStatus;if(this.productHasMore&&"errorWithImage"!==t){var e=this.data.currentTab?this.data.currentTab.code:"10010";t===b&&(this.productPage+=1),this.handleProductList({code:e,page:this.productPage,isMore:!0})}},handleRefresh:function(t){var e=this.data.currentTab?this.data.currentTab.code:"10010",a="more"!==t.detail.type;this.handleProductList({code:e,page:this.productPage,isMore:a})},handleTabChange:function(t){var e=this;return i(n().mark((function r(){var i,s,o,c,d,h,l;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=t.detail,s=i.code,o=i.name,c=i.index,e.currentCode=s,d="",!(h=e.getlistMinHeight())){r.next=8;break}d="min-height: ".concat(h,"px;"),r.next=12;break;case 8:return r.next=10,e.getListHeight();case 10:l=r.sent,d=l?"min-height: ".concat(l,"px;"):"";case 12:e.productPage=0,e.setData({isTabChange:!0,lxParams:a(a({},e.data.lxParams),{},{view_type:m.normal,rec_global_id:(0,u.getRandomString)()}),currentTab:{code:s,name:o,index:c},productList:[],listHeightStyle:d},(function(){e.setPageScroll(),e.handleProductList({code:s})}));case 14:case"end":return r.stop()}}),r)})))()},handleHidePage:function(){this.setData({lxParams:a(a({},this.data.lxParams),{},{view_type:m.normal,rec_global_id:(0,u.getRandomString)()})})},handleChangePageScroll:function(){var t,e,r=this.data,n=r.isTabChange,i=r.lxParams;n?this.setData({isTabChange:!1}):i.view_type===m.normal&&this.setData({lxParams:a(a({},i),{},{view_type:m.scroll})}),this.waterfallComponent||(this.waterfallComponent=this.selectComponent("#waterfall-wxs")),null===(t=this.waterfallComponent)||void 0===t||null===(e=t.closeOpenedMask)||void 0===e||e.call(t)},handleTopMargin:function(){var t=this.data,e=t.hasTopMargin,a=t.topMargin;e&&a>-1&&(this.setData({tabsStickyHeight:a}),this.listenTabs())},listenTabs:function(){var t=this,e=this.data,a=e.needSticky,r=e.topMargin;if(a){var n=r>0?-1*r:0;this.disconnectTabsObserver(),this.tabsObserver=this.createIntersectionObserver({thresholds:[0,1]}).relativeToViewport({top:n}).observe(".tabs-part",(function(e){e.intersectionRatio<1&&e.boundingClientRect.top<=Math.abs(n)?t.data.tabsSticky||t.setData({tabsSticky:!0}):t.data.tabsSticky&&t.setData({tabsSticky:!1})}))}},handleListRendered:function(){this.statusWaitForRender!==g&&this.setData({productLoadingStatus:this.statusWaitForRender})},getListHeight:function(){var t=this;return new Promise((function(e){var a=0;try{t.createSelectorQuery().select(".list-part").boundingClientRect().exec((function(t){t[0]&&(a=t[0].height),e(a)}))}catch(t){e(0)}}))},getTabStickHeight:function(){var t=this;try{this.createSelectorQuery().select(".tabs-part").boundingClientRect().exec((function(e){t.tabsStickyHeight=e[0].top}))}catch(t){this.tabsStickyHeight=-1}},setPageScroll:function(){var t=this.data,e=t.tabsSticky,a=t.hasTopMargin,r=t.topMargin,n=t.tabsToPageTopHeight,i=this.tabsStickyHeight;if(e&&(i>-1||n>-1)){var s=Math.max(i,n),o=0;o=a&&r>-1?s-r:s,h.pageScrollTo({scrollTop:o,duration:0})}},handleSetTag:function(t){var r=getCurrentPages(),n=r[r.length-1];n&&n.cid&&u.lxCore.lx.setTagWithCtx(n,"shangou_ol_sp_group",e({},n.cid,a({},t.detail)))},disconnectTabsObserver:function(){this.tabsObserver&&this.tabsObserver.disconnect()},cancelSticky:function(){this.setData({tabsSticky:!1})},getwindowHeight:function(){try{var t=h.getSystemInfoSync(),e=t.screenHeight,a=t.windowHeight;this.screenHeight=e,this.windowHeight=a}catch(t){this.screenHeight=0,this.windowHeight=0}},handleTabsRendered:function(t){var e=t.detail.tabsHeight;this.tabsHeight=e},getlistMinHeight:function(){return this.screenHeight}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/listWithTabs/index.js'});require("mtMall/components/listWithTabs/index.js");