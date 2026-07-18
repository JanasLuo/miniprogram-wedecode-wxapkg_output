$gwx58_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_2 || [];
function gz$gwx58_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'btn'])
Z([[7],[3,'ws_regBtnList']])
Z([3,'regId'])
Z([[7],[3,'ws_show']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_2=true;
var x=['./pages/h5_wv/bridge/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_2_1()
var cF=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var hG=_v()
_(r,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
if(_oz(z,4,oJ,cI,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return lK
}
hG.wxXCkey=2
_2z(z,2,oH,e,s,gg,hG,'btn','idx','regId')
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/bridge/index.wxml'] = [$gwx58_XC_2, './pages/h5_wv/bridge/index.wxml'];else __wxAppCode__['pages/h5_wv/bridge/index.wxml'] = $gwx58_XC_2( './pages/h5_wv/bridge/index.wxml' );
	;__wxRoute = "pages/h5_wv/bridge/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/bridge/index.js";define("pages/h5_wv/bridge/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){return o&&o.__esModule?o:{default:o}}var e=require("../../../bases/page.js"),a=o(require("../../h5/page")),l=o(require("./websocket_sdk/page.js")),n={};a.default.data=Object.assign({},l.default.data,a.default.data),n.onLoad=a.default.onLoad,n.onShow=a.default.onShow,n.onHide=a.default.onHide,n.onUnload=a.default.onUnload,n.onWebLoad=a.default.onWebLoad,n.onWebError=a.default.onWebError,new e.JDPage(Object.assign({},l.default.methods,a.default,{onLoad:function(o){l.default.lifecycle.onLoad.call(this,o),n.onLoad.call(this,o)},onShow:function(){l.default.lifecycle.onShow.call(this),n.onShow.call(this)},onHide:function(){l.default.lifecycle.onHide.call(this),n.onHide.call(this)},onUnload:function(){l.default.lifecycle.onUnload.call(this),n.onUnload.call(this)},onWebLoad:function(o){l.default.lifecycle.onWebLoad.call(this,o),n.onWebLoad.call(this,o)},onWebError:function(o){l.default.methods.onWebError.call(this,o),n.onWebError.call(this,o)}}));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/bridge/index.js'});require("pages/h5_wv/bridge/index.js");