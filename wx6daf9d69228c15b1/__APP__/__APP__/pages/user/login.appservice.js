$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'#fff'])
Z([1,false])
Z([3,'white'])
Z(z[6])
Z([3,'Lay Sky'])
Z([[2,'!'],[[7],[3,'hasUserInfo']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./pages/user/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var oBO=_n('view')
_rz(z,oBO,'class',0,e,s,gg)
var oDO=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(oBO,oDO)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,10,e,s,gg)){xCO.wxVkey=1
}
xCO.wxXCkey=1
_(r,oBO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/user/login.wxml'] = [$gwx_XC_48, './pages/user/login.wxml'];else __wxAppCode__['pages/user/login.wxml'] = $gwx_XC_48( './pages/user/login.wxml' );
	;__wxRoute = "pages/user/login";__wxRouteBegin = true;__wxAppCurrentFile__="pages/user/login.js";define("pages/user/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp();Page({data:{canIUseGetUserProfile:!1},onLoad:function(a){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),wx.getUserProfile&&this.setData({canIUseGetUserProfile:!0})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/user/index"})},getUserProfile:function(e){var o=this;wx.showLoading({title:"登陆中",mask:!0}),wx.getUserProfile({desc:"用于完善会员资料",lang:"zh_CN",success:function(e){var n=o;getApp().globalData.userinfo=e.userInfo,n.setData({nickName:a.globalData.userinfo.nickName,avatarUrl:a.globalData.userinfo.avatarUrl,historyList:wx.getStorageSync("history"),userLocationQuota:8,hasUserInfo:!0}),wx.getImageInfo({src:a.globalData.userinfo.avatarUrl,success:function(e){console.log(e),wx.cloud.uploadFile({cloudPath:"avatar/"+a.globalData.openid+".jpeg",filePath:e.path,success:function(e){var o=wx.cloud.database({env:"twt01-e8d668"});getApp().globalData.userinfo={nickName:a.globalData.userinfo.nickName,avatarUrl:e.fileID,gender:a.globalData.userinfo.gender,country:a.globalData.userinfo.country,province:a.globalData.userinfo.province,city:a.globalData.userinfo.city,language:a.globalData.userinfo.language,update:new Date,points:0,checkCount:0,addressQuota:8},o.collection("userinfo").where({_id:a.globalData.openid}).count().then((function(e){0==e.total?o.collection("userinfo").doc(a.globalData.openid).set({data:a.globalData.userinfo,success:function(a){wx.setStorageSync("userInfo",getApp().globalData.userinfo),console.log(a),wx.hideLoading({success:function(a){}}),n.handlerGobackClick()}}):console.log("已存在，仅登陆")}))},fail:console.error})}})}})},bindGetUserInfo:function(e){if(null!=e.detail.userInfo){var o=this;getApp().globalData.userinfo=e.detail.userInfo,o.setData({nickName:a.globalData.userinfo.nickName,avatarUrl:a.globalData.userinfo.avatarUrl,historyList:wx.getStorageSync("history"),userLocationQuota:8,hasUserInfo:!0}),wx.getImageInfo({src:a.globalData.userinfo.avatarUrl,success:function(e){wx.cloud.uploadFile({cloudPath:"avatar/"+a.globalData.openid+".jpeg",filePath:e.path,success:function(e){console.log(e.fileID);var n=wx.cloud.database({env:"twt01-e8d668"});getApp().globalData.userinfo={nickName:a.globalData.userinfo.nickName,avatarUrl:e.fileID,gender:a.globalData.userinfo.gender,country:a.globalData.userinfo.country,province:a.globalData.userinfo.province,city:a.globalData.userinfo.city,language:a.globalData.userinfo.language,update:new Date,points:0,checkCount:0,addressQuota:8},n.collection("userinfo").doc(a.globalData.openid).set({data:a.globalData.userinfo,success:function(a){console.log(a),wx.setStorageSync("userInfo",getApp().globalData.userinfo),o.handlerGobackClick()}})}})}})}else wx.showModal({title:"授权失败",content:"请完成授权以使用地址管理功能",showCancel:!1,confirmText:"确认",confirmColor:""})}});
},{isPage:true,isComponent:true,currentFile:'pages/user/login.js'});require("pages/user/login.js");