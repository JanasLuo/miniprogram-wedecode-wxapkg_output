$gwx7_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_19 || [];
function gz$gwx7_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-890e63be'])
Z([3,'__l'])
Z([3,'data-v-890e63be'])
Z([3,'9c4fcdd4-1'])
Z(z[1])
Z([3,'data-v-890e63be vue-ref'])
Z([3,'ranklist'])
Z([[7],[3,'rankIndex']])
Z([3,'9c4fcdd4-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_19=true;
var x=['./pages/market/pages/RankPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_19_1()
var o0C=_n('view')
_rz(z,o0C,'class',0,e,s,gg)
var lAD=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(o0C,lAD)
var aBD=_mz(z,'rank',['bind:__l',4,'class',1,'data-ref',2,'rankIndexNum',3,'vueId',4],[],e,s,gg)
_(o0C,aBD)
_(r,o0C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/pages/RankPage.wxml'] = [$gwx7_XC_19, './pages/market/pages/RankPage.wxml'];else __wxAppCode__['pages/market/pages/RankPage.wxml'] = $gwx7_XC_19( './pages/market/pages/RankPage.wxml' );
	;__wxRoute = "pages/market/pages/RankPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/pages/RankPage.js";define("pages/market/pages/RankPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/pages/RankPage"],{d8f1:function(n,e,o){o.r(e),function(n){var e=o("6cdc");o.n(e),o("66fd"),n(o("f376").a)}.call(this,o("543d").createPage)},f376:function(n,e,o){var r=o("238b"),t={components:{rank:function(){Promise.all([o.e("/pages/market/wzq-hq-page/common/vendor"),o.e("common/vendor"),o.e("/pages/market/wzq-hq-page/pages/stock-rank/mp/index")]).then(function(){return resolve(o("e092"))}.bind(null,o)).catch(o.oe)}},provide:function(){return{hqBridge:new r.a(this)}},data:function(){return{rankIndex:0}},watch:{},onLoad:function(n){n&&n.rankIndex&&(this.rankIndex=n.rankIndex)},onShow:function(){this.$refs.ranklist&&this.$refs.ranklist.show()},onPageScroll:function(n){var e=n.scrollTop;this.$refs.ranklist.pageScroll(e)},onHide:function(){this.$refs.ranklist.hide()},onPullDownRefresh:function(){this.$refs.ranklist.pullDownRefresh()}},a=o("2877"),s=Object(a.a)(t,(function(){this.$createElement;this._self._c}),[],!1,null,"890e63be",null);e.a=s.exports}},[["d8f1","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/market/pages/RankPage.js'});require("pages/market/pages/RankPage.js");