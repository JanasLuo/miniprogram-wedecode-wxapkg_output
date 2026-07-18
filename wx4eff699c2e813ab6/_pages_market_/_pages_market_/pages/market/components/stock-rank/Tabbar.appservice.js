$gwx7_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_2 || [];
function gz$gwx7_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'rankArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_2=true;
var x=['./pages/market/components/stock-rank/Tabbar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_2_1()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/components/stock-rank/Tabbar.wxml'] = [$gwx7_XC_2, './pages/market/components/stock-rank/Tabbar.wxml'];else __wxAppCode__['pages/market/components/stock-rank/Tabbar.wxml'] = $gwx7_XC_2( './pages/market/components/stock-rank/Tabbar.wxml' );
	;__wxRoute = "pages/market/components/stock-rank/Tabbar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/components/stock-rank/Tabbar.js";define("pages/market/components/stock-rank/Tabbar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/components/stock-rank/Tabbar"],{2465:function(e,a,n){var t=n("c898");n.n(t).a},"55a3":function(e,a,n){n.r(a);var t=n("85b1"),o={inject:["hqBridge"],props:{rankConfig:{type:Array,default:function(){return[]}},rankIndex:{type:Number,default:0},rankArrow:{type:Boolean,default:!1}},data:function(){return{}},methods:{switchTab:Object(t.a)((function(e){this.value!==e&&this.$emit("switchTab",e)}),200),viewRank:function(){this.hqBridge.report("hq.market.rank_list_click"),this.hqBridge.routeTo({path:"/pages/market/pages/RankPage",query:{rankIndex:this.rankIndex}})}}},r=(n("2465"),n("2877")),c=Object(r.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"702b89e8",null);a.default=c.exports},c898:function(e,a,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/market/components/stock-rank/Tabbar-create-component",{"pages/market/components/stock-rank/Tabbar-create-component":function(e,a,n){n("543d").createComponent(n("55a3"))}},[["pages/market/components/stock-rank/Tabbar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/components/stock-rank/Tabbar.js'});require("pages/market/components/stock-rank/Tabbar.js");