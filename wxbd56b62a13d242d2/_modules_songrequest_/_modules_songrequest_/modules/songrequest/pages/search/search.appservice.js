$gwx16_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
function gz$gwx16_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'搜索'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'network']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'network']]]],[[6],[[7],[3,'searchList']],[3,'length']]]])
Z([[2,'!'],[[7],[3,'searchValue']]])
Z([3,'hot-content'])
Z([[7],[3,'singers']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]]])
Z([3,'search-list'])
Z([[6],[[7],[3,'searchSingers']],[3,'length']])
Z([[7],[3,'searchSingers']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,4]])
Z([[7],[3,'searchList']])
Z([3,'syncSongList'])
Z([[2,'!'],[[7],[3,'network']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_12=true;
var x=['./modules/songrequest/pages/search/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_12_1()
var tQD=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,tQD)
var aPD=_v()
_(r,aPD)
if(_oz(z,4,e,s,gg)){aPD.wxVkey=1
var eRD=_n('view')
var bSD=_v()
_(eRD,bSD)
if(_oz(z,5,e,s,gg)){bSD.wxVkey=1
var oTD=_n('view')
_rz(z,oTD,'class',6,e,s,gg)
var xUD=_n('scrollbanner')
_rz(z,xUD,'singers',7,e,s,gg)
_(oTD,xUD)
var oVD=_mz(z,'songlist',['bind:uploadList',8,'songs',1],[],e,s,gg)
_(oTD,oVD)
_(bSD,oTD)
}
else if(_oz(z,10,e,s,gg)){bSD.wxVkey=2
}
else{bSD.wxVkey=3
var fWD=_n('view')
_rz(z,fWD,'class',11,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,12,e,s,gg)){cXD.wxVkey=1
var hYD=_v()
_(cXD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_v()
_(l3D,t5D)
if(_oz(z,15,o2D,c1D,gg)){t5D.wxVkey=1
}
t5D.wxXCkey=1
return l3D
}
hYD.wxXCkey=2
_2z(z,13,oZD,e,s,gg,hYD,'item','index','index')
}
var e6D=_n('songlist')
_rz(z,e6D,'songs',16,e,s,gg)
_(fWD,e6D)
cXD.wxXCkey=1
_(bSD,fWD)
}
var b7D=_n('note')
_rz(z,b7D,'bind:syncSongList',17,e,s,gg)
_(eRD,b7D)
bSD.wxXCkey=1
bSD.wxXCkey=3
bSD.wxXCkey=3
_(aPD,eRD)
}
else if(_oz(z,18,e,s,gg)){aPD.wxVkey=2
var o8D=_n('network')
_(aPD,o8D)
}
aPD.wxXCkey=1
aPD.wxXCkey=3
aPD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/search/search.wxml'] = [$gwx16_XC_12, './modules/songrequest/pages/search/search.wxml'];else __wxAppCode__['modules/songrequest/pages/search/search.wxml'] = $gwx16_XC_12( './modules/songrequest/pages/search/search.wxml' );
	;__wxRoute = "modules/songrequest/pages/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/search/search.js";define("modules/songrequest/pages/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=s(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var i,o=["none","offline"],u=0,c=getApp().tms;Page({data:{navFixedHeight:c.rpxToPx(176),singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,pageSize:20,pageIndex:1,word:"",inputValue:"",network:!1,searchSingers:[]},lastNetwork:"",onLoad:function(){var e=this;return a(n.default.mark((function t(){var r,s,i,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var r=t.networkType,s=void 0===r?"":r,i=!o.includes(s);e.setData({network:i}),i&&a(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getInitData();case 2:case"end":return t.stop()}}),t)})))(),e.lastNetwork=s})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:if(r=t.sent,s=r.networkType,i=void 0===s?"":s,u=!o.includes(i),e.setData({network:u}),!u){t.next=11;break}return t.next=11,e.getInitData();case 11:case"end":return t.stop()}}),t)})))()},getInitData:function(){var e=this;return a(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.word){t.next=5;break}return e.setData({loading:!0}),t.next=5,e.getSearchList(e.data.word);case 5:return t.next=7,e.getRecommendSingerList();case 7:return t.next=9,e.getRecommendSong();case 9:wx.hideLoading();case 10:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,a=void 0===n?0:n,r=t.navBarHeight,s=a+(void 0===r?0:r);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return a(n.default.mark((function a(){var r,s,i;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:r=e.detail,s=(void 0===r?{}:r).songList,i=void 0===s?[]:s,t.setData({songs:i});case 3:case"end":return n.stop()}}),a)})))()},getRecommendSingerList:function(){var e=this;return a(n.default.mark((function t(){var a,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={num:10},t.next=3,r.default.getHotSingers(a);case 3:s=t.sent,e.setData({singers:s});case 5:case"end":return t.stop()}}),t)})))()},getRecommendSong:function(){var e=this;return a(n.default.mark((function t(){var a,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={num:10},t.next=3,r.default.getrecommendsong(a);case 3:s=t.sent,e.setData({songs:s});case 5:case"end":return t.stop()}}),t)})))()},userNameInput:function(e){var t=this,r=e.detail.value,s=void 0===r?"":r;if(this.setData({searchValue:s}),s!==this.data.word){var o=(new Date).valueOf();0!==u&&o-u<300&&(clearTimeout(i),i=null),u=o,this.setData({loading:!0}),i=setTimeout((function(){a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchList(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),300)}},getSearchList:function(e){var s=this;return a(n.default.mark((function a(){var i,o,u,c,d,l,f,g,p,h,v,w,m,x,L;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=s.data.network){n.next=3;break}return n.abrupt("return");case 3:return wx.showLoading({title:"加载中..."}),s.data.word!==e&&s.setData({searchList:[],pageIndex:1,word:e,loading:!0}),o=s.data,u=o.pageIndex,c=o.pageSize,d=o.searchList,l={word:e,pageSize:c,pageIndex:u},n.next=9,r.default.getSearchList(l);case 9:if(f=n.sent,g=f.songs,p=void 0===g?[]:g,h=f.total,v=f.errCode,w=void 0===v?0:v,!e||p.length||w||!i){n.next=19;break}return s.setData({loading:!1}),wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 19:return n.next=21,r.default.searchsinger(l);case 21:m=n.sent,x=m.singers,L=void 0===x?[]:x,s.setData({searchList:[].concat(t(d),t(p)),searchSingers:L,total:h},(function(){s.setData({loading:!1})})),wx.hideLoading();case 26:case"end":return n.stop()}}),a)})))()},onReachBottom:function(){var e=this;return a(n.default.mark((function t(){var a,r,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,r=a.pageIndex,a.pageSize,a.total,s=a.word,a.network){t.next=4;break}return wx.showToast({icon:"none",title:"网络状态不佳，加载失败"}),t.abrupt("return");case 4:return t.next=6,e.setData({pageIndex:r+1});case 6:return t.next=8,e.getSearchList(s);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({word:"",inputValue:"",searchList:[],pageIndex:1,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,n=(void 0===t?{}:t).dataset.id,a=this.data.searchSingers.find((function(e){return n===e.id}))||{},r=a.name,s=void 0===r?"":r,i=a.imageUrl,o=void 0===i?"":i;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(n,"&singerName=").concat(s,"&singerUrl=").concat(o)})},syncSongList:function(t){var n=t.detail,a=(void 0===n?{}:n).songs,r=void 0===a?[]:a,s=this.data,i=s.songs,o=s.searchList;i=i.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),o=o.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),this.setData({songs:i,searchList:o})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"userNameInput",type:"bind:input"},{name:"cancel",type:"catch:tap"},{name:"uploadList",type:"bind:uploadList"},{name:"handleSingerTap",type:"catch:tap"},{name:"syncSongList",type:"bind:syncSongList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/search/search.js'});require("modules/songrequest/pages/search/search.js");