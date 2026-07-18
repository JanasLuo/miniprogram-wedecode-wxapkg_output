$gwx6_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_58 || [];
function gz$gwx6_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'indexInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_58=true;
var x=['./pages/quote/wzq-light-quotation/IndexBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_58_1()
var bUP=_v()
_(r,bUP)
if(_oz(z,0,e,s,gg)){bUP.wxVkey=1
}
bUP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/IndexBar.wxml'] = [$gwx6_XC_58, './pages/quote/wzq-light-quotation/IndexBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/IndexBar.wxml'] = $gwx6_XC_58( './pages/quote/wzq-light-quotation/IndexBar.wxml' );
	;__wxRoute = "pages/quote/wzq-light-quotation/IndexBar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/wzq-light-quotation/IndexBar.js";define("pages/quote/wzq-light-quotation/IndexBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/quote/wzq-light-quotation/IndexBar"],{a014:function(t,e,o){o.r(e);var n=o("a34a"),a=o.n(n),r=o("57fb"),i=o("f93b");function c(t,e,o,n,a,r,i){try{var c=t[r](i),s=c.value}catch(t){return void o(t)}c.done?e(s):Promise.resolve(s).then(n,a)}var s={inject:["hqBridge"],props:["symbol"],data:function(){return{indexInfo:null,colorClass:{}}},computed:{isMP:function(){return"mp"===this.hqBridge.ENV}},created:function(){this.getData()},methods:{getData:function(){var t,e=this;return(t=a.a.mark((function t(){var o,n,r,c;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o=Object(i.c)("ifzqgtimg/appstock/fund/etf/gzzs?code=".concat(e.symbol,"&app=").concat(e.isMP?"wzqxcx":"mini_h5"),"PROXY_QQ"),t.next=4,e.hqBridge.request(o);case 4:n=t.sent,r=n.data,(c=r.tracking_index)&&(e.colorClass.zdf=e.getColorClass(c.price_ratio),e.colorClass.historyZdf=e.getColorClass(c.history_ratio.val),e.$emit("addIndexPush",c.code),e.hqBridge.report("hq.stock_detail.etf_index_tracking_view_show",{stockid:e.symbol})),e.indexInfo=c||e.indexInfo,e.indexInfo&&(e.$emit("hasData"),e.heightChanged||(e.$parent.$emit("heightChange"),e.heightChanged=!0)),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(0);case 14:case"end":return t.stop()}}),t,null,[[0,12]])})),function(){var e=this,o=arguments;return new Promise((function(n,a){var r=t.apply(e,o);function i(t){c(r,n,a,i,s,"next",t)}function s(t){c(r,n,a,i,s,"throw",t)}i(void 0)}))})()},updateData:function(t){var e=t.secu_quote.zdf;this.indexInfo.price_ratio=e||this.indexInfo.price_ratio,this.colorClass.zdf=this.getColorClass(this.indexInfo.price_ratio)},formatText:function(t){return/^\+/.test(t)?t:"".concat(t>0?"+":"").concat(t)},getColorClass:function(t){return 0==+t?"color-equal":t>0?"color-rise":"color-drop"},goDetail:function(t){var e=r.g.splitSymbol(t.replace(".","")),o=e.market,n=e.scode;this.isMP?this.hqBridge.routeTo({path:"/pages/quote/quote",query:{market:o,scode:n}}):this.hqBridge.routeTo({path:"/quote/detail",query:{market:o,scode:n}}),this.hqBridge.report("hq.stock_detail.etf_index_tracking_view_click",{stockid:this.symbol})}}},u=(o("edf3"),o("2877")),l=Object(u.a)(s,(function(){var t=this,e=(t.$createElement,t._self._c,t.indexInfo?t.formatText(t.indexInfo.price_ratio):null),o=t.indexInfo?t.formatText(t.indexInfo.history_ratio.val):null;t.$mp.data=Object.assign({},{$root:{m0:e,m1:o}})}),[],!1,null,"5e25abdc",null);e.default=l.exports},edf3:function(t,e,o){var n=o("f553");o.n(n).a},f553:function(t,e,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/quote/wzq-light-quotation/IndexBar-create-component",{"/pages/quote/wzq-light-quotation/IndexBar-create-component":function(t,e,o){o("543d").createComponent(o("a014"))}},[["/pages/quote/wzq-light-quotation/IndexBar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/wzq-light-quotation/IndexBar.js'});require("pages/quote/wzq-light-quotation/IndexBar.js");