$gwx23_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_5 || [];
function gz$gwx23_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-47a95d98'])
Z([[2,'&&'],[[7],[3,'showHome']],[[7],[3,'showTopIcon']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showHome']]],[[7],[3,'showTopIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_5=true;
var x=['./pages/additional/wzq-search-page/components/backIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_5_1()
var fYB=_n('view')
_rz(z,fYB,'class',0,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,1,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,2,e,s,gg)){h1B.wxVkey=1
}
cZB.wxXCkey=1
h1B.wxXCkey=1
_(r,fYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/backIcon.wxml'] = [$gwx23_XC_5, './pages/additional/wzq-search-page/components/backIcon.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/backIcon.wxml'] = $gwx23_XC_5( './pages/additional/wzq-search-page/components/backIcon.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/backIcon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/backIcon.js";define("pages/additional/wzq-search-page/components/backIcon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/backIcon"],{"13bd":function(e,o,n){var a=n("30bc");n.n(a).a},"30bc":function(e,o,n){},"5e2d":function(e,o,n){n.r(o);var a=n("ed09"),t=n("95e7"),c=Object(a.defineComponent)({props:{},emits:["goHome","goBack"],setup:function(){var e=Object(a.ref)(!1),o=Object(a.ref)(!1),n=Object(a.ref)(0),c=function(){var a=wx.getMenuButtonBoundingClientRect().top,c=void 0===a?0:a;n.value=c;var r=getApp().globalData.systemInfo||{},s=r.platform,p=r.SDKVersion,i=Object(t.gte)(p,"3.6.1");(["ios","android","devtools"].includes(s)||i)&&(o.value=!0),getCurrentPages().length<=1&&(e.value=!0)};return Object(a.onMounted)((function(){c()})),{safeTop:n,showHome:e,showTopIcon:o,goHome:function(){wx.switchTab({url:"/pages/index/index"})},goBack:function(){wx.navigateBack()},getSafeArea:c}}}),r=(n("13bd"),n("2877")),s=Object(r.a)(c,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(o){return o.stopPropagation(),e.goHome(o)},e.e1=function(o){return o.stopPropagation(),e.goBack(o)})}),[],!1,null,"47a95d98",null);o.default=s.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/backIcon-create-component",{"/pages/additional/wzq-search-page/components/backIcon-create-component":function(e,o,n){n("543d").createComponent(n("5e2d"))}},[["/pages/additional/wzq-search-page/components/backIcon-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/backIcon.js'});require("pages/additional/wzq-search-page/components/backIcon.js");