$gwx29_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_52 || [];
function gz$gwx29_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_52=true;
var x=['./zhenguo/pages/dynamic-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/dynamic-page/index.wxml'] = [$gwx29_XC_52, './zhenguo/pages/dynamic-page/index.wxml'];else __wxAppCode__['zhenguo/pages/dynamic-page/index.wxml'] = $gwx29_XC_52( './zhenguo/pages/dynamic-page/index.wxml' );
	;__wxRoute = "zhenguo/pages/dynamic-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/dynamic-page/index.js";define("zhenguo/pages/dynamic-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,n=null,i=null,r=null;e({onLoad:function(e){var u=decodeURIComponent(e.case||"");delete e.case;var c,t=u&&u.split("|")[0],s=(c=e,Object.keys(c).map((function(e){return e+"="+c[e]})).join("&")),p=(new Date).getTime(),o=function(){r?d():t?a.redirectTo({url:"/zhenguo/subpackage/dynamic-page/index?case="+t+"&"+s}):a.redirectTo({url:"/zhenguo/subpackage/dynamic-page/index?case=subpackage-old-products-products&"+s})};if(i&&p-i<n)return p=i,void o();a.request({url:"https://portal-portm.meituan.com/zhenguo/subpackage_mt/fallback?dt="+p,success:function(e){i=p,n=e.data.gapTime,r=e.data.fallback,o()},fail:function(){o()}});var d=function(){"subpackage-profile-profile"===t?a.redirectTo({url:"/zhenguo/subpackage/dynamic-page/index?case=pages-web-web&hideShareMenu=1&openUrl=https%3A%2F%2Fminsu.dianping.com%2Fuser%2F"+e.hostId}):"subpackage-favarite-favarite"===t?a.redirectTo({url:"/zhenguo/subpackage/dynamic-page/index?case=pages-web-web&hideShareMenu=1&openUrl=https%3A%2F%2Fminsu.dianping.com%2Fuser%2Ffavorites%2F"}):a.redirectTo({url:"/zhenguo/subpackage/dynamic-page/index?case=pages-web-web&hideShareMenu=1&openUrl=https%3A%2F%2Fminsu.dianping.com%2Ffilter-search"})}}});
},{isPage:true,isComponent:true,currentFile:'zhenguo/pages/dynamic-page/index.js'});require("zhenguo/pages/dynamic-page/index.js");