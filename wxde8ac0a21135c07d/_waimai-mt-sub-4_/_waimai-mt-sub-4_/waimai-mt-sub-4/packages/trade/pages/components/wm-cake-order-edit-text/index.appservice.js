$gwx69_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_37 || [];
function gz$gwx69_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_37=true;
var x=['./waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.wxml'] = [$gwx69_XC_37, './waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.wxml'] = $gwx69_XC_37( './waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.js";define("waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../waimai-mt/mt-app-adaptor.js"),t=e.Component,n=e.wx;require("../../../runtime.js"),function(){var e={id:2537,ids:[2537]};e.modules={96:function(){},4149:function(){},5442:function(){t({properties:{content:{type:String,value:""},placeHolder:{type:String,value:""},inputType:{type:String,value:""},maxLength:{type:Number,value:""},onTextChangedCb:{type:Function},color:{type:String,value:"#222426"},fontSize:{type:String,value:"14"},focus:{type:Boolean,value:!1},onFocusCb:{type:Function}},observers:{},attached:function(){},ready:function(){},detached:function(){},methods:{onFocusChanged:function(){this.properties.onFocusCb&&this.triggerEvent("event",{type:"customeEvent",detail:{cbName:this.properties.onFocusCb,params:[""]}},{})},onInputChange:function(e){e.detail.value.length>=20&&n.showToast({title:"最多输入20字哦~",icon:"none"})},onTextChanged:function(e){var t=e.detail.value;this.properties.onTextChangedCb&&this.triggerEvent("event",{type:"customeEvent",detail:{cbName:this.properties.onTextChangedCb,params:[t]}},{})}}})},2474:function(e){e.exports={}}};var o=require("../../../runtime.js");o.C(e);var i=function(e){return o(o.s=e)};i(5442),i(96),i(2474),i(4149)}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.js'});require("waimai-mt-sub-4/packages/trade/pages/components/wm-cake-order-edit-text/index.js");