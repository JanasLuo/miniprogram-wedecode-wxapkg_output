$gwx61_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_0 || [];
function gz$gwx61_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imgPlaceholder']])
Z([3,'imageError'])
Z([3,'imageLoad'])
Z([3,'image-s'])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[7],[3,'_src']])
Z([[7],[3,'_webp']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_0=true;
var x=['./maicai/agent/image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_0_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
}
else{lY.wxVkey=2
var aZ=_mz(z,'image',['binderror',1,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'webp',6],[],e,s,gg)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/agent/image/index.wxml'] = [$gwx61_XC_0, './maicai/agent/image/index.wxml'];else __wxAppCode__['maicai/agent/image/index.wxml'] = $gwx61_XC_0( './maicai/agent/image/index.wxml' );
	;__wxRoute = "maicai/agent/image/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/agent/image/index.js";define("maicai/agent/image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../mt-app-adaptor").getApp,r=require("../../utils/webp.js"),o=require("../../utils/constants/cat-category.js"),t=require("../../utils/component.js"),i=e();t({properties:{src:{type:String,value:"",observer:function(e){this.initImage(e)}},mode:{type:String,value:"scaleToFill"},lazyLoad:{type:Boolean,value:!1},clipConf:{type:Object,value:null}},data:{_src:"",_webp:!1,imgPlaceholder:!1},methods:{initImage:function(e){var o,t;this.errorNum=0;var a=null==i||null===(o=i.page())||void 0===o?void 0:o.route,l=["pages/cookbook/index","subPackages/cookbook/pages/cookbookDetail/index"].includes(a),s=(0,r.webp)({src:e,conf:(null===(t=this.data)||void 0===t?void 0:t.clipConf)||{},enableClip:!0,enableWebp:!0,isCookbook:l}),n=s.url,u=void 0===n?e.trim():n,c=s.useWebp;this.setData({_src:u,_webp:void 0!==c&&c,imgPlaceholder:!u})},imageError:function(e){var r;this.errorNum++;var t=this.data,a=t._src,l=t._webp,s=t.src;if(a===s.trim())this.setData({imgPlaceholder:!0});else{var n=/\.(webp)$/.test(s.trim())&&l;this.setData({_src:s.trim(),_webp:n})}var u,c,d="原图src: "+s+", 裁剪后_src: "+a+", 是否_webp: "+l+", errorNum: "+this.errorNum+", errMsg: "+(null==e||null===(r=e.detail)||void 0===r?void 0:r.errMsg);this.errorNum>=2?null==i||null===(u=i.$cat)||void 0===u||u.reportError(o.CAT_SEC_CATEGORY.AGENT_IMAGE_LOAD_ERROR("agent_image_load_error",d,"error")):null==i||null===(c=i.$cat)||void 0===c||c.reportError(o.CAT_SEC_CATEGORY.AGENT_IMAGE_LOAD_ERROR("agent_image_load_warn",d,"warn")),this.triggerEvent("error",e.detail),console.error("agent_image_load_error",d)},imageLoad:function(e){this.triggerEvent("load",e.detail)}}});
},{isPage:false,isComponent:true,currentFile:'maicai/agent/image/index.js'});require("maicai/agent/image/index.js");