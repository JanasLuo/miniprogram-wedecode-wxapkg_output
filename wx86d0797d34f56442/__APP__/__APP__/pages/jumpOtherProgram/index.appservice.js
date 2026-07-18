$gwx_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_60 || [];
function gz$gwx_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-inner'])
Z([a,[3,'padding-top:'],[[2,'+'],[[7],[3,'STATUSBAR_HEIGHT']],[1,44]],[3,'px;']])
Z([3,'fixed-topbar'])
Z([1,true])
Z([3,'background-color:rgb(255, 255, 255);'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_60=true;
var x=['./pages/jumpOtherProgram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_60_1()
var f7O=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var c8O=_mz(z,'topBar',['class',2,'showNav',1,'style',2],[],e,s,gg)
_(f7O,c8O)
var h9O=_n('loading')
_(f7O,h9O)
_(r,f7O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jumpOtherProgram/index.wxml'] = [$gwx_XC_60, './pages/jumpOtherProgram/index.wxml'];else __wxAppCode__['pages/jumpOtherProgram/index.wxml'] = $gwx_XC_60( './pages/jumpOtherProgram/index.wxml' );
	;__wxRoute = "pages/jumpOtherProgram/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jumpOtherProgram/index.js";define("pages/jumpOtherProgram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../util/util"),n=wx.getSystemInfoSync();Page({data:{STATUSBAR_HEIGHT:n.statusBarHeight,healthMiniProgramTypes:[1,2,3,4,5,100]},onLoad:function(){var n=this,a=getCurrentPages(),t=a[a.length-1].options,o=this.getAppName(t);wx.showModal({title:"温馨提示",content:"即将跳转".concat(o),showCancel:!0,cancelText:"取消",cancelColor:"#000000",confirmText:"确定",success:function(a){if(a.cancel)wx.navigateBack();else{console.log(n.jumpConfig(t));var o=n.jumpConfig(t),c=t.type,i={appId:o.appId,redirectPath:o.path,pageType:[1,2].indexOf(+c)>-1||!c?"":"h5",envVersion:o.envVersion||"release"};n.data.healthMiniProgramTypes.indexOf(+c)>-1?(0,e.jumpOtherProgramByTransfer)(i):n.commonJumpOtherMiniprogram(i)}},fail:function(e){},complete:function(e){}})},commonJumpOtherMiniprogram:function(e){wx.navigateToMiniProgram({appId:e.appId,path:e.path,envVersion:e.envVersion,success:function(e){wx.navigateBack()},fail:function(e){wx.navigateBack()}})},onReady:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},getAppName:function(e){var n=e.type;if(this.data.healthMiniProgramTypes.indexOf(+n)>-1)return"京东健康小程序";return{wx526c6c3b62cbb6a0:"ABC健康小程序"}[e.appId]||"其他小程序"},jumpConfig:function(e){var n=e.type;return this.data.healthMiniProgramTypes.indexOf(+n)>-1?this.jumpHealthMiniConfig(e):e},jumpHealthMiniConfig:function(n){var a="";switch(+n.type){case 1:a=/^http(s)?/i.test(n.cps_url)?"/pages/proxy/union/union?spreadUrl=".concat(n.cps_url):"/pages/product/product?wareId=".concat(n.wareId);break;case 2:a="/pages/searchlist/searchlist?name=".concat(n.name);break;case 3:a=encodeURIComponent("https://yao.jkcsjd.com/account/pharmacy/select?".concat((0,e.urlFormat)(n)));break;case 4:a=encodeURIComponent("https://yao.jkcsjd.com/account/cart?".concat((0,e.urlFormat)(n)));break;case 5:a=encodeURIComponent("https://yao.jkcsjd.com/account/order/detail?".concat((0,e.urlFormat)(n)));break;default:a=n.path}return this.jumpDefaultConfig("wx862d8e26109609cb",a)},jumpDefaultConfig:function(e,n){return{appId:e,path:n,envVersion:"release",success:function(e){wx.navigateBack()},fail:function(e){console.log("失败"),wx.navigateBack()}}}});
},{isPage:true,isComponent:true,currentFile:'pages/jumpOtherProgram/index.js'});require("pages/jumpOtherProgram/index.js");