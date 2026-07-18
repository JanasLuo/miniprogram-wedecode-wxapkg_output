$gwx37_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_19 || [];
function gz$gwx37_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'wrap'])
Z([[7],[3,'missionsTask']])
Z([3,'clearMissionsTask'])
Z([3,'countdown'])
Z([[6],[[7],[3,'missionsTask']],[3,'expireTime']])
Z([[4],[[5],[[5],[[5],[[5],[1,'天']],[1,':']],[1,':']],[1,'']]])
Z([3,'closeRuleClick'])
Z([3,'showRuleClick'])
Z([[7],[3,'ruleList']])
Z([3,'frdcirShareClick'])
Z([3,'showQrPop'])
Z([3,'clickShare'])
Z([3,'b_mobaidanche_INVITE_BUTTON_mc'])
Z([[7],[3,'isLoginSuccess']])
Z([[7],[3,'isMMP']])
Z([[7],[3,'recommendSwitch']])
Z([[7],[3,'userType']])
Z([[7],[3,'recommendFriendsList']])
Z([[7],[3,'allowRecommend']])
Z([3,'goInviteClick'])
Z([3,'manageClick'])
Z([3,'openPermissionClick'])
Z([3,'timeoutClick'])
Z([[7],[3,'recommendSuccess']])
Z(z[16])
Z([[7],[3,'isOpenPermissionDialogShow']])
Z([3,'624'])
Z([3,'InviteButtonTap'])
Z([[7],[3,'openPermissioinData']])
Z([1,false])
Z([[7],[3,'isSeeSourceDialogShow']])
Z(z[27])
Z(z[28])
Z([[7],[3,'seeSourceData']])
Z(z[30])
Z([[7],[3,'isCopiedDialogShow']])
Z(z[28])
Z([3,'InviteCloseTap'])
Z([3,'popup'])
Z([[7],[3,'copiedDialogData']])
Z(z[30])
Z([[7],[3,'isManageDialogShow']])
Z([3,'#F5F6F7'])
Z(z[27])
Z(z[28])
Z([[7],[3,'manageData']])
Z(z[30])
Z([[8],'stepList',[[7],[3,'stepList']]])
Z([3,'invite-step'])
Z([[6],[[7],[3,'invitedUsers']],[3,'length']])
Z([3,'invite-wrapper common-box'])
Z(z[50])
Z([3,'invite-box'])
Z([[6],[[7],[3,'homeInfo']],[3,'notGainedDays']])
Z([[7],[3,'invitedUsers']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'userStatus']],[1,0]])
Z([3,'timeDownCbk'])
Z([3,'invite-countdown'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'expireTime']])
Z(z[6])
Z([[7],[3,'showDetailListPop']])
Z([3,'detailListPopClose'])
Z([3,'detail-list-box'])
Z([3,'true'])
Z([[7],[3,'mxShowQrPop']])
Z([3,'qrPopClose'])
Z([[7],[3,'mxQrcodeImageUrl']])
Z([3,'pop-scanqr-img'])
Z([3,'widthFix'])
Z(z[69])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_19=true;
var x=['./mobikeDynamic/subPackages/activity/pages/invite/index.wxml','../../template/invite_step.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_19_1()
var t1O=e_[x[0]].i
_ai(t1O,x[1],e_,x[0],1,1)
var e2O=_v()
_(r,e2O)
if(_oz(z,0,e,s,gg)){e2O.wxVkey=1
var b3O=_n('view')
_rz(z,b3O,'class',1,e,s,gg)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,2,e,s,gg)){o4O.wxVkey=1
var oBP=_mz(z,'count-down',['bind:timeEndCbk',3,'class',1,'endTime',2,'timeSeparator',3],[],e,s,gg)
_(o4O,oBP)
}
var lCP=_mz(z,'invite-rule',['bind:closeRuleClick',7,'bind:showRuleClick',1,'ruleList',2],[],e,s,gg)
_(b3O,lCP)
var aDP=_mz(z,'invite-buttons',['bind:frdcirShareClick',10,'bind:qrClick',1,'bind:share',2,'data-track-bid',3,'isLoginSuccess',4,'isMMP',5,'recommendSwitch',6,'userType',7],[],e,s,gg)
_(b3O,aDP)
var tEP=_mz(z,'recommend',['actionList',18,'allowRecommend',1,'bind:goInviteTap',2,'bind:manageTap',3,'bind:openTap',4,'bind:timeoutTap',5,'recommendSuccess',6,'recommendSwitch',7],[],e,s,gg)
_(b3O,tEP)
var x5O=_v()
_(b3O,x5O)
if(_oz(z,26,e,s,gg)){x5O.wxVkey=1
var eFP=_mz(z,'mask-pop',['bgWidth',27,'bind:buttonTap',1,'popupData',2,'showClose',3],[],e,s,gg)
_(x5O,eFP)
}
var o6O=_v()
_(b3O,o6O)
if(_oz(z,31,e,s,gg)){o6O.wxVkey=1
var bGP=_mz(z,'mask-pop',['bgWidth',32,'bind:buttonTap',1,'popupData',2,'showClose',3],[],e,s,gg)
_(o6O,bGP)
}
var f7O=_v()
_(b3O,f7O)
if(_oz(z,36,e,s,gg)){f7O.wxVkey=1
var oHP=_mz(z,'mask-pop',['bind:buttonTap',37,'bind:closeTap',1,'mode',2,'popupData',3,'showClose',4],[],e,s,gg)
_(f7O,oHP)
}
var c8O=_v()
_(b3O,c8O)
if(_oz(z,42,e,s,gg)){c8O.wxVkey=1
var xIP=_mz(z,'mask-pop',['bgColor',43,'bgWidth',1,'bind:buttonTap',2,'popupData',3,'showClose',4],[],e,s,gg)
_(c8O,xIP)
}
var oJP=_v()
_(b3O,oJP)
var fKP=_oz(z,49,e,s,gg)
var cLP=_gd(x[0],fKP,e_,d_)
if(cLP){
var hMP=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
oJP.wxXCkey=3
cLP(hMP,hMP,oJP,gg)
gg.f=cur_globalf
}
else _w(fKP,x[0],1,3568)
var h9O=_v()
_(b3O,h9O)
if(_oz(z,50,e,s,gg)){h9O.wxVkey=1
var oNP=_n('view')
_rz(z,oNP,'class',51,e,s,gg)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,52,e,s,gg)){cOP.wxVkey=1
var oPP=_n('view')
_rz(z,oPP,'class',53,e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,54,e,s,gg)){lQP.wxVkey=1
}
var aRP=_v()
_(oPP,aRP)
var tSP=function(bUP,eTP,oVP,gg){
var oXP=_v()
_(oVP,oXP)
if(_oz(z,57,bUP,eTP,gg)){oXP.wxVkey=1
var fYP=_mz(z,'count-down',['bind:timeEndCbk',58,'class',1,'data-idx',2,'endTime',3,'timeSeparator',4],[],bUP,eTP,gg)
_(oXP,fYP)
}
oXP.wxXCkey=1
oXP.wxXCkey=3
return oVP
}
aRP.wxXCkey=4
_2z(z,55,tSP,e,s,gg,aRP,'item','index','index')
lQP.wxXCkey=1
_(cOP,oPP)
}
else{cOP.wxVkey=2
}
cOP.wxXCkey=1
cOP.wxXCkey=3
_(h9O,oNP)
}
var o0O=_v()
_(b3O,o0O)
if(_oz(z,63,e,s,gg)){o0O.wxVkey=1
var cZP=_n('mask-pop')
_rz(z,cZP,'bind:close',64,e,s,gg)
var h1P=_mz(z,'scroll-view',['class',65,'scrollY',1],[],e,s,gg)
_(cZP,h1P)
_(o0O,cZP)
}
var cAP=_v()
_(b3O,cAP)
if(_oz(z,67,e,s,gg)){cAP.wxVkey=1
var o2P=_n('mask-pop')
_rz(z,o2P,'bind:close',68,e,s,gg)
var c3P=_v()
_(o2P,c3P)
if(_oz(z,69,e,s,gg)){c3P.wxVkey=1
var o4P=_mz(z,'image',['class',70,'mode',1,'src',2],[],e,s,gg)
_(c3P,o4P)
}
c3P.wxXCkey=1
c3P.wxXCkey=3
_(cAP,o2P)
}
o4O.wxXCkey=1
o4O.wxXCkey=3
x5O.wxXCkey=1
x5O.wxXCkey=3
o6O.wxXCkey=1
o6O.wxXCkey=3
f7O.wxXCkey=1
f7O.wxXCkey=3
c8O.wxXCkey=1
c8O.wxXCkey=3
h9O.wxXCkey=1
h9O.wxXCkey=3
o0O.wxXCkey=1
o0O.wxXCkey=3
cAP.wxXCkey=1
cAP.wxXCkey=3
_(e2O,b3O)
}
e2O.wxXCkey=1
e2O.wxXCkey=3
t1O.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/activity/pages/invite/index.wxml'] = [$gwx37_XC_19, './mobikeDynamic/subPackages/activity/pages/invite/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/activity/pages/invite/index.wxml'] = $gwx37_XC_19( './mobikeDynamic/subPackages/activity/pages/invite/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/activity/pages/invite/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/activity/pages/invite/index.js";define("mobikeDynamic/subPackages/activity/pages/invite/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i,e,t=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=(require("../../../../../npm/@mtfe/mt-weapp-monitor/lib/index.js").default.getInstance().page,require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx),s=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").getApp,n=require("../../../../utils/main"),o=require("../../../../libs/main"),r=require("../../services/activity");require("../../../../app"),i=s(),e="undefined"==typeof DYNAMIC?"normal":DYNAMIC,(0,n.MPage)({mixins:[require("../../mixins/invite.js")],data:{isALI:!1,inviteStatusText:["任务未完成","已完成","任务已过期"],freeDays:0,invitedUsers:[],missionsTask:null,freeDaysDetail:[],showDetailListPop:!1,recommendSwitch:!1,allowRecommend:!1,allowExposed:!1},queryData:{},onLoad:function(e){var t=this,a=e.dynamicStartTime,s=void 0===a?0:a;s&&o.metrics.addPoint({key:"package_dowload_time",step:"end",duration:Date.now()-s}),this.data.isMMP&&(this.queryData=e||{}),this.inviteRule(),i._getUserInfo.then((function(){t.setData({isLoginSuccess:!0,isShow:!0}),t.initPage()})).catch((function(){t.setData({isShow:!0,userType:-1,isLoginSuccess:!1}),t._goLogin()}))},onShareAppMessage:function(i){return"menu"===i.from&&this._inviteTrack("MC","b_mobaidanche_Y_share_mc"),this._initShare()},initPage:function(){var i=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=(t||{}).title,o=void 0===s?"":s;o&&a.showLoading({title:o,mask:!0}),(0,r.bikeInvitationIndex)().then((function(t){var a,s,o=t&&t.data||{},r=o.activityPageUserType,c=o.missions,d=void 0===c?[]:c,m=o.invitedUsers,h=void 0===m?[]:m,u=o.miniProgramTemplates,l=void 0===u?[]:u,v=o.freeDays,_=void 0===v?0:v,f=o.iuuid,p=void 0===f?"":f,T=o.recommendUserVO,g=T||{},b=g.allowRecommend,k=void 0!==b&&b,y=g.allowExposed,D=void 0===y||y,w=g.recommendSuccess,M=g.recommendFriendsList,S=void 0===M?[]:M,x=r;i.setData({homeInfo:o,iuuid:p,userType:x,freeDays:_||0,invitedUsers:h||[],miniProgramTemplates:l||[],missionsTask:d&&d[0]||null,recommendSwitch:T,checked0:D,checked1:k,allowRecommend:k,allowExposed:D,recommendSuccess:void 0===w||w,recommendFriendsList:S}),-1===[0,1].indexOf(x)&&i.showToast(t.message),i.data.missionsTask&&i._inviteTrack("MV","b_mobaidanche_ceabjbtx_mv"),T&&(a=S&&S.length,s=k?a>0?1:0===a?2:"":0,i._inviteTrack("MV","b_mobaidanche_l6k5rxlq_mv",{status:s})),(0,n.owlCustomReport)("bike_activity_invite",{type:e,step:"init"})})).catch((function(e){i.setData({userType:-1}),i.showToast(e.message)})).finally((function(){o&&a.hideLoading(),n.lx.pageView("c_mobaidanche_USER_MOVE_ACTIVITY_MAINPAGE")}))},clearMissionsTask:function(){this.setData({missionsTask:null})},timeDownCbk:function(i){var e=(i&&i.currentTarget.dataset||{}).idx,t=this.data.invitedUsers;t[e].userStatus=2,this.setData({invitedUsers:t})},getDetailList:(0,n.throttle)((function(){var i=this;this._inviteTrack("MC","b_mobaidanche_y1xqelel_mc"),(0,r.bikeInvitationDetail)().then((function(e){var t=e.data||[];t&&t.length>0&&(t.forEach((function(i){var e=i.obtainCardTime;e=+e||e.toString().replace(/-/g,"/"),i.obtainCardTime=(0,n.dateFormat)(e,"yyyy.mm.dd")})),i.setData({freeDaysDetail:t,showDetailListPop:!0}),i._inviteTrack("MV","b_mobaidanche_ydc1tzdm_mv"))})).catch((function(e){i.showToast(e.message)}))}),800),remindUser:(0,n.throttle)((function(i){var e,t,a,s=this;this._inviteTrack("MC","b_mobaidanche_REMIND_BUTTON_mc"),t=(e=i&&i.currentTarget.dataset||{}).userKey,a=e.idx,t&&(0,r.bikeInvitationRemind)({invitationKey:t}).then((function(){var i=s.data.invitedUsers;i[a].hasNotify=!0,s.setData({invitedUsers:i}),s.showToast("提醒发送成功")})).catch((function(){s.showToast("网络异常，请稍后再试")}))}),800),detailListPopClose:function(){this._inviteTrack("MC","b_mobaidanche_m4s5vr22_mc"),this.setData({showDetailListPop:!1})},goRide:function(){this._inviteTrack("MC","b_mobaidanche_ceabjbtx_mc"),this._goRide()},frdcirShareClick:function(){this._frdcirShareClick()},showRuleClick:function(){this.setData({isMaskShow:!0})},closeRuleClick:function(){this.setData({isMaskShow:!1})}},t);
},{isPage:true,isComponent:true,currentFile:'mobikeDynamic/subPackages/activity/pages/invite/index.js'});require("mobikeDynamic/subPackages/activity/pages/invite/index.js");