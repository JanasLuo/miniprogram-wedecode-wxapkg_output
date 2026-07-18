$gwx14_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_1 || [];
function gz$gwx14_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'全部论坛'])
Z([3,'all-club'])
Z([[7],[3,'navList']])
Z([3,'index'])
Z([3,'navChange'])
Z([3,'club-nav-item'])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'navCurrent']],[[7],[3,'index']]])
Z([3,'all-club-main'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,2]]],[[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'=='],[[7],[3,'navCurrent']],[1,1]]]])
Z([3,'tapBrandItem'])
Z([1,'car'])
Z(z[0])
Z([[2,'+'],[[7],[3,'topHeight']],[1,10]])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'scrolltolower'])
Z([1,false])
Z([3,'all-club-content'])
Z(z[0])
Z(z[16])
Z([[7],[3,'current']])
Z([[7],[3,'scrollTop']])
Z(z[0])
Z(z[21])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,1]]],[[6],[[7],[3,'clubItemList']],[3,'length']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'=='],[[7],[3,'navCurrent']],[1,0]]],[[6],[[7],[3,'clubItemList']],[3,'length']]]])
Z([3,'club-main-container'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,1]]],[[6],[[7],[3,'clubItemList']],[3,'length']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'=='],[[7],[3,'navCurrent']],[1,0]]],[[6],[[7],[3,'clubItemList']],[3,'length']]]],[1,'margin-top: 72rpx;'],[1,'']])
Z([[6],[[7],[3,'clubItemList']],[3,'length']])
Z([3,'all-club-content-other'])
Z([3,'handleChannel'])
Z([[7],[3,'clubItemList']])
Z([[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,0]]])
Z([[7],[3,'pageEnd']])
Z([3,'出门在外，很快就回来…'])
Z([[7],[3,'nodataText']])
Z([3,'center'])
Z([[7],[3,'clearHistoryPop']])
Z([3,'9999'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_1=true;
var x=['./club-package/pages/club-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_1_1()
var oJ=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oJ)
var lK=_n('view')
_rz(z,lK,'class',3,e,s,gg)
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['bindtap',6,'class',1,'data-index',2],[],bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,9,bO,eN,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,4,tM,e,s,gg,aL,'item','index','index')
var cT=_n('view')
_rz(z,cT,'class',10,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,11,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'club-car',['bind:tapBrandItem',12,'currentName',1,'isReady',2,'topHeight',3],[],e,s,gg)
_(hU,oV)
}
else{hU.wxVkey=2
var cW=_v()
_(hU,cW)
if(_oz(z,16,e,s,gg)){cW.wxVkey=1
var oX=_mz(z,'page-loading',['bind:reload',17,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(cW,oX)
}
var lY=_mz(z,'scroll-view',['bindscrolltolower',20,'bounces',1,'class',2,'enhanced',3,'hidden',4,'scrollIntoView',5,'scrollTop',6,'scrollY',7,'showScrollbar',8],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,29,e,s,gg)){aZ.wxVkey=1
}
var t1=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,32,e,s,gg)){e2.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',33,e,s,gg)
var x5=_mz(z,'club-item',['bind:channelItem',34,'itemList',1],[],e,s,gg)
_(b3,x5)
var o4=_v()
_(b3,o4)
if(_oz(z,36,e,s,gg)){o4.wxVkey=1
var o6=_n('list-bottom')
_rz(z,o6,'isEnd',37,e,s,gg)
_(o4,o6)
}
o4.wxXCkey=1
o4.wxXCkey=3
_(e2,b3)
}
else{e2.wxVkey=2
var f7=_mz(z,'list-nodata',['subtext',38,'text',1],[],e,s,gg)
_(e2,f7)
}
e2.wxXCkey=1
e2.wxXCkey=3
e2.wxXCkey=3
_(lY,t1)
aZ.wxXCkey=1
_(hU,lY)
cW.wxXCkey=1
cW.wxXCkey=3
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
_(lK,cT)
_(r,lK)
var c8=_mz(z,'pop-up',['position',40,'show',1,'zIndex',2],[],e,s,gg)
_(r,c8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-list/index.wxml'] = [$gwx14_XC_1, './club-package/pages/club-list/index.wxml'];else __wxAppCode__['club-package/pages/club-list/index.wxml'] = $gwx14_XC_1( './club-package/pages/club-list/index.wxml' );
	;__wxRoute = "club-package/pages/club-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-list/index.js";define("club-package/pages/club-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=u(require("../../../requests/request")),r=u(require("../../../utils/debounce.js")),o=require("../../../utils/ImageCommon.js"),i=u(require("../../../service/favorite")),s=u(require("../../../service/user"));function u(t){return t&&t.__esModule?t:{default:t}}var c=getApp().globalData,l=c.navigationBarHeight,g=c.statusBarHeight;function p(t){if(t<1e4)return t;var e=parseInt(t)/1e4;return e>=1&&(e=e.toFixed(1)+"万"),e}function h(t){return t.forEach((function(t){t.topicscount=p(t.topicscount),t.bbslogo?t.logo=o.ImageCommon.ConvartImage("https://car2.autoimg.cn".concat(t.bbslogo),"100x100_c40_"):t.logo=d()})),t}function d(){return["https://app2.autoimg.cn/appdfs/g26/M03/0E/25/autohomecar__ChsEe1_QZEGAbCGzAABoP-FFe9E298.png","https://app2.autoimg.cn/appdfs/g26/M02/60/0B/autohomecar__ChwFkF_QZEKARbNsAAB1b90A_hM544.png","https://app2.autoimg.cn/appdfs/g26/M0B/0E/25/autohomecar__ChsEe1_QZEKAWAuqAABzHVdWZug467.png"][Math.floor(3*Math.random())]}Page({data:{navigationBarHeight:l,topHeight:l+g+26,navList:[],navCurrent:0,clubItemList:[],clearHistoryPop:!1,nodataText:"暂无数据",networkAwait:!0,networkFailed:!1,pageindex:1,pagesize:20,pageEnd:!1,isLogin:!1},current:-1,onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_alllist_pv",t)},onShow:function(){this.getClubTypeCount()},onReload:(0,r.default)((function(){this.setData({networkFailed:!1,clubItemList:[]})}),300),getClubTypeCount:function(){var r=this;return a(t().mark((function a(){var o,i,u,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!s.default.getUser()){t.next=4;break}return t.next=4,r.getMineFollow(1,!0);case 4:return t.next=6,r.getBrowsingHistory(!0);case 6:return t.next=8,r.getPlayCar(!0);case 8:return o={_appid:"club"},t.next=11,n.default.getClubTypeCount({data:o});case 11:if(0===(i=t.sent).returncode){t.next=14;break}throw i;case 14:u=i.result,c=[{title:"浏览记录",num:r.browsingCount||0},{title:"汽车",num:"c"==u[1].bbstype?u[1].count:0},{title:"玩车",num:r.playCarCount||0},{title:"地区",num:"a"==u[0].bbstype?u[0].count:0},{title:"主题",num:"o"==u[2].bbstype?u[2].count:0}],s.default.getUser()&&(c=[{title:"我的关注",num:r.followCount||0}].concat(e(c))),l=-1!==r.current?r.current:s.default.getUser()?2:1,r.setData({navList:c,isLogin:!!s.default.getUser(),navCurrent:l}),t.next=24;break;case 21:t.prev=21,t.t0=t.catch(0),console.log("车系、地区、主题论坛左侧个数",t.t0);case 24:case"end":return t.stop()}}),a,null,[[0,21]])})))()},navChange:function(t){var e=t.currentTarget.dataset.index,a=this.data,n=a.navCurrent,r=a.isLogin,o=a.navList;a.topHeight;if(n!=e){var i="";this.setData({pageindex:1,clubItemList:[]}),this.changeCommon(e),r?(0==e&&(i="暂无关注数据"),1==e&&(i="暂无浏览记录")):0==e&&(i="暂无浏览记录"),this.setData({nodataText:i,navCurrent:e,scrollTop:0},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_class_click",{type:o[e].title}),setTimeout((function(){wx.pageScrollTo({scrollTop:0,duration:0})}),100)}))}},changeCommon:function(t){var e=this.data.isLogin;if(this.setData({pageindex:1,clubItemList:[],networkAwait:!0}),e)0==t&&this.getMineFollow(1),1==t&&this.getBrowsingHistory(),3==t&&this.getPlayCar(),4!=t&&5!=t||this.getAOClubList(t);else if(0==t&&this.getBrowsingHistory(),2==t&&this.getPlayCar(),3==t||4==t){var a=3==t?4:5;this.getAOClubList(a)}},getMineFollow:function(){var r=arguments,i=this;return a(t().mark((function a(){var u,c,l,g,h,b,f,m,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return u=r.length>0&&void 0!==r[0]?r[0]:1,c=r.length>1&&void 0!==r[1]&&r[1],l=i.data,g=l.pagesize,h=l.clubItemList,l.scrollTop,t.prev=3,b={data:{userid:s.default.getUser()?s.default.getUser().userid:0,pageindex:u,pagesize:g,lastTimestamp:(new Date).getTime()}},t.next=7,n.default.getClubOneTag(b);case 7:if(0===(f=t.sent).returncode||f.result){t.next=10;break}throw f;case 10:if((m=f.result.result).forEach((function(t){t.topicscount=p(t.topicCount),t.bbsimgurl?t.logo=o.ImageCommon.ConvartImage("https://".concat(t.bbsimgurl),"100x100_c40_"):t.logo=d()})),v=[].concat(e(h),e(m)),!c){t.next=17;break}return i.followCount=f.result.returncode,i.setData({pageEnd:!0,networkAwait:!1}),t.abrupt("return");case 17:i.setData({pageEnd:v.length===f.result.returncode,clubItemList:v,networkAwait:!1},(function(){v.length!==f.result.returncode&&i.setData({scrollTop:0})})),t.next=24;break;case 20:t.prev=20,t.t0=t.catch(3),console.log("我的关注",t.t0),i.setData({pageEnd:!1,networkAwait:!1});case 24:case"end":return t.stop()}}),a,null,[[3,20]])})))()},getBrowsingHistory:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],e=wx.getStorageSync("cachekey.CLUBLISTHISTORY"),a=e.data||[];if(a.length)return a.forEach((function(t){t.topicscount=t.topicscount,t.bbslogo?t.logo=o.ImageCommon.ConvartImage(t.bbslogo,"100x100_c40_"):t.logo=d()})),t?(this.browsingCount=a.length,void this.setData({networkAwait:!1})):void this.setData({clubItemList:a,networkAwait:!1});this.browsingCount=0,this.setData({clubItemList:[],networkAwait:!1})},getPlayCar:function(){var e=arguments,r=this;return a(t().mark((function a(){var o,i,s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.length>0&&void 0!==e[0]&&e[0],t.prev=1,i={_appid:"club",bbsIds:"200063,200223,2015707,200057"},t.next=5,n.default.getclubinfobybbsIds({data:i});case 5:if(0===(s=t.sent).returncode){t.next=8;break}throw s;case 8:if(u=h(u=s.result),!o){t.next=14;break}return r.playCarCount=u.length,r.setData({networkAwait:!1}),t.abrupt("return");case 14:r.setData({clubItemList:u,networkAwait:!1,scrollTop:0}),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(1),console.log("获取玩车列表",t.t0),r.setData({networkAwait:!1});case 21:case"end":return t.stop()}}),a,null,[[1,17]])})))()},getAOClubList:function(e){var r=this;return a(t().mark((function a(){var o,i,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o={_appid:"club",bbs:4==e?"a":5==e?"o":""},t.next=4,n.default.getAOClubList({data:o});case 4:if(0===(i=t.sent).returncode){t.next=7;break}throw i;case 7:s=h(s=i.result),r.setData({clubItemList:s,networkAwait:!1,scrollTop:0}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(0),console.log("获取地区/主题论坛列表",t.t0),r.setData({networkAwait:!1});case 16:case"end":return t.stop()}}),a,null,[[0,12]])})))()},handleChannel:function(t){var e=t.detail;getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_forumname_click",{bbsid:e.bbsid}),this.current=this.data.navCurrent,wx.navigateTo({url:"/club-package/pages/club-channel/index?id=".concat(e.bbsid)})},tapBrandItem:function(){this.current=this.data.navCurrent},clearHistory:function(t){var e=t.currentTarget.dataset.clear,a=this.data,n=a.clearHistoryPop,r=a.navList;e&&(s.default.getUser()?r[1].num=0:r[0].num=0,this.setData({clubItemList:[]},(function(){i.default.removeClubHistory()}))),this.setData({navList:r,clearHistoryPop:!n})},changeCar:function(){this.setData({navCurrent:this.data.isLogin?2:1})},scrolltolower:function(){if(0==this.data.navCurrent){if(this.data.pageEnd)return;this.data.pageindex++,this.getMineFollow(this.data.pageindex)}}});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-list/index.js'});require("club-package/pages/club-list/index.js");