$gwx80_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_21 || [];
function gz$gwx80_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-container'])
Z([[2,'!'],[[7],[3,'isDemotion']]])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onNavBackIconTap'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([3,'content-container'])
Z(z[7])
Z([3,'sug-list'])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'searchBarData']],[3,'placeholder']])
Z([3,'redirectTo'])
Z([[7],[3,'source']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'focus']]],[[2,'==='],[[7],[3,'resultPageVersion']],[1,'default']]])
Z([3,'pageGetSearchResult'])
Z([3,'pageSetData'])
Z([[7],[3,'deepSuggestList']])
Z([[7],[3,'fillRestPage']])
Z([3,'search-result'])
Z([[7],[3,'isLoadingResultPage']])
Z([[7],[3,'keyword']])
Z(z[9])
Z([[7],[3,'queryPramas']])
Z([[7],[3,'searchBarData']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'focus']]],[[2,'==='],[[7],[3,'resultPageVersion']],[1,'v6']]])
Z(z[19])
Z(z[20])
Z([3,'search-result-v6'])
Z(z[9])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_21=true;
var x=['./search/pages/search/search.wxml','../../tpls/search-result/search-result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_21_1()
var cKM=e_[x[0]].i
_ai(cKM,x[1],e_,x[0],1,1)
var oLM=_n('view')
_rz(z,oLM,'class',0,e,s,gg)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,1,e,s,gg)){lMM.wxVkey=1
var aNM=_mz(z,'search-bar',['bind:onDelInputTap',2,'bind:onKeyInput',1,'bind:onNavBackIconTap',2,'bind:onSearchBarConfirm',3,'bind:onSearchBarFocused',4,'focus',5,'inputValue',6,'options',7],[],e,s,gg)
_(lMM,aNM)
}
var tOM=_n('view')
_rz(z,tOM,'id',10,e,s,gg)
var ePM=_v()
_(tOM,ePM)
if(_oz(z,11,e,s,gg)){ePM.wxVkey=1
var bQM=_mz(z,'sug-list',['id',12,'inputValue',1,'options',2,'placeholder',3,'routeType',4,'source',5],[],e,s,gg)
_(ePM,bQM)
}
else if(_oz(z,18,e,s,gg)){ePM.wxVkey=2
var oRM=_mz(z,'search-result',['bind:pageGetSearchResult',19,'bind:pageSetData',1,'deepSuggestList',2,'fillRestPage',3,'id',4,'isLoadingResultPage',5,'keyword',6,'options',7,'queryPramas',8,'searchBarData',9],[],e,s,gg)
_(ePM,oRM)
}
else if(_oz(z,29,e,s,gg)){ePM.wxVkey=3
var xSM=_mz(z,'search-result-v6',['bind:pageGetSearchResult',30,'bind:pageSetData',1,'id',2,'options',3,'searchBarData',4],[],e,s,gg)
_(ePM,xSM)
}
ePM.wxXCkey=1
ePM.wxXCkey=3
ePM.wxXCkey=3
ePM.wxXCkey=3
_(oLM,tOM)
lMM.wxXCkey=1
lMM.wxXCkey=3
_(r,oLM)
var oTM=_n('weapp-comp-privacy')
_(r,oTM)
cKM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/pages/search/search.wxml'] = [$gwx80_XC_21, './search/pages/search/search.wxml'];else __wxAppCode__['search/pages/search/search.wxml'] = $gwx80_XC_21( './search/pages/search/search.wxml' );
	;__wxRoute = "search/pages/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="search/pages/search/search.js";define("search/pages/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),o=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var s,i=o(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),c=o(require("../../utils/api")),u=o(require("../../utils/index")),l=o(require("./behaviors/search-bar")),d=require("../../utils/index"),h=require("../../utils/constant"),p=o(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),f=getApp();(0,require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js").page)({behaviors:[l.default],extraData:{cityInfo:{},sysInfo:{},matchedSearchResult:{},searchResultV5Com:null,searchResultV6Com:null,searchResultCom:null,fmpPointHandler:null,fmpPointWithPreLoadHandler:null,demotionPointHandler:null,sdkVersion:"",unloadSource:"",routeHistory:[]},data:{searchBarData:{placeholder:"",inputValue:"",focus:!1},queryPramas:{},keyword:"",options:{},source:null,deepSuggestList:[],isLoadingResultPage:!1,resultPageVersion:"",isDemotion:!1},metricsSetPageConfig:function(){return{pageNoContent:{timeout:1e4,contentContainer:"#content-container"}}},onReady:function(){},onShow:function(){var e=this;i.default.clearTag(this),s=+new Date-0,n.onUserCaptureScreen((function(){c.default.reportScreenCapture({q:e.data.options.q||""}).then((function(){}))})),this.extraData.sdkVersion||(this.extraData.sdkVersion=n.getSystemInfoSync().SDKVersion),u.default.compareVersion(this.extraData.sdkVersion,"2.8.3")<=0&&n.showModal({title:"提示",content:"当前微信版本过低，部分功能无法使用，请升级到最新微信版本后重试。",showCancel:!1,success:function(e){e.confirm&&n.redirectTo({url:h.HOME_PAGE_PATH})}})},onHide:function(){i.default.pageDisappear({duration:+new Date-s})},onLoad:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("startTime: onLoad",+new Date);var a=this.handleDemotion(t);a||(this.initSearchPage(t),this.onAppRoute(),this.setData({options:t,source:t.search_source?Number(t.search_source):null,"searchBarData.inputValue":(0,d.decodeURIComponentSafely)(t.q)},(function(){u.default.setHistorySearchList({query:e.data.searchBarData.inputValue,icon:"",poiid:"",showtype:"",cate:e.data.options.cateId||h.DEFAULT_VALUES.cateId,type:"default"})})),this.initPosition())},onUnload:function(){if(this.tryClearWaimaiPosCache(),!this.extraData.unloadSource){var e=this.data,t=e.options,a=e.searchBarData;"sug"!==t.page_source||a.focus||(f.globalData.SEARCH_INPUTVALUE=a.inputValue)}n.offUserCaptureScreen&&n.offUserCaptureScreen()},onAppRoute:function(){var e=this;n.onAppRoute((function(t){e.extraData.routeHistory.push(getCurrentPages());var a=e.extraData.routeHistory;if(t.path===h.PAGES.result&&"navigateBack"===t.openType&&a.length>1){var r=a[a.length-2],n=r[r.length-1];["login/login-pages/subpages/entry/index","login/login-pages/subpages/bind/index"].includes(n.route)&&p.default.emit("onLoginBack")}}))},handleDemotion:function(e){if(!e.q){var t=getCurrentPages(),a=t.length;return a>1&&(this.extraData.demotionPointHandler=this.startMetricsPoint("search_demotion_point",{num:1}),this.extraData.demotionPointHandler.add({step:t[a-2].route}),this.extraData.demotionPointHandler.end()),this.setData({isDemotion:!0}),n.redirectTo({url:(0,d.formatUrl)("/".concat(h.PAGES.before),e)}),!0}return!1},initPosition:function(){var e=f.getMenuRect(f.globalData.sysInfo||n.getSystemInfoSync()),t=e.top,a=e.left,r=750/(f.globalData.sysInfo||n.getSystemInfoSync()).windowWidth;this.setData({"searchBarData.location":"margin-top: ".concat(t-2/r,"px; width: ").concat(a-20/r,"px;"),fillRestPage:"height: calc(100vh - ".concat(t,"px - 62rpx);")})},initSearchPage:function(e){var t=e.cateId,a=e.subCate,n=e.q,o=e.landmarkPoiId,s=e.isClickFromCateEntrance,i=e.entrance,c=r(r({},e),{},{q:n,entrance:i||h.DEFAULT_VALUES.entrance,cateId:a||t||h.DEFAULT_VALUES.cateId});o&&s&&(c.landmarkPoiId=o,c.isClickFromCateEntrance=s),this.getSearchResult(c)},getSearchResult:function(r,o){var s=this;console.log("startTime: getSearchResultStart",+new Date);try{if(r&&!r.waimaipos){var u=n.getStorageSync(h.STORAGE_KEY.searchLocationV6)||null;u&&(r.waimaipos=u,r.userChooseAddress="1")}}catch(e){console.error("getStorageSync_search.wxloc",e)}c.default.requestSearchResult(r).catch((function(e){return console.error("API.requestSearchResult",e),null})).then((function(c){if(console.log("startTime: getSearchResultEnd",+new Date),c){if(c&&"v6"===c.version)s.setData({"searchBarData.focus":!1,resultPageVersion:"v6"},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.t0=s.extraData.searchResultV6Com,e.t0){e.next=5;break}return e.next=4,(0,d.selectComponent)("#search-result-v6",s);case 4:e.t0=e.sent;case 5:s.extraData.searchResultV6Com=e.t0,s.extraData.searchResultV6Com.handleSearchResultV6(r,c,o);case 7:case"end":return e.stop()}}),e)}))));else if(c&&"direct"===c.type){n.hideToast();var u=c.extraInfoNative&&c.extraInfoNative.iUrl;n.redirectTo({url:u})}else s.setData({"searchBarData.focus":!1,resultPageVersion:"default"},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.t0=s.extraData.searchResultCom,e.t0){e.next=5;break}return e.next=4,(0,d.selectComponent)("#search-result",s);case 4:e.t0=e.sent;case 5:s.extraData.searchResultCom=e.t0,s.extraData.searchResultCom.handleSearchResult(r,c,o);case 7:case"end":return e.stop()}}),e)}))));if(0===s.data.source||6===s.data.source){var l=s.data.options.entrance,p={searchkey:r.q,keyword:r.q,entrance:l||1,source:s.data.source,cate_id:s.data.options.cateId||h.DEFAULT_VALUES.cateId,abtest:e({},h.AB_CONSTANT.SEARCH_PAGE_START_SEARCH_MC,"new")},f={};f[h.BURIED_POINT_KEY.beforeSearch.cid]={bid:h.BURIED_POINT_KEY.beforeSearch.searchMC,searchkey:r.q,keyword:r.q,entrance:l||1,source:s.data.source,cate_id:s.data.options.cateId||h.DEFAULT_VALUES.cateId,abtest:e({},h.AB_CONSTANT.SEARCH_PAGE_START_SEARCH_MC,"new")},i.default.setTagWithCtx((0,d.getPageCtx)(),"group",f),i.default.moduleClick(h.BURIED_POINT_KEY.beforeSearch.searchMC,p,{cid:h.BURIED_POINT_KEY.beforeSearch.cid})}}else n.hideToast()})),n.showToast({title:"数据加载中...",icon:"loading",duration:1e4,mask:!0}),this.setData({keyword:r.q,queryPramas:r,isLoadingResultPage:!0,"searchBarData.inputValue":r.q})},pageSetData:function(e){this.setData(e.detail)},pageGetSearchResult:function(e){var t=e.detail,a=t.queryObj,r=t.callback;this.getSearchResult(a,r)},onShareAppMessage:function(){return{title:"吃喝玩乐 尽在美团",path:h.HOME_PAGE_PATH,imageUrl:"https://p0.meituan.net/travelcube/22a2db5792b2516f99456ef89c96dc7e310084.png"}},_eConfig:{fst:["matchedLoaded"],tti:["matchedLoaded","hotLoaded"]}});
},{isPage:true,isComponent:true,currentFile:'search/pages/search/search.js'});require("search/pages/search/search.js");