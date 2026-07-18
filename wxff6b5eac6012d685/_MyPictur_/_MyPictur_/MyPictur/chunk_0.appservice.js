$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./MyPictur/pages/MyPhotography/MyPhotography.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/MyPhotography/MyPhotography.wxml'] = [$gwx5_XC_0, './MyPictur/pages/MyPhotography/MyPhotography.wxml'];else __wxAppCode__['MyPictur/pages/MyPhotography/MyPhotography.wxml'] = $gwx5_XC_0( './MyPictur/pages/MyPhotography/MyPhotography.wxml' );
	;__wxRoute = "MyPictur/pages/MyPhotography/MyPhotography";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/MyPhotography/MyPhotography.js";define("MyPictur/pages/MyPhotography/MyPhotography.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{matchId:"",albumtags:[],ssprice:"",click:"",list:[],cart_list:[],tagsUser:"",openId:"",carts_list:[],type:"1"},nav:function(t){this.setData({type:t.currentTarget.dataset.type}),"1"===this.data.type?this.getmyShowCase():this.getMyWorks()},imgYu:function(t){var a=t.currentTarget.dataset.src,e=[t.currentTarget.dataset.src];wx.previewImage({current:a,urls:e})},clicks:function(a){var e=this,s=a.currentTarget.dataset.index;e.setData({click:s}),wx.request({url:t.globalData.url+"xqwl-integral/api/touralbumitem/list",method:"GET",data:{tournamentId:e.data.matchId||e.data.historyid,tagsUser:e.data.click},header:{"content-type":"application/json"},success:function(a){var s=a.data.data.records;s.forEach((function(t){t.checked=!0})),e.setData({list:s}),wx.request({url:t.globalData.url+"xqwl-integral/api/touralbumdownload/list",method:"POST",data:{downloadOpenid:e.data.openId,name:"name",tournamentId:e.data.matchId||e.data.historyid},header:{"content-type":"application/json"},success:function(t){var a=t.data.data,o=[];""!=a&&a.forEach((function(t){var a=t.id;o.push(a)})),s.forEach((function(t){for(var e=0;e<a.length;e++)a[e].id===t.id&&(t.checked=!1)})),e.setData({carts_list:t.data.data,newarr:o,list:s})}})}})},addCart:function(e){var s=this,o=e.currentTarget.dataset.item,n=e.currentTarget.dataset.index,i=this.data.list;a.post(t.globalData.url+"xqwl-integral/api/touralbumdownload/save",{downloadOpenid:s.data.openId,name:"name",albumItemId:o.id,tournamentId:s.data.matchId||s.data.historyid},(function(e){200==e.data.code&&(i[n].checked=!1,s.setData({list:i}),a.post(t.globalData.url+"xqwl-integral/api/touralbumdownload/list",{downloadOpenid:s.data.openId,name:"name",tournamentId:s.data.matchId||s.data.historyid},(function(t){var a=t.data.data;"{}"!=JSON.stringify(a)&&s.setData({carts_list:a})})))})),wx.setStorageSync("titleName",this.data.cart_list)},xiazai:function(t){t.currentTarget.dataset.url.forEach((function(t){wx.getImageInfo({src:t,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})}})}))},getmyShowCase:function(e){var s=this;a.posts(t.globalData.url+"tp-base/api/profile/myShowCase",{openId:s.data.openId},(function(t){t.data.data.forEach((function(t){if(t.url.indexOf(",")>0){var a;a=t.url.split(","),t.url=a}else{var e;e=[t.url],t.url=e}})),s.setData({list:t.data.data})}))},getMyWorks:function(e){var s=this;a.requestGet(t.globalData.url+"tp-base/api/profile/myWorks",{openId:s.data.openId},(function(t){t.data.data.forEach((function(t){if(t.url.indexOf(",")>0){var a;a=t.url.split(","),t.url=a}else{var e;e=[t.url],t.url=e}})),s.setData({list:t.data.data})}))},onShow:function(t){var a=getCurrentPages(),e=(a[a.length-1].options,wx.getStorageSync("openId"));this.setData({openId:e}),"1"===this.data.type?this.getmyShowCase():"2"===this.data.type&&this.getMyWorks()}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/MyPhotography/MyPhotography.js'});require("MyPictur/pages/MyPhotography/MyPhotography.js");