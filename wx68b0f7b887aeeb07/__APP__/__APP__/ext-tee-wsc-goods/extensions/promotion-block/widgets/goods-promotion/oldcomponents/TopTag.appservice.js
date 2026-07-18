$gwx_XC_112=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_112 || [];
function gz$gwx_XC_112_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_112_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_112_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_112_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'pt-tag pt-list'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_112_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_112_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_112=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_112=true;
var x=['./ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_112_1()
var aP6=_mz(z,'a',['bind:_init',0,'customClass',1,'hairline',1,'plain',2],[],e,s,gg)
var tQ6=_v()
_(aP6,tQ6)
if(_oz(z,4,e,s,gg)){tQ6.wxVkey=1
}
tQ6.wxXCkey=1
_(r,aP6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_112";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_112();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.wxml'] = [$gwx_XC_112, './ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.wxml'];else __wxAppCode__['ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.wxml'] = $gwx_XC_112( './ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.wxml' );
	;__wxRoute = "ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag";__wxRouteBegin = true;__wxAppCurrentFile__="ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.js";define("ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Qzga",Object.assign({},require("~/v.js").modules,{Qzga:function(r,e,a){a.r(e);var c={props:{item:{type:Object,require:!0},theme:{type:Object,require:!0},themeTag:{type:Object,require:!0}},data:()=>({dashStyle:"linear-gradient(\n          to bottom,\n          var(--ump-border, #c9c9ff) 20%,\n          var(--ump-border, #c9c9ff) 20%,\n          var(--ump-border, #c9c9ff) 20%,\n          rgba(255, 255, 255, 0) 20%,\n          rgba(255, 255, 255, 0) 35%,\n          rgba(136, 76, 255, 1) 35%,\n          var(--ump-border, #c9c9ff) 35%,\n          var(--ump-border, #c9c9ff) 35%,\n          var(--ump-border, #c9c9ff) 60%,\n          rgba(255, 255, 255, 0) 60%,\n          rgba(255, 255, 255, 0) 55%,\n          rgba(255, 255, 255, 0) 75%,\n          var(--ump-border, #c9c9ff) 75%,\n          var(--ump-border, #c9c9ff) 75%,\n          var(--ump-border, #c9c9ff) 100%\n        )"}),ud:!0},n=a("9ZMt");e.default=n.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.js'});require("ext-tee-wsc-goods/extensions/promotion-block/widgets/goods-promotion/oldcomponents/TopTag.js");