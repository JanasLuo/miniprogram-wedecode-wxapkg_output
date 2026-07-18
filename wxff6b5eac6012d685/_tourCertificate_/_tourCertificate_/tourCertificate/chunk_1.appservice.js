$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAuth']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./tourCertificate/pages/reverse/reverse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tourCertificate/pages/reverse/reverse.wxml'] = [$gwx16_XC_1, './tourCertificate/pages/reverse/reverse.wxml'];else __wxAppCode__['tourCertificate/pages/reverse/reverse.wxml'] = $gwx16_XC_1( './tourCertificate/pages/reverse/reverse.wxml' );
	;__wxRoute = "tourCertificate/pages/reverse/reverse";__wxRouteBegin = true;__wxAppCurrentFile__="tourCertificate/pages/reverse/reverse.js";define("tourCertificate/pages/reverse/reverse.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp(),require("../../../utils/util");Page({data:{targetAddress:null,targetAddressBack:null,showAuth:!1},onLoad:function(t){this.setData({targetAddress:t.targetAddress,targetAddressBack:t.targetAddressBack}),wx.showToast({title:"长按图片保存到相册",icon:"none",duration:2e3})},onShareAppMessage:function(){return{title:"我的荣耀证书",imageUrl:this.data.targetAddress,path:"/tourCertificate/pages/reverse/reverse?targetAddress="+this.data.targetAddress+"&targetAddressBack="+this.data.targetAddressBack}},onShareTimeline:function(){return{title:"我的荣耀证书",query:"targetAddress="+this.data.targetAddress+"&=targetAddressBack"+this.data.targetAddressBack,imageUrl:this.data.targetAddress}},showpic:function(){wx.previewImage({current:this.data.targetAddress,urls:[this.data.targetAddress]}),wx.showToast({title:"预览图片",icon:"none",duration:1e3})},savepic:function(){var t=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.setData({showAuth:!1}),wx.downloadFile({url:t.data.targetAddress,success:function(t){console.info(t),wx.saveImageToPhotosAlbum({filePath:t.tempFilePath,success:function(t){console.info(t),wx.showToast({title:"下载成功",icon:"success",duration:2e3})},fail:function(t){wx.showToast({title:"下载失败",icon:"error",duration:2e3})}})}})},fail:function(){wx.showToast({title:"请您到屏幕下方点击 设置 按钮，设置可以存储到相册的权限",icon:"none",duration:5e3}),t.setData({showAuth:!0})}})},showbackbackpic:function(){wx.previewImage({current:this.data.targetAddressBack,urls:[this.data.targetAddressBack]}),wx.showToast({title:"预览图片",icon:"none",duration:1e3})},savebackpic:function(){var t=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.downloadFile({url:t.data.targetAddressBack,success:function(t){console.info(t),wx.saveImageToPhotosAlbum({filePath:t.tempFilePath,success:function(t){console.info(t)}})}})},fail:function(){wx.showToast({title:"请您到屏幕下方点击 设置 按钮，设置可以存储到相册的权限",icon:"none",duration:5e3}),t.setData({showAuth:!0})}})}});
},{isPage:true,isComponent:true,currentFile:'tourCertificate/pages/reverse/reverse.js'});require("tourCertificate/pages/reverse/reverse.js");