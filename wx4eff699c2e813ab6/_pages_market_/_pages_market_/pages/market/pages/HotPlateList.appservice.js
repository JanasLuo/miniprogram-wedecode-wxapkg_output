$gwx7_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_13 || [];
function gz$gwx7_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-0c2fe76a'])
Z([3,'__l'])
Z([3,'data-v-0c2fe76a'])
Z([3,'3758a0ea-1'])
Z(z[1])
Z([3,'data-v-0c2fe76a vue-ref'])
Z([3,'list'])
Z([[7],[3,'plate']])
Z([3,'3758a0ea-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_13=true;
var x=['./pages/market/pages/HotPlateList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_13_1()
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(cDC,hEC)
var oFC=_mz(z,'plate-list',['bind:__l',4,'class',1,'data-ref',2,'plateProp',3,'vueId',4],[],e,s,gg)
_(cDC,oFC)
_(r,cDC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/pages/HotPlateList.wxml'] = [$gwx7_XC_13, './pages/market/pages/HotPlateList.wxml'];else __wxAppCode__['pages/market/pages/HotPlateList.wxml'] = $gwx7_XC_13( './pages/market/pages/HotPlateList.wxml' );
	;__wxRoute = "pages/market/pages/HotPlateList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/pages/HotPlateList.js";define("pages/market/pages/HotPlateList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/pages/HotPlateList"],{b699:function(e,n,t){t.r(n),function(e){var n=t("6cdc");t.n(n),t("66fd"),e(t("ba9f").a)}.call(this,t("543d").createPage)},ba9f:function(e,n,t){var o=t("238b"),a={components:{plateList:function(){Promise.all([t.e("/pages/market/wzq-hq-page/common/vendor"),t.e("common/vendor"),t.e("/pages/market/wzq-hq-page/pages/plate-list/index")]).then(function(){return resolve(t("439b"))}.bind(null,t)).catch(t.oe)}},provide:function(){return{hqBridge:new o.a(this)}},data:function(){return{plate:""}},onLoad:function(e){this.plate=parseInt(e.plate,10)},onPullDownRefresh:function(){this.$refs.list.onPullingDown()}},r=t("2877"),c=Object(r.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"0c2fe76a",null);n.a=c.exports}},[["b699","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/market/pages/HotPlateList.js'});require("pages/market/pages/HotPlateList.js");