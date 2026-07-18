$gwx7_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_17 || [];
function gz$gwx7_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-97c675b6'])
Z([3,'3572bc52-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_17=true;
var x=['./pages/market/pages/PlateList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_17_1()
var o4C=_mz(z,'mp-privacy-dialog',['bind:__l',0,'class',1,'vueId',1],[],e,s,gg)
_(r,o4C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/pages/PlateList.wxml'] = [$gwx7_XC_17, './pages/market/pages/PlateList.wxml'];else __wxAppCode__['pages/market/pages/PlateList.wxml'] = $gwx7_XC_17( './pages/market/pages/PlateList.wxml' );
	;__wxRoute = "pages/market/pages/PlateList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/pages/PlateList.js";define("pages/market/pages/PlateList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/pages/PlateList"],{"5a07":function(t,e,n){},"9e84":function(t,e,n){var r=n("5a07");n.n(r).a},de05:function(t,e,n){var r=n("a34a"),a=n.n(r),o=n("238b"),s=n("a33b"),i=n("0a52");function c(t,e,n,r,a,o,s){try{var i=t[o](s),c=i.value}catch(t){return void n(t)}i.done?e(c):Promise.resolve(c).then(r,a)}function u(t){return function(){var e=this,n=arguments;return new Promise((function(r,a){var o=t.apply(e,n);function s(t){c(o,r,a,s,i,"next",t)}function i(t){c(o,r,a,s,i,"throw",t)}s(void 0)}))}}var d={data:function(){return{list:[],skin:wx.getStorageSync("user/skin")||"white",hqBridge:new o.a,order:"desc"}},computed:{getSortIcon:function(){return"desc"===this.order?"https://st.gtimg.com/design/96ee808c2c42c1534830aeb9234615ec.png":"https://st.gtimg.com/design/990ad4e7a7a1da68b0bcdcfa0ac37795.png"}},onLoad:function(t){this.order="desc",this.urlParam=t||"",this.queryData(),wx.setBackgroundColor({backgroundColor:"#f5f6fa"});var e=(this.urlParam||{}).name,n=void 0===e?"":e;this.hqBridge.setTitle(n)},onPullDownRefresh:function(){var t=this;return u(a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.queryData();case 1:case"end":return e.stop()}}),e)})))()},methods:{setZdpClass:n("fd35").a,queryData:function(){var t=this;return u(a.a.mark((function e(){var n,r,o,i,c;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.urlParam,r=n.plate,o=n.code,i={action:"2",plate:r,code:o,app:"wzqxcx"},e.next=4,s.a.getPlateList(t.hqBridge,i);case 4:c=e.sent,t.list=null==c?void 0:c.pstock,t.handleSort(),wx.stopPullDownRefresh();case 8:case"end":return e.stop()}}),e)})))()},navigateToQuoteDetail:function(t){var e=t.market,n=t.code;Object(i.a)(this.hqBridge,e,n)},sortList:function(){this.order="desc"===this.order?"asc":"desc",this.handleSort()},handleSort:function(){var t=[];t="desc"===this.order?this.list.sort((function(t,e){return+e.zdf-+t.zdf})):this.list.sort((function(t,e){return+t.zdf-+e.zdf})),this.list=t}}},f=(n("9e84"),n("2877")),l=Object(f.a)(d,(function(){var t=this,e=(t.$createElement,t._self._c,t.__map(t.list,(function(e,n){return{$orig:t.__get_orig(e),m0:t.setZdpClass(e.zdf)}})));t.$mp.data=Object.assign({},{$root:{l0:e}})}),[],!1,null,"97c675b6",null);e.a=l.exports},f842e:function(t,e,n){n.r(e),function(t){var e=n("6cdc");n.n(e),n("66fd"),t(n("de05").a)}.call(this,n("543d").createPage)}},[["f842e","common/runtime","common/vendor","pages/market/common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/market/pages/PlateList.js'});require("pages/market/pages/PlateList.js");