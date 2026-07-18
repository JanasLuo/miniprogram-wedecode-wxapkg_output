$gwx80_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_19 || [];
function gz$gwx80_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'before-search-container'])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onNavBackIconTap'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([[6],[[7],[3,'searchBarData']],[3,'placeholder']])
Z([3,'content-container'])
Z([[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'inputValue']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[7],[3,'source']])
Z([3,'sug-list'])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_19=true;
var x=['./search/pages/before-search/before-search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_19_1()
var eBM=_n('view')
_rz(z,eBM,'class',0,e,s,gg)
var bCM=_mz(z,'search-bar',['bind:onDelInputTap',1,'bind:onKeyInput',1,'bind:onNavBackIconTap',2,'bind:onSearchBarConfirm',3,'bind:onSearchBarFocused',4,'focus',5,'inputValue',6,'options',7,'placeholder',8],[],e,s,gg)
_(eBM,bCM)
var oDM=_n('view')
_rz(z,oDM,'id',10,e,s,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,11,e,s,gg)){xEM.wxVkey=1
var oFM=_mz(z,'before-search',['inputValue',12,'options',1,'placeholder',2,'source',3],[],e,s,gg)
_(xEM,oFM)
}
else{xEM.wxVkey=2
var fGM=_mz(z,'sug-list',['id',16,'inputValue',1,'options',2,'placeholder',3,'source',4],[],e,s,gg)
_(xEM,fGM)
}
xEM.wxXCkey=1
xEM.wxXCkey=3
xEM.wxXCkey=3
_(eBM,oDM)
_(r,eBM)
var cHM=_n('weapp-comp-privacy')
_(r,cHM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/pages/before-search/before-search.wxml'] = [$gwx80_XC_19, './search/pages/before-search/before-search.wxml'];else __wxAppCode__['search/pages/before-search/before-search.wxml'] = $gwx80_XC_19( './search/pages/before-search/before-search.wxml' );
	;__wxRoute = "search/pages/before-search/before-search";__wxRouteBegin = true;__wxAppCurrentFile__="search/pages/before-search/before-search.js";define("search/pages/before-search/before-search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),e=function(a){return a&&a.__esModule?a:{default:a}};Object.defineProperty(exports,"__esModule",{value:!0});var r,s=e(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),o=require("../../utils/index"),i=require("../../utils/preload"),n=require("../../utils/constant"),c=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),u=e(require("../../utils/api")),h=getApp(),l=n.BURIED_POINT_KEY.beforeSearch.cid,d={initiationSearchButtonMv:n.BURIED_POINT_KEY.beforeSearch.initiationSearchButtonMv,sugSearchButtonMv:n.BURIED_POINT_KEY.beforeSearch.sugSearchButtonMv};(0,require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js").page)({data:{searchBarData:{placeholder:"",inputValue:"",focus:!1,location:""},options:{},source:null,sugMvFirstRender:!1},extraData:{timer:null},metricsSetPageConfig:function(){return{pageNoContent:{timeout:1e4,contentContainer:"#content-container"}}},onLoad:function(a){this.setSearchbarPosition(),this.setPlaceholder(a),this.setData({options:a||{}}),this.setData({"searchBarData.focus":!0}),this.tryClearWaimaiPosCache();var t={module:"search",abtest:null};u.default.getAbtest().then((function(a){t.abtest=a.data.groupType,s.default.moduleView(d.initiationSearchButtonMv,t)}))},tryClearWaimaiPosCache:function(){var a=getCurrentPages(),t=a[a.length-2]&&a[a.length-2].route;t&&t===n.PAGES.result||(0,o.clearWaimaiPosCache)()},onShow:function(){var t=this;s.default.clearTag(this),r=+new Date-0,this.setData({"searchBarData.inputValue":h.globalData.SEARCH_INPUTVALUE},(function(){h.globalData.SEARCH_INPUTVALUE=void 0})),h.globalData.SEARCH_FOCUS&&setTimeout((function(){t.setData({"searchBarData.focus":!0},(function(){h.globalData.SEARCH_FOCUS=void 0}))}),500);var e={custom:{entrance:this.data.options.entrance||1,abtest:a({},n.AB_CONSTANT.SEARCH_PAGE_INDEX_PV,"new")}};s.default.pageView(l,e)},onHide:function(){s.default.pageDisappear({duration:+new Date-r}),clearInterval(this.extraData.timer),this.extraData.timer=null},onUnload:function(){(0,o.clearWaimaiPosCache)()},setSearchbarPosition:function(){var a=h.getMenuRect(h.globalData.sysInfo||t.getSystemInfoSync()),e=a.top,r=a.left,s=750/(h.globalData.sysInfo||t.getSystemInfoSync()).windowWidth;this.setData({"searchBarData.location":"margin-top: ".concat(e-2/s,"px; width: ").concat(r-20/s,"px;")})},setPlaceholder:function(a){var t=a.defaultWord,e={};try{e=JSON.parse(t||"{}")}catch(a){console.error(a)}var r=e.query;this.setData({"searchBarData.placeholder":r||""})},onKeyInput:function(a){if(this.setData({"searchBarData.inputValue":a.detail.value}),!this.data.sugMvFirstRender){var t={module:"search",abtest:null};u.default.getAbtest().then((function(a){t.abtest=a.data.groupType})),s.default.moduleView(d.sugSearchButtonMv,t),this.setData({sugMvFirstRender:!0})}},onSearchBarConfirm:function(){var a=this;this.extraData.sugListCom=this.selectComponent("#sug-list"),this.extraData.sugListCom&&this.extraData.sugListCom.reportSugListMV();var t={pageName:n.PAGES.before,searchType:n.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_search_bar_confirm};this.data.searchBarData.inputValue?((0,o.setHistorySearchList)({query:this.data.searchBarData.inputValue,icon:"",poiid:"",showtype:"",cate:this.data.options.cateId||n.DEFAULT_VALUES.cateId+"",type:"default"}),this.setData({source:0},(function(){(0,i.toSearchAndFetchData)({APP:h,routeType:"navigateTo",path:"/".concat(n.PAGES.result,"?q=").concat(a.data.searchBarData.inputValue,"&search_source=").concat(a.data.source,"&page_source=sug"),options:a.data.options,keyword:a.data.searchBarData.inputValue},t)}))):this.data.searchBarData.placeholder&&((0,o.setHistorySearchList)({query:this.data.searchBarData.placeholder,icon:"",poiid:"",showtype:"",cate:this.data.options.cateId||n.DEFAULT_VALUES.cateId,type:"default"}),this.setData({source:6},(function(){(0,i.toSearchAndFetchData)({APP:h,routeType:"navigateTo",path:"/".concat(n.PAGES.result,"?q=").concat(a.data.searchBarData.placeholder,"&search_source=").concat(a.data.source),options:a.data.options,keyword:a.data.searchBarData.placeholder},t)})))},onDelInputTap:function(){this.setData({"searchBarData.inputValue":"","searchBarData.focus":!0})},onSearchBarFocused:function(a){var t=(a.detail||{}).keybordHeight,e=void 0===t?0:t;this.data.searchBarData.focus||this.setData({"searchBarData.focus":!0}),(0,o.isLoginOnPhone)()&&(e>0?c.perf.add(n.PERF_REPORT_CUSTOM_KEY.KEYBOARD_EVOKE,{value:100,success:1,pageName:n.PAGES.before}):c.perf.add(n.PERF_REPORT_CUSTOM_KEY.KEYBOARD_EVOKE,{value:100,success:0,pageName:n.PAGES.before}))},onNavBackIconTap:function(){var a=getCurrentPages();(0,o.clearWaimaiPosCache)(),a&&1===a.length?t.redirectTo({url:n.HOME_PAGE_PATH}):t.navigateBack({delta:1})}});
},{isPage:true,isComponent:true,currentFile:'search/pages/before-search/before-search.js'});require("search/pages/before-search/before-search.js");