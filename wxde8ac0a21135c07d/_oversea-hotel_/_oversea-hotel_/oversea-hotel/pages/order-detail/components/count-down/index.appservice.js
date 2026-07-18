$gwx52_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_97 || [];
function gz$gwx52_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_97=true;
var x=['./oversea-hotel/pages/order-detail/components/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_97_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/order-detail/components/count-down/index.wxml'] = [$gwx52_XC_97, './oversea-hotel/pages/order-detail/components/count-down/index.wxml'];else __wxAppCode__['oversea-hotel/pages/order-detail/components/count-down/index.wxml'] = $gwx52_XC_97( './oversea-hotel/pages/order-detail/components/count-down/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/order-detail/components/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/order-detail/components/count-down/index.js";define("oversea-hotel/pages/order-detail/components/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="TIMEOUT";Component({properties:{date:{type:Number,value:-1,observer:function(t){this.data.timer&&this.clearTimer(),t<0&&(t=0),this.data.num=t,this.start()}}},data:{showTime:"00:00",timer:null,num:0},methods:{init:function(){this.data.num=0},clearTimer:function(){clearInterval(this.data.timer),this.data.timer=null},format:function(t){var a=Math.floor(t/60);t%=60;var e=Math.floor(t/1);return(a=a<10?"0"+a:""+a)+":"+(e=e<10?"0"+e:""+e)},start:function(){var a=this,e=this;this.data.timer=setInterval((function(){a.data.num<=0&&(a.clearTimer(),a.triggerEvent(t,{},{})),a.setData({showTime:e.format(e.data.num)}),a.computed()}),1e3)},computed:function(){this.data.num-=1,this.data.num<1&&(this.data.num=0)}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/pages/order-detail/components/count-down/index.js'});require("oversea-hotel/pages/order-detail/components/count-down/index.js");