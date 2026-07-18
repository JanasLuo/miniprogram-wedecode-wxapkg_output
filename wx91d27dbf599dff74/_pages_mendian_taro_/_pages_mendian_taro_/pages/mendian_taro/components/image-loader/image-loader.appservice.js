$gwx23_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_21 || [];
function gz$gwx23_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image-loader-con'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isLoaded']]],[[7],[3,'error']]])
Z([[2,'&&'],[[7],[3,'url']],[[2,'!'],[[7],[3,'error']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_21=true;
var x=['./pages/mendian_taro/components/image-loader/image-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_21_1()
var cIH=_n('view')
_rz(z,cIH,'class',0,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,1,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,2,e,s,gg)){lKH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(r,cIH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/image-loader/image-loader.wxml'] = [$gwx23_XC_21, './pages/mendian_taro/components/image-loader/image-loader.wxml'];else __wxAppCode__['pages/mendian_taro/components/image-loader/image-loader.wxml'] = $gwx23_XC_21( './pages/mendian_taro/components/image-loader/image-loader.wxml' );
	;__wxRoute = "pages/mendian_taro/components/image-loader/image-loader";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/image-loader/image-loader.js";define("pages/mendian_taro/components/image-loader/image-loader.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),t=require("../../utils/util");new e.JDComponent({properties:{url:{type:String,value:""},defImg:{type:String,value:(0,t.isJingXi)()?"https://img12.360buyimg.com/img/s519x509_jfs/t1/140934/33/19343/5822/5fe052f3E00082456/a91948728bcf11f0.png":"https://storage.jd.com/static-common/daojia/list-default-img.png"},lazyLoad:{type:Boolean,value:!0}},data:{isLoaded:!1,error:!1},methods:{loaded:function(e){this.setData({isLoaded:!0,error:!1})},loadErr:function(e){this.setData({isLoaded:!0,error:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/image-loader/image-loader.js'});require("pages/mendian_taro/components/image-loader/image-loader.js");