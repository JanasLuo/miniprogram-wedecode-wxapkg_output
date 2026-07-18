$gwx_XC_114=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_114 || [];
function gz$gwx_XC_114_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_114_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_114_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_114_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ev_ranking_box flex-center'])
Z([[7],[3,'saleRankingInfo']])
Z([[7],[3,'xuhangRankingInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_114_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_114_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_114=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_114=true;
var x=['./pages/index/components/ev-car-ranking/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_114_1()
var h39=_n('view')
_rz(z,h39,'class',0,e,s,gg)
var o49=_v()
_(h39,o49)
if(_oz(z,1,e,s,gg)){o49.wxVkey=1
}
var c59=_v()
_(h39,c59)
if(_oz(z,2,e,s,gg)){c59.wxVkey=1
}
o49.wxXCkey=1
c59.wxXCkey=1
_(r,h39)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_114";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_114();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/components/ev-car-ranking/index.wxml'] = [$gwx_XC_114, './pages/index/components/ev-car-ranking/index.wxml'];else __wxAppCode__['pages/index/components/ev-car-ranking/index.wxml'] = $gwx_XC_114( './pages/index/components/ev-car-ranking/index.wxml' );
	;__wxRoute = "pages/index/components/ev-car-ranking/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/components/ev-car-ranking/index.js";define("pages/index/components/ev-car-ranking/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=i(require("../../../../utils/debounce.js")),a=i(require("../../../../requests/request")),r=require("../../../../utils/ImageCommon.js");function i(e){return e&&e.__esModule?e:{default:e}}var s,o=[];Component({properties:{sendtype:String,item:Object,cityId:{type:String,value:""}},data:{},lifetimes:{attached:(s=t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getTabList();case 2:return e.next=4,this.getSaleInfo();case 4:return e.next=6,this.getXuhangInfo();case 6:case"end":return e.stop()}}),t,this)}))),function(){return s.apply(this,arguments)})},methods:{goRanking:(0,n.default)((function(e){var t=e.currentTarget.dataset.type,n=this.data,a=n.saleRankingInfo,r=n.xuhangRankingInfo;"saleRanking"===t&&(getApp().ah_stat().Event.stat("evt","click","auto_mini_sales_enter_click",{typeid:2,seriesid:a.seriesid}),wx.navigateTo({url:"/package2/pages/carRanking/index?page=carSalesSort&value=201908"})),"xuhangRanking"===t&&(getApp().ah_stat().Event.stat("evt","click","auto_mini_endurance_enter_click",{typeid:2,seriesid:r.seriesid}),wx.navigateTo({url:"/package2/pages/carRanking/index?page=enduranceSort"}))}),300),goSeriesInfo:(0,n.default)((function(e){var t=e.currentTarget.dataset.type,n=this.data,a=n.saleRankingInfo,r=n.xuhangRankingInfo,i="";"sale"===t?(i=a,getApp().ah_stat().Event.stat("evt","click","auto_mini_sales_enter_click",{typeid:1,seriesid:i.seriesid})):(i=r,getApp().ah_stat().Event.stat("evt","click","auto_mini_endurance_enter_click",{typeid:1,seriesid:i.seriesid})),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i.seriesid)})}),300),getSaleInfo:function(){var n=this;return t(e().mark((function t(){var i,s,o,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.getMonth(),s={pm:2,channel:0,from:10,issale:1,model:1,date:i,levelid:201908,pageindex:1,pagesize:20,price:"0-9000",pluginversion:"11.58.0",typeid:1,subranktypeid:1},e.prev=2,e.next=5,a.default.getRankingList({data:s});case 5:if(0!==(o=e.sent).returncode){e.next=14;break}return u=o.result.list[0]||{},e.next=10,a.default.getSeriesWhitePhotoBySeriesIds({data:{serieslist:u.seriesid}});case 10:0===(c=e.sent).returncode?u.logo=c.result.serieslist[0].pnglogo:u.logo=r.ImageCommon.ConvartImage(u.seriesimage,"160x0_q100_"),u.showSalecount=u.rightinfo.righttextone>=1e4?(u.rightinfo.righttextone/1e4).toFixed(1)+"万":u.rightinfo.righttextone,n.setData({saleRankingInfo:u});case 14:e.next=18;break;case 16:e.prev=16,e.t0=e.catch(2);case 18:case"end":return e.stop()}}),t,null,[[2,16]])})))()},getXuhangInfo:function(){var n=this;return t(e().mark((function t(){var i,s,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a.default.getRankingList({data:{pm:2,pluginversion:"11.58.0",issale:1,model:1,channel:0,from:10,pageindex:1,pagesize:20,typeid:9,subranktypeid:1209,levelid:0}});case 3:if(0!==(i=e.sent).returncode){e.next=11;break}return s=i.result.list[0]||{},e.next=8,a.default.getSeriesWhitePhotoBySeriesIds({data:{serieslist:s.seriesid}});case 8:0===(o=e.sent).returncode?s.logo=o.result.serieslist[0].pnglogo:s.logo=r.ImageCommon.ConvartImage(s.seriesimage,"160x0_q100_"),n.setData({xuhangRankingInfo:s});case 11:e.next=16;break;case 13:e.prev=13,e.t0=e.catch(0),console.log(e.t0);case 16:case"end":return e.stop()}}),t,null,[[0,13]])})))()},getTabList:function(){return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a.default.getRankingTab({data:{pm:2,pluginversion:"11.58.0",model:1,channel:1,from:10}});case 3:0==(n=e.sent).returncode&&(o=n.result.tablist),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}}),t,null,[[0,7]])})))()},getMonth:function(){var e="";return o.map((function(t){"新能源榜"==t.name&&t.subranklist.length&&(e=t.subranklist[0].toplist[0].list[0].value)})),e}}});
},{isPage:false,isComponent:true,currentFile:'pages/index/components/ev-car-ranking/index.js'});require("pages/index/components/ev-car-ranking/index.js");