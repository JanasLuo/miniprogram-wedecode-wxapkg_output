$gwx_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_105 || [];
function gz$gwx_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_105=true;
var x=['./pages/show-web/show-web.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_105_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show-web/show-web.wxml'] = [$gwx_XC_105, './pages/show-web/show-web.wxml'];else __wxAppCode__['pages/show-web/show-web.wxml'] = $gwx_XC_105( './pages/show-web/show-web.wxml' );
	;__wxRoute = "pages/show-web/show-web";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show-web/show-web.js";define("pages/show-web/show-web.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../utils/util.js"),n=getApp();Page({data:{optionsInfo:"",src:""},onLoad:function(t){var e=[];for(var a in t)"complete"!=a&&"src"!=a&&"noVisitor"!=a&&e.push(a);t.noVisitor&&(t.accessToken&&t.accessToken!=n.globalData.visitorToken||wx.navigateTo({url:"/pages/login/login"}));var s="";s=t.complete?t.src:o.pageInfo.BSurl+decodeURIComponent(t.src),s+="?from=mini&yyState="+(n.globalData.yyState?1:0);for(var c=0,i=e;c<i.length;c++){var r=i[c];s+="&".concat(r,"=").concat(t[r])}this.setData({optionsInfo:t,src:s})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(o){return this.data.optionsInfo.complete?{path:"/pages/show-web/show-web?complete=".concat(this.data.optionsInfo.complete,"&src=").concat(decodeURIComponent(this.data.optionsInfo.src))}:{path:"/pages/show-web/show-web?src=".concat(decodeURIComponent(this.data.optionsInfo.src))}}});
},{isPage:true,isComponent:true,currentFile:'pages/show-web/show-web.js'});require("pages/show-web/show-web.js");