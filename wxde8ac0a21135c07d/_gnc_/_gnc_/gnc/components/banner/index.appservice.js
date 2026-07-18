$gwx11_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_6 || [];
function gz$gwx11_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'jumpAdvertise'])
Z([3,'order-banner'])
Z([3,'order-banner-pic'])
Z([[7],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_6=true;
var x=['./gnc/components/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_6_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var cW=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oV,cW)
_(hU,oV)
}
hU.wxXCkey=1
hU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/banner/index.wxml'] = [$gwx11_XC_6, './gnc/components/banner/index.wxml'];else __wxAppCode__['gnc/components/banner/index.wxml'] = $gwx11_XC_6( './gnc/components/banner/index.wxml' );
	;__wxRoute = "gnc/components/banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components/banner/index.js";define("gnc/components/banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),t=require("../../../utils/lx.js");Component({properties:{show:{type:Boolean,default:!1},jumperLink:{type:String,default:""},img:{type:String,default:""}},ready:function(){this.data.show&&t.moduleView("b_gc_ehfbdon8_mv",null)},methods:{jumpAdvertise:function(){var n=this;t.moduleClick("b_gc_ehfbdon8_mc",null),setTimeout((function(){e.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(n.data.jumperLink))})}),300)}}});
},{isPage:false,isComponent:true,currentFile:'gnc/components/banner/index.js'});require("gnc/components/banner/index.js");