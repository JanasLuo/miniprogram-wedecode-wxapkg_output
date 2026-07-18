$gwx_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_57 || [];
function gz$gwx_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickCity'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_57=true;
var x=['./pages/mtentry/components/top-search/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_57_1()
var h7BB=_n('slot')
_rz(z,h7BB,'bindtap',0,e,s,gg)
_(r,h7BB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mtentry/components/top-search/_index.wxml'] = [$gwx_XC_57, './pages/mtentry/components/top-search/_index.wxml'];else __wxAppCode__['pages/mtentry/components/top-search/_index.wxml'] = $gwx_XC_57( './pages/mtentry/components/top-search/_index.wxml' );
	;__wxRoute = "pages/mtentry/components/top-search/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mtentry/components/top-search/_index.js";define("pages/mtentry/components/top-search/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{navHeight:{type:Number,value:0},navTop:{type:Number,value:0},navRight:{type:Number,value:0},navPaddingTop:{type:Number,value:0},recommendList:Array},data:{postname:"搜索",currentIndex:null},ready:function(){},attached:function(){},methods:{onClickCheck:function(e){this[e.currentTarget.dataset.eventFn](e)},swiperChange:function(e){var t=e.detail.current;this.setData({currentIndex:t})},searchTap:function(e){var t=e.currentTarget.dataset.index,n="https://store.maoyan.com/mmall/mtentry/search";void 0!==t&&(n=n+"?currentIndex="+t);var a="/pages/mt/webview?f_ci=1&url="+encodeURIComponent(n);this.gotoNewPage(a)},goSearch:function(){var e=this.data.currentIndex,t="https://store.maoyan.com/mmall/mtentry/search";null!==e&&(t=t+"?currentIndex="+e);var n="/pages/mt/webview?f_ci=1&url="+encodeURIComponent(t);this.gotoNewPage(n)},gotoNewPage:function(e){var t="b_movie_qzvjluf0_mc";this.setTag("movie",function(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}({},"c_movie_rg12mg1h",{bid:t})),this.stats(t,{page_type:"home-频道首页"}),wx.navigateTo({url:e})},clickCity:function(e){this.triggerEvent("clickCity",e)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/mtentry/components/top-search/_index.js'});require("pages/mtentry/components/top-search/_index.js");