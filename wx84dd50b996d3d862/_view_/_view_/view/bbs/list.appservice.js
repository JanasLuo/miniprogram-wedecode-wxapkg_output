$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'barTitle']])
Z([3,'bbs-cnt'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'bbs']],[[7],[3,'seriescard']]])
Z([[2,'||'],[[6],[[7],[3,'club']],[3,'isgeting']],[[2,'>'],[[6],[[6],[[7],[3,'club']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'bbs-items'])
Z([[6],[[7],[3,'club']],[3,'list']])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'menucurrent',[[7],[3,'menucurrent']]]])
Z([3,'bbscard'])
Z([[2,'>='],[[6],[[6],[[7],[3,'club']],[3,'list']],[3,'length']],[1,10]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./view/bbs/list.wxml','tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var h1B=e_[x[0]].i
_ai(h1B,x[1],e_,x[0],1,1)
var o2B=_n('app-navigation')
_rz(z,o2B,'title',0,e,s,gg)
_(r,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',1,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,2,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,3,e,s,gg)){l5B.wxVkey=1
var a6B=_n('view')
_rz(z,a6B,'class',4,e,s,gg)
var e8B=_v()
_(a6B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
var hEC=_oz(z,7,xAC,o0B,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,6,xAC,o0B,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],3,1292)
return oBC
}
e8B.wxXCkey=2
_2z(z,5,b9B,e,s,gg,e8B,'item','index','')
var t7B=_v()
_(a6B,t7B)
if(_oz(z,8,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(l5B,a6B)
}
else{l5B.wxVkey=2
}
o4B.wxXCkey=1
l5B.wxXCkey=1
_(r,c3B)
h1B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/list.wxml'] = [$gwx3_XC_3, './view/bbs/list.wxml'];else __wxAppCode__['view/bbs/list.wxml'] = $gwx3_XC_3( './view/bbs/list.wxml' );
	;__wxRoute = "view/bbs/list";__wxRouteBegin = true;__wxAppCurrentFile__="view/bbs/list.js";define("view/bbs/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/objectSpread2"),a=n(require("../../utils/debounce.js")),i=n(require("../../service/location.js"));function n(e){return e&&e.__esModule?e:{default:e}}var s=require("../../requests/request"),r=require("../../utils/club/web-client.js"),c=require("../../utils/util.js"),u=(require("../../utils/club/dialog.js"),{pageindex:1,pagesize:20}),o={list:[],isgeting:!1,isend:!1};Page({data:{switchs:[{text:"帖子",hide:[]},{text:"精华帖",hide:[]},{text:"问答",hide:["city","theme"]}],menucurrent:0,putong:t({},u),jinghua:t({},u),wenda:t({},u),club:t({},o)},handleNavSeries:function(){var e=this.data.seriescard.seriesid;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(e)})},handleNavPost:function(){var e=this.data.bbsid;wx.navigateTo({url:"/view/club/post/post?bbs=c&bbsid=".concat(e)})},onLoad:function(e){getApp().ah_stat().Page.init(),c.bindUserInfo();var t=this,a=e.type,i=e.bbsname,n=e.bbsid,s=e.bbs,r=e.menucurrent;a||(a="c"===s?"bbs":"a"===s?"city":"theme"),t.data.type=a,t.data.bbs=s,t.data.bbsid=n,t.setData({barTitle:i||"汽车之家论坛",bbsname:i||"汽车之家论坛",type:a,menucurrent:r||1},(function(){"bbs"==a&&t.locagetArea(n);var e=t.data.menucurrent;e?1==e?t.jinghua(n):2==e&&t.wenda(n):t.putong(s,n)}))},onReady:function(){},onShareAppMessage:function(){this.setData({navigationHidden:!0,navigationBarHeight:0});var e=this.data,t=e.type,a=e.bbsname,i=e.bbsid,n=(e.bbs,e.menucurrent);return getApp().globalShareAction({title:"汽车之家",desc:"汽车生活由此开始",path:"/view/bbs/list?type=".concat(t,"&bbsid=").concat(i,"&bbsname=").concat(a,"&menucurrent=").concat(n)})},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onPullDownRefresh:function(){"bbs"==this.data.type&&this.locagetArea(this.data.bbsid),this.refreshDate(this.data.menucurrent),setTimeout((function(){wx.stopPullDownRefresh()}),800)},onReachBottom:function(e){var t=this.data,a=t.menucurrent,i=t.bbs,n=t.bbsid,s=(t.putong,t.jinghua,t.wenda,t.club);s.isgeting||s.isend||(0==a?(this.data.putong.pageindex+=1,this.putong(i,n)):1==a?(this.data.jinghua.pageindex+=1,this.jinghua(n)):2==a&&(this.data.wenda.pageindex+=1,this.wenda(n)))},switchmenus:(0,a.default)((function(e){var t=this,a=t.data.menucurrent,i=e.currentTarget.dataset.current;a!=i&&t.setData({menucurrent:i},(function(){t.refreshDate(i)}))}),300),refreshDate:function(e){var a=this;a.setData({putong:t({},u),jinghua:t({},u),wenda:t({},u),club:t({},o)},(function(){e?1==e?a.jinghua():2==e&&a.wenda():a.putong()}))},bbsview:(0,a.default)((function(e){var t=e.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","forum_list",t),wx.navigateTo({url:"/view/club/detail/detail?id=".concat(t,"&type=0")})}),500),locagetArea:function(e){var t=this;i.default.getArea().then((function(a){t.data.cityid=a.cityid,t.getSeriesCard(e,a.cityid)})).catch((function(a){console.warn(a),t.getSeriesCard(e,"110100")}))},toMinimumPrice:(0,a.default)((function(e){var t=e.currentTarget.dataset.seriesid;wx.navigateTo({url:"/package2/pages/minimumPrice/index?seriesid=".concat(t)})}),300),getSeriesCard:function(e,t){var a,i=this;(a={data:{bbsId:e,seriesId:e,cityId:t}},new Promise((function(e,t){s.getClubSeriesInfo(a).then((function(a){0==a.returncode&&a.result.dealerInfo?e(a.result):t(a)})).catch((function(e){t(e)}))}))).then((function(e){var t=e.clubInfo.carFriendNum,a=e.clubInfo.topicNum,n=e.seriesInfo.minprice,s=e.dealerInfo.lastMonthDealPrice,r=e.dealerInfo.lastMonthDealPriceFormat.replace(/[\u4e00-\u9fa5]/g,""),c={carfriendnum:t>1e4?(t/1e4).toFixed(1).toString()+"万":t,topicnum:a>1e4?(a/1e4).toFixed(1).toString()+"万":a,originprice:(n/1e4).toFixed(2).toString()+"万",dealerprice:(s/1e4).toFixed(1).toString()+"万",formatprice:r,seriesimg:e.seriesInfo.seriespnglogo,seriesid:e.seriesInfo.seriesid};i.setData({seriescard:c})})).catch((function(e){console.warn(e),i.setData({seriescard:!1})}))},putong:function(t,a){var i=this;i.setData({"club.isgeting":!0});var n=i.data.putong,s=n.pageindex,u=n.pagesize;(function(e){return new Promise((function(t,a){r.pGet("v1/topic/list",e,(function(e){0==e.returncode?(e.result.list.forEach((function(e){e.replyCount=e.replyCount>=1e4?"".concat((e.replyCount/1e4).toFixed(1),"万"):e.replyCount,e.lastReplyDate=e.lastReplyDate?c.timeDiff(e.lastReplyDate):""})),t(e.result.list)):a(e)})).catch((function(e){a(e)}))}))})({pageindex:s,pagesize:u,refine:0,bbs:t||i.data.bbs,bbsid:a||i.data.bbsid}).then((function(t){i.setData({"putong.pageindex":t.length==u?s+1:s,"club.list":[].concat(e(i.data.club.list),e(t)),"club.isgeting":!1,"club.isend":t.length!=u})})).catch((function(e){console.warn("普通全量贴",e)}))},jinghua:function(t){var a=this;a.setData({"club.isgeting":!0});var i=a.data.jinghua,n=i.pageindex,r=i.pagesize;(function(e){return new Promise((function(t,a){s.getSeriesClub(e).then((function(e){0==e.returncode?(e.result.list.forEach((function(e){e.avatar=e.postMemberimg||"https://x.autoimg.cn/space/images/head_120X120.png",e.memberName=e.post_membername||"",e.topicTitle=e.title||"",e.replyCount=e.replycount>=1e4?"".concat((e.replycount/1e4).toFixed(1),"万"):e.replycount,e.topicId=e.topicid||0,e.listImages=e.imglist||[],e.imageCount=e.listImages.length,e.lastReplyDate=e.lastreplydate?c.timeDiff(e.lastreplydate):""})),t(e.result.list)):a(e)})).catch((function(e){a(e)}))}))})({data:{sourceFromType:"quickapp",pageindex:n,pagesize:20,bbsid:t||a.data.bbsid}}).then((function(t){a.setData({"jinghua.pageindex":t.length==r?n+1:n,"club.list":[].concat(e(a.data.club.list),e(t)),"club.isgeting":!1,"club.isend":t.length!=r})})).catch((function(e){console.warn("精华帖",e)}))},wenda:function(t){var a=this;a.setData({"club.isgeting":!0});var i=a.data.wenda,n=i.pageindex,r=i.pagesize;(function(e){return new Promise((function(t,a){s.getSeriesClubAnswer(e).then((function(e){0==e.returncode?(e.result.list.forEach((function(e){e.topicTitle=e.title,e.replyCount=e.replycount>=1e4?"".concat((e.replycount/1e4).toFixed(1),"万"):e.replycount,e.topicId=e.topicid,e.avatar=e.userModel.headImage,e.memberName=e.userModel.nickname,e.lastReplyDate=e.firstreplydate?c.wenDaTimeDiff(e.firstreplydate,e.postdate)+"回答":""})),t(e.result.list)):a(e)})).catch((function(e){a(e)}))}))})({data:{pageindex:n,pagesize:r,type:2,orderby:"lastpostdate+",bbsid:t||a.data.bbsid}}).then((function(t){a.setData({"wenda.pageindex":t.length==r?n+1:n,"club.list":[].concat(e(a.data.club.list),e(t)),"club.isgeting":!1,"club.isend":t.length!=r})})).catch((function(e){console.warn("问答帖",e)}))}});
},{isPage:true,isComponent:true,currentFile:'view/bbs/list.js'});require("view/bbs/list.js");