$gwx97_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_35 || [];
function gz$gwx97_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'isInvitee']],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]]],[[2,'<'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[1,'has-invitee'],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]],[[2,'!'],[[7],[3,'welfareInfo']]]])
Z([[2,'!'],[[7],[3,'networkErrorMessage']]])
Z([[7],[3,'welfareInfo']])
Z([3,'reward'])
Z([[2,'==='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'NEW_CUSTOMER']]])
Z([[6],[[7],[3,'welfareInfo']],[3,'expireTimeMD']])
Z([[7],[3,'formattedUserList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'__isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([[7],[3,'isInvitee']])
Z([[7],[3,'networkErrorMessage']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'MAX_HELP']]]])
Z([[2,'||'],[[2,'||'],[[7],[3,'welfareInfo']],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'welfareInfo']],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']]],[[6],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']],[3,'length']]])
Z([[7],[3,'isShowWelfareDescModal']])
Z([3,'使用规则'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_35=true;
var x=['./train/pages/free-order-sharing/components/operation-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_35_1()
var fMG=_n('view')
_rz(z,fMG,'class',0,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,1,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,2,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(fMG,oPG)
if(_oz(z,3,e,s,gg)){oPG.wxVkey=1
var lSG=_n('view')
_rz(z,lSG,'class',4,e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,5,e,s,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,6,e,s,gg)){tUG.wxVkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
_(oPG,lSG)
}
else{oPG.wxVkey=2
var eVG=_v()
_(oPG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_v()
_(oZG,c2G)
if(_oz(z,9,xYG,oXG,gg)){c2G.wxVkey=1
var h3G=_v()
_(c2G,h3G)
if(_oz(z,10,xYG,oXG,gg)){h3G.wxVkey=1
}
h3G.wxXCkey=1
}
else{c2G.wxVkey=2
var o4G=_v()
_(c2G,o4G)
if(_oz(z,11,xYG,oXG,gg)){o4G.wxVkey=1
}
o4G.wxXCkey=1
}
c2G.wxXCkey=1
return oZG
}
eVG.wxXCkey=2
_2z(z,7,bWG,e,s,gg,eVG,'item','index','index')
}
var cQG=_v()
_(fMG,cQG)
if(_oz(z,12,e,s,gg)){cQG.wxVkey=1
var c5G=_v()
_(cQG,c5G)
if(_oz(z,13,e,s,gg)){c5G.wxVkey=1
}
else{c5G.wxVkey=2
var o6G=_v()
_(c5G,o6G)
if(_oz(z,14,e,s,gg)){o6G.wxVkey=1
}
var l7G=_v()
_(c5G,l7G)
if(_oz(z,15,e,s,gg)){l7G.wxVkey=1
}
o6G.wxXCkey=1
l7G.wxXCkey=1
}
c5G.wxXCkey=1
}
else{cQG.wxVkey=2
}
var oRG=_v()
_(fMG,oRG)
if(_oz(z,16,e,s,gg)){oRG.wxVkey=1
var a8G=_mz(z,'half-modal',['show',17,'title',1],[],e,s,gg)
_(oRG,a8G)
}
cNG.wxXCkey=1
hOG.wxXCkey=1
oPG.wxXCkey=1
cQG.wxXCkey=1
oRG.wxXCkey=1
oRG.wxXCkey=3
_(r,fMG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = [$gwx97_XC_35, './train/pages/free-order-sharing/components/operation-area/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = $gwx97_XC_35( './train/pages/free-order-sharing/components/operation-area/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/components/operation-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/components/operation-area/index.js";define("train/pages/free-order-sharing/components/operation-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../common/navigate"),n=require("../../constant"),r=e(require("../../eventTrack")),l=require("../../utils"),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({properties:{networkErrorMessage:{type:String,value:""},isInvitee:{type:Boolean,value:!0},currentInviteeNum:{type:Number,value:0},activityPayed:{type:Boolean,value:!1},giveLevelList:{type:Array,value:[]},inviteUserList:{type:Array,value:[]},currentTime:{type:Number,value:Date.now()},lotteryTime:{type:Number,value:0},freeAmount:{type:Number,value:0},welfareInfo:{type:Object,value:null},lotteryType:{type:Number,value:-1},inviteStatus:{type:Number,value:-1},countdownTime:{type:Object,value:{hh:"00",mm:"00",ss:"00"}},initiatorDrawMultiple:{type:Number,value:0},initiatorNextLevel:{type:Object,value:{}},topLevelDesc:{type:String,value:""},isAbleToShowCountdown:{type:Boolean,value:!0},subtitle:{type:String,value:""},formattedUserList:{type:Array,value:[]},initiatorInviteTag:{type:String,value:""}},data:{maxInviteeNum:n.MAX_INVITEE_NUM,isShowWelfareDescModal:!1,LOTTERY_TYPE:n.LOTTERY_TYPE,INVITE_STATUS:n.INVITE_STATUS,USER_AWARD_TYPE:n.USER_AWARD_TYPE,ACTIVITY_AWARD_TYPE:n.ACTIVITY_AWARD_TYPE},methods:{handleOpenAppFail:function(){(0,i.goToPageTrafficHomeIndex)()},handleHelpAgain:function(){r.default.onButtonClick("再次助力",(0,l.getTitle)(this.data),!0),this.triggerEvent("reload")},handleGoToBuyTicket:function(){r.default.onButtonClick("去订火车票，我也要抽免单",(0,l.getTitle)(this.data),this.data.isInvitee),this.handleOpenAppFail()},handleInviteeReceiveAward:function(){r.default.onButtonClick(this.data.inviteStatus===n.INVITE_STATUS.PROCESSING?"立即领取奖励":"领取我的专属奖励",(0,l.getTitle)(this.data),!0),this.triggerEvent("invitee-award")},handleSharePoster:function(){var e=this;return a(t().mark((function a(){var i,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.default.onButtonClick("生成海报炫耀一下",(0,l.getTitle)(e.data),!1),o.showLoading({mask:!0}),t.prev=2,t.next=5,new Promise((function(e,t){o.downloadFile({url:"https://p0.meituan.net/travelcube/f1023f6a203497dd9399e396ca494e98533730.jpg",success:e,fail:t})}));case 5:i=t.sent,n=i.tempFilePath,o.showShareImageMenu({path:n,success:console.log,fail:console.log}),o.hideLoading(),t.next=16;break;case 11:t.prev=11,t.t0=t.catch(2),console.log(t.t0),o.hideLoading(),o.showToast({title:"海报生成失败",icon:"none"});case 16:case"end":return t.stop()}}),a,null,[[2,11]])})))()},handleGoToBuyReturn:function(){r.default.onButtonClick("预定返程车票",(0,l.getTitle)(this.data),!1),this.handleOpenAppFail()},hideWelfareDescModal:function(){this.setData({isShowWelfareDescModal:!1})},showWelfareDescModal:function(){this.setData({isShowWelfareDescModal:!0})},handleShareButtonClick:function(){r.default.onButtonClick(this.data.activityPayed?"猛戳分享，提高免单率":"继续邀请好友助力",(0,l.getTitle)(this.data),!1)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/free-order-sharing/components/operation-area/index.js'});require("train/pages/free-order-sharing/components/operation-area/index.js");