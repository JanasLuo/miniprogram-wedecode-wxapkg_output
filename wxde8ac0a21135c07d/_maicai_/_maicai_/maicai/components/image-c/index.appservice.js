$gwx61_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_29 || [];
function gz$gwx61_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imageSrc']])
Z([3,'item-image-c'])
Z(z[0])
Z([[7],[3,'imageStyleStr']])
Z([[7],[3,'webpConf']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_29=true;
var x=['./maicai/components/image-c/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_29_1()
var l1M=_v()
_(r,l1M)
if(_oz(z,0,e,s,gg)){l1M.wxVkey=1
var a2M=_mz(z,'bitc-image',['class',1,'src',1,'styleStr',2,'webpConf',3],[],e,s,gg)
_(l1M,a2M)
}
l1M.wxXCkey=1
l1M.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/image-c/index.wxml'] = [$gwx61_XC_29, './maicai/components/image-c/index.wxml'];else __wxAppCode__['maicai/components/image-c/index.wxml'] = $gwx61_XC_29( './maicai/components/image-c/index.wxml' );
	;__wxRoute = "maicai/components/image-c/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/image-c/index.js";define("maicai/components/image-c/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../utils/r.js");require("../../utils/component.js")(new function(){this.attached=function(){!this.data.configCallFlag&&this.imageConfigAnalyze()},this.methods={imageConfigAnalyze:function(){var i=this.data,a=i.imageConfig,t=i.defaultImageConfig,e="\n                width: "+(a&&a.imageWidth||t.imageWidth)+"; \n                height: "+(a&&a.imageHeight||t.imageHeight)+";\n                border-top-left-radius: "+(a&&a.topHalfRadius&&a&&a.borderRadius||t.topHalfRadius&&t.borderRadius)+";\n                border-top-right-radius: "+(a&&a.topHalfRadius&&a&&a.borderRadius||t.topHalfRadius&&t.borderRadius)+";\n                border-bottom-left-radius: "+(a&&a.bottomHalfRadius&&a&&a.borderRadius||t.bottomHalfRadius&&t.borderRadius)+";\n                border-bottom-right-radius: "+(a&&a.bottomHalfRadius&&a&&a.borderRadius||t.bottomHalfRadius&&t.borderRadius)+";\n            ",o={width:a&&a.imageWidth||t.imageWidth,height:a&&a.imageHeight||t.imageHeight};this.setData({imageStyleStr:e,webpConf:o})}},this.properties={imageConfig:{type:Object,value:{},observer:function(i){i&&(!this.data.configCallFlag&&this.setData({configCallFlag:!0}),this.imageConfigAnalyze())}},imageInfo:{type:Object,value:{},observer:function(a){a&&this.setData({imageSrc:a&&a.picUrl||i.images["cdn/sku_default_750_750.png"]})}}},this.data={configCallFlag:!1,defaultImageConfig:{imageWidth:"160rpx",imageHeight:"146rpx",borderRadius:"12rpx",topHalfRadius:!0,bottomHalfRadius:!0}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/image-c/index.js'});require("maicai/components/image-c/index.js");