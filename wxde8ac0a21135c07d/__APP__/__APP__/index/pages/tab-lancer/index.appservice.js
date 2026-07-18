$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'page-root'])
Z([3,'lancer-tab'])
Z([[7],[3,'scene']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./index/pages/tab-lancer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var cNN=_mz(z,'view',['capture-bind:touchstart',0,'id',1],[],e,s,gg)
var hON=_mz(z,'lancer',['class',2,'scene',1],[],e,s,gg)
_(cNN,hON)
_(r,cNN)
var oPN=_n('mp-tabbar')
_(r,oPN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/tab-lancer/index.wxml'] = [$gwx_XC_42, './index/pages/tab-lancer/index.wxml'];else __wxAppCode__['index/pages/tab-lancer/index.wxml'] = $gwx_XC_42( './index/pages/tab-lancer/index.wxml' );
	;__wxRoute = "index/pages/tab-lancer/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/tab-lancer/index.js";define("index/pages/tab-lancer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,n=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../lancer/sdk/constants.js")),a=require("../../../utils/performance.js"),r=t(require("../../../utils/pt-report.js")),i=require("../../../utils/tablistManager.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,c="/index/pages/tab-lancer/index";s({data:{scene:"",show:!1,navigationBarHeight:0},onLoad:function(){var e=this;this.initPage(),this.initPageListener=this.initPage.bind(this,!0),this.fmpListener=function(){e.metricsFMP&&!e.metricsReport&&(e.metricsReport=!0,e.metricsFMP({}))},getApp().event.on("SPECIAL_GROUP_RENDER",this.fmpListener),a.lancerPerformance.setOnLoadTag()},onShow:function(){getApp().event.on("updateTabBar",this.initPageListener),this.lxPVReport(),a.lancerPerformance.setOnShowTag()},onReady:function(){e=this.selectComponent(".lancer-tab"),a.lancerPerformance.setOnReadyTag()},initPage:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],n=(0,i.getTabbarParamsByKey)(c),a=n||{},r=a.scene;console.log("queryParam===>>>>>>",n),r?this.setData({scene:r,show:!0},(function(){t&&e.lxPVReport()})):t&&o.switchTab({url:"/index/pages/mt/mt"})},lxPVReport:function(){(e=this.selectComponent(".lancer-tab"))&&e.lancerPage&&e.lancerPage.lxReport&&e.lancerPage.lxReport({type:"PV",bid:null,valLab:{}})},onHide:function(){e&&(e.lxReport("PD"),e.reportAll()),getApp().event.off("updateTabBar",this.initPageListener),r.pageHideReduce(),a.lancerPerformance.cancelFmp()},onUnload:function(){e&&(e.lxReport("PD"),e.reportAll()),r.pageHideReduce(),getApp().event.off("updateTabBar",this.initPageListener),getApp().event.off("SPECIAL_GROUP_RENDER",this.fmpListener),a.lancerPerformance.cancelFmp()},onPageScroll:function(t){var a=t.scrollTop;e&&e.lancerPage&&e.lancerPage.event.emit(n.default.PAGE_SCROLL,a)},onReachBottom:function(){e&&e.lancerPage&&e.lancerPage.event.emit(n.default.PAGE_REACH_BOTTOM)},onPullDownRefresh:function(){o.stopPullDownRefresh(),a.lancerPerformance.cancelFmp()},onShareAppMessage:function(t){try{var n={button_name:"button"===(t||{}).from?"自定义分享":"点击更多"};return e.lancerPage.lxReport({type:"MC",bid:"b_20kjpozd",valLab:n,tag:!0,ctx:this}),e&&e.lancerPage?e.lancerPage.shareInfo:{}}catch(e){return{}}}});
},{isPage:true,isComponent:true,currentFile:'index/pages/tab-lancer/index.js'});require("index/pages/tab-lancer/index.js");