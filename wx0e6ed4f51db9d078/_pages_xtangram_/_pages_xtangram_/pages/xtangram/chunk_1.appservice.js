$gwx68_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_1 || [];
function gz$gwx68_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_1=true;
var x=['./pages/xtangram/business/search/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_1_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,1)
var cI=_v()
_(r,cI)
var oJ=_oz(z,1,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],2,14)
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xtangram/business/search/index.wxml'] = [$gwx68_XC_1, './pages/xtangram/business/search/index.wxml'];else __wxAppCode__['pages/xtangram/business/search/index.wxml'] = $gwx68_XC_1( './pages/xtangram/business/search/index.wxml' );
	;__wxRoute = "pages/xtangram/business/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xtangram/business/search/index.js";define("pages/xtangram/business/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[6291],{25962:function(e,r,t){var n=t(32180),o=t(57042),a=t(24460),i=t(20597),c=t(21867),l=t(45023),s=t(90201),u=t(34799),g=t(48505),p=t(2269),x=function(e){function r(e){var t;return(0,o.Z)(this,r),t=(0,i.Z)(this,r,[e]),(0,l.Z)(t,"getMessage",(function(e){wx.j("K78");var r=e.detail.data;if(Array.isArray(r)&&r.length>0){var t=r[r.length-1]||{},n=t.messageType,o=t.districtInfo;"districtInfo"===n&&(console.log("tangram---------getMessage",o),u.xStorage.setSync("DISTRIST_TOUR",o))}})),console.log("tangram-chilc",e),t}return(0,c.Z)(r,e),(0,a.Z)(r,[{key:"render",value:function(){var e;wx.j("bbV");var r=null==this||null===(e=this.props)||void 0===e||null===(e=e.router)||void 0===e||null===(e=e.params)||void 0===e?void 0:e.url;return r&&(r=decodeURIComponent(r)),r?(0,p.jsx)(u.XWebView,{src:r,onMessage:this.getMessage.bind(this)}):null}}])}(s.PureComponent),f=(0,g.Z)({})(x);Page((0,n.createPageConfig)(f,"pages/xtangram/business/search/index",{root:{cn:[]}},{navigationBarTitleText:"旅游",usingComponents:{waterfall:"/commonComponent/cwaterfall/cwaterfall","waterfall-placeholder":"/cwx/component/cwaterfall/cwaterfall"},componentPlaceholder:{waterfall:"waterfall-placeholder"}}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},71504:function(e){e.exports=require("../../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[2616,2107,1216,8592],(function(){return r=25962,e(e.s=r);var r})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/xtangram/business/search/index.js'});require("pages/xtangram/business/search/index.js");