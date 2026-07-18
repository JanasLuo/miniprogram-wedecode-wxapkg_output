$gwx7_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_41 || [];
function gz$gwx7_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'transparent'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([3,''])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([3,'black'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'视频已删除'])
Z([[7],[3,'objectid']])
Z([3,'swiperChange'])
Z([3,'video-swiper'])
Z([[7],[3,'setSwiperCurrent']])
Z([3,'300'])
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
Z([3,'clickComment'])
Z(z[21])
Z([3,'playVideo'])
Z([[2,'==='],[[7],[3,'currentIndex']],[[7],[3,'index']]])
Z([[7],[3,'commentCount']])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'videoList']],[3,'length']],[1,0]])
Z([3,'appInquiry'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'guide-share'])
Z(z[0])
Z([1,30])
Z([3,'clickReply'])
Z([3,'renewLike'])
Z([3,'sendCommentCount'])
Z([1,0])
Z([3,'comment-pop'])
Z([[6],[[6],[[7],[3,'videoList']],[[7],[3,'currentIndex']]],[3,'videoid']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_41=true;
var x=['./detailpackage/pages/little-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_41_1()
var o0R=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,o0R)
var b7R=_v()
_(r,b7R)
if(_oz(z,6,e,s,gg)){b7R.wxVkey=1
var fAS=_mz(z,'app-network-failed',['bind:reload',7,'theme',1],[],e,s,gg)
_(b7R,fAS)
}
var o8R=_v()
_(r,o8R)
if(_oz(z,9,e,s,gg)){o8R.wxVkey=1
var cBS=_n('page-nodata')
_rz(z,cBS,'text',10,e,s,gg)
_(o8R,cBS)
}
else if(_oz(z,11,e,s,gg)){o8R.wxVkey=2
var hCS=_mz(z,'swiper',['bindchange',12,'class',1,'current',2,'duration',3,'vertical',4],[],e,s,gg)
var oDS=_v()
_(hCS,oDS)
var cES=function(lGS,oFS,aHS,gg){
var eJS=_n('swiper-item')
_rz(z,eJS,'class',19,lGS,oFS,gg)
var bKS=_mz(z,'video-wrap',['bind:ended',20,'bind:pause',1,'index',2,'isPause',3,'name',4,'playIndex',5,'poster',6,'src',7],[],lGS,oFS,gg)
_(eJS,bKS)
var oLS=_mz(z,'view',['bindtap',28,'class',1],[],lGS,oFS,gg)
var xMS=_mz(z,'video-mask',['bind:comment',30,'bind:pause',1,'bind:play',2,'blockShow',3,'commentCount',4,'itemdata',5],[],lGS,oFS,gg)
_(oLS,xMS)
_(eJS,oLS)
_(aHS,eJS)
return aHS
}
oDS.wxXCkey=4
_2z(z,17,cES,e,s,gg,oDS,'item','index','index')
_(o8R,hCS)
}
var x9R=_v()
_(r,x9R)
if(_oz(z,36,e,s,gg)){x9R.wxVkey=1
var oNS=_n('app-inquiry')
_rz(z,oNS,'id',37,e,s,gg)
_(x9R,oNS)
var fOS=_n('app-guide-addrule')
_(x9R,fOS)
var cPS=_mz(z,'app-user-login',['bind:success',38,'id',1,'zIndex',2],[],e,s,gg)
_(x9R,cPS)
var hQS=_mz(z,'app-guide-share',['id',41,'isFixed',1],[],e,s,gg)
_(x9R,hQS)
var oRS=_mz(z,'comment-list-pop',['appid',43,'bind:clickReply',1,'bind:renewLike',2,'bind:sendCommentCount',3,'bizType',4,'id',5,'objectid',6],[],e,s,gg)
_(x9R,oRS)
}
var cSS=_n('app-privacy-setting')
_rz(z,cSS,'id',50,e,s,gg)
_(r,cSS)
b7R.wxXCkey=1
b7R.wxXCkey=3
o8R.wxXCkey=1
o8R.wxXCkey=3
o8R.wxXCkey=3
x9R.wxXCkey=1
x9R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/little-video/index.wxml'] = [$gwx7_XC_41, './detailpackage/pages/little-video/index.wxml'];else __wxAppCode__['detailpackage/pages/little-video/index.wxml'] = $gwx7_XC_41( './detailpackage/pages/little-video/index.wxml' );
	;__wxRoute = "detailpackage/pages/little-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/little-video/index.js";define("detailpackage/pages/little-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=l(require("../../../requests/request.js")),r=l(require("../../../utils/debounce.js")),o=l(require("../../../service/user.js")),s=l(require("../../../utils/util.js")),c=require("../../../service/handleVideoPlay.js"),d=require("../../../service/getWxCode.js"),u=l(require("../../../utils/dayjs.js"));function l(e){return e&&e.__esModule?e:{default:e}}var p="https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png";function h(e){var t,i,a,n=1.1;try{n=e.width/e.height}catch(e){console.error(e)}return{cover:e.videoimg,videoUrl:e.playurl,heightRpx:(t=e,i=t.width,a=t.height,Math.ceil(750*a/i)),videoRatio:n}}function g(){var e=getCurrentPages();return 1!==e.length&&"car-package/pages/series/index"===e[e.length-2].route}Page({data:{pageNetworkFailed:!1,pageNoData:!1,playIcon:"https://x.autoimg.cn/news/miniprogram/icon-player.png",objectid:0,setSwiperCurrent:0,currentIndex:0,videoList:[],pageEnd:!1,isPause:!1,forwardInfo:{imageUrlResult:p},commentCount:0},onLoad:function(e){var t=this;if(getApp().globalCurrentPageStatus())getApp().globalCutOutShareAction(this);else{(e=s.default.handleParameters(e)).objectid=parseInt(e.objectid||e.videoid||e.id),e.seriesid=e.seriesid?parseInt(e.seriesid):0,this.setData({objectid:e.objectid,seriesid:e.seriesid},(function(){t.getBaseData(e)}));try{this.data.readEndRportData=e.overobj?JSON.parse(e.overobj):""}catch(e){}getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_little_video_pv",e)}},onShow:function(){if(getApp().ah_stat().pvBegin("autowx_svideo_chenjin_essencetab_pv"),this.__loginBackFuncName){if(["loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var e=o.default.getUser();e&&e.userid&&this[this.__loginBackFuncName]()}this.__loginBackFuncName=""}},onHide:function(){getApp().ah_stat().pvEnd("autowx_svideo_chenjin_essencetab_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_svideo_chenjin_essencetab_pv")},onPageScroll:function(e){this.__scrollTop=e.scrollTop},onShareAppMessage:function(){var e=this.data,t=e.forwardInfo,i=e.currentIndex,a=e.videoList[i],n=a?a.videoid:this.data.objectid,r=a?a.forwardInfo:{},o=s.default.setQueryParam({objectid:n,sendfrom:"wechat"}),c=getApp().globalIsPc()&&r.imageUrl&&"-1"!=r.imageUrl;return getApp().globalShareAction({title:r.title,imageUrl:t&&t.imageUrlResult&&c?r.imageUrl:t.imageUrlResult,path:"/detailpackage/pages/little-video/index".concat(o)})},onShareTimeline:function(){var e=this.data,t=e.forwardInfo,i=e.currentIndex,a=e.videoList,n=a[i].videoid,r=a[i].forwardInfo,o=s.default.setQueryParam({objectid:n,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:r.title,imageUrl:t?getApp().globalIsPc()?t.imageUrl:t.imageUrlResult:r.imageUrl,query:o})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},videoEvent:(0,r.default)((function(e){var t=this.data,i=t.playIndex,a=t.isPause;-1!==i&&(a?(this.playVideo(),getApp().AH_STAT.Event.stat("evt","click","autowx_svideo_chenjin_essencetab_play_click")):(this.pauseVideo(),getApp().AH_STAT.Event.stat("evt","click","autowx_svideo_chenjin_essencetab_pause_click")))})),playVideo:(0,r.default)((function(){this.setData({isPause:!1})}),300),pauseVideo:(0,r.default)((function(e){this.setData({isPause:!0})}),300),playEndClick:function(){var e=this.data,t=e.objectid,i=e.videoList,a=e.currentIndex,n=e.readEndRportData;n&&i[a].videoid===t&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_play_click",n),this.data.readEndRportData="")},swiperChange:function(e){var t=this,i=e.detail.current;this.setData({currentIndex:i,isPause:!1},(function(){t.getNextVideoList(i)}))},shareClick:(0,r.default)(function(){var e=a(t().mark((function e(a){var n,r,o,s,c,u,l,p,h,g=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.currentIndex,o=n.videoList,s=o[r],c=s.videoid,u=s.sharePosterInfo,l=s.videoInfo.videoRatio,u.codeImg){e.next=8;break}return e.next=5,(0,d.getWxCode)(11,c);case 5:p=e.sent,h="videoList[".concat(r,"].sharePosterInfo.codeImg"),this.setData(i({},h,p),(function(){l>=1?g.selectComponent("#interactivePoster").handlePoster("refresh"):g.selectComponent("#poster").handlePoster("refresh")}));case 8:if(!(l>=1)){e.next=12;break}return this.selectComponent("#interactivePoster").handlePoster("refresh"),e.abrupt("return");case 12:this.selectComponent("#poster").handlePoster("refresh");case 14:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),getNextVideoList:function(e){var i=this;return a(t().mark((function a(){var r,s,c,d,u,l,p,h,m,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=i.data,s=r.objectid,c=r.seriesid,d=r.pageEnd,r.videoList.length-1!==e||d){t.next=19;break}return u=g()?90400013:90400025,l=0,(p=o.default.getUser())&&p.userid&&(l=p.userid),h={data:{pid:u,userid:l,objid:s,seriesids:c||0,source:"miniapp",containtype:68,operation:0,version:1,number:1,uuid:getApp().globalData.openid||0}},t.prev=7,t.next=10,n.default.getLittleVideoListBySeries(h);case 10:if(!(m=t.sent).returncode&&m.number){t.next=13;break}throw m;case 13:0===m.returncode&&m.number>0&&(f=m.result.itemlist.map((function(e){return e.resourceobj.biz_id})).join(","),i.getBaseData({videoids:f})),t.next=19;break;case 16:t.prev=16,t.t0=t.catch(7),i.setData({pageEnd:!0});case 19:case"end":return t.stop()}}),a,null,[[7,16]])})))()},getBaseData:function(i){var r=this;return a(t().mark((function a(){var d,l,g,m,f,v,_,b,k,x,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return d=i.objectid,l=i.videoids,g=r.data.videoList,t.next=4,(0,c.getNetwork)();case 4:return m=t.sent,f=0,(v=o.default.getUser())&&v.userid&&(f=v.userid),_={data:{userid:f,netmode:m,videoids:l||d,_appid:"quickapp",_random:Math.random().toFixed(8)}},t.prev=9,t.next=12,n.default.getvideoinfo(_);case 12:if(!(b=t.sent).returncode&&b.result&&b.result.length){t.next=15;break}throw b;case 15:k=b.result,x=k.map((function(e){return i=(t=e).author,a=t.videoid,n=t.videotitle,r=t.playcount,o=t.seriesIds,c=t.bf_label,d=t.publishtime,l=o?o.split(",")[0]:0,g=t.videoimg43||t.videoimg,{videoid:a,videoIdName:"video".concat(a),videoInfo:h(t),topictitle:t.topictitle||"",contentInfo:n,relatedSeriesId:l?parseInt(l):0,memberInfo:{memberId:i.userid,avatar:i.portrait||"https://x.autoimg.cn/space/images/head_120X120.png",nickname:i.nickname,nicknameFormat:"@".concat(i.nickname),publishIpName:c.replace(/市|省/g,""),publishtime:(0,u.default)(d).format("YYYY-MM-DD hh:mm"),playcount:s.default.handelViewCount(r),playcountNum:r},likeData:{status:t.islike,count:t.likecount},forwardInfo:{title:"精彩视频："+(n||"这里有超多汽车小视频等你发现，快来看看吧！"),imageUrl:g||"-1",imageUrlResult:g||p},sharePosterInfo:{title:n,avatar:i.portrait||"https://x.autoimg.cn/space/images/head_120X120.png",author:i.nickname,img:t.videoimg,codeImg:t.qrcodeurl||"",viewcount:s.default.handelViewCount(r)}};var t,i,a,n,r,o,c,d,l,g})),d&&(w=x.map((function(e){return e.videoid})).indexOf(d),r.setData({setSwiperCurrent:w,currentIndex:w})),r.setData({videoList:[].concat(e(g),e(x)),pageEnd:d&&l},(function(){d&&!l&&r.getNextVideoList(0)})),t.next=25;break;case 21:t.prev=21,t.t0=t.catch(9),console.error(t.t0),r.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 25:case"end":return t.stop()}}),a,null,[[9,21]])})))()},loginSuccessClick:function(){if(this.__loginBackFuncName){if(["loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var e=o.default.getUser();e&&e.userid&&this[this.__loginBackFuncName]()}this.__loginBackFuncName=""}},clickComment:function(e){this.selectComponent("#comment-pop").showPopup()},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},loginSuccessSendReyly:function(){this.selectComponent("#comment-pop").loginSuccSending()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/little-video/index.js'});require("detailpackage/pages/little-video/index.js");