$gwx7_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_48 || [];
function gz$gwx7_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_48=true;
var x=['./pages/market/stock-hq-dxpage/components/detail-page/HeadStock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/HeadStock.wxml'] = [$gwx7_XC_48, './pages/market/stock-hq-dxpage/components/detail-page/HeadStock.wxml'];else __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/HeadStock.wxml'] = $gwx7_XC_48( './pages/market/stock-hq-dxpage/components/detail-page/HeadStock.wxml' );
	;__wxRoute = "pages/market/stock-hq-dxpage/components/detail-page/HeadStock";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-dxpage/components/detail-page/HeadStock.js";define("pages/market/stock-hq-dxpage/components/detail-page/HeadStock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-dxpage/components/detail-page/HeadStock"],{4526:function(e,t,o){o.r(t);var i=o("57fb"),a=o("5ecd"),n={name:"HeadStock",inject:{hqBridge:{},isZxgMiniApp:{default:!1}},props:{info:{type:Object,default:function(){}},type:{type:String,default:null}},data:function(){return{env:this.hqBridge.ENV}},methods:{seeMore:function(){var e=this.info||{},t=e.code,o=e.name,n=i.g.splitSymbol(t),s=n.market,r=n.scode,c={market:s,scode:r};if(this.type&&"bond"===this.type?"sh"===s&&this.hqBridge.report("hq.xingurili.hs_detail_goto_hangqing_bond"):(c.tabs="brief","sh"===s&&this.hqBridge.report("hq.xingurili.hs_detail_goto_hangqing_stock")),this.isZxgMiniApp)Object(a.d)(s,r);else{if("oem"===this.hqBridge.ENV&&this.hqBridge.routeTo({path:"/detail",query:c}),"mini"===this.hqBridge.ENV&&this.hqBridge.routeTo({path:"/detail",query:{type:s,scode:r}}),"wzq"===this.hqBridge.ENV){var d=i.g.splitSymbol(t),p=d.market,h=d.scode;this.hqBridge.routeTo({path:"/hq/stock/".concat(p,"/").concat(h)})}if("app"===this.hqBridge.ENV){var g="qqstock://StockDetail?info=".concat(encodeURIComponent(JSON.stringify({code:t,name:o,selectedTabTitle:"简况"})));this.hqBridge.routeTo({url:g})}if("mp"===this.hqBridge.ENV){if(!s||!r)return;this.hqBridge.routeTo({path:"/pages/quote/quote",query:{market:s,scode:r}})}}}}},s=(o("fdab"),o("2877")),r=Object(s.a)(n,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.seeMore(t)})}),[],!1,null,"450dfb94",null);t.default=r.exports},"86d5":function(e,t,o){},fdab:function(e,t,o){var i=o("86d5");o.n(i).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-dxpage/components/detail-page/HeadStock-create-component",{"/pages/market/stock-hq-dxpage/components/detail-page/HeadStock-create-component":function(e,t,o){o("543d").createComponent(o("4526"))}},[["/pages/market/stock-hq-dxpage/components/detail-page/HeadStock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-dxpage/components/detail-page/HeadStock.js'});require("pages/market/stock-hq-dxpage/components/detail-page/HeadStock.js");