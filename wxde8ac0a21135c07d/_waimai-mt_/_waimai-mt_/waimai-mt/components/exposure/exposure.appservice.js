$gwx65_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_3 || [];
function gz$gwx65_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'click'])
Z([a,[3,'exposure-wraper exposure-'],[[7],[3,'exposureId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_3=true;
var x=['./waimai-mt/components/exposure/exposure.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_3_1()
var c1D=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o2D=_n('slot')
_(c1D,o2D)
_(r,c1D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/components/exposure/exposure.wxml'] = [$gwx65_XC_3, './waimai-mt/components/exposure/exposure.wxml'];else __wxAppCode__['waimai-mt/components/exposure/exposure.wxml'] = $gwx65_XC_3( './waimai-mt/components/exposure/exposure.wxml' );
	;__wxRoute = "waimai-mt/components/exposure/exposure";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/components/exposure/exposure.js";define("waimai-mt/components/exposure/exposure.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../mt-app-adaptor.js"),t=e.Component,i=e.wx;t({properties:{exposureId:Number,blockBottom:{type:Number,value:0}},externalClasses:["expose-class"],ready:function(){var e=this,t=i.getSystemInfoSync(),r=t.windowWidth,s=t.windowHeight,o=t.pixelRatio;if(this.screen={width:r,height:s},i.createIntersectionObserver){var n=this.data,c=n.exposureId,h=n.blockBottom,a=r/375,d=Math.ceil(h/o*a);this.intersectionObserver=i.createIntersectionObserver(this).relativeToViewport({bottom:-d}),this.intersectionObserver.observe(".exposure-"+c,(function(t){t&&t.boundingClientRect&&e.expose(t.boundingClientRect)}))}},methods:{expose:function(e){if(!this.exposed&&e&&this.screen){var t=e.top,i=e.left,r=e.right,s=e.bottom,o=this.screen,n=o.width;t<o.height-1&&s>1&&i<n-1&&r>1&&(this.exposed=!0,this.triggerEvent("expose",this.data.exposureId),this.removeObserver())}},click:function(){this.triggerEvent("click",this.data.exposureId)},removeObserver:function(){try{this.intersectionObserver&&this.intersectionObserver.disconnect()}catch(e){}}},detached:function(){this.removeObserver()}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/components/exposure/exposure.js'});require("waimai-mt/components/exposure/exposure.js");