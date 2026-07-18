$gwx52_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_18 || [];
function gz$gwx52_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataSource']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'active']])
Z([3,'onItemTap'])
Z([3,'ht-filter-tab__item'])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'expandedIdx']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'label']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_18=true;
var x=['./oversea-hotel/components/htc/components/ht-filter-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_18_1()
var x9D=_v()
_(r,x9D)
var o0D=function(cBE,fAE,hCE,gg){
var cEE=_mz(z,'filter-tab-item',['active',2,'bindtap',1,'class',2,'data-idx',3,'expanded',4,'title',5],[],cBE,fAE,gg)
_(hCE,cEE)
return hCE
}
x9D.wxXCkey=4
_2z(z,0,o0D,e,s,gg,x9D,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/components/htc/components/ht-filter-tab/index.wxml'] = [$gwx52_XC_18, './oversea-hotel/components/htc/components/ht-filter-tab/index.wxml'];else __wxAppCode__['oversea-hotel/components/htc/components/ht-filter-tab/index.wxml'] = $gwx52_XC_18( './oversea-hotel/components/htc/components/ht-filter-tab/index.wxml' );
	;__wxRoute = "oversea-hotel/components/htc/components/ht-filter-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/components/htc/components/ht-filter-tab/index.js";define("oversea-hotel/components/htc/components/ht-filter-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="ITEM_TAP";Component({properties:{dataSource:{type:Array,value:[]},expandedIdx:{type:Number,value:-1}},methods:{onItemTap:function(t){var r=t.currentTarget.dataset.idx;this.triggerEvent(e,r)}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/components/htc/components/ht-filter-tab/index.js'});require("oversea-hotel/components/htc/components/ht-filter-tab/index.js");