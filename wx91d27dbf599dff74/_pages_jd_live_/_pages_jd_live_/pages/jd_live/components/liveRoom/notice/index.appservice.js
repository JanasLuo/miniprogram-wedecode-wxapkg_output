$gwx83_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_31 || [];
function gz$gwx83_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-page'])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z(z[1])
Z([[7],[3,'liveId']])
Z(z[2])
Z([[6],[[7],[3,'live']],[3,'author']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_31=true;
var x=['./pages/jd_live/components/liveRoom/notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_31_1()
var fEH=_mz(z,'view',['catchtouchmove',-1,'class',0],[],e,s,gg)
var cFH=_mz(z,'status-bar',['live',1,'pullFlow',1],[],e,s,gg)
_(fEH,cFH)
var hGH=_mz(z,'top-card',['liveData',3,'liveId',1,'pullFlowData',2],[],e,s,gg)
_(fEH,hGH)
var oHH=_n('shop-info')
_rz(z,oHH,'author',6,e,s,gg)
_(fEH,oHH)
_(r,fEH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/index.wxml'] = [$gwx83_XC_31, './pages/jd_live/components/liveRoom/notice/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/index.wxml'] = $gwx83_XC_31( './pages/jd_live/components/liveRoom/notice/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/notice/index.js";define("pages/jd_live/components/liveRoom/notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),n=e(require("../live-behavior"));new t.JDComponent({behaviors:[i.default,n.default],properties:{liveId:{type:String,value:""},pullFlow:{type:Object,value:{}},sku:{type:String,value:""}},watch:{show:function(e){e&&this.getShareInfo()},live:function(e){e.liveId&&this.data.show&&this.getShareInfo()}},data:{live:{}},lifetimes:{attached:function(){},ready:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/notice/index.js'});require("pages/jd_live/components/liveRoom/notice/index.js");