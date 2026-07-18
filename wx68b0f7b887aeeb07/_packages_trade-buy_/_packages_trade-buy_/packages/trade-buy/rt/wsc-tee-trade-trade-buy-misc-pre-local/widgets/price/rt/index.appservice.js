$gwx22_XC_141=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_141 || [];
function gz$gwx22_XC_141_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_141_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_141_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_141_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'formatPrice']],[1,1]])
Z([[7],[3,'formatOriginPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_141_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_141_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_141=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_141=true;
var x=['./packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_141_1()
var oFCB=_n('view')
var xGCB=_v()
_(oFCB,xGCB)
if(_oz(z,0,e,s,gg)){xGCB.wxVkey=1
}
var oHCB=_v()
_(oFCB,oHCB)
if(_oz(z,1,e,s,gg)){oHCB.wxVkey=1
}
xGCB.wxXCkey=1
oHCB.wxXCkey=1
_(r,oFCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_141";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_141();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.wxml'] = [$gwx22_XC_141, './packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.wxml'];else __wxAppCode__['packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.wxml'] = $gwx22_XC_141( './packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.wxml' );
	;__wxRoute = "packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.js";define("packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ya9/",Object.assign({},require("~/v.js").modules,{"ya9/":function(r,e,i){i.r(e);var t=i("xyw3"),n={props:{price:{type:[String,Number],required:!0,default:0},originPrice:{type:[String,Number],default:0},originStyle:{type:String,default:""},themeGeneralColor:{type:String,default:""}},computed:{formatOriginPrice(){var r=this.originPrice;if(r){if(!(r>this.price))return"";var e=Object(t.a)(r).toYuan().split("."),i=+e[1].split("").reverse().join("");return e[1]=i.toString().split("").reverse().join(""),+e[1]||e.splice(1,1),e.join(".")}},formatPrice(){var r=this.price.toString();-1===r.indexOf(",")&&(r=Object(t.a)(r).toYuan());var e=r.split("."),i=+e[1].split("").reverse().join("");return e[1]=i.toString().split("").reverse().join(""),+e[1]||e.splice(1,1),e}},ud:!0},o=i("9ZMt");e.default=o.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.js'});require("packages/trade-buy/rt/wsc-tee-trade-trade-buy-misc-pre-local/widgets/price/rt/index.js");