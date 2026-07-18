$gwx7_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_18 || [];
function gz$gwx7_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-001b1da8'])
Z([3,'__l'])
Z([3,'data-v-001b1da8'])
Z([3,'34333c67-1'])
Z(z[1])
Z([3,'data-v-001b1da8 vue-ref'])
Z([3,'main'])
Z([3,'34333c67-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_18=true;
var x=['./pages/market/pages/RankList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_18_1()
var c6C=_n('view')
_rz(z,c6C,'class',0,e,s,gg)
var h7C=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(c6C,h7C)
var o8C=_mz(z,'rank-list',['bind:__l',4,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(c6C,o8C)
_(r,c6C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/pages/RankList.wxml'] = [$gwx7_XC_18, './pages/market/pages/RankList.wxml'];else __wxAppCode__['pages/market/pages/RankList.wxml'] = $gwx7_XC_18( './pages/market/pages/RankList.wxml' );
	;__wxRoute = "pages/market/pages/RankList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/pages/RankList.js";define("pages/market/pages/RankList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/pages/RankList"],{"11a4":function(n,o,l){var i=l("238b"),a={components:{rankList:function(){Promise.all([l.e("/pages/market/wzq-hq-page/common/vendor"),l.e("common/vendor"),l.e("/pages/market/wzq-hq-page/pages/rank-list/mp/index")]).then(function(){return resolve(l("9cb1"))}.bind(null,l)).catch(l.oe)}},provide:function(){return{hqBridge:this.hqBridge}},data:function(){return{hqBridge:new i.a}},onLoad:function(n){var o,l,i;null===(o=this.$refs)||void 0===o||null===(l=o.main)||void 0===l||null===(i=l.pageLoad)||void 0===i||i.call(l,n)},onPageScroll:function(n){var o,l,i;null===(o=this.$refs)||void 0===o||null===(l=o.main)||void 0===l||null===(i=l.onScroll)||void 0===i||i.call(l,n)},onReachBottom:function(){var n,o,l;null===(n=this.$refs)||void 0===n||null===(o=n.main)||void 0===o||null===(l=o.upDateList)||void 0===l||l.call(o)},onShow:function(){var n,o,l;null===(n=this.$refs)||void 0===n||null===(o=n.main)||void 0===o||null===(l=o.pageShow)||void 0===l||l.call(o)},onUnload:function(){var n,o,l;null===(n=this.$refs)||void 0===n||null===(o=n.main)||void 0===o||null===(l=o.pageHide)||void 0===l||l.call(o)},onHide:function(){var n,o,l;null===(n=this.$refs)||void 0===n||null===(o=n.main)||void 0===o||null===(l=o.pageHide)||void 0===l||l.call(o)},onPullDownRefresh:function(){var n,o,l;null===(n=this.$refs)||void 0===n||null===(o=n.main)||void 0===o||null===(l=o.upDateList)||void 0===l||l.call(o,!0)},methods:{}},e=(l("b457"),l("2877")),t=Object(e.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"001b1da8",null);o.a=t.exports},"734a":function(n,o,l){l.r(o),function(n){var o=l("6cdc");l.n(o),l("66fd"),n(l("11a4").a)}.call(this,l("543d").createPage)},"8a4d":function(n,o,l){},b457:function(n,o,l){var i=l("8a4d");l.n(i).a}},[["734a","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/market/pages/RankList.js'});require("pages/market/pages/RankList.js");