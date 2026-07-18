$gwx_XC_121=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_121 || [];
function gz$gwx_XC_121_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_121_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_121_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_121_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'jumpConfig']],[3,'isActive']])
Z([[6],[[7],[3,'jumpConfig']],[3,'showReturnBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_121_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_121_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_121=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_121=true;
var x=['./pages/common/page-container/components/jump-mini-program/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_121_1()
var l18=_v()
_(r,l18)
if(_oz(z,0,e,s,gg)){l18.wxVkey=1
var a28=_v()
_(l18,a28)
if(_oz(z,1,e,s,gg)){a28.wxVkey=1
}
a28.wxXCkey=1
}
l18.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_121";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_121();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/page-container/components/jump-mini-program/index.wxml'] = [$gwx_XC_121, './pages/common/page-container/components/jump-mini-program/index.wxml'];else __wxAppCode__['pages/common/page-container/components/jump-mini-program/index.wxml'] = $gwx_XC_121( './pages/common/page-container/components/jump-mini-program/index.wxml' );
	;__wxRoute = "pages/common/page-container/components/jump-mini-program/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common/page-container/components/jump-mini-program/index.js";define("pages/common/page-container/components/jump-mini-program/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("oxmn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{oxmn:function(e,a,t){t.r(a);var i=t("rqVN"),r=getApp(),s={afterPay:["packages/order/paid/index"]};Object(i.b)({data:{jumpConfig:{isActive:!1}},attached(){var e=getCurrentPages(),a=e[e.length-1].route,t=r.globalData.navigateMiniProgramConfig;if(t)if(0!==Object.keys(t).length){var i=t.theme||{},n={};Object.keys(i).forEach(e=>{var t=i[e]||{};t.isActive?n=Object.assign(n,t):(s[e]||[]).indexOf(a)>-1&&(t.isActive=!0,n=Object.assign(n,t))});var g=t.page||{};g[a]&&(n=Object.assign(n,g[a])),this.setYZData({jumpConfig:n});var c=((r.getNavConfig()||{}).list||[]).filter(e=>e.page_path===a);this.setYZData({"jumpConfig.inNavPage":c.length>0})}else this.setYZData({jumpConfig:{isActive:!0,showReturnBtn:!0}})},methods:{handleBack(){wx.navigateBackMiniProgram()}}})}}));
},{isPage:false,isComponent:true,currentFile:'pages/common/page-container/components/jump-mini-program/index.js'});require("pages/common/page-container/components/jump-mini-program/index.js");