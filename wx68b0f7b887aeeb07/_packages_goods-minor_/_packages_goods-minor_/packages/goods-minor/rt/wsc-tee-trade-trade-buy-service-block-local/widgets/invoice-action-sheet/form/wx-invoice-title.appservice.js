$gwx64_XC_173=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_173 || [];
function gz$gwx64_XC_173_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_173_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_173_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_173_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_173_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_173_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_173=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_173=true;
var x=['./packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_173_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_173";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_173();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.wxml'] = [$gwx64_XC_173, './packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.wxml'] = $gwx64_XC_173( './packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.wxml' );
	;__wxRoute = "packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.js";define("packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("uXlB",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{uXlB:function(e,s,a){a.r(s);var t=a("AGZf"),i=a("1RYO"),r=a("7m36"),c={methods:{getWxInvoiceTitle(){Object(i.a)("scope.invoiceTitle").then(()=>{wx.chooseInvoiceTitle({success:e=>{var{errMsg:s,type:a,taxNumber:i="",bankAccount:c="",bankName:n="",companyAddress:o="",telephone:u="",title:l=""}=e||{};if(s===r.a.wxInvoiceStatus.ok){var m="",p="";switch(a){case 0:case"0":m=r.a.raiseType.enterprise,p="assign-invoice-enterprise";break;case 1:case"1":m=r.a.raiseType.personal,p="assign-invoice-personal";}var v={userName:l||""};"0"!==a&&0!==a||Object.assign(v,{taxpayerId:i,openingBankName:n,bankAccount:c,address:o,phone:u}),this.$emit("assign-invoice-common",m),this.$emit(p,v)}else Object(t.a)(e.errMsg||"调用微信抬头失败")},fail:e=>{e.errMsg!==r.a.wxInvoiceStatus.cancel&&Object(t.a)(e.errMsg||"调用微信抬头失败")}})}).catch(()=>{Object(t.a)("获取失败，请检查获取发票抬头的权限")})}},ud:!0},n=a("9ZMt");s.default=n.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.js'});require("packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/wx-invoice-title.js");