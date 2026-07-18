$gwx7_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_8 || [];
function gz$gwx7_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([3,'__l'])
Z([3,'34d18104-1'])
Z(z[1])
Z([3,'__e'])
Z([3,'vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^finishPullDown']],[[4],[[5],[[4],[[5],[1,'finishPullDown']]]]]]]]])
Z([3,'dxperform'])
Z([[7],[3,'query']])
Z([3,'34d18104-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_8=true;
var x=['./pages/market/pages/DxPerformDetailPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_8_1()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_mz(z,'mp-privacy-dialog',['bind:__l',1,'vueId',1],[],e,s,gg)
_(fKB,cLB)
var hMB=_mz(z,'dx-perform-page',['bind:__l',3,'bind:finishPullDown',1,'class',2,'data-event-opts',3,'data-ref',4,'query',5,'vueId',6],[],e,s,gg)
_(fKB,hMB)
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/pages/DxPerformDetailPage.wxml'] = [$gwx7_XC_8, './pages/market/pages/DxPerformDetailPage.wxml'];else __wxAppCode__['pages/market/pages/DxPerformDetailPage.wxml'] = $gwx7_XC_8( './pages/market/pages/DxPerformDetailPage.wxml' );
	;__wxRoute = "pages/market/pages/DxPerformDetailPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/pages/DxPerformDetailPage.js";define("pages/market/pages/DxPerformDetailPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/pages/DxPerformDetailPage"],{"37cd":function(e,n,o){var r=o("a34a"),t=o.n(r),a=o("238b");function c(e,n,o,r,t,a,c){try{var i=e[a](c),u=i.value}catch(e){return void o(e)}i.done?n(u):Promise.resolve(u).then(r,t)}var i={components:{DxPerformPage:function(){Promise.all([o.e("common/vendor"),o.e("/pages/market/stock-hq-dxpage/PerformIndex")]).then(function(){return resolve(o("be91"))}.bind(null,o)).catch(o.oe)}},onShareAppMessage:function(){return{title:"近期打新获利请查收"}},provide:function(){return{hqBridge:this.hqBridge}},data:function(){return{hqBridge:new a.a,userInfo:{},query:null}},computed:{},onLoad:function(e){this.query=e},onPullDownRefresh:function(){var e,n=this;return(e=t.a.mark((function e(){return t.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n.$refs.dxperform&&n.$refs.dxperform.onPullingDown();case 1:case"end":return e.stop()}}),e)})),function(){var n=this,o=arguments;return new Promise((function(r,t){var a=e.apply(n,o);function i(e){c(a,r,t,i,u,"next",e)}function u(e){c(a,r,t,i,u,"throw",e)}i(void 0)}))})()},onReachBottom:function(){var e=this;setTimeout((function(){e.$refs.dxperform&&e.$refs.dxperform.handleReachBottom()}),500)},created:function(){this.hqBridge.setTitle("打新日历"),wx.setBackgroundColor({backgroundColor:"#F5F6FA"})},methods:{finishPullDown:function(){wx.stopPullDownRefresh()}}},u=o("2877"),s=Object(u.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);n.a=s.exports},"70f1":function(e,n,o){o.r(n),function(e){var n=o("6cdc");o.n(n),o("66fd"),e(o("37cd").a)}.call(this,o("543d").createPage)}},[["70f1","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/market/pages/DxPerformDetailPage.js'});require("pages/market/pages/DxPerformDetailPage.js");