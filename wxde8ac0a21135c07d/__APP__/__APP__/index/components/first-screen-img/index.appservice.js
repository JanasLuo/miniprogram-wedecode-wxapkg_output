$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onImageError'])
Z([3,'onImageLoad'])
Z([[7],[3,'src']])
Z([1,true])
Z([[7],[3,'mode']])
Z([[7],[3,'showMenuByLongpress']])
Z(z[2])
Z([3,'display: block;width: 100%;height: 100%;'])
Z([[7],[3,'isWebp']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./index/components/first-screen-img/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var fEH=_mz(z,'image',['binderror',0,'bindload',1,'data-url',1,'lazyLoad',2,'mode',3,'showMenuByLongpress',4,'src',5,'style',6,'webp',7],[],e,s,gg)
_(r,fEH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/components/first-screen-img/index.wxml'] = [$gwx_XC_18, './index/components/first-screen-img/index.wxml'];else __wxAppCode__['index/components/first-screen-img/index.wxml'] = $gwx_XC_18( './index/components/first-screen-img/index.wxml' );
	;__wxRoute = "index/components/first-screen-img/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/components/first-screen-img/index.js";define("index/components/first-screen-img/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/performance.js"),r=require("../../../utils/pt-report.js"),t=require("../../../utils/webp-enable.js").webpStat;Component({properties:{src:String,mode:{type:String,value:"scaleToFill"},showMenuByLongpress:Boolean,compName:String},data:{isWebp:t.getEnabled()},options:{styleIsolation:"isolated"},methods:{onImageLoad:function(r){var t=r.currentTarget&&r.currentTarget.dataset&&r.currentTarget.dataset.url;t&&this.data.compName&&e.homePerformance.lvcImageReport&&e.homePerformance.lvcImageReport.onImgLoaded(this.data.compName,t)},onImageError:function(e){(0,r.reportCustomError)("".concat(r.ErrorType.IMAGE_LOAD,"-").concat(this.data.compName),{name:r.ErrorType.IMAGE_LOAD,pageUrl:"index/pages/mt/mt",msg:"组件".concat(this.data.compName,"图片加载失败，对应url: ").concat(this.data.src,", error msg: ").concat(e.detail&&e.detail.errMsg),level:"error"})}}});
},{isPage:false,isComponent:true,currentFile:'index/components/first-screen-img/index.js'});require("index/components/first-screen-img/index.js");