$gwx92_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_14 || [];
function gz$gwx92_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'adStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_14=true;
var x=['./powerbank/components/CdbAd/components/content/AdvTag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_14_1()
var eDD=_v()
_(r,eDD)
if(_oz(z,0,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/CdbAd/components/content/AdvTag.wxml'] = [$gwx92_XC_14, './powerbank/components/CdbAd/components/content/AdvTag.wxml'];else __wxAppCode__['powerbank/components/CdbAd/components/content/AdvTag.wxml'] = $gwx92_XC_14( './powerbank/components/CdbAd/components/content/AdvTag.wxml' );
	;__wxRoute = "powerbank/components/CdbAd/components/content/AdvTag";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/CdbAd/components/content/AdvTag.js";define("powerbank/components/CdbAd/components/content/AdvTag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-power-api/index.js").getGlobal();(t.webpackJsonp=t.webpackJsonp||[]).push([["components/CdbAd/components/content/AdvTag"],{"6b2c":function(t,n,e){e.r(n);var o=e("817b"),c=e.n(o);for(var a in o)"default"!==a&&function(t){e.d(n,t,(function(){return o[t]}))}(a);n.default=c.a},"707f":function(t,n,e){var o=e("aed8");e.n(o).a},"817b":function(t,n,e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o={props:{adContent:{type:String,default:function(){return"广告"}},resource:{type:Object,default:function(){}},position:{type:Object,default:function(){}}},computed:{adStyle:function(){if(this.position&&this.resource&&this.position.tagType>0&&1===this.resource.tag)return JSON.parse(this.position.tagValue.replace(/'/g,'"'))}}};n.default=o},"81f8":function(t,n,e){e.d(n,"b",(function(){return o})),e.d(n,"c",(function(){return c})),e.d(n,"a",(function(){}));var o=function(){var t=this.$createElement,n=(this._self._c,this.adStyle?this.__get_style([this.adStyle]):null);this.$mp.data=Object.assign({},{$root:{s0:n}})},c=[]},a487:function(t,n,e){e.r(n);var o=e("81f8"),c=e("6b2c");for(var a in c)"default"!==a&&function(t){e.d(n,t,(function(){return c[t]}))}(a);e("707f");var i=e("f0c5"),r=Object(i.a)(c.default,o.b,o.c,!1,null,"295d2f2e",null,!1,o.a,void 0);n.default=r.exports},aed8:function(t,n,e){}}]),(t.webpackJsonp=t.webpackJsonp||[]).push(["components/CdbAd/components/content/AdvTag-create-component",{"components/CdbAd/components/content/AdvTag-create-component":function(t,n,e){e("543d").createComponent(e("a487"))}},[["components/CdbAd/components/content/AdvTag-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/CdbAd/components/content/AdvTag.js'});require("powerbank/components/CdbAd/components/content/AdvTag.js");