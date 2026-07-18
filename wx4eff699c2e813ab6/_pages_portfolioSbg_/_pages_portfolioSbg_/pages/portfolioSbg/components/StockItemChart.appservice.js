$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hideImg']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./pages/portfolioSbg/components/StockItemChart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/StockItemChart.wxml'] = [$gwx2_XC_1, './pages/portfolioSbg/components/StockItemChart.wxml'];else __wxAppCode__['pages/portfolioSbg/components/StockItemChart.wxml'] = $gwx2_XC_1( './pages/portfolioSbg/components/StockItemChart.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/StockItemChart";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/StockItemChart.js";define("pages/portfolioSbg/components/StockItemChart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/StockItemChart"],{"0360":function(t,e,n){n.r(e);var r=n("3d11").a,o=(n("fb1c"),n("2877")),a=Object(o.a)(r,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.default=a.exports},"3b4c":function(t,e,n){},"3d11":function(t,e,n){(function(t){var r,o,a=n("a34a"),i=n.n(a),c=n("93aa"),s=n("0bfb"),l=n("565f");function u(t){return function(t){if(Array.isArray(t))return f(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return f(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);if("Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return f(t,e)}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function f(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function h(t,e,n,r,o,a,i){try{var c=t[a](i),s=c.value}catch(t){return void n(t)}c.done?e(s):Promise.resolve(s).then(r,o)}null===(r=getApp().globalData.detect)||void 0===r||null===(o=r.env)||void 0===o||o.IS_PCWEIXIN;var p={};e.a={inject:["hqBridge"],props:["tabId","chooseSymbol","cellStyle","tradeRiseInfo","fillChart","miniSize"],watch:{cellStyle:function(t,e){t!==e&&this.handleDrawLineOffscreenChart(!0)}},created:function(){var e=this;t&&t.$on("stock_chart_render_".concat(this.chooseSymbol.replace(".","_"),"_").concat(this.tabId),(function(){e.handleDrawLineOffscreenChart()})),this.handleDrawLineOffscreenChart()},beforeCreate:function(){this.lastPriceList=[]},beforeDestroy:function(){t.$off("stock_chart_render_".concat(this.chooseSymbol.replace(".","_"),"_").concat(this.tabId))},methods:{handleDrawLineOffscreenChart:function(t){var e,n=this;return(e=i.a.mark((function e(){var r,o,a,l,f,h,d,b;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.prefixFilter()){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,c.a.getOrRequestMiniMinsData(n.chooseSymbol,n.tabId);case 4:if(null==(a=e.sent)||null===(r=a.data)||void 0===r||!r.priceList||null==a||null===(o=a.data)||void 0===o||!o.preClose){e.next=17;break}if(h=u(null==a||null===(l=a.data)||void 0===l?void 0:l.priceList),d=null==a||null===(f=a.data)||void 0===f?void 0:f.preClose,b=s.a.calculateMaxMin(h,d),t||h.length!==n.lastPriceList.length||h[0]!==n.lastPriceList[0]||h[h.length-1]!==n.lastPriceList[n.lastPriceList.length-1]){e.next=11;break}return e.abrupt("return");case 11:n.lastPriceList=h,1===h.length&&h.push(n.lastPriceList[0]),n.setMpScopeData({hideImg:!1,hasRenderedChart:!0,imageData:s.a.startDrawLineChart(b,n.getStokeColor(),n.fillChart,n.miniSize)||""}),b.autoRefresh&&(p[n.chooseSymbol]&&clearTimeout(p[n.chooseSymbol]),p[n.chooseSymbol]=setTimeout((function(){n.handleDrawLineOffscreenChart()}),3e5)),e.next=18;break;case 17:a&&a.data&&a.data.priceList&&0===a.data.priceList.length&&n.setMpScopeData({hideImg:!0});case 18:case"end":return e.stop()}}),e)})),function(){var t=this,n=arguments;return new Promise((function(r,o){var a=e.apply(t,n);function i(t){h(a,r,o,i,c,"next",t)}function c(t){h(a,r,o,i,c,"throw",t)}i(void 0)}))})()},setMpScopeData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.$scope.setData(t)},getStokeColor:function(){var t,e=this,n=l.a.currTabId,r=((null===(t=l.a.stockList[n])||void 0===t?void 0:t.list)||[]).find((function(t){return t.chooseSymbol===e.chooseSymbol}));if("0.00%"===(r&&r.riseDropVal)||"0.00%"===this.tradeRiseInfo)return"#E63535";switch(this.cellStyle){case"bg-rise":return"#E63535";case"bg-drop":return"#1CAA3C";case"bg-peace":default:return"#7a8499"}},prefixFilter:function(){if(this.chooseSymbol){var t=this.chooseSymbol.slice(0,2);return["sh","sz","bj","hk","us","pt","uk","fu","ft","nq","hd","cs"].some((function(e){return e===t}))}return!1}}}}).call(this,n("543d").default)},fb1c:function(t,e,n){var r=n("3b4c");n.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/portfolioSbg/components/StockItemChart-create-component",{"pages/portfolioSbg/components/StockItemChart-create-component":function(t,e,n){n("543d").createComponent(n("0360"))}},[["pages/portfolioSbg/components/StockItemChart-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/portfolioSbg/components/StockItemChart.js'});require("pages/portfolioSbg/components/StockItemChart.js");