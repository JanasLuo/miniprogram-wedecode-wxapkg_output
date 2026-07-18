$gwx36_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_0 || [];
function gz$gwx36_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[8],'canWebView',[[7],[3,'canWebView']]],[[8],'url',[[7],[3,'url']]]],[[8],'wsg',[[7],[3,'wsg']]]])
Z([3,'cwebtemplate'])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_0=true;
var x=['./pages/mytravels/webview/travels.wxml','../../../cwx/component/cwebview/cwebtemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_v()
_(r,xC)
var oD=_oz(z,1,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],2,14)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mytravels/webview/travels.wxml'] = [$gwx36_XC_0, './pages/mytravels/webview/travels.wxml'];else __wxAppCode__['pages/mytravels/webview/travels.wxml'] = $gwx36_XC_0( './pages/mytravels/webview/travels.wxml' );
	;__wxRoute = "pages/mytravels/webview/travels";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mytravels/webview/travels.js";define("pages/mytravels/webview/travels.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/createClass"),a=require("../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../@babel/runtime/helpers/assertThisInitialized"),s=require("../../../@babel/runtime/helpers/inherits"),n=require("../../../@babel/runtime/helpers/createSuper"),u=e(require("../../../cwx/component/cwebview/CWebviewBaseClass")),l=require("../../../cwx/cwx"),p={fat:"https://m.ctrip.fat466.qa.nt.ctripcorp.com/webapp/mytravels/travels",uat:"https://m.site.uat.qa.nt.ctripcorp.com/webapp/mytravels/travels",prd:"https://m.ctrip.com/webapp/mytravels/travels"},c=function(e){wx.j("rqS");var r=p[l.__global.env]||p.prd;r+="?source=".concat(e);var t={url:encodeURIComponent(r),needLogin:!0,isNavigate:!0};return JSON.stringify(t)};(new(function(e){s(l,e);var u=n(l);function l(){var e;return a(this,l),e=u.call(this),wx.j("SrI"),e._superOnLoad=e.onLoad,Object.assign(i(e),{onLoad:function(e){var t=(e||{}).source;if("string"==typeof t&&t){var a=r(r({},e||{}),{},{data:c(t)});this._superOnLoad(a)}else this._superOnLoad(e)}}),e}return t(l)}(u.default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/mytravels/webview/travels.js'});require("pages/mytravels/webview/travels.js");