$gwx80_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_0 || [];
function gz$gwx80_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'historySearch'])
Z([[2,'&&'],[[7],[3,'searchHistoryList']],[[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]]])
Z([3,'history'])
Z([3,'onDelHistoryTap'])
Z([3,'del-icon-wrapper'])
Z([3,'del-icon'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/clear%403x.png'])
Z([[7],[3,'searchHistoryList']])
Z([3,'index'])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'label'])
Z([3,'hotSearch'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'hotwordList']],[[2,'>'],[[6],[[7],[3,'hotwordList']],[3,'length']],[1,0]]],[[6],[[7],[3,'hotwordList']],[1,0]]],[[6],[[6],[[7],[3,'hotwordList']],[1,0]],[3,'query']]])
Z([[7],[3,'hotwordList']])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'searchRank'])
Z([[7],[3,'inputValue']])
Z([[7],[3,'options']])
Z([[7],[3,'placeholder']])
Z([[7],[3,'rankList']])
Z([[7],[3,'source']])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'fst-root'])
Z([[7],[3,'segmentsV2']])
Z([[6],[[7],[3,'item']],[3,'template']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'searchHistoryList',[[7],[3,'searchHistoryList']]]],[[8],'hotwordList',[[7],[3,'hotwordList']]]],[[8],'rankList',[[7],[3,'rankList']]]],[[8],'inputValue',[[7],[3,'inputValue']]]],[[8],'placeholder',[[7],[3,'placeholder']]]],[[8],'options',[[7],[3,'options']]]],[[8],'source',[[7],[3,'source']]]])
Z(z[26])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_0=true;
var x=['./search/components/component-before-search/before-search.wxml','../../tpls/label/label.wxml'];d_[x[0]]={}
d_[x[0]]["historySearch"]=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var b=x[0]+':historySearch'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/component-before-search/before-search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var fE=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
var tM=_oz(z,10,cI,oH,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,9,cI,oH,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],1,524)
return oJ
}
cF.wxXCkey=2
_2z(z,7,hG,e,s,gg,cF,'item','index','index')
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["hotSearch"]=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var b=x[0]+':hotSearch'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/component-before-search/before-search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,12,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,16,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,15,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,898)
return hG
}
xC.wxXCkey=2
_2z(z,13,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["searchRank"]=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var b=x[0]+':searchRank'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/component-before-search/before-search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'search-rank',['inputValue',18,'options',1,'placeholder',2,'rankList',3,'source',4],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,1)
var cI=_mz(z,'view',['capture-bind:touchstart',23,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
var xQ=_oz(z,28,tM,aL,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,27,tM,aL,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],1,1376)
return eN
}
oJ.wxXCkey=2
_2z(z,25,lK,e,s,gg,oJ,'item','index','{{item.template}}')
_(r,cI)
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-before-search/before-search.wxml'] = [$gwx80_XC_0, './search/components/component-before-search/before-search.wxml'];else __wxAppCode__['search/components/component-before-search/before-search.wxml'] = $gwx80_XC_0( './search/components/component-before-search/before-search.wxml' );
	;__wxRoute = "search/components/component-before-search/before-search";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-before-search/before-search.js";define("search/components/component-before-search/before-search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),r=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var o=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),s=r(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),n=require("../../utils/index"),c=require("../../utils/preload.js"),d=require("../../utils/constant.js"),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),h=r(require("../../utils/wx")),p=require("../../utils/login"),l=getApp(),E=d.BURIED_POINT_KEY.beforeSearch.cid,_={properties:{placeholder:{type:String},inputValue:{type:String},options:{type:Object},source:{type:Number}},data:{hotWordTitle:"猜你想找",hotwordList:[],searchHistoryTitle:"历史搜索",searchHistoryList:[],fillRestPage:""},perfSetComponentConfig:function(){return{useCurrentSelectQuery:!0}},lifetimes:{created:function(){this.reportLock=!1},attached:function(){this.reportLock=!0,this.initPosition(),this.getRequestData(),this.getHistoryData()},detached:function(){}},pageLifetimes:{show:function(){this.reportLock?this.reportLock=!1:(this.getHistoryData(),this.reportHotwordListMV(this.data.hotwordList,this.data.hotWordTitle))}},methods:{initPosition:function(){var t=l.getMenuRect(l.globalData.sysInfo||i.getSystemInfoSync()).top;this.setData({fillRestPage:"height: calc(100vh - ".concat(t,"px - 62rpx);")})},getRequestData:function(){var t,i=this;l.globalData.REQUEST_BEFORESEARCH_WITH_PRELOAD?(t=l.globalData.REQUEST_BEFORESEARCH_WITH_PRELOAD,l.globalData.REQUEST_BEFORESEARCH_WITH_PRELOAD=null):t=Promise.all([(0,n.getCitiesInfo)(),(0,p.getAuthInfo)()]).then((function(t){var i=a(t,2),r=i[0],o=i[1],s=r.localCityInfo,n=void 0===s?{}:s,c=r.offsiteCityInfo,h=void 0===c?{}:c,p={version_name:"12.0.206",uuid:o.uuid||"",userid:o.userId||-1,userid64:o.userId||-1,appType:"wx_xiaochengxu",utm_medium:"android",supportSplitHistory:2,ci:h.id||1,mypos:"".concat(n.lat||-1,",").concat(n.lng||-1)};return(0,u.request)(e(e({},d.requestOptions),{},{url:"https://apimobile.meituan.com".concat("/group/v1/deal/searchpage/hotword/city/divide/hotrecommend/",p.ci),data:e(e({},p),o.privacyStatus)}))})),t.then((function(t){var e=t&&t.data&&t.data.data&&t.data.data.segmentsV2||[],a=i.getGuessData(e),r=i.getRankData(e);i.metricsSetData({segmentsV2:e,hotwordList:a},(function(){i.metricsSetData({rankList:r},(function(){var t=setInterval((function(){clearInterval(t),i.reportHotwordListMV(i.data.hotwordList,i.data.hotWordTitle),i.reportLock=!1}),100)}),{key:d.METRICS_KEY.BEFORE_SEARCH.search_rank})}),{key:d.METRICS_KEY.BEFORE_SEARCH.hot_word,fmp:!0,fmpParams:{key:d.METRICS_KEY.BEFORE_SEARCH.FMP}})})).catch((function(t){console.error("requestHotwordList error==>",t)}))},getGuessData:function(t){var a=this,i=(((t||[]).filter((function(t){return"hotSearch"===t.template}))[0]||{}).hotwordSegments||[]).filter((function(t){return"default"===t.template}))[0]||{},r=[];return i&&i.items&&i.items.length>0&&(r=i.items.map((function(t,i){return e(e({},t),{},{tag:JSON.stringify(t._statTag),from:"hotwordList",index:i,title:a.data.hotWordTitle})}))),r},getRankData:function(t){return((t||[]).filter((function(t){return"searchRank"===t.template}))[0]||{}).hotwordSegments||[]},getHistoryData:function(){var t,a=this;try{t=i.getStorageSync(d.STORAGE_KEY.searchHistory)||[]}catch(e){t=[]}var r=t.map?t.map((function(t,a){return e(e({},t),{},{from:"historyList",index:a,title:"历史搜索"})})):[];this.metricsSetData({searchHistoryList:r},(function(){var t=setInterval((function(){clearInterval(t),a.reportSearchHistoryListMV(a.data.searchHistoryList,a.data.searchHistoryTitle)}),100)}),{key:d.METRICS_KEY.BEFORE_SEARCH.history_word})},onDelHistoryTap:function(){try{i.removeStorageSync(d.STORAGE_KEY.searchHistory)}catch(t){console.log("remove storage failed",t)}this.setData({searchHistoryList:[]}),this.reportDelHistoryMC()},onLabelTap:function(t){var a="";switch(t.currentTarget.dataset.item.from){case"hotwordList":a="hotwordList";break;case"historyList":default:a="historyList"}this.reportLabelTapMcAndGoTo(e(e({},t.currentTarget.dataset.item),{},{source:"pingtai",from:a}))},reportHotwordListMV:function(e,a){var i=this,r=this.data.options.entrance;(e||[]).forEach((function(e,o){var n={searchkey:e.query||d.DEFAULT_VALUES.searchkey,keyword:i.data.inputValue||i.data.placeholder||d.DEFAULT_VALUES.searchkey,entrance:r||1,source:1,cate_id:i.data.options&&i.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MV,"new"),trace:e.tag,title:a,index:o,type:"default",button_name:e.word,id:d.DEFAULT_VALUES.id};s.default.moduleView(d.BURIED_POINT_KEY.beforeSearch.historyRecMV,n,{cid:E})}))},reportSearchHistoryListMV:function(e,a){var i=this,r=this.data.options.entrance;e.forEach((function(e,o){var n={searchkey:e.query||d.DEFAULT_VALUES.searchkey,keyword:i.data.inputValue||i.data.placeholder||d.DEFAULT_VALUES.searchkey,entrance:r||1,source:3,cate_id:e.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MV,"new"),trace:e.tag||{},title:a,index:o,type:e.poiid?"poi":"default",button_name:e.query,id:e.poiid||d.DEFAULT_VALUES.id};s.default.moduleView(d.BURIED_POINT_KEY.beforeSearch.historyRecMV,n,{cid:E})}))},reportDelHistoryMC:function(){var e=this.data.options.entrance,a={searchkey:d.DEFAULT_VALUES.searchkey,keyword:this.data.inputValue||this.data.placeholder||d.DEFAULT_VALUES.searchkey,entrance:e||1,cate_id:this.data.options&&this.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_DELETE_HISTORY_MC,"new")};s.default.moduleClick(d.BURIED_POINT_KEY.beforeSearch.clearHistoryMC,a,{cid:E})},reportLabelTapMcAndGoTo:function(e){var a=this.data.options.entrance;if(e.query){var i=e.query,r=e.icon,o=e.poiid,u=e.showtype,p=e.cate,_=e.from,y=e.word,f=e.index,m=e.title,S=e.tag,A=e.sug_template,T=e.cateid,L=e.channelJump,g=e._jumpNeed,R=e._type,D=e.wmid;this.data.source="historyList"===_?3:"hotwordList"===_?1:this.data.source;var w={searchkey:i,keyword:this.data.inputValue||this.data.placeholder||"",entrance:a||1,source:this.data.source||8,cate_id:this.data.options&&this.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MC,"new"),trace:S||{},title:m,index:f,type:o?"poi":"default",button_name:y||i,id:o||d.DEFAULT_VALUES.id},C={};C[E]={bid:d.BURIED_POINT_KEY.beforeSearch.historyRecMC,searchkey:i,keyword:this.data.inputValue||this.data.placeholder||"",entrance:a||1,source:this.data.source,cate_id:this.data.options&&this.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MC,"new"),trace:S||{},title:m,index:f,type:o?"poi":"default",button_name:y||i,id:o||d.DEFAULT_VALUES.id},s.default.setTagWithCtx((0,n.getPageCtx)(),"group",C),s.default.moduleClick(d.BURIED_POINT_KEY.beforeSearch.historyRecMC,w,{cid:E}),(0,n.setHistorySearchList)({query:i,icon:r,poiid:o,showtype:u,cate:p,cateid:T,type:o?"poi":"default",channelJump:L,sug_template:A,_jumpNeed:g,_type:R,wmid:D});var I={pageName:d.PAGES.before,searchType:d.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_guide_card_label_tap},U=L&&L.iUrl||g&&g.iUrl;"guide"===R&&U&&!/^imeituan:/.test(U)?h.default.navigateTo({url:U},I):o?(0,n.gotoPoiPage)({id:o,showtype:u,cate:p,sug_template:A,wmid:D},I):(console.log("startTime: navigateTo",+new Date),(0,c.toSearchAndFetchData)({APP:l,routeType:"navigateTo",path:"/".concat(d.PAGES.result,"?q=").concat(i,"&search_source=").concat(this.data.source),options:this.data.options,keyword:i},I))}}}};(0,o.component)(_,o.fstComponent);
},{isPage:false,isComponent:true,currentFile:'search/components/component-before-search/before-search.js'});require("search/components/component-before-search/before-search.js");