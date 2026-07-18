$gwx48_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_88 || [];
function gz$gwx48_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAnimationend'])
Z([3,'onTransitionend'])
Z([a,[[7],[3,'className']],[3,' '],[[7],[3,'animationClassName']]])
Z([[7],[3,'id']])
Z([[7],[3,'style']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_88=true;
var x=['./waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_88_1()
var h7X=_mz(z,'view',['bind:animationend',0,'bind:transitionend',1,'class',1,'id',2,'style',3],[],e,s,gg)
var o8X=_n('slot')
_(h7X,o8X)
_(r,h7X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.wxml'] = [$gwx48_XC_88, './waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.wxml'] = $gwx48_XC_88( './waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.js";define("waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=require("../_commons/0.js")([require("../_commons/1.js"),require("../_commons/2.js"),{ids:[7],modules:{10:function(n,i,t){n.exports=t(64)},64:function(n,i,t){t.r(i);var e=t(1);Object(e.AxComponent)({data:{animationClassName:""},ready:function(){this.setData({id:this.id})},methods:{start:function(n){var i=this;this.currentAnimation=n,this.setData({animationClassName:n.animationClass},(function(){i.handleDuration()}))},handleDuration:function(){var n=this;this.currentAnimation.duration&&setTimeout((function(){n.end()}),this.currentAnimation.duration)},onAnimationend:function(){this.end()},onTransitionend:function(){this.end()},end:function(){var n=this;this.ended||(this.currentAnimation.delayAfterEnd?setTimeout((function(){n.ended=!0,n.fireAnimationEnd(n.currentAnimation.id)}),this.currentAnimation.delayAfterEnd):(this.ended=!0,this.fireAnimationEnd(this.currentAnimation.id)))}}})}},entries:[[10,0,1,2]]}]);
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.js'});require("waimai-bargain-sub1/npm/@wmfe/ax-mini/AxView/index.js");