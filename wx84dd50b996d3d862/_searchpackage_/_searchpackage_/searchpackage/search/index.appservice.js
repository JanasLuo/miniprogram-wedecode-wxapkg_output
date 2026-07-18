$gwx4_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_19 || [];
function gz$gwx4_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'homeTap'])
Z(z[0])
Z([3,'搜索'])
Z([3,'clearResult'])
Z([3,'getKeyWord'])
Z([3,'getKeyReasult'])
Z([3,'searchId'])
Z([[7],[3,'keyword']])
Z([[7],[3,'isSearching']])
Z([[7],[3,'searchFocus']])
Z([[7],[3,'searchword']])
Z([[7],[3,'sugList']])
Z([3,'container'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isSearching']]],[[2,'!'],[[7],[3,'searchEnd']]]],[1,'margin-top:0;'],[1,'']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSearching']]],[[2,'!'],[[7],[3,'searchEnd']]]])
Z(z[6])
Z([[7],[3,'cityInfo']])
Z(z[8])
Z([[2,'&&'],[[7],[3,'isSearching']],[[2,'!'],[[7],[3,'searchEnd']]]])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[12])
Z([3,'privacySetting'])
Z([3,'appInquiry'])
Z([1,false])
Z([3,'6000'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_19=true;
var x=['./searchpackage/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_19_1()
var aLH=_mz(z,'app-navigation',['back',0,'bind:home',1,'home',1,'title',2],[],e,s,gg)
_(r,aLH)
var tMH=_mz(z,'searchheader',['bind:clear',4,'bind:key',1,'bind:search',2,'id',3,'keyWord',4,'searchStatus',5,'searchFocus',6,'searchword',7,'sugList',8],[],e,s,gg)
_(r,tMH)
var eNH=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,15,e,s,gg)){bOH.wxVkey=1
var xQH=_mz(z,'s-before',['bind:search',16,'cityInfo',1,'keyWord',2],[],e,s,gg)
_(bOH,xQH)
}
var oPH=_v()
_(eNH,oPH)
if(_oz(z,19,e,s,gg)){oPH.wxVkey=1
var oRH=_mz(z,'s-ing',['bind:key',20,'bind:search',1,'keyWord',2,'subList',3],[],e,s,gg)
_(oPH,oRH)
}
bOH.wxXCkey=1
bOH.wxXCkey=3
oPH.wxXCkey=1
oPH.wxXCkey=3
_(r,eNH)
var fSH=_n('app-privacy-setting')
_rz(z,fSH,'id',24,e,s,gg)
_(r,fSH)
var cTH=_mz(z,'app-inquiry',['scrollPage',-1,'id',25,'safeArea',1,'zIndex',2],[],e,s,gg)
_(r,cTH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/index.wxml'] = [$gwx4_XC_19, './searchpackage/search/index.wxml'];else __wxAppCode__['searchpackage/search/index.wxml'] = $gwx4_XC_19( './searchpackage/search/index.wxml' );
	;__wxRoute = "searchpackage/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/index.js";define("searchpackage/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=o(require("../../service/location")),s=o(require("../../utils/util.js")),n=o(require("../../utils/debounce")),i=o(require("../../requests/request.js")),c=o(require("../../utils/throttle"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{keyword:"",isSearching:!1,searchEnd:!1,cityInfo:[],pcmxImpressUrls:[],sugList:[],searchFocus:!1},onLoad:function(e){this.getLocationData(),this.setData({searchword:e.searchword})},onReady:function(){},onShow:function(){var e=this.data,t=e.selectFilter,r=e.selectedBrand,s=e._keyWord;""===s?(this.setData({searchFocus:!0}),this.clearResult(),this.data._keyWord=void 0):s&&(this.setData({searchFocus:!0}),this.getKeyWord({detail:{event:"search",value:s}}),this.data._keyWord=void 0),t&&t.fillterThree&&t.fillterThree.length&&(this.setData(a({},t)),this.data.selectFilter=[]),r&&r.brandid&&(this.setData({selectBrand:r}),this.data.selectedBrand={}),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_pv",this.options),getApp().ah_stat().pvBegin("view/search/index")},onHide:function(){getApp().ah_stat().pvEnd("view/search/index")},onUnload:function(){this.backTap(),getApp().ah_stat().pvEnd("view/search/index"),this.__searchBefore.onUnload()},onPullDownRefresh:function(){},onShareTimeline:function(){var e=this.options,t=this.data,r=t.isSearching,n=t.searchEnd,i=t.keyword,c=t.searchType;return{imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_sousuo_icon.jpg",title:!r&&n?"汽车之家-找车就来汽车之家，一定有你想要的":"汽车之家-搜一搜，一定有你想看的呦!",query:s.default.setQueryParam(a(a({},e),{},{key:i,searchType:c})).replace("?","")}},onShareAppMessage:function(){var e=this.data,t=e.keyword,a=e.searchType;return getApp().globalShareAction({title:"汽车之家",imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_sousuo_icon.jpg",desc:"搜索您要找的车",path:"/searchpackage/search/index?keyword=".concat(t,"&searchType=").concat(a)})},backTap:(0,n.default)((function(){var e=this.data,t=e.isSearching,a=e.searchEnd;if(console.log("--back--"),!t||a){var r={};t||a||(r={argv:"middle"}),!t&&a&&(r={argv:"resultspage"}),getApp().AH_STAT.Event.stat("evt","click","auto_search_middle_return_click",r)}}),200),homeTap:(0,n.default)((function(){var e=this.data,t=e.isSearching,a=e.searchEnd;if((!t||a)&&(t||!a)){var r={};t||a||(r={argv:"middle"}),getApp().AH_STAT.Event.stat("evt","click","auto_search_middle_backhome_click",r)}}),200),getLocationData:function(){var a=this;return t(e().mark((function t(){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.default.getArea();case 2:s=e.sent,a.setData({cityInfo:s});case 4:case"end":return e.stop()}}),t)})))()},getKeyWord:function(e){var t=e.detail,a=t.event,r=t.value;if(!this.__isSearchIng){var s=r.replace(/(^\s*)|(\s*$)/g,""),n={};"search"===a&&(console.log("value",r),console.log("contents",s),console.log("contents.length",s.length>0),n={isSearching:s.length>0,searchEnd:!1}),this.getSubData(r,n)}},clearResult:function(e){this.setData({keyword:"",isSearching:!1,searchEnd:!1})},getKeyReasult:function(e){var t=this,a=e.detail;this.__isSearchIng||(this.__isSearchIng=!0,a&&0!==a.trim().length?(this.selectComponent("#searchId").recordClearFunc(),this.setData({keyword:a,isSearching:!1,searchEnd:!0},(function(){wx.pageScrollTo({scrollTop:0,duration:0}),setTimeout((function(){t.__isSearchIng=!1}),200),wx.navigateTo({url:"/searchpackage/search/result/index?keyWord=".concat(encodeURIComponent(t.data.keyword))})}))):setTimeout((function(){t.__isSearchIng=!1}),200))},currentSearchType:function(e){var t=e.detail;this.setData({searchType:t})},getSubData:(0,c.default)(function(){var r=t(e().mark((function t(r,s){var n,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getSugListByKeyword({data:{_appid:"m",q:r,count:10,uid:getApp().globalData.openid}});case 3:if(n=e.sent,(c=n.result.data)&&c.forEach((function(e){e.jumpSmallurl=e.jumpSmallurl.replace("/view/series/index","/car-package/pages/series/index")})),s=a(a({},s),{},{sugList:c}),this.data.keyword=r,this.selectComponent("#searchId").data.keyWord=r,c.length||this.data.sugList.length){e.next=12;break}return this.setData(a(a({},s),{},{isSearching:!1,searchEnd:!1})),e.abrupt("return");case 12:if(c.length){e.next=15;break}return this.setData(a(a({},s),{},{isSearching:!1,searchEnd:!1})),e.abrupt("return");case 15:if(s.isSearching||this.data.isSearching){e.next=17;break}return e.abrupt("return");case 17:this.setData(s),e.next=23;break;case 20:e.prev=20,e.t0=e.catch(0),console.error(e.t0);case 23:case"end":return e.stop()}}),t,this,[[0,20]])})));return function(e,t){return r.apply(this,arguments)}}(),200)});
},{isPage:true,isComponent:true,currentFile:'searchpackage/search/index.js'});require("searchpackage/search/index.js");