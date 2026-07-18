$gwx52_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_4 || [];
function gz$gwx52_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_4=true;
var x=['./pages/flight/webview.wxml','../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_4_1()
var aZ=e_[x[0]].i
_ai(aZ,x[1],e_,x[0],1,1)
var t1=_v()
_(r,t1)
var e2=_oz(z,1,e,s,gg)
var b3=_gd(x[0],e2,e_,d_)
if(b3){
var o4=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[0],2,14)
aZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/flight/webview.wxml'] = [$gwx52_XC_4, './pages/flight/webview.wxml'];else __wxAppCode__['pages/flight/webview.wxml'] = $gwx52_XC_4( './pages/flight/webview.wxml' );
	;__wxRoute = "pages/flight/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/flight/webview.js";define("pages/flight/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("./taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[2331],{95418:function(e,r,n){var o=n(32180),t=n(57042),a=n(24460),i=n(20597),u=n(21867),c=n(45023),l=n(16078),p=n(18228),s=n(298),d=n(68277),x=n(65542),f=n(32180).document,v=["ubtKeyName","speed"],g=function(e){function r(){var e;(0,t.Z)(this,r);for(var n=arguments.length,o=new Array(n),a=0;a<n;a++)o[a]=arguments[a];return e=(0,i.Z)(this,r,[].concat(o)),(0,c.Z)(e,"pageId","ignore_page_pv"),(0,c.Z)(e,"autoExpose",!0),(0,c.Z)(e,"pathname",""),(0,c.Z)(e,"isForceShowAuthorization",!1),(0,c.Z)(e,"isPIPGPage",!0),e}return(0,u.Z)(r,e),(0,a.Z)(r,[{key:"getDOMProps",value:function(e){var r;wx.j("nKE");var n=null===(r=f)||void 0===r||null===(r=r.getElementById(e))||void 0===r?void 0:r.props;if(n&&(void 0!==n["data-expose"]||void 0!==n.expose)){var o=void 0!==n["data-expose"]?n["data-expose"]:n.expose,t=o.ubtKeyName,a=o.speed,i=(0,d.Z)(o,v);return(0,s.Z)((0,s.Z)({},n),{},{"data-expose":{ubtKeyName:t||"_flight_tinyapp_exposure",data:(0,s.Z)((0,s.Z)({},i.data||i),{},{speed:a})}})}return n}}])}(x.Z),w=n(66945),Z=n(72546),m=n(2269),b=function(e){function r(){var e;(0,t.Z)(this,r);for(var n=arguments.length,o=new Array(n),a=0;a<n;a++)o[a]=arguments[a];return e=(0,i.Z)(this,r,[].concat(o)),(0,c.Z)(e,"config",{navigationBarBackgroundColor:"#189ae3",backgroundColor:"#099fde",enablePullDownRefresh:!0}),e}return(0,u.Z)(r,e),(0,a.Z)(r,[{key:"componentWillMount",value:function(){var e,r;wx.j("5tp");var n=null===(e=(0,l.xGetCurrentInstance)().router)||void 0===e?void 0:e.params;(0,p.jq)("params",null===(r=(0,l.xGetCurrentInstance)().router)||void 0===r?void 0:r.params),null!=n&&n.url&&(n.url=decodeURIComponent(null==n?void 0:n.url)),(0,Z.G)(null==n?void 0:n.url,{isNavigate:!1,needLogin:!(null==n||!n.needLogin)})}},{key:"render",value:function(){return wx.j("bK0"),(0,m.jsx)(l.XView,{})}}])}(g),h=(0,w.Z)({pageId:"10650002995"})(b);Page((0,o.createPageConfig)(h,"pages/flight/webview",{root:{cn:[]}},{navigationBarBackgroundColor:"#189ae3",backgroundColor:"#099fde",enablePullDownRefresh:!0}||{}))},95043:function(e){e.exports=require("../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../cwx/cpage/ubt.miniapp.js")},91783:function(e){e.exports=require("../../cwx/cpage/ubt_wx")},56884:function(e){e.exports=require("../../cwx/cwx")},71504:function(e){e.exports=require("../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../cwx/ext/global")},78297:function(e){e.exports=require("../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[4499,2107,1216,8592],(function(){return r=95418,e(e.s=r);var r})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/flight/webview.js'});require("pages/flight/webview.js");