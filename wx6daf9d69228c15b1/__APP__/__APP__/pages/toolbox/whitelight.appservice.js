$gwx_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_40 || [];
function gz$gwx_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'rgba(255,255,255,1)'])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#000'])
Z(z[0])
Z([3,'black'])
Z([1,false])
Z([3,'平场白灯'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_40=true;
var x=['./pages/toolbox/whitelight.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_40_1()
var hWM=_mz(z,'navBar',['back',0,'background',1,'bindback',1,'bindhome',2,'color',3,'home',4,'iconTheme',5,'searchBar',6,'title',7],[],e,s,gg)
_(r,hWM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/whitelight.wxml'] = [$gwx_XC_40, './pages/toolbox/whitelight.wxml'];else __wxAppCode__['pages/toolbox/whitelight.wxml'] = $gwx_XC_40( './pages/toolbox/whitelight.wxml' );
	;__wxRoute = "pages/toolbox/whitelight";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/whitelight.js";define("pages/toolbox/whitelight.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{ScreenBrightness:.5},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},onLoad:function(e){wx.setKeepScreenOn({keepScreenOn:!0});var n=this;wx.getScreenBrightness({success:function(e){console.log(e),n.setData({ScreenBrightness:e.value}),wx.setScreenBrightness({value:1})}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){wx.setScreenBrightness({value:this.data.ScreenBrightness}),wx.setKeepScreenOn({keepScreenOn:!1})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"平场白灯丨天文通实用天文工具",desc:"平场白灯助手，实用的天文工具",path:"/pages/toolbox/whitelight"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/whitelight.js'});require("pages/toolbox/whitelight.js");