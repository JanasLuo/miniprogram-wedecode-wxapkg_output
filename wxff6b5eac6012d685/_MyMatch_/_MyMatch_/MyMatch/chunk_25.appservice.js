$gwx6_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_18 || [];
function gz$gwx6_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'score_box'])
Z([3,'floor'])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,'1']])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,'2']])
Z([1,false])
Z([3,'clubs-top'])
Z([[2,'=='],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']],[1,1]])
Z([[6],[[7],[3,'statisticsSelfData']],[3,'firstServe']])
Z([[2,'=='],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']],[1,2]])
Z(z[8])
Z([3,'catch-bottom'])
Z([3,'display:flex;background-color:#00bcd4;height:100rpx;'])
Z([3,'width:300rpx;text-align:center;'])
Z([[2,'=='],[[7],[3,'statisticsSelf']],[1,1]])
Z([[2,'=='],[[7],[3,'statisticsSelf']],[1,2]])
Z(z[8])
Z([3,'display:flex;'])
Z([3,'width:350rpx;background-color:greenyellow;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;'])
Z([[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]])
Z(z[19])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'statisticsSelfData']],[3,'firstServe']]],[[2,'!'],[[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]]]])
Z([3,'width:350rpx;background-color:orange;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'statisticsSelfData']],[3,'firstServe']]],[[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]]])
Z([[2,'!'],[[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]]])
Z(z[24])
Z([3,'position:absolute;bottom:0rpx;display:flex;height:100rpx;z-index:999;'])
Z(z[5])
Z([[2,'!'],[[7],[3,'uploadStatus']]])
Z([[7],[3,'showRollback']])
Z(z[2])
Z([a,[3,'height:'],[[2,'?:'],[[7],[3,'expand']],[[2,'-'],[[7],[3,'windowHeight']],[1,100]],[[2,'-'],[[7],[3,'windowHeight']],[1,390]]],[3,'px;position:absolute;top:'],[[2,'?:'],[[7],[3,'expand']],[1,200],[1,760]],[3,'rpx;background-color:#ffffff;']])
Z([[2,'==='],[[7],[3,'type']],[1,'统计']])
Z([[2,'==='],[[7],[3,'type']],[1,'记录']])
Z([3,'trIdx'])
Z([3,'item'])
Z([[7],[3,'scoreLog']])
Z([3,'key3'])
Z([a,[3,'td '],[[2,'?:'],[[2,'=='],[[2,'%'],[[7],[3,'trIdx']],[1,2]],[1,0]],[1,'td1'],[1,'td2']],[3,' ']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'resultServeSide']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'resultServeSide']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_18=true;
var x=['./MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_18_1()
var hOG=_n('view')
_rz(z,hOG,'class',0,e,s,gg)
var oPG=_n('view')
_rz(z,oPG,'class',1,e,s,gg)
var oRG=_n('view')
_rz(z,oRG,'class',2,e,s,gg)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,3,e,s,gg)){lSG.wxVkey=1
}
var aTG=_v()
_(oRG,aTG)
if(_oz(z,4,e,s,gg)){aTG.wxVkey=1
}
lSG.wxXCkey=1
aTG.wxXCkey=1
_(oPG,oRG)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,5,e,s,gg)){cQG.wxVkey=1
}
cQG.wxXCkey=1
_(hOG,oPG)
var tUG=_n('view')
_rz(z,tUG,'class',6,e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,7,e,s,gg)){eVG.wxVkey=1
var oXG=_v()
_(eVG,oXG)
if(_oz(z,8,e,s,gg)){oXG.wxVkey=1
}
oXG.wxXCkey=1
}
var bWG=_v()
_(tUG,bWG)
if(_oz(z,9,e,s,gg)){bWG.wxVkey=1
var xYG=_v()
_(bWG,xYG)
if(_oz(z,10,e,s,gg)){xYG.wxVkey=1
}
xYG.wxXCkey=1
}
eVG.wxXCkey=1
bWG.wxXCkey=1
_(hOG,tUG)
var oZG=_n('view')
_rz(z,oZG,'class',11,e,s,gg)
var f1G=_n('view')
_rz(z,f1G,'style',12,e,s,gg)
var h3G=_n('view')
_rz(z,h3G,'style',13,e,s,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,14,e,s,gg)){o4G.wxVkey=1
}
var c5G=_v()
_(h3G,c5G)
if(_oz(z,15,e,s,gg)){c5G.wxVkey=1
}
o4G.wxXCkey=1
c5G.wxXCkey=1
_(f1G,h3G)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,16,e,s,gg)){c2G.wxVkey=1
}
c2G.wxXCkey=1
_(oZG,f1G)
var o6G=_n('view')
_rz(z,o6G,'style',17,e,s,gg)
var l7G=_n('view')
_rz(z,l7G,'style',18,e,s,gg)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,19,e,s,gg)){a8G.wxVkey=1
}
var t9G=_v()
_(l7G,t9G)
if(_oz(z,20,e,s,gg)){t9G.wxVkey=1
}
var e0G=_v()
_(l7G,e0G)
if(_oz(z,21,e,s,gg)){e0G.wxVkey=1
}
a8G.wxXCkey=1
t9G.wxXCkey=1
e0G.wxXCkey=1
_(o6G,l7G)
var bAH=_n('view')
_rz(z,bAH,'style',22,e,s,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,23,e,s,gg)){oBH.wxVkey=1
}
var xCH=_v()
_(bAH,xCH)
if(_oz(z,24,e,s,gg)){xCH.wxVkey=1
}
var oDH=_v()
_(bAH,oDH)
if(_oz(z,25,e,s,gg)){oDH.wxVkey=1
}
oBH.wxXCkey=1
xCH.wxXCkey=1
oDH.wxXCkey=1
_(o6G,bAH)
_(oZG,o6G)
var fEH=_n('view')
_rz(z,fEH,'style',26,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,27,e,s,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,28,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,29,e,s,gg)){oHH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
oHH.wxXCkey=1
_(oZG,fEH)
_(hOG,oZG)
var cIH=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,32,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,33,e,s,gg)){lKH.wxVkey=1
var aLH=_v()
_(lKH,aLH)
var tMH=function(bOH,eNH,oPH,gg){
var oRH=_n('view')
_rz(z,oRH,'class',38,bOH,eNH,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,39,bOH,eNH,gg)){fSH.wxVkey=1
}
var cTH=_v()
_(oRH,cTH)
if(_oz(z,40,bOH,eNH,gg)){cTH.wxVkey=1
}
fSH.wxXCkey=1
cTH.wxXCkey=1
_(oPH,oRH)
return oPH
}
aLH.wxXCkey=2
_2z(z,36,tMH,e,s,gg,aLH,'item','trIdx','key3')
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(hOG,cIH)
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'] = [$gwx6_XC_18, './MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'];else __wxAppCode__['MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'] = $gwx6_XC_18( './MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml' );
	;__wxRoute = "MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js";define("MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util"),a=function(t){return t||0},s=function(t){var e=t.data.statisticsSelfLog;wx.setStorageSync("statisticsSelfLog_"+t.data.id,e)},i=function(t,e,a){var s=e.currentSet;s==e.matchSets.length?e.winMatchFlag=!0:(e.currentSet=s+1,e.winSetFlag=!0)},n=function(t,e,a){console.log("winGame"),console.log(e);var s=e.matchSets[e.currentSet-1];console.log("statisticsSelfData.currentSet = "+e.currentSet);var n=1==a?s.setPoint1:s.setPoint2;n=Number(n||0)+1,1==a?s.setPoint1=n:s.setPoint2=n;var r=1==a?s.setPoint2:s.setPoint1;e.tiebreakFlag?(s.robScore1=1==a?n:r,s.robScore2=2==a?n:r,i(0,e),e.serveSide=1==e.tiebreakSide?2:1):(n==Number(t.data.gameCount)?r==n?(console.log("进入抢七局"),e.tiebreakFlag=!0,e.tiebreakSide=1==e.serveSide?2:1):r<Number(t.data.gameCount)-1&&i(0,e):n==Number(t.data.gameCount)&&i(0,e),e.serveSide=1==e.serveSide?2:1),e.winGameFlag=!0},r=function(t,e,a){var s=1==a?e.score1:e.score2,i=1==a?e.score2:e.score1;if(e.firstServe=!0,e.tiebreakFlag){var r=t.data.tiebreakGameCount;s=Number(s)+1,console.log("(Number(winScore) + Number(lostScore)) = "+(Number(s)+Number(i))),(Number(s)+Number(i))%2==1&&(console.log("(Number(winScore) + Number(lostScore))%2 ="+(Number(s)+Number(i))%2),e.serveSide=1==e.serveSide?2:1),"Y"==t.data.advantageFlag?s>=r&&s-i>1&&n(t,e,a):s==r&&n(t,e,a)}else"0"==s?s="15":"15"==s?s="30":"30"==s?s="40":"40"==s?"Y"==t.data.advantageFlag?"40"==i?s="AD":"AD"==i?(console.log("lostScore == AD"),i="40"):n(t,e,a):n(t,e,a):"AD"==s&&n(t,e,a);e.winGameFlag&&(s="0",i="0"),e.winSetFlag&&(e.tiebreakFlag=!1),1==a?(e.score1=s,e.score2=i):(console.log(""),e.score2=s,e.score1=i),console.log(e)},c=function(s){e.requestGet(t.globalData.url+"xqwl-integral/api/matchstatistics/getStatisticsByMatchIdAndSet",{tournamentId:s.data.tournamentId,itemId:s.data.itemId,matchId:s.data.matchId,currentSet:s.data.currentSet},(function(t){var e=t.data.data;e.statistics1stAces=a(e.statistics1stAces),e.statistics1stDf=a(e.statistics1stDf),e.statistics1stFsPct=a(e.statistics1stFsPct),e.statistics1stSsPct=a(e.statistics1stSsPct),e.statistics1stFsWonPct=a(e.statistics1stFsWonPct),e.statistics1stSsWonPct=a(e.statistics1stSsWonPct),e.statistics1stBrkWonPct=a(e.statistics1stBrkWonPct),e.statistics1stFsretWonPct=a(e.statistics1stFsretWonPct),e.statistics1stSsretWonPct=a(e.statistics1stSsretWonPct),e.statistics1stBrkSvPct=a(e.statistics1stBrkSvPct),e.statistics1stSrvWonPct=a(e.statistics1stSrvWonPct),e.statistics1stRetWonPct=a(e.statistics1stRetWonPct),e.statistics1stTotWonPct=a(e.statistics1stTotWonPct),e.statistics1stSrvgamesWonPct=a(e.statistics1stSrvgamesWonPct),e.statistics1stRetgamesWonPct=a(e.statistics1stRetgamesWonPct),e.statistics1stTotgamesWonPct=a(e.statistics1stTotgamesWonPct),e.statistics2ndAces=a(e.statistics2ndAces),e.statistics2ndDf=a(e.statistics2ndDf),e.statistics2ndFsPct=a(e.statistics2ndFsPct),e.statistics2ndSsPct=a(e.statistics2ndSsPct),e.statistics2ndFsWonPct=a(e.statistics2ndFsWonPct),e.statistics2ndSsWonPct=a(e.statistics2ndSsWonPct),e.statistics2ndBrkWonPct=a(e.statistics2ndBrkWonPct),e.statistics2ndFsretWonPct=a(e.statistics2ndFsretWonPct),e.statistics2ndSsretWonPct=a(e.statistics2ndSsretWonPct),e.statistics2ndBrkSvPct=a(e.statistics2ndBrkSvPct),e.statistics2ndSrvWonPct=a(e.statistics2ndSrvWonPct),e.statistics2ndRetWonPct=a(e.statistics2ndRetWonPct),e.statistics2ndTotWonPct=a(e.statistics2ndTotWonPct),e.statistics2ndSrvgamesWonPct=a(e.statistics2ndSrvgamesWonPct),e.statistics2ndRetgamesWonPct=a(e.statistics2ndRetgamesWonPct),e.statistics2ndTotgamesWonPct=a(e.statistics2ndTotgamesWonPct),s.setData({statisticsData:e})}))};Page({data:{actives:"2",opposingTeam:[],advantageFlag:"",item:"",sum1:0,sum2:0,zongfen1:"",zongfen2:"",itemMode:"",itemId:"",matchId:"",matchType:"",roundNumber:"",tournamentId:"",id:"",roundTitle:"",team2ndName:"",team1stName:"",currentPanel:"SCORE",currentSet:1,getPermission:"",getPermissions:"",accountMode:"",winner:"",editor:!1,namelistSelfFlag:"N",trustFlag:"N",statisticsSelfFlag:"N",statisticsSelfData:{serveSide:1,firstServe:!0,score1:0,score2:0,tiebreakFlag:!1,currentSet:1,matchSets:[],statistics1stAces:0,statistics2ndAces:0,statistics1stDf:0,statistics2ndDf:0},statisticsSelfLog:[],scoreLog:[],uploadStatus:!0,showRollback:!1,type:"记录",expand:!1,windowHeight:700},globalData:{init:!1},bindExpand:function(t){this.setData({expand:!this.data.expand})},scheduleTap:function(t){var e=t.currentTarget.dataset.editFlag,a="../schedule/schedule?id="+this.data.matchSchedule.tournamentId+"&isHis="+this.data.isHis+"&day="+this.data.matchSchedule.scheduleDay+"&court="+this.data.matchSchedule.scheduleCourtId+"&matchInfoId="+this.data.matchInfo.id+"&editFlag="+e+"&teamId="+this.data.matchInfo.id;wx.navigateTo({url:a})},actives:function(t){"1"===t.currentTarget.dataset.num?this.setData({actives:"1"}):this.setData({actives:"2"})},tapStatistics:function(a){var s=a.currentTarget.dataset.buttonName,i=this.data.statisticsSelfData,n=this.data.statisticsSelf,c=this.data.statisticsSelfLog,o=this.data.scoreLog,d=i.serveSide,l=0,u="",S=i.currentSet,m="",g=this.data.matchInfo.team1stName,h=this.data.matchInfo.team2ndName,f=new Object;f.buttonName=s,f.serveSide=d,f.firstServe=i.firstServe,f.score1=i.score1,f.score2=i.score2,f.currentSet=i.currentSet,f.tiebreakFlag=i.tiebreakFlag,f.tiebreakSide=i.tiebreakSide;var v=JSON.parse(JSON.stringify(i.matchSets));f.matchSets=v,"firstFault"==s?(i.firstServe=!1,m=(1==d?g:h)+" 一发失误"):"ace"==s?(l=d,r(this,i,d),m=(1==d?g:h)+" 赢下这一分：Ace球"):"serveWin"==s?(l=d,r(this,i,d),m=(1==d?g:h)+" 发球得分"):"doubleFaultOpponent"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：对手双误"):"win"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：制胜分"):"forcedErrorOpponent"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：对手受迫失误"):"unforcedErrorOpponent"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：对手非受迫失误"):"doubleFault"==s?(l=1==d?2:1,r(this,i,1==d?2:1),m=(1==d?g:h)+" 双发失误"):"aceOpponent"==s?(l=d,r(this,i,d),m=(1==d?g:h)+" 赢下这一分：Ace球"):"receiveFault"==s?(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?g:h)+" 接发球失误"):"winOpponent"==s?(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?h:g)+" 赢下这一分：对手制胜分"):"forcedError"==s?(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?g:h)+" 受迫失误"):"unforcedError"==s&&(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?g:h)+" 非受迫失误"),f.resultServeSide=d,f.resultCurrentSet=i.currentSet,f.resultFirstServe=i.firstServe,f.resultScore1=i.score1,f.resultScore2=i.score2,f.resultTiebreakFlag=i.tiebreakFlag,f.resultTiebreakSide=i.tiebreakSide,f.resultMatchSets=i.matchSets,f.resultWinSide=l,l>0&&(u=1==l?g:h,f.resultWinGameFlag=i.winGameFlag,f.resultWinSetFlag=i.winSetFlag,f.resultWinMatchFlag=i.winMatchFlag,f.resultWinMatchFlag?(m=m+"；"+u+"赢下这场比赛！",f.resultScore1=i.matchSets[S-1].setPoint1,f.resultScore2=i.matchSets[S-1].setPoint2):f.resultWinSetFlag?(m=m+"；"+u+"赢下这一盘！",f.resultScore1=i.matchSets[S-1].setPoint1,f.resultScore2=i.matchSets[S-1].setPoint2):f.resultWinGameFlag&&(m=m+"；"+u+"赢下这一局！",f.resultScore1=i.matchSets[S-1].setPoint1,f.resultScore2=i.matchSets[S-1].setPoint2),i.winGameFlag=!1,i.winSetFlag=!1,i.winMatchFlag=!1),f.resultTitle=m,f.uploadStatus=!1,c.push(f),o.unshift(f),function a(s){var i=s.data.statisticsSelfLog;if(i&&i.length>0)for(var n=0;n<i.length;n++){var r=i[n];if(!r.uploadStatus){var c=new Object;c.name=s.data.matchInfo.name,c.delFlag="0",c.tournamentId=s.data.tournamentId,c.itemId=s.data.itemId,c.matchId=s.data.matchId,c.openId=s.data.openId,c.logSide=s.data.statisticsSelf,c.logIndex=n,c.currentSet=r.resultCurrentSet,c.serveSide=r.resultServeSide,c.firstServe=r.resultFirstServe,c.score1=r.resultScore1,c.score2=r.resultScore2,c.winSide=r.resultWinSide,c.winGameFlag=r.resultWinGameFlag,c.winSetFlag=r.resultWinSetFlag,c.winMatchFlag=r.resultWinMatchFlag,c.logTitle=r.resultTitle;var o=r.resultMatchSets,d="";if(o&&o.length>0)for(var l=0;l<o.length;l++)d=(d=d+(l>0)?",":"")+o[l].setPoint1+":"+o[l].setPoint2;c.setsPoint=d,c.buttonName=r.buttonName,c.tiebreakFlag=r.resultTiebreakFlag,c.tiebreakSide=r.resultTiebreakSide,e.post(t.globalData.url+"xqwl-integral/api/tourmatchstatisticsself/submit",c,(function(t){console.log("res.data.code = "+t.data.code),200==t.data.code&&(r.uploadStatus=!0,a(s))}));break}}wx.getStorageSync("removeStatisticsSelfLog_"+s.data.id),s.data.scoreLog}(this),this.setData({statisticsSelfData:i,statisticsSelfLog:c,scoreLog:o,showRollback:!0})},tapStatisticsOperation:function(t){var e=t.currentTarget.dataset.buttonName;if("switchServe"==e){var a=(n=this.data.statisticsSelfData).serveSide;n.serveSide=1==a?2:1,n.firstServe=!0,this.setData({statisticsSelfData:n})}else if("rollback"==e){var s=this.data.statisticsSelfLog,i=this.data.scoreLog,n=s.pop();i.shift();var r=!!(s&&s.length>0);this.setData({statisticsSelfData:n,statisticsSelfLog:s,scoreLog:i,showRollback:r})}},switchResult:function(t){var e=t.currentTarget.dataset.type;this.setData({type:e})},tapswitch:function(a){var s=this,i=a.currentTarget.dataset.item;this.setData({currentPanel:i}),"SCORE"==i?e.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/findMatchSet",{itemId:s.data.itemId,matchId:s.data.matchId,tournamentId:s.data.tournamentId},(function(t){for(var e=t.data.data,a=0,i=0,n=0,r=0,c=0;c<e.length;c++)n=parseInt(s.data.sum1)+parseInt(t.data.data[c].setScore1),r=parseInt(s.data.sum2)+parseInt(t.data.data[c].setScore2),t.data.data[c].setScore1>t.data.data[c].setScore2?++a:t.data.data[c].setScore1<t.data.data[c].setScore2&&++i;s.setData({list:t.data.data,opposingTeam:t.data.data,sum1:n,sum2:r,zongfen1:a,zongfen2:i})})):c(s)},selectSet:function(t){var e=Number(t.currentTarget.dataset.index);this.setData({currentSet:e});c(this)},onShow:function(){this.globalData.init},onLoad:function(a){var s=this,i=a.tournamentId,n=a.isHis,r=a.itemId,c=a.itemType,o=a.matchId,d=a.matchType,l=a.roundNumber,u=a.id,S=a.roundTitle,m=a.advantageFlag,g=a.tts,h=a.statisticsSelf,f=wx.getStorageSync("openId");wx.getSystemInfo({success:function(t){console.log("res.windowHeight = "+t.windowHeight),s.setData({windowHeight:t.windowHeight})}}),this.setData({parentData:a,itemId:r,itemType:c,matchType:d,matchId:o,roundNumber:l,tournamentId:i,openId:f,id:u,roundTitle:S,advantageFlag:m,tts:g,isHis:n,statisticsSelf:h}),function(a){e.post(t.globalData.url+"tp-base/api/matchinfo/loadTeamMatchInfoData",{sessionCode:null,tournamentId:a.data.tournamentId,itemId:a.data.itemId,id:a.data.id,team1stId:a.data.team1stId,team1stName:a.data.team1stName,team2ndId:a.data.team2ndId,team2ndName:a.data.team2ndName,matchId:a.data.matchId},(function(t){if(t.data){var e=t.data.matchInfo;e.id||(e.matchType=a.data.parentData.matchType,e.roundTitle=a.data.parentData.roundTitle,e.roundNumber=a.data.parentData.roundNumber,e.itemType=a.data.parentData.itemType,e.team1stId=team1stId,e.team1stName=team1stName,e.team2ndId=team2ndId,e.team2ndName=team2ndName,e.team1stPosition=team1stPosition,e.team2ndPosition=team2ndPosition);var s=wx.getStorageSync("statisticsSelfLog_"+a.data.id);console.log(s);var i=a.data.scoreLog;if(s&&s.length>0)for(var n=0;n<s.length;n++)i.unshift(s[n]);var r=!!(s&&s.length>0),c=a.data.statisticsSelfData,o=c.matchSets;if(s&&s.length>0){var d=s[s.length-1];c.serveSide=d.resultServeSide,c.firstServe=d.resultFirstServe,c.score1=d.resultScore1,c.score2=d.resultScore2,c.matchSets=d.resultMatchSets,c.currentSet=d.resultCurrentSet,c.tiebreakFlag=d.tiebreakFlag,c.tiebreakSide=d.tiebreakSide,c.statistics1stAces=d.statistics1stAces,c.statistics2ndAces=d.statistics2ndAces}else if(e&&e.matchSets)for(n=0;n<e.matchSets.length;n++){(d=new Object).currentSet=e.matchSets[n].currentSet,d.setPoint1=0,d.setPoint2=0,o.push(d)}var l=e.advantageFlag?e.advantageFlag:"N",u=e.tiebreakGameCount?Number(e.tiebreakGameCount):7,S=e.gameCount?Number(e.gameCount):6;a.setData({matchInfo:e,curSum:"SET"==e.accountMode?1:2,itemSum1:a.data.itemSum1,itemSum2:a.data.itemSum2,allSum2:a.data.allSum2,allSum1:a.data.allSum1,statisticsSelfData:c,statisticsSelfLog:s||[],scoreLog:i||[],showRollback:r,matchSets:o,advantageFlag:l,tiebreakGameCount:u,gameCount:S})}}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)}(s)},onUnload:function(){s(this)},onHide:function(){s(this)},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js'});require("MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js");