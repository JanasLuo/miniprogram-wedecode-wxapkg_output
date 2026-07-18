$gwx6_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_41 || [];
function gz$gwx6_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'page-loading'])
Z([a,[3,'background: '],[[7],[3,'background']],[3,';']])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_41=true;
var x=['./package2/pages/vehicle-owner-price/component/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_41_1()
var fGM=_v()
_(r,fGM)
if(_oz(z,0,e,s,gg)){fGM.wxVkey=1
var cHM=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,3,e,s,gg)){hIM.wxVkey=1
}
var oJM=_v()
_(cHM,oJM)
if(_oz(z,4,e,s,gg)){oJM.wxVkey=1
}
hIM.wxXCkey=1
oJM.wxXCkey=1
_(fGM,cHM)
}
fGM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/component/loading/index.wxml'] = [$gwx6_XC_41, './package2/pages/vehicle-owner-price/component/loading/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/component/loading/index.wxml'] = $gwx6_XC_41( './package2/pages/vehicle-owner-price/component/loading/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/component/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/component/loading/index.js";define("package2/pages/vehicle-owner-price/component/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{color:{type:String,value:""},background:{type:String,value:""},networkAwait:Boolean,networkFailed:Boolean},data:{},methods:{reloadData:function(){this.triggerEvent("reload",{})}}});
},{isPage:false,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/component/loading/index.js'});require("package2/pages/vehicle-owner-price/component/loading/index.js");