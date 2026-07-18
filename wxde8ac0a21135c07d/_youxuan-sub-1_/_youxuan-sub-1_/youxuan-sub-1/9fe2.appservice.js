$gwx44_XC_111=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_111 || [];
function gz$gwx44_XC_111_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_111_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_111_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_111_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_111_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_111_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_111=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_111=true;
var x=['./youxuan-sub-1/9fe2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_111_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_111";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_111();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-1/9fe2.wxml'] = [$gwx44_XC_111, './youxuan-sub-1/9fe2.wxml'];else __wxAppCode__['youxuan-sub-1/9fe2.wxml'] = $gwx44_XC_111( './youxuan-sub-1/9fe2.wxml' );
	;__wxRoute = "youxuan-sub-1/9fe2";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-1/9fe2.js";define("youxuan-sub-1/9fe2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,a=e().yx_req("./1838.js"),i=require("./24f9.js"),s=e().yx_req("./69aa.js"),o=a(e().yx_req("./2514.js")),n=e().yx_req("./76a9.js"),r=(e().yx_req("./b8a1.js")(t),e());(0,i.defineComponent)({properties:{hook:{type:Boolean,value:!1,observer:function(e){e?this.openPageContainer():this.closePageContainer()}}},data:{show:!1},lifetimes:{attached:function(){this.data.hook&&this.openPageContainer()},detached:function(){this.temClosePageContainerBindThis&&o.default.off(s.Use_Page_Container,this.temClosePageContainerBindThis),this.data.show&&this.closePageContainer()}},pageLifetimes:{show:function(){this.temClosePageContainerBindThis&&o.default.off(s.Use_Page_Container,this.temClosePageContainerBindThis),this.scrollTop&&this.data.hook&&this.tempPass&&(n.pageScrollTo({scrollTop:this.scrollTop,duration:0}),this.scrollTop=0),this.tempPass=!1,this.pageHide&&(this.data.hook?this.openPageContainer():this.closePageContainer()),this.pageHide=!1},hide:function(){var e=this;if(this.pageHide=!0,this.data.show){var t=n.createSelectorQuery();t.selectViewport().scrollOffset(),t.exec((function(t){e.scrollTop=t[0].scrollTop})),this.temClosePageContainerBindThis=this.temClosePageContainer.bind(this),o.default.on(s.Use_Page_Container,this.temClosePageContainerBindThis)}}},methods:{onBeforeLeave:function(){!this.data.show||this.pageHide||this.tempPass||this.triggerEvent("beforeLeave")},temClosePageContainer:function(e){this.data.show&&(this.tempPass=!0,this.closePageContainer((function(){e&&"function"==typeof e&&setTimeout(e,100)})))},openPageContainer:function(){var e=this;this.data.show||(r.usePageContainerNum?o.default.emit(s.Use_Page_Container,(function(){e.data.show||(e.setData({show:!0}),r.usePageContainerNum?r.usePageContainerNum++:r.usePageContainerNum=1)})):(this.setData({show:!0}),r.usePageContainerNum?r.usePageContainerNum++:r.usePageContainerNum=1))},closePageContainer:function(e){void 0===e&&(e=function(){}),this.data.show&&(r.usePageContainerNum?r.usePageContainerNum=Math.max(r.usePageContainerNum-1,0):r.usePageContainerNum=0,this.setData({show:!1},e))}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-1/9fe2.js'});require("youxuan-sub-1/9fe2.js");