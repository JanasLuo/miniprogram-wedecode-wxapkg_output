$gwx3_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_56 || [];
function gz$gwx3_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_56=true;
var x=['./view/transferpage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_56_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/transferpage/index.wxml'] = [$gwx3_XC_56, './view/transferpage/index.wxml'];else __wxAppCode__['view/transferpage/index.wxml'] = $gwx3_XC_56( './view/transferpage/index.wxml' );
	;__wxRoute = "view/transferpage/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/transferpage/index.js";define("view/transferpage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../requests/request.js"),i=require("../../utils/util.js");Page({data:{},onLoad:function(e){if(getApp().ah_stat().Page.init(),(e=i.handleParameters(e)).auto_open_from&&"outside_replace"===e.auto_open_from&&e.id)this.decodeURICFunc(e.id);else{var a={data:{id:e.id}};r.getWeiXinUrlByQRCodeId(a).then((function(e){if(0==e.returncode){var a=e.result;a.url=function(e,a){switch(e){case"view/article/show":return a.indexOf("type=4")>=0?"detailpackage/pages/chejiahao-article/index":"detailpackage/pages/original-article/index";case"view/home/video/show":return a.indexOf("cjhtype=4")>=0?"detailpackage/pages/chejiahao-video/index":"detailpackage/pages/original-video/index";case"view/club/detail/detail":return"detailpackage/pages/post-detail/index";case"view/koubei/detail/detail":return"detailpackage/pages/koubei-detail/index";case"detailpackage/pages/xiaoshipin/index":case"detailpackage/pages/littlevideo/index":return"detailpackage/pages/little-video/index";case"view/index/brand/list":return"car-package/pages/brand/index";case"view/series/index":return"car-package/pages/series/index";case"view/spec/index":return"car-package/pages/spec/index";case"view/series/image":return"car-package/pages/pic/list/index";case"view/home/album/index":return"detailpackage/pages/original-pics/index";default:return e}}(a.url,a.param),a.url=a.url.replace(/^\/(.*)$/,"$1");var r="/".concat(a.url,"?").concat(a.param);if("pages/qr-login/index"===a.url)return void wx.reLaunch({url:r});try{getApp().globalChangeScene(i.decryptLink(r))}catch(e){}wx.reLaunch({url:"/pages/home/index?sendname=code&sharepath=".concat(encodeURIComponent(r))})}else wx.reLaunch({url:"/pages/home/index"})})).catch((function(){wx.reLaunch({url:"/pages/home/index"})}))}},decodeURICFunc:function(t){return a(e().mark((function a(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.decryptMiniPath({data:{url:t}});case 3:if(!(n=e.sent).returncode){e.next=6;break}throw n;case 6:try{getApp().globalChangeScene(i.decryptLink(n.result))}catch(e){}wx.reLaunch({url:n.result}),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(0),console.error(e.t0),wx.reLaunch({url:"/pages/home/index"});case 14:case"end":return e.stop()}}),a,null,[[0,10]])})))()}});
},{isPage:true,isComponent:true,currentFile:'view/transferpage/index.js'});require("view/transferpage/index.js");