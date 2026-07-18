$gwx69_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_46 || [];
function gz$gwx69_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMachError'])
Z([3,'c_hgowsqb'])
Z([[7],[3,'customEnvs']])
Z([[6],[[7],[3,'contentData']],[3,'stringData']])
Z([[7],[3,'debug']])
Z([3,'wx_cross_buy'])
Z([[6],[[7],[3,'contentData']],[3,'templateId']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_46=true;
var x=['./waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_46_1()
var o0R=_mz(z,'ad-mach-container',['binderror',0,'cid',1,'customEnvs',1,'data',2,'debug',3,'moduleId',4,'templateId',5],[],e,s,gg)
_(r,o0R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.wxml'] = [$gwx69_XC_46, './waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.wxml'] = $gwx69_XC_46( './waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.js";define("waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../waimai-mt/mt-app-adaptor.js").Component;require("../../../../runtime.js"),function(){var a={id:5770,ids:[5770]};a.modules={7447:function(){},4275:function(){},7210:function(){t({properties:{jsonData:{type:Object,value:{}},customEnvs:{type:Object,value:{}},debug:{type:Boolean,value:!1}},data:{contentData:{},hideTemplate:!1},observers:{jsonData:function(t){this.updateJsonData(t)}},methods:{onMachError:function(){this.setData({hideTemplate:!0}),this.triggerEvent("error")},updateJsonData:function(t){if(t&&t.crossBuyData&&t.crossBuyData.string_data){var a=null;try{a=JSON.parse(t.crossBuyData.string_data)}catch(t){a=null}a&&this.setData({contentData:{stringData:a,templateId:t.crossBuyData.template_id,moduleId:"across-store-buy"}})}}}})},1007:function(t){t.exports={}}};var e=require("../../../../runtime.js");e.C(a);var r=function(t){return e(e.s=t)};r(7210),r(7447),r(1007),r(4275)}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.js'});require("waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-cross-buy/index.js");