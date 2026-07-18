$gwx61_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_7 || [];
function gz$gwx61_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([a,[3,'skeleton '],[[2,'?:'],[[7],[3,'animate']],[1,'skeleton--animate'],[1,'']],[3,' custom-class']])
Z([[7],[3,'customStyle']])
Z([[7],[3,'avatar']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_7=true;
var x=['./maicai/bitc/skeleton/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_7_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
var fCC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,3,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,4,e,s,gg)){hEC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
_(oBC,fCC)
}
else{oBC.wxVkey=2
var oFC=_n('slot')
_(oBC,oFC)
}
oBC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/bitc/skeleton/index.wxml'] = [$gwx61_XC_7, './maicai/bitc/skeleton/index.wxml'];else __wxAppCode__['maicai/bitc/skeleton/index.wxml'] = $gwx61_XC_7( './maicai/bitc/skeleton/index.wxml' );
	;__wxRoute = "maicai/bitc/skeleton/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/bitc/skeleton/index.js";define("maicai/bitc/skeleton/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../utils/component.js")({externalClasses:["custom-class","avatar-class","title-class","row-class"],properties:{row:{type:Number,value:3},title:Boolean,avatar:Boolean,loading:{type:Boolean,value:!0},animate:{type:Boolean,value:!0},avatarSize:{type:String,value:"200rpx"},avatarShape:{type:String,value:"square"},titleWidth:{type:String,value:"40%"},rowWidth:{type:null,value:"100%",observer:function(a){this.setData({isArray:a instanceof Array})}},customStyle:{type:String}},data:{isArray:!1}});
},{isPage:false,isComponent:true,currentFile:'maicai/bitc/skeleton/index.js'});require("maicai/bitc/skeleton/index.js");