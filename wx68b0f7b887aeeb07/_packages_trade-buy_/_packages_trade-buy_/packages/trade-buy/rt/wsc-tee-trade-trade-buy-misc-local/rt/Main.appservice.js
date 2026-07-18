$gwx22_XC_136=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_136 || [];
function gz$gwx22_XC_136_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_136_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_136_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_136_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[9],[[9],[[9],[[8],'custom',[[8],'en',[1,'onSkuCustom']]],[[8],'selected',[[8],'en',[1,'onSkuSelected']]]],[[8],'submit',[[8],'en',[1,'onSkuSubmit']]]],[[8],'hide',[[8],'en',[1,'onSkuHide']]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'presentSkuData']])
Z([[7],[3,'tradeSkuData']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_136_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_136_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_136=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_136=true;
var x=['./packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_136_1()
var eFAB=_mz(z,'a',['bind:_init',0,'bind:custom',1,'bind:hide',1,'bind:selected',2,'bind:submit',3,'data-t',4,'kdtId',5,'presentSkuData',6,'tradeSkuData',7],[],e,s,gg)
_(r,eFAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_136";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_136();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'] = [$gwx22_XC_136, './packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'];else __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml'] = $gwx22_XC_136( './packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.wxml' );
	;__wxRoute = "packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.js";define("packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("VvYM",Object.assign({},require("~/v.js").modules,{VvYM:function(t,e,s){s.r(e);var u=s("YeA1"),a={data:()=>({kdtId:0,themeColors:{},tradeSkuData:null,presentSkuData:null}),created(){Object(u.b)(this,["kdtId","themeColors"]),Object(u.d)(this,{"sku:show":t=>this.skuShow(t),"present-sku:show":t=>{this.presentSkuData=t},"sku:hide":()=>this.onSkuHide()})},methods:{onSkuCustom(t){this.ctx.event.emit("sku:custom",t)},onSkuSelected(t){this.ctx.event.emit("sku:selected",t)},onSkuSubmit(t){this.ctx.event.emit("sku:submit",t)},onSkuHide(){this.ctx.data.showSku=!1,this.tradeSkuData=null,this.presentSkuData=null},skuShow(t){this.ctx.data.showSku=!0,this.tradeSkuData=t}},ud:!0},i=s("9ZMt");e.default=i.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.js'});require("packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-local/rt/Main.js");