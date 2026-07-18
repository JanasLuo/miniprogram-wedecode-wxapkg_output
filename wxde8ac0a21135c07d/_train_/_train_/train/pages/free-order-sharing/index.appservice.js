$gwx97_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_39 || [];
function gz$gwx97_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'free-bill-sharing-page'])
Z([[2,'?:'],[[7],[3,'activityPayed']],[1,'猛戳分享，提高免单率'],[1,'邀请好友助力']])
Z([[7],[3,'freeAmount']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'isInvitee']],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]]],[[2,'<'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]])
Z([[7],[3,'orderAmountAfterFree']])
Z([[7],[3,'ticketInfo']])
Z([3,'page-container'])
Z([[7],[3,'activityPayed']])
Z([3,'handleInviteeReceiveAward'])
Z([3,'handlePageReload'])
Z([[7],[3,'countdownTime']])
Z([[7],[3,'currentInviteeNum']])
Z([[7],[3,'currentTime']])
Z([[7],[3,'formattedUserList']])
Z(z[2])
Z([[7],[3,'giveLevelList']])
Z([[7],[3,'initiatorDrawMultiple']])
Z([[7],[3,'initiatorInviteTag']])
Z([[7],[3,'initiatorNextLevel']])
Z([[7],[3,'inviteStatus']])
Z([[7],[3,'inviteUserList']])
Z([[7],[3,'isAbleToShowCountdown']])
Z([[7],[3,'isInvitee']])
Z([[7],[3,'lotteryTime']])
Z([[7],[3,'lotteryType']])
Z([[7],[3,'networkErrorMessage']])
Z([[7],[3,'subtitle']])
Z([[7],[3,'topLevelDesc']])
Z([[7],[3,'welfareInfo']])
Z([[7],[3,'previousWinningList']])
Z([[7],[3,'lotteryTimeYMD']])
Z([3,'meituan-train-image'])
Z([3,'https://p0.meituan.net/travelcube/50140db1e365497096f45b62d2aaa9e916189.png'])
Z([3,'modal-mask'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isShowRedEnvelopeModal']]],[[2,'!'],[[7],[3,'isShowAwardModal']]]],[[2,'!'],[[7],[3,'isShowFreeOrderModal']]]])
Z([3,'handleOpenRedEnvelope'])
Z([3,'modal-image'])
Z([3,'https://p0.meituan.net/travelcube/01cb2fbffe0df67e03701d7e81f8b054610935.png'])
Z([3,'modal-content'])
Z([[2,'!'],[[7],[3,'isShowAwardModal']]])
Z(z[28])
Z([[6],[[7],[3,'welfareInfo']],[3,'expireTimeYMD']])
Z(z[36])
Z([[2,'||'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'NEW_CUSTOMER']]]])
Z([3,'https://p0.meituan.net/travelcube/63d08a66dd82c14110cbb1f4205b4753683625.png'])
Z(z[36])
Z([[2,'||'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'OLD_CUSTOMER']]]])
Z([3,'https://p0.meituan.net/travelcube/1a27131f65f16d206af89171f76ebfc3344031.png'])
Z(z[36])
Z([3,'https://p0.meituan.net/travelcube/bd5051c6f044e0158b3fc074ddfea463698390.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_39=true;
var x=['./train/pages/free-order-sharing/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_39_1()
var oXH=_n('view')
_rz(z,oXH,'class',0,e,s,gg)
var lYH=_mz(z,'ticket-info',['buttonText',1,'freeAmount',1,'hideButton',2,'orderAmountAfterFree',3,'ticketInfo',4],[],e,s,gg)
_(oXH,lYH)
var aZH=_n('view')
_rz(z,aZH,'class',6,e,s,gg)
var t1H=_mz(z,'operation-area',['activityPayed',7,'bind:invitee-award',1,'bind:reload',2,'countdownTime',3,'currentInviteeNum',4,'currentTime',5,'formattedUserList',6,'freeAmount',7,'giveLevelList',8,'initiatorDrawMultiple',9,'initiatorInviteTag',10,'initiatorNextLevel',11,'inviteStatus',12,'inviteUserList',13,'isAbleToShowCountdown',14,'isInvitee',15,'lotteryTime',16,'lotteryType',17,'networkErrorMessage',18,'subtitle',19,'topLevelDesc',20,'welfareInfo',21],[],e,s,gg)
_(aZH,t1H)
var e2H=_mz(z,'winning-list',['list',29,'lotteryTimeYMD',1],[],e,s,gg)
_(aZH,e2H)
var b3H=_n('participation-guide')
_(aZH,b3H)
var o4H=_n('activity-description')
_(aZH,o4H)
_(oXH,aZH)
var x5H=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(oXH,x5H)
var o6H=_mz(z,'view',['class',33,'hidden',1],[],e,s,gg)
var f7H=_mz(z,'image',['bind:tap',35,'class',1,'src',2],[],e,s,gg)
_(o6H,f7H)
var c8H=_mz(z,'view',['class',38,'hidden',1],[],e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,40,e,s,gg)){h9H.wxVkey=1
var o0H=_v()
_(h9H,o0H)
if(_oz(z,41,e,s,gg)){o0H.wxVkey=1
}
o0H.wxXCkey=1
}
var cAI=_mz(z,'image',['class',42,'hidden',1,'src',2],[],e,s,gg)
_(c8H,cAI)
var oBI=_mz(z,'image',['class',45,'hidden',1,'src',2],[],e,s,gg)
_(c8H,oBI)
h9H.wxXCkey=1
_(o6H,c8H)
var lCI=_mz(z,'image',['class',48,'src',1],[],e,s,gg)
_(o6H,lCI)
_(oXH,o6H)
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/index.wxml'] = [$gwx97_XC_39, './train/pages/free-order-sharing/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/index.wxml'] = $gwx97_XC_39( './train/pages/free-order-sharing/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/index.js";define("train/pages/free-order-sharing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./api"),o=e(require("../../../npm/date-fns/format/index.js")),s=require("./utils"),d=require("./constant"),u=e(require("./eventTrack")),l=e(require("../../utils/owlPage")),c=e(require("../../common/storage")),v=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),T=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,m=getApp();(0,l.default)(Object.assign({data:{USER_AWARD_TYPE:d.USER_AWARD_TYPE,INVITE_STATUS:d.INVITE_STATUS,ACTIVITY_AWARD_TYPE:d.ACTIVITY_AWARD_TYPE,LOTTERY_TYPE:d.LOTTERY_TYPE,orderId:-1,initiatorUserId:-1,isInvitee:!0,networkErrorMessage:"",orderAmount:0,freeAmount:0,orderAmountAfterFree:0,currentTime:0,lotteryTime:0,lotteryTimeYMD:"",ticketInfo:{fromStationName:"出发地",toStationName:"到达地",trainCode:"车次号",seatTypeName:"坐席"},inviteAvatarUrl:"",inviteNickname:"",currentInviteeNum:1,activityPayed:!1,giveLevelList:[],previousWinningList:[],welfareInfo:null,lotteryType:-1,inviteUserList:[],inviteStatus:-1,isShowRedEnvelopeModal:!1,isShowAwardModal:!1,isShowFreeOrderModal:!1,countdownTime:{hh:"00",mm:"00",ss:"00"},initiatorDrawMultiple:0,initiatorNextLevel:{deltaGiveUserNum:"",levelDesc:""},topLevelDesc:"",isAbleToShowCountdown:!0,subtitle:"",formattedUserList:[],initiatorInviteTag:""},initPageInfo:function(){var e=this;return a(i().mark((function t(){var a,l,T,f,I,h,p,w,g,S,A,E,R,L,N,y,D,M,U,_,b,P,O,x,C,Y,k,V,q,W,F,G,j,X,H,K,z,B,J,Q,Z,$,ee,te,ie,re,ae,ne,oe,se,de,ue,le,ce,ve,Te;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,m.getAuthInfo();case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0={};case 5:return a=t.t0,l=a.userId,T=void 0===l?0:l,f=a.openId,I=void 0===f?"":f,h=T!==e.data.initiatorUserId,e.setData({isInvitee:h}),p=Date.now(),t.next=15,h?(0,n.getInviteeInfo)({openId:I,inviterUserOrderId:e.data.orderId,inviterUserId:e.data.initiatorUserId,guestUserId:T,currentTimeStamp:p,curAuth:m.md5(p+"freeOrder")}):(0,n.getInitiatorInfo)(e.data.orderId);case 15:w=t.sent,g=w.orderAmount,S=void 0===g?0:g,A=w.freeAmount,E=void 0===A?0:A,R=w.currentTimeStamp,L=void 0===R?Date.now():R,N=w.dailyDrawingTimeStamp,y=void 0===N?0:N,D=w.fromStationName,M=void 0===D?"出发地":D,U=w.toStationName,_=void 0===U?"到达地":U,b=w.trainCode,P=void 0===b?"车次号":b,O=w.seatTypeName,x=void 0===O?"坐席":O,C=w.currentGiveUserNum,Y=void 0===C?0:C,k=w.inviteAvatarUrl,V=void 0===k?"":k,q=w.inviteNickname,W=void 0===q?"":q,F=w.inviteUserList,G=void 0===F?[]:F,j=w.activityPayed,X=void 0!==j&&j,H=w.giveLevelList,K=void 0===H?[]:H,z=w.previousWinningList,B=void 0===z?[]:z,J=w.welfareInfo,Q=void 0===J?null:J,Z=w.lotteryType,$=void 0===Z?-1:Z,ee=w.inviteStatus,te=void 0===ee?-1:ee,G.splice(d.MAX_INVITEE_NUM,1/0),ie=h&&!Q&&te===d.INVITE_STATUS.PROCESSING,re=Math.max(0,S-E),(ae=!h&&$===d.LOTTERY_TYPE.FREE_ORDER)&&((Number(v.getStorageSync(d.STORAGE_FREE_ORDER_ID))||0)===e.data.orderId?ae=!1:c.default.set(d.STORAGE_FREE_ORDER_ID,e.data.orderId)),Q&&Object.assign(Q,(0,s.formatWelfareInfo)(Q)),ne=Date.now(),oe={isInvitee:h,orderAmount:S,freeAmount:E,orderAmountAfterFree:re,currentTime:ne,lotteryTime:ne+y-L,lotteryTimeYMD:(0,o.default)(y,"YYYY年MM月DD日 HH:mm:ss"),ticketInfo:{fromStationName:M,toStationName:_,trainCode:P,seatTypeName:x},currentInviteeNum:Y,inviteAvatarUrl:V,inviteNickname:W,inviteUserList:G,activityPayed:X,giveLevelList:K,previousWinningList:(0,s.formatWinningList)(B),welfareInfo:h||$!==d.LOTTERY_TYPE.FREE_ORDER?Q:null,lotteryType:$,inviteStatus:te,isShowRedEnvelopeModal:ie,isShowFreeOrderModal:ae},se=(0,s.getInitiatorDrawMultiple)(K,Y),de=(0,s.getInitiatorNextLevel)(K,Y),ue=(0,s.getTopLevelDesc)(K),le=(0,s.getIsAbleToShowCountdown)(oe),ce=(0,s.getSubtitle)(oe),ve=(0,s.getFormattedUserList)(oe),Te=(0,s.getInitiatorInviteTag)(oe),e.setData(r(r({},oe),{},{initiatorDrawMultiple:se,initiatorNextLevel:de,topLevelDesc:ue,isAbleToShowCountdown:le,subtitle:ce,formattedUserList:ve,initiatorInviteTag:Te}),(function(){return e.data.isShowRedEnvelopeModal&&u.default.onRedEnvelopeModalShow()}));case 33:case"end":return t.stop()}}),t)})))()},countdownTimer:null,initCountdownTimer:function(e){var i=this;if(this.data.inviteStatus!==d.INVITE_STATUS.MAX_HELP){if((e=e||this.data.lotteryTime||0)<=this.data.currentTime||this.data.inviteStatus===d.INVITE_STATUS.LOCKING)return this.clearTimer(),void this.setData({countdownTime:{hh:"00",mm:"00",ss:"00"}});if(!this.countdownTimer){var a=function(){var e=Date.now(),a=i.data.lotteryTime-e;if(a<=0){i.clearTimer();var n=i.data,o=n.isInvitee,u=n.activityPayed,l=n.currentInviteeNum,c=n.inviteStatus,v=n.welfareInfo,T=null;(u||l>=d.MAX_INVITEE_NUM)&&(T=d.INVITE_STATUS.LOCKING),o&&c===d.INVITE_STATUS.PROCESSING&&!v&&(T=null),T&&i.setData({inviteStatus:T,subtitle:(0,s.getSubtitle)(r(r({},i.data),{},{inviteStatus:T}))}),a=0,i.handlePageReload()}var m=Math.ceil(a/1e3),f=[Math.floor(m/3600),Math.floor((m%=3600)/60),m%60].map((function(e){return"".concat(e<10?"0"+e:e)})),I=t(f,3),h=I[0],p=I[1],w=I[2];i.setData({currentTime:e,countdownTime:{hh:h,mm:p,ss:w}})};a(),this.countdownTimer=setInterval(a,1e3)}}},clearTimer:function(){this.countdownTimer&&clearInterval(this.countdownTimer),this.countdownTimer=null},handlePageReload:function(){var e=this;return a(i().mark((function t(){var r,a,n,o,u;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,v.showLoading({mask:!0}),e.isLoadingReceiveAward=!1,e.hasEnteredLoginPage&&(e.hasEnteredLoginPage=!1,v.showToast({title:"成功绑定美团账号后可以领取奖励哦",icon:"none"})),v.hideShareMenu(),t.next=7,e.initPageInfo();case 7:e.initCountdownTimer(),r=e.data,a=r.inviteStatus,n=r.lotteryTime,o=r.currentTime,n>o&&a!==d.INVITE_STATUS.EXPIRED&&v.showShareMenu(),v.hideLoading(),t.next=21;break;case 13:t.prev=13,t.t0=t.catch(0),v.hideLoading(),u=t.t0&&t.t0.message||"网络开小差了，请求失败",v.showToast({title:u,icon:"none"}),e.setData({networkErrorMessage:u,formattedUserList:(0,s.getFormattedUserList)({})}),console.log("++++++++++++++ 出现异常了 ++++++++++++++"),console.log(t.t0);case 21:case"end":return t.stop()}}),t,null,[[0,13]])})))()},hasEnteredLoginPage:!1,isLoadingReceiveAward:!1,handleOpenRedEnvelope:function(){u.default.onRedEnvelopeOpen(),this.handleInviteeReceiveAward()},handleInviteeReceiveAward:function(){var e=this;return a(i().mark((function t(){var r,a,o;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.isLoadingReceiveAward){t.next=2;break}return t.abrupt("return");case 2:return e.isLoadingReceiveAward=!0,t.prev=3,t.next=6,m.getAuthInfo();case 6:if(r=t.sent,r.userId){t.next=16;break}return e.hasEnteredLoginPage=!0,t.next=12,m.accountSDK.login();case 12:if(a=t.sent,a.userId){t.next=16;break}return t.abrupt("return");case 16:return t.next=18,(0,n.receiveAward)();case 18:o=t.sent,e.setData({welfareInfo:(0,s.formatWelfareInfo)(o),isShowRedEnvelopeModal:!1,isShowAwardModal:!0},(function(){return u.default.onWelfareModalShow(o.activityAwardTypeCode===d.ACTIVITY_AWARD_TYPE.COUPON?"代金券":"加速包")})),t.next=25;break;case 22:t.prev=22,t.t0=t.catch(3),v.showToast({title:t.t0.message||"网络请求失败",icon:"none"});case 25:return t.prev=25,e.isLoadingReceiveAward=!1,t.finish(25);case 28:case"end":return t.stop()}}),t,null,[[3,22,25,28]])})))()},handleCloseModal:function(){if(this.data.isShowRedEnvelopeModal&&u.default.onRedEnvelopeModalClose(),this.data.isShowAwardModal){var e="加速包";this.data.welfareInfo&&this.data.welfareInfo.activityAwardTypeCode&&this.data.welfareInfo.activityAwardTypeCode===d.ACTIVITY_AWARD_TYPE.COUPON&&(e="代金券"),u.default.onWelfareModalClose(e)}this.setData({isShowAwardModal:!1,isShowRedEnvelopeModal:!1,isShowFreeOrderModal:!1})},onLoad:function(e){var t=e.orderId,i=void 0===t?-1:t,r=e.userId,a=void 0===r?-1:r;this.setData({orderId:Number(i)||-1,initiatorUserId:Number(a)||-1})},onShow:function(){var e=this;return a(i().mark((function t(){var r,a,n,o,d;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.handlePageReload();case 2:r=e.data,a=r.lotteryType,n=r.activityPayed,o=r.isInvitee,u.default.onPageView({status:{1:"中代金券",2:"中加速包",5:"中免单"}[a]||"",type:o?void 0:n?"1元参与":"0元参与"}),d=(0,s.getTitle)(e.data),u.default.onOperationAreaView(d,o);case 6:case"end":return t.stop()}}),t)})))()},onUnload:function(){this.clearTimer()},onShareAppMessage:function(){return{title:"美团火车票 1亿人出行的选择",path:"/train/pages/free-order-sharing/index?orderId=".concat(this.data.orderId,"&userId=").concat(this.data.initiatorUserId),imageUrl:"https://p0.meituan.net/travelcube/232aee5b0900205717019bf8b9dc4420432044.png"}}},{}),T);
},{isPage:true,isComponent:true,currentFile:'train/pages/free-order-sharing/index.js'});require("train/pages/free-order-sharing/index.js");