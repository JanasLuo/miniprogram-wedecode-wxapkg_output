$gwx47_XC_106=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_106 || [];
function gz$gwx47_XC_106_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_106_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_106_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_106_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'search-result-page '],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'searchResultStatus']],[1,0]],[[2,'<='],[[6],[[7],[3,'currentRecommendList']],[3,'length']],[1,0]]],[1,'bg-white']]])
Z([a,[3,'search-result-container more-margin '],[[2,'?:'],[[2,'==='],[[7],[3,'searchResultStatus']],[1,1]],[1,'search-result-container-show'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isError']]],[[2,'==='],[[7],[3,'searchResultStatus']],[1,0]]],[1,'search-result-container-empty'],[1,'']]])
Z([3,'search-result-list'])
Z([3,'searchResultList'])
Z([[7],[3,'block_level_loading']])
Z([3,'roo-pageLoading'])
Z([3,'blockLoading'])
Z([3,'search-result-loading-end'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'has_next_page']],[[2,'!'],[[7],[3,'block_level_loading']]]],[[2,'&&'],[[2,'==='],[[7],[3,'searchResultStatus']],[1,1]],[[2,'!'],[[7],[3,'isLogin']]]]])
Z([3,'block_level_class'])
Z([[7],[3,'loadingMoreMessage']])
Z([3,'loadmore'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'has_next_page']],[1,false]],[[2,'==='],[[7],[3,'searchResultStatus']],[1,1]]])
Z([3,'onFeedbackClick'])
Z([3,'search-result-empty-feedback-btn'])
Z([3,'search-result-empty-arrow'])
Z([3,'http://p0.meituan.net/scarlett/42d24f927834dd0a10095a6c9e5d9511371.png'])
Z([[2,'==='],[[7],[3,'searchResultStatus']],[1,1]])
Z([[7],[3,'extraData']])
Z([[7],[3,'type']])
Z([[7],[3,'currentRecommendList']])
Z([[6],[[7],[3,'recommendListEnum']],[3,'hasResult']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isError']]],[[2,'==='],[[7],[3,'searchResultStatus']],[1,0]]])
Z([3,'search-result-empty-container'])
Z([3,'search-result-empty-container common_banner_style'])
Z([3,'$base_imageOnError'])
Z([3,'search-result-empty-icon'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'main_resource']],[[6],[[7],[3,'main_resource']],[3,'no_result_remind_icon']]],[1,'https://p1.meituan.net/travelcube/3d78dca88af536428b60097ecbe19ca873525.png']])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[18])
Z(z[19])
Z(z[20])
Z([[6],[[7],[3,'recommendListEnum']],[3,'noResult']])
Z([[7],[3,'isError']])
Z([3,'onErrorViewBtnCLick'])
Z([3,'onErrorViewRefreshClick'])
Z([1,true])
Z([1,9])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_106_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_106_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_106=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_106=true;
var x=['./waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_106_1()
var oPPB=_n('view')
_rz(z,oPPB,'class',0,e,s,gg)
var hSPB=_n('view')
_rz(z,hSPB,'class',1,e,s,gg)
var cUPB=_mz(z,'VirtualList',['class',2,'id',1],[],e,s,gg)
_(hSPB,cUPB)
var oTPB=_v()
_(hSPB,oTPB)
if(_oz(z,4,e,s,gg)){oTPB.wxVkey=1
var oVPB=_mz(z,'roo-mini-dy-loading',['visible',-1,'className',5,'type',1],[],e,s,gg)
_(oTPB,oVPB)
}
var lWPB=_n('view')
_rz(z,lWPB,'class',7,e,s,gg)
var aXPB=_v()
_(lWPB,aXPB)
if(_oz(z,8,e,s,gg)){aXPB.wxVkey=1
var tYPB=_mz(z,'roo-mini-dy-loading',['visible',-1,'className',9,'msg',1,'type',2],[],e,s,gg)
_(aXPB,tYPB)
}
else if(_oz(z,12,e,s,gg)){aXPB.wxVkey=2
var b1PB=_mz(z,'view',['bind:tap',13,'class',1],[],e,s,gg)
var o2PB=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(b1PB,o2PB)
_(aXPB,b1PB)
var eZPB=_v()
_(aXPB,eZPB)
if(_oz(z,17,e,s,gg)){eZPB.wxVkey=1
var x3PB=_mz(z,'RecommendationList',['extraData',18,'pageType',1,'recommendList',2,'recommendListType',3],[],e,s,gg)
_(eZPB,x3PB)
}
eZPB.wxXCkey=1
eZPB.wxXCkey=3
}
aXPB.wxXCkey=1
aXPB.wxXCkey=3
aXPB.wxXCkey=3
_(hSPB,lWPB)
oTPB.wxXCkey=1
oTPB.wxXCkey=3
_(oPPB,hSPB)
var fQPB=_v()
_(oPPB,fQPB)
if(_oz(z,22,e,s,gg)){fQPB.wxVkey=1
var o4PB=_n('view')
_rz(z,o4PB,'class',23,e,s,gg)
var f5PB=_n('view')
_rz(z,f5PB,'class',24,e,s,gg)
var c6PB=_mz(z,'image',['binderror',25,'class',1,'src',2],[],e,s,gg)
_(f5PB,c6PB)
var h7PB=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var o8PB=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(h7PB,o8PB)
_(f5PB,h7PB)
_(o4PB,f5PB)
var c9PB=_mz(z,'RecommendationList',['extraData',32,'pageType',1,'recommendList',2,'recommendListType',3],[],e,s,gg)
_(o4PB,c9PB)
_(fQPB,o4PB)
}
var cRPB=_v()
_(oPPB,cRPB)
if(_oz(z,36,e,s,gg)){cRPB.wxVkey=1
var o0PB=_mz(z,'roo-mini-dy-errorview',['bind:onBtnClick',37,'bind:onRefreshClick',1,'fixed',2,'type',3],[],e,s,gg)
_(cRPB,o0PB)
}
fQPB.wxXCkey=1
fQPB.wxXCkey=3
cRPB.wxXCkey=1
cRPB.wxXCkey=3
_(r,oPPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_106";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_106();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.wxml'] = [$gwx47_XC_106, './waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.wxml'] = $gwx47_XC_106( './waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.js";define("waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../../_migration_/waimai-bargain-sub1/packages/bargain/api/urls.js"),i=e(require("../../../../../../../waimai-bargain-sub1/components/webp/webp.js")),o=e(require("../../../../../../../waimai-bargain-sub1/adapter/base/baseComponent/index.js")),u=e(require("../../../../../../../waimai-bargain-sub1/adapter/loginService/index.js")),c=e(require("../../../../../../../waimai-bargain-sub1/adapter/globalData/getAppPHF.js")),l=require("../../../../../../../waimai-bargain-sub1/pages/index/utils/navigateToPhfMp.js"),p=e(require("../../../../../../../waimai-bargain-sub1/adapter/apiHooks/index.js")),h=e(require("../../../../../../../waimai-bargain-sub1/adapter/globalData/globalPHF.js")),d=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0}),g=require("../../../../../../../waimai-bargain-sub1/npm/promise-polyfill/promise.js");(0,o.default)({properties:{keyword:{type:String,value:""},showSearchResult:{type:Boolean,value:!1,observer:function(e){var t=this;return s(r().mark((function a(){return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!e||!t.properties.keyword){a.next=8;break}return a.next=3,t.init();case 3:return a.next=5,t.render();case 5:t.onShow(),a.next=9;break;case 8:t.init();case 9:case"end":return a.stop()}}),a)})))()}},searchSource:{type:Number}},data:{isError:!1,errorCode:null,searchResultStatus:-2,has_next_page:!0,currentRecommendList:[],extraData:{},recommendListEnum:{noResult:0,hasResult:1},main_resource:null,block_level_loading:!0,isLogin:!1,loadingMoreMessage:"上拉加载更多..."},lifetimes:{attached:function(){this.initThisData()},ready:function(){var e=this;this.getSearchResultListComp(),this.initSearchResultListComp(),(0,c.default)().eventBus.on("user:login",(function(){e.setData({isLogin:!0}),e.shouldRefreshResult=!0})),this.onReachBottomObserver=this.$base.on("onReachBottom",(function(){e.onReachBottomCB()}),"PAGE"),this.onScrollObserver=this.$base.on("onPageScroll",(function(t){var a=t.scrollTop;e.scrollTop=a}),"PAGE")},detached:function(){(0,c.default)().eventBus.off("user:login"),this.shouldRefreshResult=!1,this.$base.off(this.onReachBottomObserver),this.$base.off(this.onScrollObserver)}},methods:{init:function(){var e=this;return new g((function(t){e.type=null,e.pageOptions=null,e.search_global_id="",e.currentSearchResultList=[],e.searchResultStatus=-2,e.setData({isError:!1,errorCode:null,searchResultStatus:-2,has_next_page:!1,block_level_loading:!0,currentRecommendList:[]},(function(){e.$searchResultList&&e.$searchResultList.initData(),t()}))}))},initThisData:function(){var e=this;return s(r().mark((function t(){var a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,u.default.isLogin();case 2:a=t.sent,e.userOptions={},e.setData({isLogin:a});case 4:case"end":return t.stop()}}),t)})))()},onReachBottomCB:function(){var e=this;return s(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.properties.showSearchResult){t.next=17;break}if(e.data.isLogin||!e.data.searchResultStatus){t.next=8;break}return e.jumpLoginPage=!0,t.next=5,u.default.login();case 5:t.t0=void t.sent,t.next=16;break;case 8:if(t.t1=e.data.has_next_page&&!e.loadingmore&&e.currentSearchResultList.length,!t.t1){t.next=15;break}return e.loadingmore=!0,e.isLoadingMoreInterfaceError&&e.setData({loadingMoreMessage:"上拉加载更多..."}),t.next=14,e.render(a(a({},e.pageOptions),{},{page_num:e.pageOptions.page_num+1,search_global_id:e.search_global_id}));case 14:t.t1=e.loadingmore=!1;case 15:t.t0=void t.t1;case 16:return t.abrupt("return",t.t0);case 17:case"end":return t.stop()}}),t)})))()},getSearchResultListComp:function(){this.$searchResultList=this.selectComponent("#searchResultList"),this.$searchResultList.onListReachBottom=s(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))},initSearchResultListComp:function(){var e=this,t=this.$searchResultList;t.onAppendData=function(a){var r=t.listData,s=[].concat.apply([],r);return 1===e.type?a.filter((function(e){for(var t=!1,a=0;a<s.length;a++){var r=((s[a]||{}).json_data||{}).poi_info||{},n=r.poi_id_str,i=r.poi_id,o=((e||{}).json_data||{}).poi_info||{},u=o.poi_id_str,c=o.poi_id;if(n&&u&&n===u){t=!0;break}if(i&&c&&i===c){t=!0;break}}return!t})):a.filter((function(e){for(var t=!1,a=0;a<s.length;a++){var r=s[a];if(r&&r.json_data&&r.json_data.spu_info&&e&&e.json_data&&e.json_data.spu_info&&r.json_data.spu_info.id===e.json_data.spu_info.id){t=!0;break}}return!t}))}},getFetchSearchResultParams:function(e){var t=this.properties.keyword;return t||this.$base.logan({content:"search",extra:"搜索详情接口keyword为空 getFetchSearchResultParams: ".concat(t)}),e&&(this.pageOptions=e),a(a({keyword:t},this.userOptions),this.pageOptions)},fetchSearchResultData:function(){var e=arguments,a=this;return s(r().mark((function s(){var i,o,u,c,l,p;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.length>0&&void 0!==e[0]?e[0]:{page_num:0,page_size:20,search_global_id:""},r.next=3,h.default.mmb.location.getLocation({_phf:{locType:"chosen"}});case 3:return o=a.getFetchSearchResultParams(i),r.next=6,(0,n.searchDetail)(o);case 6:return u=r.sent,c=t(u,2),l=c[0],p=c[1],r.abrupt("return",[l,p]);case 11:case"end":return r.stop()}}),s)})))()},onShow:function(){this.$base.lxpd();var e=this.setLxParams();1===this.type?this.$base.lxpv("c_waimai_b13ydzcb",{custom:e}):2===this.type?this.$base.lxpv("c_waimai_n24xrpnm",{custom:e}):this.$base.lxpv("c_waimai_r61q19u0",{custom:e})},setLxParams:function(){var e=this.properties,t=e.keyword,a=e.searchSource;return{status:1===this.searchResultStatus?1:0,source:2===a?1:2,input:t}},render:function(e){var a=this;return s(r().mark((function n(){return r().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",new g(function(){var n=s(r().mark((function s(n){var i,o,u,c;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,a.data.has_next_page&&!a.currentSearchResultList.length&&a.setData({block_level_loading:!0}),d.showNavigationBarLoading(),r.next=4,a.fetchSearchResultData(e);case 4:return i=r.sent,o=t(i,2),o[0],u=o[1],a.data.block_level_loading&&a.setData({block_level_loading:!1}),r.next=11,a.processSearchResultData(u);case 11:d.hideNavigationBarLoading(),c={input:a.properties.keyword,searchglobal_id:a.search_global_id},!a.isLoadingMoreInterfaceError&&a.$searchResultList.appendData(e&&e.page_num||0,a.currentSearchResultList,c),a.setData({extraData:c}),a.triggerEvent("setStatus"),n(),r.next=21;break;case 16:if(r.prev=16,r.t0=r.catch(0),d.hideNavigationBarLoading(),a.data.block_level_loading&&a.setData({block_level_loading:!1}),a.loadingmore=!1,!e||0===e.page_num){r.next=20;break}return r.abrupt("return",void d.showToast({title:"网络开小差，请稍后重试~"}));case 20:a.$base.warn("search-result_搜索结果出现兜底","L"),a.setError(r.t0,n);case 21:case"end":return r.stop()}}),s,null,[[0,16]])})));return function(e){return n.apply(this,arguments)}}()));case 1:case"end":return n.stop()}}),n)})))()},processSearchResultData:function(e){var t=this;return new g((function(a){var r=e.type,s=e.search_list,n=e.recommend_list,i=e.search_global_id,o=e.buriedPoint,u=e.main_resource,c=e.expStids,l=e.has_next_page;t.isLoadingMoreInterfaceError=!1;var p="上拉加载更多...";r!==t.type&&(0===r&&!0===t.loadingmore?(t.isLoadingMoreInterfaceError=!0,l=!0,p="加载失败，请上拉重试...",t.pageOptions.page_num=t.pageOptions.page_num-1,t.logErrorMv(r,o)):(t.type=r,t.$searchResultList.initData())),t.currentSearchResultList=t.isLoadingMoreInterfaceError?t.currentSearchResultList:t.processSearchListData(s,o)||[];var h=t.processSearchListData(n,o)||[];t.search_global_id=i,t.searchResultStatus=t.isLoadingMoreInterfaceError?t.searchResultStatus:t.currentSearchResultList.length?1:0,a();var d=t.handleExpData(c);t.$base.setObserverData("experiment",d),t.setData({type:r,isError:!1,errorCode:null,currentRecommendList:h,main_resource:u,loadingMoreMessage:p},(function(){setTimeout((function(){t.setData({has_next_page:l,searchResultStatus:t.searchResultStatus})}),300)}))}))},handleExpData:function(e){var t=(e||{}).SEARCH_GROUP_API;return a({},t||{})},logErrorMv:function(e,t){var a=1===this.type?"b_waimai_ylzl1njs_mv":"b_waimai_lf1j12u0_mv",r=1===this.type?"c_waimai_b13ydzcb":"c_waimai_n24xrpnm";this.$base.lxmv(a,r,{input:this.data.keyword,next_page_type:e,page_index:this.pageOptions.page_num+1,page_type:this.type,search_log_id:null==t?void 0:t.searchLogId,searchglobal_id:null==t?void 0:t.searchGlobalId})},processSearchListData:function(e,t){return e&&e.length?e.map((function(e){var r=e.json_data.spu_info&&e.json_data.spu_info[0]||{};return r.picture=(0,i.default)(r.picture,"200,200"),t&&e.json_data&&(e.json_data.buriedPoint=t),1===e.type?e:a(a({},e),{},{json_data:a(a({},e.json_data),{},{spu_info:r})})})):[]},setError:function(e,t){e.code,e.msg;this.searchResultStatus=-1,this.setData({isError:!0,errorCode:9,searchResultStatus:-1},t)},onErrorViewBtnCLick:function(){p.default.switchTab({url:"/pages/index/index"})},onErrorViewRefreshClick:function(){this.init(),this.render()},onFeedbackClick:function(){0===this.searchResultStatus?this.$base.lxmc("b_waimai_76hzq5rc_mc","",{}):this.$base.lxmc("b_waimai_dg7cu76b_mc","",{status:3===this.type?3:2===this.type?1:2});var e="/packages/bargain/bargain-feedback/index/index?initOptions=".concat(JSON.stringify({selectType:"802",adviseInput:"【搜索反馈】"}));(0,l.navigateToPhfMp)(e,this.$base)},refreshSearchResult:function(){var e=this;return s(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.shouldRefreshResult){t.next=8;break}return t.next=3,e.init();case 3:return t.next=5,e.render();case 5:e.data.isError||(e.shouldRefreshResult=!1),t.next=9;break;case 8:e.jumpLoginPage&&(e.jumpLoginPage=!1,d.pageScrollTo({scrollTop:e.scrollTop-15,duration:0,complete:function(){}}));case 9:case"end":return t.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.js'});require("waimai-bargain-sub2/packages/bargain/search/search/components/search-result/index.js");