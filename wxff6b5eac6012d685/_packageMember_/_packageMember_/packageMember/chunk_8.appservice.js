$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./packageMember/pages/profileInfo/profileInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/profileInfo/profileInfo.wxml'] = [$gwx15_XC_8, './packageMember/pages/profileInfo/profileInfo.wxml'];else __wxAppCode__['packageMember/pages/profileInfo/profileInfo.wxml'] = $gwx15_XC_8( './packageMember/pages/profileInfo/profileInfo.wxml' );
	;__wxRoute = "packageMember/pages/profileInfo/profileInfo";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/profileInfo/profileInfo.js";define("packageMember/pages/profileInfo/profileInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),a=require("../../../utils/util.js");Page({data:{arrySex:[{id:1,value:"选手"},{id:2,value:"家长"},{id:0,value:"教练"}],region:[],customItem:"全部",userInfo:{}},onLoad:function(e){var a=this;wx.getUserInfo({success:function(e){a.setData({userInfo:e.userInfo})}})},getPhoneNumber:function(e){console.log(e)},getUserProfile:function(e){console.log("getUserProfile");var a=this;wx.getUserProfile({desc:"使用微信的个人信息",lang:"zh_CN",success:function(e){console.log(e);var t=a.data.userInfo;t.nickName=e.userInfo.nickName,t.avatarUrl=e.userInfo.avatarUrl,a.setData({userInfo:t}),console.log(e.userInfo.avatarUrl)}})},getUserInfo:function(){var t=this;a.requestGet(e.globalData.url+"tp-base/api/profile/getuser",{openId:this.data.openId},(function(e){var a=e.data.data,i=t.data.region;i[0]=a.province,i[1]=a.city,i[2]=a.district,t.setData({userInfo:a,region:i})}))},saveUser:function(){var t=this;a.post(e.globalData.url+"tp-base/api/profile/updateUser",t.data.userInfo,(function(e){200==e.data.code?(wx.setStorageSync("profile",t.data.userInfo),wx.showToast({title:"修改成功",icon:"none"}),wx.navigateBack({delta:0})):wx.showToast({title:"修改失败",icon:"none"})}))},bindDateChangeBirthday:function(e){var a=this.data.userInfo;console.log("picker发送选择改变，携带值为",e.detail.value),a.birthday=e.detail.value,this.setData({userInfo:a})},bindRegionChange:function(e){console.log("picker发送选择改变，携带值为",e.detail.value);var a=this.data.userInfo;a.province=e.detail.value[0],a.city=e.detail.value[1],a.district=e.detail.value[2],this.setData({region:e.detail.value,userInfo:a})},editProfile:function(e){var a=e.detail.value,t=e.currentTarget.dataset.types,i=this.data.userInfo;console.log(t),"realName"==t?i.realName=a:"province"==t?i.province=a:"city"==t?i.city=a:"mobile"==t?i.mobile=a:"idType"==t?i.idType=a:"idNumber"==t?i.idNumber=a:"nationality"==t?i.nationality=a:"birthday"==t?i.birthday=a:"gripType"==t?i.gripType=a:"brief"==t&&(i.brief=a),this.setData({userInfo:i})},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/profileInfo/profileInfo.js'});require("packageMember/pages/profileInfo/profileInfo.js");