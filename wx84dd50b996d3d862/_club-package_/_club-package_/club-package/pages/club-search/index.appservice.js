$gwx14_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
function gz$gwx14_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'搜索'])
Z([3,'clearSearch'])
Z([3,'getKeyReasult'])
Z([3,'searchId'])
Z([[7],[3,'searching']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[6],[[7],[3,'searchList']],[3,'length']])
Z([3,'handleChannel'])
Z([[7],[3,'searchList']])
Z([1,'search'])
Z([[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]])
Z([3,'出门在外，很快就回来…'])
Z([3,'暂无该论坛数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_2=true;
var x=['./club-package/pages/club-search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_2_1()
var cAB=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cAB)
var oBB=_mz(z,'club-search',['bind:clear',3,'bind:search',1,'id',2],[],e,s,gg)
_(r,oBB)
var o0=_v()
_(r,o0)
if(_oz(z,6,e,s,gg)){o0.wxVkey=1
var tEB=_mz(z,'page-loading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(o0,tEB)
var lCB=_v()
_(o0,lCB)
if(_oz(z,10,e,s,gg)){lCB.wxVkey=1
var eFB=_mz(z,'club-item',['bind:channelItem',11,'itemList',1,'status',2],[],e,s,gg)
_(lCB,eFB)
}
var aDB=_v()
_(o0,aDB)
if(_oz(z,14,e,s,gg)){aDB.wxVkey=1
var bGB=_mz(z,'list-nodata',['subtext',15,'text',1],[],e,s,gg)
_(aDB,bGB)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
aDB.wxXCkey=3
}
o0.wxXCkey=1
o0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-search/index.wxml'] = [$gwx14_XC_2, './club-package/pages/club-search/index.wxml'];else __wxAppCode__['club-package/pages/club-search/index.wxml'] = $gwx14_XC_2( './club-package/pages/club-search/index.wxml' );
	;__wxRoute = "club-package/pages/club-search/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-search/index.js";define("club-package/pages/club-search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../requests/request")),r=i(require("../../../utils/debounce.js")),n=i(require("../../../utils/throttle"));function i(e){return e&&e.__esModule?e:{default:e}}Page({data:{searching:!1,networkAwait:!1,networkFailed:!1,searchList:[]},reloadKey:"",onLoad:function(e){},onShow:function(){this.reloadKey&&this.getSearchList(this.reloadKey)},getKeyReasult:function(e){var t=e.detail;t&&0!==t.trim().length&&(this.reloadKey=t,getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_alllist_search_result_pv",{searchword:t}),this.getSearchList(t))},getSearchList:(0,n.default)(function(){var r=t(e().mark((function t(r){var n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.setData({searching:!0,networkAwait:!0},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_search_click")})),e.prev=1,e.next=4,a.default.getSearchClubByName({data:{_appid:"club",bbsName:r}});case 4:if(0==(n=e.sent).returncode&&0!=n.result.length){e.next=7;break}throw n;case 7:i=n.result,console.log("论坛搜索",i),this.setData({searchList:i,networkAwait:!1,networkFailed:!1}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(1),this.setData({networkAwait:!1,networkFailed:!1}),console.error("论坛搜索",e.t0);case 16:case"end":return e.stop()}}),t,this,[[1,12]])})));return function(e){return r.apply(this,arguments)}}(),200),clearSearch:function(){this.setData({searchList:[],searching:!1,networkAwait:!1,networkFailed:!1})},onReload:function(){var e=this;this.setData({searchList:[],searching:!1,networkAwait:!1,networkFailed:!1},(function(){e.getSearchList(e.reloadKey)}))},handleChannel:(0,r.default)((function(e){var t=e.detail;wx.navigateTo({url:"/club-package/pages/club-channel/index?id=".concat(t.bbsId)})}),300),handleCar:(0,r.default)((function(){wx.navigateBack()}),300)});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-search/index.js'});require("club-package/pages/club-search/index.js");