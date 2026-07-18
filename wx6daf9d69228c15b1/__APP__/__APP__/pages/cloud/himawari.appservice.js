$gwx_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
function gz$gwx_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#2b2b47'])
Z([3,'#1e1e36'])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'Himawari8 动态云图'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_8=true;
var x=['./pages/cloud/himawari.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_8_1()
var aXC=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cloud/himawari.wxml'] = [$gwx_XC_8, './pages/cloud/himawari.wxml'];else __wxAppCode__['pages/cloud/himawari.wxml'] = $gwx_XC_8( './pages/cloud/himawari.wxml' );
	;__wxRoute = "pages/cloud/himawari";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cloud/himawari.js";define("pages/cloud/himawari.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../utils/img-loader.js"),i="cloud://twt01-e8d668.7477-twt01-e8d668-1253599544/";Page({data:{imgsrc:"",img_load_complete:!1,img_display:"none",loading_tips:"正在获取图片列表……",img_name:"向日葵8号真实彩云图",img_num:0,img_num_max:0,img_list:[],is_playing:!1,StatusBar:t.globalData.StatusBar,CustomBar:t.globalData.CustomBar,loadtime:(new Date).Format("yyyy/MM/dd hh:mm")},onScale:function(t){console.log(t.detail)},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/index/index"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},onLoad:function(t){this.imgLoader=new a(this);var i=this;wx.cloud.init({env:"twt01-e8d668"});var e=wx.cloud.database({env:"twt01-e8d668"});e.collection("system"),e.command;e.collection("system").doc("cloudimage").get().then((function(t){for(var a=[],e=0;e<18;e++)a.push(t.data.image[e]);i.setData({img_num:18,img_num_max:18,img_list:a,loading_tips:"正在下载图片……"}),i.refresh(),i.playPic(),i.setData({img_load_complete:!0,img_display:"flex"})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"台风来了吗？天文通动态卫星云图",desc:"台风来了吗？向日葵8号高清彩色动态GIF卫星云图",path:"/pages/cloud/himawari",imageUrl:this.data.imgsrc}},imageLoad:function(t){},doSetTimeout:function(t){var a=this;setTimeout((function(){a.setData({img_num:t}),a.refresh(),t==a.data.img_num_max&&a.setData({is_playing:!1})}),200*t)},playPic:function(t){for(var a=0;a<=this.data.img_num_max;++a)this.imgLoader.load(i+this.data.img_list[a],(function(t,a){console.log("图片加载完成",t,a.src,a.width,a.height)})),this.doSetTimeout(a);this.setData({is_playing:!0})},changePic:function(t){this.setData({img_num:t.detail.value}),this.refresh()},imageTap:function(t){wx.previewImage({current:this.data.imgsrc,urls:[this.data.imgsrc]})},refresh:function(t){var a=this.data.img_list[this.data.img_num_max-this.data.img_num];this.setData({imgsrc:i+a})}});
},{isPage:true,isComponent:true,currentFile:'pages/cloud/himawari.js'});require("pages/cloud/himawari.js");