$gwx_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_22 || [];
function gz$gwx_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formSubmit'])
Z([3,'section__inner'])
Z([[2,'!='],[[7],[3,'Photographer']],[1,'']])
Z([[2,'!'],[[2,'!='],[[7],[3,'Photographer']],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_22=true;
var x=['./pages/appointment/appointment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_22_1()
var tGG=_n('form')
_rz(z,tGG,'catchsubmit',0,e,s,gg)
var eHG=_n('view')
_rz(z,eHG,'class',1,e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,2,e,s,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(eHG,oJG)
if(_oz(z,3,e,s,gg)){oJG.wxVkey=1
}
bIG.wxXCkey=1
oJG.wxXCkey=1
_(tGG,eHG)
_(r,tGG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/appointment/appointment.wxml'] = [$gwx_XC_22, './pages/appointment/appointment.wxml'];else __wxAppCode__['pages/appointment/appointment.wxml'] = $gwx_XC_22( './pages/appointment/appointment.wxml' );
	;__wxRoute = "pages/appointment/appointment";__wxRouteBegin = true;__wxAppCurrentFile__="pages/appointment/appointment.js";define("pages/appointment/appointment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../utils/util");Page({data:{active:!1,code:"获取验证码",username:"",phoneTel:"",chooseName:"",openid:"",id:"",Photographer:[],indexs:"",formSubmit:!0},chooseName:function(t){this.setData({chooseName:this.data.Photographer[t.detail.value],indexs:t.detail.value})},formSubmit:function(e){var o=this,i=e.detail.value.phoneTel;if(o.data.formSubmit)if(""===o.data.Photographer)wx.showToast({title:"暂无摄影师，不能预约拍摄",icon:"none",duration:2e3});else if(""===o.data.chooseName)wx.showToast({title:"请选择摄影师！",icon:"none",duration:2e3});else if(""===e.detail.value.username)wx.showToast({title:"请输入姓名！",icon:"none",duration:2e3});else if(/^1[3456789]\d{9}$/.test(i)){o.setData({formSubmit:!1});var n=setTimeout((function(){o.setData({formSubmit:!0}),clearTimeout(n)}),3e3);a.post(t.globalData.url+"xqwl-integral/api/touralbumappointment/save",{name:"name",openId:o.data.openid,contact:e.detail.value.username,mobile:e.detail.value.phoneTel,photographerName:o.data.Photographer[o.data.indexs].applicantName,photographerId:o.data.Photographer[o.data.indexs].applicantOpenid,tournamentId:o.data.id},(function(t){200===t.data.code?(wx.showToast({title:"提交成功",icon:"success",duration:3e3,success:function(t){}}),setTimeout((function(){wx.navigateBack({delta:1})}),1e3)):400==t.data.code&&wx.showToast({title:t.data.msg,icon:"none",duration:3e3,success:function(t){}})}))}else wx.showToast({title:"手机号码格式不正确，请重新填写！",icon:"none",duration:2e3})},btn:function(){var t=this,a=60;this.setData({active:!0});var e=setInterval((function(){--a,t.setData({code:a+"秒以后失效"}),0==a&&(clearInterval(e),t.setData({active:!1,code:"获取验证码"}))}),1e3)},getPhotographerList:function(){var e=this;a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumappointment/photographerList",{tournamentId:e.data.id},(function(t){var a=t.data.data,o=[];"[]"!=JSON.stringify(a)&&a.forEach((function(t){o.push(t.applicantName)})),e.setData({Photographer:a})}))},onLoad:function(t){var a=wx.getStorageSync("openId");this.setData({openid:a,id:t.id}),this.getPhotographerList()}});
},{isPage:true,isComponent:true,currentFile:'pages/appointment/appointment.js'});require("pages/appointment/appointment.js");