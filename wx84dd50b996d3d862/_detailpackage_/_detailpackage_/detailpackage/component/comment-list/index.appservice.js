$gwx7_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_14 || [];
function gz$gwx7_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCommentList']])
Z([3,'comment__box'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'sendType']],[1,'popup']],[1,'border-top:none'],[1,'']])
Z([[2,'>'],[[6],[[7],[3,'commentList']],[3,'length']],[1,0]])
Z([3,'comment__box__top'])
Z([[2,'==='],[[7],[3,'sendType']],[1,'popup']])
Z([[2,'&&'],[[7],[3,'commentCount']],[[2,'>'],[[7],[3,'commentCount']],[1,0]]])
Z([1,false])
Z([3,'comment__list'])
Z([[7],[3,'commentList']])
Z([3,'index'])
Z([3,'clickLike'])
Z([3,'clickReply'])
Z([3,'lookMore'])
Z([[7],[3,'item']])
Z([[7],[3,'objectid']])
Z([[7],[3,'pageEnd']])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'#111E36'])
Z([3,'暂无评论哦'])
Z([[7],[3,'appid']])
Z(z[12])
Z([3,'renewLike'])
Z([[7],[3,'bizType']])
Z([3,'sub-comment'])
Z([[7],[3,'replyFinish']])
Z(z[20])
Z([[7],[3,'bbsid']])
Z([3,'toComment'])
Z([3,'replySuccess'])
Z(z[23])
Z([3,'commentInputBox'])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_14=true;
var x=['./detailpackage/component/comment-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_14_1()
var f5C=_v()
_(r,f5C)
if(_oz(z,0,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,3,e,s,gg)){h7C.wxVkey=1
var o8C=_mz(z,'view',['class',4,'hidden',1],[],e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,6,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,7,e,s,gg)){o0C.wxVkey=1
}
c9C.wxXCkey=1
o0C.wxXCkey=1
_(h7C,o8C)
var lAD=_n('view')
_rz(z,lAD,'class',8,e,s,gg)
var aBD=_v()
_(lAD,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_mz(z,'comment-item',['bind:clickLike',11,'bind:clickReply',1,'bind:lookMore',2,'commentItem',3,'objectid',4],[],bED,eDD,gg)
_(oFD,oHD)
return oFD
}
aBD.wxXCkey=4
_2z(z,9,tCD,e,s,gg,aBD,'item','index','index')
var fID=_n('list-loading')
_rz(z,fID,'isEnd',16,e,s,gg)
_(lAD,fID)
_(h7C,lAD)
}
else if(_oz(z,17,e,s,gg)){h7C.wxVkey=2
var cJD=_mz(z,'list-nodata',['color',18,'text',1],[],e,s,gg)
_(h7C,cJD)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
h7C.wxXCkey=3
_(f5C,c6C)
}
var hKD=_mz(z,'comment-list-sub-pop',['appid',20,'bind:clickReply',1,'bind:renewLike',2,'bizType',3,'id',4,'replyFinish',5],[],e,s,gg)
_(r,hKD)
var oLD=_mz(z,'comment-input-box',['appid',26,'bbsid',1,'bind:commentIndex',2,'bind:replySuccess',3,'bizType',4,'id',5,'objectid',6],[],e,s,gg)
_(r,oLD)
f5C.wxXCkey=1
f5C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-list/index.wxml'] = [$gwx7_XC_14, './detailpackage/component/comment-list/index.wxml'];else __wxAppCode__['detailpackage/component/comment-list/index.wxml'] = $gwx7_XC_14( './detailpackage/component/comment-list/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-list/index.js";define("detailpackage/component/comment-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/defineProperty"),r=p(require("../../../requests/request")),i=require("../../../service/like"),o=p(require("../../../utils/cache/cacheutil")),s=require("../../../utils/emoticon-pack"),c=require("../../../service/subscribe.js");function p(e){return e&&e.__esModule?e:{default:e}}var u=[{type:38,tempId:"A2LCaE6C5aSB-sZCxhWd5jh0SSmQE0NNpIEQSz-xJhA"},{type:39,tempId:"1tJQRyrozia8QjoKw-G47OA-asHow4hhQFmSny02io0"}];function m(e){var t=this.data,n=t.bizType,a=t.objectid,r=t.commentList;return!e||e.length<=0?[]:e.map((function(e,t){var o=r.length-1+(t+1),s=[];if(e.SubQuoteList&&e.SubQuoteList.length>0){var c=e.SubQuoteList,p=e.FReplyCount,u=[];(s=c.map((function(e,t){var r=(0,i.replyLikeQueryStatus)({bizId:a,bizType:n,replyId:e.ReplyId,type:"comment"});u.push(e.ReplyId);var s=u.indexOf(e.RTargetReplyId),p=0,m=0;return s>-1&&(m=c[s].ReplyId,p=c[s].RMemberName),{type:"sub",pIndex:o,index:t,bizType:n,replyId:e.ReplyId,avatar:v(e.RUserHeaderImage),name:e.RMemberName,content:e.RContent,contentClassify:b(e.RContent),publishTime:I(e.replydate),ipLocation:f(e.location),likeCount:e.RUp+Number(r)||0,replyTargetId:m,replyTargetName:p,likeStatus:r}}))).length=p}var m=(0,i.replyLikeQueryStatus)({bizId:e.RObjId,bizType:n,replyId:e.ReplyId,type:"comment"}),l=v(e.RUserHeaderImage);return{pIndex:o,bizType:n,objectid:e.RObjId,replyId:e.ReplyId,commentId:e.ReplyId,avatar:l,name:e.RMemberName,content:e.RContent,contentClassify:b(e.RContent),publishTime:I(e.replydate),ipLocation:f(e.location),likeCount:e.RUp+Number(m)||0,likeStatus:m,comments:s}}))}function l(e){var t=this.data,n=t.commentList,a=t.bizType,r=t.objectid;return!e||e.length<=0?[]:e.map((function(e,t){var o=n.length-1+(t+1),s=[];if(e.comments){var c=e.comments;(s=c.comments.map((function(e,t){var n=(0,i.replyLikeQueryStatus)({bizId:r,bizType:a,replyId:e.commentId,type:"comment"}),s=0,c=0;return 0!=e.targetMemberId&&(s=e.targetMemberName,c=e.targetMemberId),{objectid:r,type:"sub",pIndex:o,index:t,bizType:a,commentId:e.commentId,replyId:e.replyId,avatar:e.headImg,name:e.nickName,content:e.content[0].content,contentClassify:g(e.content),publishTime:I(e.date),ipLocation:f(e.provinceName),likeCount:e.likeCount+Number(n)||0,likeStatus:n,replyTargetId:c,replyTargetName:s}}))).length=c.commentCount}var p=(0,i.replyLikeQueryStatus)({bizId:r,bizType:a,replyId:e.replyId,type:"comment"});return{pIndex:o,objectid:r,bizType:a,memberId:e.memberId,replyId:e.replyId,avatar:e.headerImg,name:e.name,content:e.mainReplyCards[0].content,contentClassify:g(e.mainReplyCards),publishTime:I(e.publishTime),ipLocation:f(e.rProvinceName),likeCount:e.likeCount+Number(p)||0,likeStatus:p,comments:s}}))}function d(e){var t=this.data,n=t.cityname,a=t.bizType,r=t.commentList,i=t.commentCount,o=v(e.RUserHeaderImage),s={bizType:a,objectid:e.RObjId,replyId:e.ReplyId,commentId:e.ReplyId,avatar:o,name:e.RMemberName,content:e.RContent,contentClassify:b(e.RContent),publishTime:I(e.replydate),ipLocation:f(n),fakeText:!0},c=[];if(e.Quote){var p=e.Quote,u=p.FReplyId,m=p.ReplyId,l=p.RMemberName;s.replyTargetId=u||m;var d=r.map((function(e){return e.replyId}));c=r[d.indexOf(s.replyTargetId)].comments,s.type="sub",s.index=c.length-1,s.replyTargetName=l,c.push(s)}else r.unshift(s),this.setPageScroll();this.data.commentCount=i+1,this.setData({commentList:r,commentCount:i+1})}function y(e){return h.apply(this,arguments)}function h(){return(h=n(t().mark((function e(n){var a,r,i,s,c,p,u,m,l,d,y,h,g;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=this.data,r=a.cityname,i=a.bizType,s=a.commentList,c=a.commentCount,p={},e.next=4,o.default.get(o.default.USERINFOKEY);case 4:u=e.sent,m=n.result,"sub"==n.type?(m.content=JSON.parse(m.content),p={type:"sub",bizType:i,objectid:m.topicid,replyId:m.replyid,commentId:m.commentid,avatar:u.headimage,name:u.nickname,content:m.content[0].content,contentClassify:b(m.content[0].content),publishTime:"刚刚",ipLocation:f(r),fakeText:!0,replyTargetId:m.replyid},l=s.map((function(e){return e.replyId})),d=l.indexOf(p.replyTargetId),(y=s[d].comments).length>0&&(h=y.map((function(e){return e.replyId})),(g=h.indexOf(m.replyid))>-1&&(p.replyTargetName=y[g].name)),y.push(p)):(p={bizType:i,objectid:m.topicid,replyId:m.replyId,commentId:m.replyId,avatar:m.headerImg,name:m.name,content:m.mainReplyCards[0].des,contentClassify:b(m.mainReplyCards[0].des),publishTime:"刚刚",ipLocation:f(r),fakeText:!0,comments:[]},s.unshift(p),this.setPageScroll()),this.data.commentCount=c+1,this.setData({commentList:s,commentCount:c+1});case 9:case"end":return e.stop()}}),e,this)})))).apply(this,arguments)}function b(e){return(0,s.processTextWithEmojis)(e)}function g(t){var n=[];return t.map((function(t){if(0===t.cType||0===t.type){var a=(0,s.processTextWithEmojis)(t.content);n.push.apply(n,e(a))}1!=t.cType&&1!==t.type||n.push({type:3,url:t.content,width:t.width/6,height:t.height/6})})),n}function v(e){var t="https://x.autoimg.cn/news/miniprogram/touxiang2.png";return e&&!/(https|http)/g.test(e)&&(t="https:".concat(e)),t}function f(e){return!e||e.includes("未知")?null:e.replace(/[省市]/g,"")}function I(e){e.includes("秒")&&(e="刚刚");var t=(new Date).getFullYear();return(e=e.replace("".concat(t,"-"),"")).split(" ")[0]}function C(e,t){if("帖子视频"===t)return"2";var n={1:"1",12:"1",13:"1",5:"1",3:"2",14:"2",0:"3"};return n[e]?n[e]:"1"}Component({options:{addGlobalClass:!0},properties:{objectid:{type:[String,Number],value:0,observer:function(e){e&&this.getCommentData(1)}},bizType:{type:[String,Number],value:0,observer:function(e){if(e){var t=(a={1:1,700112:1,12:21,13:21,14:21,3:4,5:49,0:30,11:5})[n=e]?a[n]:"1";this.data.appid=t,this.setData({appid:t})}var n,a}},contentType:{type:[String,Number],value:""},bbsid:{type:[String,Number],value:0},cityname:{type:String,value:""},sendType:{type:String,value:"page"},showCommentList:{type:Boolean,value:!0}},data:{sortType:"new",lastReplyId:0,commentList:[],commentCount:0,pageLoading:!0,pageEnd:!1,replyFinish:!1,order:0,relatedSeriesId:0},methods:{switchSort:function(e){var t=e.currentTarget.dataset.type;this.data.sortType!==t&&this.setData({sortType:t})},clickLike:function(e){var t=e.detail,n=t.type,r=t.pIndex,i=t.index,o=t.likeCount;if("sub"!=n){var s="commentList[".concat(r,"].likeStatus"),c="commentList[".concat(r,"].likeCount");this.setData(a(a({},s,!0),c,o+1))}else{var p="commentList[".concat(r,"].comments[").concat(i,"].likeStatus"),u="commentList[".concat(r,"].comments[").concat(i,"].likeCount");this.setData(a(a({},p,!0),u,o+1))}},getCommentData:function(){var e=arguments,a=this;return n(t().mark((function n(){var r,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=e.length>0&&void 0!==e[0]?e[0]:0,i=a.data.bizType,[5].includes(i)?a.getClubComment(r):a.getArticleComment(r);case 3:case"end":return t.stop()}}),n)})))()},getArticleComment:function(){var a=arguments,i=this;return n(t().mark((function n(){var o,s,c,p,u,l,d,y,h,b,g,v,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(1===(a.length>0&&void 0!==a[0]?a[0]:0)&&(i.data.commentList=[],i.data.lastReplyId=0,i.data.pageEnd=!1,i.data.commentCount=0,i.setData({commentList:[],lastReplyId:0,pageEnd:!1,pageLoading:!0})),o=i.data,s=o.objectid,o.bizType,c=o.lastReplyId,p=o.commentList,u=o.pageEnd,l=o.appid,!u){t.next=5;break}return t.abrupt("return");case 5:return t.prev=5,d={_appid:"cms",appid:l,objid:s,ordertype:0,pagesize:10,next:c,pm:1,objtype:1},t.next=9,r.default.getCommentList({data:d});case 9:if(0===(y=t.sent).returncode&&y.result&&!(y.result.list.length<=0)){t.next=12;break}throw y;case 12:if(h=y.result,b=h.list,g=h.hasmore,h.count,v=h.next,f=m.call(i,b),i.setData({commentList:[].concat(e(p),e(f)),lastReplyId:v||f[f.length-1].ReplyId,isEnd:!g,pageEnd:f.length<10}),!(i.data.commentCount&&i.data.commentCount>0&&"popup"!==i.data.sendType)){t.next=17;break}return t.abrupt("return");case 17:i.getCommentCountArticle(),t.next=24;break;case 20:t.prev=20,t.t0=t.catch(5),console.log("err",t.t0),0==i.data.commentList.length?(i.setData({commentList:[],lastReplyId:"",pageEnd:!0}),i.triggerEvent("sendCommentCount",0),i.triggerEvent("dataEmpty"),i.setEventPost("show","auto_mini_comment_nodata_show")):i.setData({pageEnd:!0});case 24:return t.prev=24,i.setData({pageLoading:!1}),t.finish(24);case 27:case"end":return t.stop()}}),n,null,[[5,20,24,27]])})))()},getClubComment:function(){var a=arguments,i=this;return n(t().mark((function n(){var o,s,c,p,u,m,d,y,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(1===(a.length>0&&void 0!==a[0]?a[0]:0)&&(i.data.commentList=[],i.data.lastReplyId=0,i.data.pageEnd=!1,i.setData({pageLoading:!0})),o=i.data,s=o.commentList,c=o.objectid,p=o.lastReplyId,u=o.order,m=o.pageEnd,o.bizType,!m){t.next=5;break}return t.abrupt("return");case 5:return t.prev=5,d={topicid:c,lastreplyid:p,orderby:u,isWxApp:0},t.next=9,r.default.clubReplyCommentMoreNew({data:d});case 9:if(0===(y=t.sent).returncode&&y.result&&!(y.result.length<=0)){t.next=12;break}throw y;case 12:h=l.call(i,y.result),i.setData({commentList:[].concat(e(s),e(h)),lastReplyId:h[h.length-1].replyId}),i.getCommentCountClub(),t.next=22;break;case 17:t.prev=17,t.t0=t.catch(5),console.log(t.t0),i.setData({pageEnd:!0}),0==i.data.commentList.length&&(i.triggerEvent("dataEmpty"),i.setEventPost("show","auto_mini_comment_nodata_show"));case 22:return t.prev=22,i.setData({pageLoading:!1}),t.finish(22);case 25:case"end":return t.stop()}}),n,null,[[5,17,22,25]])})))()},getCommentCountArticle:function(){var e=this;return n(t().mark((function n(){var a,i,o,s,c,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.objectid,o=a.appid,t.prev=1,s={appid:o,objid:i,ordertype:0,pagesize:1,next:0,pm:1,objtype:1},t.next=5,r.default.getCommentListOld({data:s});case 5:if(0===(c=t.sent).returncode&&c.result&&!(c.result.list.length<=0)){t.next=8;break}throw c;case 8:p=c.result.count,e.data.commentCount=p,e.setData({commentCount:p}),p&&p>0&&e.triggerEvent("sendCommentCount",p),t.next=19;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0),e.data.commentCount=0,e.setData({commentCount:0});case 19:case"end":return t.stop()}}),n,null,[[1,14]])})))()},getCommentCountClub:function(){var e=this;return n(t().mark((function n(){var a,i,o,s,c,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.appid,o=a.objectid,t.prev=1,s={_appid:"cms",appid:i,objids:o,value:"club-reply_count-"+o},t.next=5,r.default.getCommentCountClub({data:s});case 5:if(0===(c=t.sent).returncode&&c.result){t.next=8;break}throw c;case 8:p=c.result[0].count,e.data.commentCount=0,e.setData({commentCount:p}),p&&p>0&&e.triggerEvent("sendCommentCount",p),t.next=17;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0);case 17:case"end":return t.stop()}}),n,null,[[1,14]])})))()},clickReply:function(e){var t=0,n=0;if(e.detail){var a=e.detail,r=a.replyId,i=a.commentId,o=a.position;e.detail.relatedSeriesId&&this.setData({relatedSeriesId:e.detail.relatedSeriesId}),r&&(t=r),i&&(n=i),"subPopupReplyInput"!==o&&t&&this.setEventPost("click","auto_mini_comment_reply_click")}var s=e.currentTarget.dataset.send;if(s&&"nodata"===s){if(!this.data.relatedSeriesId){var c=getCurrentPages(),p=c[c.length-1];p.data.relatedSeriesId&&this.setData({relatedSeriesId:p.data.relatedSeriesId})}this.setEventPost("click","auto_mini_comment_nodata_click",{typeid:1})}"popup"!==this.data.sendType?this.selectComponent("#commentInputBox").showClick({replyId:t,commentId:n}):this.triggerEvent("clickReply",{replyId:t,commentId:n})},clickSending:function(){if(this.setEventPost("click","auto_mini_comment_nodata_click",{typeid:2}),"popup"!==this.data.sendType){var e=getCurrentPages(),t=e[e.length-1];t.data.relatedSeriesId&&(this.setData({relatedSeriesId:t.data.relatedSeriesId}),this.subscribe(!1),this.setData({relatedSeriesId:0}));var n=this.selectComponent("#commentInputBox");n.setData({contentText:"有用的知识增加了"},(function(){n.submitClick()}))}else this.triggerEvent("clickSending")},loginSuccSending:function(){this.selectComponent("#commentInputBox").submitClick()},replySuccess:function(e){var a=this;return n(t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.setData({replyFinish:!0},(function(){a.setData({replyFinish:!1})})),wx.showToast({title:"发布成功",icon:"none"}),a.subscribe(!1),!e.detail.club){t.next=7;break}y.call(a,e.detail),t.next=9;break;case 7:return t.next=9,d.call(a,e.detail.result);case 9:a.triggerEvent("sendCommentCount",a.data.commentCount);case 10:case"end":return t.stop()}}),n)})))()},toComment:function(){this.triggerEvent("toCommentPage")},lookMore:function(e){var t=this.data.objectid,n=e.detail,a=n.replyId,r=n.commentItem;"popup"!==this.data.sendType?this.selectComponent("#sub-comment").loadSubComment({replyId:a,objectid:t,commentItem:r}):this.triggerEvent("lookMore",{replyId:a,objectid:t,commentItem:r})},setPageScroll:function(){var e=getCurrentPages(),t=e[e.length-1];t&&t.toCommentbar&&t.toCommentbar()},setEventPost:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"click",t=arguments.length>1?arguments[1]:void 0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(t){var a=this.data,r=a.bizType,i=a.contentType,o=Object.assign({contenttype:C(r,i)},n);getApp().AH_STAT.Event.stat("evt",e,t,o)}else console.err("没有上报埋点事件名")},subscribe:function(){var e=arguments,a=this;return n(t().mark((function n(){var r,i,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=!(e.length>0&&void 0!==e[0])||e[0],i=wx.getStorageSync("cachekey.userinfo"),console.log(111,i),i||!r){t.next=5;break}return t.abrupt("return");case 5:if(t.prev=5,(o=a.data.relatedSeriesId)&&0!=o){t.next=9;break}return t.abrupt("return");case 9:(0,c.subscribeProcess)(u,{cityId:0,seriesId:o,objectId:o}),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(5);case 14:case"end":return t.stop()}}),n,null,[[5,12]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-list/index.js'});require("detailpackage/component/comment-list/index.js");