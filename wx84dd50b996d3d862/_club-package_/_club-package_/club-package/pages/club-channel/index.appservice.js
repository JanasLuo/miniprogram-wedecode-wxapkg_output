$gwx14_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_0 || [];
function gz$gwx14_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([1,'white'])
Z(z[0])
Z([3,'\x27white\x27'])
Z([[7],[3,'textOpacity']])
Z([[7],[3,'appTitile']])
Z([3,'club-channel'])
Z([[7],[3,'bbsInfo']])
Z([3,'getMainColor'])
Z([[7],[3,'clubFollowState']])
Z([3,'channelDetail'])
Z([3,'club-channel-main'])
Z([3,'channel-main'])
Z([[7],[3,'ClubSortItem']])
Z(z[8])
Z([3,'changeChannelTab'])
Z([3,'sortClick'])
Z([3,'clubChannelTab'])
Z([[7],[3,'categoriesList']])
Z([3,'clubChannelList'])
Z([3,'appLogin'])
Z([1,2001])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_0=true;
var x=['./club-package/pages/club-channel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
var oB=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'textOpacity',4,'title',5],[],e,s,gg)
_(r,oB)
var xC=_n('view')
_rz(z,xC,'class',7,e,s,gg)
var oD=_mz(z,'channel-detail',['bbsInfo',8,'bind:mainColor',1,'clubFollowState',2,'id',3],[],e,s,gg)
_(xC,oD)
var fE=_mz(z,'view',['class',12,'id',1],[],e,s,gg)
var cF=_mz(z,'channel-tab',['ClubSortItem',14,'bbsInfo',1,'bind:currentTab',2,'bind:sortClick',3,'id',4,'tabList',5],[],e,s,gg)
_(fE,cF)
var hG=_n('channel-list')
_rz(z,hG,'id',20,e,s,gg)
_(fE,hG)
_(xC,fE)
_(r,xC)
var oH=_mz(z,'app-user-login',['id',21,'zIndex',1],[],e,s,gg)
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-channel/index.wxml'] = [$gwx14_XC_0, './club-package/pages/club-channel/index.wxml'];else __wxAppCode__['club-package/pages/club-channel/index.wxml'] = $gwx14_XC_0( './club-package/pages/club-channel/index.wxml' );
	;__wxRoute = "club-package/pages/club-channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-channel/index.js";define("club-package/pages/club-channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),o=c(require("../../../requests/request.js")),l=c(require("../../../service/favorite.js")),u=c(require("../../../service/collect.js")),s=c(require("../../../utils/cache/cacheutil"));function c(t){return t&&t.__esModule?t:{default:t}}var b,d=getApp().globalData,g=d.navigationBarHeight;d.statusBarHeight;function h(t){if(t<1e4)return t;var e=parseInt(t)/1e4;return e>=1&&(e=e.toFixed(1)+"万"),e}Page({data:{navBackground:"transparent",textOpacity:0,appTitile:"",listHeight:"100vh",networkFailed:!1,networkAwait:!0,pageLoading:!1,pageEnd:!1,channelList:[],pageIndex:1,tabCurrent:0,leftSortCurrent:1,rightSortCurrent:1,bbsInfo:null,clubFollowState:!1,navigationBarHeight:g},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_forum_pv",t),this.setData(i({},t)),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#000000",animation:{duration:400,timingFunc:"easeIn"}}),this.getClubChannelDetail()},onShow:(b=r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case"end":return t.stop()}}),t)}))),function(){return b.apply(this,arguments)}),getClubChannelDetail:function(){var t=this;return r(a().mark((function e(){var n,r,u,c;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data.id,e.prev=1,r={data:{bbsId:n}},e.next=5,o.default.getSeriesClubDetail(r);case 5:u=e.sent,c=u.result[0],c=i(i({},c),{},{bbsimgurl:c.bbsimgurl?c.bbsimgurl:"https://z.autoimg.cn/miniprogram_service/wxapp/club/clubChannelBg.png",topicCount:h(c.topicCount),initTopicCount:c.topicCount}),t.setData({bbsInfo:c,appTitile:c.bbsname},(function(){t.getFollowStatus(n),t.getOrderedCategories(n),t.selectComponent("#channelDetail").handleExtractColor(c.bbsimgurl);var e=t.selectComponent("#clubChannelTab"),a=wx.getStorageSync(s.default.ClubSortItem),r=t.selectComponent("#clubChannelList");a&&a.data.allSortCurrent?(e.handRightInfo({allSortCurrent:a.data.allSortCurrent,allSortCurrentName:a.data.allSortCurrentName}),r.handLeInitList({tagId:0,leftId:1,rightId:a.data.allSortCurrent,bbsId:n})):(e.handRightInfo({allSortCurrent:2,allSortCurrentName:"最新发布"}),r.handLeInitList({tagId:0,leftId:1,rightId:2,bbsId:n}));var i=wx.getStorageSync(s.default.ClubHomeOneTab);i&&i.data&&(i.data.forEach((function(t,e){t.bbsid==n&&(t.tip=0,t.topicCount=c.topicCount)})),s.default.put(s.default.ClubHomeOneTab,i.data)),l.default.putClubHistory({bbsid:c.bbsid,bbsname:c.bbsname,bbslogo:c.bbsimgurl,topicscount:c.topicCount,bbs:c.bbs,initTopicCount:c.initTopicCount,tip:0}),t.initHeight()})),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(1),console.log("获取论坛频道详情",e.t0);case 14:case"end":return e.stop()}}),e,null,[[1,11]])})))()},initHeight:function(){var t=this;this.middleHeight=40,wx.createSelectorQuery().select(".channel-tab").boundingClientRect((function(e){t.setData({tabsHeight:e.height})})).exec()},sortClick:function(t){wx.pageScrollTo({scrollTop:0,duration:300})},getOrderedCategories:function(t){var i=this;return r(a().mark((function r(){var l,u,s;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,l={_appid:"club",bbsId:t},a.next=4,o.default.getOrderedCategories({data:l});case 4:if(0===(u=a.sent).returncode||u.result){a.next=7;break}throw u;case 7:u.result=u.result.map((function(t){return t.key=t.tagId,t.value=t.tagName,t})),s=[e(e(e({clickCount:0,key:0,tagId:0,tagName:"全部",tagOrder:0},"tagOrder",0),"totalCount",0),"value","全部")].concat(n(u.result)),i.setData({categoriesList:s}),a.next=15;break;case 12:a.prev=12,a.t0=a.catch(0),console.log("获取tab标签分类",a.t0);case 15:case"end":return a.stop()}}),r,null,[[0,12]])})))()},getFollowStatus:function(t){var e=this;return r(a().mark((function n(){var r;return a().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,u.default.selectList({objid:t,objurl:"/club-package/pages/club-channel/index?id=".concat(t),typeid:8});case 2:r=n.sent,e.setData({clubFollowState:r});case 4:case"end":return n.stop()}}),n)})))()},getMainColor:function(t){var e=t.detail.split(", "),n=[];e.map((function(t){n.push(parseInt(t)/2)})),n=(n=n.slice(0,3)).toString(),this.mainColor=n},onPageScroll:function(t){var e=this,n=t.scrollTop,a=(n/this.middleHeight).toFixed(1),r="rgba("+this.mainColor+","+a+")";setTimeout((function(){e.setData({navBackground:r,textOpacity:a})}),50),n>=this.middleHeight&&this.setData({distance:this.data.navigationBarHeight})},changeChannelTab:function(t){var e=this,n=t.detail,a=n.switchCurrent,r=n.hotSortCurrent,i=n.allSortCurrent;this.setData({tagId:a,leftId:r,rightId:i},(function(){e.selectComponent("#clubChannelList").handLeInitList({tagId:a,leftId:r,rightId:i,bbsId:e.data.bbsInfo.bbsid}),e.setContentScrollTop()}))},setContentScrollTop:function(e){var n=this,a=wx.createSelectorQuery();a.select(".channel-tab").boundingClientRect(),a.select(".channel-list").boundingClientRect(),a.exec((function(e){var a=t(e,2),r=a[0],i=a[1],o=n.data.navigationBarHeight+r.height;o>i.top&&wx.pageScrollTo({duration:0,scrollTop:o-35})}))},onReachBottom:function(){this.selectComponent("#clubChannelList").onScrollToLower()}});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-channel/index.js'});require("club-package/pages/club-channel/index.js");