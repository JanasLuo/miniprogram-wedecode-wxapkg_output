$gwx6_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_27 || [];
function gz$gwx6_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[7],[3,'isAdmin']],[1,0]],[[2,'!='],[[7],[3,'isHis']],[1,'Y']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_27=true;
var x=['./MyMatch/pages/checkin/checkin.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_27_1()
var c9J=_v()
_(r,c9J)
if(_oz(z,0,e,s,gg)){c9J.wxVkey=1
}
c9J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/checkin/checkin.wxml'] = [$gwx6_XC_27, './MyMatch/pages/checkin/checkin.wxml'];else __wxAppCode__['MyMatch/pages/checkin/checkin.wxml'] = $gwx6_XC_27( './MyMatch/pages/checkin/checkin.wxml' );
	;__wxRoute = "MyMatch/pages/checkin/checkin";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/checkin/checkin.js";define("MyMatch/pages/checkin/checkin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=getApp(),a=require("../../../utils/util");Page({data:{swiperImgs:[]},getBanner:function(){var t=this;a.requestGet(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/list",{tournamentId:t.data.tournamentId,itemId:t.data.itemId},(function(e){var a=e.data.data.records,n=0;if(a)for(var o=0;o<a.length;o++)a[o].orderNumber&&a[o].orderNumber>n&&(n=a[o].orderNumber);t.setData({swiperImgs:a,bannerUrlNum:n})}))},onLoad:function(t){var n=this,o=t.tournamentId,i=t.itemId;this.setData({tournamentId:o,itemId:i}),a.requestGet(e.globalData.url+"xqwl-competition/api/tournamentInfo/detail",{id:o},(function(t){var o="N";"Y"==t.data.isHis?o="Y":a.requestGet(e.globalData.url+"xqwl-competition/api/permissionlog/getPermissionLogCount",{applicationType:"TOURNAMENT",tournamentId:n.data.tournamentId},(function(t){n.setData({isAdmin:t.data})}));var i=t.data.data;n.setData({tournamentInfo:i,isHis:o})})),this.getBanner()},upLoadPic:function(n){n.currentTarget.dataset.index,n.currentTarget.dataset.id;var o=this;o.data.isAdmin>0?wx.chooseMedia({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(n){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:e.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tournamentcheckin",filePath:n.tempFiles[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):(o.setData({bannerUrlNum:++o.data.bannerUrlNum}),a.post(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/submit",{imgUrl:t.data.link,name:o.data.tournamentInfo.name+"that.data.itemId签到表"+o.data.bannerUrlNum,tournamentId:o.data.tournamentId,itemId:o.data.itemId,orderNumber:o.data.bannerUrlNum},(function(t){o.getBanner()})))}})}}):wx.showToast({title:"您没有权限",icon:"none",duration:2e3})},previewImage:function(t){var e=t.currentTarget.dataset.linkurl,a=[{url:e}];wx.previewMedia({sources:a,url:e})},recommend:function(n){var o=this,i=n.currentTarget.dataset.id;o.data.SYSADMIN;wx.showActionSheet({alertText:"选择操作",itemList:["删除签到照片","更换签到照片"],success:function(n){var r=n.tapIndex;0==r?wx.showModal({content:"确定要删除当前签到照片吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&(console.log("用户点击删除"),a.requestGet(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/removeById",{id:i},(function(t){o.getBanner()})))}}):1==r&&wx.showModal({content:"确定要更换当前签到照片吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(n){n.confirm&&(console.log("用户点击重新上传"),wx.chooseMedia({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(n){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:e.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tournamentcheckin",filePath:n.tempFiles[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):a.post(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/update",{picUrl:t.data.link,id:i},(function(t){o.getBanner()}))}})}}))}})}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/checkin/checkin.js'});require("MyMatch/pages/checkin/checkin.js");