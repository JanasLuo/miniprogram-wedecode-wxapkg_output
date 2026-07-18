$gwx29_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_50 || [];
function gz$gwx29_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'autoplay']])
Z([3,'onChange'])
Z([[7],[3,'circular']])
Z([[7],[3,'current']])
Z([3,'#fff'])
Z([3,'rgba(0, 0, 0, 0.07)'])
Z([[7],[3,'indicatorDots']])
Z([[7],[3,'interval']])
Z([3,'width: 100%; height: 100%; display: flex;'])
Z([[7],[3,'vertical']])
Z([[7],[3,'childrenJsx']])
Z([3,'key'])
Z([[7],[3,'item']])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_50=true;
var x=['./zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_50_1()
var lCI=_mz(z,'swiper',['autoplay',0,'bindchange',1,'circular',1,'current',2,'indicatorActiveColor',3,'indicatorColor',4,'indicatorDots',5,'interval',6,'style',7,'vertical',8],[],e,s,gg)
var aDI=_v()
_(lCI,aDI)
var tEI=function(bGI,eFI,oHI,gg){
var oJI=_mz(z,'vtree',['action',12,'style',1],[],bGI,eFI,gg)
_(oHI,oJI)
return oHI
}
aDI.wxXCkey=4
_2z(z,10,tEI,e,s,gg,aDI,'item','index','key')
_(r,lCI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.wxml'] = [$gwx29_XC_50, './zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.wxml'];else __wxAppCode__['zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.wxml'] = $gwx29_XC_50( './zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.wxml' );
	;__wxRoute = "zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.js";define("zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@mtfe/weapp-privacy-api/index.js").default;Component(e.__bridge.reactCompHelper({properties:{loop:Boolean,containerStyle:String},methods:{onChange:function(e){this.data.bindchange(e.detail.current)}},ready:function(){console.log("this.data",this.data)}}));
},{isPage:false,isComponent:true,currentFile:'zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.js'});require("zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Swiper/index.js");