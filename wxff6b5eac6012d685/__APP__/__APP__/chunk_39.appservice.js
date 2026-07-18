$gwx_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_33 || [];
function gz$gwx_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_33=true;
var x=['./pages/linkJump/linkJump.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_33_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/linkJump/linkJump.wxml'] = [$gwx_XC_33, './pages/linkJump/linkJump.wxml'];else __wxAppCode__['pages/linkJump/linkJump.wxml'] = $gwx_XC_33( './pages/linkJump/linkJump.wxml' );
	;__wxRoute = "pages/linkJump/linkJump";__wxRouteBegin = true;__wxAppCurrentFile__="pages/linkJump/linkJump.js";define("pages/linkJump/linkJump.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../utils/util");Page({data:{link:"",title:""},onLoad:function(i){console.log(i);var l=i.id;if(l){var a=t.globalData.url+"tp-base/api/tourSubscribeNews/addClickCount";e.requestGet(a,{id:l},(function(t){}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)}var o=i.link;console.log("link=",o),o&&(o=o.replace(/\#\#/g,"?"),console.log("link=",o),o=o.replace(/\#\^/g,"&"),console.log("link=",o),o=(o=o.replace(/\#\$/g,"=")).replace(/\#\@/g,"#")),console.log("link=",o),this.setData({id:l,link:o}),i.title?(console.log(i.title),this.setData({title:i.title}),wx.setNavigationBarTitle({title:i.title})):wx.setNavigationBarTitle({title:""}),i.text&&this.setData({title:i.text})},onShow:function(){},onShareAppMessage:function(){e.requestGet(t.globalData.url+"tp-base/api/integral-period-record/forwardArticles",{},(function(t){}));var i=this.data.link;return i&&i.startsWith("http")&&(i=(i=(i=i.replace(/\?/g,"##")).replace(/\&/g,"#^")).replace(/\=/g,"#$")),{title:this.data.title,path:"/pages/linkJump/linkJump?id="+this.data.id+"&link="+i+"&title="+this.data.title}}});
},{isPage:true,isComponent:true,currentFile:'pages/linkJump/linkJump.js'});require("pages/linkJump/linkJump.js");