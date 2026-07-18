$gwx6_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_13 || [];
function gz$gwx6_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'switch'])
Z(z[0])
Z([[7],[3,'address']])
Z([[7],[3,'showAuthSettinSetting']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_13=true;
var x=['./MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_13_1()
var bCF=_n('view')
var xEF=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,2,e,s,gg)){oFF.wxVkey=1
}
oFF.wxXCkey=1
_(bCF,xEF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,3,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'] = [$gwx6_XC_13, './MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'];else __wxAppCode__['MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'] = $gwx6_XC_13( './MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml' );
	;__wxRoute = "MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js";define("MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util");Page({data:{address:"",certificate:{},showAuthSettinSetting:!1},onLoad:function(t){this.memberCertificateManagerDetail(t)},switch:function(t){this.data.address==this.data.certificate.address?""!==this.data.certificate.backUrl&&this.setData({address:this.data.certificate.backUrl}):this.setData({address:this.data.certificate.address})},memberCertificateManagerDetail:function(a){var i=this;e.requestGet(t.globalData.url+"xqwl-integral/api/memberCertificateManager/detail",a,(function(t){i.setData({certificate:t.data.data,address:t.data.data.address})}))},onShow:function(t){},onShareAppMessage:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail?id="+this.data.certificate.id}},onShareTimeline:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManager/memberCertificateManager",query:this.data.curTabId}},tap:function(){var t=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.setData({showAuthSettinSetting:!1}),wx.downloadFile({url:t.data.address,success:function(t){console.info(t),wx.saveImageToPhotosAlbum({filePath:t.tempFilePath,success:function(t){console.info(t),wx.showToast({title:"下载成功",icon:"success",duration:2e3})},fail:function(t){wx.showToast({title:"下载失败",icon:"error",duration:2e3})}})}})},fail:function(){wx.showToast({title:"请您到屏幕下方点击 设置 按钮，设置可以存储到相册的权限",icon:"none",duration:5e3}),t.setData({showAuthSettinSetting:!0})}})},previewSqs:function(t){wx.previewImage({current:this.data.address,urls:[this.data.address]})}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js'});require("MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js");