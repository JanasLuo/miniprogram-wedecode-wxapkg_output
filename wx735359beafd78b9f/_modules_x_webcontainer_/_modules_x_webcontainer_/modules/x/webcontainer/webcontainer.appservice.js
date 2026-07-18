$gwx22_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_0 || [];
function gz$gwx22_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_0=true;
var x=['./modules/x/webcontainer/webcontainer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/x/webcontainer/webcontainer.wxml'] = [$gwx22_XC_0, './modules/x/webcontainer/webcontainer.wxml'];else __wxAppCode__['modules/x/webcontainer/webcontainer.wxml'] = $gwx22_XC_0( './modules/x/webcontainer/webcontainer.wxml' );
	;__wxRoute = "modules/x/webcontainer/webcontainer";__wxRouteBegin = true;__wxAppCurrentFile__="modules/x/webcontainer/webcontainer.js";define("modules/x/webcontainer/webcontainer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp({allowDefault:!0}).tms.getReporter().report;Page({data:{url:""},shareTitle:encodeURIComponent("连接你与未来车生活"),shareImage:encodeURIComponent("https://3gimg.qq.com/pcmap/tx_mycar/icon/mycar_share_bg.png"),onLoad:function(t){var a;this.eventChannel=null===(a=this.getOpenerEventChannel)||void 0===a?void 0:a.call(this),t.image&&t.title&&(this.shareImage=t.image,this.shareTitle=t.title);var n=t.from,o=t.navbarFront,r=t.navbarBg,i=t.disableShare;this.updateNavbarColor(o,r),"true"===String(i)&&wx.hideShareMenu(),this.shareUrl=t.url,this.from=t.from||"share";var s=decodeURIComponent(t.url);this.setData({url:s}),e({26:"T",27:"T700",38:n,39:i,40:s})},updateNavbarColor:function(e,t){var a="#"===(null==e?void 0:e[0])?e.substring(1):e,n="#"===(null==t?void 0:t[0])?t.substring(1):t,o={animation:{duration:300,timingFunc:"easeIn"}};/^[0-9a-fA-F]{6}$/.test(n)&&(o.backgroundColor="#".concat(n)),["000000","ffffff"].indexOf(a)>-1&&(o.frontColor="#".concat(a)),(o.frontColor||o.backgroundColor)&&wx.setNavigationBarColor(o)},onShareAppMessage:function(){return{title:decodeURIComponent(this.shareTitle),path:"launch/launch?target=webContainer&home=index&from=".concat(this.from,"&url=").concat(this.shareUrl,"&title=").concat(this.shareTitle,"&image=").concat(this.shareImage),imageUrl:decodeURIComponent(this.shareImage)}},onMessage:function(e){var t=e.detail.data;this.eventChannel&&"function"==typeof this.eventChannel.emit&&this.eventChannel.emit("onMessage",{data:t})},tmsAutoReport:!0,tmsReportEvents:[{name:"onMessage",type:"bind:message"}]});
},{isPage:true,isComponent:true,currentFile:'modules/x/webcontainer/webcontainer.js'});require("modules/x/webcontainer/webcontainer.js");