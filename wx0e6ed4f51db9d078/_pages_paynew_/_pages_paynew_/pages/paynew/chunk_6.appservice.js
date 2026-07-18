$gwx38_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_6 || [];
function gz$gwx38_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[8],'canWebView',[[7],[3,'canWebView']]],[[8],'url',[[7],[3,'url']]]],[[8],'wsg',[[7],[3,'wsg']]]],[[8],'showShareFloat',[[7],[3,'showShareFloat']]]],[[8],'shareType',[[7],[3,'shareType']]]],[[8],'floatTitle',[[7],[3,'floatTitle']]]])
Z([3,'cwebshare'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_6=true;
var x=['./pages/paynew/payWebview/index.wxml','../../../cwx/component/cwebview/cwebshare.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_6_1()
var oLE=e_[x[0]].i
_ai(oLE,x[1],e_,x[0],1,1)
var xME=_v()
_(r,xME)
var oNE=_oz(z,1,e,s,gg)
var fOE=_gd(x[0],oNE,e_,d_)
if(fOE){
var cPE=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xME.wxXCkey=3
fOE(cPE,cPE,xME,gg)
gg.f=cur_globalf
}
else _w(oNE,x[0],2,14)
oLE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/payWebview/index.wxml'] = [$gwx38_XC_6, './pages/paynew/payWebview/index.wxml'];else __wxAppCode__['pages/paynew/payWebview/index.wxml'] = $gwx38_XC_6( './pages/paynew/payWebview/index.wxml' );
	;__wxRoute = "pages/paynew/payWebview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/payWebview/index.js";define("pages/paynew/payWebview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/createClass"),o=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/inherits"),n=require("../../../@babel/runtime/helpers/createSuper"),s=e(require("../../../cwx/component/cwebview/CWebviewBaseClass.js")),i=require("../../../cwx/cwx.js"),c=require("../../thirdPlugin/paynew/common/utils.js");(new(function(e){t(a,e);var s=n(a);function a(){var e;o(this,a);for(var r=arguments.length,t=new Array(r),n=0;n<r;n++)t[n]=arguments[n];return(e=s.call.apply(s,[this].concat(t))).type="pay",e.pageId="10320674321",e.preOnLoad=function(e){wx.j("8H5");try{(0,c.sendUbtMainWrap)((function(r){return r({type:"info",key:"payWebView—preOnLoad",desc:"打开payWebView",extend:e})}))}catch(r){try{(0,c.sendUbtMainWrap)((function(o){return o({type:"warning",key:"payWebview_preOnLoad_catch_error",desc:"payWebview执行出错",level:"p2",error:r,extend:e})}))}catch(e){console.error(e)}}},e.invokeCallback=function(e){wx.j("Dgw"),console.log("payWebview invokeCallback",e),this.observerKey&&i.cwx.Observer.noti(this.observerKey,{type:"unload",options:{data:e}})},e.onSocketMessage=function(e,r){wx.j("jFZ"),console.log("payWebview onSocketMessage",e),i.cwx.Observer.noti(this.observerKey,{type:"socketMessage",options:{msg:e,socketClient:r}})},e.onSocketOpen=function(e,r){wx.j("HHB"),console.log("payWebview onSocketOpen",this,e,this.socketClient),i.cwx.Observer.noti(this.observerKey,{type:"socketOpen",options:{opt:e,socketClient:r}})},e.onSocketClose=function(e,r){wx.j("pQN"),console.log("payWebview onSocketClose",e,r),i.cwx.Observer.noti(this.observerKey,{type:"socketClose",options:{opt:e,socketClient:r}})},e.onSocketError=function(e){wx.j("0Q7"),console.log("payWebview onSocketError",e),i.cwx.Observer.noti(this.observerKey,{type:"socketError",options:{error:e}})},e}return r(a)}(s.default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/paynew/payWebview/index.js'});require("pages/paynew/payWebview/index.js");