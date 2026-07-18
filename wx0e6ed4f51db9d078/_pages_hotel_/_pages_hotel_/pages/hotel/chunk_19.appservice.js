$gwx20_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_11 || [];
function gz$gwx20_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_11=true;
var x=['./pages/hotel/list/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_11_1()
var cOW=e_[x[0]].i
_ai(cOW,x[1],e_,x[0],1,1)
var oPW=_v()
_(r,oPW)
var lQW=_oz(z,1,e,s,gg)
var aRW=_gd(x[0],lQW,e_,d_)
if(aRW){
var tSW=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oPW.wxXCkey=3
aRW(tSW,tSW,oPW,gg)
gg.f=cur_globalf
}
else _w(lQW,x[0],2,14)
cOW.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/list/index.wxml'] = [$gwx20_XC_11, './pages/hotel/list/index.wxml'];else __wxAppCode__['pages/hotel/list/index.wxml'] = $gwx20_XC_11( './pages/hotel/list/index.wxml' );
	;__wxRoute = "pages/hotel/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/list/index.js";define("pages/hotel/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[8306],{16892:function(e,t,r){var n=r(32180),o=r(57042),a=r(24460),i=r(20597),c=r(21867),u=r(62079),l=r(69844),s=r(99143),p=r(12623),v=r(63354),x=r(50756),g=function(){var e;return wx.j("hFf"),null!==(e=x.Z.PAGE_ID_LIST.list)&&void 0!==e?e:"0"},d=r(2269),f=r(32180).window,h=function(e){function t(e){var r;return(0,o.Z)(this,t),(r=(0,i.Z)(this,t,[e])).pageId="ignore_page_pv",r.state={data:e.data,filterInfo:{}},r.checkPerformance=!0,r}return(0,c.Z)(t,e),(0,a.Z)(t,[{key:"onLoad",value:function(e){var t,r=null!==(t=s.Z.getCurrentInstance())&&void 0!==t?t:{},n=this.getQuery();try{var o,a,i,c;u.xUbt.logDevTrace("htl_x_common_redirect_url",{url:null!==(o=null===(a=r.router)||void 0===a?void 0:a.path)&&void 0!==o?o:"",page:null!==(i=g())&&void 0!==i?i:"10650138110",channeltype:null!==(c=(0,p.qo)())&&void 0!==c?c:"wechat"})}catch(e){}if(p.RP){var l="".concat("/pages/hotelsearch/list/index").concat(n);v.Y.redirectTo({url:l})}else if(p.oO){var x="https://m.ctrip.com/webapp/hotels/hotelsearch/list".concat(n);f.location.replace(x)}}},{key:"getQuery",value:function(){wx.j("jgi");var e="";try{var t,r,n=u.xEnv.getPlatform()!==u.xEnv.PLATFORM_TYPE.H5?(null===s.Z||void 0===s.Z||null===(t=s.Z.getCurrentInstance())||void 0===t||null===(t=t.router)||void 0===t?void 0:t.params)||{}:(null===(r=this.props)||void 0===r?void 0:r.query)||{};for(var o in n)e+="&".concat(o,"=").concat(n[o]);e=e.replace(/&/,"?")}catch(e){}return e}},{key:"render",value:function(){return wx.j("6Jn"),(0,d.jsx)(d.Fragment,{})}}])}(l.Z);h.enableShareAppMessage=!0,Page((0,n.createPageConfig)(h,"pages/hotel/list/index",{root:{cn:[]}},{navigationBarTitleText:"",navigationStyle:"custom",enableShareAppMessage:!0,usingComponents:{}}||{}))},79181:function(e){e.exports=require("../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../cwx/cwx")},12473:function(e){e.exports=require("../../../cwx/cwx.js")},71504:function(e){e.exports=require("../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[6470,2107,1216,8592],(function(){return t=16892,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/hotel/list/index.js'});require("pages/hotel/list/index.js");