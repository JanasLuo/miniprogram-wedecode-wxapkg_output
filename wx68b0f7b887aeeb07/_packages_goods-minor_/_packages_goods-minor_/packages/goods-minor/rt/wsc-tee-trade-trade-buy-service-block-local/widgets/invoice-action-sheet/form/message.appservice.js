$gwx64_XC_172=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_172 || [];
function gz$gwx64_XC_172_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_172_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_172_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_172_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'padding-left:0px'])
Z([[8],'change',[[8],'en',[1,'onEmailChange']]])
Z([3,'c92b3f'])
Z([3,'收票邮箱'])
Z([3,'用于向你发送电子发票'])
Z([3,'72px'])
Z([[6],[[7],[3,'emailList']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_172_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_172_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_172=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_172=true;
var x=['./packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_172_1()
var o4GB=_mz(z,'a',['bind:_init',0,'bind:change',1,'border',1,'customStyle',2,'data-t',3,'inputClass',4,'label',5,'placeholder',6,'titleWidth',7,'value',8],[],e,s,gg)
_(r,o4GB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_172";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_172();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.wxml'] = [$gwx64_XC_172, './packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.wxml'] = $gwx64_XC_172( './packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.wxml' );
	;__wxRoute = "packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.js";define("packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("OUAU",Object.assign({},require("~/v.js").modules,{OUAU:function(e,i,t){t.r(i);var o={props:{invoice:Object},computed:{emailList(){return this.invoice.common.emailList}},methods:{onEmailChange(e){this.$emit("assign-invoice-common",{emailList:[e.value]})}},ud:!0},s=t("9ZMt");i.default=s.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.js'});require("packages/goods-minor/rt/wsc-tee-trade-trade-buy-service-block-local/widgets/invoice-action-sheet/form/message.js");