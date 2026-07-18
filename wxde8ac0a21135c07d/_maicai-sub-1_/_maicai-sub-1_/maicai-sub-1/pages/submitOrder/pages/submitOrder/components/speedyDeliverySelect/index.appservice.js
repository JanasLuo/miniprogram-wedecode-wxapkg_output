$gwx62_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_69 || [];
function gz$gwx62_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'speedy-delivery'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/speedy-delivery.15e79e.png'])
Z([3,'handleSelectSpeedyDelivery'])
Z([3,'custom-class'])
Z([3,'mini'])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_69=true;
var x=['./maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_69_1()
var xABB=_n('view')
_rz(z,xABB,'class',0,e,s,gg)
var oBBB=_n('image')
_rz(z,oBBB,'src',1,e,s,gg)
_(xABB,oBBB)
var fCBB=_mz(z,'bitc-btn',['plain',-1,'bindbtnclick',2,'class',1,'size',2],[],e,s,gg)
_(xABB,fCBB)
_(r,xABB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.wxml'] = [$gwx62_XC_69, './maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.wxml'];else __wxAppCode__['maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.wxml'] = $gwx62_XC_69( './maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.wxml' );
	;__wxRoute = "maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.js";define("maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../maicai/utils/component")({properties:{packageInfoItem:{type:Object}},methods:{handleSelectSpeedyDelivery:function(){this.triggerEvent("selectSpeedyDelivery",this.data.packageInfoItem)}}});
},{isPage:false,isComponent:true,currentFile:'maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.js'});require("maicai-sub-1/pages/submitOrder/pages/submitOrder/components/speedyDeliverySelect/index.js");