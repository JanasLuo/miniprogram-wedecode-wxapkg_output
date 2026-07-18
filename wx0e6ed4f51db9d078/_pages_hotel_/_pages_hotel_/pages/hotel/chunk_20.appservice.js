$gwx20_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_13 || [];
function gz$gwx20_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_13=true;
var x=['./pages/hotel/listTaro/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/listTaro/index.wxml'] = [$gwx20_XC_13, './pages/hotel/listTaro/index.wxml'];else __wxAppCode__['pages/hotel/listTaro/index.wxml'] = $gwx20_XC_13( './pages/hotel/listTaro/index.wxml' );
	;__wxRoute = "pages/hotel/listTaro/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/listTaro/index.js";define("pages/hotel/listTaro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../cwx/cwx.js");(0,t.CPage)({pageId:"ignore_page_pv",pageName:"hotelList",data:{},onLoad:function(t){var a=this;return r(e().mark((function r(){var t,c,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("=============进入原生小程序列表页：pages/hotel/listTaro");try{c=getCurrentPages(),n=c[c.length-1],a.ubtDevTrace&&a.ubtDevTrace("htl_x_common_url",{url:null!==(t=n.route)&&void 0!==t?t:"",channeltype:"wechat",type:"raw"}),a.redirect2Url()}catch(e){console.log("============报错",e)}case 2:case"end":return e.stop()}}),r)})))()},redirect2Url:function(){wx.j("sFI");try{var e=this.getQuery(),r="".concat("/pages/hotelsearch/list/index").concat(e);t.cwx.redirectTo({url:r})}catch(e){}},getQuery:function(){wx.j("25Y");var e="";try{var r=t.cwx.getCurrentPage().options;for(var a in r)e+="&".concat(a,"=").concat(r[a]);e=e.replace(/&/,"?")}catch(e){}return e}});
},{isPage:true,isComponent:true,currentFile:'pages/hotel/listTaro/index.js'});require("pages/hotel/listTaro/index.js");