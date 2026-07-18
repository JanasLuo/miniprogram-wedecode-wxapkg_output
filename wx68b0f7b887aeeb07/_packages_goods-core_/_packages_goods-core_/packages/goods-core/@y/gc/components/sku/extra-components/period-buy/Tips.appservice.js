$gwx63_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_74 || [];
function gz$gwx63_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tips']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_74=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_74_1()
var fKP=_v()
_(r,fKP)
if(_oz(z,0,e,s,gg)){fKP.wxVkey=1
}
fKP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'] = [$gwx63_XC_74, './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'] = $gwx63_XC_74( './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js";define("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("CF91",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{CF91:function(e,t,i){i.r(t);var s=i("NHEX"),r=i.n(s),u=i("eDYq"),o={name:"PeriodBuyTips",props:{opt:Object},data:()=>({tips:""}),watch:{opt:{handler(){this.setTips()},immediate:!0}},methods:{getPeriodbuyNum(){var e=r()(this.opt,"periodBuy.periodSku",[]);if(1===e.length)return e[0].num;var t="",{selectedId:i=0}=this.opt;return!i||e.length<1||e.some(e=>e.skuId===i&&(t=e.num,!0)),t},setTips(){var{period:e}=this.opt.periodBuy||{},t=this.getPeriodbuyNum();if(t){var i=this.opt.skuNum*t;this.tips=u.b[e]?u.b[e]+"1期，共"+t+"期，共"+i+"件":"共"+t+"期，共"+i+"件"}else this.tips=""}},ud:!0},d=i("9ZMt");t.default=d.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js");