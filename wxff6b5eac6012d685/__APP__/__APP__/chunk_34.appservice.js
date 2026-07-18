$gwx_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_28 || [];
function gz$gwx_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'m_top'])
Z([3,'setTeamStatus'])
Z([3,'winTap'])
Z([3,'team'])
Z([3,'1'])
Z([[6],[[7],[3,'matchInfo']],[3,'team1stName']])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,1]])
Z(z[2])
Z(z[3])
Z(z[4])
Z([3,'2'])
Z([[6],[[7],[3,'matchInfo']],[3,'team2ndName']])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,2]])
Z([[2,'==='],[[7],[3,'advantageFlag']],[1,'Y']])
Z([a,[3,'display:'],[[7],[3,'dis2']],[3,';width:100%;']])
Z([3,'content'])
Z([[2,'&&'],[[7],[3,'editor']],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'namelistSelfFlag']],[1,'Y']],[[2,'==='],[[7],[3,'trustFlag']],[1,'Y']]],[[2,'==='],[[7],[3,'statisticsSelfFlag']],[1,'Y']]]])
Z([3,'floor'])
Z([[2,'==='],[[7],[3,'namelistSelfFlag']],[1,'Y']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'namelistSelfFlag']],[1,'Y']],[[2,'==='],[[7],[3,'trustFlag']],[1,'Y']]],[[2,'==='],[[7],[3,'statisticsSelfFlag']],[1,'Y']]])
Z(z[20])
Z([[7],[3,'matchSchedule']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'SYSADMIN']],[1,'Y']],[[2,'==='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'==='],[[7],[3,'TOURNAMENT']],[1,'Y']]])
Z([3,'num'])
Z([[6],[[7],[3,'matchInfo']],[3,'matchSets']])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'namelistSelfFlag']],[1,'N']],[[2,'!'],[[7],[3,'editor']]]],[[2,'!'],[[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'matchStatus']],[1,'UPLOAD']]]])
Z(z[18])
Z([a,[3,'justify-content:'],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'editor']]],[[2,'=='],[[7],[3,'namelistSelf']],[1,2]]],[1,'flex-end'],[1,'space-between']]])
Z([[2,'||'],[[2,'||'],[[7],[3,'editor']],[[2,'=='],[[7],[3,'namelistSelf']],[1,1]]],[[2,'=='],[[7],[3,'namelistSelf']],[1,3]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'setType']],[1,'D']])
Z([[7],[3,'editor']])
Z([[2,'||'],[[2,'||'],[[7],[3,'editor']],[[2,'=='],[[7],[3,'namelistSelf']],[1,2]]],[[2,'=='],[[7],[3,'namelistSelf']],[1,3]]])
Z(z[30])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'showRobScore']],[[2,'>'],[[6],[[7],[3,'item']],[3,'robScore1']],[1,0]]],[[2,'>'],[[6],[[7],[3,'item']],[3,'robScore2']],[1,0]]])
Z(z[31])
Z([[2,'||'],[[7],[3,'editor']],[[2,'&&'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'updateBy']],[1,null]],[[2,'&&'],[[2,'=='],[[7],[3,'namelistSelf']],[1,1]],[[2,'=='],[[12],[[6],[[7],[3,'m1']],[3,'t']],[[5],[[5],[[6],[[7],[3,'matchInfo']],[3,'updateBy']]],[1,'1']]],[[2,'-'],[1,1]]]]],[[2,'&&'],[[2,'=='],[[7],[3,'namelistSelf']],[1,2]],[[2,'=='],[[12],[[6],[[7],[3,'m1']],[3,'t']],[[5],[[5],[[6],[[7],[3,'matchInfo']],[3,'updateBy']]],[1,'2']]],[[2,'-'],[1,1]]]]],[[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'matchStatus']],[1,'UPLOAD']]]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]])
Z([a,z[15][1],[[7],[3,'dis1']]])
Z([[2,'=='],[[7],[3,'haveStatistics']],[1,'Y']])
Z(z[24])
Z(z[25])
Z([[2,'>'],[[6],[[6],[[7],[3,'matchInfo']],[3,'matchSets']],[3,'length']],[1,1]])
Z(z[39])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_28=true;
var x=['./pages/drawScoreTeam/drawScoreTeam.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_28_1()
var tWL=_n('view')
_rz(z,tWL,'class',0,e,s,gg)
var bYL=_n('view')
_rz(z,bYL,'class',1,e,s,gg)
var oZL=_mz(z,'view',['bindlongpress',2,'bindtap',1,'class',2,'data-num',3,'data-team-name',4],[],e,s,gg)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,7,e,s,gg)){x1L.wxVkey=1
}
x1L.wxXCkey=1
_(bYL,oZL)
var o2L=_mz(z,'view',['bindlongpress',8,'bindtap',1,'class',2,'data-num',3,'data-team-name',4],[],e,s,gg)
var f3L=_v()
_(o2L,f3L)
if(_oz(z,13,e,s,gg)){f3L.wxVkey=1
}
f3L.wxXCkey=1
_(bYL,o2L)
_(tWL,bYL)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,14,e,s,gg)){eXL.wxVkey=1
}
var c4L=_n('view')
_rz(z,c4L,'style',15,e,s,gg)
var o8L=_n('view')
_rz(z,o8L,'class',16,e,s,gg)
var l9L=_v()
_(o8L,l9L)
if(_oz(z,17,e,s,gg)){l9L.wxVkey=1
var tAM=_n('view')
_rz(z,tAM,'class',18,e,s,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,19,e,s,gg)){eBM.wxVkey=1
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,20,e,s,gg)){bCM.wxVkey=1
}
var oDM=_v()
_(tAM,oDM)
if(_oz(z,21,e,s,gg)){oDM.wxVkey=1
}
eBM.wxXCkey=1
bCM.wxXCkey=1
oDM.wxXCkey=1
_(l9L,tAM)
}
var a0L=_v()
_(o8L,a0L)
if(_oz(z,22,e,s,gg)){a0L.wxVkey=1
var xEM=_v()
_(a0L,xEM)
if(_oz(z,23,e,s,gg)){xEM.wxVkey=1
}
xEM.wxXCkey=1
}
var oFM=_v()
_(o8L,oFM)
var fGM=function(hIM,cHM,oJM,gg){
var oLM=_v()
_(oJM,oLM)
if(_oz(z,26,hIM,cHM,gg)){oLM.wxVkey=1
var aNM=_mz(z,'view',['class',27,'style',1],[],hIM,cHM,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,29,hIM,cHM,gg)){tOM.wxVkey=1
var oRM=_v()
_(tOM,oRM)
if(_oz(z,30,hIM,cHM,gg)){oRM.wxVkey=1
}
oRM.wxXCkey=1
}
var ePM=_v()
_(aNM,ePM)
if(_oz(z,31,hIM,cHM,gg)){ePM.wxVkey=1
}
var bQM=_v()
_(aNM,bQM)
if(_oz(z,32,hIM,cHM,gg)){bQM.wxVkey=1
var xSM=_v()
_(bQM,xSM)
if(_oz(z,33,hIM,cHM,gg)){xSM.wxVkey=1
}
xSM.wxXCkey=1
}
tOM.wxXCkey=1
ePM.wxXCkey=1
bQM.wxXCkey=1
_(oLM,aNM)
}
var lMM=_v()
_(oJM,lMM)
if(_oz(z,34,hIM,cHM,gg)){lMM.wxVkey=1
}
oLM.wxXCkey=1
lMM.wxXCkey=1
return oJM
}
oFM.wxXCkey=2
_2z(z,25,fGM,e,s,gg,oFM,'item','num','')
l9L.wxXCkey=1
a0L.wxXCkey=1
_(c4L,o8L)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,35,e,s,gg)){h5L.wxVkey=1
}
var o6L=_v()
_(c4L,o6L)
if(_oz(z,36,e,s,gg)){o6L.wxVkey=1
}
var c7L=_v()
_(c4L,c7L)
if(_oz(z,37,e,s,gg)){c7L.wxVkey=1
}
h5L.wxXCkey=1
o6L.wxXCkey=1
c7L.wxXCkey=1
_(tWL,c4L)
var oTM=_n('view')
_rz(z,oTM,'style',38,e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,39,e,s,gg)){fUM.wxVkey=1
var hWM=_v()
_(fUM,hWM)
var oXM=function(oZM,cYM,l1M,gg){
var t3M=_v()
_(l1M,t3M)
if(_oz(z,42,oZM,cYM,gg)){t3M.wxVkey=1
}
t3M.wxXCkey=1
return l1M
}
hWM.wxXCkey=2
_2z(z,41,oXM,e,s,gg,hWM,'item','num','')
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,43,e,s,gg)){cVM.wxVkey=1
}
fUM.wxXCkey=1
cVM.wxXCkey=1
_(tWL,oTM)
eXL.wxXCkey=1
_(r,tWL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/drawScoreTeam/drawScoreTeam.wxml'] = [$gwx_XC_28, './pages/drawScoreTeam/drawScoreTeam.wxml'];else __wxAppCode__['pages/drawScoreTeam/drawScoreTeam.wxml'] = $gwx_XC_28( './pages/drawScoreTeam/drawScoreTeam.wxml' );
	;__wxRoute = "pages/drawScoreTeam/drawScoreTeam";__wxRouteBegin = true;__wxAppCurrentFile__="pages/drawScoreTeam/drawScoreTeam.js";define("pages/drawScoreTeam/drawScoreTeam.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../utils/util.js"),s=function(t,a){for(var s=0;s<t.length;s++){if(t[s].id==a)return s}return 0},e=function(t,a,e,n,i){t.data.itemSum1=0,t.data.itemSum2=0,t.data.allSum2=0,t.data.allSum1=0;for(var c=0;c<a.matchSets.length;c++){var d=a.matchSets[c];!a.id&&i&&(d.team1stId=a.team1stId,d.team1stName=a.team1stName,d.team2ndId=a.team2ndId,d.team2ndName=a.team2ndName,d.paly1aIdx=0,d.paly1bIdx=0,d.paly2aIdx=0,d.paly2bIdx=0),a.id&&i&&(d.paly1aIdx=s(e,d.team1stPlayeraId),d.paly1bIdx=s(e,d.team1stPlayerbId),d.paly2aIdx=s(n,d.team2ndPlayeraId),d.paly2bIdx=s(n,d.team2ndPlayerbId)),1==d.setWinner&&t.data.allSum1++,2==d.setWinner&&t.data.allSum2++,t.data.itemSum1+=parseInt(null==d.setScore1||""==d.setScore1.trim()?"0":d.setScore1),t.data.itemSum2+=parseInt(null==d.setScore2||""==d.setScore2.trim()?"0":d.setScore2)}},n=function(s,e,n){var c=s.data.matchInfo.tournamentId,d=s.data.matchInfo.itemId,m=s.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTimeAndStatus",{tournamentId:c,itemId:d,matchId:m,type:e,value:n},(function(t){console.log(t),t.data&&200==t.data.code&&i(s)}))},i=function(s){var n=null,i=null,d=null,m=null,o=0,r=0,l=s.data.parentData.matchId;if(s.data.parentData.tts){var h=parseInt(s.data.parentData.idx);n=s.data.parentData.team1stId,i=s.data.parentData.team1stName,d=s.data.parentData.team2ndId,m=s.data.parentData.team2ndName,o=2*h+1,r=2*h+2}else parseInt(s.data.parentData.trIdx)<parseInt(s.data.parentData.tdIdx)?(n=s.data.parentData.team1stId,i=s.data.parentData.team1stName,d=s.data.parentData.team2ndId,m=s.data.parentData.team2ndName,o=parseInt(s.data.parentData.trIdx)+1,r=parseInt(s.data.parentData.tdIdx)+1):(d=s.data.parentData.team1stId,m=s.data.parentData.team1stName,n=s.data.parentData.team2ndId,i=s.data.parentData.team2ndName,o=parseInt(s.data.parentData.tdIdx)+1,r=parseInt(s.data.parentData.trIdx)+1);a.post(t.globalData.url+"tp-base/api/matchinfo/loadTeamMatchInfoData",{sessionCode:s.globalData.sessionCode,tournamentId:s.data.parentData.tournamentId,itemId:s.data.parentData.itemId,id:s.data.parentData.id,team1stId:n,team1stName:i,team2ndId:d,team2ndName:m,matchId:l},(function(t){if(t.data){var a=t.data.matchInfo;a.id||(a.matchType=s.data.parentData.matchType,a.roundTitle=s.data.parentData.roundTitle,a.roundNumber=s.data.parentData.roundNumber,a.itemType=s.data.parentData.itemType,a.team1stId=n,a.team1stName=i,a.team2ndId=d,a.team2ndName=m,a.team1stPosition=o,a.team2ndPosition=r),c(s,a);for(var l=0;l<a.matchSets.length;l++){var h=a.matchSets[l],u=!1;(h.robScore1>0||h.robScore2>0)&&(u=!0),h.showRobScore=u}var S=t.data.team1plays,I=t.data.team2plays,f=t.data.trust?t.data.trust:0,g=t.data.namelistSelf?t.data.namelistSelf:0,P=t.data.statisticsSelf?t.data.statisticsSelf:0,p=!1;"Y"!=t.data.SYSADMIN&&"Y"!=t.data.TOUROWNER&&"Y"!=t.data.TOURNAMENT&&"Y"!=t.data.ACCOUNT||"Y"!=s.data.isHis&&(p=!0);var T=a.matchStartTime;T&&(T=T.substring(11,19));var N=a.matchEndTime;N&&(N=N.substring(11,19));var D=a.matchDuration;console.log("matchDuration1 = "+D),D&&D>60&&(D=function(t){var a=parseInt(t),s=0,e=0;a>60&&(s=parseInt(a/60),a=parseInt(a%60),s>60&&(e=parseInt(s/60),s=parseInt(s%60)));var n=parseInt(a)+"秒";return s>0&&(n=parseInt(s)+"分"+n),e>0&&(n=parseInt(e)+"小时"+n),console.log(),n}(D)),console.log("matchDuration2 = "+D),e(s,a,S,I,!0),a.team1plays=null,a.team2plays=null,s.setData({matchInfo:a,matchSchedule:t.data.matchSchedule,SYSADMIN:t.data.SYSADMIN,TOUROWNER:t.data.TOUROWNER,TOURNAMENT:t.data.TOURNAMENT,ACCOUNT:t.data.ACCOUNT,haveStatistics:t.data.haveStatistics,trust:f,namelistSelf:g,statisticsSelf:P,editor:p,curSum:"SET"==a.accountMode?1:2,itemSum1:s.data.itemSum1,itemSum2:s.data.itemSum2,allSum2:s.data.allSum2,allSum1:s.data.allSum1,team1Plays:S,team2Plays:I,matchDateIndex:0,courtIndex:0,matchTimeHourIndex:0,matchTimeMinIndex:0,matchTimeTypeIndex:0,matchSortIndex:0,matchStartTime:T,matchEndTime:N,matchDuration:D,hiddenTimeView:s.data.hiddenTimeView})}}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)},c=function(t,a){var s={statistics1stAces:a.statistics1stAces,statistics1stDf:a.statistics1stDf,statistics1stFsPct:a.statistics1stFsPct,statistics1stSsPct:a.statistics1stSsPct,statistics1stFsWonPct:a.statistics1stFsWonPct,statistics1stSsWonPct:a.statistics1stSsWonPct,statistics1stBrkWonPct:a.statistics1stBrkWonPct,statistics1stFsretWonPct:a.statistics1stFsretWonPct,statistics1stSsretWonPct:a.statistics1stSsretWonPct,statistics1stBrkSvPct:a.statistics1stBrkSvPct,statistics1stSrvWonPct:a.statistics1stSrvWonPct,statistics1stRetWonPct:a.statistics1stRetWonPct,statistics1stTotWonPct:a.statistics1stTotWonPct,statistics1stSrvgamesWonPct:a.statistics1stSrvgamesWonPct,statistics1stRetgamesWonPct:a.statistics1stRetgamesWonPct,statistics1stTotgamesWonPct:a.statistics1stTotgamesWonPct,statistics2ndAces:a.statistics2ndAces,statistics2ndDf:a.statistics2ndDf,statistics2ndFsPct:a.statistics2ndFsPct,statistics2ndSsPct:a.statistics2ndSsPct,statistics2ndFsWonPct:a.statistics2ndFsWonPct,statistics2ndSsWonPct:a.statistics2ndSsWonPct,statistics2ndBrkWonPct:a.statistics2ndBrkWonPct,statistics2ndFsretWonPct:a.statistics2ndFsretWonPct,statistics2ndSsretWonPct:a.statistics2ndSsretWonPct,statistics2ndBrkSvPct:a.statistics2ndBrkSvPct,statistics2ndSrvWonPct:a.statistics2ndSrvWonPct,statistics2ndRetWonPct:a.statistics2ndRetWonPct,statistics2ndTotWonPct:a.statistics2ndTotWonPct,statistics2ndSrvgamesWonPct:a.statistics2ndSrvgamesWonPct,statistics2ndRetgamesWonPct:a.statistics2ndRetgamesWonPct,statistics2ndTotgamesWonPct:a.statistics2ndTotgamesWonPct};t.setData({statisticsInfo:s})},d=function(s){var e=s.data.matchInfo;e.itemType=s.data.parentData.itemType;var n=s.data.namelistSelf,i=e.updateBy?e.updateBy:"";n>0&&(i=3==n?"12":i+""+n,e.updateBy=i),1==s.data.curSum?(e.accountMode="SET",e.score1=s.data.allSum1,e.score2=s.data.allSum2):(e.accountMode="SCORE",e.score1=s.data.itemSum1,e.score2=s.data.itemSum2),a.post(t.globalData.url+"xqwl-integral/api/matchinfo/saveTeamMatchInfoData",e,(function(t){t.data.result?wx.navigateBack():wx.showModal({title:"提示",content:"保存失败",showCancel:!1,success:function(t){}})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)};Page({data:{team1Plays:[],team2Plays:[],scoreIndex:[0,0],keySta:0,parentData:null,matchInfo:null,statisticsIndex:0,allSum1:0,allSum2:0,itemSum1:0,itemSum2:0,curSum:1,courtIndex:0,matchDateIndex:0,matchTimeHourIndex:0,matchTimeMinIndex:0,matchTimeTypeIndex:0,matchSortIndex:0,hiddenTimeView:!0,advantageFlag:"",dis1:"block",dis2:"none",ttap:"",teamStatusArr:["赛中退赛 Ret.","赛前退赛 W/O","清除退赛状态","清除选手/队伍名","双方赛前退赛"],editor:!1},globalData:{userInfo:null,sessionCode:null},tapswitch:function(s){var e=this;this.setData({ttap:s.currentTarget.dataset.ttap}),"score"===this.data.ttap?(this.setData({dis2:"block",dis1:"none",sum1:0,sum2:0}),a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/findMatchSet",{itemId:e.data.itemId,matchId:e.data.matchId,tournamentId:e.data.tournamentId},(function(t){for(var a=t.data.data,s=0,n=0,i=0,c=0,d=0;d<a.length;d++)i=parseInt(e.data.sum1)+parseInt(t.data.data[d].setScore1),c=parseInt(e.data.sum2)+parseInt(t.data.data[d].setScore2),t.data.data[d].setScore1>t.data.data[d].setScore2?++s:t.data.data[d].setScore1<t.data.data[d].setScore2&&++n;e.setData({list:t.data.data,opposingTeam:t.data.data,sum1:i,sum2:c,zongfen1:s,zongfen2:n})}))):(this.setData({dis1:"block",dis2:"none",sum1:0,sum2:0}),a.requestGet(t.globalData.url+"xqwl-integral/api/matchstatistics/statisticsSession",{tournamentId:e.data.tournamentid,matchId:e.data.matchid,itemId:e.data.itemid},(function(t){var s=a.isNull(a.isNull(t.data.data.statistics1stAces).match(/(\S*)%/))[1],n=a.isNull(a.isNull(t.data.data.statistics2ndAces).match(/(\S*)%/))[1],i=a.isNull(a.isNull(t.data.data.statistics1stDf).match(/(\S*)%/))[1],c=a.isNull(a.isNull(t.data.data.statistics2ndDf).match(/(\S*)%/))[1],d=a.isNull(a.isNull(t.data.data.statistics1stFsPct).match(/(\S*)%/))[1],m=a.isNull(a.isNull(t.data.data.statistics2ndFsPct).match(/(\S*)%/))[1],o=a.isNull(a.isNull(t.data.data.statistics1stSsPct).match(/(\S*)%/))[1],r=a.isNull(a.isNull(t.data.data.statistics2ndSsPct).match(/(\S*)%/))[1],l=a.isNull(a.isNull(t.data.data.statistics1stFsWonPct).match(/(\S*)%/))[1],h=a.isNull(a.isNull(t.data.data.statistics2ndFsWonPct).match(/(\S*)%/))[1],u=a.isNull(a.isNull(t.data.data.statistics1stSsWonPct).match(/(\S*)%/))[1],S=a.isNull(a.isNull(t.data.data.statistics2ndSsWonPct).match(/(\S*)%/))[1],I=a.isNull(a.isNull(t.data.data.statistics1stBrkWonPct).match(/(\S*)%/))[1],f=a.isNull(a.isNull(t.data.data.statistics2ndBrkWonPct).match(/(\S*)%/))[1],g=a.isNull(a.isNull(t.data.data.statistics1stFsretWonPct).match(/(\S*)%/))[1],P=a.isNull(a.isNull(t.data.data.statistics2ndFsretWonPct).match(/(\S*)%/))[1],p=a.isNull(a.isNull(t.data.data.statistics1stSsretWonPct).match(/(\S*)%/))[1],T=a.isNull(a.isNull(t.data.data.statistics2ndSsretWonPct).match(/(\S*)%/))[1],N=a.isNull(a.isNull(t.data.data.statistics1stBrkSvPct).match(/(\S*)%/))[1],D=a.isNull(a.isNull(t.data.data.statistics2ndBrkSvPct).match(/(\S*)%/))[1],W=a.isNull(a.isNull(t.data.data.statistics1stSrvWonPct).match(/(\S*)%/))[1],v=a.isNull(a.isNull(t.data.data.statistics2ndSrvWonPct).match(/(\S*)%/))[1],y=a.isNull(a.isNull(t.data.data.statistics1stRetWonPct).match(/(\S*)%/))[1],x=a.isNull(a.isNull(t.data.data.statistics2ndRetWonPct).match(/(\S*)%/))[1],b=a.isNull(a.isNull(t.data.data.statistics1stTotWonPct).match(/(\S*)%/))[1],w=a.isNull(a.isNull(t.data.data.statistics2ndTotWonPct).match(/(\S*)%/))[1],M=a.isNull(a.isNull(t.data.data.statistics1stSrvgamesWonPct).match(/(\S*)%/))[1],F=a.isNull(a.isNull(t.data.data.statistics2ndSrvgamesWonPct).match(/(\S*)%/))[1],R=a.isNull(a.isNull(t.data.data.statistics1stRetgamesWonPct).match(/(\S*)%/))[1],k=a.isNull(a.isNull(t.data.data.statistics2ndRetgamesWonPct).match(/(\S*)%/))[1],A=a.isNull(a.isNull(t.data.data.statistics1stTotgamesWonPct).match(/(\S*)%/))[1],C=a.isNull(a.isNull(t.data.data.statistics2ndTotgamesWonPct).match(/(\S*)%/))[1];e.setData({statistics:t.data.data,statistics1stAces:s,statistics2ndAces:n,statistics1stDf:i,statistics2ndDf:c,statistics1stFsPct:d,statistics2ndFsPct:m,statistics1stSsPct:o,statistics2ndSsPct:r,statistics1stFsWonPct:l,statistics2ndFsWonPct:h,statistics1stSsWonPct:u,statistics2ndSsWonPct:S,statistics1stBrkWonPct:I,statistics2ndBrkWonPct:f,statistics1stFsretWonPct:g,statistics2ndFsretWonPct:P,statistics1stSsretWonPct:p,statistics2ndSsretWonPct:T,statistics1stBrkSvPct:N,statistics2ndBrkSvPct:D,statistics1stSrvWonPct:W,statistics2ndSrvWonPct:v,statistics1stRetWonPct:y,statistics2ndRetWonPct:x,statistics1stTotWonPct:b,statistics2ndTotWonPct:w,statistics1stSrvgamesWonPct:M,statistics2ndSrvgamesWonPct:F,statistics1stRetgamesWonPct:R,statistics2ndRetgamesWonPct:k,statistics1stTotgamesWonPct:A,statistics2ndTotgamesWonPct:C})})),a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/teamAndScore",{tournamentId:e.data.tournamentid,matchId:e.data.matchid,itemId:e.data.itemid},(function(t){e.setData({score:t.data.data})})),a.requestGet(t.globalData.url+"xqwl-integral/api/matchstatistics/inningsAndScore",{tournamentId:e.data.tournamentid,matchId:e.data.matchid,itemId:e.data.itemid},(function(t){e.setData({game:t.data.data})})))},panTap:function(t){var a=t.currentTarget.dataset.num;this.setData({curSum:a})},scheduleTap:function(t){var a=t.currentTarget.dataset.editFlag,s="../schedule/schedule?id="+this.data.matchSchedule.tournamentId+"&isHis="+this.data.isHis+"&day="+this.data.matchSchedule.scheduleDay+"&court="+this.data.matchSchedule.scheduleCourtId+"&matchInfoId="+this.data.matchInfo.id+"&editFlag="+a;wx.navigateTo({url:s})},statisticsTap:function(t){var a=t.currentTarget.dataset.num;c(this,0==a?this.data.matchInfo:this.data.matchInfo.matchSets[a-1]),this.setData({statisticsIndex:a})},winTap:function(t){var a=this,s=t.currentTarget.dataset.num,e=this.data.matchInfo.winner,n="";(n=1==s?1==e?null:1:2==e?null:2)?wx.showModal({title:"确认【"+(1==n?this.data.matchInfo.team1stName:this.data.matchInfo.team2ndName)+"】获胜吗？",content:"",complete:function(t){t.cancel||t.confirm&&(a.data.matchInfo.winner=n,a.setData({matchInfo:a.data.matchInfo}))}}):(a.data.matchInfo.winner=n,a.setData({matchInfo:a.data.matchInfo}))},setMatchTime:function(t){var a=t.currentTarget.dataset.type;"START"==a&&"Y"==this.data.advantageFlag&&(this.pushStack(),this.setData({scoreMode:"LIVE"})),n(this,a,"")},changeMatchTime:function(t){if("Y"!=!this.data.SYSADMIN||"Y"!=!this.data.TOUROWNER||"Y"!=!this.data.TOURNAMENT){var a=t.currentTarget.dataset.type,s=new Date,e=s.getMonth()>9?s.getMonth()+1:"0"+(s.getMonth()+1),n=s.getDate()>9?s.getDate():"0"+s.getDate(),i=s.getFullYear()+"-"+e+"-"+n,c="START"==a?this.data.matchStartTime:this.data.matchEndTime;this.setData({changeTimeStatus:!0,changeTimeType:a,today:i,newTime:c})}},doChangeTime:function(t){console.log("修改比赛开始结束时间");var a=this.data.today+" "+this.data.newTime;console.log("新时间："+a),n(this,this.data.changeTimeType,a),this.cancelChangeTime()},cancelChangeTime:function(t){this.setData({changeTimeStatus:!1,changeTimeType:"",newTime:""})},bindDateChange:function(t){console.log("更改后的日期为",t.detail.value),this.setData({today:t.detail.value})},bindTimeChange:function(t){console.log("更改后的时间为",t.detail.value),this.setData({newTime:t.detail.value+":00"})},clearMatchTime:function(t){var a=this;wx.showModal({content:"确定要清除比赛比分、时间及状态吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&n(a,"STATUS","")}})},setTeamStatus:function(s){var e=this,n=s.currentTarget.dataset.num,i=s.currentTarget.dataset.teamName;wx.showActionSheet({alertText:"设置队伍状态",itemList:e.data.teamStatusArr,success:function(s){var c=s.tapIndex;0==c?wx.showModal({content:"确定要设置"+i+"赛中退赛（Ret.）吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(s){if(s.confirm){var i=e.data.matchInfo.tournamentId,c=e.data.matchInfo.itemId,d=e.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:i,itemId:c,matchId:d,team:n,teamStatus:"Ret."},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):1==c?wx.showModal({content:"确定要设置"+i+"赛前退赛（W/O）吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(s){if(s.confirm){var i=e.data.matchInfo.tournamentId,c=e.data.matchInfo.itemId,d=e.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:i,itemId:c,matchId:d,team:n,teamStatus:"W/O"},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):2==c?wx.showModal({content:"确定要清空"+i+"退赛状态吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(s){if(s.confirm){var i=e.data.matchInfo.tournamentId,c=e.data.matchInfo.itemId,d=e.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:i,itemId:c,matchId:d,team:n,teamStatus:""},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):3==c?wx.showModal({content:"确定要清除选手/队伍名称吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(s){if(s.confirm){var i=e.data.matchInfo.tournamentId,c=e.data.matchInfo.itemId,d=e.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/delMatchData",{tournamentId:i,itemId:c,matchId:d,team:n},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):4==c&&wx.showModal({content:"确定要设置双方赛前退赛吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(s){if(s.confirm){var n=e.data.matchInfo.tournamentId,i=e.data.matchInfo.itemId,c=e.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:n,itemId:i,matchId:c,team:3,teamStatus:"W/O"},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}})}})},resetTeamName:function(t){},saveTap:function(t){var a=this,s=t.currentTarget.dataset.matchStatus,e=a.data.namelistSelfFlag,n=a.data.namelistSelf;if("UPLOAD"==a.data.matchInfo.matchStatus&&"Y"==e&&!s&&n>0)wx.showModal({title:"确认",content:"提交后不允许修改，请确认。",success:function(t){t.confirm?d(a):t.cancel&&console.log("用户点击取消")}});else{var i=a.data.matchInfo;s&&(i.matchStatus=s),d(a)}},viewLog:function(){wx.navigateTo({url:"/MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog?id="+this.data.matchInfo.id+"&tournamentId="+this.data.matchInfo.tournamentId})},bindDateChange1:function(t){this.setData({matchDateIndex:t.detail.value}),this.data.matchInfo.scheduleDay=this.data.matchDateArray[t.detail.value]},bindPickerChange:function(t){if(this.data.editor&&"Y"==this.data.namelistSelfFlag&&"UPLOAD"!=this.data.matchInfo.matchStatus)wx.showModal({title:"提示",content:"启用领队自助上传选手名单的项目不允许裁判更改选手！",showCancel:!1,success:function(t){}});else{var a=parseInt(t.currentTarget.dataset.idx),s=parseInt(t.currentTarget.dataset.type),e=parseInt(t.detail.value);1==s?(this.data.matchInfo.matchSets[a].team1stPlayeraId=this.data.team1Plays[e].id,this.data.matchInfo.matchSets[a].team1stPlayeraName=this.data.team1Plays[e].name,this.data.matchInfo.matchSets[a].paly1aIdx=e):2==s?(this.data.matchInfo.matchSets[a].team1stPlayerbId=this.data.team1Plays[e].id,this.data.matchInfo.matchSets[a].team1stPlayerbName=this.data.team1Plays[e].name,this.data.matchInfo.matchSets[a].paly1bIdx=e):3==s?(this.data.matchInfo.matchSets[a].team2ndPlayeraId=this.data.team2Plays[e].id,this.data.matchInfo.matchSets[a].team2ndPlayeraName=this.data.team2Plays[e].name,this.data.matchInfo.matchSets[a].paly2aIdx=e):4==s&&(this.data.matchInfo.matchSets[a].team2ndPlayerbId=this.data.team2Plays[e].id,this.data.matchInfo.matchSets[a].team2ndPlayerbName=this.data.team2Plays[e].name,this.data.matchInfo.matchSets[a].paly2bIdx=e),this.setData({matchInfo:this.data.matchInfo})}},gotoSubMatch:function(t){var a=t.currentTarget.dataset.scoreIndex,s=t.currentTarget.dataset.subMatch;if(console.log("subMatch",s),null!=s.team1stPlayeraId&&null!=s.team2ndPlayeraId&&""!=s.team1stPlayeraId&&""!=s.team2ndPlayeraId){var e=this.data.matchInfo,n="SUB"+e.matchType,i=e.team1stName+" "+(s.team1stPlayeraName?s.team1stPlayeraName:"")+("S"==s.setType?"":s.team1stPlayerbName?"/"+s.team1stPlayerbName:""),c=e.team2ndName+" "+(s.team2ndPlayeraName?s.team2ndPlayeraName:"")+("S"==s.setType?"":s.team2ndPlayerbName?"/"+s.team2ndPlayerbName:""),d=s.matchId+"-"+s.currentSet,m="../drawScore/drawScore?tournamentId="+s.tournamentId+"&itemId="+s.itemId+"&matchType="+n+"&matchId="+d+"&roundTitle="+e.roundTitle+"&roundNumber="+e.roundNumber+"&team1stId="+e.team1stId+"&team2ndId="+e.team2ndId+"&team1stName="+i+"&team2ndName="+c+"&id="+s.id+"&itemType=INDIVIDUAL";m=(m="E"==e.matchType||"L"==e.matchType||"S"==e.matchType?m+"&idx="+(e.team1stPosition-1)/2+"&tts=1":m+"&tdIdx="+(e.team2ndPosition-1)+"&trIdx="+(e.team1stPosition-1))+"&ttap=score&advantageFlag=N&setIndex="+a,wx.navigateTo({url:m})}else wx.showModal({title:"错误",content:"请先提交团体赛双方上传名单。",showCancel:!1,success:function(t){}})},clickShowRobScore:function(t){var a=this,s=t.currentTarget.dataset.scoreIndex,e=t.currentTarget.dataset.flag,n=this.data.matchInfo;"N"==e?wx.showModal({title:"确认",content:"是否清空该盘比赛的抢七分？",success:function(t){t.confirm?(n.matchSets[s].robScore1=null,n.matchSets[s].robScore2=null,n.matchSets[s].showRobScore=!1,a.setData({matchInfo:n})):t.cancel}}):(n.matchSets[s].showRobScore=!0,a.setData({matchInfo:n}))},rouseKey:function(t){var a=[];a[0]=t.currentTarget.dataset.group,a[1]=t.currentTarget.dataset.id;this.setData({scoreIndex:a,keySta:1})},keyFn:function(t){var a=this.data.scoreIndex,s=t.target.dataset.key;1==a[1]?this.data.matchInfo.matchSets[a[0]].setScore1=s:2==a[1]?this.data.matchInfo.matchSets[a[0]].setScore2=s:3==a[1]?this.data.matchInfo.matchSets[a[0]].robScore1=s:4==a[1]&&(this.data.matchInfo.matchSets[a[0]].robScore2=s),parseInt(this.data.matchInfo.matchSets[a[0]].setScore1)>parseInt(this.data.matchInfo.matchSets[a[0]].setScore2)?this.data.matchInfo.matchSets[a[0]].setWinner=1:parseInt(this.data.matchInfo.matchSets[a[0]].setScore1)<parseInt(this.data.matchInfo.matchSets[a[0]].setScore2)?this.data.matchInfo.matchSets[a[0]].setWinner=2:this.data.matchInfo.matchSets[a[0]].setWinner="",e(this,this.data.matchInfo,this.data.team1Plays,this.data.team2Plays),this.setData({matchInfo:this.data.matchInfo,keySta:0,itemSum1:this.data.itemSum1,itemSum2:this.data.itemSum2,allSum2:this.data.allSum2,allSum1:this.data.allSum1})},inputFn:function(t){var a=[];a[0]=t.currentTarget.dataset.group,a[1]=t.currentTarget.dataset.id,this.setData({scoreIndex:a});var s=this.data.scoreIndex,n=t.detail.value;1==s[1]?this.data.matchInfo.matchSets[s[0]].setScore1=n:2==s[1]?this.data.matchInfo.matchSets[s[0]].setScore2=n:3==s[1]?this.data.matchInfo.matchSets[s[0]].robScore1=n:4==s[1]&&(this.data.matchInfo.matchSets[s[0]].robScore2=n),parseInt(this.data.matchInfo.matchSets[s[0]].setScore1)>parseInt(this.data.matchInfo.matchSets[s[0]].setScore2)?this.data.matchInfo.matchSets[s[0]].setWinner=1:parseInt(this.data.matchInfo.matchSets[s[0]].setScore1)<parseInt(this.data.matchInfo.matchSets[s[0]].setScore2)?this.data.matchInfo.matchSets[s[0]].setWinner=2:this.data.matchInfo.matchSets[s[0]].setWinner="",e(this,this.data.matchInfo,this.data.team1Plays,this.data.team2Plays),this.setData({matchInfo:this.data.matchInfo,itemSum1:this.data.itemSum1,itemSum2:this.data.itemSum2,allSum2:this.data.allSum2,allSum1:this.data.allSum1})},keyClear:function(){this.setData({keySta:"0"})},changeSetWinner:function(t){var a=t.currentTarget.dataset.setIndex,s=t.currentTarget.dataset.team,n=this.data.matchInfo;n.matchSets[a].setWinner==s?n.matchSets[a].setWinner="":n.matchSets[a].setWinner=s,e(this,this.data.matchInfo,this.data.team1Plays,this.data.team2Plays),this.setData({matchInfo:n,itemSum1:this.data.itemSum1,itemSum2:this.data.itemSum2,allSum2:this.data.allSum2,allSum1:this.data.allSum1})},onLoad:function(t){if(null!=t.team1stId&&"undefined"!=t.team1stId||(t.team1stId=""),null!=t.team2ndId&&"undefined"!=t.team2ndId||(t.team2ndId=""),null!=t.team1stName&&"undefined"!=t.team1stName||(t.team1stName=""),null!=t.team2ndName&&"undefined"!=t.team2ndName||(t.team2ndName=""),t.ttap&&this.setData({dis2:"block",dis1:"none"}),!t.matchId&&"G"==t.matchType){var s=t.roundNumber,e=t.trIdx,n=t.tdIdx,c=a.prefixInteger(parseInt(s),2)+"G";c=(c+=a.prefixInteger(parseInt(e)+1,3))+"V"+a.prefixInteger(parseInt(n)+1,3),t.matchId=c}t.team1stName=decodeURI(t.team1stName),t.team2ndName=decodeURI(t.team2ndName),this.setData({parentData:t,ttap:t.ttap,advantageFlag:t.advantageFlag,isHis:t.isHis?t.isHis:"N",namelistSelfFlag:t.namelistSelfFlag?t.namelistSelfFlag:"N",trustFlag:t.trustFlag?t.trustFlag:"N",statisticsSelfFlag:t.statisticsSelfFlag?t.statisticsSelfFlag:"N"}),i(this)},onReady:function(){},onShow:function(){var t=getCurrentPages(),a=t[t.length-1],s=a.data.setIndex,e=a.data.setScore1,n=a.data.setScore2;if(console.log("setIndex",s),console.log("setScore1",e),console.log("setScore2",n),s&&null!=s){var i=this.data.matchInfo;i.matchSets[s].setScore1=e,i.matchSets[s].setScore2=n,console.log("matchInfo = ",i),this.setData({matchInfo:i})}},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/drawScoreTeam/drawScoreTeam.js'});require("pages/drawScoreTeam/drawScoreTeam.js");