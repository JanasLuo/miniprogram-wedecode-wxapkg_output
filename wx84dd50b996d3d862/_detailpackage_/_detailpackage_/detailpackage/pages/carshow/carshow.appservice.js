$gwx7_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_32 || [];
function gz$gwx7_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[7],[3,'memberInfo']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[7],[3,'objectid']])
Z([3,'12'])
Z([[7],[3,'memberInfo']])
Z([[7],[3,'pageNoData']])
Z([3,'文章已被删除'])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[7],[3,'contentCards']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[7],[3,'bottomDataShow']])
Z([3,'102'])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[12])
Z([3,'车家号车单'])
Z([[7],[3,'collectStatus']])
Z(z[13])
Z([3,'interactiveFixed'])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([3,'appInquiry'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_32=true;
var x=['./detailpackage/pages/carshow/carshow.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_32_1()
var lIJ=_v()
_(r,lIJ)
if(_oz(z,0,e,s,gg)){lIJ.wxVkey=1
var eLJ=_mz(z,'interactive-forward',['authorName',1,'cover',1,'labelName',2,'viewCount',3],[],e,s,gg)
_(lIJ,eLJ)
}
var aJJ=_v()
_(r,aJJ)
if(_oz(z,5,e,s,gg)){aJJ.wxVkey=1
var bMJ=_mz(z,'interactive-poster',['bizType',6,'id',1,'sharedata',2],[],e,s,gg)
_(aJJ,bMJ)
}
var oNJ=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,9,e,s,gg)){xOJ.wxVkey=1
var oPJ=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var fQJ=_mz(z,'article-author',['nav',-1,'noExt',-1,'bizId',12,'bizType',1,'memberInfo',2],[],e,s,gg)
_(oPJ,fQJ)
_(xOJ,oPJ)
}
xOJ.wxXCkey=1
xOJ.wxXCkey=3
_(r,oNJ)
var tKJ=_v()
_(r,tKJ)
if(_oz(z,15,e,s,gg)){tKJ.wxVkey=1
var cRJ=_n('page-nodata')
_rz(z,cRJ,'text',16,e,s,gg)
_(tKJ,cRJ)
}
else{tKJ.wxVkey=2
var hSJ=_n('wx-scope')
_rz(z,hSJ,'wx:scope-data',17,e,s,gg)
var oTJ=_n('view')
_rz(z,oTJ,'class',18,e,s,gg)
var oVJ=_mz(z,'article-author',['bizId',19,'bizType',1,'memberInfo',2],[],e,s,gg)
_(oTJ,oVJ)
var lWJ=_v()
_(oTJ,lWJ)
var aXJ=function(eZJ,tYJ,b1J,gg){
var x3J=_n('carshow-card')
_rz(z,x3J,'itemdata',24,eZJ,tYJ,gg)
_(b1J,x3J)
return b1J
}
lWJ.wxXCkey=4
_2z(z,22,aXJ,e,s,gg,lWJ,'item','index','index')
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,25,e,s,gg)){cUJ.wxVkey=1
var o4J=_n('resources-banner')
_rz(z,o4J,'clientType',26,e,s,gg)
_(cUJ,o4J)
var f5J=_n('ad-wx-banner')
_(cUJ,f5J)
var c6J=_mz(z,'interactive-fixed',['bind:collect',27,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'dataType',6,'id',7,'likeStatus',8],[],e,s,gg)
_(cUJ,c6J)
}
var h7J=_n('app-guide-addrule')
_(oTJ,h7J)
var o8J=_n('app-inquiry')
_rz(z,o8J,'id',36,e,s,gg)
_(oTJ,o8J)
var c9J=_n('app-user-login')
_rz(z,c9J,'id',37,e,s,gg)
_(oTJ,c9J)
cUJ.wxXCkey=1
cUJ.wxXCkey=3
_(hSJ,oTJ)
_(tKJ,hSJ)
}
var o0J=_n('app-privacy-setting')
_rz(z,o0J,'id',38,e,s,gg)
_(r,o0J)
lIJ.wxXCkey=1
lIJ.wxXCkey=3
aJJ.wxXCkey=1
aJJ.wxXCkey=3
tKJ.wxXCkey=1
tKJ.wxXCkey=3
tKJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/carshow/carshow.wxml'] = [$gwx7_XC_32, './detailpackage/pages/carshow/carshow.wxml'];else __wxAppCode__['detailpackage/pages/carshow/carshow.wxml'] = $gwx7_XC_32( './detailpackage/pages/carshow/carshow.wxml' );
	;__wxRoute = "detailpackage/pages/carshow/carshow";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/carshow/carshow.js";define("detailpackage/pages/carshow/carshow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=u(require("../../../service/collect.js")),n=u(require("../../../requests/request.js")),i=u(require("../../../utils/debounce.js")),o=u(require("../../../utils/dayjs.js")),c=u(require("../../../utils/util.js")),s=require("../../../service/like.js"),l=require("../../../service/getWxCode.js");function u(e){return e&&e.__esModule?e:{default:e}}function d(e){return e.replace(/\<br[ ]*\/{0,1}\>|[ ]{0,}/gi,"")}Page({__observerCard:"",data:{pageNoData:!1,navSlotShow:!1,navSlotShowHeight:128,objectid:0,articleTitle:"",articleContent:"",contentCards:[],memberInfo:null,forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:""},onLoad:function(e){var t=this;if(getApp().globalCurrentPageStatus())getApp().globalCutOutShareAction(this);else{var r=(e=c.default.handleParameters(e)).objectid||e.id;this.setData({objectid:parseInt(r)},(function(){t.getArticleDetail()})),getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_chejiahao_chedan_pv",a(a({},e),{},{objectid:r})),1036==getApp().globalData.scene&&getApp().AH_STAT.Event.stat("evt","show","share_chejiahao_chedan",{fromsource:20030})}},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=c.default.setQueryParam({objectid:t,sendfrom:"wechat"}),n=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:n?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/carshow/carshow".concat(r)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=c.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:r})},onPageScroll:function(e){var t=this.data,a=t.navSlotShow,r=t.navSlotShowHeight;e.scrollTop>r&&!a&&this.setData({navSlotShow:!0}),e.scrollTop<=r&&a&&this.setData({navSlotShow:!1})},likeClick:(0,i.default)(function(){var a=t(e().mark((function t(a){var r,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,n=r.objectid,!r.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return 12,e.next=6,(0,s.likeAction)({bizId:n,bizType:12});case 6:if("toLogin"!==e.sent){e.next=9;break}return e.abrupt("return");case 9:this.setData({likeData:{status:!0}}),this.selectComponent("#interactiveFixed").likeSuccess();case 12:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),collectClick:(0,i.default)(function(){var a=t(e().mark((function t(a){var n,i,o,c,s,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.data,i=n.webUrl,o=n.objectid,c=n.articleTitle,s=n.forwardInfo.imageUrl,14,e.next=4,r.default.put({imgurl:s,objtitle:c,objid:o,objurl:i,typeid:14});case 4:if("toLogin"!==(l=e.sent)){e.next=7;break}return e.abrupt("return");case 7:if(this.setData({collectStatus:l}),!l){e.next=12;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 12:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),shareClick:(0,i.default)(function(){var a=t(e().mark((function t(a){var r,n=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return getApp().AH_STAT.Event.stat("evt","click","autowx_article_detail_dare_click"),e.next=3,(0,l.getWxCode)(25,this.data.objectid,{objid2:4});case 3:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){n.selectComponent("#interactivePoster").handlePoster()}));case 5:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),getArticleDetail:function(){var a=this;return t(e().mark((function t(){var r,i,s,l,u,p,h,f,m,g,b,v,w,S,_;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.data.objectid,e.prev=1,e.next=4,n.default.getCheDanDetail({data:{infoId:r}});case 4:if(!(i=e.sent).returncode&&i.result){e.next=7;break}throw i;case 7:s=i.result,l=s.title,u=s.author,p=s.image,h=s.carmonads,f=s.publishtime,m=s.infostatistics,g=s.description,b=s.pcurl,v=s.ipprovince,w=c.default.handelViewCount(m.detailpv||0),S=(0,o.default)(f).format("YYYY-MM-DD"),_=d(g),a.data.webUrl=b,a.setData({articleTitle:l,articleContent:_,contentCards:(t=h,t.map((function(e){return{seriesId:e.seriesid,specId:e.specid,carName:e.specname?"".concat(e.brandname,"-").concat(e.seriesname,"-").concat(e.specname):"".concat(e.brandname,"-").concat(e.seriesname),score:e.score,originalPrice:e.fctprice,dealerPrice:e.dealerprice&&"暂无报价"!==e.dealerprice?e.dealerprice:0,cutPrice:e.offprice&&"0"!==e.offprice?e.offprice:0,seriesImage:e.img,description:d(e.recommendreason)}}))),memberInfo:{memberId:u.userid,avatar:u.avatar,nickname:u.nickname,publishtime:"".concat(w,"浏览 | ").concat(S),viewCountFormat:w,viewCountNum:m.detailpv||0,publishIpName:v},forwardInfo:{title:l,imageUrl:p?p.replace("/autohomecar__","/500x400_/autohomecar__"):"-1",imageUrlResult:p?p.replace("/autohomecar__","/500x400_/autohomecar__"):a.data.forwardInfo.imageUrlResult},bottomDataShow:!0},(function(){a.handleSEOData(i.result),a.handleLikeDataReturn(),a.handlecollectStatusReturn(),a.handleSharePosterInfo()})),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(1),a.setData({pageNoData:!0});case 18:case"end":return e.stop()}var t}),t,null,[[1,15]])})))()},handleSEOData:function(e){var t=e.infoid,a=e.title,r=e.description,n=e.images,i=e.tags,o=e.newkeywords;try{var c={"@type":"general",uniq_id:"article_".concat(t),title:a,digest:r.substring(0,100),thumbs:n,tags:i?i.map((function(e){return e.tagname})):o?o.split("/"):[]};this.setData({wxScopeData:c})}catch(e){console.warn(e)}},handleLikeDataReturn:function(e){var t=this.data.objectid,a=(0,s.likeQueryStatus)({bizId:t,bizType:12});this.setData({likeData:{status:a}})},handlecollectStatusReturn:function(){var a=this;return t(e().mark((function t(){var n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data.objectid,14,e.next=4,r.default.selectList({objid:n,typeid:14});case 4:i=e.sent,a.setData({collectStatus:i});case 6:case"end":return e.stop()}}),t)})))()},handleSharePosterInfo:function(e){var t=this.data,a=t.articleTitle,r=t.articleContent,n=t.memberInfo,i=n.avatar,o=n.nickname,c=n.viewCountFormat,s=t.forwardInfo.imageUrl;this.setData({sharePosterInfo:{img:s,title:a,description:r.substring(0,100),author:o,viewcount:c,avatar:i||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!s&&s.indexOf("/400x300_0_autohomecar__")>=0}})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/carshow/carshow.js'});require("detailpackage/pages/carshow/carshow.js");