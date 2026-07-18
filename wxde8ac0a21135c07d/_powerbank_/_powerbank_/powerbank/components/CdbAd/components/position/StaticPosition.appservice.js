$gwx92_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_19 || [];
function gz$gwx92_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'position']])
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_19=true;
var x=['./powerbank/components/CdbAd/components/position/StaticPosition.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_19_1()
var eBF=_v()
_(r,eBF)
if(_oz(z,0,e,s,gg)){eBF.wxVkey=1
var bCF=_n('slot')
_(eBF,bCF)
}
eBF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/CdbAd/components/position/StaticPosition.wxml'] = [$gwx92_XC_19, './powerbank/components/CdbAd/components/position/StaticPosition.wxml'];else __wxAppCode__['powerbank/components/CdbAd/components/position/StaticPosition.wxml'] = $gwx92_XC_19( './powerbank/components/CdbAd/components/position/StaticPosition.wxml' );
	;__wxRoute = "powerbank/components/CdbAd/components/position/StaticPosition";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/CdbAd/components/position/StaticPosition.js";define("powerbank/components/CdbAd/components/position/StaticPosition.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-power-api/index.js").getGlobal();(t.webpackJsonp=t.webpackJsonp||[]).push([["components/CdbAd/components/position/StaticPosition"],{"2d34":function(t,n,o){o.r(n);var i=o("565c"),e=o.n(i);for(var c in i)"default"!==c&&function(t){o.d(n,t,(function(){return i[t]}))}(c);n.default=e.a},"318a":function(t,n,o){var i=o("86bd");o.n(i).a},"565c":function(t,n,o){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var i={name:"StaticPosition",props:{position:{type:Object,default:function(){}},outerStyle:{type:Object,default:function(){}}},data:function(){return{}},computed:{innerStyle:function(){return this.position.width||this.position.height?{width:"".concat(this.position.width,"rpx"),height:"".concat(this.position.height,"rpx")}:{}}}};n.default=i},"86bd":function(t,n,o){},"8c8d":function(t,n,o){o.d(n,"b",(function(){return i})),o.d(n,"c",(function(){return e})),o.d(n,"a",(function(){}));var i=function(){var t=this.$createElement,n=(this._self._c,this.position?this.__get_style([this.innerStyle,this.outerStyle]):null);this.$mp.data=Object.assign({},{$root:{s0:n}})},e=[]},aa5f:function(t,n,o){o.r(n);var i=o("8c8d"),e=o("2d34");for(var c in e)"default"!==c&&function(t){o.d(n,t,(function(){return e[t]}))}(c);o("318a");var a=o("f0c5"),s=Object(a.a)(e.default,i.b,i.c,!1,null,"7e751e58",null,!1,i.a,void 0);n.default=s.exports}}]),(t.webpackJsonp=t.webpackJsonp||[]).push(["components/CdbAd/components/position/StaticPosition-create-component",{"components/CdbAd/components/position/StaticPosition-create-component":function(t,n,o){o("543d").createComponent(o("aa5f"))}},[["components/CdbAd/components/position/StaticPosition-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/CdbAd/components/position/StaticPosition.js'});require("powerbank/components/CdbAd/components/position/StaticPosition.js");