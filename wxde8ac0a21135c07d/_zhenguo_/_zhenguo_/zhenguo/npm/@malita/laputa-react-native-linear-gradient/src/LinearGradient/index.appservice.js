$gwx29_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_29 || [];
function gz$gwx29_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_29=true;
var x=['./zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_29_1()
var l9E=_n('slot')
_(r,l9E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.wxml'] = [$gwx29_XC_29, './zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.wxml'];else __wxAppCode__['zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.wxml'] = $gwx29_XC_29( './zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.wxml' );
	;__wxRoute = "zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.js";define("zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@mtfe/weapp-privacy-api/index.js").default;Component(t.__bridge.reactCompHelper({properties:{colors:{type:Array,value:[]},locations:{type:Array,value:[]},start:{type:Object,value:{x:.5,y:0}},end:{type:Object,value:{x:.5,y:1}}},observers:{"colors, locations":function(){this.setLinearGradient()}},ready:function(){this.setLinearGradient()},methods:{getColors:function(){var t=this;return this.data.colors.map((function(e,a){var r,n=null===(r=t.data.locations)||void 0===r?void 0:r[a],i="";return n&&(i=" "+100*n+"%"),e+i})).join(",")},setLinearGradient:function(){var e=this,a=1,r=1;(this.$comp?this.$comp.createSelectorQuery():t.createSelectorQuery().in(this)).select(".lg-container").boundingClientRect((function(t){t&&(a=t.width,r=t.height);var n=Math.atan2(a*(e.data.end.y-e.data.start.y),r*(e.data.end.x-e.data.start.x))+Math.PI/2;n=n*(180/Math.PI)+"deg";var i="";e.data.contentContainerStyle&&(i=e.data.contentContainerStyle),e.data._outFlexStyles&&(i=i+" "+e.data._outFlexStyles),e.setData({_style:i+" background-image: linear-gradient("+n+","+e.getColors()+")"})})).exec()}}}));
},{isPage:false,isComponent:true,currentFile:'zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.js'});require("zhenguo/npm/@malita/laputa-react-native-linear-gradient/src/LinearGradient/index.js");