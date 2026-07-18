$gwx7_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_78 || [];
function gz$gwx7_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_78=true;
var x=['./pages/market/stock-hq-etf/components/EtfPopCom.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_78_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-etf/components/EtfPopCom.wxml'] = [$gwx7_XC_78, './pages/market/stock-hq-etf/components/EtfPopCom.wxml'];else __wxAppCode__['pages/market/stock-hq-etf/components/EtfPopCom.wxml'] = $gwx7_XC_78( './pages/market/stock-hq-etf/components/EtfPopCom.wxml' );
	;__wxRoute = "pages/market/stock-hq-etf/components/EtfPopCom";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-etf/components/EtfPopCom.js";define("pages/market/stock-hq-etf/components/EtfPopCom.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-etf/components/EtfPopCom"],{9236:function(e,t,o){},c578:function(e,t,o){o.r(t),o("9051");var n={inject:["hqBridge"],data:function(){return{showPop:!0,isLite:!1,isMp:!1}},created:function(){this.isLite=["mpwzq","wzqlight"].includes("mpwzq"),this.isMp=!0},methods:{gotoTeach:function(){var e=this,t="https://gu.qq.com/resource/etf/index.html".concat(this.isMp?"?env=wzqxcx":"");this.hqBridge.openExtraWebview(t),this.hqBridge.report("hq.etfpage.teach_guide_btn_click"),setTimeout((function(){e.showPop=!1}),500)},closePop:function(){this.showPop=!1,this.$emit("closePop")}}},c=(o("e702"),o("2877")),s=Object(c.a)(n,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),t.preventDefault(),e.__HOLDER__(t)},e.e1=function(e){e.stopPropagation()},e.e2=function(t){return t.stopPropagation(),e.closePop(t)},e.e3=function(t){return t.stopPropagation(),e.gotoTeach(t)})}),[],!1,null,"db5c3c3c",null);t.default=s.exports},e702:function(e,t,o){var n=o("9236");o.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-etf/components/EtfPopCom-create-component",{"/pages/market/stock-hq-etf/components/EtfPopCom-create-component":function(e,t,o){o("543d").createComponent(o("c578"))}},[["/pages/market/stock-hq-etf/components/EtfPopCom-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-etf/components/EtfPopCom.js'});require("pages/market/stock-hq-etf/components/EtfPopCom.js");