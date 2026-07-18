$gwx7_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_22 || [];
function gz$gwx7_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_22=true;
var x=['./partner/pages/invitation/invitation.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['partner/pages/invitation/invitation.wxml'] = [$gwx7_XC_22, './partner/pages/invitation/invitation.wxml'];else __wxAppCode__['partner/pages/invitation/invitation.wxml'] = $gwx7_XC_22( './partner/pages/invitation/invitation.wxml' );
	;__wxRoute = "partner/pages/invitation/invitation";__wxRouteBegin = true;__wxAppCurrentFile__="partner/pages/invitation/invitation.js";define("partner/pages/invitation/invitation.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{current:1,initFlag:!1,list:[],lstVenue:["长沙月亮岛红土网球"],keywords:""},bindVenuePicker:function(t){console.log("picker发送选择改变，携带值为",t.detail.value);var a=this.data.lstVenue[t.detail.value];this.setData({currentVenue:a,keywords:a}),this.getList()},gotoInvitationInfo:function(t){var a=this.data.profile;if(!a||!a.realName&&!a.nickName)return console.log("未绑定用户"),void wx.showModal({content:"请先完善个人昵称或者真实姓名及手机号后再发起约球。",showCancel:!1,confirmText:"确定",confirmColor:"#2ab08b",success:function(t){t.confirm&&wx.navigateTo({url:"/pages/profile/profile"})}});var e="../invitationInfo/invitationInfo?id="+t.currentTarget.dataset.id+"&partnerId="+this.data.partnerId;wx.navigateTo({url:e})},gotoClub:function(t){var a=t.currentTarget.dataset.clubId;console.log("clubId = "+a);wx.navigateTo({url:"/pages/ClubHomepage/ClubHomepage?id=023a836d2bba3c41791324090f420a38"})},gotoPartner:function(t){var a=t.currentTarget.dataset.clubId;console.log("clubId = "+a);wx.navigateTo({url:"/pages/partnerHomepage/partnerHomepage?id=HUNANYONEX&type=tour"})},switchDate:function(t){var a=t.currentTarget.dataset.currentDate;this.data.currentDate!=a&&(this.setData({currentDate:a}),this.getList())},getList:function(e){var n,r=this;null==e&&(e=r.data.current),n={openId:t.globalData.openId,partnerId:r.data.partnerId,date:r.data.currentDate,keywords:r.data.keywords,venue:r.data.currentVenue,current:e},a.requestGet(t.globalData.url+"tp-base/api/invitationinfo/list",n,(function(t){400==t.data.code||function(t,e,n){var r=t.data.list,i=1,o=!0,d="";1===t.data.current&&(r=[]);var s=e;if("{}"!=JSON.stringify(n.data.data)&&(n.data.data.current===n.data.data.pages?(o=!1,i=n.data.data.current):n.data.data.current<n.data.data.pages&&(o=!0,i=n.data.data.current+1)),"[]"!=JSON.stringify(s))for(var c=0;c<s.length;c++)for(var l=0;l<r.length;l++)if(s[c].id===r[l].id){r.splice(l,1);break}(r=r.concat(s)).forEach((function(t,e){d=a.replaceSpecialChar(t.title),t.remarks=a.replaceSpecialChar(t.remarks),t.title=d})),console.log("contentlistTem = ",r),t.data.hasMoreData=o,t.setData({current:i,list:r})}(r,t.data.data.records,t)}))},onLoad:function(e){var n=this,r=this,i=e.partnerId,o=t.getProfile();a.requestGet(t.globalData.url+"tp-base/api/invitationinfo/getWeekDateList?rand="+Math.random(),{},(function(t){console.log(t),r.setData({lstDate:t.data.data,partnerId:i,currentDate:t.data.data[0].date,initFlag:!0,profile:o}),n.getList()}))},onReady:function(){},onShow:function(){this.data.initFlag&&(this.setData({current:1,list:[]}),this.getList())},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'partner/pages/invitation/invitation.js'});require("partner/pages/invitation/invitation.js");