$gwx6_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_48 || [];
function gz$gwx6_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_48=true;
var x=['./pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'] = [$gwx6_XC_48, './pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'];else __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'] = $gwx6_XC_48( './pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml' );
	;__wxRoute = "pages/quote/wzq-detail-trade-detail/components/FlashPrice";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/wzq-detail-trade-detail/components/FlashPrice.js";define("pages/quote/wzq-detail-trade-detail/components/FlashPrice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/quote/wzq-detail-trade-detail/components/FlashPrice"],{"38bf":function(t,e,o){var i=o("94a7");o.n(i).a},"94a7":function(t,e,o){},b78a:function(t,e,o){o.r(e);var i={props:["type","i","quote","maxAmount"],data:function(){return{bgColorRise:!1,bgColorDrop:!1}},computed:{price:function(){return this.quote.fiveTrans?this.quote.fiveTrans["".concat(this.type,"jg").concat(this.i)]:0},amount:function(){return this.quote.fiveTrans?this.quote.fiveTrans["".concat(this.type,"sl").concat(this.i)]:0},priceColor:function(){var t=this.quote.zsj;return isNaN(this.price)||isNaN(t)?"":+this.price==+t?"color-equal":+this.price>+t?"color-rise":"color-drop"},percentWidth:function(){return isNaN(parseFloat(this.amount))||!this.maxAmount?"0%":"".concat(this.formatTextToNumber(this.amount)/this.maxAmount*100,"%")}},watch:{amount:function(t,e){var o=this;this.lastI&&this.i!==this.lastI?this.lastI=this.i:(this.lastI=this.i,this.bgColorRise=!1,this.bgColorDrop=!1,t>e?(this.bgColorRise=!0,setTimeout((function(){o.bgColorRise=!1}),300)):t<e&&(this.bgColorDrop=!0,setTimeout((function(){o.bgColorDrop=!1}),300)))}},methods:{formatTextToNumber:function(t){var e=parseFloat(t);return isNaN(e)?0:/万/.test(t)?1e4*e:/亿/.test(t)?1e8*e:e}}},a=(o("38bf"),o("2877")),s=Object(a.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"5081a5e9",null);e.default=s.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/quote/wzq-detail-trade-detail/components/FlashPrice-create-component",{"/pages/quote/wzq-detail-trade-detail/components/FlashPrice-create-component":function(t,e,o){o("543d").createComponent(o("b78a"))}},[["/pages/quote/wzq-detail-trade-detail/components/FlashPrice-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/wzq-detail-trade-detail/components/FlashPrice.js'});require("pages/quote/wzq-detail-trade-detail/components/FlashPrice.js");