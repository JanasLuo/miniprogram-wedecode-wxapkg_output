$gwx7_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_12 || [];
function gz$gwx7_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'vue-ref'])
Z([3,'board'])
Z([3,'42f6c02e-1'])
Z([[4],[[5],[1,'default']]])
Z(z[0])
Z([[2,'+'],[[2,'+'],[1,'42f6c02e-2'],[1,',']],[1,'42f6c02e-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_12=true;
var x=['./pages/market/pages/HotPlateBoard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_12_1()
var xAC=_mz(z,'plate-board',['bind:__l',0,'class',1,'data-ref',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var oBC=_mz(z,'mp-privacy-dialog',['bind:__l',5,'vueId',1],[],e,s,gg)
_(xAC,oBC)
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/pages/HotPlateBoard.wxml'] = [$gwx7_XC_12, './pages/market/pages/HotPlateBoard.wxml'];else __wxAppCode__['pages/market/pages/HotPlateBoard.wxml'] = $gwx7_XC_12( './pages/market/pages/HotPlateBoard.wxml' );
	;__wxRoute = "pages/market/pages/HotPlateBoard";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/pages/HotPlateBoard.js";define("pages/market/pages/HotPlateBoard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/market/pages/HotPlateBoard"],{"8c0f":function(n,e,o){o.r(e),function(n){var e=o("6cdc");o.n(e),o("66fd"),n(o("d9c0").a)}.call(this,o("543d").createPage)},d9c0:function(n,e,o){var t=o("238b"),a=o("37b6"),r={components:{PlateBoard:function(){Promise.all([o.e("common/vendor"),o.e("/pages/market/wzq-hq-page/pages/plate-board/mp/index")]).then(function(){return resolve(o("835c"))}.bind(null,o)).catch(o.oe)}},provide:function(){return{hqBridge:new t.a(this),COMMON_PAGE_STATUS:a.b}},onShow:function(){this.$refs.board.getData()},onHide:function(){this.$refs.board.clear()},onUnload:function(){this.$refs.board.clear()},onPullDownRefresh:function(){this.$refs.board.onPullDown()}},c=o("2877"),l=Object(c.a)(r,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.a=l.exports}},[["8c0f","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/market/pages/HotPlateBoard.js'});require("pages/market/pages/HotPlateBoard.js");