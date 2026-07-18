$gwx44_XC_166=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_166 || [];
function gz$gwx44_XC_166_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_166_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_166_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_166_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_166_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_166_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_166=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_166=true;
var x=['./youxuan-sub-1/eb16.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_166_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_166";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_166();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-1/eb16.wxml'] = [$gwx44_XC_166, './youxuan-sub-1/eb16.wxml'];else __wxAppCode__['youxuan-sub-1/eb16.wxml'] = $gwx44_XC_166( './youxuan-sub-1/eb16.wxml' );
	;__wxRoute = "youxuan-sub-1/eb16";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-1/eb16.js";define("youxuan-sub-1/eb16.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,o=e().yx_req("./1838.js"),i=require("./24f9.js"),n=e().yx_req("./69aa.js"),a=o(e().yx_req("./2514.js")),s=o(require("./d05a.js")),r=e().yx_req("./3570.js"),h=e().yx_req("./2ed2.js"),u=e().yx_req("./76a9.js"),p=(e().yx_req("./b8a1.js")(t),e());(0,i.defineComponent)({properties:{hook:{type:Boolean,value:!1,observer:function(e){e?this.setPageHook():this.delPageHook()}}},data:{show:!1},lifetimes:{attached:function(){s.default.apply(this),this.data.hook&&this.setPageHook(),this.onPopupStackChangeBindThis=(0,r.debounce)(this.onPopupStackChange.bind(this),0),this.disableHookLeaveBindThis=(0,r.debounce)(this.disableHookLeave.bind(this),0),this.enableHookLeaveBindThis=(0,r.debounce)(this.enableHookLeave.bind(this),0),e().$event.on("POPUP_STACK_CHANGE",this.onPopupStackChangeBindThis),e().$event.on("routerApiBeforeEvent",this.disableHookLeaveBindThis),e().$event.on("routerApiCompleteEvent",this.enableHookLeaveBindThis)},detached:function(){this.temClosePageContainerBindThis&&a.default.off(n.Use_Page_Container,this.temClosePageContainerBindThis),p.usingPageContainer===this.currentPage&&(p.usingPageContainer=null),this.closePageContainer(),e().$event.off("POPUP_STACK_CHANGE",this.onPopupStackChangeBindThis),e().$event.off("routerApiBeforeEvent",this.disableHookLeaveBindThis),e().$event.off("routerApiCompleteEvent",this.enableHookLeaveBindThis)}},pageLifetimes:{show:function(){this.temClosePageContainerBindThis&&a.default.off(n.Use_Page_Container,this.temClosePageContainerBindThis),this.scrollTop&&this.getHookLeaveSwitch()&&this.tempPass&&(u.pageScrollTo({scrollTop:this.scrollTop,duration:0}),this.scrollTop=0),this.tempPass&&(this.tempPass=!1,this.openPageContainer("tempPass")),this.pageHide&&(this.pageHide=!1,this.getHookLeaveSwitch()?this.openPageContainer():this.closePageContainer())},hide:function(){var e=this;if(this.pageHide=!0,this.data.show){var t=u.createSelectorQuery();t.selectViewport().scrollOffset(),t.exec((function(t){e.scrollTop=t[0].scrollTop})),this.temClosePageContainerBindThis=this.temClosePageContainer.bind(this),a.default.on(n.Use_Page_Container,this.temClosePageContainerBindThis)}}},methods:{setPageHook:function(){var e,t,o;h.log.info("setPageHook",null==this||null==(e=this.currentPage)?void 0:e.route),null!=(t=this.currentPage)&&t.popupStack&&"page"!==(null==(o=this.currentPage.popupStack[0])?void 0:o.type)&&this.currentPage.popupStack.unshift({type:"page",needHookLeave:!0})},delPageHook:function(){var e,t,o;h.log.info("delPageHook",null==this||null==(e=this.currentPage)?void 0:e.route),null!=(t=this.currentPage)&&t.popupStack&&"page"===(null==(o=this.currentPage.popupStack[0])?void 0:o.type)&&this.currentPage.popupStack.shift()},getHookLeaveSwitch:function(){var e;return(null==(e=this.currentPage)?void 0:e.popupStack)&&this.currentPage.popupStack.filter((function(e){return e.needHookLeave})).length&&!this.hookLeaveDisable},onBeforeLeave:function(){if(this.data.show&&!this.pageHide&&!this.tempPass&&(p.usingPageContainer===this.currentPage&&(p.usingPageContainer=null),this.setData({show:!1}),h.log.info("onBeforeLeave: show false"),this.getHookLeaveSwitch())){for(var e=this.currentPage.popupStack.pop();!e.needHookLeave&&this.currentPage.popupStack.length;)"comp"===e.type&&e.ins._beforeLeave(),e=this.currentPage.popupStack.pop();"page"===e.type&&e.needHookLeave?this.triggerEvent("beforeLeave"):"comp"===e.type&&e.ins._beforeLeave()}},temClosePageContainer:function(e){this.data.show&&(this.tempPass=!0,this.closePageContainer((function(){e&&"function"==typeof e&&setTimeout(e,100)}),"tempPass"))},openPageContainer:function(e){var t=this;this.data.show||this.pageHide&&"tempPass"!==e||(h.log.info("openPageContainer: show true"),p.usingPageContainer&&p.usingPageContainer!==this.currentPage?a.default.emit(n.Use_Page_Container,(function(){t.setData({show:!0}),p.usingPageContainer=t.currentPage})):(this.setData({show:!0}),p.usingPageContainer=this.currentPage))},closePageContainer:function(e,t){void 0===e&&(e=function(){}),this.data.show&&(this.pageHide&&"tempPass"!==t||(p.usingPageContainer===this.currentPage&&(p.usingPageContainer=null),this.setData({show:!1},e),h.log.info("closePageContainer: show false")))},onPopupStackChange:function(e){e&&e.curPage!==this.currentPage||(this.getHookLeaveSwitch()?this.openPageContainer():this.closePageContainer())},disableHookLeave:function(){this.hookLeaveDisable=!0,this.closePageContainer(void 0,"tempPass")},enableHookLeave:function(){var e=this;setTimeout((function(){e.hookLeaveDisable=!1,e.getHookLeaveSwitch()&&e.openPageContainer()}),500)}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-1/eb16.js'});require("youxuan-sub-1/eb16.js");