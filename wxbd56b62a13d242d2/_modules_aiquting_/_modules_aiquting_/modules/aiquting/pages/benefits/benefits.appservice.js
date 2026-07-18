$gwx1_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_29 || [];
function gz$gwx1_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'#fff'])
Z([3,'light'])
Z([3,'会员专属特权'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_29=true;
var x=['./modules/aiquting/pages/benefits/benefits.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_29_1()
var oLF=_mz(z,'tms-navbar',['backgroundColor',0,'frontColor',1,'styleName',1,'title',2],[],e,s,gg)
_(r,oLF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/benefits/benefits.wxml'] = [$gwx1_XC_29, './modules/aiquting/pages/benefits/benefits.wxml'];else __wxAppCode__['modules/aiquting/pages/benefits/benefits.wxml'] = $gwx1_XC_29( './modules/aiquting/pages/benefits/benefits.wxml' );
	;__wxRoute = "modules/aiquting/pages/benefits/benefits";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/benefits/benefits.js";define("modules/aiquting/pages/benefits/benefits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Page({data:{scrollTop:0},onLoad:function(e){var r=e.selector,t=void 0===r?"":r;t&&this.scrollTo(t)},scrollTo:function(e){return t(r.default.mark((function t(){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,new Promise((function(e){return setTimeout(e,100)}));case 2:wx.pageScrollTo({selector:".card.".concat(e)});case 3:case"end":return r.stop()}}),t)})))()},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/benefits/benefits.js'});require("modules/aiquting/pages/benefits/benefits.js");