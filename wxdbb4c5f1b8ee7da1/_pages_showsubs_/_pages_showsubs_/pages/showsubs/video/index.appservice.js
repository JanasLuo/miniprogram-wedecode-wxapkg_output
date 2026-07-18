$gwx14_XC_164=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_164 || [];
function gz$gwx14_XC_164_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_164_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_164_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_164_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_164_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_164_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_164=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_164=true;
var x=['./pages/showsubs/video/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_164_1()
var f3CC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
f3CC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_164";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_164();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/video/index.wxml'] = [$gwx14_XC_164, './pages/showsubs/video/index.wxml'];else __wxAppCode__['pages/showsubs/video/index.wxml'] = $gwx14_XC_164( './pages/showsubs/video/index.wxml' );
	;__wxRoute = "pages/showsubs/video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/video/index.js";define("pages/showsubs/video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var r=getApp();r.MoviePage({data:{videoInfo:{},id:null,vid:null},onLoad:function(r){var e=this;return function(r){return function(){var e=r.apply(this,arguments);return new Promise((function(r,n){return function t(o,a){try{var i=e[o](a),s=i.value}catch(r){return void n(r)}if(!i.done)return Promise.resolve(s).then((function(r){t("next",r)}),(function(r){t("throw",r)}));r(s)}("next")}))}}(regeneratorRuntime.mark((function n(){var t,o,a,i,s;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,require.async("../../show/detail/scripts/error").then((function(r){Object.assign(e,r)}));case 2:return t=r.id,o=r.vid,e.setData({options:r,isLoading:!0,id:t,vid:o}),wx.showLoading({title:"加载中"}),n.prev=5,n.next=8,e.getVideoInfo(t,o);case 8:n.next=16;break;case 10:n.prev=10,n.t0=n.catch(5),a="unknown",-1!==n.t0.message.indexOf("server")&&(a="server"),-1!==n.t0.message.indexOf("request:fail")&&(a="network"),e.setData({isErr:!0,errType:a});case 16:return n.prev=16,i=e,s=e.data.errType,e.setData({isLoading:!1},(function(){var r=void 0;"unknown"===s&&(r="loadUnknownError"),"server"===s&&(r="loadUnknownError"),"network"===s&&(r="loadNetworkError"),"noError"===s&&(r="noError"),wx.hideLoading(),i.errorHandler(r)})),n.finish(16);case 21:case"end":return n.stop()}}),n,e,[[5,10,16,21]])})))()},getVideoInfo:function(e,n){var t=this;return r.request().get("https://wx.maoyan.com/maoyansh/myshow/ajax/v2/performance/getWrapList").query({wrapType:1,projectId:e}).end().then((function(r){var e=r.body,o=e.code,a=e.data;if(200===o&&a){var i=a&&a.videoList&&a.videoList.filter((function(r){return r.id===Number(n)}));return t.setData({videoInfo:i[0],isErr:!1}),a}throw new Error("server error")})).catch((function(r){throw t.setData({isLoading:!1}),r}))},goToPreview:function(r){var e=r.currentTarget.dataset.url,n=this.data.photoList.map((function(r){return r.photoUrl}));wx.previewImage({current:e,urls:n})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/video/index.js'});require("pages/showsubs/video/index.js");