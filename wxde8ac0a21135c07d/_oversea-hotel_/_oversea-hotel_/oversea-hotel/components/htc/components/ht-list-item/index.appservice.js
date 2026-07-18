$gwx52_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_24 || [];
function gz$gwx52_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([a,[3,'ht-list-item '],[[2,'?:'],[[7],[3,'divider']],[1,'with-border'],[1,'']]])
Z([[7],[3,'selected']])
Z([3,'check'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_24=true;
var x=['./oversea-hotel/components/htc/components/ht-list-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_24_1()
var x1E=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var f3E=_n('slot')
_(x1E,f3E)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,2,e,s,gg)){o2E.wxVkey=1
var c4E=_n('ht-icon')
_rz(z,c4E,'type',3,e,s,gg)
_(o2E,c4E)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
_(r,x1E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/components/htc/components/ht-list-item/index.wxml'] = [$gwx52_XC_24, './oversea-hotel/components/htc/components/ht-list-item/index.wxml'];else __wxAppCode__['oversea-hotel/components/htc/components/ht-list-item/index.wxml'] = $gwx52_XC_24( './oversea-hotel/components/htc/components/ht-list-item/index.wxml' );
	;__wxRoute = "oversea-hotel/components/htc/components/ht-list-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/components/htc/components/ht-list-item/index.js";define("oversea-hotel/components/htc/components/ht-list-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="TAP";Component({properties:{originData:Object,title:{type:String},subtitle:{type:String},selected:{type:Boolean,value:!1},selectType:{type:String,value:"checkbox"},divider:{type:Boolean,value:!0}},methods:{onTap:function(){this.triggerEvent(e,this.data.originData)}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/components/htc/components/ht-list-item/index.js'});require("oversea-hotel/components/htc/components/ht-list-item/index.js");