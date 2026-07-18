$gwx42_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_36 || [];
function gz$gwx42_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_36=true;
var x=['./pages/xuanfa/component/selected-poster/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_36_1()
var oZT=_v()
_(r,oZT)
if(_oz(z,0,e,s,gg)){oZT.wxVkey=1
}
oZT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/selected-poster/_index.wxml'] = [$gwx42_XC_36, './pages/xuanfa/component/selected-poster/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/selected-poster/_index.wxml'] = $gwx42_XC_36( './pages/xuanfa/component/selected-poster/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/selected-poster/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/selected-poster/_index.js";define("pages/xuanfa/component/selected-poster/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{isShow:{type:Boolean,value:!1},posters:{type:Array,value:[]},selectedPoster:{type:Object,value:{},observer:function(t){var o=e.$systemInfo.windowWidth,i=o/375,r=Math.floor(60*i),n=Math.floor(80*i),s=t&&t.index?t.index*r-o/2+n/2:0;this.setData({scrollLeft:s})}}},data:{scrollLeft:0},methods:{selectedItem:function(e){var t=e.currentTarget.dataset,o=t.item,i=t.index;this.triggerEvent("selectedItem",{item:o,index:i})},confirmSelected:function(){this.triggerEvent("confirmSelected")},closeSelect:function(){this.triggerEvent("closeDialog")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/selected-poster/_index.js'});require("pages/xuanfa/component/selected-poster/_index.js");