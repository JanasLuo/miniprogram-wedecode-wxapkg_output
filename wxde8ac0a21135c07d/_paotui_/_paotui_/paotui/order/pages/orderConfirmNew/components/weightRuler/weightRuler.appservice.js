$gwx102_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_59 || [];
function gz$gwx102_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_59=true;
var x=['./paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_59_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.wxml'] = [$gwx102_XC_59, './paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.wxml'];else __wxAppCode__['paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.wxml'] = $gwx102_XC_59( './paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.wxml' );
	;__wxRoute = "paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.js";define("paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../constants.js");var t=e(require("../../../../../modules/customComponent.js")),i=require("../../store/index.js"),a=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0}),r={line:"#D9D9D9",fontSize:16};(0,t.default)({properties:{min:{type:Number,value:0},max:{type:Number,value:100},single:{type:Number,value:40},styles:{type:Object,value:r}},data:{calWeignt:-1,weightSliderWidth:0},attached:function(){(0,i.useStore)(this,["weightRulerValue"])},ready:function(){var e=this;this.init(),a.nextTick((function(){e.createSelectorQuery().select(".scale-wrapper").boundingClientRect((function(t){var i=t?t.width:0;e.setData({weightSliderWidth:i})})).exec()}))},observers:{weightRulerValue:function(e){var t=e<5?-1:parseInt(e/5);this.setData({calWeignt:t})}},methods:{init:function(){var e=this.data.min||0,t=((this.data.max||0)-e)/5,i=Object.assign(r,this.data.styles);this.setData({grid:t,styles:i})},chooseWeight:function(e){var t=4===e.detail.value?1:e.detail.value;(0,i.dispatch)({weightRulerValue:t}),this.triggerEvent("handle-weight-track",t)},changeingWeight:function(e){var t=4===e.detail.value?1:e.detail.value;(0,i.dispatch)({weightRulerValue:t})}}});
},{isPage:false,isComponent:true,currentFile:'paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.js'});require("paotui/order/pages/orderConfirmNew/components/weightRuler/weightRuler.js");