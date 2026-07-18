$gwx78_XC_116=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_116 || [];
function gz$gwx78_XC_116_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_116_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_116_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_116_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'homepage-container '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'lists']],[3,'length']]],[1,'homepage-container_empty'],[1,'']]])
Z([3,'clickTab'])
Z([3,'initTab'])
Z([3,'selectItem'])
Z([[7],[3,'cateId']])
Z([1,false])
Z([a,[3,'poi-list-container '],[[2,'?:'],[[7],[3,'hasExternalList']],[1,'poi-list-container__extra'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'nonScrollable']],[1,'poi-list-container__forbid-scroll'],[1,'']]])
Z([[7],[3,'tipUrl']])
Z(z[7])
Z([3,'categoryTipVisible'])
Z([[7],[3,'lists']])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,0]])
Z([3,'mgeClickPOI'])
Z([[7],[3,'isFromDistrict']])
Z([[7],[3,'isOffsite']])
Z(z[11])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z(z[11])
Z(z[17])
Z([a,[3,'loadmore '],[[2,'?:'],[[2,'==='],[[7],[3,'ismt']],[1,'self']],[1,'loadmore_dppoi'],[1,'']]])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[7],[3,'hasMore']],[[6],[[7],[3,'lists']],[3,'length']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasMore']]],[[6],[[7],[3,'lists']],[3,'length']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'lists']],[3,'length']]],[[2,'!'],[[7],[3,'isLoading']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowDeal']]],[[2,'==='],[[7],[3,'ismt']],[1,'self']]])
Z([[2,'!=='],[[7],[3,'source']],[1,'weChat_mt']])
Z([3,'clickShareBtn'])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_116_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_116_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_116=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_116=true;
var x=['./ticket/pages/poilist/poilist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_116_1()
var tUFB=_n('view')
_rz(z,tUFB,'class',0,e,s,gg)
var eVFB=_mz(z,'filter-tab',['bind:clickTab',1,'bind:initTab',1,'bind:selectItem',2,'cateId',3,'isCustomNavBar',4],[],e,s,gg)
_(tUFB,eVFB)
var bWFB=_n('view')
_rz(z,bWFB,'class',6,e,s,gg)
var oXFB=_v()
_(bWFB,oXFB)
if(_oz(z,7,e,s,gg)){oXFB.wxVkey=1
var xYFB=_mz(z,'safe-tips',['imgUrl',8,'key',1],[],e,s,gg)
_(oXFB,xYFB)
}
var oZFB=_v()
_(bWFB,oZFB)
var f1FB=function(h3FB,c2FB,o4FB,gg){
var o6FB=_n('view')
var l7FB=_v()
_(o6FB,l7FB)
if(_oz(z,12,h3FB,c2FB,gg)){l7FB.wxVkey=1
var t9FB=_mz(z,'poi-card',['bind:mgeClickPOI',13,'isFromDistrict',1,'isOffsite',2,'poiIndex',3,'poiInfo',4],[],h3FB,c2FB,gg)
_(l7FB,t9FB)
}
var a8FB=_v()
_(o6FB,a8FB)
if(_oz(z,18,h3FB,c2FB,gg)){a8FB.wxVkey=1
var e0FB=_mz(z,'poi-album',['poiIndex',19,'poiInfo',1],[],h3FB,c2FB,gg)
_(a8FB,e0FB)
}
l7FB.wxXCkey=1
l7FB.wxXCkey=3
a8FB.wxXCkey=1
a8FB.wxXCkey=3
_(o4FB,o6FB)
return o4FB
}
oZFB.wxXCkey=4
_2z(z,10,f1FB,e,s,gg,oZFB,'item','index','{{index}}')
var bAGB=_n('view')
_rz(z,bAGB,'class',21,e,s,gg)
var oBGB=_v()
_(bAGB,oBGB)
if(_oz(z,22,e,s,gg)){oBGB.wxVkey=1
var cFGB=_n('component-loading')
_(oBGB,cFGB)
}
var xCGB=_v()
_(bAGB,xCGB)
if(_oz(z,23,e,s,gg)){xCGB.wxVkey=1
}
var oDGB=_v()
_(bAGB,oDGB)
if(_oz(z,24,e,s,gg)){oDGB.wxVkey=1
}
var fEGB=_v()
_(bAGB,fEGB)
if(_oz(z,25,e,s,gg)){fEGB.wxVkey=1
var hGGB=_n('empty-list')
_(fEGB,hGGB)
}
oBGB.wxXCkey=1
oBGB.wxXCkey=3
xCGB.wxXCkey=1
oDGB.wxXCkey=1
fEGB.wxXCkey=1
fEGB.wxXCkey=3
_(bWFB,bAGB)
oXFB.wxXCkey=1
oXFB.wxXCkey=3
_(tUFB,bWFB)
_(r,tUFB)
var lSFB=_v()
_(r,lSFB)
if(_oz(z,26,e,s,gg)){lSFB.wxVkey=1
}
var aTFB=_v()
_(r,aTFB)
if(_oz(z,27,e,s,gg)){aTFB.wxVkey=1
var oHGB=_n('share-btn')
_rz(z,oHGB,'bind:clickShareBtn',28,e,s,gg)
_(aTFB,oHGB)
}
lSFB.wxXCkey=1
aTFB.wxXCkey=1
aTFB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_116";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_116();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/poilist/poilist.wxml'] = [$gwx78_XC_116, './ticket/pages/poilist/poilist.wxml'];else __wxAppCode__['ticket/pages/poilist/poilist.wxml'] = $gwx78_XC_116( './ticket/pages/poilist/poilist.wxml' );
	;__wxRoute = "ticket/pages/poilist/poilist";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/poilist/poilist.js";define("ticket/pages/poilist/poilist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),i=require("../../common/tool/img-filter.js"),e=l(require("./poilist.action")),a=l(require("../../common/lxLog")),s=l(require("../../controller/index")),o=l(require("../../common/WXAPI")),n=l(require("../../common/first-screen-calc")),r=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js");function l(t){return t&&t.__esModule?t:{default:t}}function c(){return(c=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a])}return t}).apply(this,arguments)}var d=s.default.getInstance(),u=global.TripLibs.owl.page,f="https://p0.meituan.net/codeman/2c14f82c5a43123122743dafe4f63118363.png",h={data:{source:d.get("source"),cateId:-1,cityId:1,isOffsite:!1,lists:[],hasMore:!0,isLoading:!0,ismt:"self",isFromDistrict:!1,locationId:0,offset:0,selectedFilter:{},hasExternalList:!1,nonScrollable:!1,tipUrl:""},selectedFilter:{},onLoad:function(t){var i=this;if(this.firstScreenCalc=new n.default({pageName:"poilist",hasPreload:!1,count:1}),this.firstScreenCalc&&this.firstScreenCalc.calc){var e=(new Date).getTime();this.firstScreenCalc.calc(e)}a.default.pageView("c_travel_8fnap1nl",{page_type:"poilist"}),this.setPageTitle(),this.data.isFromDistrict="isFromDistrict"===t.origin,this.data.locationId=t.locationId||0;var s=d.get("source"),o=d.get("$city")||{};d.getCityId().then((function(e){var a=d.get("$location")||{};a.cityId=a.cityId||e.id;var n=o.id!==a.cityId,r=0;"weChat_dp"===s?(r=e.id,d.set("$city",{id:e.id||o.id||"",lat:e.lat||o.lat||"",lng:e.lng||o.lng||"",name:e.name||o.name||"",pinyin:e.pin||o.piniyn||""})):(d.set("$city",c({},e)),d.set("locatedCityId",e&&e.id||1)),i.setData({cateId:t.id||-1,cityId:r||o.id||1,ismt:d.get("scopeName"),isFromDistrict:i.data.isFromDistrict,locationId:i.data.locationId,isOffsite:n}),i.init(t.id)})).catch((function(){i.setData({cateId:t.id||-1,cityId:o.id||1,ismt:d.get("scopeName"),isFromDistrict:i.data.isFromDistrict,locationId:i.data.locationId}),i.init(t.id)})),this.cateName=decodeURIComponent(t.name),a.default.moduleView("b_travel_l004jmik_mv")},setPageTitle:function(){"weChat_mt"===d.get("source")&&t.setNavigationBarTitle({title:"景点门票"})},gotoDetail:function(t){void 0===t&&(t={});var i=t.currentTarget&&t.currentTarget.dataset||{},e=i.poiid,a=i.shopuuid;(e||a)&&o.default.navigateTo({url:"/mpvue-pages/pages/poi/poi?poiId="+e+"&shopuuid="+(a||"")})},initData:function(t){void 0===t&&(t=-1),this.state={loaded:0,total:0,hasMore:!0},this.selectedFilter={cateId:t,areaId:-1,sort:"smart",buyCanUse:-1},this.data.lists=[],this.setData({lists:[],isLoading:!0,hasMore:!0,offset:0})},init:function(t){this.initData(t),this.data.isFromDistrict?this.getDistrictPoiList():this.getPoiList()},getPoiList:function(){var e=this;t.stopPullDownRefresh(),this.setData({isLoading:!0});var a={cityId:this.data.cityId,selectedCityId:d.get("$city").id,limit:20,offset:this.state.loaded,source:d.get("source")};d.silentLogin().then((function(){})).catch((function(){})).then((function(){e.getSelectedPoiList(c({},a,e.selectedFilter)).then((function(t){if(t){if(t.count&&t.poiResults&&t.poiResults.length){var a=t.infoBar||"";e.state.loaded+=t.poiResults.length,e.state.total=t.count;var s=e.state.loaded<e.state.total;t.poiResults.forEach((function(t){t.frontImg=(0,i.fitImg)(t.frontImg,80,{forceJPEG:!0})||f,t.solds=t.consumers})),e.data.lists=e.data.lists.concat(t.poiResults),e.metricsFMP({hasMore:s,isLoading:!1,lists:e.data.lists,tipUrl:a},(function(){return e.firstScreenCalc.calc(null,Date.now())}))}}else e.setData({isLoading:!1,hasMore:!1})}))}))},initTab:function(t){this.data.hasExternalList=Boolean(t.detail),this.setData({hasExternalList:this.data.hasExternalList})},clickTab:function(t){var i=t.detail;this.setData({nonScrollable:i})},selectItem:function(t){var i=this;this.initData();var e=t.detail||{},a=e.nonScrollable;this.data.hasExternalList=e.hasExternalList||!1,this.selectedFilter=e.selectedFilters,this.setData({nonScrollable:a,hasExternalList:this.data.hasExternalList},(function(){i.getPoiList()}))},onReachBottom:function(){this.data.isFromDistrict?this.getDistrictPoiList():this.data.nonScrollable||this.getPoiList()},getDistrictPoiList:function(){var i=this,e={cityId:this.data.cityId,locationId:this.data.locationId,limit:20,offset:this.data.offset,userid:t.getStorageSync("userid")||null,source:d.get("source")};this.getDistrictPoiLists(e).then((function(e){i.data.hasMore&&(e.list&&e.list.length&&(i.data.offset+=e.list.length,e.list.forEach((function(t){t.frontImg=t.frontImg?t.frontImg.replace(/w\.h/,"224.196"):f,t.solds=t.consumers?t.consumers:"",i.data.lists.push(t)}))),i.setData({offset:i.data.offset,isLoading:!1,hasMore:!e.isEnd,lists:i.data.lists}),t.stopPullDownRefresh())}),(function(){t.stopPullDownRefresh()}))},onShareAppMessage:function(){var t=this.data.lists[0]&&this.data.lists[0].frontImg||"";return{title:this.cateName+"安心玩",imageUrl:t}},clickShareBtn:function(){a.default.moduleClick("b_travel_l004jmik_mc")}};(0,r.page)((0,e.default)(h),u);
},{isPage:true,isComponent:true,currentFile:'ticket/pages/poilist/poilist.js'});require("ticket/pages/poilist/poilist.js");