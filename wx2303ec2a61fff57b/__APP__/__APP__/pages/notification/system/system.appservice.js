$gwx_XC_154=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_154 || [];
function gz$gwx_XC_154_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_154_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_154_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_154_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'list']],[3,'data']])
Z([3,'index'])
Z([3,'onViewMessage'])
Z([3,'notify-list__item'])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'state']],[1,0]])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_154_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_154_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_154=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_154=true;
var x=['./pages/notification/system/system.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_154_1()
var lAQB=_v()
_(r,lAQB)
var aBQB=function(eDQB,tCQB,bEQB,gg){
var xGQB=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],eDQB,tCQB,gg)
var oHQB=_v()
_(xGQB,oHQB)
if(_oz(z,5,eDQB,tCQB,gg)){oHQB.wxVkey=1
}
var fIQB=_n('van-icon')
_rz(z,fIQB,'name',6,eDQB,tCQB,gg)
_(xGQB,fIQB)
oHQB.wxXCkey=1
_(bEQB,xGQB)
return bEQB
}
lAQB.wxXCkey=4
_2z(z,0,aBQB,e,s,gg,lAQB,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_154";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_154();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/notification/system/system.wxml'] = [$gwx_XC_154, './pages/notification/system/system.wxml'];else __wxAppCode__['pages/notification/system/system.wxml'] = $gwx_XC_154( './pages/notification/system/system.wxml' );
	;__wxRoute = "pages/notification/system/system";__wxRouteBegin = true;__wxAppCurrentFile__="pages/notification/system/system.js";define("pages/notification/system/system.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),a=require("@/request/user-server");Page({data:{badgeNumber:0,list:{pageNum:0,pageSize:6,loading:!1,finished:!1,empty:!1,data:[]}},onLoad:function(){this.init()},init:function(){this.getUserBadgeNumber(),this.loadNextPageData()},loadNextPageData:function(){var e=this;if(!this.data.list.loading&&!this.data.list.finished){this.setData({"list.loading":!0});var t=JSON.parse(JSON.stringify(this.data.list));t.pageNum+=1;var i={pageNum:t.pageNum,pageSize:t.pageSize};(0,a.reqGetUserMessageList)(i).then((function(a){var i=a.data;t.data=t.data.concat(i),t.loading=!1,t.empty=0===t.data.length,(0===i.length||i.length<t.pageSize)&&(t.finished=!0),e.setData({list:t}),wx.stopPullDownRefresh()}))}},getUserBadgeNumber:function(){var e=this;(0,a.reqGetUserMessageUnreadCount)().then((function(a){e.setData({badgeNumber:a.data})}))},onPullDownRefresh:function(){this.setData({list:{pageNum:0,pageSize:6,loading:!1,finished:!1,empty:!1,data:[]}}),this.getUserBadgeNumber(),this.loadNextPageData()},onReachBottom:function(){this.loadNextPageData()},onOneClickRead:function(){var e=this;this.data.badgeNumber>0?(wx.showLoading({title:"加载中...",mask:!0}),(0,a.reqUserOneClickRead)().then((function(){wx.hideLoading(),wx.showToast({title:"已全部标记为已读",icon:"none"}),e.markAllMessagesAsRead(),e.updatePrevPageInfo()}))):wx.showToast({title:"暂无未读消息",icon:"none"})},markAllMessagesAsRead:function(){var e=this.data.list;e.data.forEach((function(e){return e.state=1})),this.setData({"list.data":e.data,badgeNumber:0})},updatePrevPageInfo:function(){var e=this.getOpenerEventChannel();e&&e.emit("updateBadgeNumber")},onViewMessage:function(t){var i=t.currentTarget.dataset.index,s=this.data.list.data[i];s.state||(s.state=1,(0,a.reqMarkMessageRead)({informId:s.informId}),this.setData(e({},"list.data["+i+"]",s))),s.appletUrl?wx.navigateTo({url:s.appletUrl}):wx.showToast({title:"该消息暂不支持查看详情",icon:"none"})}});
},{isPage:true,isComponent:true,currentFile:'pages/notification/system/system.js'});require("pages/notification/system/system.js");