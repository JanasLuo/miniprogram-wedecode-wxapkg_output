$gwx22_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_84 || [];
function gz$gwx22_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'padding-bottom: 10px; background: #fff'])
Z([3,'_tic'])
Z([1,false])
Z([3,'d5a4c'])
Z([3,'提货方式'])
Z([3,'70px'])
Z([[7],[3,'showRetailPickUpWayErrorToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_84=true;
var x=['./packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_84_1()
var cLW=_n('view')
_rz(z,cLW,'style',0,e,s,gg)
var oNW=_mz(z,'a',['bind:_init',1,'border',1,'customClass',2,'title',3,'titleWidth',4],[],e,s,gg)
_(cLW,oNW)
var hMW=_v()
_(cLW,hMW)
if(_oz(z,6,e,s,gg)){hMW.wxVkey=1
}
hMW.wxXCkey=1
_(r,cLW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.wxml'] = [$gwx22_XC_84, './packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.wxml'];else __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.wxml'] = $gwx22_XC_84( './packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.wxml' );
	;__wxRoute = "packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.js";define("packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("rP1C",Object.assign({},require("~/v.js").modules,{rP1C:function(a,t,i){i.r(t);var e=i("YeA1"),r={data(){return{value:this.ctx.data.retailPickUpWayValue||"",pickUpWays:this.ctx.data.retailPickUpWays||[],showRetailPickUpWayErrorToast:!1}},created(){Object(e.b)(this,["showRetailPickUpWayErrorToast"])},methods:{onSwitchPickUpWay(a){if(a!==this.value){this.value=a,this.ctx.data.showRetailPickUpWayErrorToast=!1;var t=this.pickUpWays.find(t=>t.value===a);this.ctx.process.invoke("updatePickUpWay",t)}}}},s=i("9ZMt");t.default=s.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.js'});require("packages/trade-buy/rt/wsc-tee-trade-retail-order-local/widgets/rt/PickUpWay.js");