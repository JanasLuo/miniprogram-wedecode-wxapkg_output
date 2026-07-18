$gwx12_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_2 || [];
function gz$gwx12_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'data'])
Z([[7],[3,'matchList']])
Z([3,'id'])
Z([3,'match-row'])
Z([[2,'=='],[[6],[[7],[3,'data']],[3,'WINNER']],[1,'1']])
Z([[2,'=='],[[6],[[7],[3,'data']],[3,'WINNER']],[1,'2']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_2=true;
var x=['./statistics/pages/personalMatchData/personalMatchData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_2_1()
var lK=_v()
_(r,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_n('view')
_rz(z,xQ,'class',4,eN,tM,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,5,eN,tM,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,6,eN,tM,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(bO,xQ)
return bO
}
lK.wxXCkey=2
_2z(z,2,aL,e,s,gg,lK,'data','idx','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['statistics/pages/personalMatchData/personalMatchData.wxml'] = [$gwx12_XC_2, './statistics/pages/personalMatchData/personalMatchData.wxml'];else __wxAppCode__['statistics/pages/personalMatchData/personalMatchData.wxml'] = $gwx12_XC_2( './statistics/pages/personalMatchData/personalMatchData.wxml' );
	;__wxRoute = "statistics/pages/personalMatchData/personalMatchData";__wxRouteBegin = true;__wxAppCurrentFile__="statistics/pages/personalMatchData/personalMatchData.js";define("statistics/pages/personalMatchData/personalMatchData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util"),a=getApp();Page({data:{data:{},matchTitle:"",matchList:[],options:{}},getMatchList:function(){var s=this,e={id:this.options.id,itemId:this.options.itemId,teamId:this.options.teamId};t.requestGet(a.globalData.url+"ywh-statistical/api/sysstatisticsreport/getMatchList",e,(function(a){if(400==a.data.code);else if(a.data.data){var e=a.data.data;e.forEach((function(a,s){if(a.TEAM1ST_NAME){var e=t.strlen(a.TEAM1ST_NAME);a.team1stNameCss="",e>8&&(a.team1stNameCss="small"),e>12&&(a.team1stNameCss="min"),a.TEAM1ST_NAME=a.TEAM1ST_NAME.replace("+","/"),a.TEAM1ST_NAME=a.TEAM1ST_NAME.replace("\n","/"),a.team1List=a.TEAM1ST_NAME.split("/")}if(a.TEAM2ND_NAME){e=t.strlen(a.TEAM2ND_NAME);a.team1stNameCss="",e>8&&(a.team1stNameCss="small"),e>12&&(a.team1stNameCss="min"),a.TEAM2ND_NAME=a.TEAM2ND_NAME.replace("+","/"),a.TEAM2ND_NAME=a.TEAM2ND_NAME.replace("\n","/"),a.team2List=a.TEAM2ND_NAME.split("/")}})),s.setData({matchList:e})}}))},onLoad:function(t){this.options=t,this.setData({matchTitle:decodeURIComponent(t.title)}),this.getMatchList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'statistics/pages/personalMatchData/personalMatchData.js'});require("statistics/pages/personalMatchData/personalMatchData.js");