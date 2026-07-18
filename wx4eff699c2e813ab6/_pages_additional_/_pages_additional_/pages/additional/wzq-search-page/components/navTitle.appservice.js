$gwx23_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_12 || [];
function gz$gwx23_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-26b6e62b'])
Z([3,'4d9ee0b2-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_12=true;
var x=['./pages/additional/wzq-search-page/components/navTitle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_12_1()
var bED=_mz(z,'back-icon',['bind:__l',0,'class',1,'vueId',1],[],e,s,gg)
_(r,bED)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/additional/wzq-search-page/components/navTitle.wxml'] = [$gwx23_XC_12, './pages/additional/wzq-search-page/components/navTitle.wxml'];else __wxAppCode__['pages/additional/wzq-search-page/components/navTitle.wxml'] = $gwx23_XC_12( './pages/additional/wzq-search-page/components/navTitle.wxml' );
	;__wxRoute = "pages/additional/wzq-search-page/components/navTitle";__wxRouteBegin = true;__wxAppCurrentFile__="pages/additional/wzq-search-page/components/navTitle.js";define("pages/additional/wzq-search-page/components/navTitle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/additional/wzq-search-page/components/navTitle"],{"9bc9":function(e,n,o){o.r(n);var t=o("ed09"),a=Object(t.defineComponent)({components:{backIcon:function(){Promise.all([o.e("common/vendor"),o.e("/pages/additional/wzq-search-page/components/backIcon")]).then(function(){return resolve(o("5e2d"))}.bind(null,o)).catch(o.oe)}},props:{scrollTop:{type:Number,default:0},scrollHeight:{type:Number,default:0},title:{type:String,default:"热搜"}},setup:function(e){var n=Object(t.ref)(0),o=Object(t.computed)((function(){return e.scrollTop>30?e.scrollTop<=e.scrollHeight?e.scrollTop/e.scrollHeight:1:0})),a=function(){var e=wx.getMenuButtonBoundingClientRect().top,o=void 0===e?0:e;n.value=o};return Object(t.onMounted)((function(){a()})),{safeTop:n,headerAlpha:o,getSafeArea:a}}}),c=(o("d7bd"),o("2877")),l=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"26b6e62b",null);n.default=l.exports},ad41:function(e,n,o){},d7bd:function(e,n,o){var t=o("ad41");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/additional/wzq-search-page/components/navTitle-create-component",{"/pages/additional/wzq-search-page/components/navTitle-create-component":function(e,n,o){o("543d").createComponent(o("9bc9"))}},[["/pages/additional/wzq-search-page/components/navTitle-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/additional/wzq-search-page/components/navTitle.js'});require("pages/additional/wzq-search-page/components/navTitle.js");