$gwx5_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_7 || [];
function gz$gwx5_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list'])
Z([[7],[3,'hasList']])
Z([[2,'!'],[[7],[3,'hasList']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_7=true;
var x=['./MyPictur/pages/photography_cart/photography_cart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,1,e,s,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,2,e,s,gg)){tYC.wxVkey=1
}
aXC.wxXCkey=1
tYC.wxXCkey=1
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/photography_cart/photography_cart.wxml'] = [$gwx5_XC_7, './MyPictur/pages/photography_cart/photography_cart.wxml'];else __wxAppCode__['MyPictur/pages/photography_cart/photography_cart.wxml'] = $gwx5_XC_7( './MyPictur/pages/photography_cart/photography_cart.wxml' );
	;__wxRoute = "MyPictur/pages/photography_cart/photography_cart";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/photography_cart/photography_cart.js";define("MyPictur/pages/photography_cart/photography_cart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=getApp(),e=require("../../../utils/util");Page({data:{selectilall:!1,matchId:"",sum:0,ssprice:"",list:[],newarr:[],openid:"",lists:[],listarr:[],listid:[],click:!0,current:1,hasList:!0,totalPrice:0,selectAllStatus:!1,hasMoreData:!0,isHis:""},select:function(t){var a=this,e=t.currentTarget.dataset.index,s=this.data.list,i=[],n=[],r=s[e].checked;s[e].checked=!r,s.forEach((function(t){t.checked?(i.push(t.viewUrl),n.push(t.id),a.setData({selectAllStatus:!0})):a.setData({selectAllStatus:!1})})),this.setData({list:s,listarr:i,listid:n}),this.getTotalPrice()},selectall:function(t){var a=this.data.list,e=[],s=[],i=this.data.selectAllStatus;i=!i;for(var n=0;n<a.length;n++)a[n].checked=i;a.forEach((function(t){t.checked&&(s.push(t.viewUrl),e.push(t.id))})),this.setData({selectAllStatus:i,list:a,listarr:s,listid:e}),this.getTotalPrice()},delete:function(t){var s=this,i=t.currentTarget.dataset.index,n=t.currentTarget.dataset.id,r=this.data.list;e.requestGet(a.globalData.url+"xqwl-integral/api/touralbumdownload/remove",{ids:n},(function(t){r.splice(i,1),s.setData({list:r}),r.length?s.setData({hasList:!0}):s.setData({hasList:!1}),s.getTotalPrice()}))},getTotalPrice:function(){for(var t=this.data.list,a=0,e=0;e<t.length;e++)t[e].checked&&(a+=this.data.ssprice-1+1);this.setData({list:t,totalPrice:parseInt(a)})},onLoad:function(t){var a=getCurrentPages(),e=(t=a[a.length-1].options,wx.getStorageSync("openId"));this.setData({matchId:t.matchId,ssprice:t.ssprice,openid:e,isHis:t.isHis})},generateOrder:function(){var s=this.data.list,i={};"Y"===this.data.isHis&&(i={isHis:"Y"}),e.post(a.globalData.url+"xqwl-integral/api/touralbumdownload/buy",t({openId:this.data.openid,ids:this.data.listid,downloadOpenid:this.data.openid,tournamentId:this.data.matchId,tourAlbumOrder:{fee:parseInt(this.data.totalPrice),name:"订单名",openId:this.data.openid,tournamentId:this.data.matchId}},i),(function(t){var a=t.data.data,e={timeStamp:a.timeStamp+"",package:a.package+"",paySign:a.paySign+"",signType:"MD5",nonceStr:a.nonceStr+""};wx.requestPayment({timeStamp:e.timeStamp,nonceStr:e.nonceStr,package:e.package,signType:e.signType,paySign:e.paySign,success:function(t){s.forEach((function(t){t.checked&&wx.getImageInfo({src:t.downloadUrl,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.navigateBack({delta:1}),wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})}})})),wx.showToast({title:"支付成功",icon:"success",duration:2e3})}})}))},pay:function(t){var a=this;wx.showLoading({title:"加载中...",mask:!0}),setTimeout((function(){wx.hideLoading()}),2e3);this.data.list;var e=this.data.click,s=this.data.listarr;e&&(this.setData({click:!1}),setTimeout((function(){a.setData({click:!0})}),3e3),0===s.length?wx.showToast({title:"请勾选要购买的图片",icon:"none",duration:2e3}):this.generateOrder(),this.onShow())},onShow:function(){this.getList(this.data.current)},getList:function(t){var s=this;e.requestGet(a.globalData.url+"xqwl-integral/api/touralbumdownload/list",{downloadOpenid:s.data.openid,name:"name",tournamentId:s.data.matchId,current:t,size:10},(function(t){!function(t,a,e){var s=t.data.list,i=1,n=!0;1==t.data.current&&(s=[]);var r=a;"{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(n=!1,i=e.data.data.current):e.data.data.current<e.data.data.pages&&(n=!0,i=e.data.data.current+1)),s=s.concat(r),t.data.hasMoreData=n,t.setData({current:i,list:s,total:e.data.data.total})}(s,t.data.data.records,t),0!=s.data.total?s.data.hasList=!0:s.data.hasList=!1}))},imgYu:function(t){var a=t.currentTarget.dataset.src,e=[t.currentTarget.dataset.src];wx.previewImage({current:a,urls:e})},onReachBottom:function(){this.data.hasMoreData?this.getList(this.data.current):this.setData({hasMoreData:this.data.hasMoreData})}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/photography_cart/photography_cart.js'});require("MyPictur/pages/photography_cart/photography_cart.js");