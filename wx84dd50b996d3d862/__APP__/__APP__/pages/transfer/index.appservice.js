$gwx_XC_143=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_143 || [];
function gz$gwx_XC_143_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_143_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_143_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_143_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([1,true])
Z(z[1])
Z([3,'跳转'])
Z([[7],[3,'appName']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_143_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_143_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_143=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_143=true;
var x=['./pages/transfer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_143_1()
var cLHB=_n('view')
_rz(z,cLHB,'class',0,e,s,gg)
var oNHB=_mz(z,'app-navigation',['back',1,'home',1,'title',2],[],e,s,gg)
_(cLHB,oNHB)
var hMHB=_v()
_(cLHB,hMHB)
if(_oz(z,4,e,s,gg)){hMHB.wxVkey=1
}
hMHB.wxXCkey=1
_(r,cLHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_143";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_143();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/transfer/index.wxml'] = [$gwx_XC_143, './pages/transfer/index.wxml'];else __wxAppCode__['pages/transfer/index.wxml'] = $gwx_XC_143( './pages/transfer/index.wxml' );
	;__wxRoute = "pages/transfer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/transfer/index.js";define("pages/transfer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),Page({data:{appId:0,path:"",appName:"",envVersion:"release"},onLoad:function(e){var n=e.appid,a=e.path,o=e.name,p=e.logo,i=e.envVersion;this.setData({appId:n,path:a?decodeURIComponent(a):"",appName:o?decodeURIComponent(o):"",envVersion:i&&["release","develop","trial"].includes(i)?i:"release",appLogo:p?decodeURIComponent(p):"https://z.autoimg.cn/miniprogram_service/wxapp/transfer/app-logo.png"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},clickJump:function(){var e=this.data,n=e.appId,a=e.path,o=e.envVersion;wx.navigateToMiniProgram({appId:n,path:a,envVersion:o})}});
},{isPage:true,isComponent:true,currentFile:'pages/transfer/index.js'});require("pages/transfer/index.js");