$gwx63_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_0 || [];
function gz$gwx63_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_0=true;
var x=['./pages/cart_subpackage/count-down/count-down.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_subpackage/count-down/count-down.wxml'] = [$gwx63_XC_0, './pages/cart_subpackage/count-down/count-down.wxml'];else __wxAppCode__['pages/cart_subpackage/count-down/count-down.wxml'] = $gwx63_XC_0( './pages/cart_subpackage/count-down/count-down.wxml' );
	;__wxRoute = "pages/cart_subpackage/count-down/count-down";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_subpackage/count-down/count-down.js";define("pages/cart_subpackage/count-down/count-down.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../bases/component.js").JDComponent)({properties:{topStrip:{type:Object,value:{}}},behaviors:[],data:{preheatsStatus:!1,countDown:""},observers:{topStrip:function(t){this.countDown(t)}},methods:{countDown:function(t){var e=this,o=t.endTime,i=t.startTime,s=t.state,r=t.topBeforeCountdownTime,a=(new Date).getTime(),n=(i-a)/1e3;this.clearTimer(),s?(this.timer=this.$setInterval(function(){e.formateTime(o)},1e3),console.log("正式期活动")):n>r?(this.setData({preheatsStatus:!0}),console.log("开始时间大于标准时间")):(this.setData({preheatsStatus:!1}),this.timer=this.$setInterval(function(){e.formateTime(i)},1e3),console.log("开始时间小于标准时间"))},formateTime:function(t){var e=t-(new Date).getTime(),o=void 0,i=void 0,s=void 0,r=void 0;e>=0?(o=Math.floor(e/1e3/60/60/24),i=Math.floor(e/1e3/60/60%24),s=Math.floor(e/1e3/60%60),r=Math.floor(e/1e3%60),i=i<10?"0"+i:i,s=s<10?"0"+s:s,r=r<10?"0"+r:r,this.setData({countDown:o>0?o+"天"+i+":"+s+":"+r:i+":"+s+":"+r})):this.clearTimer()},clearTimer:function(){this.timer&&this.$clearInterval(this.timer)}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart_subpackage/count-down/count-down.js'});require("pages/cart_subpackage/count-down/count-down.js");