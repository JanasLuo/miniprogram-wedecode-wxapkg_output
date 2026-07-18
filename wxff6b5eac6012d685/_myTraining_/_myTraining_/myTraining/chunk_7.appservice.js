$gwx4_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_13 || [];
function gz$gwx4_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'!=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_13=true;
var x=['./myTraining/pages/coach_training/coach_training.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_13_1()
var cPE=_v()
_(r,cPE)
if(_oz(z,0,e,s,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(r,hQE)
if(_oz(z,1,e,s,gg)){hQE.wxVkey=1
var oRE=_n('view')
var oTE=_v()
_(oRE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_v()
_(eXE,oZE)
if(_oz(z,4,tWE,aVE,gg)){oZE.wxVkey=1
}
oZE.wxXCkey=1
return eXE
}
oTE.wxXCkey=2
_2z(z,2,lUE,e,s,gg,oTE,'item','index','index')
var cSE=_v()
_(oRE,cSE)
if(_oz(z,5,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(hQE,oRE)
}
cPE.wxXCkey=1
hQE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['myTraining/pages/coach_training/coach_training.wxml'] = [$gwx4_XC_13, './myTraining/pages/coach_training/coach_training.wxml'];else __wxAppCode__['myTraining/pages/coach_training/coach_training.wxml'] = $gwx4_XC_13( './myTraining/pages/coach_training/coach_training.wxml' );
	;__wxRoute = "myTraining/pages/coach_training/coach_training";__wxRouteBegin = true;__wxAppCurrentFile__="myTraining/pages/coach_training/coach_training.js";define("myTraining/pages/coach_training/coach_training.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),e=require("../../../utils/util3.js");Page({data:{list:[],showBtrue:!1},teachingPlan:function(a){wx.navigateTo({url:"../../../train/pages/trainingPlan/trainingPlan?id="+a.currentTarget.dataset.id})},classScheduleCard:function(a){wx.navigateTo({url:"../classScheduleCard/classScheduleCard?id="+a.currentTarget.dataset.id})},coach:function(a){wx.navigateTo({url:"../../../train/pages/trainingCoaches/trainingCoaches?id="+a.currentTarget.dataset.id})},classmate:function(a){wx.navigateTo({url:"../classmate/classmate?id="+a.currentTarget.dataset.id})},classRecord:function(a){wx.navigateTo({url:"../myClass/myClass?id="+a.currentTarget.dataset.id})},classCircle:function(a){wx.navigateTo({url:"../coachClassCircle/coachClassCircle?id="+a.currentTarget.dataset.id})},getList:function(){var a=this,t=wx.getStorageSync("userObj");e.request({url:"entry/wxapp/jlindex",data:{uid:t.uid},success:function(e){a.setData({list:e.data.data})}})},again:function(){wx.navigateTo({url:"../ImACoach/ImACoach"})},onLoad:function(a){},sq:function(){var t=this,n=this;wx.login({success:function(s){var i=s.code;wx.getUserInfo({success:function(s){t.userInfo=s.userInfo;var r=s.iv,o=s.encryptedData,c={code:i,avatarUrl:s.userInfo.avatarUrl,nickName:s.userInfo.nickName,gender:s.userInfo.gender,province:s.userInfo.province,city:s.userInfo.city};wx.request({url:a.globalData.url+"tp-base/api/login",method:"post",data:c,header:{"content-type":"application/json"},success:function(t){wx.setStorageSync("unionid",t.data.user.wxUnionid),a.globalData.openid=t.data.openid,wx.setStorageSync("openId",t.data.openid),a.globalData.sessionkey=t.data.session_key,a.updateUserInfo(t,r,o);var s=new Object;s.openid=a.globalData.openid,s.iv=r,s.encryptedData=o,s.skey=t.data.session_key,s.app_id="wxff6b5eac6012d685",e.getUserInfo((function(a){a.memberInfo&&e.request({url:"entry/wxapp/auth_member",data:{uid:a.memberInfo.uid,wxInfo:a.wxInfo,sessionid:a.sessionid},success:function(a){wx.setStorageSync("userObj",a.data.data),n.getList()}})}))}})}})}})},onShow:function(){var a=this;wx.getSetting({success:function(e){e.authSetting["scope.userInfo"]?(a.setData({showBtrue:!1}),a.sq()):a.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()}});
},{isPage:true,isComponent:true,currentFile:'myTraining/pages/coach_training/coach_training.js'});require("myTraining/pages/coach_training/coach_training.js");