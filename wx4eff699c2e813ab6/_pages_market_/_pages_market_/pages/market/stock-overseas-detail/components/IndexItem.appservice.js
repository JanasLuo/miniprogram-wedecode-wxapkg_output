$gwx7_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_93 || [];
function gz$gwx7_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_93=true;
var x=['./pages/market/stock-overseas-detail/components/IndexItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_93_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-overseas-detail/components/IndexItem.wxml'] = [$gwx7_XC_93, './pages/market/stock-overseas-detail/components/IndexItem.wxml'];else __wxAppCode__['pages/market/stock-overseas-detail/components/IndexItem.wxml'] = $gwx7_XC_93( './pages/market/stock-overseas-detail/components/IndexItem.wxml' );
	;__wxRoute = "pages/market/stock-overseas-detail/components/IndexItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-overseas-detail/components/IndexItem.js";define("pages/market/stock-overseas-detail/components/IndexItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-overseas-detail/components/IndexItem"],{"063c":function(e,t,a){var n=a("2960");a.n(n).a},2960:function(e,t,a){},"910d":function(e,t,a){a.r(t);var n={components:{},inject:["hqBridge"],props:["itemData"],data:function(){return{refresh:!1}},created:function(){this.riseName="animationRise1",this.dropName="animationDrop1"},methods:{getColor:function(e){return 0==+e?"#7A8499":e>0?"#E63535":"#1CAA3C"},getBkColor:function(e,t){if("open"!==e)return"noOpen";if(0==+t)return"equalBk";if(+t>0){if("animationRise1"===this.riseName)return this.riseName="animationRise2","animationRise2";if("animationRise2"===this.riseName)return this.riseName="animationRise1","animationRise1"}if(+t<0){if("animationDrop1"===this.dropName)return this.dropName="animationDrop2","animationDrop2";if("animationDrop2"===this.dropName)return this.dropName="animationDrop1","animationDrop1"}},getZdfText:function(e){return 0===e?e:e>0?"+".concat(e,"%"):"".concat(e,"%")}}},o=(a("063c"),a("2877")),i=Object(o.a)(n,(function(){var e=this,t=(e.$createElement,e._self._c,e.getBkColor(e.itemData.state,e.itemData.zdf)),a=e.getColor(e.itemData.zdf),n=e.getColor(e.itemData.zdf),o=e.getZdfText(e.itemData.zdf);e.$mp.data=Object.assign({},{$root:{m0:t,m1:a,m2:n,m3:o}})}),[],!1,null,"94b99412",null);t.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-overseas-detail/components/IndexItem-create-component",{"/pages/market/stock-overseas-detail/components/IndexItem-create-component":function(e,t,a){a("543d").createComponent(a("910d"))}},[["/pages/market/stock-overseas-detail/components/IndexItem-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-overseas-detail/components/IndexItem.js'});require("pages/market/stock-overseas-detail/components/IndexItem.js");