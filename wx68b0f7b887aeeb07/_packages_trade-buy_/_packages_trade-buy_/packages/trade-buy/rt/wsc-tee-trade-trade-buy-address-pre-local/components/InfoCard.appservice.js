$gwx22_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_89 || [];
function gz$gwx22_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'c5fab8'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[7],[3,'customStyle']])
Z([[7],[3,'showArrow']])
Z([3,'_tic'])
Z([3,'c37981'])
Z([3,'#969799'])
Z([3,'arrow'])
Z([3,'16px'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_89=true;
var x=['./packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_89_1()
var b9W=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var xAX=_n('slot')
_(b9W,xAX)
var o0W=_v()
_(b9W,o0W)
if(_oz(z,4,e,s,gg)){o0W.wxVkey=1
var oBX=_mz(z,'a',['bind:_init',5,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(o0W,oBX)
}
o0W.wxXCkey=1
o0W.wxXCkey=3
_(r,b9W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.wxml'] = [$gwx22_XC_89, './packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.wxml'];else __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.wxml'] = $gwx22_XC_89( './packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.wxml' );
	;__wxRoute = "packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.js";define("packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("AeXT",Object.assign({},require("~/v.js").modules,{AeXT:function(e,t,r){r.r(t);var o={props:{showArrow:{type:Boolean,default:!0},customStyle:{type:Object,default:()=>({})}},methods:{onClick(){}},ud:!0},u=r("9ZMt");t.default=u.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.js'});require("packages/trade-buy/rt/wsc-tee-trade-trade-buy-address-pre-local/components/InfoCard.js");