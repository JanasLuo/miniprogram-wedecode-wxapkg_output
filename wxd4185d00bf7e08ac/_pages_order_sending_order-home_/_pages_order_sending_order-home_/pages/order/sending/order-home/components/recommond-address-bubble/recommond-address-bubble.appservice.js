$gwx24_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_16 || [];
function gz$gwx24_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeBubbleHandler'])
Z([3,'close'])
Z([3,'#FFFFFF'])
Z([3,'rgba(10, 15, 22, 0.9)'])
Z([3,'close-filled'])
Z([3,'40'])
Z(z[2])
Z([3,'location-underline'])
Z([3,'32'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_16=true;
var x=['./pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_16_1()
var oJF=_n('fragment')
var cKF=_mz(z,'svg',['catchtap',0,'class',1,'color',1,'fill',2,'icon',3,'size',4],[],e,s,gg)
_(oJF,cKF)
var oLF=_mz(z,'svg',['color',6,'icon',1,'size',2],[],e,s,gg)
_(oJF,oLF)
_(r,oJF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.wxml'] = [$gwx24_XC_16, './pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.wxml'];else __wxAppCode__['pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.wxml'] = $gwx24_XC_16( './pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.wxml' );
	;__wxRoute = "pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.js";define("pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../config/hosts.js");Component({properties:{recommondSendAddress:{type:Object,value:{}},autoCloseDelay:{type:Number,value:0},title:{type:String,value:""}},ready:function(){var e=this,t=this.properties.autoCloseDelay;t&&(this.timer=setTimeout((function(){e.clearTimer(),e.clearRecommondAddress()}),t))},data:{imageCDNPath:e.imageCDNPath},timer:0,methods:{closeBubbleHandler:function(){this.clearTimer(),this.triggerEvent("closeRecommondAddress")},clearTimer:function(){clearTimeout(this.timer),this.setData({timer:0})},clearRecommondAddress:function(){this.triggerEvent("clearRecommondAddress")},confirm:function(){this.clearTimer(),this.triggerEvent("useRecommondAddress")}}});
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.js'});require("pages/order/sending/order-home/components/recommond-address-bubble/recommond-address-bubble.js");