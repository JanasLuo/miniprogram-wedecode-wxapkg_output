$gwx7_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_9 || [];
function gz$gwx7_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'etf-main-page _div data-v-7032789e'])
Z([3,'__l'])
Z([3,'data-v-7032789e'])
Z([3,'baf9bf36-1'])
Z(z[1])
Z([3,'data-v-7032789e vue-ref'])
Z([3,'etfPage'])
Z([1,true])
Z([1,false])
Z(z[7])
Z([3,'baf9bf36-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_9=true;
var x=['./pages/market/pages/ETFPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_9_1()
var cOB=_n('view')
_rz(z,cOB,'class',0,e,s,gg)
var oPB=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(cOB,oPB)
var lQB=_mz(z,'e-t-f-main-page',['bind:__l',4,'class',1,'data-ref',2,'showETFBar',3,'showETFBulletin',4,'showQuickEntry',5,'vueId',6],[],e,s,gg)
_(cOB,lQB)
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/pages/ETFPage.wxml'] = [$gwx7_XC_9, './pages/market/pages/ETFPage.wxml'];else __wxAppCode__['pages/market/pages/ETFPage.wxml'] = $gwx7_XC_9( './pages/market/pages/ETFPage.wxml' );
	;__wxRoute = "pages/market/pages/ETFPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/pages/ETFPage.js";define("pages/market/pages/ETFPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/pages/ETFPage"],{"5e3a":function(e,t,n){var o=n("238b"),a=n("5f03"),r=n("d4ba"),i={components:{ETFMainPage:function(){Promise.all([n.e("/pages/market/stock-hq-etf/common/vendor"),n.e("common/vendor"),n.e("/pages/market/stock-hq-etf/ETFMainPage")]).then(function(){return resolve(n("9e566"))}.bind(null,n)).catch(n.oe)}},provide:function(){return{hqBridge:this.hqBridge,stockBridge:r.e,stockRouter:a.a}},data:function(){return{hqBridge:new o.a,hasReport:!1}},onPageScroll:function(){this.hasReport||(this.hasReport=!0,this.hqBridge.report("hq.etfpage.page_scroll"))},onPullDownRefresh:function(){this.$refs.etfPage&&this.$refs.etfPage.tabActivated(),this.$nextTick((function(){wx.stopPullDownRefresh()}))},onShow:function(){this.$refs.etfPage&&this.$refs.etfPage.tabActivated()},onHide:function(){this.$refs.etfPage&&this.$refs.etfPage.tabDeactivated()}},s=(n("6899"),n("2877")),c=Object(s.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"7032789e",null);t.a=c.exports},6899:function(e,t,n){var o=n("761a");n.n(o).a},7374:function(e,t,n){n.r(t),function(e){var t=n("6cdc");n.n(t),n("66fd"),e(n("5e3a").a)}.call(this,n("543d").createPage)},"761a":function(e,t,n){}},[["7374","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/market/pages/ETFPage.js'});require("pages/market/pages/ETFPage.js");