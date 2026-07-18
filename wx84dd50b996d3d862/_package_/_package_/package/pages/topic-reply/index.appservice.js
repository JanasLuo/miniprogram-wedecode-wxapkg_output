$gwx5_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_33 || [];
function gz$gwx5_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([3,'最新评论'])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z([[2,'>'],[[6],[[7],[3,'replyList']],[3,'length']],[1,0]])
Z([[7],[3,'replyList']])
Z([3,'index'])
Z([[7],[3,'id']])
Z([3,'likeReply'])
Z([3,'commentClick'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([1,38])
Z([3,'暂无评论'])
Z(z[9])
Z([3,'commentFixClick'])
Z([3,'dislikeClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z([[7],[3,'objectid']])
Z([3,'新鲜事详情'])
Z([1,false])
Z([[7],[3,'commentCount']])
Z([3,'700094'])
Z(z[1])
Z([[6],[[7],[3,'info']],[3,'status']])
Z(z[21])
Z([3,'topic-news'])
Z([[7],[3,'replyShow']])
Z([3,'38'])
Z([3,'closereply'])
Z([3,'reloadreply'])
Z([[7],[3,'chejiahaotypeId']])
Z([[2,'!'],[[2,'!'],[[7],[3,'replyFocus']]]])
Z(z[7])
Z([3,'2'])
Z([[7],[3,'replierName']])
Z([[7],[3,'rPlaceholder']])
Z([[7],[3,'replyContent']])
Z([[7],[3,'replyId']])
Z([[6],[[7],[3,'videoInfo']],[3,'title']])
Z([3,'submitClick'])
Z([3,'commentInputBox'])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_33=true;
var x=['./package/pages/topic-reply/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_33_1()
var lSG=_n('view')
_rz(z,lSG,'class',0,e,s,gg)
var eVG=_mz(z,'app-navigation',['back',1,'title',1],[],e,s,gg)
_(lSG,eVG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,3,e,s,gg)){aTG.wxVkey=1
var bWG=_v()
_(aTG,bWG)
if(_oz(z,4,e,s,gg)){bWG.wxVkey=1
var oXG=_v()
_(bWG,oXG)
var xYG=function(f1G,oZG,c2G,gg){
var o4G=_mz(z,'reply-item',['adventureId',7,'bind:likeReply',1,'bind:reply',2,'index',3,'item',4,'type',5],[],f1G,oZG,gg)
_(c2G,o4G)
return c2G
}
oXG.wxXCkey=4
_2z(z,5,xYG,e,s,gg,oXG,'item','index','index')
}
bWG.wxXCkey=1
bWG.wxXCkey=3
}
else{aTG.wxVkey=2
var c5G=_n('list-empty')
_rz(z,c5G,'text',13,e,s,gg)
_(aTG,c5G)
}
var o6G=_mz(z,'interactive-fixed',['comment',-1,'bind:comment',14,'bind:commentFix',1,'bind:dislike',2,'bind:like',3,'bind:share',4,'bizId',5,'bizType',6,'collect',7,'commentCount',8,'dataType',9,'dislike',10,'likeStatus',11,'share',12,'theme',13],[],e,s,gg)
_(lSG,o6G)
var tUG=_v()
_(lSG,tUG)
if(_oz(z,28,e,s,gg)){tUG.wxVkey=1
var l7G=_mz(z,'reply',['appid',29,'bind:closereply',1,'bind:reloadreply',2,'chejiahaotype',3,'focus',4,'objectId',5,'objectType',6,'rMemberName',7,'rPlaceholder',8,'replyContent',9,'replyId',10,'title',11],[],e,s,gg)
_(tUG,l7G)
}
aTG.wxXCkey=1
aTG.wxXCkey=3
aTG.wxXCkey=3
tUG.wxXCkey=1
tUG.wxXCkey=3
_(r,lSG)
var a8G=_mz(z,'comment-input-box',['bind:submit',41,'id',1],[],e,s,gg)
_(r,a8G)
var t9G=_mz(z,'app-user-login',['bind:userinfo',43,'id',1],[],e,s,gg)
_(r,t9G)
var e0G=_n('app-privacy-setting')
_rz(z,e0G,'id',45,e,s,gg)
_(r,e0G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-reply/index.wxml'] = [$gwx5_XC_33, './package/pages/topic-reply/index.wxml'];else __wxAppCode__['package/pages/topic-reply/index.wxml'] = $gwx5_XC_33( './package/pages/topic-reply/index.wxml' );
	;__wxRoute = "package/pages/topic-reply/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic-reply/index.js";define("package/pages/topic-reply/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../service/like.js"),i=require("../../../requests/request"),o=require("../../../utils/util.js"),s=require("../../../service/user.js");function u(e){var n=e.map((function(e){return{replyId:e.ReplyId,content:e.RContent,userId:e.RMemberId,userName:e.RMemberName,avatar:e.RUserHeaderImage,replayDate:e.replydate,liked:e.RStatus,replyUpCount:e.RUp,quote:e.Quote}})),r=[],a=n.map((function(e){return e.quote?(r.push(e),!1):e})).filter((function(e){return e}));console.log(r);var i=a.map((function(e){return t(t({},e),{},{quote:r.filter((function(t){return t.quote.ReplyId==e.replyId}))})}));return console.log(i),i}Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,nextReplyId:0,replyList:[],replyShow:!1,replyId:0,pageIndex:1,pageSize:10,isEmpty:!1,info:"",commentCount:0},onLoad:function(e){var t=this;e=o.handleParameters(e),getApp().ah_stat().Page.init(),this.setData({id:e.id},(function(){t.getReplyList(),t.getInfo()}))},onUnload:function(){var e=getCurrentPages();e[e.length-2].data.syncLike={state:this.data.info.status,id:this.data.info.id}},onShareAppMessage:function(e){var t,n=this.data.info||{};return n.content&&n.content.imgs.length&&(t=n.content.imgs[0].imgUrl),getApp().globalShareAction({title:n.text||"汽车之家",path:"/package/pages/topic-detail/index?id=".concat(this.data.id),imageUrl:t})},onReachBottom:function(e){var t=this.data.pageIndex;this.data.replyEnd||(this.data.pageIndex=t+1,this.getReplyList())},getInfo:function(){var e=this,n=s.getUser(),r={_appid:"app",adventureId:this.data.id,currentMemberId:0};n&&(r.ucTicket=n.session,r.currentMemberId=n.userid),i.getAdventureInfo({data:r}).then((function(n){if(0==n.returncode){var r=n.result;r.content?r.content=JSON.parse(r.content):r.content={text:"",imgs:[]},r=t(t({},function(e){e.likecount=parseInt(e.likecount||0);var n=(0,a.likeQueryStatus)({bizId:e.id,bizType:e.type});return t(t({},e),{},{status:n,count:n?e.likecount+1:e.likecount})}(i=r)),{},{memberInfo:{identityType:"",publishtime:"".concat(i.friendlyTime,"/").concat(i.ownerCar),memberId:i.memberId,avatar:i.headImage,nickname:i.memberName}}),e.setData({info:r})}var i}))},likeClick:function(){var e=this;return r(n().mark((function t(){var r,i,o,u,c;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,i=r.info,o=i.id,u=i.type,c=r.info,s.isLogin()){t.next=5;break}return e.selectComponent("#loginBox").getUserInfo(),t.abrupt("return");case 5:if(!c.status){t.next=7;break}return t.abrupt("return");case 7:return t.next=9,(0,a.likeAction)({bizId:o,bizType:u});case 9:if("toLogin"!==t.sent){t.next=12;break}return t.abrupt("return");case 12:return c.status=!0,c.likecount=c.likecount+1,e.setData({info:c}),t.abrupt("return");case 16:case"end":return t.stop()}}),t)})))()},dislikeClick:function(e){var t=this;return r(n().mark((function e(){var r,i,o,u,c,l,p;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.data,i=r.info,o=i.id,u=i.type,c=r.info,l=c.status,console.log(l),!l){e.next=9;break}return e.next=6,(0,a.dislikeAction)({bizId:o,bizType:u});case 6:p=e.sent,e.next=12;break;case 9:return e.next=11,(0,a.likeAction)({bizId:o,bizType:u});case 11:p=e.sent;case 12:if("toLogin"!==p){e.next=15;break}return s.appLogin({statArgv:{source:8}}),e.abrupt("return");case 15:c.status=!l,c.likecount=l?c.likecount-1:c.likecount+1,t.setData({info:c});case 18:case"end":return e.stop()}}),e)})))()},getReplyList:function(){var e=this;return r(n().mark((function t(){var r,a,o,s,c,l,p,d;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,a=r.pageIndex,o=r.pageSize,s=r.id,t.prev=1,c={count:o,page:a,id:s,appid:38,datatype:"json",order:0},t.next=5,i.getReplyCommentList({data:c});case 5:if(1!=(l=t.sent).page||0!=l.commentlist.length){t.next=8;break}throw l;case 8:p=l.commentlist.length<o,d=u(l.commentlist)||[],d=e.data.replyList.concat(d),e.setData({commentCount:l.commentcount,replyList:d,replyEnd:p,isEmpty:0==d.length}),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0),e.setData({isEmpty:!0});case 18:case"end":return t.stop()}}),t,null,[[1,14]])})))()},likeReply:function(e){var t=e.detail,n=t.index,r=(t.replyId,this.data.replyList);r[n].liked=!0,r[n].replyUpCount=r[n].replyUpCount+1,this.setData({replyList:r})},isLogin:function(){var e=s.getUser();return!(!e||2==e.userstate)||(s.authorizelogin(),!1)},commentClick:function(e){e.detail?this.data.otherInfo=e.detail:this.data.otherInfo={},this.__commentBox=this.selectComponent("#commentInputBox"),this.__commentBox.showClick()},submitClick:(e=r(n().mark((function e(t){var r,a,o,u,c,l,p=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("这是输入的内容：",t.detail),s.isLogin()){e.next=6;break}return this.__commentBox.hideClick(),this.selectComponent("#loginBox").getUserInfo(),e.abrupt("return");case 6:if(0!=t.detail.length){e.next=9;break}return wx.showToast({title:"输入的评论不能为空!",icon:"none"}),e.abrupt("return");case 9:return r=this.data,a=r.id,o=r.otherInfo,e.prev=10,u=s.getUser(),c={_nosignparams:"_appid,_v",uc_ticket:u.session,currentMemberId:u.userid,adventureId:a,replyContent:"".concat(t.detail),autohomeua:"M\t1.0\tautohome\t1.0",_appid:"minipro"},o.replyId&&(c.targetReplyId=o.replyId),o.userId&&(c.targetMemberId=o.userId),console.log(c),e.next=18,i.publishNewsReview({data:c});case 18:if(0==(l=e.sent).returncode){e.next=21;break}throw l.message;case 21:wx.showLoading({title:"加载中"}),setTimeout((function(){wx.hideLoading(),wx.showToast({title:"评论成功",icon:"none"}),p.virtualComment(c,t.detail,l.result.ReplyId)}),2e3),e.next=29;break;case 25:e.prev=25,e.t0=e.catch(10),console.log(e.t0),wx.showToast({title:e.t0,icon:"none"});case 29:this.__commentBox.hideClick();case 30:case"end":return e.stop()}}),e,this,[[10,25]])}))),function(t){return e.apply(this,arguments)}),virtualComment:function(e,t,n){var r=this.data.replyList,a=s.getUser(),i={userId:a.userid,avatar:a.headimage,userName:a.nickname,content:t,quote:[],replayDate:"刚刚",replyId:n,replyUpCount:0,liked:0};if(e.targetReplyId){var o=r.map((function(e){return e.replyId})).indexOf(e.targetReplyId);r[o].quote.push(i)}else r.push(i);this.setData({replyList:r,isEmpty:0==r.length})},controlShowList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];this.setData({replyList:n,pageIndex:t},(function(){e.getReplyList()}))},closereply:function(){this.setData({replyShow:!1})},reloadreply:function(e){var t=e.detail.result;this.data.commentList=[],this.data.nextReplyId=0;var n={replierName:t.RMemberName,replyContent:t.RContent,replyContent_encoded:"",replyId:t.ReplyId,replyTime:t.replydate,replyUpCount:0,replierAvatar:t.RUserHeaderImage},r=this.data.replyList;r.unshift(n),this.setData({replyList:r,isEmpty:!1})},commentFixClick:function(e){wx.pageScrollTo({duration:0,scrollTop:0})},shareMoments:function(e){console.log(e)}});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic-reply/index.js'});require("package/pages/topic-reply/index.js");