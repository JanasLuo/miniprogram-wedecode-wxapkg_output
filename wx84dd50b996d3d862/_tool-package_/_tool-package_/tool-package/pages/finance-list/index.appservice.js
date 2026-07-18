$gwx10_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_33 || [];
function gz$gwx10_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindScrollToLower'])
Z([3,'page-main'])
Z([3,'80'])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'hotBrandList']],[3,'length']],[1,0]])
Z([3,'hotBrandTap'])
Z([3,'scrollIntoView'])
Z([[7],[3,'hotBrandList']])
Z([[2,'&&'],[[6],[[7],[3,'recommendData']],[3,'isEnd']],[[2,'==='],[[6],[[6],[[7],[3,'recommendData']],[3,'pageList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'recommendData']],[3,'pageList']])
Z([3,'index'])
Z([3,'toDetail'])
Z([[7],[3,'item']])
Z(z[13])
Z([[6],[[7],[3,'recommendData']],[3,'isEnd']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_33=true;
var x=['./tool-package/pages/finance-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_33_1()
var cUJ=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'lowerThreshold',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,5,e,s,gg)){oVJ.wxVkey=1
var aXJ=_mz(z,'brand-box',['bind:brandTap',6,'id',1,'list',2],[],e,s,gg)
_(oVJ,aXJ)
}
var lWJ=_v()
_(cUJ,lWJ)
if(_oz(z,9,e,s,gg)){lWJ.wxVkey=1
var tYJ=_n('list-nodata')
_(lWJ,tYJ)
}
var eZJ=_v()
_(cUJ,eZJ)
var b1J=function(x3J,o2J,o4J,gg){
var c6J=_mz(z,'finance-box',['bindtap',12,'data-item',1,'itemdata',2],[],x3J,o2J,gg)
_(o4J,c6J)
return o4J
}
eZJ.wxXCkey=4
_2z(z,10,b1J,e,s,gg,eZJ,'item','index','index')
var h7J=_n('list-loading')
_rz(z,h7J,'isEnd',15,e,s,gg)
_(cUJ,h7J)
oVJ.wxXCkey=1
oVJ.wxXCkey=3
lWJ.wxXCkey=1
lWJ.wxXCkey=3
_(r,cUJ)
var o8J=_n('app-privacy-setting')
_rz(z,o8J,'id',16,e,s,gg)
_(r,o8J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance-list/index.wxml'] = [$gwx10_XC_33, './tool-package/pages/finance-list/index.wxml'];else __wxAppCode__['tool-package/pages/finance-list/index.wxml'] = $gwx10_XC_33( './tool-package/pages/finance-list/index.wxml' );
	;__wxRoute = "tool-package/pages/finance-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance-list/index.js";define("tool-package/pages/finance-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request.js")),i=s(require("../../../utils/debounce.js")),o=s(require("../../../utils/util.js")),c=s(require("../../../service/location"));function s(e){return e&&e.__esModule?e:{default:e}}Page({data:{pageHeight:"",scrollIntoView:"",hotBrandList:[],filterItems1:[],filterItems2:[],moreData:{title:"更多推荐",linkUrl:"https://m.mall.autohome.com.cn/wowfe/zulin/list"},recommendData:{isLoading:!1,isEnd:!1,pageIndex:1,pageSize:20,pageList:[]}},onLoad:function(e){this.getLocation()},onShow:function(){var e=this;c.default.getArea().then((function(t){e.setData({cityInfo:t},(function(){var t=e.data,a=t.currentName,n=t.hotBrandList,r=t.filterItems1,i=t.filterItems2;if(e.__loaded&&"finance"===a){var o=n.length,c=r.length,s=i.length;0===o&&e.getFilterData("zhizu_home_page_brand"),c*s==0&&e.getFilterData("zhizu_home_page_hot_keyword")}}))}))},getFinanceInfo:function(e){var t=this;return n(a().mark((function n(){return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e&&"finance"===e){a.next=2;break}return a.abrupt("return");case 2:return a.next=4,t.getFilterData("zhizu_home_page_brand");case 4:return a.next=6,t.getFilterData("zhizu_home_page_hot_keyword");case 6:return a.next=8,t.getRecommendList(0);case 8:t.__loaded=!0;case 9:case"end":return a.stop()}}),n)})))()},changeCity:function(e){var t=this;return n(a().mark((function n(){var r,i,o,c,s,u,l,d;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=t.data,i=r.hotBrandList,o=r.filterItems1,c=r.filterItems2,s=r.moreData,t.setData({"moreData.linkUrl":"".concat(s.linkUrl,"?cityId=").concat(e.cityid)}),u=i.length,l=o.length,d=c.length,u*l*d!=0){a.next=7;break}return a.abrupt("return");case 7:return a.next=9,t.getFilterData("zhizu_home_page_brand");case 9:return a.next=11,t.getFilterData("zhizu_home_page_hot_keyword");case 11:return a.next=13,t.getRecommendList(0);case 13:t.setData({scrollIntoView:"scrollIntoView"});case 14:case"end":return a.stop()}}),n)})))()},bindScrollToLower:function(){this.getRecommendList(1)},getFilterData:function(e){var i=this;return n(a().mark((function n(){var o,c;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return o=i.data.cityInfo,console.log(o),a.prev=2,a.next=5,r.default.getFinanceZhizuApi({data:{cityId:o.cityid,urltype:"getLocation",accessType:"M",location:e}});case 5:0===(c=a.sent).returncode&&("zhizu_home_page_brand"===e&&(console.log("热门品牌",c.result),i.setData({hotBrandList:c.result.map((function(e){return t(t({},e),{},{name:e.title,logo:e.imgUrl})}))})),"zhizu_home_page_hot_keyword"===e&&(console.log("关键词",c.result),i.setData({filterItems1:c.result.slice(0,4),filterItems2:c.result.slice(4,7)}))),a.next=12;break;case 9:a.prev=9,a.t0=a.catch(2),console.log("错误：",a.t0);case 12:case"end":return a.stop()}}),n,null,[[2,9]])})))()},getLocation:function(e){var t=this;c.default.getArea().then((function(e){t.setData({cityInfo:e},(function(){t.getFinanceInfo("finance")}))}))},getRecommendList:function(t){var i=this;return n(a().mark((function n(){var o,c,s,u,l,d,g,m,p,f,h;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(o=i.data,c=o.cityInfo.cityid,s=o.recommendData,u=s.isLoading,l=s.isEnd,d=s.pageIndex,g=s.pageSize,m=s.pageList,!u&&!l){a.next=4;break}return console.log("正在加载 或 已经加载完了"),a.abrupt("return");case 4:return 0===t&&(d=1,m=[]),i.setData({"recommendData.isLoading":!0}),p={data:{_appid:"mall",urltype:"list",cityId:c,pageIndex:d,pageSize:g}},a.prev=7,a.next=10,r.default.getFinanceZhizuApi(p);case 10:if(0!==(f=a.sent).returncode||!f.result||!f.result.list.length){a.next=17;break}h=f.result.list.length<g,(f.result.list||[]).map((function(e){return e.productPriceStr=(e.productPrice/1e4).toFixed(2),e})),i.setData({"recommendData.pageList":[].concat(e(m),e(f.result.list)),"recommendData.pageIndex":h?d:d+1,"recommendData.isLoading":!1,"recommendData.isEnd":h}),a.next=18;break;case 17:throw f;case 18:a.next=24;break;case 20:a.prev=20,a.t0=a.catch(7),console.error("推荐数据",a.t0),i.setData({"recommendData.isLoading":!1,"recommendData.isEnd":!0});case 24:case"end":return a.stop()}}),n,null,[[7,20]])})))()},hotBrandTap:(0,i.default)((function(e){var t=e.detail;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t.linkUrl))})}),300),tapFilter:(0,i.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t.linkUrl))})}),300),toDetail:(0,i.default)((function(e){var t=e.currentTarget.dataset.item,a=o.default.setQueryParam({objectid:t.itemId,seriesid:t.seriesId,specid:t.specId,linkid:"xs_iOS_9999999999_XCXJRZZ1CSFLBYRK_0000_mj1vtTHi",loanLinkid:"xs_iOS_9999999999_XCXJRZZCDKED1CSFLBYRK_0000_Gxn5PqBl"});wx.navigateTo({url:"/tool-package/pages/finance/index".concat(a)})}),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance-list/index.js'});require("tool-package/pages/finance-list/index.js");