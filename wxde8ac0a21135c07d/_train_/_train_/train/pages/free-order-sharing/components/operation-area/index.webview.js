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
Z([3,'free-order-seal'])
Z([3,'title'])
Z([[7],[3,'networkErrorMessage']])
Z([a,[[7],[3,'networkErrorMessage']]])
Z([[7],[3,'isInvitee']])
Z([[7],[3,'welfareInfo']])
Z([3,'已帮好友助力成功'])
Z([[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'PROCESSING']]])
Z([3,'助力成功，惊喜奖励等着您'])
Z([[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]])
Z([3,'本期奖池已锁定'])
Z([[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'MAX_HELP']]])
Z([3,'今日助力已达最大次数'])
Z([[2,'||'],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'COMPLETE']]],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'EXPIRED']]]])
Z([[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]])
Z([3,' 您的好友已享'])
Z([3,'color: rgba(221,50,57,1); margin: 0 6rpx;'])
Z([a,[3,'¥'],[[7],[3,'freeAmount']]])
Z([3,'的免单 '])
Z([[2,'||'],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'COUPON']]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'SPEED_UP_PACK']]]])
Z([[2,'>'],[[7],[3,'initiatorDrawMultiple']],[1,2]])
Z([3,' 您的好友获得了'])
Z(z[18])
Z([a,[[7],[3,'initiatorDrawMultiple']]])
Z([3,'倍免单率 '])
Z([3,' 您的好友获得了免单抽奖资格 '])
Z([3,' 您也可以赢取免单资格 '])
Z(z[11])
Z(z[12])
Z([[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]])
Z([[2,'>'],[[7],[3,'maxInviteeNum']],[[7],[3,'currentInviteeNum']]])
Z([[7],[3,'activityPayed']])
Z([3,' 再邀请 '])
Z([3,'red'])
Z([a,[[6],[[7],[3,'initiatorNextLevel']],[3,'deltaGiveUserNum']]])
Z([a,[3,' 人免单率翻'],[[6],[[7],[3,'initiatorNextLevel']],[3,'drawMultiple']],[3,'倍 ']])
Z([a,[3,' 再邀请'],z[36][1],[3,'人获得抽奖资格，免单率翻倍 ']])
Z(z[33])
Z([a,[3,' 真棒！当前免单中奖率已翻'],z[25][1],z[37][3]])
Z([3,' 真棒！已进入奖池，免单率翻倍～ '])
Z(z[16])
Z([3,'color: rgba(221,50,57,1)'])
Z([3,'恭喜您获得免单'])
Z([[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'COUPON']]])
Z(z[43])
Z([a,[3,'恭喜您获得'],[[6],[[7],[3,'welfareInfo']],[3,'awardName']]])
Z([[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'SPEED_UP_PACK']]])
Z(z[43])
Z([a,z[47][1],z[47][2]])
Z([3,'活动已过期'])
Z([[2,'!'],[[7],[3,'networkErrorMessage']]])
Z([3,'subtitle'])
Z([[7],[3,'isAbleToShowCountdown']])
Z([a,[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[1,'助力倒计时'],[1,'助力时间已过']]])
Z([a,[3,'time-countdown '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[1,''],[1,'end']]])
Z([3,'item'])
Z([a,[[6],[[7],[3,'countdownTime']],[3,'hh']]])
Z([3,'colon'])
Z([3,':'])
Z(z[57])
Z([a,[[6],[[7],[3,'countdownTime']],[3,'mm']]])
Z(z[59])
Z(z[60])
Z(z[57])
Z([a,[[6],[[7],[3,'countdownTime']],[3,'ss']]])
Z([a,[[7],[3,'subtitle']]])
Z(z[7])
Z([3,'reward'])
Z([3,'reward-left'])
Z([[2,'==='],[[6],[[7],[3,'welfareInfo']],[3,'userAwardTypeCode']],[[6],[[7],[3,'USER_AWARD_TYPE']],[3,'NEW_CUSTOMER']]])
Z([3,'reward-tag'])
Z([3,'新客专享'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'welfareInfo']],[3,'awardValue']]])
Z([a,[[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'isInvitee']],[[2,'==='],[[6],[[7],[3,'welfareInfo']],[3,'activityAwardTypeCode']],[[6],[[7],[3,'ACTIVITY_AWARD_TYPE']],[3,'COUPON']]]],[[2,'&&'],[[2,'!'],[[7],[3,'isInvitee']]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'COUPON']]]]],[1,'元'],[1,'个']]])
Z([3,'fos--reward-divider'])
Z([3,'reward-right'])
Z([3,'reward-info'])
Z([3,'reward-name'])
Z([a,z[47][2]])
Z([[6],[[7],[3,'welfareInfo']],[3,'expireTimeMD']])
Z([3,'reward-expiration'])
Z([a,[3,' 有效期至：'],[[6],[[7],[3,'welfareInfo']],[3,'expireTimeMD']],[3,' ']])
Z([3,'reward-complete'])
Z([3,'已完成'])
Z([3,'fos--user-list'])
Z([[7],[3,'formattedUserList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([3,'fos--user-list-item complete'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'__isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([3,'fos--user-list-item-tip'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z([3,'avatar'])
Z([a,[3,'background-image: url(\x27'],z[90],[3,'\x27)']])
Z([[6],[[7],[3,'item']],[3,'__isInvitee']])
Z([3,'check'])
Z([3,'initiator'])
Z([3,'发起者'])
Z([3,'nickname'])
Z([a,[[6],[[7],[3,'item']],[3,'nickname']]])
Z([3,'fos--user-list-item'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isInvitee']]],[[6],[[7],[3,'item']],[3,'levelDesc']]])
Z(z[93])
Z(z[94])
Z([a,z[95][1]])
Z(z[96])
Z(z[102])
Z([3,'待助力'])
Z(z[6])
Z(z[4])
Z([3,'handleHelpAgain'])
Z([3,'fos--mt-style-button'])
Z([3,'再次助力'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'welfareInfo']]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'MAX_HELP']]]])
Z([3,'handleInviteeReceiveAward'])
Z(z[115])
Z([a,z[84][3],[[2,'?:'],[[2,'==='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'PROCESSING']]],[1,'立即领取奖励'],[1,'领取我的专属奖励']],z[84][3]])
Z([[2,'||'],[[2,'||'],[[7],[3,'welfareInfo']],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[[2,'==='],[[7],[3,'lotteryType']],[[6],[[7],[3,'LOTTERY_TYPE']],[3,'FREE_ORDER']]]])
Z([3,'handleGoToBuyTicket'])
Z(z[115])
Z([3,'launchApp'])
Z([3,' 去订火车票，我也要抽免单 '])
Z(z[16])
Z([3,'handleSharePoster'])
Z(z[115])
Z([3,'生成海报炫耀一下'])
Z([3,'handleGoToBuyReturn'])
Z(z[115])
Z(z[124])
Z([3,'再订一张火车票'])
Z(z[21])
Z(z[130])
Z(z[115])
Z(z[124])
Z(z[133])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[7],[3,'currentInviteeNum']],[1,0]],[[2,'!=='],[[7],[3,'inviteStatus']],[[6],[[7],[3,'INVITE_STATUS']],[3,'LOCKING']]]],[[2,'>'],[[7],[3,'lotteryTime']],[[7],[3,'currentTime']]]])
Z([3,'handleShareButtonClick'])
Z([3,'fos--mt-style-button continue'])
Z([3,'share'])
Z([a,z[84][3],[[2,'?:'],[[7],[3,'activityPayed']],[1,'猛戳分享，提高免单率'],[1,'继续邀请好友助力']],z[84][3]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'welfareInfo']],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']]],[[6],[[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']],[3,'length']]])
Z([[7],[3,'isShowWelfareDescModal']])
Z([3,'使用规则'])
Z([3,'welfare-desc'])
Z([[6],[[7],[3,'welfareInfo']],[3,'couponRuleList']])
Z(z[89])
Z([3,'p'])
Z([a,[[7],[3,'item']]])
Z([3,'hideWelfareDescModal'])
Z(z[115])
Z([3,'我知道了'])
Z([3,'posterCanvas'])
Z(z[155])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_35=true;
var x=['./train/pages/free-order-sharing/components/operation-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_35_1()
var o0X=_n('view')
_rz(z,o0X,'class',0,e,s,gg)
var lAY=_v()
_(o0X,lAY)
if(_oz(z,1,e,s,gg)){lAY.wxVkey=1
var oFY=_n('view')
_rz(z,oFY,'class',2,e,s,gg)
_(lAY,oFY)
}
var xGY=_n('view')
_rz(z,xGY,'class',3,e,s,gg)
var oHY=_v()
_(xGY,oHY)
if(_oz(z,4,e,s,gg)){oHY.wxVkey=1
var fIY=_oz(z,5,e,s,gg)
_(oHY,fIY)
}
else if(_oz(z,6,e,s,gg)){oHY.wxVkey=2
var cJY=_v()
_(oHY,cJY)
if(_oz(z,7,e,s,gg)){cJY.wxVkey=1
var hKY=_oz(z,8,e,s,gg)
_(cJY,hKY)
}
else if(_oz(z,9,e,s,gg)){cJY.wxVkey=2
var oLY=_oz(z,10,e,s,gg)
_(cJY,oLY)
}
else if(_oz(z,11,e,s,gg)){cJY.wxVkey=3
var cMY=_oz(z,12,e,s,gg)
_(cJY,cMY)
}
else if(_oz(z,13,e,s,gg)){cJY.wxVkey=4
var oNY=_oz(z,14,e,s,gg)
_(cJY,oNY)
}
else if(_oz(z,15,e,s,gg)){cJY.wxVkey=5
var lOY=_v()
_(cJY,lOY)
if(_oz(z,16,e,s,gg)){lOY.wxVkey=1
var aPY=_oz(z,17,e,s,gg)
_(lOY,aPY)
var tQY=_n('text')
_rz(z,tQY,'style',18,e,s,gg)
var eRY=_oz(z,19,e,s,gg)
_(tQY,eRY)
_(lOY,tQY)
var bSY=_oz(z,20,e,s,gg)
_(lOY,bSY)
}
else if(_oz(z,21,e,s,gg)){lOY.wxVkey=2
var oTY=_v()
_(lOY,oTY)
if(_oz(z,22,e,s,gg)){oTY.wxVkey=1
var xUY=_oz(z,23,e,s,gg)
_(oTY,xUY)
var oVY=_n('text')
_rz(z,oVY,'style',24,e,s,gg)
var fWY=_oz(z,25,e,s,gg)
_(oVY,fWY)
_(oTY,oVY)
var cXY=_oz(z,26,e,s,gg)
_(oTY,cXY)
}
else{oTY.wxVkey=2
var hYY=_oz(z,27,e,s,gg)
_(oTY,hYY)
}
oTY.wxXCkey=1
}
else{lOY.wxVkey=3
var oZY=_oz(z,28,e,s,gg)
_(lOY,oZY)
}
lOY.wxXCkey=1
}
cJY.wxXCkey=1
}
else{oHY.wxVkey=3
var c1Y=_v()
_(oHY,c1Y)
if(_oz(z,29,e,s,gg)){c1Y.wxVkey=1
var o2Y=_oz(z,30,e,s,gg)
_(c1Y,o2Y)
}
else if(_oz(z,31,e,s,gg)){c1Y.wxVkey=2
var l3Y=_v()
_(c1Y,l3Y)
if(_oz(z,32,e,s,gg)){l3Y.wxVkey=1
var a4Y=_v()
_(l3Y,a4Y)
if(_oz(z,33,e,s,gg)){a4Y.wxVkey=1
var t5Y=_oz(z,34,e,s,gg)
_(a4Y,t5Y)
var e6Y=_n('text')
_rz(z,e6Y,'class',35,e,s,gg)
var b7Y=_oz(z,36,e,s,gg)
_(e6Y,b7Y)
_(a4Y,e6Y)
var o8Y=_oz(z,37,e,s,gg)
_(a4Y,o8Y)
}
else{a4Y.wxVkey=2
var x9Y=_oz(z,38,e,s,gg)
_(a4Y,x9Y)
}
a4Y.wxXCkey=1
}
else{l3Y.wxVkey=2
var o0Y=_v()
_(l3Y,o0Y)
if(_oz(z,39,e,s,gg)){o0Y.wxVkey=1
var fAZ=_oz(z,40,e,s,gg)
_(o0Y,fAZ)
}
else{o0Y.wxVkey=2
var cBZ=_oz(z,41,e,s,gg)
_(o0Y,cBZ)
}
o0Y.wxXCkey=1
}
l3Y.wxXCkey=1
}
else if(_oz(z,42,e,s,gg)){c1Y.wxVkey=3
var hCZ=_n('text')
_rz(z,hCZ,'style',43,e,s,gg)
var oDZ=_oz(z,44,e,s,gg)
_(hCZ,oDZ)
_(c1Y,hCZ)
}
else if(_oz(z,45,e,s,gg)){c1Y.wxVkey=4
var cEZ=_n('text')
_rz(z,cEZ,'style',46,e,s,gg)
var oFZ=_oz(z,47,e,s,gg)
_(cEZ,oFZ)
_(c1Y,cEZ)
}
else if(_oz(z,48,e,s,gg)){c1Y.wxVkey=5
var lGZ=_n('text')
_rz(z,lGZ,'style',49,e,s,gg)
var aHZ=_oz(z,50,e,s,gg)
_(lGZ,aHZ)
_(c1Y,lGZ)
}
else{c1Y.wxVkey=6
var tIZ=_n('text')
var eJZ=_oz(z,51,e,s,gg)
_(tIZ,eJZ)
_(c1Y,tIZ)
}
c1Y.wxXCkey=1
}
oHY.wxXCkey=1
_(o0X,xGY)
var aBY=_v()
_(o0X,aBY)
if(_oz(z,52,e,s,gg)){aBY.wxVkey=1
var bKZ=_n('view')
_rz(z,bKZ,'class',53,e,s,gg)
var oLZ=_v()
_(bKZ,oLZ)
if(_oz(z,54,e,s,gg)){oLZ.wxVkey=1
var xMZ=_n('text')
var oNZ=_oz(z,55,e,s,gg)
_(xMZ,oNZ)
_(oLZ,xMZ)
var fOZ=_n('view')
_rz(z,fOZ,'class',56,e,s,gg)
var cPZ=_n('view')
_rz(z,cPZ,'class',57,e,s,gg)
var hQZ=_oz(z,58,e,s,gg)
_(cPZ,hQZ)
_(fOZ,cPZ)
var oRZ=_n('text')
_rz(z,oRZ,'class',59,e,s,gg)
var cSZ=_oz(z,60,e,s,gg)
_(oRZ,cSZ)
_(fOZ,oRZ)
var oTZ=_n('view')
_rz(z,oTZ,'class',61,e,s,gg)
var lUZ=_oz(z,62,e,s,gg)
_(oTZ,lUZ)
_(fOZ,oTZ)
var aVZ=_n('text')
_rz(z,aVZ,'class',63,e,s,gg)
var tWZ=_oz(z,64,e,s,gg)
_(aVZ,tWZ)
_(fOZ,aVZ)
var eXZ=_n('view')
_rz(z,eXZ,'class',65,e,s,gg)
var bYZ=_oz(z,66,e,s,gg)
_(eXZ,bYZ)
_(fOZ,eXZ)
_(oLZ,fOZ)
}
else{oLZ.wxVkey=2
var oZZ=_oz(z,67,e,s,gg)
_(oLZ,oZZ)
}
oLZ.wxXCkey=1
_(aBY,bKZ)
}
var tCY=_v()
_(o0X,tCY)
if(_oz(z,68,e,s,gg)){tCY.wxVkey=1
var x1Z=_n('view')
_rz(z,x1Z,'class',69,e,s,gg)
var o2Z=_n('view')
_rz(z,o2Z,'class',70,e,s,gg)
var f3Z=_v()
_(o2Z,f3Z)
if(_oz(z,71,e,s,gg)){f3Z.wxVkey=1
var c4Z=_n('view')
_rz(z,c4Z,'class',72,e,s,gg)
var h5Z=_oz(z,73,e,s,gg)
_(c4Z,h5Z)
_(f3Z,c4Z)
}
var o6Z=_n('text')
_rz(z,o6Z,'class',74,e,s,gg)
var c7Z=_oz(z,75,e,s,gg)
_(o6Z,c7Z)
_(o2Z,o6Z)
var o8Z=_n('text')
var l9Z=_oz(z,76,e,s,gg)
_(o8Z,l9Z)
_(o2Z,o8Z)
f3Z.wxXCkey=1
_(x1Z,o2Z)
var a0Z=_n('view')
_rz(z,a0Z,'class',77,e,s,gg)
_(x1Z,a0Z)
var tA1=_n('view')
_rz(z,tA1,'class',78,e,s,gg)
var eB1=_n('view')
_rz(z,eB1,'class',79,e,s,gg)
var oD1=_n('view')
_rz(z,oD1,'class',80,e,s,gg)
var xE1=_oz(z,81,e,s,gg)
_(oD1,xE1)
_(eB1,oD1)
var bC1=_v()
_(eB1,bC1)
if(_oz(z,82,e,s,gg)){bC1.wxVkey=1
var oF1=_n('view')
_rz(z,oF1,'class',83,e,s,gg)
var fG1=_oz(z,84,e,s,gg)
_(oF1,fG1)
_(bC1,oF1)
}
bC1.wxXCkey=1
_(tA1,eB1)
var cH1=_n('view')
_rz(z,cH1,'class',85,e,s,gg)
var hI1=_oz(z,86,e,s,gg)
_(cH1,hI1)
_(tA1,cH1)
_(x1Z,tA1)
_(tCY,x1Z)
}
else{tCY.wxVkey=2
var oJ1=_n('view')
_rz(z,oJ1,'class',87,e,s,gg)
var cK1=_v()
_(oJ1,cK1)
var oL1=function(aN1,lM1,tO1,gg){
var bQ1=_v()
_(tO1,bQ1)
if(_oz(z,90,aN1,lM1,gg)){bQ1.wxVkey=1
var oR1=_n('view')
_rz(z,oR1,'class',91,aN1,lM1,gg)
var xS1=_v()
_(oR1,xS1)
if(_oz(z,92,aN1,lM1,gg)){xS1.wxVkey=1
var oT1=_n('view')
_rz(z,oT1,'class',93,aN1,lM1,gg)
var fU1=_n('view')
_rz(z,fU1,'class',94,aN1,lM1,gg)
var cV1=_oz(z,95,aN1,lM1,gg)
_(fU1,cV1)
_(oT1,fU1)
_(xS1,oT1)
}
var hW1=_mz(z,'view',['class',96,'style',1],[],aN1,lM1,gg)
var oX1=_v()
_(hW1,oX1)
if(_oz(z,98,aN1,lM1,gg)){oX1.wxVkey=1
var cY1=_n('view')
_rz(z,cY1,'class',99,aN1,lM1,gg)
_(oX1,cY1)
}
else{oX1.wxVkey=2
var oZ1=_n('view')
_rz(z,oZ1,'class',100,aN1,lM1,gg)
var l11=_oz(z,101,aN1,lM1,gg)
_(oZ1,l11)
_(oX1,oZ1)
}
oX1.wxXCkey=1
_(oR1,hW1)
var a21=_n('view')
_rz(z,a21,'class',102,aN1,lM1,gg)
var t31=_oz(z,103,aN1,lM1,gg)
_(a21,t31)
_(oR1,a21)
xS1.wxXCkey=1
_(bQ1,oR1)
}
else{bQ1.wxVkey=2
var e41=_n('view')
_rz(z,e41,'class',104,aN1,lM1,gg)
var b51=_v()
_(e41,b51)
if(_oz(z,105,aN1,lM1,gg)){b51.wxVkey=1
var o61=_n('view')
_rz(z,o61,'class',106,aN1,lM1,gg)
var x71=_n('view')
_rz(z,x71,'class',107,aN1,lM1,gg)
var o81=_oz(z,108,aN1,lM1,gg)
_(x71,o81)
_(o61,x71)
_(b51,o61)
}
var f91=_n('view')
_rz(z,f91,'class',109,aN1,lM1,gg)
_(e41,f91)
var c01=_n('view')
_rz(z,c01,'class',110,aN1,lM1,gg)
var hA2=_oz(z,111,aN1,lM1,gg)
_(c01,hA2)
_(e41,c01)
b51.wxXCkey=1
_(bQ1,e41)
}
bQ1.wxXCkey=1
return tO1
}
cK1.wxXCkey=2
_2z(z,88,oL1,e,s,gg,cK1,'item','index','index')
_(tCY,oJ1)
}
var eDY=_v()
_(o0X,eDY)
if(_oz(z,112,e,s,gg)){eDY.wxVkey=1
var oB2=_v()
_(eDY,oB2)
if(_oz(z,113,e,s,gg)){oB2.wxVkey=1
var cC2=_mz(z,'button',['bind:tap',114,'class',1],[],e,s,gg)
var oD2=_oz(z,116,e,s,gg)
_(cC2,oD2)
_(oB2,cC2)
}
else{oB2.wxVkey=2
var lE2=_v()
_(oB2,lE2)
if(_oz(z,117,e,s,gg)){lE2.wxVkey=1
var tG2=_mz(z,'button',['bind:tap',118,'class',1],[],e,s,gg)
var eH2=_oz(z,120,e,s,gg)
_(tG2,eH2)
_(lE2,tG2)
}
var aF2=_v()
_(oB2,aF2)
if(_oz(z,121,e,s,gg)){aF2.wxVkey=1
var bI2=_mz(z,'button',['bind:error',122,'class',1,'openType',2],[],e,s,gg)
var oJ2=_oz(z,125,e,s,gg)
_(bI2,oJ2)
_(aF2,bI2)
}
lE2.wxXCkey=1
aF2.wxXCkey=1
}
oB2.wxXCkey=1
}
else{eDY.wxVkey=2
var xK2=_v()
_(eDY,xK2)
if(_oz(z,126,e,s,gg)){xK2.wxVkey=1
var oL2=_mz(z,'button',['bind:tap',127,'class',1],[],e,s,gg)
var fM2=_oz(z,129,e,s,gg)
_(oL2,fM2)
_(xK2,oL2)
var cN2=_mz(z,'button',['bind:error',130,'class',1,'openType',2],[],e,s,gg)
var hO2=_oz(z,133,e,s,gg)
_(cN2,hO2)
_(xK2,cN2)
}
else if(_oz(z,134,e,s,gg)){xK2.wxVkey=2
var oP2=_mz(z,'button',['bind:error',135,'class',1,'openType',2],[],e,s,gg)
var cQ2=_oz(z,138,e,s,gg)
_(oP2,cQ2)
_(xK2,oP2)
}
else if(_oz(z,139,e,s,gg)){xK2.wxVkey=3
var oR2=_mz(z,'button',['bind:tap',140,'class',1,'openType',2],[],e,s,gg)
var lS2=_oz(z,143,e,s,gg)
_(oR2,lS2)
_(xK2,oR2)
}
xK2.wxXCkey=1
}
var bEY=_v()
_(o0X,bEY)
if(_oz(z,144,e,s,gg)){bEY.wxVkey=1
var aT2=_mz(z,'half-modal',['show',145,'title',1],[],e,s,gg)
var tU2=_n('view')
_rz(z,tU2,'class',147,e,s,gg)
var eV2=_v()
_(tU2,eV2)
var bW2=function(xY2,oX2,oZ2,gg){
var c22=_n('view')
_rz(z,c22,'class',150,xY2,oX2,gg)
var h32=_oz(z,151,xY2,oX2,gg)
_(c22,h32)
_(oZ2,c22)
return oZ2
}
eV2.wxXCkey=2
_2z(z,148,bW2,e,s,gg,eV2,'item','index','index')
_(aT2,tU2)
var o42=_mz(z,'button',['bindtap',152,'class',1],[],e,s,gg)
var c52=_oz(z,154,e,s,gg)
_(o42,c52)
_(aT2,o42)
_(bEY,aT2)
}
var o62=_mz(z,'canvas',['hidden',-1,'canvasId',155,'id',1,'type',2],[],e,s,gg)
_(o0X,o62)
lAY.wxXCkey=1
aBY.wxXCkey=1
tCY.wxXCkey=1
eDY.wxXCkey=1
bEY.wxXCkey=1
bEY.wxXCkey=3
_(r,o0X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_35";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = [$gwx97_XC_35, './train/pages/free-order-sharing/components/operation-area/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxml'] = $gwx97_XC_35( './train/pages/free-order-sharing/components/operation-area/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/free-order-sharing/components/operation-area/index.wxss'] = setCssToHead([".",[1],"container{background:#fff;border-radius:",[0,26],";box-sizing:border-box;padding:",[0,36]," 0;position:relative;text-align:center;width:100%}\n.",[1],"has-invitee.",[1],"container{margin-top:",[0,-162],"}\n.",[1],"title{color:rgba(0,0,0,.84);font-size:",[0,36],";font-weight:600;line-height:",[0,50],"}\n.",[1],"subtitle{align-items:center;color:rgba(0,0,0,.72);display:flex;font-size:",[0,30],";justify-content:center;line-height:",[0,42],";margin-top:",[0,6],";min-height:",[0,42],"}\n.",[1],"time-countdown{align-items:center;display:inline-flex;height:",[0,42],";margin-left:",[0,24],"}\n.",[1],"time-countdown \x3e .",[1],"item{background:rgba(245,76,73,.12);border-radius:",[0,6],";color:#dd3239;display:inline-block;font-size:",[0,24],";font-weight:700;height:",[0,32],";line-height:",[0,32],";text-align:center;width:",[0,42],"}\n.",[1],"time-countdown \x3e .",[1],"colon{color:rgba(245,76,73,.12)}\n.",[1],"time-countdown.",[1],"end \x3e .",[1],"item{background:rgba(0,0,0,.42);color:hsla(0,0%,100%,.84)}\n.",[1],"time-countdown.",[1],"end \x3e .",[1],"colon{color:rgba(0,0,0,.42)}\n.",[1],"free-order-seal{background:url(\x22https://p0.meituan.net/travelcube/920fef51d67db389a5db9b882116fd5419766.png\x22) no-repeat;background-size:100%;height:",[0,162],";position:absolute;right:",[0,2],";top:",[0,2],";width:",[0,162],"}\n.",[1],"fos--user-list{display:flex;justify-content:center;margin:",[0,60]," 0}\n.",[1],"fos--user-list-item{position:relative;width:",[0,84],"}\n.",[1],"fos--user-list-item:not(:last-child){margin-right:",[0,50],"}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar{background:url(\x22https://p0.meituan.net/travelcube/31b7dc4a5c9d0fb68e533a2cd91e5fac6169.png\x22) no-repeat;background-size:100%;border-radius:50%;height:",[0,84],";position:relative;width:",[0,84],";z-index:3}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"avatar{box-shadow:inset 0 0 0 ",[0,6]," #f54c49}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar \x3e .",[1],"check{background:url(\x22https://p0.meituan.net/travelcube/cf23172b5f21c952b7dbf6cc6460cef91283.png\x22) no-repeat;background-size:100%;border-radius:50%;bottom:",[0,-4],";height:",[0,28],";position:absolute;right:0;width:",[0,28],"}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar \x3e .",[1],"initiator{background-image:linear-gradient(-45deg,#ffe85f,#ffd100);box-shadow:0 0 0 ",[0,2]," #fff;top:",[0,60],";white-space:nowrap}\n.",[1],"fos--user-list-item \x3e .",[1],"avatar \x3e .",[1],"initiator,.",[1],"fos--user-list-item-tip{border-radius:",[0,14],";font-size:",[0,20],";line-height:",[0,28],";padding:0 ",[0,12],";position:absolute}\n.",[1],"fos--user-list-item-tip{background:#888;bottom:100%;color:#fff;left:50%;max-width:7em;transform:translate3d(-50%,",[0,-8],",0)}\n.",[1],"fos--user-list-item-tip \x3e .",[1],"text{max-width:7em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"fos--user-list-item-tip::before{border:",[0,4]," solid transparent;border-top-color:#888;content:\x22\x22;left:50%;position:absolute;top:100%;transform:translate3d(-50%,0,0)}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"fos--user-list-item-tip{background:linear-gradient(45deg,#f54c49,#ff8481)}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"fos--user-list-item-tip::before{border-top-color:#f54c49}\n.",[1],"fos--user-list-item + .",[1],"fos--user-list-item::before{background-color:#f5f5f7;content:\x22\x22;height:",[0,12],";margin-right:",[0,-1],";margin-top:",[0,-6],";position:absolute;right:100%;top:",[0,42],";width:",[0,52],"}\n.",[1],"fos--user-list-item.",[1],"complete + .",[1],"fos--user-list-item.",[1],"complete::before{background:url(\x22https://p0.meituan.net/travelcube/04a7764f35617ccb5b158154153880782088.png\x22) no-repeat;background-position:",[0,-20]," 0;background-size:cover;content:\x22\x22;height:",[0,12],";margin-right:",[0,-5],";margin-top:",[0,-6],";position:absolute;right:100%;top:",[0,42],";width:",[0,60],"}\n.",[1],"fos--user-list-item.",[1],"complete + .",[1],"fos--user-list-item::before{background-image:linear-gradient(270deg,#f5f5f7,#f54c49 94%)}\n.",[1],"fos--user-list-item.",[1],"complete::after{background:#f54c49;border:",[0,2]," solid #fff}\n.",[1],"fos--user-list-item \x3e .",[1],"nickname{color:rgba(0,0,0,.42);font-size:",[0,20],";line-height:",[0,28],";margin-top:",[0,10],";max-width:",[0,100],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"fos--user-list-item.",[1],"complete \x3e .",[1],"nickname{color:rgba(0,0,0,.72)}\n.",[1],"reward{align-items:stretch;background:#fff6ed;border-radius:",[0,12],";display:flex;height:",[0,162],";margin:",[0,24]," ",[0,30]," ",[0,42],"}\n.",[1],"reward-tag{background:#ffddc1;border-radius:",[0,12]," 0;color:#a23c01;font-size:",[0,20],";left:0;line-height:",[0,32],";padding:0 ",[0,12],";position:absolute;top:0}\n.",[1],"reward-left{box-sizing:border-box;color:#e75400;font-size:",[0,22],";font-weight:600;line-height:",[0,30],";min-width:",[0,166],";padding-top:",[0,42],";position:relative}\n.",[1],"reward-left \x3e .",[1],"num{font-size:",[0,60],";font-weight:700;line-height:",[0,84],"}\n.",[1],"fos--reward-divider{border-right:1px dashed #ffc290;position:relative;transform:scaleX(.5)}\n.",[1],"fos--reward-divider::after,.",[1],"fos--reward-divider::before{background-color:#fff;border-radius:50%;content:\x22\x22;height:",[0,20],";left:",[0,-20],";position:absolute;width:",[0,40],"}\n.",[1],"fos--reward-divider::before{top:",[0,-10],"}\n.",[1],"fos--reward-divider::after{bottom:",[0,-10],"}\n.",[1],"reward-right{align-items:center;display:flex;flex:1;padding:0 ",[0,30]," 0 ",[0,24],";text-align:left}\n.",[1],"reward-info{flex:1}\n.",[1],"reward-complete{color:#e4610b;font-size:",[0,26],";line-height:",[0,37],";padding-right:",[0,24],"}\n.",[1],"reward-name{color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:500;line-height:",[0,42],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"reward-expiration{align-items:center;color:rgba(0,0,0,.42);display:flex;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"reward-desc-icon{background:url(\x22https://p0.meituan.net/travelcube/39d4716b17a53a84ca531441dddf7ac71331.png\x22) no-repeat;background-size:100%;display:inline-block;height:",[0,24],";margin-left:",[0,12],";width:",[0,24],"}\n.",[1],"fos--mt-style-button{background:#ffd100;border-radius:",[0,100],";color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:600;height:",[0,90],";line-height:",[0,90],";margin-bottom:",[0,12],";overflow:visible;width:",[0,642],"}\n.",[1],"fos--mt-style-button:nth-of-type(2){background:rgba(0,0,0,.06)!important;margin-bottom:0}\n.",[1],"fos--mt-style-button::after{display:none}\n.",[1],"fos--mt-style-button.",[1],"continue{animation:fosInviteButtonBreathe .45s linear infinite alternate-reverse}\n@keyframes fosInviteButtonBreathe{0%{transform:scale(.95)}\n100%{transform:scale(1)}\n}.",[1],"fos--mt-style-button-tag{background:#f54c49;border-radius:",[0,18]," ",[0,18]," ",[0,18]," 0;color:#fff;font-size:",[0,20],";font-weight:400;height:",[0,36],";left:50%;line-height:",[0,36],";margin-left:",[0,-4],";padding:0 ",[0,12],";position:absolute;top:",[0,-24],"}\n.",[1],"welfare-desc{color:rgba(0,0,0,.84);font-size:",[0,32],";line-height:",[0,45],";padding:",[0,42]," ",[0,36]," ",[0,78],";text-align:left}\n.",[1],"welfare-desc \x3e .",[1],"p + .",[1],"p{margin-top:",[0,6],"}\n",],undefined,{path:"./train/pages/free-order-sharing/components/operation-area/index.wxss"});
}