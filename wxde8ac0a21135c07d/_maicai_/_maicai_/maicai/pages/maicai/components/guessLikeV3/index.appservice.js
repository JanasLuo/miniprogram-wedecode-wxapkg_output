$gwx61_XC_118=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_118 || [];
function gz$gwx61_XC_118_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_118_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_118_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_118_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__mv-behavior'])
Z([[7],[3,'from']])
Z([[7],[3,'isScroll']])
Z([[6],[[7],[3,'initialValue']],[3,'itemList']])
Z([[6],[[7],[3,'initialValue']],[3,'elementStyle']])
Z([[6],[[7],[3,'initialValue']],[3,'locationStyle']])
Z([[7],[3,'showLoading']])
Z([3,'guess-like__loading'])
Z([3,'小象超市正在飞速加载...'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_118_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_118_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_118=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_118=true;
var x=['./maicai/pages/maicai/components/guessLikeV3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_118_1()
var cMXB=_mz(z,'water-flow',['class',0,'from',1,'isScroll',1,'list',2,'skuElementStyle',3,'skuLocationStyle',4],[],e,s,gg)
_(r,cMXB)
var oLXB=_v()
_(r,oLXB)
if(_oz(z,6,e,s,gg)){oLXB.wxVkey=1
var oNXB=_mz(z,'loading-bar',['customClass',7,'text',1],[],e,s,gg)
_(oLXB,oNXB)
}
oLXB.wxXCkey=1
oLXB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_118";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_118();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/maicai/components/guessLikeV3/index.wxml'] = [$gwx61_XC_118, './maicai/pages/maicai/components/guessLikeV3/index.wxml'];else __wxAppCode__['maicai/pages/maicai/components/guessLikeV3/index.wxml'] = $gwx61_XC_118( './maicai/pages/maicai/components/guessLikeV3/index.wxml' );
	;__wxRoute = "maicai/pages/maicai/components/guessLikeV3/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/maicai/components/guessLikeV3/index.js";define("maicai/pages/maicai/components/guessLikeV3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/component.js"),t=require("../../../../components/mvComp/index.js");e(new function(){this.behaviors=[t],this.methods={},this.properties={initialValue:{type:Object},showLoading:{type:Boolean},from:{type:String},isScroll:{type:Boolean}},this.data={}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/maicai/components/guessLikeV3/index.js'});require("maicai/pages/maicai/components/guessLikeV3/index.js");