$gwx10_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_15 || [];
function gz$gwx10_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'i-container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,10]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_15=true;
var x=['./tool-package/pages/author-following/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_15_1()
var fYB=_mz(z,'page-loading',['networkAwait',0,'networkFailed',1],[],e,s,gg)
_(r,fYB)
var cZB=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var c3B=_v()
_(cZB,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_n('follow-card')
_rz(z,b9B,'item',6,a6B,l5B,gg)
_(t7B,b9B)
return t7B
}
c3B.wxXCkey=4
_2z(z,4,o4B,e,s,gg,c3B,'item','index','index')
var h1B=_v()
_(cZB,h1B)
if(_oz(z,7,e,s,gg)){h1B.wxVkey=1
var o0B=_n('app-nodata')
_(h1B,o0B)
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,8,e,s,gg)){o2B.wxVkey=1
var xAC=_mz(z,'app-load-more',['endText',9,'loadEnd',1],[],e,s,gg)
_(o2B,xAC)
}
h1B.wxXCkey=1
h1B.wxXCkey=3
o2B.wxXCkey=1
o2B.wxXCkey=3
_(r,cZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/author-following/index.wxml'] = [$gwx10_XC_15, './tool-package/pages/author-following/index.wxml'];else __wxAppCode__['tool-package/pages/author-following/index.wxml'] = $gwx10_XC_15( './tool-package/pages/author-following/index.wxml' );
	;__wxRoute = "tool-package/pages/author-following/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/author-following/index.js";define("tool-package/pages/author-following/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../requests/request.js")),o=r(require("../../../service/user.js"));r(require("../../../config.js"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!0,networkFailed:!1,pageId:0,pageIndex:1,pageSize:10,pageList:[],pageLoading:!1,pageEnd:!1,sendType:""},onLoad:function(e){getApp().ah_stat().Page.init(),"fans"==e.sendType&&wx.setNavigationBarTitle({title:"Ta的粉丝"}),this.memberId=e.memberid,this.setData({sendType:e.sendType,memberId:e.memberid})},onReady:function(){},onShow:function(){this.data.pageEnd=!1,this.data.pageList=[],this.data.pageIndex=1,this.matchApiByType()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.matchApiByType(1)},matchApiByType:function(e){"follow"==this.data.sendType?this.getFollowList(e):this.getFansList(e)},getFollowList:function(){var r=arguments,i=this;return n(e().mark((function n(){var s,u,d,c,p,g,l,m,f,h,w,b,x,F,y,L;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=r.length>0&&void 0!==r[0]?r[0]:0,u=i.data,u.pageId,d=u.pageIndex,c=u.pageSize,p=u.pageList,g=u.pageLoading,l=u.pageEnd,!(s<2&&(l||g))){e.next=4;break}return e.abrupt("return");case 4:return 2===s&&(0,d=1,p=[]),i.setData({pageLoading:!0}),e.prev=6,m=o.default.getUser(),f={_appid:"user",auth:m?m.session:"",pageindex:d,pagesize:c,userId:i.data.memberId,fields:"fanscount,followcount"},console.log(f),e.next=12,a.default.getOthersFollowingList({data:f});case 12:if(h=e.sent,console.log(h),!h.returncode&&h.result){e.next=16;break}throw h;case 16:w=h.result,b=w.pageid,x=w.list,w.rowcount,console.log(x),F=(x||[]).map((function(e){return e.workscount=e.workscount||0,e.fanscount=e.fanscount||0,10===e.identitytype&&(e.levelicon=""),1===e.identitytype&&(e.levelicon="https://s.autoimg.cn/miniprogram/miniProgramNew/news/edit_auth.png"),{memberid:e.UserId,headimg:e.HeadImage,membername:e.Nickname,workscountFormat:e.FollowCount>1e4?"".concat((e.FollowCount/1e4).toFixed(1),"万"):e.FollowCount,fanscountFormat:e.FansCount>1e4?"".concat((e.FansCount/1e4).toFixed(1),"万"):e.FansCount}})),y=[].concat(t(p),t(F)),L=F.length<c,i.setData({pageId:b,pageIndex:L?d:d+1,pageList:y,pageEnd:L,pageLoading:!1,networkAwait:!1}),e.next=28;break;case 24:e.prev=24,e.t0=e.catch(6),console.error(e.t0),i.setData({pageEnd:!0,pageLoading:!1,networkFailed:0===s});case 28:return e.prev=28,2===s&&wx.stopPullDownRefresh(),e.finish(28);case 31:case"end":return e.stop()}}),n,null,[[6,24,28,31]])})))()},getFansList:function(r){var i=this;return n(e().mark((function n(){var s,u,d,c,p,g,l,m,f,h,w,b;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=i.data,u=s.pageIndex,d=s.pageSize,c=s.pageList,p=s.pageLoading,g=s.pageEnd,!(r<2&&(g||p))){e.next=3;break}return e.abrupt("return");case 3:return 2===r&&(pageId=0,u=1,c=[]),i.setData({pageLoading:!0}),e.prev=5,l=o.default.getUser(),m={userId:i.data.memberId,fields:"fansCount,followCount",pagesize:d,pageindex:u,otherUid:l?l.userid:""},e.next=10,a.default.getUserFansList({data:m});case 10:if(!(f=e.sent).returncode&&f.result){e.next=13;break}throw f;case 13:h=f.result.list,w=(h||[]).map((function(e){return e.workscount=e.FollowCount||0,e.fanscount=e.FansCount||0,10===e.identitytype&&(e.levelicon=""),1===e.identitytype&&(e.levelicon="https://s.autoimg.cn/miniprogram/miniProgramNew/news/edit_auth.png"),{memberid:e.userId,headimg:e.headImage,membername:e.nickname,workscountFormat:e.followCount>1e4?"".concat((e.followCount/1e4).toFixed(1),"万"):e.followCount,fanscountFormat:e.fansCount>1e4?"".concat((e.fansCount/1e4).toFixed(1),"万"):e.fansCount}})),b=[].concat(t(c),t(w)),i.setData({pageIndex:w.length<d?u:u+1,pageList:b,pageEnd:w.length<d,pageLoading:!1,networkAwait:!1}),e.next=23;break;case 19:e.prev=19,e.t0=e.catch(5),console.log(e.t0),i.setData({pageEnd:!0,pageLoading:!1,networkFailed:0===r});case 23:return e.prev=23,2===r&&wx.stopPullDownRefresh(),e.finish(23);case 26:case"end":return e.stop()}}),n,null,[[5,19,23,26]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/author-following/index.js'});require("tool-package/pages/author-following/index.js");