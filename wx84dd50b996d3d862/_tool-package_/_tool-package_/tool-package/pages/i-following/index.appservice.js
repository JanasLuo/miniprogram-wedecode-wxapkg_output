$gwx10_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_53 || [];
function gz$gwx10_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'i-container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'unfollow'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,10]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_53=true;
var x=['./tool-package/pages/i-following/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_53_1()
var tSP=_mz(z,'page-loading',['networkAwait',0,'networkFailed',1],[],e,s,gg)
_(r,tSP)
var eTP=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var xWP=_v()
_(eTP,xWP)
var oXP=function(cZP,fYP,h1P,gg){
var c3P=_mz(z,'follow-card',['bind:unfollow',6,'item',1],[],cZP,fYP,gg)
_(h1P,c3P)
return h1P
}
xWP.wxXCkey=4
_2z(z,4,oXP,e,s,gg,xWP,'item','index','index')
var bUP=_v()
_(eTP,bUP)
if(_oz(z,8,e,s,gg)){bUP.wxVkey=1
var o4P=_n('app-nodata')
_(bUP,o4P)
}
var oVP=_v()
_(eTP,oVP)
if(_oz(z,9,e,s,gg)){oVP.wxVkey=1
var l5P=_mz(z,'app-load-more',['endText',10,'loadEnd',1],[],e,s,gg)
_(oVP,l5P)
}
bUP.wxXCkey=1
bUP.wxXCkey=3
oVP.wxXCkey=1
oVP.wxXCkey=3
_(r,eTP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-following/index.wxml'] = [$gwx10_XC_53, './tool-package/pages/i-following/index.wxml'];else __wxAppCode__['tool-package/pages/i-following/index.wxml'] = $gwx10_XC_53( './tool-package/pages/i-following/index.wxml' );
	;__wxRoute = "tool-package/pages/i-following/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-following/index.js";define("tool-package/pages/i-following/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=s(require("../../../requests/request.js")),r=s(require("../../../service/user.js")),i=s(require("../../../config.js"));function s(e){return e&&e.__esModule?e:{default:e}}function u(e){return(e=e.replace("v","")).split(".").map((function(e){return e.length>1?e.split("")[0]:e})).join(".")}Page({data:{networkAwait:!0,networkFailed:!1,pageId:0,pageIndex:1,pageSize:100,pageList:[],pageLoading:!1,pageEnd:!1},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_my_following_pv"),this.getFollowList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getFollowList(1)},unfollow:function(e){var t=e.detail,n=this.data.pageList;n=n.filter((function(e){return e.memberid!==t})),this.setData({pageList:n})},getFollowList:function(){var s=arguments,p=this;return a(e().mark((function a(){var c,l,g,d,f,w,h,m,v,b,k,L,x,F,_,q;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c=s.length>0&&void 0!==s[0]?s[0]:0,l=p.data,g=l.pageId,d=l.pageIndex,f=l.pageSize,w=l.pageList,h=l.pageLoading,m=l.pageEnd,!(c<2&&(m||h))){e.next=4;break}return e.abrupt("return");case 4:return 2===c&&(g=0,d=1,w=[]),p.setData({pageLoading:!0}),v=r.default.getUser(),e.prev=7,e.next=10,o.default.getUserFollowing({data:{ver:u(i.default.statAppVersion),did:getApp().globalData.openid,oprtype:c,pageid:g,pagesize:f,pcpopclub:v.session,auth:v.session,fields:"fanscount,followcount"}});case 10:if(!(b=e.sent).returncode&&b.result){e.next=13;break}throw b;case 13:k=b.result,L=k.pageid,x=k.data,F=k.isloadmore,_=(x||[]).map((function(e){return e.workscount=e.workscount||0,e.fanscount=e.fanscount||0,10===e.identitytype&&(e.levelicon=""),1===e.identitytype&&(e.levelicon="https://s.autoimg.cn/miniprogram/miniProgramNew/news/edit_auth.png"),n(n({},e),{},{workscountFormat:e.workscount>1e4?"".concat((e.workscount/1e4).toFixed(1),"万"):e.workscount,fanscountFormat:e.fanscount>1e4?"".concat((e.fanscount/1e4).toFixed(1),"万"):e.fanscount})})),q=[].concat(t(w),t(_)),p.setData({pageId:L,pageIndex:F?d+1:d,pageList:q,pageEnd:!F,pageLoading:!1,networkAwait:!1}),e.next=23;break;case 19:e.prev=19,e.t0=e.catch(7),console.error(e.t0),p.setData({pageEnd:!0,pageLoading:!1,networkFailed:0===c});case 23:return e.prev=23,2===c&&wx.stopPullDownRefresh(),e.finish(23);case 26:case"end":return e.stop()}}),a,null,[[7,19,23,26]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/i-following/index.js'});require("tool-package/pages/i-following/index.js");