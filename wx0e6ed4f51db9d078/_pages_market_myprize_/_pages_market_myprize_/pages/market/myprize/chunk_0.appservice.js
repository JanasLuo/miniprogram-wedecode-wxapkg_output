$gwx34_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_0 || [];
function gz$gwx34_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canWebView']])
Z([[7],[3,'showPage']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_0=true;
var x=['./pages/market/myprize/myprize.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
else{oB.wxVkey=2
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/myprize/myprize.wxml'] = [$gwx34_XC_0, './pages/market/myprize/myprize.wxml'];else __wxAppCode__['pages/market/myprize/myprize.wxml'] = $gwx34_XC_0( './pages/market/myprize/myprize.wxml' );
	;__wxRoute = "pages/market/myprize/myprize";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/myprize/myprize.js";define("pages/market/myprize/myprize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../cwx/cwx");(0,n.CPage)({pageId:"10650055412",data:{pageId:"10650055412",canWebView:n.cwx.canIUse("web-view"),webviewUrl:"fat"==n.__global.env?"https://contents.ctrip.fat411.qa.nt.ctripcorp.com/huodong/myprize/index?popup=close":"https://m.ctrip.com/huodong/myprize/index?popup=close",showPage:!1},onLoad:function(){var t=this;return r(e().mark((function a(){var o;return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:o=t.data.webviewUrl,n.cwx.syncLogin.load({url:o,loginErrorUrl:o,isLogin:!0,success:function(){var n=r(e().mark((function n(a){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:wx.j("XfI"),t.setData({webviewUrl:a,showPage:!0},r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("9hS"),console.log("%c正在打开H5 webview承接页 当前页面地址","color: #f20",t.data.webviewUrl);case 2:case"end":return e.stop()}}),r)}))));case 2:case"end":return n.stop()}}),n)})));return function(e){return n.apply(this,arguments)}}()});case 2:case"end":return a.stop()}}),a)})))()}});
},{isPage:true,isComponent:true,currentFile:'pages/market/myprize/myprize.js'});require("pages/market/myprize/myprize.js");