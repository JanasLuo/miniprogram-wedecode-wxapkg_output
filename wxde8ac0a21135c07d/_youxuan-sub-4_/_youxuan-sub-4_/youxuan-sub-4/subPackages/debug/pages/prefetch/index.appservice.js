$gwx39_XC_132=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_132 || [];
function gz$gwx39_XC_132_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_132_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_132_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_132_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'!'],[[7],[3,'isProd']]])
Z([[7],[3,'errMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_132_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_132_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_132=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_132=true;
var x=['./youxuan-sub-4/subPackages/debug/pages/prefetch/index.wxml','../../../../ea03.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_132_1()
var cLVB=_n('view')
_rz(z,cLVB,'class',0,e,s,gg)
var hMVB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,cLVB,gg);
var oNVB=_v()
_(cLVB,oNVB)
if(_oz(z,1,e,s,gg)){oNVB.wxVkey=1
}
var cOVB=_v()
_(cLVB,cOVB)
if(_oz(z,2,e,s,gg)){cOVB.wxVkey=1
}
oNVB.wxXCkey=1
cOVB.wxXCkey=1
hMVB.pop()
_(r,cLVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_132";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_132();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/subPackages/debug/pages/prefetch/index.wxml'] = [$gwx39_XC_132, './youxuan-sub-4/subPackages/debug/pages/prefetch/index.wxml'];else __wxAppCode__['youxuan-sub-4/subPackages/debug/pages/prefetch/index.wxml'] = $gwx39_XC_132( './youxuan-sub-4/subPackages/debug/pages/prefetch/index.wxml' );
	;__wxRoute = "youxuan-sub-4/subPackages/debug/pages/prefetch/index";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/subPackages/debug/pages/prefetch/index.js";define("youxuan-sub-4/subPackages/debug/pages/prefetch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_api.js").qw.getApp,r=require("../../../../_api.js").qw.Page,i=t();r({data:{isProd:!0,ignoreVersionPrefetch:"on",errMsg:"",status:"",info:"",mockPrefetch:"",mockValue:null==(e=t())?void 0:e.$store.getCacheValue("mockPrefetchData")},isExists:function(e){return null!=e},onShow:function(){var e=i.$store.getNoPrefixCache("mockPrefetch");this.setData({status:"",info:"",isProd:!0,mockPrefetch:e})},changeMockPrefetchStatus:function(e){var t,r=null!=e&&null!=(t=e.detail)&&t.value?"true":"",n=this.getSwitch(e.detail.value);i.$store.setNoPrefixCache("mockPrefetch",r),i.getModule("env").setCache("ignoreVersionPrefetch",n),this.setData({mockPrefetch:r,ignoreVersionPrefetch:n},(function(){}))},outputPreData:function(){},changeOpenStatus:function(e){var t=this.getSwitch(e.detail.value);i.getModule("env").setCache("ignoreVersionPrefetch",t),this.setData({ignoreVersionPrefetch:t},(function(){}))},changeVersionStatus:function(e){var t=this.getSwitch(e.detail.value);i.getModule("env").setCache("ignoreVersionPrefetch",t),this.setData({ignoreVersionPrefetch:t})},bindKeyInputPage:function(e){var r,i=e.detail.value;null==(r=t())||r.$store.setCache("mockPrefetchData",i)},getSwitch:function(e){return e?"on":"off"}});
},{isPage:true,isComponent:true,currentFile:'youxuan-sub-4/subPackages/debug/pages/prefetch/index.js'});require("youxuan-sub-4/subPackages/debug/pages/prefetch/index.js");