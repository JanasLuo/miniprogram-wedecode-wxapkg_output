$gwx_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_84 || [];
function gz$gwx_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'club-channel-list'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z(z[1])
Z([[2,'!='],[[6],[[7],[3,'channelList']],[3,'length']],[1,0]])
Z([[7],[3,'channelList']])
Z([3,'index'])
Z([3,'clubDetail'])
Z([[7],[3,'item']])
Z([[2,'=='],[[2,'-'],[[6],[[7],[3,'channelList']],[3,'length']],[1,1]],[[7],[3,'index']]])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'>'],[[6],[[7],[3,'channelList']],[3,'length']],[1,5]]])
Z([[7],[3,'pageEnd']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'=='],[[6],[[7],[3,'channelList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_84=true;
var x=['./pages/club/component/channel-component/channel-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_84_1()
var oRT=_n('view')
_rz(z,oRT,'class',0,e,s,gg)
var xST=_v()
_(oRT,xST)
if(_oz(z,1,e,s,gg)){xST.wxVkey=1
var oTT=_mz(z,'page-loading',['networkAwait',2,'networkFailed',1],[],e,s,gg)
_(xST,oTT)
}
var fUT=_n('view')
_rz(z,fUT,'hidden',4,e,s,gg)
var cVT=_v()
_(fUT,cVT)
if(_oz(z,5,e,s,gg)){cVT.wxVkey=1
var cYT=_v()
_(cVT,cYT)
var oZT=function(a2T,l1T,t3T,gg){
var b5T=_mz(z,'feed-card',['bind:detail',8,'item',1,'noBorder',2],[],a2T,l1T,gg)
_(t3T,b5T)
return t3T
}
cYT.wxXCkey=4
_2z(z,6,oZT,e,s,gg,cYT,'item','index','index')
var oXT=_v()
_(cVT,oXT)
if(_oz(z,11,e,s,gg)){oXT.wxVkey=1
var o6T=_n('list-bottom')
_rz(z,o6T,'isEnd',12,e,s,gg)
_(oXT,o6T)
}
oXT.wxXCkey=1
oXT.wxXCkey=3
}
var hWT=_v()
_(fUT,hWT)
if(_oz(z,13,e,s,gg)){hWT.wxVkey=1
var x7T=_n('app-nodata')
_rz(z,x7T,'text',14,e,s,gg)
_(hWT,x7T)
}
cVT.wxXCkey=1
cVT.wxXCkey=3
hWT.wxXCkey=1
hWT.wxXCkey=3
_(oRT,fUT)
xST.wxXCkey=1
xST.wxXCkey=3
_(r,oRT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/channel-component/channel-list/index.wxml'] = [$gwx_XC_84, './pages/club/component/channel-component/channel-list/index.wxml'];else __wxAppCode__['pages/club/component/channel-component/channel-list/index.wxml'] = $gwx_XC_84( './pages/club/component/channel-component/channel-list/index.wxml' );
	;__wxRoute = "pages/club/component/channel-component/channel-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/club/component/channel-component/channel-list/index.js";define("pages/club/component/channel-component/channel-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=l(require("../../../../../utils/debounce.js")),o=l(require("../../../../../requests/request.js")),r=l(require("../../../../../utils/dayjs")),d=l(require("../../../../../utils/util")),s=require("../../../../../utils/ImageCommon.js");function l(e){return e&&e.__esModule?e:{default:e}}var u=getApp().globalData.navigationBarHeight;function g(e,t,a){var n,i,o=Date.parse(e),r=Date.parse(t);i=Math.abs(o-r),n=Math.floor(i/864e5);var d="";return"addtime"===a?n<=180?d="最近加入之家":n>180&&n<365?(n=Math.floor(n/30),d="加入".concat(n,"个月")):n>=365&&(n=Math.floor(n/365),d="加入".concat(n,"年")):"carage"===a&&(n<=90?d="新提车":n>90&&n<=180?d="新车主":n>180&&n<365?(n=Math.floor(n/30),d="车龄".concat(n,"个月")):n>=365&&(n=Math.floor(n/365),d="车龄".concat(n,"年"))),d}function c(e){if((0,r.default)().diff((0,r.default)(e),"minute")<1)return"刚刚";var t=(0,r.default)().diff((0,r.default)(e),"minute");if(t<60)return t+"分钟前";var a=(0,r.default)().diff((0,r.default)(e),"hour");if(a<24)return a+"小时前";if(a>=24&&a<48)return"1天前";if(a>24&&a<72)return"2天前";var n=(0,r.default)().diff((0,r.default)(e),"day");return 3===n?"3天前":4===n?"4天前":5===n?"5天前":6===n?"6天前":7===n?"1周前":n>7&&(0,r.default)().year()===(0,r.default)(e).year()?(0,r.default)(e).format("M月D日"):(0,r.default)(e).format("YYYY年M月D日")}Component({properties:{height:{type:String,value:"100vh"}},data:{networkFailed:!1,networkAwait:!0,pageLoading:!0,pageEnd:!1,channelList:[],pageIndex:1,tabChangeInfo:null,navigationBarHeight:u},detached:function(){this.setData({networkFailed:!1,networkAwait:!0,pageLoading:!0,pageEnd:!1,channelList:[],pageIndex:1,tabChangeInfo:null})},methods:{handLeInitList:function(e){var t=this;this.setData({networkFailed:!1,networkAwait:!0,pageLoading:!0,pageEnd:!1,channelList:[],pageIndex:1,tabChangeInfo:e},(function(){1==e.leftId&&0==e.tagId?t.getTopicsList():t.getTopicListByContentType()}))},onScrollToLower:function(){console.log("到底！");var e=this.data,t=e.pageLoading,a=e.pageIndex,n=e.pageEnd,i=e.tabChangeInfo,o=i.leftId,r=i.tagId;t||n?(console.log("pageLoading",t),console.log("pageEnd",n)):(this.setData({pageIndex:a+1}),1==o&&0==r?this.getTopicsList():this.getTopicListByContentType())},getTopicsList:function(){var e=this;return n(t().mark((function n(){var i,l,u,p,m,f,h,_,b,v,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,l=i.tabChangeInfo,l.tagId,l.leftId,u=l.rightId,p=l.bbsId,m=i.pageIndex,f=i.channelList,h={data:{_appid:"club",club_bbs_id:parseInt(p),club_order_type:u,page_num:m,page_size:20}},t.prev=2,t.next=5,o.default.getTopicsList(h);case 5:0==(_=t.sent).returncode?(b=_.result.items,v=[],b.map((function(e,t){var n=e.title,i=e.imgList,o=e.reply_count,l=e.publish_time,u=e.authorInfo,p=e.authorExpand,m=e.biz_id,f=e.club_jinghua_imgs,h=e.club_is_video,_=e.club_videoimgs,b=e.duration,I=c(l),w=f.length>1?f.split(","):f,C=i.length>1?i.split(","):i;w?C=a(w):!w&&C&&(C=a(C)),C.length&&C.map((function(e){s.ImageCommon.ConvartImage(e,"226x170_0_q100_c42_")}));var L=u?u.adddate:"";L=L.split("T")[0];var x=p?p.registertime:"",y=new Date;L=g(L,y=(0,r.default)(y).format("YYYY-MM-DD"),"addtime"),x=g(x,y,"carage"),v.push({author:u?u.newnickname:"",author_icon:u?s.ImageCommon.ConvartImage("".concat(u.basehost).concat(u.headimage),"64x64_0_q100_c42_"):"",title:n,clubImages:C,reply_count:o,date:I,cityName:u?u.CityName:"",brandName:p?p.seriesName:"",logo:p?s.ImageCommon.ConvartImage(p.brandlogo,""):"",addtime:L,biz_id:m,carage:x,authorExpand:p,club_is_video:h,club_videoimgs:s.ImageCommon.ConvartImage(_,"456x256_0_q100_c42_"),duration:b?d.default.secondToDate(b):""})})),I=[].concat(a(f),v),e.setData({channelList:I,pageEnd:I.length==_.result.total,networkAwait:!1,pageLoading:I.length==_.result.total})):e.setData({networkAwait:!1,pageLoading:!1,pageEnd:!0}),t.next=13;break;case 9:t.prev=9,t.t0=t.catch(2),console.error("左边 - 全部",t.t0),e.setData({networkAwait:!1,pageLoading:!1,pageEnd:!0});case 13:case"end":return t.stop()}}),n,null,[[2,9]])})))()},getTopicListByContentType:function(){var i=this;return n(t().mark((function n(){var l,u,p,m,f,h,_,b,v,I,w,C,L,x;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return l=i.data,u=l.tabChangeInfo,p=u.tagId,m=u.leftId,f=u.rightId,h=u.bbsId,_=l.pageIndex,b=l.channelList,v={_appid:"club",tagInfoId:parseInt(p),bbsid:parseInt(h),orderby:1==f?"lastpostdata-":"topicid-",fields:"post_memberid,topicid,title,post_membername,postdate,replycount,imgs,videoinfo,jximgs,isvideo",pageindex:_,pagesize:20,refine:0},2==m&&(v=e(e({},v),{},{refine:1})),I={data:e({},v)},t.prev=4,t.next=7,o.default.getTopicListByContentType(I);case 7:0==(w=t.sent).returncode?(C=w.result.list,L=[],C.map((function(e,t){var n=e.title,i=e.videoinfo,o=e.imgs,l=e.jximgs,u=e.topicid,p=e.isvideo,m=e.authorInfo,f=e.authorExpand,h=e.postdate,_=e.replycount,b=c(h),v=l.length>1?l.split(","):l,I=o&&o.length>1?o.split(","):o;v?I=a(v):!v&&I&&(I=a(I)),I&&I.length&&I.map((function(e){s.ImageCommon.ConvartImage(e,"226x170_0_q100_c42_")}));var w=m?m.adddate:"";w=w.split("T")[0];var C=f?f.registertime:"",x=new Date;w=g(w,x=(0,r.default)(x).format("YYYY-MM-DD"),"addtime"),C=g(C,x,"carage"),L.push({author:m?m.newnickname:"",author_icon:s.ImageCommon.ConvartImage("".concat(m.basehost).concat(m.headimage),"64x64_0_q100_c42_"),title:n,clubImages:I,reply_count:_,date:b,cityName:m?m.CityName:"",brandName:f?f.seriesName:"",logo:f?s.ImageCommon.ConvartImage(f.brandlogo,""):"",addtime:w,biz_id:u,carage:C,authorExpand:f,club_is_video:p,club_videoimgs:i&&i.videoimg?s.ImageCommon.ConvartImage(i.videoimg,"456x256_0_q100_c42_"):"",duration:i&&i.duration?d.default.secondToDate(i.duration):""})})),x=[].concat(a(b),L),i.setData({channelList:x,pageEnd:x.length==w.result.total,networkAwait:!1,pageLoading:x.length==w.result.total})):i.setData({networkAwait:!1,pageLoading:!1,pageEnd:!0}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(4),console.error("左边 - 热门 & 分类",t.t0),i.setData({networkAwait:!1,pageLoading:!1,pageEnd:!0});case 15:case"end":return t.stop()}}),n,null,[[4,11]])})))()},clubDetail:(0,i.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_forum_feed_click"),wx.navigateTo({url:"/detailpackage/pages/post-detail/index?objectid=".concat(e.detail.biz_id)})}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/club/component/channel-component/channel-list/index.js'});require("pages/club/component/channel-component/channel-list/index.js");