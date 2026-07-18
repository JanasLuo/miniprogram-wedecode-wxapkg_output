$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'m1']],[3,'touchEnd']])
Z([[6],[[7],[3,'m1']],[3,'touchMove']])
Z([[6],[[7],[3,'m1']],[3,'touchStart']])
Z([[6],[[7],[3,'m1']],[3,'onRefreshed']])
Z([[6],[[7],[3,'m1']],[3,'onRefreshing']])
Z([3,'wrap'])
Z([[7],[3,'distMax']])
Z([[7],[3,'reachTop']])
Z([[7],[3,'refreshed']])
Z([[7],[3,'refreshing']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/pullDownRefresh/pullDownRefresh.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var cOB=_mz(z,'view',['bind:touchend',0,'bind:touchmove',1,'bind:touchstart',1,'change:refreshed',2,'change:refreshing',3,'class',4,'data-dist-max',5,'data-reach-top',6,'refreshed',7,'refreshing',8],[],e,s,gg)
var oPB=_n('slot')
_(cOB,oPB)
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pullDownRefresh/pullDownRefresh.wxml'] = [$gwx_XC_2, './components/pullDownRefresh/pullDownRefresh.wxml'];else __wxAppCode__['components/pullDownRefresh/pullDownRefresh.wxml'] = $gwx_XC_2( './components/pullDownRefresh/pullDownRefresh.wxml' );
	;__wxRoute = "components/pullDownRefresh/pullDownRefresh";__wxRouteBegin = true;__wxAppCurrentFile__="components/pullDownRefresh/pullDownRefresh.js";define("components/pullDownRefresh/pullDownRefresh.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{refreshed:{type:Boolean,value:!1},refreshing:{type:Boolean,value:!1},distMax:{type:Number,value:200},color:{type:String,value:"#fff"},backgroundColor:{type:String,value:"#1D1D36"}},data:{reachTop:!1},methods:{initObserver:function(){var e=this;this.observer=this.createIntersectionObserver(),this.observer.relativeToViewport().observe(".intersection-dot",(function(r){r.intersectionRatio>0?e.setData({reachTop:!0}):e.setData({reachTop:!1})}))},clearObserver:function(){this.observer&&(this.observer.disconnect(),this.observer=null)}},ready:function(){this.initObserver()},detached:function(){this.clearObserver()}});
},{isPage:false,isComponent:true,currentFile:'components/pullDownRefresh/pullDownRefresh.js'});require("components/pullDownRefresh/pullDownRefresh.js");