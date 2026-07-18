$gwx_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_51 || [];
function gz$gwx_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[7],[3,'globalCustomLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_51=true;
var x=['./components/global-custom-loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_51_1()
var cOP=_v()
_(r,cOP)
if(_oz(z,0,e,s,gg)){cOP.wxVkey=1
var oPP=_v()
_(cOP,oPP)
if(_oz(z,1,e,s,gg)){oPP.wxVkey=1
}
oPP.wxXCkey=1
}
cOP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/global-custom-loading/index.wxml'] = [$gwx_XC_51, './components/global-custom-loading/index.wxml'];else __wxAppCode__['components/global-custom-loading/index.wxml'] = $gwx_XC_51( './components/global-custom-loading/index.wxml' );
	;__wxRoute = "components/global-custom-loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/global-custom-loading/index.js";define("components/global-custom-loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("gFKE",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{gFKE:function(t,a,e){e.r(a);var o=e("rqVN"),s=getApp();Object(o.b)({properties:{show:{type:Boolean,value:!1},topOffset:{type:String,value:"0"}},data:{globalCustomLoading:!0},created(){s.on("app:loading:change",this.setCustomLoading)},detached(){s.off("app:loading:change",this.setCustomLoading)},attached(){this.setCustomLoading()},methods:{setCustomLoading(){this.setData({globalCustomLoading:s.globalData.globalCustomLoading})}}})}}));
},{isPage:false,isComponent:true,currentFile:'components/global-custom-loading/index.js'});require("components/global-custom-loading/index.js");