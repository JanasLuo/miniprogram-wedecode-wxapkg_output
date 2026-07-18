$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pageNotFound']])
Z([[7],[3,'sceneIdInvalid']])
Z([3,'error-wrap'])
Z([[2,'==='],[[7],[3,'errCode']],[1,35]])
Z([[7],[3,'showRestartMachineTip']])
Z([[7],[3,'showOpenSinanBtn']])
Z([[7],[3,'licenseInvalid']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./launch/launch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){oB.wxVkey=2
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
else if(_oz(z,5,e,s,gg)){oB.wxVkey=3
}
else if(_oz(z,6,e,s,gg)){oB.wxVkey=4
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['launch/launch.wxml'] = [$gwx5_XC_0, './launch/launch.wxml'];else __wxAppCode__['launch/launch.wxml'] = $gwx5_XC_0( './launch/launch.wxml' );
	;__wxRoute = "launch/launch";__wxRouteBegin = true;__wxAppCurrentFile__="launch/launch.js";define("launch/launch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../@babel/runtime/regenerator")),t=require("../@babel/runtime/helpers/asyncToGenerator"),n=require("../@babel/runtime/helpers/objectSpread2"),a=i(require("./logic/Presenter")),r=i(require("./logic/Controller")),o=i(require("@tmsfe/tms-core")),u=i(require("@tmsfe/tms-runtime"));function i(e){return e&&e.__esModule?e:{default:e}}Page(n(n({},a.default.getPageDataNeedRender()),{},{onLoad:function(e){wx.showLoading({title:"加载中",icon:"none"}),a.default.Platform.setNavigationBarTitle(a.default.getPageTitle()),r.default.onLoad(e),this.setData({deleteWay:a.default.checkPlatform()})},onShow:function(){var n=this;r.default.onShow().catch(function(){var o=t(e.default.mark((function t(o){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.hideLoading(),e.t0=n,e.next=4,a.default.getPageNotFoundData(o);case 4:e.t1=e.sent,e.t0.setData.call(e.t0,e.t1),r.default.reportPageNotFound(),r.default.log("[路由页解析参数失败]",o);case 8:case"end":return e.stop()}}),t)})));return function(e){return o.apply(this,arguments)}}())},onUnload:function(){wx.hideLoading(),a.default.resetData()},reLaunch:function(){r.default.reportBtnClick(0),r.default.reLaunch()},goBack:function(){r.default.goBack(),r.default.reportBtnClick(1)},feedback:function(){r.default.reportBtnClick(2)},openSinanMpBtn:function(){var e=this.data.openUrl;wx.openEmbeddedMiniProgram({appId:"wx65cc950f42e8fff1",path:e})},scanCode:function(){u.default.login().then((function(e){var t="test"===o.default.getEnvInfo().appEnv?"userInfoTest":"userInfoFormal";o.default.setAuthInfo(e),wx.setStorageSync(t,e),wx.scanCode({success:function(e){return wx.reLaunch({url:"/".concat(e.path)})}})}))},goHome:function(){wx.redirectTo({url:"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"reLaunch",type:"bind:tap"},{name:"goBack",type:"bind:tap"},{name:"feedback",type:"bind:tap"},{name:"scanCode",type:"catch:tap"},{name:"openSinanMpBtn",type:"bind:tap"},{name:"goHome",type:"bind:tap"}]}));
},{isPage:true,isComponent:true,currentFile:'launch/launch.js'});require("launch/launch.js");