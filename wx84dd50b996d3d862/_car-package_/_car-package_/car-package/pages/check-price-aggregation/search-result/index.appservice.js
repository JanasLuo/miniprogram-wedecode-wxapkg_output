$gwx9_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_27 || [];
function gz$gwx9_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'搜索'])
Z([3,'reloadData'])
Z([[7],[3,'pageNetworkAwait']])
Z([[7],[3,'pageNetworkFailed']])
Z([[2,'||'],[[7],[3,'pageNetworkAwait']],[[7],[3,'pageNetworkFailed']]])
Z([3,'clearTap'])
Z([3,'searchWord'])
Z([[7],[3,'keyword']])
Z([3,'after'])
Z(z[3])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'series__list'])
Z([[6],[[7],[3,'seriesList']],[3,'list']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'1'])
Z([[2,'==='],[[6],[[6],[[7],[3,'seriesList']],[3,'list']],[3,'length']],[1,0]])
Z([3,'暂无数据'])
Z([3,'没有更多了~'])
Z([[6],[[7],[3,'seriesList']],[3,'pageEnd']])
Z([3,'appInquiry'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_27=true;
var x=['./car-package/pages/check-price-aggregation/search-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_27_1()
var cAI=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cAI)
var oBI=_mz(z,'pageLoading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oBI)
var lCI=_mz(z,'search-box',['bind:clear',7,'bind:search',1,'keyword',2,'status',3],[],e,s,gg)
_(r,lCI)
var aDI=_mz(z,'pageLoading',['bind:reload',11,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,aDI)
var tEI=_n('view')
_rz(z,tEI,'class',14,e,s,gg)
var bGI=_v()
_(tEI,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_mz(z,'series-card',['itemdata',17,'template',1],[],oJI,xII,gg)
_(fKI,hMI)
return fKI
}
bGI.wxXCkey=4
_2z(z,15,oHI,e,s,gg,bGI,'item','index','index')
var eFI=_v()
_(tEI,eFI)
if(_oz(z,19,e,s,gg)){eFI.wxVkey=1
var oNI=_n('page-nodata')
_rz(z,oNI,'text',20,e,s,gg)
_(eFI,oNI)
}
else{eFI.wxVkey=2
var cOI=_mz(z,'app-load-more',['endText',21,'loadEnd',1],[],e,s,gg)
_(eFI,cOI)
}
eFI.wxXCkey=1
eFI.wxXCkey=3
eFI.wxXCkey=3
_(r,tEI)
var oPI=_n('app-inquiry')
_rz(z,oPI,'id',23,e,s,gg)
_(r,oPI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/check-price-aggregation/search-result/index.wxml'] = [$gwx9_XC_27, './car-package/pages/check-price-aggregation/search-result/index.wxml'];else __wxAppCode__['car-package/pages/check-price-aggregation/search-result/index.wxml'] = $gwx9_XC_27( './car-package/pages/check-price-aggregation/search-result/index.wxml' );
	;__wxRoute = "car-package/pages/check-price-aggregation/search-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/check-price-aggregation/search-result/index.js";define("car-package/pages/check-price-aggregation/search-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("../../../../utils/debounce")),s=o(require("../../../../requests/request"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{pageNetworkAwait:!0,pageNetworkFailed:!1,networkAwait:!0,networkFailed:!1,seriesList:{list:[],pageLoading:!1,pageEnd:!1,pageindex:0}},onLoad:function(e){var t=this;return a(i().mark((function r(){var a;return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return getApp().AH_STAT.Event.stat("evt","pv","auto_check_price_aggregation_search_result_pv",e),a=decodeURIComponent(e.keyword||""),t.data.keyword=a,t.setData({keyword:a}),r.next=6,t.getSeriesList();case 6:case"end":return r.stop()}}),r)})))()},onReady:function(){},onShow:function(){},onUnload:function(){this.__observer&&this.__observer.disconnect()},onReachBottom:function(){this.getSeriesList()},onShareAppMessage:function(){var e=this.data.keyword;return{title:"汽车生活由此开始",path:"/car-package/pages/check-price-aggregation/search-result/index?keyword=".concat(encodeURIComponent(e))}},reloadData:function(){var e=this;this.setData({pageNetworkAwait:!0,pageNetworkFailed:!1,networkAwait:!0,networkFailed:!1,seriesList:{list:[],pageLoading:!1,pageEnd:!1,pageindex:0}},(function(){e.getSeriesList()}))},getSeriesList:function(){var e=this;return a(i().mark((function a(){var n,o,d,p,u,c,g,l,w,k;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(n=e.data,o=n.seriesList,d=o.list,p=o.pageLoading,u=o.pageindex,c=o.pageEnd,g=n.keyword,!p&&!c){i.next=3;break}return i.abrupt("return");case 3:return e.setData(r({},"seriesList.pageLoading",!0)),e.data.seriesList.pageindex=u+1,i.prev=5,i.next=8,s.default.getCheckPriceAggregationSearchSeries({data:{q:encodeURIComponent(g),pageindex:e.data.seriesList.pageindex,pagesize:10}});case 8:if((l=i.sent)&&!l.returncode&&l.result){i.next=11;break}throw l;case 11:w=(l.result.hitlist||[]).map((function(e,t){return{seriesid:e.id,seriesname:e.name,pnglogo:e.pngurl,price:e.pricebetween,isState:"暂无报价"!==e.pricebetween,linkid:"4|127|1837|0|206307|305865",index:t}})),k=[].concat(t(d),t(w)),e.setData(r(r(r(r(r(r(r({},"seriesList.list",k),"seriesList.pageLoading",!1),"seriesList.pageEnd",l.result.rowcount===k.length),"networkAwait",!1),"networkFailed",!1),"pageNetworkAwait",!1),"pageNetworkFailed",!1),(function(){e.observerInquiry()})),i.next=26;break;case 16:if(i.prev=16,i.t0=i.catch(5),console.error("搜索车系列表-error",i.t0),1!==e.data.seriesList.pageindex||!i.t0.result||i.t0.result.hitlist.length){i.next=22;break}return e.setData({pageNetworkFailed:!1,pageNetworkAwait:!1,networkFailed:!1,networkAwait:!1}),i.abrupt("return");case 22:if(1!==e.data.seriesList.pageindex||!i.t0.returncode){i.next=25;break}return e.setData({pageNetworkFailed:!0,pageNetworkAwait:!1,networkFailed:!0,networkAwait:!1}),i.abrupt("return");case 25:e.setData(r(r(r({},"seriesList.list",d),"seriesList.pageLoading",!1),"seriesList.pageEnd",!0));case 26:case"end":return i.stop()}}),a,null,[[5,16]])})))()},observerInquiry:function(){this.__observer&&this.__observer.disconnect(),this.__observer=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observer.relativeToViewport().observe(".series__item",(function(e){if(0!=e.intersectionRatio){var t=e.dataset.item,r=t.index,i=t.seriesid,a=t.linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:r,seriesid:i,linkid:a})}}))},searchWord:function(t){var r=this,i=t.detail;this.data.keyword=i;var a=this.data.keyword.replace(/(^\s*)|(\s*$)/g,""),n={seriesList:{list:[],pageLoading:!1,pageEnd:!1,pageindex:0},keyword:i,networkAwait:!0,networkFailed:!1};a.length||(n=e(e({},n),{},{networkAwait:!1})),this.setData(n,(function(){a.length&&r.getSeriesList()}))},clearTap:(0,n.default)((function(){this.setData({seriesList:{list:[],pageLoading:!1,pageEnd:!1,pageindex:0},keyword:"",networkAwait:!1,networkFailed:!1})}),200)});
},{isPage:true,isComponent:true,currentFile:'car-package/pages/check-price-aggregation/search-result/index.js'});require("car-package/pages/check-price-aggregation/search-result/index.js");