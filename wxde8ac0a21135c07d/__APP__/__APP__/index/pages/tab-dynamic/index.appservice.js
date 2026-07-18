$gwx_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_41 || [];
function gz$gwx_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_41=true;
var x=['./index/pages/tab-dynamic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_41_1()
var bIN=_v()
_(r,bIN)
if(_oz(z,0,e,s,gg)){bIN.wxVkey=1
}
var oJN=_v()
_(r,oJN)
if(_oz(z,1,e,s,gg)){oJN.wxVkey=1
var xKN=_n('mt-back')
_(oJN,xKN)
}
var oLN=_mz(z,'weak-network',['autoRetry',2,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,oLN)
bIN.wxXCkey=1
oJN.wxXCkey=1
oJN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/tab-dynamic/index.wxml'] = [$gwx_XC_41, './index/pages/tab-dynamic/index.wxml'];else __wxAppCode__['index/pages/tab-dynamic/index.wxml'] = $gwx_XC_41( './index/pages/tab-dynamic/index.wxml' );
	;__wxRoute = "index/pages/tab-dynamic/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/tab-dynamic/index.js";define("index/pages/tab-dynamic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r,a=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),o=a(require("../../../npm/@mtfe/mt-weapp-city/index.js")),u=require("../../../utils/tablistManager.js"),c=require("../../../utils/public-report.js"),p=require("../../../utils/util.js"),h=require("../../../utils/load-sub-package.js"),d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),l=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,m=require("../../../account/index.js"),f=require("../../../utils/lx.js"),b={onLoad:!0,onShow:!0,onHide:!0,onShareAppMessage:!0,parseConfig:!0},g=new p.Defer,x=function(){var a=new p.Defer;return(0,h.loadSubPackage)("promotion-h5").then((function(){var r=require("../../../promotion-h5/pages/h5/h5-common.js").getH5Base;e=r("index",{perf:s.perf,request:s.request,lx:f,accountSDK:m,citySDK:o}),g.resolve(),a.resolve("success")})).catch((function(){r(),a.resolve("error")})),a.promise};x(),l({f_onShowReload:null,onShowReloadRenderId:0,originQuery:"",forceLogin:!1,data:{canIUseWebView:!0},onLoad:function(){var a=this;return i(t().mark((function i(){var s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=(0,u.getTabbarParamsByKey)("/index/pages/tab-dynamic/index")){t.next=5;break}return c.h5Monitor.report("onLoadTab",c.STATE.FAIL,{type:"tab-dynamic"},"onLoadTab参数错误",!0),d.switchTab({url:"/index/pages/mt/mt"}),t.abrupt("return");case 5:if(r=function(){a.setData({isNetError:!0}),a.init=p.reLoadPage.bind(a,x)},e){t.next=9;break}return t.next=9,g.promise;case 9:a.setData(n({},e.data)),(0,p.filterCommonH5Params)(e,b,a),e.onLoad.call(a,s||{});case 12:case"end":return t.stop()}}),i)})))()},onShow:function(){var r=this;return i(t().mark((function a(){return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=3;break}return a.next=3,g.promise;case 3:e.onShow.call(r);case 4:case"end":return a.stop()}}),a)})))()},onHide:function(){var r=this;return i(t().mark((function a(){return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=3;break}return a.next=3,g.promise;case 3:e.onHide.call(r);case 4:case"end":return a.stop()}}),a)})))()},onShareAppMessage:function(){return this.shareParam=e.onShareAppMessage.call(this),this.shareParam.path||(this.shareParam.path="/promotion-h5/pages/h5/h5?".concat(this.originQuery)),this.shareParam},parseConfig:function(r){var a={},t=(0,u.getTabListData)(),n=JSON.stringify(t);return a.tabList=n,e.parseConfig.call(this,r,a)}});
},{isPage:true,isComponent:true,currentFile:'index/pages/tab-dynamic/index.js'});require("index/pages/tab-dynamic/index.js");