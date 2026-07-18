$gwx16_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_13 || [];
function gz$gwx16_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([[7],[3,'networkSongStauts']])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z([[7],[3,'getSingerSongStatus']])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_13=true;
var x=['./modules/songrequest/pages/singerdetail/singerdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_13_1()
var fAE=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1],[],e,s,gg)
_(r,fAE)
var o0D=_v()
_(r,o0D)
if(_oz(z,3,e,s,gg)){o0D.wxVkey=1
var cBE=_v()
_(o0D,cBE)
if(_oz(z,4,e,s,gg)){cBE.wxVkey=1
var hCE=_mz(z,'songlist',['bind:uploadList',5,'songs',1],[],e,s,gg)
_(cBE,hCE)
}
else if(_oz(z,7,e,s,gg)){cBE.wxVkey=2
}
cBE.wxXCkey=1
cBE.wxXCkey=3
}
else{o0D.wxVkey=2
var oDE=_n('network')
_(o0D,oDE)
}
var cEE=_n('note')
_rz(z,cEE,'bind:syncSongList',8,e,s,gg)
_(r,cEE)
o0D.wxXCkey=1
o0D.wxXCkey=3
o0D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = [$gwx16_XC_13, './modules/songrequest/pages/singerdetail/singerdetail.wxml'];else __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = $gwx16_XC_13( './modules/songrequest/pages/singerdetail/singerdetail.wxml' );
	;__wxRoute = "modules/songrequest/pages/singerdetail/singerdetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/singerdetail/singerdetail.js";define("modules/songrequest/pages/singerdetail/singerdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=o(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../dry/navigator/index"),s=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var i=["none","offline"],u=getApp().tms;Page({data:{navFixedHeight:u.rpxToPx(176),songs:[],singerInfo:{},currentPage:1,pageSize:10,listTotal:0,network:!0,getSingerSongStatus:!1,networkSongStauts:!0},onloadOptions:{},lastNetwork:"",onLoad:function(e){var t=this;return r(n.default.mark((function r(){var a,s,o,i;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.onloadOptions=e,a=e.singerName,s=void 0===a?"":a,o=e.singerUrl,i=void 0===o?"":o,t.setData({singerInfo:{singerName:s,singerUrl:i}}),wx.showLoading({title:"加载中..."}),n.next=6,t.getSingerAllSong();case 6:wx.hideLoading();case 7:case"end":return n.stop()}}),r)})))()},onShow:function(){var e=this;return r(n.default.mark((function t(){var a,s,o,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange(function(){var t=r(n.default.mark((function t(r){var a,s,o,u,d;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=r.networkType,s=void 0===a?"":a,o=e.data.songs,u=void 0===o?[]:o,d=!i.includes(s),e.setData({network:d,networkSongStauts:d||u.length,getSingerSongStatus:!1}),!i.includes(e.lastNetwork)||!d){t.next=10;break}return e.setData({currentPage:1}),wx.showLoading({title:"加载中..."}),t.next=9,e.getSingerAllSong(!0);case 9:wx.hideLoading();case 10:e.lastNetwork=s;case 11:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:if(a=t.sent,s=a.networkType,o=void 0===s?"":s,u=!i.includes(o),e.lastNetwork=o,e.setData({network:u,networkSongStauts:u}),u){t.next=12;break}return wx.hideLoading(),t.abrupt("return");case 12:case"end":return t.stop()}}),t)})))()},uploadList:function(e){var t=this;return r(n.default.mark((function r(){var a,s,o;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:a=e.detail,s=(void 0===a?{}:a).songList,o=void 0===s?[]:s,t.setData({songs:o});case 3:case"end":return n.stop()}}),r)})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,r=void 0===n?0:n,a=t.navBarHeight,s=r+(void 0===a?0:a);this.setData({navFixedHeight:s})},getSingerAllSong:function(e){var a=this;return r(n.default.mark((function r(){var o,i,u,d,g,c,l,p,f,v,h,w,m,S;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=a.onloadOptions.singerId,i=void 0===o?"":o,u=a.data,d=u.songs,g=u.listTotal,c=u.pageSize,l=u.currentPage,!(g&&(l-1)*c>=g)){n.next=5;break}return wx.showToast({icon:"none",title:"已经到底了"}),n.abrupt("return");case 5:return p={singerId:i,pageSize:c,pageIndex:l},n.next=8,s.default.getsingerallsong(p);case 8:f=n.sent,v=f.songs,h=void 0===v?[]:v,w=f.total,m=void 0===w?0:w,S=e?h:[].concat(t(d),t(h)),a.setData({songs:S,listTotal:m,getSingerSongStatus:!0});case 15:case"end":return n.stop()}}),r)})))()},onReachBottom:function(){if(this.data.network){var e=this.data.currentPage+1;this.setData({currentPage:e}),this.getSingerAllSong()}else wx.showToast({icon:"none",title:"网络状态不佳，加载失败"})},syncSongList:function(t){var n=t.detail,r=(void 0===n?{}:n).songs,a=void 0===r?[]:r,s=this.data.songs;s=s.map((function(t){var n=t.id,r=a.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:r})})),this.setData({songs:s})},handelSong:function(){(0,a.navigateBack)({},["modules/songrequest/pages/already/already","modules/songrequest/pages/morecity/morecity","modules/songrequest/pages/search/search","modules/songrequest/pages/singerdetail/singerdetail","modules/songrequest/pages/musicdesk/musicdesk"])},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"uploadList",type:"bind:uploadList"},{name:"handelSong",type:"catch:tap"},{name:"syncSongList",type:"bind:syncSongList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/singerdetail/singerdetail.js'});require("modules/songrequest/pages/singerdetail/singerdetail.js");