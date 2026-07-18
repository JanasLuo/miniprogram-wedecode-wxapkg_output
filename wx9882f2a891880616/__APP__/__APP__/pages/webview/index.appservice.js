$gwx_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_79 || [];
function gz$gwx_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_79=true;
var x=['./pages/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_79_1()
var eTW=_v()
_(r,eTW)
if(_oz(z,0,e,s,gg)){eTW.wxVkey=1
}
eTW.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webview/index.wxml'] = [$gwx_XC_79, './pages/webview/index.wxml'];else __wxAppCode__['pages/webview/index.wxml'] = $gwx_XC_79( './pages/webview/index.wxml' );
	;__wxRoute = "pages/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/webview/index.js";define("pages/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[6928],{"89kl":function(e,n,t){var i=t("3+UJ");(0,i.Zb)("webview").printInfo,Page({data:{url:"",shareConfig:{title:"",path:"",imageUrl:""}},setShareMenu:function(e){void 0===e&&(e={});var n=decodeURIComponent(e.originalUrl||e.url||"");((0,i.oA)(e.canShare)||(0,i.nL)(n))&&wx.showShareMenu({menus:["shareAppMessage","shareTimeline"]})},onShareTimeline:function(){return{title:"闲鱼"}},onLoad:function(e){var n=this;void 0===e&&(e={}),this.query=e,this.query.url||(0,i.CF)("页面路径不合法，请从小程序首页进入"),wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),setTimeout((function(){n.setShareMenu(e),setTimeout((function(){n.setShareMenu(e)}),1500)}),1500)},onShow:function(){var e=this;if(!this.hasInit){this.hasInit=!0;var n=getApp();(0,i.pZ)(this.query.url).then((function(t){var a,r=getCurrentPages().length;1===r?null===(a=n.globalData.silentLoginPromise)||void 0===a||a.then((function(){i.EA.getH5LoginUrl(t).then((function(n){e.setUrl(n)}),(function(n){e.setUrl(t)}))})).catch((function(n){e.setUrl(t)})):r>=10?wx.reLaunch({url:"/pages/webview/index?url="+encodeURIComponent(t)}):e.setUrl(t)}))}},handlePostMessage:function(e){var n,t,i=(null!==(t=null===(n=null==e?void 0:e.detail)||void 0===n?void 0:n.data)&&void 0!==t?t:[]).slice().reverse().find((function(e){return!!(null==e?void 0:e.shareConfig)})),a=(null!=i?i:{}).shareConfig;if((null==a?void 0:a.title)&&(null==a?void 0:a.link)&&(null==a?void 0:a.imgUrl)){var r=a.title,o=a.link,l=a.imgUrl;this.setData({shareConfig:{title:r,path:"/sub-package-independent/pages/webview/index?url="+encodeURIComponent(o),imageUrl:l}})}},onShareAppMessage:function(){var e;return this.data.shareConfig.path?{title:this.data.shareConfig.title,path:this.data.shareConfig.path,imageUrl:this.data.shareConfig.imageUrl}:{path:"/sub-package-independent/pages/webview/index?url="+encodeURIComponent(null!==(e=this.data.url)&&void 0!==e?e:"")}},setUrl:function(e){this.setData({url:e})}})}},function(e){e.O(0,[9986,2993],(function(){return"89kl",e(e.s="89kl")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/webview/index.js'});require("pages/webview/index.js");