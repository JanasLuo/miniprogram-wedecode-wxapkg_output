$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([1,false])
Z([3,'消息'])
Z([3,'handleRefresh'])
Z([3,'handleLoadMore'])
Z([[7],[3,'loadingProps']])
Z([[4],[[5],[[5],[[5],[[5],[1,'下拉刷新']],[1,'松手刷新']],[1,'']],[1,'刷新完成']]])
Z(z[1])
Z([[7],[3,'isRefreshing']])
Z([3,'body'])
Z([[7],[3,'dataSource']])
Z([3,'id'])
Z([3,'onItemAppear'])
Z([3,'onItemTap'])
Z([[7],[3,'item']])
Z([1,true])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z(z[14])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,6]])
Z(z[14])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z(z[14])
Z([[12],[[6],[[7],[3,'index']],[3,'noChatSession']],[[5],[[7],[3,'dataSource']]]])
Z([3,'暂时没有聊天消息哦'])
Z([[7],[3,'loadError']])
Z(z[4])
Z([[7],[3,'hasMore']])
Z([[7],[3,'robotHelperData']])
Z([[7],[3,'isError']])
Z([3,'刷新'])
Z(z[3])
Z([3,'这里信息量太大，给我点时间准备下嘛~'])
Z([3,'页面加载失败，请刷新重试'])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([3,'登录'])
Z([3,'handleJumpLogin'])
Z([3,'您还没有登录，请登录后查看消息'])
Z([3,'暂无法查看消息'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./pages/chat-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var a4K=_n('view')
_rz(z,a4K,'class',0,e,s,gg)
var b7K=_mz(z,'navbar',['showBackIcon',1,'title',1],[],e,s,gg)
_(a4K,b7K)
var o8K=_mz(z,'t-pull-down-refresh',['bind:refresh',3,'bind:scrolltolower',1,'loadingProps',2,'loadingTexts',3,'showScrollbar',4,'value',5],[],e,s,gg)
var x9K=_mz(z,'scroll-view',['scrollY',-1,'class',9],[],e,s,gg)
var fAL=_v()
_(x9K,fAL)
var cBL=function(oDL,hCL,cEL,gg){
var lGL=_mz(z,'appear',['bind:appear',12,'bind:tap',1,'data-item',2,'noRepeat',3],[],oDL,hCL,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,16,oDL,hCL,gg)){aHL.wxVkey=1
var tIL=_n('system-notice-card')
_rz(z,tIL,'sessionInfo',17,oDL,hCL,gg)
_(aHL,tIL)
}
else if(_oz(z,18,oDL,hCL,gg)){aHL.wxVkey=2
var eJL=_n('reply-notice-card')
_rz(z,eJL,'sessionInfo',19,oDL,hCL,gg)
_(aHL,eJL)
}
else if(_oz(z,20,oDL,hCL,gg)){aHL.wxVkey=3
var bKL=_n('im-card')
_rz(z,bKL,'sessionInfo',21,oDL,hCL,gg)
_(aHL,bKL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
aHL.wxXCkey=3
aHL.wxXCkey=3
_(cEL,lGL)
return cEL
}
fAL.wxXCkey=4
_2z(z,10,cBL,e,s,gg,fAL,'item','index','id')
var o0K=_v()
_(x9K,o0K)
if(_oz(z,22,e,s,gg)){o0K.wxVkey=1
var oLL=_n('empty')
_rz(z,oLL,'title',23,e,s,gg)
_(o0K,oLL)
}
else if(_oz(z,24,e,s,gg)){o0K.wxVkey=2
var xML=_n('load-error')
_rz(z,xML,'bind:click',25,e,s,gg)
_(o0K,xML)
}
else if(_oz(z,26,e,s,gg)){o0K.wxVkey=3
var oNL=_n('load-more')
_(o0K,oNL)
}
else{o0K.wxVkey=4
var fOL=_n('no-more')
_(o0K,fOL)
}
var cPL=_n('robot-helper-pop')
_rz(z,cPL,'robotData',27,e,s,gg)
_(x9K,cPL)
o0K.wxXCkey=1
o0K.wxXCkey=3
o0K.wxXCkey=3
o0K.wxXCkey=3
o0K.wxXCkey=3
_(o8K,x9K)
_(a4K,o8K)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,28,e,s,gg)){t5K.wxVkey=1
var hQL=_mz(z,'full-screen-state',['actionTx',29,'bind:action',1,'subTitle',2,'title',3],[],e,s,gg)
_(t5K,hQL)
}
var e6K=_v()
_(a4K,e6K)
if(_oz(z,33,e,s,gg)){e6K.wxVkey=1
var oRL=_mz(z,'full-screen-state',['actionTx',34,'bind:action',1,'subTitle',2,'title',3],[],e,s,gg)
_(e6K,oRL)
}
t5K.wxXCkey=1
t5K.wxXCkey=3
e6K.wxXCkey=1
e6K.wxXCkey=3
_(r,a4K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/chat-list/index.wxml'] = [$gwx_XC_48, './pages/chat-list/index.wxml'];else __wxAppCode__['pages/chat-list/index.wxml'] = $gwx_XC_48( './pages/chat-list/index.wxml' );
	;__wxRoute = "pages/chat-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/chat-list/index.js";define("pages/chat-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[2990],{Cdns:function(t,o,i){var e=i("BDsD"),s=i("pkFB"),a=i("3+UJ"),n=i("BYVN");Page({pageName:"Page_xyMiniMessage",data:{dataSource:[],isRefreshing:!1,isLogin:!0,inited:!1,hasMore:!0,isError:!1,isShow:!0,loadError:!1,isFollow:!1,needShowFollow:!1,loadingProps:{size:"50rpx",theme:"dots"},robotHelperData:{},isShowRobotFollow:!1},handleLoadMore:function(){var t=this;this.data.hasMore?(this.setData({loadError:!1}),s.ZP.session.next().then((function(o){var i=o.hasMore;t.setData({hasMore:i})})).catch((function(){(0,a.CF)("拉取失败，请稍后重试."),t.setData({loadError:!0})}))):this.setData({hasMore:!1})},handleJumpFollow:function(){a.ap.clkReportWithAutoPrefix("FollowGuide"),wx.navigateTo({url:"/pages/webview/index?url=https://mp.weixin.qq.com/s/BrZuLd1XuXI3LzYOrkrANA"})},handleCloseFollow:function(){a.ap.clkReportWithAutoPrefix("FollowGuideClose");var t=(new Date).getTime();a.tO.set(a.rD,t,!0),this.setData({needShowFollow:!1})},handleJumpLogin:function(){return a.EA.$goLogin()},handleRefresh:function(){var t=this;this.setData({isRefreshing:!0}),s.ZP.region.sync({regionInfos:n.Z.region.get(),finish:function(){setTimeout((function(){t.setData({isRefreshing:!1})}),500)}})},formatts:function(t){return(null==t?void 0:t.lastMsgTs)&&(t.lastMsgTime=a.HT.timeStr1(t.lastMsgTs)),t},didSessionUpdate:function(t){this.setData({isError:!1});var o=t.session;this.setData({dataSource:o.map(this.formatts)});var i=t.hasMore;void 0!==i&&this.setData({hasMore:i})},didEmpty:function(){this.setData({dataSource:[],hasMore:!1})},didError:function(){this.setData({isError:!0})},didLogout:function(){this.setData({dataSource:[],hasMore:!0,isLogin:!1})},didLogin:function(){this.setData({isLogin:!0}),this.initData()},didUnreadUpdate:function(){this.data.isShow&&s.ZP.unread.refreshTab()},initData:function(){if(!this.data.inited){var t=n.Z.session.get();this.setData({inited:!0,hasMore:!0,dataSource:t.map(this.formatts)}),0===t.length?this.setData({hasMore:!1}):t.length<10&&this.handleLoadMore()}},onLoad:function(){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var t=a.EA.$checkUserLogin();this.setData({isLogin:t}),t&&this.initData(),a.EA.$on("login",this.didLogin),a.EA.$on("logout",this.didLogout),s.ZP.on(s.du,this.didSessionUpdate),s.ZP.on(s.X_,this.didEmpty),s.ZP.on(s.Hn,this.didError),s.ZP.on(s.PO,this.didUnreadUpdate)},initFollowTips:function(){return(0,e.mG)(this,void 0,void 0,(function(){var t,o,i,s,n;return(0,e.Jh)(this,(function(e){switch(e.label){case 0:return t=this,a.ZN.queryFollowInfo().then((function(o){t.setData({isFollow:"1"===o.subscribe}),"1"!==o.subscribe&&a.ap.expReportWithAutoPrefix("FollowGuide")})).catch((function(){})),[4,a.tO.get(a.rD,!0)];case 1:return o=e.sent(),i=function(t,o){return t.getFullYear()===o.getFullYear()&&t.getMonth()===o.getMonth()&&t.getDate()===o.getDate()},o?(s=new Date(o),n=new Date,i(s,n)?this.setData({needShowFollow:!1}):this.setData({needShowFollow:!0})):this.setData({needShowFollow:!0}),[2]}}))}))},onUnload:function(){a.EA.$off("login",this.didLogin),a.EA.$off("logout",this.didLogout),s.ZP.off(s.du,this.didSessionUpdate),s.ZP.off(s.X_,this.didEmpty),s.ZP.off(s.Hn,this.didError),s.ZP.off(s.PO,this.didUnreadUpdate)},onShow:function(){a.ap.expReportWithAutoPrefix(""),this.setData({isShow:!0}),this.initFollowTips(),this.initRobotHelperData();var t=a.EA.$checkUserLogin();this.setData({isLogin:t})},onHide:function(){this.setData({isShow:!1})},initRobotHelperData:function(){var t=this;(0,a.ed)(109).then((function(o){t.setData({robotHelperData:o,isShowRobotFollow:!o.isAddedRobot&&o.jumpUrl})}))},onItemAppear:function(t){var o=t.currentTarget.dataset.item;a.ap.expReportWithAutoPrefix("Session",{session_id:o.id,session_type:o.type})},onItemTap:function(t){var o=t.currentTarget.dataset.item;a.ap.clkReportWithAutoPrefix("Session",{session_id:o.id,session_type:o.type})},handleJumpRobot:function(){var t,o;(null===(t=this.data.robotHelperData)||void 0===t?void 0:t.jumpUrl)&&(0,a.WO)(null===(o=this.data.robotHelperData)||void 0===o?void 0:o.jumpUrl)},handleCloseRobot:function(){this.setData({isShowRobotFollow:!1})}})}},function(t){t.O(0,[9986,2993],(function(){return"Cdns",t(t.s="Cdns")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/chat-list/index.js'});require("pages/chat-list/index.js");