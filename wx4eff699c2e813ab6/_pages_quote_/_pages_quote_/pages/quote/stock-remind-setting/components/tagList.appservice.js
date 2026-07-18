$gwx6_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_38 || [];
function gz$gwx6_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_38=true;
var x=['./pages/quote/stock-remind-setting/components/tagList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/tagList.wxml'] = [$gwx6_XC_38, './pages/quote/stock-remind-setting/components/tagList.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/tagList.wxml'] = $gwx6_XC_38( './pages/quote/stock-remind-setting/components/tagList.wxml' );
	;__wxRoute = "pages/quote/stock-remind-setting/components/tagList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/stock-remind-setting/components/tagList.js";define("pages/quote/stock-remind-setting/components/tagList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/quote/stock-remind-setting/components/tagList"],{2329:function(t,e,n){n.r(e);var o=[{text:"5%",value:.05},{text:"10%",value:.1},{text:"20%",value:.2},{text:"30%",value:.3}],a={props:{showPrice:{type:Boolean,default:!0},isUp:{type:Boolean,default:!0},zxj:{type:Number,default:1},zdfTagList:{type:Array,default:function(){return[]}},priceAcc:{type:Number,default:2}},computed:{priceTaglList:function(){var t=this;return o.map((function(e,n){return{id:n+1,tagText:"".concat(t.isUp?"涨":"跌").concat(e.text),priceText:(t.zxj*(t.isUp?1+e.value:1-e.value)).toFixed(t.priceAcc),inputValue:(t.zxj*(t.isUp?1+e.value:1-e.value)).toFixed(t.priceAcc)}}))},tagList:function(){return this.zdfTagList.map((function(t,e){return{id:e+1,tagText:"".concat(Number(100*t).toFixed(0),"%"),inputValue:Number(100*t).toFixed(0)}}))}},methods:{handleTagClick:function(t){this.$emit("tagClick",t)}}},c=(n("e540"),n("2877")),i=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"2325a86a",null);e.default=i.exports},"835b":function(t,e,n){},e540:function(t,e,n){var o=n("835b");n.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/quote/stock-remind-setting/components/tagList-create-component",{"/pages/quote/stock-remind-setting/components/tagList-create-component":function(t,e,n){n("543d").createComponent(n("2329"))}},[["/pages/quote/stock-remind-setting/components/tagList-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/stock-remind-setting/components/tagList.js'});require("pages/quote/stock-remind-setting/components/tagList.js");