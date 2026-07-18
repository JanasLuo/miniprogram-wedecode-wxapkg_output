$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'needCustom']])
Z([3,'ellipsis-wrapper'])
Z([[2,'+'],[[2,'+'],[1,'max-height:'],[[7],[3,'maxHeight']]],[1,'px']])
Z([[7],[3,'showEllipsis']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var f5C=_n('view')
var c6C=_v()
_(f5C,c6C)
if(_oz(z,0,e,s,gg)){c6C.wxVkey=1
var h7C=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var c9C=_n('slot')
_(h7C,c9C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,3,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(c6C,h7C)
}
else{c6C.wxVkey=2
var o0C=_n('slot')
_(c6C,o0C)
}
c6C.wxXCkey=1
_(r,f5C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.wxml'] = [$gwx_XC_16, './@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.wxml'];else __wxAppCode__['@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.wxml'] = $gwx_XC_16( './@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.wxml' );
	;__wxRoute = "@y/dt/src/captain/item-card/components/ellipsis-wrapper/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.js";define("@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("G12H",Object.assign({},require("~/v.js").modules,{G12H:function(e,t,i){i.r(t);var s={name:"ellipsis-wrapper",props:{height:{type:Number,default:0},needCustom:{type:Boolean,default:!0}},data(){return{showEllipsis:!1,maxHeight:this.height+1}},mounted(){this.needCustom&&this.createSelectorQuery().select(".ellipsis-wrapper").boundingClientRect(e=>{(null==e?void 0:e.height)>this.height&&(this.showEllipsis=!0),this.maxHeight--}).exec()}},r=i("9ZMt");t.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.js'});require("@y/dt/src/captain/item-card/components/ellipsis-wrapper/index.js");