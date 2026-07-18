$gwx11_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_32 || [];
function gz$gwx11_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'groupData']],[3,'groupBenefit']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_32=true;
var x=['./pages/video_channel/join-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_32_1()
var oNJ=_v()
_(r,oNJ)
if(_oz(z,0,e,s,gg)){oNJ.wxVkey=1
}
oNJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/join-group/index.wxml'] = [$gwx11_XC_32, './pages/video_channel/join-group/index.wxml'];else __wxAppCode__['pages/video_channel/join-group/index.wxml'] = $gwx11_XC_32( './pages/video_channel/join-group/index.wxml' );
	;__wxRoute = "pages/video_channel/join-group/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/join-group/index.js";define("pages/video_channel/join-group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../bases/page.js"),e=require("../../../common/utils"),r=require("../common/constants"),t=getApp().systemInfo.SDKVersion,o={el:"#app",data:{groupData:{},sCanTxt:"",groupBenefitArr:[],groupDefaultIcon:r.GROUP_DEFAULT_ICON},onLoad:function(){console.log("groupData:",this.pageParams);var a=this.pageParams.groupData,r=(void 0===a?{}:a).groupBenefit||"",o=(0,e.compareVersion)(t,"2.19.0")>=0?"长按识别二维码，添加社群小助手加入":"截图扫一扫二维码，添加社群小助手加入",s=r.split(" ");this.setData({groupData:this.pageParams.groupData,sCanTxt:o,groupBenefitArr:s.slice(0,3)})},methods:{}};new a.JDPage(o);
},{isPage:true,isComponent:true,currentFile:'pages/video_channel/join-group/index.js'});require("pages/video_channel/join-group/index.js");