$gwx7_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_62 || [];
function gz$gwx7_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_62=true;
var x=['./pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_62_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.wxml'] = [$gwx7_XC_62, './pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.wxml'];else __wxAppCode__['pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.wxml'] = $gwx7_XC_62( './pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.wxml' );
	;__wxRoute = "pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.js";define("pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp"],{"219a":function(e,t,o){var a=o("88a1"),r=o.n(a);r.a},"88a1":function(e,t,o){},e7f4:function(e,t,o){o.r(t);var a=o("5ecd"),r={inject:["hqBridge"],props:{data:{type:Object,default:function(){}}},components:{},data:function(){return{profitList:[],env:this.hqBridge.ENV,activeTabIndex:0}},computed:{swiper:function(){var e;return null===(e=this.$refs.performanceBar)||void 0===e?void 0:e.swiper},isMp:function(){return"mp"===this.hqBridge.ENV}},created:function(){this.setProfitList()},methods:{setColor:a.f,setProfitList:function(){this.profitList=[{title:"近3月主板新股表现",subTitle:"平均每签获利",amount:this.data.stock},{title:"近3月新债表现",subTitle:"平均每签获利",amount:this.data.bond}]},swiperChange:function(e){var t=((null==e?void 0:e.detail)||{}).current;this.activeTabIndex=t||0},gotoNewStockPurchase:function(){var e=0===this.activeTabIndex?"stock":"bond";if("wzq"===this.env)this.hqBridge.routeTo({path:"/newstockpurchase",query:{market:"hs",type:e,timestamp:Date.now(),periodTab:0}});else if("mp"===this.hqBridge.ENV)this.hqBridge.routeTo({path:"/pages/market/pages/DxPerformDetailPage",query:{market:"hs",type:e,timestamp:Date.now(),periodTab:0}});else if("app"===this.hqBridge.ENV){var t=encodeURIComponent(JSON.stringify({p_key:"newstockpurchase",p_showNav:!0,market:"hs",type:e,period:90}));this.hqBridge.routeTo({url:"qqstock://Hippy?info=".concat(t)})}this.hqBridge.report("hq.xingurili.goto_purchase_hs_".concat(e))}}},n=(o("219a"),o("2877")),i=Object(n.a)(r,(function(){var e=this,t=(e.$createElement,e._self._c,o("909c")),a=e.__map(e.profitList,(function(t,o){return{$orig:e.__get_orig(t),m0:e.setColor(t.amount)}}));e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.gotoNewStockPurchase()}),e.$mp.data=Object.assign({},{$root:{m1:t,l0:a}})}),[],!1,null,"e5408d8c",null);t.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp-create-component",{"/pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp-create-component":function(e,t,o){o("543d").createComponent(o("e7f4"))}},[["/pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.js'});require("pages/market/stock-hq-dxpage/components/hs-page/PerformanceBarMp.js");