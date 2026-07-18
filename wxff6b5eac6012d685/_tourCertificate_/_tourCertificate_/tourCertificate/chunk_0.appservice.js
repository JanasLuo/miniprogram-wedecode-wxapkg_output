$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./tourCertificate/pages/positive/positive.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tourCertificate/pages/positive/positive.wxml'] = [$gwx16_XC_0, './tourCertificate/pages/positive/positive.wxml'];else __wxAppCode__['tourCertificate/pages/positive/positive.wxml'] = $gwx16_XC_0( './tourCertificate/pages/positive/positive.wxml' );
	;__wxRoute = "tourCertificate/pages/positive/positive";__wxRouteBegin = true;__wxAppCurrentFile__="tourCertificate/pages/positive/positive.js";define("tourCertificate/pages/positive/positive.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=getApp(),a=require("../../../utils/util");Page({data:{tournamentId:null,openId:wx.getStorageSync("openId"),user:null,number:null,name:null,time:null,pic:null,address:null,wxurl:null},onLoad:function(i){var n=this;this.setData({tournamentId:i.tournamentId}),a.requestGet(t.globalData.url+"tp-base/api/membercertificatemanager/getTourCertificate",{tournamentId:this.data.tournamentId},(function(i){n.setData({user:i.data.data.user,number:i.data.data.serialVersionUID,time:i.data.data.gameTime,name:i.data.data.gameName,wxurl:i.data.data.wxurl,pic:i.data.data.pic}),wx.createSelectorQuery().select("#myCanvas").fields({node:!0,size:!0}).exec((function(i){var l=i[0].node,r=l.getContext("2d"),d=i[0].width,h=i[0].height,o=wx.getWindowInfo().pixelRatio;l.width=d*o,l.height=h*o,r.scale(o,o);var s=l.createImage();s.src="../../images/tourCeritfi.jpg";var u=l.createImage();u.src=n.data.wxurl,s.onload=function(){r.drawImage(s,0,0,s.width,s.height,0,0,i[0].width,i[0].height),r.lineWidth=1,r.fillStyle="#000000",r.lineStyle="#ffff00",r.font="30px sans-serif",r.setTextAlign="left",r.fillText(n.data.user.realName,i[0].width/2-50,i[0].height/2-150),2==n.data.user.sex?r.fillText("女士",i[0].width/2+50,i[0].height/2-150):r.fillText("先生",i[0].width/2+50,i[0].height/2-150),r.fillText("参与 "+n.data.time,i[0].width/2-130,i[0].height/2-80),r.font="12px sans-serif";var d=n.data.name.length/2;r.fillText(n.data.name,i[0].width/2-12*d,i[0].height/2),r.fillStyle="green",r.fillText("序列号 "+n.data.number,i[0].width/2-130,i[0].height/2+50),r.drawImage(u,i[0].width-150,i[0].height-150,150,150);var h=n;wx.canvasToTempFilePath({x:0,y:0,width:i[0].width,height:i[0].height,destWidth:i[0].width,destHeight:i[0].height,canvas:l,canvasId:"myCanvas",success:function(i){console.info(i.tempFilePath),wx.uploadFile({url:t.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=system&width=411&height=358",filePath:i.tempFilePath,name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){var i=JSON.parse(e.data);400===i.code?wx.showToast({title:i.errMsg,icon:"none",duration:2e3}):a.requestGet(t.globalData.url+"tp-base/api/membercertificatemanager/updateTourCertificate",{tournamentId:h.data.tournamentId,link:i.data.link},(function(e){}))}})}})}}))}))},onReady:function(){},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'tourCertificate/pages/positive/positive.js'});require("tourCertificate/pages/positive/positive.js");