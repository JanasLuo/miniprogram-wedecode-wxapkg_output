$gwx8_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_11 || [];
function gz$gwx8_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!='],[[7],[3,'readonly']],[1,'Y']])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_11=true;
var x=['./cta/pages/organizer/organizer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_11_1()
var hCE=_n('view')
var cEE=_n('view')
_rz(z,cEE,'class',0,e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,1,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(cEE,lGE)
if(_oz(z,2,e,s,gg)){lGE.wxVkey=1
}
oFE.wxXCkey=1
lGE.wxXCkey=1
_(hCE,cEE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,3,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/organizer/organizer.wxml'] = [$gwx8_XC_11, './cta/pages/organizer/organizer.wxml'];else __wxAppCode__['cta/pages/organizer/organizer.wxml'] = $gwx8_XC_11( './cta/pages/organizer/organizer.wxml' );
	;__wxRoute = "cta/pages/organizer/organizer";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/organizer/organizer.js";define("cta/pages/organizer/organizer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=(require("../../../utils/util3"),require("../../../utils/util")),e=function(a,t){return!!a||(wx.showToast({title:t,icon:"none",duration:1500}),!1)};Page({data:{id:null,orgName:"",readonly:"N",name:"",province:null,provinceCode:null,city:null,cityCode:null,funding:null,record:null,team:null,facility:null,scale:null,wxOpenid:null,region:["省"," 市"," 区"],indexIdType:0,phone:"",memberInfo:{}},getOrg:function(){var e=this;t.requestGet(a.globalData.url+"tp-base/api/organizerinfo/checkdetail",{wxOpenid:wx.getStorageSync("openId"),partnerId:e.data.partnerId},(function(a){console.info(a),200==a.data.code&&e.setData({orgName:a.data.data.orgName,name:a.data.data.name,id:a.data.data.id,province:a.data.data.province,city:a.data.data.city,funding:a.data.data.funding,record:a.data.data.record,team:a.data.data.team,facility:a.data.data.facility,scale:a.data.data.scale,courtCount:a.data.data.courtCount,phone:a.data.data.phone,region:[a.data.data.province,a.data.data.city]})}))},onLoad:function(a){var t=a.partnerId,e=a.readonly?a.readonly:"N";this.setData({readonly:e,partnerId:t}),this.getOrg()},inputValue:function(a){"orgName"==a.target.id?this.setData({orgName:a.detail.value}):"name"==a.target.id?this.setData({name:a.detail.value}):"phone"==a.target.id?this.setData({phone:a.detail.value}):"funding"==a.target.id?this.setData({funding:a.detail.value}):"record"==a.target.id?this.setData({record:a.detail.value}):"team"==a.target.id?this.setData({team:a.detail.value}):"facility"==a.target.id?this.setData({facility:a.detail.value}):"scale"==a.target.id?this.setData({scale:a.detail.value}):"courtCount"==a.target.id&&this.setData({courtCount:a.detail.value})},bindRegionChange:function(a){this.setData({region:a.detail.value,province:a.detail.value[0],city:a.detail.value[1]})},getPhoneNumber:function(e){var n=this,o=wx.getSystemInfoSync().SDKVersion;t.compareVersion(o,"2.19.2")>=0?t.requestGet(a.globalData.url+"tp-base/api/getPhoneNumber",{code:e.detail.code},(function(a){console.log(a);var t=a.data.phone_info;t&&t.phoneNumber&&n.setData({phone:t.phoneNumber})})):(wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),console.log(e.detail.code))},submit:function(){if(e(this.data.orgName,"请填写单位名称")&&e(this.data.name,"请填写姓名")&&e(this.data.phone,"请填写手机号")){if(!/^1[3456789]\d{9}$/.test(this.data.phone))return wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1;if((null!=this.data.province&&null!=this.data.city||e(null,"请选择常住地"))&&e(this.data.funding,"请填写资金状况")&&e(this.data.record,"请填写往年情况")&&e(this.data.team,"请填写办赛团队情况")&&e(this.data.facility,"请填基础设施情况")&&e(this.data.scale,"请填预计参赛情况")){var n=wx.getStorageSync("openId");wx.getStorageSync("unionid");this.setData({wxOpenid:n}),console.info(this.data),null==this.data.id?t.post(a.globalData.url+"tp-base/api/organizerinfo/submit",this.data,(function(a){console.log(a.data.code),200==a.data.code?wx.showModal({content:"保存成功",showCancel:!1,complete:function(a){wx.navigateBack()}}):wx.showModal({content:a.data.msg,showCancel:!1,success:function(a){}})}),(function(a){console.error("加载失败"+a.errMsg)}),"正在加载...",!1):t.post(a.globalData.url+"tp-base/api/organizerinfo/update",this.data,(function(a){console.log(a),200==a.data.code?wx.showModal({content:"保存成功！",showCancel:!1,complete:function(a){wx.navigateBack()}}):wx.showModal({content:a.data.msg,showCancel:!1,success:function(a){}})}),(function(a){console.error("加载失败"+a.errMsg)}),"正在加载...",!1)}}},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/organizer/organizer.js'});require("cta/pages/organizer/organizer.js");