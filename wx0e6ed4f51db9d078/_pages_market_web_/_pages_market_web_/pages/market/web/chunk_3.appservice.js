$gwx27_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_3 || [];
function gz$gwx27_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'url',[[7],[3,'url']]],[[8],'isShow',[[7],[3,'isShow']]]],[[8],'useMktsocket',[[7],[3,'useMktsocket']]]],[[8],'maskType',[[7],[3,'maskType']]]],[[8],'pageBottomShareType',[[7],[3,'pageBottomShareType']]]],[[8],'pageOptions',[[7],[3,'pageOptions']]]],[[8],'pageScene',[[7],[3,'pageScene']]]],[[8],'webviewSharePopup',[[7],[3,'webviewSharePopup']]]],[[8],'webviewSharePopupPicMask',[[7],[3,'webviewSharePopupPicMask']]]],[[8],'pageBottomShareTitle',[[7],[3,'pageBottomShareTitle']]]],[[8],'webviewCustomPopupWidth',[[7],[3,'webviewCustomPopupWidth']]]],[[8],'posterImg',[[7],[3,'posterImg']]]])
Z([3,'webviewTemplate'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_3=true;
var x=['./pages/market/web/mwebview.wxml','./webviewTemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_3_1()
var o4=e_[x[0]].i
_ai(o4,x[1],e_,x[0],1,1)
var x5=_v()
_(r,x5)
var o6=_oz(z,1,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],2,14)
o4.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/mwebview.wxml'] = [$gwx27_XC_3, './pages/market/web/mwebview.wxml'];else __wxAppCode__['pages/market/web/mwebview.wxml'] = $gwx27_XC_3( './pages/market/web/mwebview.wxml' );
	;__wxRoute = "pages/market/web/mwebview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/web/mwebview.js";define("pages/market/web/mwebview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js"),o=(0,require("./webviewBase.js").createWebviewPage)("newindex"),i=o.onLoad;o.onLoad=function(e){wx.j("gc0"),console.log("newindex onLoad called with options:",e),i.call(this,e)},(0,e.CPage)(o);
},{isPage:true,isComponent:true,currentFile:'pages/market/web/mwebview.js'});require("pages/market/web/mwebview.js");