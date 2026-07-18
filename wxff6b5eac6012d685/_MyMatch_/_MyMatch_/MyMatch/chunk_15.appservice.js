$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isEdit']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'SYSADMIN']],[1,'Y']],[[2,'==='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'==='],[[7],[3,'TOURNAMENT']],[1,'Y']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./MyMatch/pages/information/information.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(r,xWB)
if(_oz(z,1,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/information/information.wxml'] = [$gwx6_XC_7, './MyMatch/pages/information/information.wxml'];else __wxAppCode__['MyMatch/pages/information/information.wxml'] = $gwx6_XC_7( './MyMatch/pages/information/information.wxml' );
	;__wxRoute = "MyMatch/pages/information/information";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/information/information.js";define("MyMatch/pages/information/information.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),n=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{isEdit:!0,tempInfo:{}},editAction:function(){this.setData({isEdit:!1})},cancelBtnAction:function(){this.setData({isEdit:!0,tempInfo:{}})},saveBtnAction:function(){var o=this,e=o.data.tempInfo.infoSummary;e&&e.length>500?wx.showModal({title:"比赛说明信息太长",content:"",complete:function(t){t.cancel,t.confirm}}):(this.setData({"tournamentInfo.infoDrawSize":o.data.tempInfo.infoDrawSize,"tournamentInfo.infoFee":o.data.tempInfo.infoFee,"tournamentInfo.infoRequirement":o.data.tempInfo.infoRequirement,"tournamentInfo.infoAward":o.data.tempInfo.infoAward,"tournamentInfo.infoSummary":o.data.tempInfo.infoSummary,"tournamentInfo.infoWarning":o.data.tempInfo.infoWarning,"tournamentInfo.infoTime":o.data.tempInfo.infoTime,"tournamentInfo.infoLocation":o.data.tempInfo.infoLocation}),o.data.tournamentInfo.infoFee=100*o.data.tournamentInfo.infoFee,a.post(t.globalData.url+"ywh-admin/api/tournamentInfo/saveOrUpdate",o.data.tournamentInfo,(function(t){console.log(t),200==t.data.code?(o.setData({isEdit:!0,tempInfo:{}}),wx.navigateBack()):n.showFaileAction(t.data.msg)})))},numInputAction:function(t){var n=t.currentTarget.dataset.type,a=t.detail.value;"Size"==n?this.data.tempInfo.infoDrawSize=a:"Fee"==n?this.data.tempInfo.infoFee=a:"Request"==n&&(this.data.tempInfo.infoRequirement=a)},contentInputAction:function(t){var n=t.currentTarget.dataset.type,a=t.detail.value;"Award"==n?this.data.tempInfo.infoAward=a:"Summary"==n?this.data.tempInfo.infoSummary=a:"Warn"==n?this.data.tempInfo.infoWarning=a:"Time"==n?this.data.tempInfo.infoTime=a:"Location"==n&&(this.data.tempInfo.infoLocation=a)},onLoad:function(n){!function(n,o){a.requestGet(t.globalData.url+"xqwl-competition/api/tournamentInfo/detail",{id:o},(function(t){var o="N";"Y"==t.data.isHis&&(o="Y");var e=t.data.data;e&&(e.name=a.replaceSpecialChar(e.name),e.location=a.replaceSpecialChar(e.location)),n.setData({tournamentInfo:e,isHis:o,ACCOUNT:t.data.ACCOUNT,CREATE:t.data.CREATE,SIDELIGHTS:t.data.SIDELIGHTS,SYSADMIN:t.data.SYSADMIN,TOURNAMENT:t.data.TOURNAMENT,TOUROWNER:t.data.TOUROWNER}),console.log("that.setData----\x3e",n.data)}))}(this,n.tournamentId)},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/information/information.js'});require("MyMatch/pages/information/information.js");