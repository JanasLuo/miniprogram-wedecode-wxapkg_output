$gwx10_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_65 || [];
function gz$gwx10_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_65=true;
var x=['./tool-package/pages/live-room/components/comment-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_65_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/comment-box/index.wxml'] = [$gwx10_XC_65, './tool-package/pages/live-room/components/comment-box/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/comment-box/index.wxml'] = $gwx10_XC_65( './tool-package/pages/live-room/components/comment-box/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/comment-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/comment-box/index.js";define("tool-package/pages/live-room/components/comment-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t;(t=require("../../../../../service/user.js"))&&t.__esModule;var e="",i="";Component({properties:{},data:{renderShow:!1,contentShow:!1,focusStatusBottom:0,contentText:""},lifetimes:{detached:function(){e&&clearTimeout(e),i&&clearTimeout(i)}},methods:{showClick:function(){var t=this;e&&clearTimeout(e),e=setTimeout((function(){clearTimeout(e),t.setData({contentText:"",renderShow:!0},(function(){var e=setTimeout((function(){t.setData({contentShow:!0}),clearTimeout(e)}),100)}))}),300)},hideClick:function(t){var e=this;this.manualHideKeyboard(),this.setData({contentText:"",contentShow:!1},(function(){var t=setTimeout((function(){e.setData({renderShow:!1}),clearTimeout(t)}),200)}))},focusClick:function(t){if(i&&clearTimeout(i),t.detail&&t.detail.height){var e=t.detail.height;this.triggerEvent("call",e),this.setData({focusStatusBottom:e})}},blurClick:function(t){var e=this;i&&clearTimeout(i),i=setTimeout((function(){e.triggerEvent("call",0),e.setData({focusStatusBottom:0}),clearTimeout(i)}),1e3)},manualHideKeyboard:function(){this.triggerEvent("call",0),this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},submitClick:function(t){var e=t.detail.value.content;if(e.replace(/\s+/g,"").replace(/<\/?.+?>/g,"").replace(/[\r\n]/g,"")){var i={objectName:"RC:TxtMsg",content:e};this.triggerEvent("submit",i),this.hideClick()}else wx.showToast({icon:"none",title:"不能发送空消息"})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/comment-box/index.js'});require("tool-package/pages/live-room/components/comment-box/index.js");