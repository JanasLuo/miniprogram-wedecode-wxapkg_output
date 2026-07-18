$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'personal-content'])
Z([[7],[3,'playerReport']])
Z([3,'index'])
Z([[2,'||'],[[2,'<='],[[7],[3,'index']],[1,2]],[[7],[3,'isShowMore']]])
Z([[2,'&&'],[[7],[3,'playerReport']],[[2,'>'],[[6],[[7],[3,'playerReport']],[3,'length']],[1,3]]])
Z([[2,'&&'],[[7],[3,'tournamentList']],[[6],[[7],[3,'tournamentList']],[3,'length']]])
Z([[7],[3,'tournamentList']])
Z(z[2])
Z([3,'match-list'])
Z([[7],[3,'index']])
Z([3,'match-list-top'])
Z([[6],[[7],[3,'item']],[3,'bannerUrl']])
Z(z[9])
Z([[6],[[7],[3,'favoritescount']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'STATUS']])
Z([3,'isShowMore'])
Z([3,'match-bottom-right'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'PLAYER_COUNT']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'playerShow']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'playerShow']],[1,'Y']]]])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./packageGuessing/pages/ctrhistory/ctrhistory.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var oV=_v()
_(cT,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,3,lY,oX,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,1,cW,e,s,gg,oV,'item','index','index')
var hU=_v()
_(cT,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(r,cT)
var fS=_v()
_(r,fS)
if(_oz(z,5,e,s,gg)){fS.wxVkey=1
var b3=_v()
_(fS,b3)
var o4=function(o6,x5,f7,gg){
var h9=_mz(z,'view',['class',8,'data-index',1],[],o6,x5,gg)
var o0=_mz(z,'view',['class',10,'data-bannerUrl',1,'data-fIndex',2,'data-follow',3,'data-id',4],[],o6,x5,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,15,o6,x5,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,16,o6,x5,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(h9,o0)
var lCB=_n('view')
_rz(z,lCB,'class',17,o6,x5,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,18,o6,x5,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,19,o6,x5,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(h9,lCB)
_(f7,h9)
return f7
}
b3.wxXCkey=2
_2z(z,6,o4,e,s,gg,b3,'item','index','index')
}
else{fS.wxVkey=2
}
fS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/ctrhistory/ctrhistory.wxml'] = [$gwx13_XC_2, './packageGuessing/pages/ctrhistory/ctrhistory.wxml'];else __wxAppCode__['packageGuessing/pages/ctrhistory/ctrhistory.wxml'] = $gwx13_XC_2( './packageGuessing/pages/ctrhistory/ctrhistory.wxml' );
	;__wxRoute = "packageGuessing/pages/ctrhistory/ctrhistory";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/ctrhistory/ctrhistory.js";define("packageGuessing/pages/ctrhistory/ctrhistory.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util"),a=getApp();Page({data:{isShowMore:!1,tournamentList:[],playerReport:[],playerTitle:"",options:{},msg:"正在查询中，请稍后..."},toggleMore:function(){this.setData({isShowMore:!this.data.isShowMore})},getTournamentList:function(){var e=this,i={id:this.options.playerId};t.requestGet(a.globalData.url+"ywh-statistical/api/sysstatisticsreport/getTournamentInfoByPlayerId",i,(function(a){if(400==a.data.code)e.setData({msg:a.data.msg});else if(a.data.data){var i=a.data.data;i.forEach((function(a,e){a.LOCATION=t.replaceSpecialChar(a.LOCATION),a.NAME=t.replaceSpecialChar(a.NAME),a.PLAYER_COUNT=t.getMillion(a.PLAYER_COUNT),a.VIEW_COUNTS=t.getMillion(a.VIEW_COUNTS),a.ITEMTEAMS&&a.ITEMTEAMS.length&&a.ITEMTEAMS.forEach((function(a,e){var i=t.strlen(a.teamName);a.teamNameCss="",i>8&&(a.teamNameCss="small"),i>12&&(a.teamNameCss="min"),a.teamName=a.teamName.replace("+","/"),a.teamName=a.teamName.replace("\n","/"),a.teamList=a.teamName.split("/")}))})),e.setData({tournamentList:i,msg:i?"":"未查询到该选手的历史参赛记录。参加网球记上的比赛，并提供身份证号才有记录哦！"})}}))},getPlayerReport:function(){var e=this,i={catId:this.options.catId};t.requestGet(a.globalData.url+"ywh-statistical/api/sysstatisticsreport/getPlayReport",i,(function(t){if(400==t.data.code);else if(t.data.data){var a=t.data.data;a.forEach((function(t,a){t.WIN_RATE=100*(t.WIN_TIMES/t.ATTEND_TIMES).toFixed(4)+"%",t.FAIL_TIMES=t.ATTEND_TIMES-t.WIN_TIMES})),e.setData({playerReport:a})}}))},goMatchDetail:function(t){var a=t.currentTarget.dataset;wx.navigateTo({url:"/statistics/pages/personalMatchData/personalMatchData?id="+a.id+"&itemId="+a.itemid+"&teamId="+a.teamid+"&title="+encodeURIComponent(a.title)})},onLoad:function(t){this.options=t,this.setData({playerTitle:decodeURIComponent(t.name)}),this.getTournamentList(),this.getPlayerReport()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/ctrhistory/ctrhistory.js'});require("packageGuessing/pages/ctrhistory/ctrhistory.js");