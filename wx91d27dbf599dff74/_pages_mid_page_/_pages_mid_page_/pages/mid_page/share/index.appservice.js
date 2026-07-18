$gwx8_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
function gz$gwx8_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_1=true;
var x=['./pages/mid_page/share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_1_1()
var oP=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mid_page/share/index.wxml'] = [$gwx8_XC_1, './pages/mid_page/share/index.wxml'];else __wxAppCode__['pages/mid_page/share/index.wxml'] = $gwx8_XC_1( './pages/mid_page/share/index.wxml' );
	;__wxRoute = "pages/mid_page/share/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mid_page/share/index.js";define("pages/mid_page/share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../bases/page");!function(a){a&&a.__esModule}(require("../../../api/JDReport/JDReport"));new a.JDPage({data:{navBarData:{capsuleType:"return",title:""},navHeight:0,imageBg:"",shareImageUrl:"",shareTitle:"",sharePath:""},onLoad:function(a){var e=a.imageBg,t=void 0===e?"":e,i=a.shareImageUrl,r=void 0===i?"":i,n=a.shareTitle,o=void 0===n?"":n,s=a.sharePath,h=void 0===s?"":s,g=a.navTitle,l=void 0===g?"":g,v=this.data.navBarData;v.title=l,this.setData({imageBg:t,shareImageUrl:r,shareTitle:o,sharePath:h,navBarData:v}),console.log("=======onload",a)},onShow:function(){logUtilIns.pv({pageId:"W_jdgwxcx_nativepage_share"})},setNavInfo:function(a){var e=a.detail.navHeight;this.setData({navHeight:e})},onShareAppMessage:function(a){var e=this.data;return{imageUrl:e.shareImageUrl,title:e.shareTitle,path:e.sharePath}},returnToPage:function(){wx.navigateBack()},clickShare:function(){logUtilIns.click({eid:"W_jdgwxcx_nativepage_contact_confirmimportbutton"})}});
},{isPage:true,isComponent:true,currentFile:'pages/mid_page/share/index.js'});require("pages/mid_page/share/index.js");