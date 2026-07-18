$gwx20_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_9 || [];
function gz$gwx20_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_9=true;
var x=['./pages/hotel/inquire/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_9_1()
var x5V=e_[x[0]].i
_ai(x5V,x[1],e_,x[0],1,1)
var o6V=_v()
_(r,o6V)
var f7V=_oz(z,1,e,s,gg)
var c8V=_gd(x[0],f7V,e_,d_)
if(c8V){
var h9V=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o6V.wxXCkey=3
c8V(h9V,h9V,o6V,gg)
gg.f=cur_globalf
}
else _w(f7V,x[0],2,14)
x5V.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/inquire/index.wxml'] = [$gwx20_XC_9, './pages/hotel/inquire/index.wxml'];else __wxAppCode__['pages/hotel/inquire/index.wxml'] = $gwx20_XC_9( './pages/hotel/inquire/index.wxml' );
	;__wxRoute = "pages/hotel/inquire/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/inquire/index.js";define("pages/hotel/inquire/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[8730],{9491:function(e,r,n){var t=n(32180),o=n(57042),i=n(24460),c=n(20597),a=n(21867),u=n(62079),l=n(69844),v=n(99143),x=n(12623),s=n(63354),p=n(50756),d=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];wx.j("YE5");var r=u.xEnv.getPlatform();switch(r){case u.xEnv.PLATFORM_TYPE.Mini:return"".concat(p.Z.PAGE_ID_LIST.inquireMini);case u.xEnv.PLATFORM_TYPE.H5:return"".concat(e?p.Z.PAGE_ID_LIST.inquire[1]:p.Z.PAGE_ID_LIST.inquire[0]);default:return"".concat(p.Z.PAGE_ID_LIST.inquireMini)}},f=n(2269),g=n(32180).window,h=function(e){function r(e){var n;return(0,o.Z)(this,r),(n=(0,c.Z)(this,r,[e])).platform=u.xEnv.getPlatform()||u.xEnv.PLATFORM_TYPE.H5,n.checkPerformance=!0,n.pageId=d(),n}return(0,a.Z)(r,e),(0,i.Z)(r,[{key:"getQuery",value:function(){wx.j("dg3");var e="";try{var r,n,t=u.xEnv.getPlatform()!==u.xEnv.PLATFORM_TYPE.H5?(null===v.Z||void 0===v.Z||null===(r=v.Z.getCurrentInstance())||void 0===r||null===(r=r.router)||void 0===r?void 0:r.params)||{}:(null===(n=this.props)||void 0===n?void 0:n.query)||{};for(var o in t)e+="&".concat(o,"=").concat(t[o]);e=e.replace(/&/,"?")}catch(e){}return e}},{key:"onLoad",value:function(e){var r,n=null!==(r=v.Z.getCurrentInstance())&&void 0!==r?r:{},t=this.getQuery();try{var o,i,c,a;u.xUbt.logDevTrace("htl_x_common_redirect_url",{url:null!==(o=null===(i=n.router)||void 0===i?void 0:i.path)&&void 0!==o?o:"",page:null!==(c=d())&&void 0!==c?c:"10650012159",channeltype:null!==(a=(0,x.qo)())&&void 0!==a?a:"wechat"})}catch(e){}if(x.RP){var l="".concat("/pages/hotelsearch/search/index").concat(t);null===s.Y||void 0===s.Y||s.Y.redirectTo({url:l})}else if(x.oO){var p="https://m.ctrip.com/webapp/hotels/hotelsearch/search".concat(t);g.location.replace(p)}}},{key:"render",value:function(){return wx.j("vjq"),(0,f.jsx)(f.Fragment,{})}}])}(l.Z);Page((0,t.createPageConfig)(h,"pages/hotel/inquire/index",{root:{cn:[]}},{navigationBarTitleText:"携程酒店",navigationStyle:"custom",usingComponents:{}}||{}))},79181:function(e){e.exports=require("../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../cwx/cwx")},12473:function(e){e.exports=require("../../../cwx/cwx.js")},71504:function(e){e.exports=require("../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[6470,2107,1216,8592],(function(){return r=9491,e(e.s=r);var r})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/hotel/inquire/index.js'});require("pages/hotel/inquire/index.js");