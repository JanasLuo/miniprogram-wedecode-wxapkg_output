$gwx7_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_51 || [];
function gz$gwx7_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([3,'自驾游'])
Z(z[1])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'swiperChange'])
Z([3,'video-swiper'])
Z([[7],[3,'setSwiperCurrent']])
Z([3,'0'])
Z(z[0])
Z([[7],[3,'videoList']])
Z([3,'index'])
Z([3,'video-swiper-item'])
Z([3,'playEndClick'])
Z([3,'pauseVideo'])
Z([[7],[3,'index']])
Z([[7],[3,'isPause']])
Z([[6],[[7],[3,'item']],[3,'videoIdName']])
Z([[7],[3,'currentIndex']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'cover']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'videoUrl']])
Z([3,'videoEvent'])
Z([3,'info-box'])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'currentIndex']],[[7],[3,'index']]])
Z([3,'guide-share'])
Z(z[0])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_51=true;
var x=['./detailpackage/pages/travel-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_51_1()
var lS2=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,lS2)
var aT2=_mz(z,'app-loading',['background',6,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,aT2)
var tU2=_mz(z,'swiper',['bindchange',10,'class',1,'current',2,'duration',3,'vertical',4],[],e,s,gg)
var eV2=_v()
_(tU2,eV2)
var bW2=function(xY2,oX2,oZ2,gg){
var c22=_n('swiper-item')
_rz(z,c22,'class',17,xY2,oX2,gg)
var h32=_mz(z,'video-wrap',['bind:ended',18,'bind:pause',1,'index',2,'isPause',3,'name',4,'playIndex',5,'poster',6,'src',7],[],xY2,oX2,gg)
_(c22,h32)
var o42=_mz(z,'view',['bindtap',26,'class',1],[],xY2,oX2,gg)
var c52=_mz(z,'travel-mask',['itemdata',28,'seriesShow',1],[],xY2,oX2,gg)
_(o42,c52)
_(c22,o42)
_(oZ2,c22)
return oZ2
}
eV2.wxXCkey=4
_2z(z,15,bW2,e,s,gg,eV2,'item','index','index')
_(r,tU2)
var o62=_mz(z,'app-guide-share',['id',30,'isFixed',1],[],e,s,gg)
_(r,o62)
var l72=_n('app-inquiry')
_rz(z,l72,'id',32,e,s,gg)
_(r,l72)
var a82=_n('app-guide-addrule')
_(r,a82)
var t92=_n('app-privacy-setting')
_rz(z,t92,'id',33,e,s,gg)
_(r,t92)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/travel-video/index.wxml'] = [$gwx7_XC_51, './detailpackage/pages/travel-video/index.wxml'];else __wxAppCode__['detailpackage/pages/travel-video/index.wxml'] = $gwx7_XC_51( './detailpackage/pages/travel-video/index.wxml' );
	;__wxRoute = "detailpackage/pages/travel-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/travel-video/index.js";define("detailpackage/pages/travel-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request.js")),n=s(require("../../../utils/debounce.js")),i=s(require("../../../service/collect.js")),o=s(require("../../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}var c=getApp(),u=c.AH_STAT,l=c.globalData,d=l.openid,p=l.windowWidth,g=l.windowHeight,h=l.navigationBarHeight;function f(e){var t=e.isLike,a=e.storyId,r=e.contentInfo,n=e.contentInfo,i=n.seriesId,o=n.shareInfo,s=n.likeCount,c=n.locationInfo;return{storyId:a,seriesId:i,shareInfo:o,storyIdStr:"video".concat(a),isLike:t||!1,likeCount:s||0,locationInfo:c.name||!1,contentInfo:r.content,authorInfo:m(e),tagTopic:y(r),videoInfo:v(r),seriesTopic:I(r),tagList:w(r),forwardInfo:{title:r.content,imageUrl:r.mediaList[0].imgUrl,imageUrlResult:r.mediaList[0].imgUrl}}}function v(e){var t,a,r,n,i=e.mediaList,o=1.1;try{o=i[0].width/i[0].height}catch(e){}return{coverImg:i[0].imgUrl,videoUrl:i[0].videoUrl,videoStyleStr:"height: ".concat((t=i[0],a=t.width,r=t.height,n=p,parseInt(n*r/a)),"px"),videoRatio:o}}function m(e){var t=e.user,a=e.viewCount,r=e.contentInfo,n=a>1e4?"".concat((a/1e4).toFixed(1),"万"):a,i=a>1e4?"".concat((a/1e4).toFixed(1),"w"):a;return{avatar:t.avatar,userName:t.userName,userNameStr:"@".concat(t.userName),text:"".concat(n,"浏览/").concat(r.publishDateStr),vCountStr:i}}function I(e){var t=e.carSeriesList;return!(!t||0===t.length)&&t[0].topicName}function y(e){var t=e.topicList;return!(!t||0===t.length)&&t[0].topicName}function w(e){var t=e.topicList;return(t=t.slice(0,3)).forEach((function(e){e.styleName="blue",e.topicNameStr="#".concat(e.topicName,"#"),e.jumpUrl="/package/pages/topic/topic?tid=".concat(e.topicId)})),t}Page({data:{networkAwait:!0,networkFailed:!1,containerStyle:"height: ".concat(g-h,"px;"),pageEnd:!1,pageNum:1,pageSize:5,videoList:[],setSwiperCurrent:0,currentIndex:0,isPause:!1},onLoad:function(e){var t=this;getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this):(u.Event.stat("evt","pv","auto_mini_content_shoot_littlevideo_pv",e),this.getBaseData(e),i.default.selectList({sendFrom:"traveler",typeid:20,objid:e.storyId}).then((function(e){t.setData({isCollect:e})})))},onReady:function(){},onShow:function(){var e=this;this.data.storyId&&i.default.selectList({sendFrom:"traveler",typeid:20,objid:this.data.storyId}).then((function(t){e.setData({isCollect:t})}))},onHide:function(){},onUnload:function(){},onPageScroll:function(e){this.__scrollTop=e.scrollTop},onShareTimeline:function(){var e=this.data,t=e.videoList,a=e.currentIndex,r=e.forwardInfo,n=t[a],i=n.storyId,o=n.shareInfo;return getApp().globalShareAction({title:o.title,imageUrl:r?getApp().globalIsPc()?r.imageUrl:r.imageUrlResult:o.imageUrl,query:"storyId=".concat(i)})},onShareAppMessage:function(){var e=this.data,t=e.videoList,a=e.currentIndex,r=e.forwardInfo,n=t[a],i=n.storyId,o=n.shareInfo;return getApp().globalShareAction({title:o.title,imageUrl:r?getApp().globalIsPc()?r.imageUrl:r.imageUrlResult:o.imageUrl,path:"/detailpackage/pages/travel-video/index?storyId=".concat(i)})},videoEvent:(0,n.default)((function(e){var t=this.data,a=t.playIndex,r=t.isPause;-1!==a&&(r?this.playVideo():this.pauseVideo())})),playVideo:(0,n.default)((function(){this.setData({isPause:!1})}),300),pauseVideo:(0,n.default)((function(e){this.setData({isPause:!0})}),300),swiperChange:function(e){var t=this,a=this.data.videoList,r=e.detail.current;this.setData({currentIndex:r,isPause:!1},(function(){a.length-1===r&&t.getRecommendData()}))},getBaseData:function(e){var n=this;return a(t().mark((function a(){var i,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=o.default.getUser(),t.prev=1,t.next=4,r.default.getTravelPhotoDetail({data:{userId:i&&i.userid?i.userid:0,storyId:e.storyId}});case 4:if(0!==(s=t.sent).returncode){t.next=11;break}c=f(s.result),wx.setNavigationBarTitle({title:"".concat(c.contentInfo,"|美女|汽车|汽车试驾|汽车评测|汽车报价|短视频|汽车之家")}),n.setData({storyId:e.storyId,videoList:[c],networkAwait:!1},(function(){n.getRecommendData()})),t.next=12;break;case 11:throw s;case 12:t.next=18;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0),n.setData({networkAwait:!1,networkFailed:!0});case 18:case"end":return t.stop()}}),a,null,[[1,14]])})))()},getRecommendData:function(){var n=this;return a(t().mark((function a(){var i,s,c,u,l,p,g,h,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=o.default.getUser(),s=n.data,c=s.storyId,u=s.videoList,l=s.pageNum,p=s.pageSize,!s.pageEnd){t.next=4;break}return t.abrupt("return");case 4:return t.prev=4,t.next=7,r.default.getTravelPhotoRecommend({data:{deviceId:d,userId:i?i.userid:0,storyId:c,contentType:0,pageNum:l,pageSize:p}});case 7:if(!(g=t.sent).returncode&&g.result){t.next=10;break}throw g;case 10:h=g.result.list,v=(h||[]).map((function(e){return f(e)})),n.setData({videoList:[].concat(e(u),e(v)),pageNum:v.length<p?l:l+1,pageEnd:v.length<p}),t.next=19;break;case 15:t.prev=15,t.t0=t.catch(4),console.error(t.t0),n.setData({pageEnd:!0});case 19:case"end":return t.stop()}}),a,null,[[4,15]])})))()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/travel-video/index.js'});require("detailpackage/pages/travel-video/index.js");