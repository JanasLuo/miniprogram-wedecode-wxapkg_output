$gwx61_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_120 || [];
function gz$gwx61_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dc-venue-banner'])
Z([[7],[3,'showTitle']])
Z([[7],[3,'imagesOpt']])
Z([3,'_tic'])
Z([3,'dc-venue-banner-bg'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_120=true;
var x=['./packages/async-core/@y/dt/src/dc/venue-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_120_1()
var bMBB=_n('view')
_rz(z,bMBB,'class',0,e,s,gg)
var oNBB=_v()
_(bMBB,oNBB)
if(_oz(z,1,e,s,gg)){oNBB.wxVkey=1
}
var xOBB=_mz(z,'a',['_opt',2,'bind:_init',1,'class',2],[],e,s,gg)
_(bMBB,xOBB)
oNBB.wxXCkey=1
_(r,bMBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/venue-banner/index.wxml'] = [$gwx61_XC_120, './packages/async-core/@y/dt/src/dc/venue-banner/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/venue-banner/index.wxml'] = $gwx61_XC_120( './packages/async-core/@y/dt/src/dc/venue-banner/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/venue-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/venue-banner/index.js";define("packages/async-core/@y/dt/src/dc/venue-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("LryM",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{LryM:function(e,t,i){i.r(t);var r=i("mztD"),a=i("R7Zb"),s=i("wN6D"),g=i("ZQSd"),m={name:"ShowcaseVenueBanner",mixins:[Object(a.a)({optDesc:g.a})],computed:{showTitle(){return this.opt.bgType===s.a.default},imagesOpt(){return{tpl:1,imgs:[{imageUrl:Object(r.a)(this.opt.bgImg.imageUrl),imageWidth:this.opt.bgImg.width,imageHeight:this.opt.bgImg.height}]}}},ud:!0},u=i("9ZMt");t.default=u.default.component(m)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/venue-banner/index.js'});require("packages/async-core/@y/dt/src/dc/venue-banner/index.js");