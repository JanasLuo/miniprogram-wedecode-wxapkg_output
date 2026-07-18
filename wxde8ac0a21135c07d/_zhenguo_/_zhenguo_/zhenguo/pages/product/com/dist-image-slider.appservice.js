$gwx29_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_58 || [];
function gz$gwx29_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image-slider'])
Z([a,[3,'padding-top: '],[[7],[3,'paddingTop']],[3,';']])
Z([3,'slide'])
Z([[7],[3,'imageUrls']])
Z([[7],[3,'index']])
Z([3,'onImageTap'])
Z([3,'report-form-container'])
Z([3,'slide-image'])
Z([3,'aspectFill'])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_58=true;
var x=['./zhenguo/pages/product/com/dist-image-slider.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_58_1()
var cVM=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oXM=_n('swiper')
_rz(z,oXM,'bindchange',2,e,s,gg)
var cYM=_v()
_(oXM,cYM)
var oZM=function(a2M,l1M,t3M,gg){
var b5M=_mz(z,'report-form',['bindtap',5,'class',1],[],a2M,l1M,gg)
var o6M=_mz(z,'phx-img',['class',7,'mode',1,'src',2],[],a2M,l1M,gg)
_(b5M,o6M)
_(t3M,b5M)
return t3M
}
cYM.wxXCkey=4
_2z(z,3,oZM,e,s,gg,cYM,'item','index','{{index}}')
_(cVM,oXM)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,10,e,s,gg)){hWM.wxVkey=1
}
hWM.wxXCkey=1
_(r,cVM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/dist-image-slider.wxml'] = [$gwx29_XC_58, './zhenguo/pages/product/com/dist-image-slider.wxml'];else __wxAppCode__['zhenguo/pages/product/com/dist-image-slider.wxml'] = $gwx29_XC_58( './zhenguo/pages/product/com/dist-image-slider.wxml' );
	;__wxRoute = "zhenguo/pages/product/com/dist-image-slider";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/product/com/dist-image-slider.js";define("zhenguo/pages/product/com/dist-image-slider.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof"),r=require("../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,t=require("../../../npm/@mtfe/weapp-privacy-api/index.js").default,n=function(r){if(r&&r.__esModule)return r;if(null===r||"object"!==e(r)&&"function"!=typeof r)return{default:r};var t=i();if(t&&t.has(r))return t.get(r);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var u in r)if(Object.prototype.hasOwnProperty.call(r,u)){var o=a?Object.getOwnPropertyDescriptor(r,u):null;o&&(o.get||o.set)?Object.defineProperty(n,u,o):n[u]=r[u]}n.default=r,t&&t.set(r,n);return n}(require("../../../npm/helpers/images.js"));function i(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return i=function(){return e},e}r({properties:{imageList:{type:Array,observer:function(e){var r=(e||[]).map((function(e){return n.original(e.mediaUrl||e.url)}));this.originalUrls=r,this.setData({imageUrls:r.map((function(e){return n.cover_full_width(e)}))})}},imageRatio:{type:Number,value:.5,observer:function(e){this.setData({paddingTop:100*e+"%"})}},useAsDynamicComp:Boolean},data:{currentSlide:1,imageUrls:[]},methods:{slide:function(e){this.setData({currentSlide:e.detail.current+1})},onImageTap:function(){var e=this.originalUrls||[],r=this.data.currentSlide,n={index:r,url:e[r-1],urls:e,defaultPrevented:!1},i=this;this.properties.useAsDynamicComp&&(i=comp),i.triggerEvent("imagetap",n),n.defaultPrevented||t.previewImage({_mt:{sceneToken:"dd-580430d388c48553"},current:n.url,urls:n.urls})}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/product/com/dist-image-slider.js'});require("zhenguo/pages/product/com/dist-image-slider.js");