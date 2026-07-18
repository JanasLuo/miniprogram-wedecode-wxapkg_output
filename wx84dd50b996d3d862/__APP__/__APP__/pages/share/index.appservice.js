$gwx_XC_141=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_141 || [];
function gz$gwx_XC_141_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_141_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_141_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_141_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shareSubmit'])
Z([3,'address__form'])
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_141_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_141_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_141=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_141=true;
var x=['./pages/share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_141_1()
var eFHB=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var bGHB=_v()
_(eFHB,bGHB)
if(_oz(z,2,e,s,gg)){bGHB.wxVkey=1
}
bGHB.wxXCkey=1
_(r,eFHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_141";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_141();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/share/index.wxml'] = [$gwx_XC_141, './pages/share/index.wxml'];else __wxAppCode__['pages/share/index.wxml'] = $gwx_XC_141( './pages/share/index.wxml' );
	;__wxRoute = "pages/share/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/share/index.js";define("pages/share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../utils/debounce.js"))&&e.__esModule?e:{default:e};Page({data:{isShow:!1},onLoad:function(e){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})},onShow:function(){},onShareAppMessage:function(){var e=this.data,t=e.text,s=e.url;return{title:t,path:e.path,imageUrl:s}},onInput:function(){this.setData({isShow:!1},(function(){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})}))},shareSubmit:(0,a.default)((function(e){var t=e.detail.value,s=t.text,a=t.url,n=t.path,i=!(s.length>0)&&"请填写分享文案",o=!(a.length>0)&&"请填写url地址",r=!(n.length>0)&&"请填写分享路径",u=!n.startsWith("/")&&"分享路径不正确";i||o||r||u?this.showToast(i||o||r||u):this.setData({text:s,url:a,path:n,isShow:!0},(function(){wx.showShareMenu({withShareTicket:!0,menus:["shareAppMessage"]})}))}),300),showToast:function(e){wx.showToast({title:e,icon:"none"})},selectImage:(0,a.default)((function(){var e=this;wx.showActionSheet({itemList:["相册"],success:function(t){var s=0===t.tapIndex?"album":"camera";e.chooseImage(s,1)}})}),300),chooseImage:function(e){var a=this;wx.chooseMedia({count:1,sizeType:["compressed","original"],sourceType:[e],success:function(e){a.setData({submitUrl:e.tempFiles[0].tempFilePath})},fail:function(e){var a;1002!=e.errCode&&10002!=e.errCode&&(wx.getSetting({success:(a=s(t().mark((function e(s){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:s.authSetting["scope.camera"]||wx.openSetting({success:function(e){}});case 1:case"end":return e.stop()}}),e)}))),function(e){return a.apply(this,arguments)})}),console.log("chooseImage fail",e))}})}});
},{isPage:true,isComponent:true,currentFile:'pages/share/index.js'});require("pages/share/index.js");