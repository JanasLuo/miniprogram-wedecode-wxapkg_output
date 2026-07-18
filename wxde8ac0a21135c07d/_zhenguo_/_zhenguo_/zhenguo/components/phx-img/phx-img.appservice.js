$gwx29_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_13 || [];
function gz$gwx29_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleError'])
Z([3,'handleLoad'])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[2,'?:'],[[7],[3,'format']],[[7],[3,'formatSrc']],[[7],[3,'src']]])
Z([3,'width: 100%; height:100%;'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_13=true;
var x=['./zhenguo/components/phx-img/phx-img.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_13_1()
var fQC=_mz(z,'image',['binderror',0,'bindload',1,'lazyLoad',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(r,fQC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/phx-img/phx-img.wxml'] = [$gwx29_XC_13, './zhenguo/components/phx-img/phx-img.wxml'];else __wxAppCode__['zhenguo/components/phx-img/phx-img.wxml'] = $gwx29_XC_13( './zhenguo/components/phx-img/phx-img.wxml' );
	;__wxRoute = "zhenguo/components/phx-img/phx-img";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/phx-img/phx-img.js";define("zhenguo/components/phx-img/phx-img.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,r=require("../../npm/sdk.js"),i=require("../../npm/core/mt-img.js");var a=(0,((e=require("../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e}).default)();t({data:{},properties:{src:{type:"String",value:""},mode:{type:"String",value:"scaleToFill"},lazyLoad:{type:"Boolean",value:!1},format:{type:Object,value:""}},methods:{handleError:function(e){this.triggerEvent("error",e),r.owl.error.pushError({resourceUrl:this.data.src||"unknown",level:"info",category:"resourceError",sec_category:"IMAGE_ERROR",content:e&&e.detail},!0),a.stats.moduleClick("b_7v44swiv",{custom:{pic_url:this.data.src,fail_reason:e&&e.detail,pic_url_width:this.getUrlWidth(this.data.src)}})},handleLoad:function(e){this.triggerEvent("load",e),a.stats.moduleClick("b_qi82a2m6",{custom:{pic_url:this.data.src,download_width:e.detail&&e.detail.width,download_height:e.detail&&e.detail.height,pic_url_width:this.getUrlWidth(this.data.src)}})},getUrlWidth:function(e){var t=/[@|_](\d+)w/i.exec(e);if(null!==t)return t[1]}},lifetimes:{ready:function(){var e=this.properties,t=e.format,r=e.src;t&&this.setData({formatSrc:(0,i.meituanImageUrl)(r,t)})}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/phx-img/phx-img.js'});require("zhenguo/components/phx-img/phx-img.js");