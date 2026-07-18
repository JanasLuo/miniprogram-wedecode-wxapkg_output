$gwx23_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_11 || [];
function gz$gwx23_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_11=true;
var x=['./pages/mendian_taro/components/common/image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/common/image/index.wxml'] = [$gwx23_XC_11, './pages/mendian_taro/components/common/image/index.wxml'];else __wxAppCode__['pages/mendian_taro/components/common/image/index.wxml'] = $gwx23_XC_11( './pages/mendian_taro/components/common/image/index.wxml' );
	;__wxRoute = "pages/mendian_taro/components/common/image/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/common/image/index.js";define("pages/mendian_taro/components/common/image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util"),e=require("../../../../../bases/component"),i=(0,t.isJingXi)()?"https://img12.360buyimg.com/img/s519x509_jfs/t1/140934/33/19343/5822/5fe052f3E00082456/a91948728bcf11f0.png":"https://storage.jd.com/static-common/daojia/list-default-img.png";new e.JDComponent({properties:{src:{type:String,observer:function(t){this.setUrl(t)}},mode:{type:String,value:"scaleToFill"},lazy:{type:Boolean,value:!1},defaultImg:{type:String},showDefault:{type:Boolean,value:!0},innerStyle:{type:String},imgwidth:{type:Number},imgheight:{type:Number}},data:{_src:""},attached:function(){var t=this.data.src;this.setUrl(t)},methods:{setUrl:function(e){this.setData({_src:e?(0,t.parseImgUrl)(e):i})},errorHandle:function(t){if(this.data.showDefault){var e=this.data.defaultImg||i;this.setData({_src:e})}this.triggerEvent("afterError",{imageInfo:t})},loadedHandle:function(t){this.triggerEvent("afterLoaded",{imageInfo:t})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/common/image/index.js'});require("pages/mendian_taro/components/common/image/index.js");