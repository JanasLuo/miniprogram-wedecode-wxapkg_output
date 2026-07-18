$gwx_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_20 || [];
function gz$gwx_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#2B2B47'])
Z(z[1])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'参宿四监测预报'])
Z([[8],'imgLoadList',[[7],[3,'imgLoadList']]])
Z([3,'img-loader'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_20=true;
var x=['./pages/toolbox/betel.wxml','../../utils/img-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_20_1()
var o4I=e_[x[0]].i
var l5I=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,l5I)
_ai(o4I,x[1],e_,x[0],4,2)
var a6I=_v()
_(r,a6I)
var t7I=_oz(z,11,e,s,gg)
var e8I=_gd(x[0],t7I,e_,d_)
if(e8I){
var b9I=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
a6I.wxXCkey=3
e8I(b9I,b9I,a6I,gg)
gg.f=cur_globalf
}
else _w(t7I,x[0],5,14)
o4I.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/betel.wxml'] = [$gwx_XC_20, './pages/toolbox/betel.wxml'];else __wxAppCode__['pages/toolbox/betel.wxml'] = $gwx_XC_20( './pages/toolbox/betel.wxml' );
	;__wxRoute = "pages/toolbox/betel";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/betel.js";define("pages/toolbox/betel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();var t=require("../../utils/img-loader.js");Page({data:{contenturl:"",contenturl2:"",loadtime:"",locationname:"",imgalist:[""],imgalist2:[""],betelname:["观测数据拟合","100日动态预测"],TabCur:0,scrollLeft:0,canRefresh:!0},tabSelect:function(t){this.setData({TabCur:t.currentTarget.dataset.id,scrollLeft:60*(t.currentTarget.dataset.id-1)}),wx.showLoading({title:"玩命加载中...",mask:!0}),this.getcontent()},getcontent:function(){var t=this,e=this;wx.showLoading({title:"图片加载中..."}),wx.cloud.getTempFileURL({fileList:["cloud://twt01-e8d668.7477-twt01-e8d668-1253599544/betel/plot20d.png","cloud://twt01-e8d668.7477-twt01-e8d668-1253599544/betel/betel_video.gif"],success:function(n){console.log(n.fileList);var o=n.fileList[e.data.TabCur].tempFileURL+"?"+Math.round((new Date).getTime()/3e5);console.log(o),e.setData({contenturl:o,imgalist:[o]}),t.imgLoader.load(t.data.contenturl,(function(t,e){console.log("图片加载完成",t,e.src,e.width,e.height),wx.hideLoading()}))},fail:console.error})},previewImage:function(t){var e=t.target.dataset.src;this.onShow(),this.imgLoader.load(this.data.imgalist,(function(t,e){console.log("图片加载完成",t,e.src,e.width,e.height),wx.hideLoading()})),wx.previewImage({current:e,urls:[e]})},refreshImage:function(){var t=this;0!=t.data.canRefresh?(t.setData({canRefresh:!1}),t.getcontent(),setTimeout((function(){t.setData({canRefresh:!0})}),5e3)):wx.showToast({title:"操作太频繁啦，请等几秒再试试。",icon:"none",duration:2e3})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},onLoad:function(e){this.imgLoader=new t(this);this.getcontent();var n=new Date;this.setData({loadtime:n.Format("yyyy/MM/dd hh:mm")})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.refreshImage(),wx.stopPullDownRefresh({success:function(t){}})},onReachBottom:function(){},onShareAppMessage:function(){return{title:"参宿四丨亮度监测与预测",desc:"基于AAVSO数据，结合人工智能进行预报",path:"/pages/toolbox/betel"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/betel.js'});require("pages/toolbox/betel.js");