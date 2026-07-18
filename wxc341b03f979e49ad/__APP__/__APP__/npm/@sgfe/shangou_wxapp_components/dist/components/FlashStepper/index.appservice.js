$gwx_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_95 || [];
function gz$gwx_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'flash_stepper'])
Z([[2,'&&'],[[7],[3,'expandable']],[[7],[3,'count']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'expandable']]],[[7],[3,'count']]],[[7],[3,'bubble']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_95=true;
var x=['./npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_95_1()
var c65=_n('view')
_rz(z,c65,'class',0,e,s,gg)
var h75=_v()
_(c65,h75)
if(_oz(z,1,e,s,gg)){h75.wxVkey=1
}
var o85=_v()
_(c65,o85)
if(_oz(z,2,e,s,gg)){o85.wxVkey=1
}
h75.wxXCkey=1
o85.wxXCkey=1
_(r,c65)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.wxml'] = [$gwx_XC_95, './npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.wxml'];else __wxAppCode__['npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.wxml'] = $gwx_XC_95( './npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.wxml' );
	;__wxRoute = "npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index";__wxRouteBegin = true;__wxAppCurrentFile__="npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.js";define("npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{type:{type:Number,value:0,observer:function(){}},enable:{type:Boolean,value:!0},count:{type:Number,value:0},maxCount:{type:Number,value:9999},expandable:{type:Boolean,value:!0},bubble:{type:String},onAddClick:{type:Function,value:function(){}},onDecClick:{type:Function,value:function(){}},onError:{type:Function,value:function(){}}},data:{},methods:{onAddTap:function(){var e=this.properties,t=e.count,n=e.enable,o=e.maxCount;n?t>=o&&o>=0?this.triggerEvent("onError",{type:3}):this.triggerEvent("onAddClick"):this.triggerEvent("onError",{type:1})},onDecTap:function(){this.properties.enable?this.triggerEvent("onDecClick"):this.triggerEvent("onError",{type:2})}}});
},{isPage:false,isComponent:true,currentFile:'npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.js'});require("npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index.js");