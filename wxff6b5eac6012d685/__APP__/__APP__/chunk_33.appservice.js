$gwx_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_27 || [];
function gz$gwx_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'=='],[[7],[3,'scoreMode']],[1,'FINAL']])
Z([3,'m_top'])
Z([3,'setTeamStatus'])
Z([3,'winTap'])
Z([3,'team'])
Z([3,'1'])
Z([[6],[[7],[3,'matchInfo']],[3,'team1stName']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'matchType']],[1,'SUBG']],[[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'matchType']],[1,'SUBS']]])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,1]])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'2'])
Z([[6],[[7],[3,'matchInfo']],[3,'team2ndName']])
Z(z[8])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,2]])
Z([[2,'==='],[[7],[3,'haveStatistics']],[1,'Y']])
Z([a,[3,'display:'],[[7],[3,'dis2']]])
Z([[7],[3,'matchDateArray']])
Z([3,'content'])
Z([[7],[3,'matchSchedule']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'SYSADMIN']],[1,'Y']],[[2,'==='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'==='],[[7],[3,'TOURNAMENT']],[1,'Y']]])
Z([3,'num'])
Z([[6],[[7],[3,'matchInfo']],[3,'matchSets']])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'showRobScore']],[[2,'>'],[[6],[[7],[3,'item']],[3,'robScore1']],[1,0]]],[[2,'>'],[[6],[[7],[3,'item']],[3,'robScore2']],[1,0]]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'SYSADMIN']],[1,'Y']],[[2,'=='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'=='],[[7],[3,'TOURNAMENT']],[1,'Y']]])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[9])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[13])
Z(z[14])
Z(z[16])
Z(z[23])
Z(z[24])
Z(z[25])
Z([a,z[18][1],[[7],[3,'dis1']]])
Z(z[23])
Z(z[24])
Z([[2,'>'],[[6],[[6],[[7],[3,'matchInfo']],[3,'matchSets']],[3,'length']],[1,1]])
Z([3,'m_statistics_content'])
Z([[2,'>'],[[6],[[7],[3,'faqiu']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'jieqiu']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'fenshu']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'jushu']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_27=true;
var x=['./pages/drawScore/drawScore.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_27_1()
var cJK=_n('view')
_rz(z,cJK,'class',0,e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,1,e,s,gg)){hKK.wxVkey=1
var cMK=_n('view')
_rz(z,cMK,'class',2,e,s,gg)
var oNK=_mz(z,'view',['bindlongpress',3,'bindtap',1,'class',2,'data-num',3,'data-team-name',4],[],e,s,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,8,e,s,gg)){lOK.wxVkey=1
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,9,e,s,gg)){aPK.wxVkey=1
}
lOK.wxXCkey=1
aPK.wxXCkey=1
_(cMK,oNK)
var tQK=_mz(z,'view',['bindlongpress',10,'bindtap',1,'class',2,'data-num',3,'data-team-name',4],[],e,s,gg)
var eRK=_v()
_(tQK,eRK)
if(_oz(z,15,e,s,gg)){eRK.wxVkey=1
}
var bSK=_v()
_(tQK,bSK)
if(_oz(z,16,e,s,gg)){bSK.wxVkey=1
}
eRK.wxXCkey=1
bSK.wxXCkey=1
_(cMK,tQK)
_(hKK,cMK)
var oLK=_v()
_(hKK,oLK)
if(_oz(z,17,e,s,gg)){oLK.wxVkey=1
}
var oTK=_n('view')
_rz(z,oTK,'style',18,e,s,gg)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,19,e,s,gg)){xUK.wxVkey=1
}
var fWK=_n('view')
_rz(z,fWK,'class',20,e,s,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,21,e,s,gg)){cXK.wxVkey=1
var hYK=_v()
_(cXK,hYK)
if(_oz(z,22,e,s,gg)){hYK.wxVkey=1
}
hYK.wxXCkey=1
}
var oZK=_v()
_(fWK,oZK)
var c1K=function(l3K,o2K,a4K,gg){
var e6K=_v()
_(a4K,e6K)
if(_oz(z,25,l3K,o2K,gg)){e6K.wxVkey=1
}
e6K.wxXCkey=1
return a4K
}
oZK.wxXCkey=2
_2z(z,24,c1K,e,s,gg,oZK,'item','num','')
cXK.wxXCkey=1
_(oTK,fWK)
var oVK=_v()
_(oTK,oVK)
if(_oz(z,26,e,s,gg)){oVK.wxVkey=1
}
xUK.wxXCkey=1
oVK.wxXCkey=1
_(hKK,oTK)
oLK.wxXCkey=1
}
else{hKK.wxVkey=2
var b7K=_n('view')
_rz(z,b7K,'class',27,e,s,gg)
var o8K=_mz(z,'view',['bindlongpress',28,'bindtap',1,'class',2,'data-num',3,'data-team-name',4],[],e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,33,e,s,gg)){x9K.wxVkey=1
}
x9K.wxXCkey=1
_(b7K,o8K)
var o0K=_mz(z,'view',['bindlongpress',34,'bindtap',1,'class',2,'data-num',3,'data-team-name',4],[],e,s,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,39,e,s,gg)){fAL.wxVkey=1
}
fAL.wxXCkey=1
_(b7K,o0K)
_(hKK,b7K)
var cBL=_v()
_(hKK,cBL)
var hCL=function(cEL,oDL,oFL,gg){
var aHL=_v()
_(oFL,aHL)
if(_oz(z,42,cEL,oDL,gg)){aHL.wxVkey=1
}
aHL.wxXCkey=1
return oFL
}
cBL.wxXCkey=2
_2z(z,41,hCL,e,s,gg,cBL,'item','num','')
}
var tIL=_n('view')
_rz(z,tIL,'style',43,e,s,gg)
var eJL=_v()
_(tIL,eJL)
var bKL=function(xML,oLL,oNL,gg){
var cPL=_v()
_(oNL,cPL)
if(_oz(z,46,xML,oLL,gg)){cPL.wxVkey=1
}
cPL.wxXCkey=1
return oNL
}
eJL.wxXCkey=2
_2z(z,45,bKL,e,s,gg,eJL,'item','num','')
var hQL=_n('view')
_rz(z,hQL,'class',47,e,s,gg)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,48,e,s,gg)){oRL.wxVkey=1
}
var cSL=_v()
_(hQL,cSL)
if(_oz(z,49,e,s,gg)){cSL.wxVkey=1
}
var oTL=_v()
_(hQL,oTL)
if(_oz(z,50,e,s,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(hQL,lUL)
if(_oz(z,51,e,s,gg)){lUL.wxVkey=1
}
oRL.wxXCkey=1
cSL.wxXCkey=1
oTL.wxXCkey=1
lUL.wxXCkey=1
_(tIL,hQL)
_(cJK,tIL)
hKK.wxXCkey=1
_(r,cJK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/drawScore/drawScore.wxml'] = [$gwx_XC_27, './pages/drawScore/drawScore.wxml'];else __wxAppCode__['pages/drawScore/drawScore.wxml'] = $gwx_XC_27( './pages/drawScore/drawScore.wxml' );
	;__wxRoute = "pages/drawScore/drawScore";__wxRouteBegin = true;__wxAppCurrentFile__="pages/drawScore/drawScore.js";define("pages/drawScore/drawScore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../utils/util.js"),e=function(t,a,e,s,i){t.data.itemSum1=0,t.data.itemSum2=0,t.data.allSum2=0,t.data.allSum1=0;for(var c=0;c<a.matchSets.length;c++){var n=a.matchSets[c];!a.id&&i&&(n.team1stId=a.team1stId,n.team1stName=a.team1stName,n.team2ndId=a.team2ndId,n.team2ndName=a.team2ndName),1==n.setWinner&&t.data.allSum1++,2==n.setWinner&&t.data.allSum2++,t.data.itemSum1+=parseInt(null==n.setScore1||""==n.setScore1?"0":n.setScore1),t.data.itemSum2+=parseInt(null==n.setScore2||""==n.setScore2?"0":n.setScore2)}i||(1==t.data.curSum?t.data.allSum1!=t.data.allSum2?"LIVE"!=t.data.scoreMode&&"S"!=t.data.matchInfo.matchStatus&&(t.data.allSum1>t.data.allSum2?a.winner=1:a.winner=2):a.winner=null:t.data.itemSum1!=t.data.itemSum2?"LIVE"!=t.data.scoreMode&&"S"!=t.data.matchInfo.matchStatus&&(t.data.itemSum1>t.data.itemSum2?a.winner=1:a.winner=2):a.winner=null)},s=function(t,a,e,s){s?wx.showModal({title:s+"是否继续提交？",content:"",complete:function(s){s.cancel||s.confirm&&wx.showModal({title:a,content:"",complete:function(a){a.cancel||a.confirm&&(t.data.matchInfo.winner=e,i(t,null))}})}}):wx.showModal({title:a,content:"",complete:function(a){a.cancel||a.confirm&&(t.data.matchInfo.winner=e,i(t,null))}})},i=function(e,s){var i=e.data.matchInfo;i.itemType=e.data.parentData.itemType,1==e.data.curSum?(i.accountMode="SET",i.score1=e.data.allSum1,i.score2=e.data.allSum2):(i.accountMode="SCORE",i.score1=e.data.itemSum1,i.score2=e.data.itemSum2);var c=t.globalData.url+"xqwl-integral/api/matchinfo/saveIndividualMatchInfoData";"Y"==e.data.vipFlag&&(console.log("进入专线模式"),c=t.globalData.url+"xqwl-club/api/matchinfo/saveIndividualMatchInfoData"),a.post(c,i,(function(t){if(t.data.result){if("SUBG"==e.data.matchInfo.matchType||"SUBS"==e.data.matchInfo.matchType){var a=getCurrentPages();a[a.length-2].setData({setIndex:e.data.setIndex,setScore1:e.data.matchInfo.score1,setScore2:e.data.matchInfo.score2})}wx.navigateBack({delta:1})}else wx.showModal({title:"提示",content:"保存失败",showCancel:!1,success:function(t){}})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)},c=function(e,s,i){var c=e.data.matchInfo.tournamentId,o=e.data.matchInfo.itemId,r=e.data.matchInfo.id,d=t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTimeAndStatus";"Y"==e.data.vipFlag&&(console.log("进入专线模式"),d=t.globalData.url+"xqwl-club/api/matchinfo/setMatchTimeAndStatus"),a.requestGet(d,{tournamentId:c,itemId:o,matchId:r,type:s,value:i},(function(t){console.log(t),t.data&&200==t.data.code&&n(e)}))},n=function(s){var i=null,c=null,n=null,r=null,d=0,l=0,m=s.data.parentData.matchId;if(s.data.parentData.tts){var h=parseInt(s.data.parentData.idx);i=s.data.parentData.team1stId,c=s.data.parentData.team1stName,n=s.data.parentData.team2ndId,r=s.data.parentData.team2ndName,d=2*h+1,l=2*h+2}else parseInt(s.data.parentData.trIdx)<parseInt(s.data.parentData.tdIdx)?(i=s.data.parentData.team1stId,c=s.data.parentData.team1stName,n=s.data.parentData.team2ndId,r=s.data.parentData.team2ndName,d=parseInt(s.data.parentData.trIdx)+1,l=parseInt(s.data.parentData.tdIdx)+1):(n=s.data.parentData.team1stId,r=s.data.parentData.team1stName,i=s.data.parentData.team2ndId,c=s.data.parentData.team2ndName,d=parseInt(s.data.parentData.tdIdx)+1,l=parseInt(s.data.parentData.trIdx)+1),c=c.replace("\n","/"),r=r.replace("\n","/");var u=t.globalData.url+"tp-base/api/matchinfo/loadTeamMatchInfoData";"Y"==s.data.vipFlag&&(console.log("进入专线模式"),u=t.globalData.url+"xqwl-club/api/matchinfo/loadTeamMatchInfoData"),a.post(u,{sessionCode:s.globalData.sessionCode,tournamentId:s.data.parentData.tournamentId,itemId:s.data.parentData.itemId,id:s.data.parentData.id,team1stId:i,team1stName:c,team2ndId:n,team2ndName:r,matchId:m},(function(t){if(t.data){var a=t.data.matchInfo;a.team1stName=decodeURI(a.team1stName),a.team1stName=a.team1stName.replace("%2F","/"),a.team2ndName=decodeURI(a.team2ndName),a.team2ndName=a.team2ndName.replace("%2F","/");a.id||(a.matchType=s.data.parentData.matchType,a.roundNumber=s.data.parentData.roundNumber,a.itemType=s.data.parentData.itemType,a.team1stId=i,a.team1stName=c,a.team2ndId=n,a.team2ndName=r,a.team1stPosition=d,a.team2ndPosition=l),o(s,a);for(var m=0;m<a.matchSets.length;m++){var h=a.matchSets[m],u=!1;(h.robScore1>0||h.robScore2>0)&&(u=!0),h.showRobScore=u}var S=t.data.team1plays,I=t.data.team2plays;e(s,a,0,0,!0),a.team1plays=null,a.team2plays=null;var f=a.matchStartTime;f&&(f=f.substring(11,19));var p=a.matchEndTime;p&&(p=p.substring(11,19));var T=a.matchDuration;if(console.log("matchDuration1 = "+T),T&&T>60&&(T=function(t){var a=parseInt(t),e=0,s=0;a>60&&(e=parseInt(a/60),a=parseInt(a%60),e>60&&(s=parseInt(e/60),e=parseInt(e%60)));var i=parseInt(a)+"秒";return e>0&&(i=parseInt(e)+"分"+i),s>0&&(i=parseInt(s)+"小时"+i),console.log(),i}(T)),console.log("matchDuration2 = "+T),"S"==a.matchStatus&&"Y"==s.data.advantageFlag){s.setData({scoreMode:"LIVE"})}var x=a.accountMode?"SET"==a.accountMode?1:2:a.matchSets.length>1?1:2;s.setData({matchInfo:a,matchSchedule:t.data.matchSchedule,SYSADMIN:t.data.SYSADMIN,TOUROWNER:t.data.TOUROWNER,TOURNAMENT:t.data.TOURNAMENT,haveStatistics:"PDA_V2"==a.remarks?"Y":"N",scheduleShow:t.data.scheduleShow,curSum:x,itemSum1:s.data.itemSum1,itemSum2:s.data.itemSum2,allSum2:s.data.allSum2,allSum1:s.data.allSum1,team1Plays:S,team2Plays:I,matchDateIndex:0,courtIndex:0,matchTimeHourIndex:0,matchTimeMinIndex:0,matchTimeTypeIndex:0,matchSortIndex:0,matchStartTime:f,matchEndTime:p,matchDuration:T,hiddenTimeView:s.data.hiddenTimeView})}}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)},o=function(t,a){var e=a;if(e){var s={},i=parseInt(e.statistics1stAces?e.statistics1stAces:"0"),c=parseInt(e.statistics2ndAces?e.statistics2ndAces:"0"),n=i+c;if(0==n)(s={title:"ACES",lTxt:"0",rTxt:"0"}).lpercent=parseInt(s.lTxt),s.rpercent=parseInt(s.rTxt);else{var o=i/n*100,r=c/n*100;(s={title:"ACES",lTxt:e.statistics1stAces?e.statistics1stAces:"0",rTxt:e.statistics2ndAces?e.statistics2ndAces:"0"}).lpercent=o.toFixed(2),s.rpercent=r.toFixed(2)}var d={},l=parseInt(e.statistics1stDf?e.statistics1stDf:"0"),m=parseInt(e.statistics2ndDf?e.statistics2ndDf:"0"),h=l+m;if(0==h)(d={title:"双误",lTxt:"0",rTxt:"0"}).lpercent=parseInt(d.lTxt),d.rpercent=parseInt(d.rTxt);else{var u=l/h*100,S=m/h*100;(d={title:"双误",lTxt:e.statistics1stDf?e.statistics1stDf:"0",rTxt:e.statistics2ndDf?e.statistics2ndDf:"0"}).lpercent=u.toFixed(2),d.rpercent=S.toFixed(2)}var I={title:"一发成功率",lTxt:e.statistics1stFsPct?e.statistics1stFsPct:"0",rTxt:e.statistics2ndFsPct?e.statistics2ndFsPct:"0"};I.lpercent=parseInt("0"==I.lTxt?0:I.lTxt.split("(")[1].split("%")[0]),I.rpercent=parseInt("0"==I.rTxt?0:I.rTxt.split("(")[1].split("%")[0]);var f={title:"二发成功率",lTxt:e.statistics1stSsPct?e.statistics1stSsPct:"0",rTxt:e.statistics2ndSsPct?e.statistics2ndSsPct:"0"};f.lpercent=parseInt("0"==f.lTxt?0:f.lTxt.split("(")[1].split("%")[0]),f.rpercent=parseInt("0"==f.rTxt?0:f.rTxt.split("(")[1].split("%")[0]);var p={title:"一发得分率",lTxt:e.statistics1stFsWonPct?e.statistics1stFsWonPct:"0",rTxt:e.statistics2ndFsWonPct?e.statistics2ndFsWonPct:"0"};p.lpercent=parseInt("0"==p.lTxt?0:p.lTxt.split("(")[1].split("%")[0]),p.rpercent=parseInt("0"==p.rTxt?0:p.rTxt.split("(")[1].split("%")[0]);var T={title:"二发得分率",lTxt:e.statistics1stSsWonPct?e.statistics1stSsWonPct:"0",rTxt:e.statistics2ndSsWonPct?e.statistics2ndSsWonPct:"0"};T.lpercent=parseInt("0"==T.lTxt?0:T.lTxt.split("(")[1].split("%")[0]),T.rpercent=parseInt("0"==T.rTxt?0:T.rTxt.split("(")[1].split("%")[0]);var x={title:"发球得分率",lTxt:e.statistics1stSrvWonPct?e.statistics1stSrvWonPct:"0",rTxt:e.statistics2ndSrvWonPct?e.statistics2ndSrvWonPct:"0"};x.lpercent=parseInt("0"==x.lTxt?0:x.lTxt.split("(")[1].split("%")[0]),x.rpercent=parseInt("0"==x.rTxt?0:x.rTxt.split("(")[1].split("%")[0]);var g={title:"成功破发率",lTxt:e.statistics1stBrkWonPct?e.statistics1stBrkWonPct:"0",rTxt:e.statistics2ndBrkWonPct?e.statistics2ndBrkWonPct:"0"};g.lpercent=parseInt("0"==g.lTxt?0:g.lTxt.split("(")[1].split("%")[0]),g.rpercent=parseInt("0"==g.rTxt?0:g.rTxt.split("(")[1].split("%")[0]);var v={title:"一发接球得分率",lTxt:e.statistics1stFsretWonPct?e.statistics1stFsretWonPct:"0",rTxt:e.statistics2ndFsretWonPct?e.statistics2ndFsretWonPct:"0"};v.lpercent=parseInt("0"==v.lTxt?0:v.lTxt.split("(")[1].split("%")[0]),v.rpercent=parseInt("0"==v.rTxt?0:v.rTxt.split("(")[1].split("%")[0]);var P={title:"二发接球得分率",lTxt:e.statistics1stSsretWonPct?e.statistics1stSsretWonPct:"0",rTxt:e.statistics2ndSsretWonPct?e.statistics2ndSsretWonPct:"0"};P.lpercent=parseInt("0"==P.lTxt?0:P.lTxt.split("(")[1].split("%")[0]),P.rpercent=parseInt("0"==P.rTxt?0:P.rTxt.split("(")[1].split("%")[0]);var N={title:"挽回破发点",lTxt:e.statistics1stBrkSvPct?e.statistics1stBrkSvPct:"0",rTxt:e.statistics2ndBrkSvPct?e.statistics2ndBrkSvPct:"0"};N.lpercent=parseInt("0"==N.lTxt?0:N.lTxt.split("(")[1].split("%")[0]),N.rpercent=parseInt("0"==N.rTxt?0:N.rTxt.split("(")[1].split("%")[0]);var D={title:"接发球得分率",lTxt:e.statistics1stRetWonPct?e.statistics1stRetWonPct:"0",rTxt:e.statistics2ndRetWonPct?e.statistics2ndRetWonPct:"0"};D.lpercent=parseInt("0"==D.lTxt?0:D.lTxt.split("(")[1].split("%")[0]),D.rpercent=parseInt("0"==D.rTxt?0:D.rTxt.split("(")[1].split("%")[0]);var w={},b=parseInt(e.statistics1stTotWonPct?e.statistics1stTotWonPct:"0"),W=parseInt(e.statistics2ndTotWonPct?e.statistics2ndTotWonPct:"0"),M=b+W;if(0==M)(w={title:"总得分",lTxt:"0",rTxt:"0"}).lpercent=parseInt(w.lTxt),w.rpercent=parseInt(w.rTxt);else{var y=b/M*100,F=W/M*100;(w={title:"总得分",lTxt:e.statistics1stTotWonPct?e.statistics1stTotWonPct:"0",rTxt:e.statistics2ndTotWonPct?e.statistics2ndTotWonPct:"0"}).lpercent=y.toFixed(2),w.rpercent=F.toFixed(2)}var C={title:"一区得分率",lTxt:e.statistics1stCdWonPct?e.statistics1stCdWonPct:"0",rTxt:e.statistics2ndCdWonPct?e.statistics2ndCdWonPct:"0"};C.lpercent=parseInt(C.lTxt),C.rpercent=parseInt(C.rTxt);var R={title:"二区得分率",lTxt:e.statistics1stCaWonPct?e.statistics1stCaWonPct:"0",rTxt:e.statistics2ndCaWonPct?e.statistics2ndCaWonPct:"0"};R.lpercent=parseInt(R.lTxt),R.rpercent=parseInt(R.rTxt);var k={title:"发球局胜率",lTxt:e.statistics1stSrvgamesWonPct?e.statistics1stSrvgamesWonPct:"0",rTxt:e.statistics2ndSrvgamesWonPct?e.statistics2ndSrvgamesWonPct:"0"};k.lpercent=parseInt("0"==k.lTxt?0:k.lTxt.split("(")[1].split("%")[0]),k.rpercent=parseInt("0"==k.rTxt?0:k.rTxt.split("(")[1].split("%")[0]);var A={title:"接球局胜率",lTxt:e.statistics1stRetgamesWonPct?e.statistics1stRetgamesWonPct:"0",rTxt:e.statistics2ndRetgamesWonPct?e.statistics2ndRetgamesWonPct:"0"};A.lpercent=parseInt("0"==A.lTxt?0:A.lTxt.split("(")[1].split("%")[0]),A.rpercent=parseInt("0"==A.rTxt?0:A.rTxt.split("(")[1].split("%")[0]);var q={title:"总局数胜率",lTxt:e.statistics1stTotgamesWonPct?e.statistics1stTotgamesWonPct:"0",rTxt:e.statistics2ndTotgamesWonPct?e.statistics2ndTotgamesWonPct:"0"};q.lpercent=parseInt("0"==q.lTxt?0:q.lTxt.split("(")[1].split("%")[0]),q.rpercent=parseInt("0"==q.rTxt?0:q.rTxt.split("(")[1].split("%")[0]);var E=[s,d,I,f,p,T,x],B=[D],O=[g,N,C,R,w];t.setData({faqiu:E,jieqiu:B,fenshu:O})}};Page({data:{scoreIndex:[0,0],keySta:0,changeTimeStatus:!1,changeTimeType:"",today:"",newTime:"",parentData:null,matchInfo:null,statisticsIndex:0,allSum1:0,allSum2:0,itemSum1:0,itemSum2:0,curSum:1,courtIndex:0,matchDateIndex:0,matchTimeHourIndex:0,matchTimeMinIndex:0,matchTimeTypeIndex:0,matchSortIndex:0,hiddenTimeView:!0,advantageFlag:"",scoreMode:"FINAL",currentSet:0,stack:[],lstUndo:["0 - 0","0 - 0","0 - 0"],dis1:"block",dis2:"none",ttap:"",teamStatusArr:["赛中退赛 Ret.","赛前退赛 W/O","清除退赛状态","清除选手/队伍名","双方赛前退赛"]},globalData:{userInfo:null,sessionCode:null},tapswitch:function(e){var s=this;this.setData({ttap:e.currentTarget.dataset.ttap}),"score"===this.data.ttap?this.setData({dis2:"block",dis1:"none"}):(this.setData({dis1:"block",dis2:"none"}),a.requestGet(t.globalData.url+"xqwl-integral/api/matchstatistics/statisticsSession",{tournamentId:s.data.parentData.tournamentId,matchId:s.data.parentData.matchId,itemId:s.data.parentData.itemId},(function(t){o(s,t.data.data);var e=a.isNull(a.isNull(t.data.data.statistics1stAces).match(/(\S*)%/))[1],i=a.isNull(a.isNull(t.data.data.statistics2ndAces).match(/(\S*)%/))[1],c=a.isNull(a.isNull(t.data.data.statistics1stDf).match(/(\S*)%/))[1],n=a.isNull(a.isNull(t.data.data.statistics2ndDf).match(/(\S*)%/))[1],r=a.isNull(a.isNull(t.data.data.statistics1stFsPct).match(/(\S*)%/))[1],d=a.isNull(a.isNull(t.data.data.statistics2ndFsPct).match(/(\S*)%/))[1],l=a.isNull(a.isNull(t.data.data.statistics1stSsPct).match(/(\S*)%/))[1],m=a.isNull(a.isNull(t.data.data.statistics2ndSsPct).match(/(\S*)%/))[1],h=a.isNull(a.isNull(t.data.data.statistics1stFsWonPct).match(/(\S*)%/))[1],u=a.isNull(a.isNull(t.data.data.statistics2ndFsWonPct).match(/(\S*)%/))[1],S=a.isNull(a.isNull(t.data.data.statistics1stSsWonPct).match(/(\S*)%/))[1],I=a.isNull(a.isNull(t.data.data.statistics2ndSsWonPct).match(/(\S*)%/))[1],f=a.isNull(a.isNull(t.data.data.statistics1stBrkWonPct).match(/(\S*)%/))[1],p=a.isNull(a.isNull(t.data.data.statistics2ndBrkWonPct).match(/(\S*)%/))[1],T=a.isNull(a.isNull(t.data.data.statistics1stFsretWonPct).match(/(\S*)%/))[1],x=a.isNull(a.isNull(t.data.data.statistics2ndFsretWonPct).match(/(\S*)%/))[1],g=a.isNull(a.isNull(t.data.data.statistics1stSsretWonPct).match(/(\S*)%/))[1],v=a.isNull(a.isNull(t.data.data.statistics2ndSsretWonPct).match(/(\S*)%/))[1],P=a.isNull(a.isNull(t.data.data.statistics1stBrkSvPct).match(/(\S*)%/))[1],N=a.isNull(a.isNull(t.data.data.statistics2ndBrkSvPct).match(/(\S*)%/))[1],D=a.isNull(a.isNull(t.data.data.statistics1stSrvWonPct).match(/(\S*)%/))[1],w=a.isNull(a.isNull(t.data.data.statistics2ndSrvWonPct).match(/(\S*)%/))[1],b=a.isNull(a.isNull(t.data.data.statistics1stRetWonPct).match(/(\S*)%/))[1],W=a.isNull(a.isNull(t.data.data.statistics2ndRetWonPct).match(/(\S*)%/))[1],M=a.isNull(a.isNull(t.data.data.statistics1stTotWonPct).match(/(\S*)%/))[1],y=a.isNull(a.isNull(t.data.data.statistics2ndTotWonPct).match(/(\S*)%/))[1],F=a.isNull(a.isNull(t.data.data.statistics1stSrvgamesWonPct).match(/(\S*)%/))[1],C=a.isNull(a.isNull(t.data.data.statistics2ndSrvgamesWonPct).match(/(\S*)%/))[1],R=a.isNull(a.isNull(t.data.data.statistics1stRetgamesWonPct).match(/(\S*)%/))[1],k=a.isNull(a.isNull(t.data.data.statistics2ndRetgamesWonPct).match(/(\S*)%/))[1],A=a.isNull(a.isNull(t.data.data.statistics1stTotgamesWonPct).match(/(\S*)%/))[1],q=a.isNull(a.isNull(t.data.data.statistics2ndTotgamesWonPct).match(/(\S*)%/))[1],E=a.isNull(a.isNull(t.data.data.statistics1stCdWonPct).match(/(\S*)%/))[1],B=a.isNull(a.isNull(t.data.data.statistics2ndCdWonPct).match(/(\S*)%/))[1],O=a.isNull(a.isNull(t.data.data.statistics1stCaWonPct).match(/(\S*)%/))[1],U=a.isNull(a.isNull(t.data.data.statistics2ndCaWonPct).match(/(\S*)%/))[1];s.setData({statistics:t.data.data,statistics1stAces:e,statistics2ndAces:i,statistics1stDf:c,statistics2ndDf:n,statistics1stFsPct:r,statistics2ndFsPct:d,statistics1stSsPct:l,statistics2ndSsPct:m,statistics1stFsWonPct:h,statistics2ndFsWonPct:u,statistics1stSsWonPct:S,statistics2ndSsWonPct:I,statistics1stBrkWonPct:f,statistics2ndBrkWonPct:p,statistics1stFsretWonPct:T,statistics2ndFsretWonPct:x,statistics1stSsretWonPct:g,statistics2ndSsretWonPct:v,statistics1stBrkSvPct:P,statistics2ndBrkSvPct:N,statistics1stSrvWonPct:D,statistics2ndSrvWonPct:w,statistics1stRetWonPct:b,statistics2ndRetWonPct:W,statistics1stTotWonPct:M,statistics2ndTotWonPct:y,statistics1stSrvgamesWonPct:F,statistics2ndSrvgamesWonPct:C,statistics1stRetgamesWonPct:R,statistics2ndRetgamesWonPct:k,statistics1stTotgamesWonPct:A,statistics2ndTotgamesWonPct:q,statistics1stCdWonPct:E,statistics2ndCdWonPct:B,statistics1stCaWonPct:O,statistics2ndCaWonPct:U})})))},panTap:function(t){var a=t.currentTarget.dataset.num;this.data.curSum=a,e(this,this.data.matchInfo,this.data.team1Plays,this.data.team2Plays),this.setData({curSum:a,matchInfo:this.data.matchInfo})},scheduleTap:function(t){var a=t.currentTarget.dataset.editFlag,e="../schedule/schedule?id="+this.data.matchSchedule.tournamentId+"&isHis="+this.data.isHis+"&day="+this.data.matchSchedule.scheduleDay+"&court="+this.data.matchSchedule.scheduleCourtId+"&matchInfoId="+this.data.matchInfo.id+"&editFlag="+a+"&teamId="+this.data.matchInfo.id;wx.navigateTo({url:e})},statisticsTap:function(e){var s=this,i=e.currentTarget.dataset.num;0==i?a.requestGet(t.globalData.url+"xqwl-integral/api/matchstatistics/statisticsSession",{tournamentId:s.data.parentData.tournamentId,matchId:s.data.parentData.matchId,itemId:s.data.parentData.itemId},(function(t){o(s,t.data.data)})):a.requestGet(t.globalData.url+"xqwl-integral/api/matchsetstatistics/statisticsBureau",{tournamentId:s.data.parentData.tournamentId,matchId:s.data.parentData.matchId,itemId:s.data.parentData.itemId,currentSet:i},(function(t){o(s,t.data.data)})),this.setData({statisticsIndex:i})},winTap:function(e){var s=this,i=this,c=e.currentTarget.dataset.num,n=this.data.matchInfo.winner,o="";o=1==c?1==n?null:1:2==n?null:2,console.log("newWinner="+o),o?wx.showModal({title:"确认【"+(1==o?this.data.matchInfo.team1stName:this.data.matchInfo.team2ndName)+"】获胜吗？",content:"",complete:function(e){if(!e.cancel&&e.confirm){1==i.data.curSum?(i.data.matchInfo.accountMode="SET",i.data.matchInfo.score1=i.data.allSum1,i.data.matchInfo.score2=i.data.allSum2):(i.data.matchInfo.accountMode="SCORE",i.data.matchInfo.score1=i.data.itemSum1,i.data.matchInfo.score2=i.data.itemSum2),i.data.matchInfo.winner=o;var c=t.globalData.url+"xqwl-integral/api/matchinfo/saveIndividualMatchInfoData";return"Y"==i.data.vipFlag&&(console.log("进入专线模式"),c=t.globalData.url+"xqwl-club/api/matchinfo/saveIndividualMatchInfoData"),void a.post(c,s.data.matchInfo,(function(t){t.data.result?wx.navigateBack({delta:1}):wx.showModal({title:"提示",content:"保存失败",showCancel:!1,success:function(t){}})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)}}}):(i.data.matchInfo.winner=o,i.setData({matchInfo:i.data.matchInfo}))},changeScoreMode:function(){var t=this.data.scoreMode;"LIVE"==(t="LIVE"==t?"FINAL":"LIVE")&&this.pushStack(),this.setData({scoreMode:t})},selectSet:function(t){var a=t.currentTarget.dataset.setIndex;this.setData({currentSet:a})},pushStack:function(){console.log("------------------------");var t=this.data.currentSet,a=this.data.stack,e=new Object;e.currentSet=t;var s=JSON.parse(JSON.stringify(this.data.matchInfo.matchSets));e.matchSets=s,a.push(e),this.updateUndoList(),this.setData({stack:a})},updateUndoList:function(){var t=this.data.lstUndo,a=this.data.stack,e=this.data.currentSet;if(a.length>=3){var s=a[a.length-3].matchSets[e];t[0]=s.showRobScore?(s.robScore1?s.robScore1:"0")+" - "+(s.robScore2?s.robScore2:"0"):(s.setScore1?s.setScore1:"0")+" - "+(s.setScore2?s.setScore2:"0"),s=a[a.length-2].matchSets[e],t[1]=s.showRobScore?(s.robScore1?s.robScore1:"0")+" - "+(s.robScore2?s.robScore2:"0"):(s.setScore1?s.setScore1:"0")+" - "+(s.setScore2?s.setScore2:"0"),s=a[a.length-1].matchSets[e],t[2]=s.showRobScore?(s.robScore1?s.robScore1:"0")+" - "+(s.robScore2?s.robScore2:"0"):(s.setScore1?s.setScore1:"0")+" - "+(s.setScore2?s.setScore2:"0")}else{if(t[0]="0 - 0",t[1]="0 - 0",t[2]="0 - 0",a.length>=1){var i=a[0].matchSets[e];t[0]=i.showRobScore?(i.robScore1?i.robScore1:"0")+" - "+(i.robScore2?i.robScore2:"0"):(i.setScore1?i.setScore1:"0")+" - "+(i.setScore2?i.setScore2:"0")}if(a.length>=2){var c=a[1].matchSets[e];t[1]=c.showRobScore?(c.robScore1?c.robScore1:"0")+" - "+(c.robScore2?c.robScore2:"0"):(c.setScore1?c.setScore1:"0")+" - "+(c.setScore2?c.setScore2:"0")}}this.setData({lstUndo:t})},doUndo:function(s){var i=this.data.stack;if(!(i.length<2)){i.pop(),this.updateUndoList();for(var c=i[i.length-1].matchSets,n=this.data.matchInfo,o=i[i.length-1].currentSet,r=0;r<n.matchSets.length;r++)n.matchSets[r].robScore1=c[r].robScore1,n.matchSets[r].robScore2=c[r].robScore2,n.matchSets[r].setScore1=c[r].setScore1,n.matchSets[r].setScore2=c[r].setScore2,n.matchSets[r].showRobScore=c[r].showRobScore;e(this,n,this.data.team1Plays,this.data.team2Plays),n.winner=null,this.setData({stack:i,currentSet:o,matchInfo:n,itemSum1:this.data.itemSum1,itemSum2:this.data.itemSum2,allSum2:this.data.allSum2,allSum1:this.data.allSum1}),1==this.data.curSum?(n.accountMode="SET",n.score1=this.data.allSum1,n.score2=this.data.allSum2):(n.accountMode="SCORE",n.score1=this.data.itemSum1,n.score2=this.data.itemSum2);var d=t.globalData.url+"xqwl-integral/api/matchinfo/saveIndividualMatchInfoData";"Y"==this.data.vipFlag&&(console.log("进入专线模式"),d=t.globalData.url+"xqwl-club/api/matchinfo/saveIndividualMatchInfoData"),a.post(d,n,(function(t){t.data.result||wx.showModal({title:"提示",content:"保存失败",showCancel:!1,success:function(t){}})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)}},addScore:function(s){0==this.data.stack.length&&this.pushStack();var i=s.currentTarget.dataset.num,c=this.data.currentSet,n=this.data.matchInfo.matchSets[c];1==i?n.showRobScore?(n.robScore1=Number(n.robScore1?n.robScore1:0)+1,n.robScore2=n.robScore2?n.robScore2:0):(n.setScore1=Number(n.setScore1?n.setScore1:0)+1,n.setScore2=n.setScore2?n.setScore2:0):n.showRobScore?(n.robScore2=Number(n.robScore2?n.robScore2:0)+1,n.robScore1=n.robScore1?n.robScore1:0):(n.setScore2=Number(n.setScore2?n.setScore2:0)+1,n.setScore1=n.setScore1?n.setScore1:0),this.pushStack();var o=this.data.matchInfo;e(this,o,this.data.team1Plays,this.data.team2Plays),o.winner=null,this.setData({matchInfo:o,itemSum1:this.data.itemSum1,itemSum2:this.data.itemSum2,allSum2:this.data.allSum2,allSum1:this.data.allSum1}),1==this.data.curSum?(o.accountMode="SET",o.score1=this.data.allSum1,o.score2=this.data.allSum2):(o.accountMode="SCORE",o.score1=this.data.itemSum1,o.score2=this.data.itemSum2);var r=t.globalData.url+"xqwl-integral/api/matchinfo/saveIndividualMatchInfoData";"Y"==this.data.vipFlag&&(console.log("进入专线模式"),r=t.globalData.url+"xqwl-club/api/matchinfo/saveIndividualMatchInfoData"),a.post(r,o,(function(t){t.data.result||wx.showModal({title:"提示",content:"保存失败",showCancel:!1,success:function(t){}})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)},setMatchTime:function(t){var a=t.currentTarget.dataset.type;"START"==a&&"Y"==this.data.advantageFlag&&(this.pushStack(),this.setData({scoreMode:"LIVE"})),c(this,a,"")},changeMatchTime:function(t){if("Y"!=!this.data.SYSADMIN||"Y"!=!this.data.TOUROWNER||"Y"!=!this.data.TOURNAMENT){var a=t.currentTarget.dataset.type,e=new Date,s=e.getMonth()>9?e.getMonth()+1:"0"+(e.getMonth()+1),i=e.getDate()>9?e.getDate():"0"+e.getDate(),c=e.getFullYear()+"-"+s+"-"+i,n="START"==a?this.data.matchStartTime:this.data.matchEndTime;this.setData({changeTimeStatus:!0,changeTimeType:a,today:c,newTime:n})}},doChangeTime:function(t){console.log("修改比赛开始结束时间");var a=this.data.today+" "+this.data.newTime;console.log("新时间："+a),c(this,this.data.changeTimeType,a),this.cancelChangeTime()},cancelChangeTime:function(t){this.setData({changeTimeStatus:!1,changeTimeType:"",newTime:""})},bindDateChange:function(t){console.log("更改后的日期为",t.detail.value),this.setData({today:t.detail.value})},bindTimeChange:function(t){console.log("更改后的时间为",t.detail.value),this.setData({newTime:t.detail.value+":00"})},clearMatchTime:function(t){var a=this;wx.showModal({content:"确定要清除比赛比分、时间及状态吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&c(a,"STATUS","")}})},setTeamStatus:function(e){var s=this,i=e.currentTarget.dataset.num,c=e.currentTarget.dataset.teamName;wx.showActionSheet({alertText:"设置队伍状态",itemList:s.data.teamStatusArr,success:function(e){var n=e.tapIndex;0==n?wx.showModal({content:"确定要设置"+c+"赛中退赛（Ret.）吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){if(e.confirm){var c=s.data.matchInfo.tournamentId,n=s.data.matchInfo.itemId,o=s.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:c,itemId:n,matchId:o,team:i,teamStatus:"Ret."},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):1==n?wx.showModal({content:"确定要设置"+c+"赛前退赛（W/O）吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){if(e.confirm){var c=s.data.matchInfo.tournamentId,n=s.data.matchInfo.itemId,o=s.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:c,itemId:n,matchId:o,team:i,teamStatus:"W/O"},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):2==n?wx.showModal({content:"确定要清空"+c+"退赛状态吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){if(e.confirm){var c=s.data.matchInfo.tournamentId,n=s.data.matchInfo.itemId,o=s.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:c,itemId:n,matchId:o,team:i,teamStatus:""},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):3==n?wx.showModal({content:"确定要清除选手/队伍名称吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){if(e.confirm){var c=s.data.matchInfo.tournamentId,n=s.data.matchInfo.itemId,o=s.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/delMatchData",{tournamentId:c,itemId:n,matchId:o,team:i},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}}):4==n&&wx.showModal({content:"确定要设置双方赛前退赛吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){if(e.confirm){var i=s.data.matchInfo.tournamentId,c=s.data.matchInfo.itemId,n=s.data.matchInfo.id;a.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/setMatchTeamStatus",{tournamentId:i,itemId:c,matchId:n,team:3,teamStatus:"W/O"},(function(t){console.log(t),t.data&&200==t.data.code&&wx.navigateBack({delta:0})}))}}})}})},resetTeamName:function(t){},clickShowRobScore:function(t){var a=this,e=t.currentTarget.dataset.scoreIndex,s=t.currentTarget.dataset.flag,i=this.data.matchInfo;"N"==s?wx.showModal({title:"确认",content:"是否清空该盘比赛的抢七分？",success:function(t){t.confirm?(i.matchSets[e].robScore1=null,i.matchSets[e].robScore2=null,i.matchSets[e].showRobScore=!1,a.setData({matchInfo:i})):t.cancel}}):(i.matchSets[e].showRobScore=!0,a.setData({matchInfo:i}))},rouseKey:function(t){var a=[];a[0]=t.currentTarget.dataset.group,a[1]=t.currentTarget.dataset.id;this.setData({scoreIndex:a,keySta:1})},keyFn:function(t){var a=this.data.scoreIndex,s=t.target.dataset.key;1==a[1]?this.data.matchInfo.matchSets[a[0]].setScore1=s:2==a[1]?this.data.matchInfo.matchSets[a[0]].setScore2=s:3==a[1]?this.data.matchInfo.matchSets[a[0]].robScore1=s:4==a[1]&&(this.data.matchInfo.matchSets[a[0]].robScore2=s),"LIVE"!=this.data.scoreMode&&(parseInt(this.data.matchInfo.matchSets[a[0]].setScore1)>parseInt(this.data.matchInfo.matchSets[a[0]].setScore2)?this.data.matchInfo.matchSets[a[0]].setWinner=1:parseInt(this.data.matchInfo.matchSets[a[0]].setScore1)<parseInt(this.data.matchInfo.matchSets[a[0]].setScore2)?this.data.matchInfo.matchSets[a[0]].setWinner=2:this.data.matchInfo.matchSets[a[0]].setWinner=""),e(this,this.data.matchInfo,this.data.team1Plays,this.data.team2Plays),this.setData({matchInfo:this.data.matchInfo,keySta:0,itemSum1:this.data.itemSum1,itemSum2:this.data.itemSum2,allSum2:this.data.allSum2,allSum1:this.data.allSum1})},inputFn:function(t){var a=[];a[0]=t.currentTarget.dataset.group,a[1]=t.currentTarget.dataset.id,this.setData({scoreIndex:a});var s=this.data.scoreIndex,i=t.detail.value;1==s[1]?this.data.matchInfo.matchSets[s[0]].setScore1=i:2==s[1]?this.data.matchInfo.matchSets[s[0]].setScore2=i:3==s[1]?this.data.matchInfo.matchSets[s[0]].robScore1=i:4==s[1]&&(this.data.matchInfo.matchSets[s[0]].robScore2=i),parseInt(this.data.matchInfo.matchSets[s[0]].setScore1)>parseInt(this.data.matchInfo.matchSets[s[0]].setScore2)?this.data.matchInfo.matchSets[s[0]].setWinner=1:parseInt(this.data.matchInfo.matchSets[s[0]].setScore1)<parseInt(this.data.matchInfo.matchSets[s[0]].setScore2)?this.data.matchInfo.matchSets[s[0]].setWinner=2:this.data.matchInfo.matchSets[s[0]].setWinner="",e(this,this.data.matchInfo,this.data.team1Plays,this.data.team2Plays),this.setData({matchInfo:this.data.matchInfo,itemSum1:this.data.itemSum1,itemSum2:this.data.itemSum2,allSum2:this.data.allSum2,allSum1:this.data.allSum1})},keyClear:function(){this.setData({keySta:"0"})},saveTap:function(t){var a=this;if("FINAL"==t.currentTarget.dataset.type){var e="",c="";if(1==a.data.curSum){if(a.data.allSum1!=a.data.allSum2)a.data.allSum1>a.data.allSum2?(c="1",e=a.data.matchInfo.team1stName):(c="2",e=a.data.matchInfo.team2ndName);else if(a.data.matchInfo.winner)c=a.data.matchInfo.winner,e=1==a.data.matchInfo.winner?a.data.matchInfo.team1stName:a.data.matchInfo.team2ndName;else if("A"!=a.data.matchInfo.matchType)return void wx.showModal({content:"请选择获胜方",confirmText:"确定",showCancel:!1,success:function(t){t.confirm}})}else if(a.data.itemSum1!=a.data.itemSum2)a.data.itemSum1>a.data.itemSum2?(c="1",e=a.data.matchInfo.team1stName):(c="2",e=a.data.matchInfo.team2ndName);else if(a.data.matchInfo.winner)c=a.data.matchInfo.winner,e=1==a.data.matchInfo.winner?a.data.matchInfo.team1stName:a.data.matchInfo.team2ndName;else if("A"!=a.data.matchInfo.matchType)return void wx.showModal({content:"请选择获胜方",confirmText:"确定",showCancel:!1,success:function(t){t.confirm}});for(var n=e?e+"胜，":"平局，",o="",r=a.data.matchInfo.matchSets,d="",l=0;l<r.length;l++){var m=r[l];if(!m.setScore1&&!m.setScore2)break;var h=m.setWinner,u=m.setScore1?m.setScore1:"0",S=m.setScore2?m.setScore2:"0",I=m.robScore1?m.robScore1:"0",f=m.robScore2?m.robScore2:"0";u==S&&(o=o+"第"+(l+1)+"盘局分不应该相同；"),u-S!=1&&u-S!=-1||I==f&&(o=o+"第"+(l+1)+"盘抢七分是否有误；");var p=!1;"0"==I&&0==f||(p=!0),d="1"==c?d+(d?" ":"")+u+":"+S+(p?"("+("1"==h?f:I)+")":""):d+(d?" ":"")+S+":"+u+(p?"("+("1"==h?f:I)+")":"")}if(n+=d,1==a.data.curSum){if(1==r.length)return void wx.showModal({title:"一盘比赛建议用局分作为比赛分数，是否继续显示("+a.data.allSum1+"-"+a.data.allSum2+")？",content:"",complete:function(t){t.cancel||t.confirm&&s(a,n,c,o)}})}else if(r.length>1)return void wx.showModal({title:"多盘比赛建议用盘分作为比赛分数，是否继续显示("+a.data.itemSum1+"-"+a.data.itemSum2+")？",content:"",complete:function(t){t.cancel||t.confirm&&s(a,n,c,o)}});s(a,n,c,o)}else i(this,null)},viewLog:function(){wx.navigateTo({url:"/MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog?id="+this.data.matchInfo.id+"&tournamentId="+this.data.matchInfo.tournamentId})},sendSmsTap:function(){i(this,"send")},bindCourtChange:function(t){this.setData({courtIndex:t.detail.value}),this.data.matchInfo.scheduleCourt=this.data.courtArray[t.detail.value]},bindMatchSortChange:function(t){this.setData({matchSortIndex:t.detail.value}),this.data.matchInfo.scheduleOrder=t.detail.value},bindTimeTypeChange:function(t){0==t.detail.value||2==t.detail.value?(this.data.hiddenTimeView=!0,this.data.matchTimeHourIndex=0,this.data.matchTimeMinIndex=0,this.data.matchInfo.scheduleTimeHour=null,this.data.matchInfo.scheduleTimeMin=null):this.data.hiddenTimeView=!1,this.setData({matchTimeTypeIndex:t.detail.value,hiddenTimeView:this.data.hiddenTimeView,matchTimeHourIndex:this.data.matchTimeHourIndex,matchTimeMinIndex:this.data.matchTimeMinIndex}),this.data.matchInfo.scheduleTimeType=this.data.matchTimeTypeArray[t.detail.value]},bindTimeHourChange:function(t){this.setData({matchTimeHourIndex:t.detail.value}),this.data.matchInfo.scheduleTimeHour=this.data.matchTimeHourArray[t.detail.value]},bindTimeMinChange:function(t){this.setData({matchTimeMinIndex:t.detail.value}),this.data.matchInfo.scheduleTimeMin=this.data.matchTimeMinArray[t.detail.value]},bindDateChange1:function(t){this.setData({matchDateIndex:t.detail.value}),this.data.matchInfo.scheduleDay=this.data.matchDateArray[t.detail.value]},onLoad:function(t){if(null!=t.team1stId&&"undefined"!=t.team1stId||(t.team1stId=""),null!=t.team2ndId&&"undefined"!=t.team2ndId||(t.team2ndId=""),null!=t.team1stName&&"undefined"!=t.team1stName||(t.team1stName=""),null!=t.team2ndName&&"undefined"!=t.team2ndName||(t.team2ndName=""),t.ttap&&this.setData({dis2:"block",dis1:"none"}),t.setIndex&&(console.log("set setIndex"),this.setData({setIndex:t.setIndex})),!t.matchId&&"G"==t.matchType){var e=t.roundNumber,s=t.trIdx,i=t.tdIdx,c=a.prefixInteger(parseInt(e),2)+"G";c=(c+=a.prefixInteger(parseInt(s)+1,3))+"V"+a.prefixInteger(parseInt(i)+1,3),t.matchId=c}var o=t.vipFlag;t.team1stName=decodeURIComponent(t.team1stName),t.team2ndName=decodeURI(t.team2ndName),this.setData({parentData:t,ttap:t.ttap,advantageFlag:t.advantageFlag,namelistSelfFlag:t.namelistSelfFlag?t.namelistSelfFlag:"N",trustFlag:t.trustFlag?t.trustFlag:"N",vipFlag:o,statisticsSelfFlag:t.statisticsSelfFlag?t.statisticsSelfFlag:"N"}),n(this)},onShow:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/drawScore/drawScore.js'});require("pages/drawScore/drawScore.js");