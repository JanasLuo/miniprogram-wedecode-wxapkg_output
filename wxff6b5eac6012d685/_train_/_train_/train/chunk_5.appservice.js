$gwx3_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_10 || [];
function gz$gwx3_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_10=true;
var x=['./train/pages/institutionSettlement/institutionSettlement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_10_1()
var cUC=_v()
_(r,cUC)
if(_oz(z,0,e,s,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(r,oVC)
if(_oz(z,1,e,s,gg)){oVC.wxVkey=1
}
cUC.wxXCkey=1
oVC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/institutionSettlement/institutionSettlement.wxml'] = [$gwx3_XC_10, './train/pages/institutionSettlement/institutionSettlement.wxml'];else __wxAppCode__['train/pages/institutionSettlement/institutionSettlement.wxml'] = $gwx3_XC_10( './train/pages/institutionSettlement/institutionSettlement.wxml' );
	;__wxRoute = "train/pages/institutionSettlement/institutionSettlement";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/institutionSettlement/institutionSettlement.js";define("train/pages/institutionSettlement/institutionSettlement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=require("../../../@babel/runtime/helpers/defineProperty"),e=getApp(),n=require("../../../utils/util3");Page((a(t={data:{name:"",region:["省"," 市"," 区"],address:"",contacts:"",phone:"",username:"",password:"",showBtrue:!1},onLoad:function(t){},jigouname:function(t){var a=t.detail.value;this.setData({name:a})},bindRegionChange:function(t){this.setData({region:t.detail.value})},address:function(t){var a=t.detail.value;this.setData({address:a})},contacts:function(t){var a=t.detail.value;this.setData({contacts:a})}},"contacts",(function(t){var a=t.detail.value;this.setData({contacts:a})})),a(t,"phone",(function(t){var a=t.detail.value;this.setData({phone:a})})),a(t,"username",(function(t){var a=t.detail.value;this.setData({username:a})})),a(t,"password",(function(t){var a=t.detail.value;this.setData({password:a})})),a(t,"submit",(function(){if(""==this.data.name)return wx.showToast({title:"请填写机构名称",icon:"none",duration:1500}),!1;if(""==this.data.region[0])return wx.showToast({title:"请选择城市",icon:"none",duration:1500}),!1;if(""==this.data.address)return wx.showToast({title:"请填写详细地址",icon:"none",duration:1500}),!1;if(""==this.data.contacts)return wx.showToast({title:"请填写联系人",icon:"none",duration:1500}),!1;if(!/^1[3456789]\d{9}$/.test(this.data.phone))return wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1;if(""==this.data.username)return wx.showToast({title:"请填写登录账号",icon:"none",duration:1500}),!1;if(""==this.data.password)return wx.showToast({title:"请填写登录密码",icon:"none",duration:1500}),!1;var t=wx.getStorageSync("userObj").uid;n.request({url:"entry/wxapp/apply",cachetime:"0",data:{uid:t,uniacid:2,account:this.data.username,password:this.data.password,teacher:this.data.name,contacts:this.data.contacts,mobile:this.data.phone,province:this.data.region[0],city:this.data.region[1],area:this.data.region[2],address:this.data.address},success:function(t){wx.showToast({title:"提交成功",icon:"success",duration:1500}),setTimeout((function(){wx.redirectTo({url:"../index/index"})}),2e3)}})})),a(t,"sq",(function(){var t=this;wx.login({success:function(a){var s=a.code;wx.getUserInfo({success:function(a){t.userInfo=a.userInfo;var i=a.iv,o=a.encryptedData,r={code:s,avatarUrl:a.userInfo.avatarUrl,nickName:a.userInfo.nickName,gender:a.userInfo.gender,province:a.userInfo.province,city:a.userInfo.city};wx.request({url:e.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(t){wx.setStorageSync("unionid",t.data.user.wxUnionid),e.globalData.openid=t.data.openid,wx.setStorageSync("openId",t.data.openid),e.globalData.sessionkey=t.data.session_key,e.updateUserInfo(t,i,o);var a=new Object;a.openid=e.globalData.openid,a.iv=i,a.encryptedData=o,a.skey=t.data.session_key,a.app_id="wxff6b5eac6012d685",n.getUserInfo((function(t){t.memberInfo&&n.request({url:"entry/wxapp/auth_member",data:{uid:t.memberInfo.uid,wxInfo:t.wxInfo,sessionid:t.sessionid},success:function(t){wx.setStorageSync("userObj",t.data.data)}})}))}})}})}})})),a(t,"onShow",(function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]?(t.setData({showBtrue:!1}),t.sq()):t.setData({showBtrue:!0})}})})),a(t,"zaiyici",(function(){this.onShow()})),t));
},{isPage:true,isComponent:true,currentFile:'train/pages/institutionSettlement/institutionSettlement.js'});require("train/pages/institutionSettlement/institutionSettlement.js");