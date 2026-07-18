$gwx6_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_56 || [];
function gz$gwx6_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showEtf']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_56=true;
var x=['./pages/quote/wzq-light-quotation/ETFBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_56_1()
var cOP=_v()
_(r,cOP)
if(_oz(z,0,e,s,gg)){cOP.wxVkey=1
}
cOP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/ETFBar.wxml'] = [$gwx6_XC_56, './pages/quote/wzq-light-quotation/ETFBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/ETFBar.wxml'] = $gwx6_XC_56( './pages/quote/wzq-light-quotation/ETFBar.wxml' );
	;__wxRoute = "pages/quote/wzq-light-quotation/ETFBar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/wzq-light-quotation/ETFBar.js";define("pages/quote/wzq-light-quotation/ETFBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/quote/wzq-light-quotation/ETFBar"],{"1a6f":function(t,e,o){var a=o("feee");o.n(a).a},2578:function(t,e,o){o.r(e);var a=o("a34a"),r=o.n(a),i=o("f93b"),n=o("57fb");function c(t,e,o,a,r,i,n){try{var c=t[i](n),u=c.value}catch(t){return void o(t)}c.done?e(u):Promise.resolve(u).then(a,r)}var u={inject:["hqBridge"],props:["symbol","scode","market","formattedSymbol"],data:function(){return{halfClientWidth:0,etfData:null,etfCode:"",showEtf:!1,etfbarPricezd:null}},computed:{dealPriceRatio:function(){return null!==this.etfbarPricezd?this.formatRatio(this.etfbarPricezd):this.etfData?this.formatRatio(this.etfData.price_ratio):"--"},colorRatio:function(){return this.getColor(+this.dealPriceRatio)},colorPosRatio:function(){var t;return this.getColor(+(null===(t=this.etfData)||void 0===t?void 0:t.posRatio))}},created:function(){this.getResult()},mounted:function(){this.hqBridge.report("hq.stock_detail.relative.etf.bar_exposure")},methods:{formatRatio:function(t){var e=Number(t);if(e===isNaN)return"";var o=e.toFixed(2);return e>0?"+".concat(o):o},goDetail:function(){if(this.hqBridge.report("hq.stock_detail.relative.etfbar_click"),this.etfCode){var t=n.g.splitSymbol(this.etfCode),e=t.market,o=t.scode;"mp"===this.hqBridge.ENV?this.hqBridge.routeTo({path:"/pages/quote/quote",query:{market:e,scode:o}}):this.hqBridge.routeTo({path:"/quote/detail",query:{market:e,scode:o}})}},gotoTeach:function(){this.hqBridge.report("hq.stock_detail.relative.etfbar.teach_click");var t={id:"SN202205231032327b86c1df"};"mp"===this.hqBridge.ENV?this.hqBridge.routeTo({path:"/pages/newsCon/newsDetail/main",query:t}):this.hqBridge.routeTo({path:"/information/detail",query:t})},getColor:function(t){return 0!==t&&t?t>0?"#e63535":"#1caa3c":"#7a8499"},getResult:function(){var t=this;return function(t){return function(){var e=this,o=arguments;return new Promise((function(a,r){var i=t.apply(e,o);function n(t){c(i,a,r,n,u,"next",t)}function u(t){c(i,a,r,n,u,"throw",t)}n(void 0)}))}}(r.a.mark((function e(){var o,a,n,c,u,s,d,f;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o="ifzqgtimg/appstock/app/board/getRecommendedETF?code=".concat(t.formattedSymbol),("wzq"===t.hqBridge.ENV||"wzq_light"===t.hqBridge.ENV)&&(o="".concat(o,"&openid=").concat(t.hqBridge.getCookie("wzq_qluin"))),a=Object(i.c)(o,"PROXY_QQ"),e.next=5,t.hqBridge.request(a);case 5:n=e.sent,c=(n||{}).data.list,u=void 0===c?[]:c,t.etfData=u[0]||null,t.$emit("hasData"),s=t.etfData||{},d=s.code,(f=void 0===d?"":d)&&(t.showEtf=!0,t.etfCode=f,t.$emit("addETFPush",f),t.hqBridge.report("hq.detail.rel_etf_firstscreen_brow",{stockid:t.formattedSymbol,etf_related:f}));case 11:case"end":return e.stop()}}),e)})))()},updateData:function(t){var e=t.secu_quote.zdf;void 0!==e&&(this.etfbarPricezd=+e)}}},s=(o("1a6f"),o("2877")),d=Object(s.a)(u,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(e){return e.stopPropagation(),t.gotoTeach(e)})}),[],!1,null,"13f57fb2",null);e.default=d.exports},feee:function(t,e,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/quote/wzq-light-quotation/ETFBar-create-component",{"/pages/quote/wzq-light-quotation/ETFBar-create-component":function(t,e,o){o("543d").createComponent(o("2578"))}},[["/pages/quote/wzq-light-quotation/ETFBar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/wzq-light-quotation/ETFBar.js'});require("pages/quote/wzq-light-quotation/ETFBar.js");