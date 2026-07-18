$gwx48_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_68 || [];
function gz$gwx48_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'$base_imageOnError'])
Z([3,'onImageLoadSuccess'])
Z([3,'banner-item-image-big'])
Z([1,true])
Z([3,'aspectFill'])
Z([[7],[3,'picUrl']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_68=true;
var x=['./waimai-bargain-sub1/components/productItem/components/picture/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_68_1()
var oXT=_mz(z,'phf-image',['binderror',0,'bindload',1,'class',1,'lazyLoad',2,'mode',3,'src',4,'webp',5],[],e,s,gg)
_(r,oXT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/components/productItem/components/picture/index.wxml'] = [$gwx48_XC_68, './waimai-bargain-sub1/components/productItem/components/picture/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/components/productItem/components/picture/index.wxml'] = $gwx48_XC_68( './waimai-bargain-sub1/components/productItem/components/picture/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/components/productItem/components/picture/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/components/productItem/components/picture/index.js";define("waimai-bargain-sub1/components/productItem/components/picture/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../adapter/base/baseComponent/index.js").baseComponent)({properties:{itemData:{type:Object,value:{}},imageClass:{type:String,value:""},picUrl:{type:String,value:""}},methods:{onImageLoadSuccess:function(){var e,t=this.properties.itemData;null!=t&&null!==(e=t.spu_info)&&void 0!==e&&e.picture&&this.triggerEvent("onImageLoadSuccess",{picture:t.spu_info.picture})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/components/productItem/components/picture/index.js'});require("waimai-bargain-sub1/components/productItem/components/picture/index.js");