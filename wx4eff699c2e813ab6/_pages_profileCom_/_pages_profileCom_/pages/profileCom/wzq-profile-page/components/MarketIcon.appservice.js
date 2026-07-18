$gwx9_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_7 || [];
function gz$gwx9_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'currentImage']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_7=true;
var x=['./pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_7_1()
var cUC=_v()
_(r,cUC)
if(_oz(z,0,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'] = [$gwx9_XC_7, './pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'] = $gwx9_XC_7( './pages/profileCom/wzq-profile-page/components/MarketIcon.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/MarketIcon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/MarketIcon.js";define("pages/profileCom/wzq-profile-page/components/MarketIcon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/MarketIcon"],{"66eb":function(e,t,n){n.r(t);var o=n("1aa6"),a={name:"MarketIcon",props:{market:{type:String,default:""},type:{type:String,default:""},scode:{type:String,default:""}},data:function(){return{currentImage:""}},watch:{market:function(){this.findImage()},type:function(){this.findImage()},scode:function(){this.findImage()}},created:function(){this.findImage()},methods:{findImage:function(){var e=Object(o.z)(this.formatMarket(this.market),this.type,this.scode);e&&(this.currentImage=e)},formatMarket:function(e){return{pt:"p"}[e]||e}}},c=(n("89f1"),n("2877")),r=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"27dc6bd8",null);t.default=r.exports},"89f1":function(e,t,n){var o=n("cf3c");n.n(o).a},cf3c:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/MarketIcon-create-component",{"/pages/profileCom/wzq-profile-page/components/MarketIcon-create-component":function(e,t,n){n("543d").createComponent(n("66eb"))}},[["/pages/profileCom/wzq-profile-page/components/MarketIcon-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/MarketIcon.js'});require("pages/profileCom/wzq-profile-page/components/MarketIcon.js");