$gwx18_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_45 || [];
function gz$gwx18_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'wrap'])
Z([[7],[3,'btnTxt']])
Z([[2,'!'],[[7],[3,'noResult']]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_45=true;
var x=['./modules/trails/pages/unavailable/unavailable.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_45_1()
var o8M=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,2,e,s,gg)){f9M.wxVkey=1
var c0M=_v()
_(f9M,c0M)
if(_oz(z,3,e,s,gg)){c0M.wxVkey=1
}
c0M.wxXCkey=1
}
f9M.wxXCkey=1
_(r,o8M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/unavailable/unavailable.wxml'] = [$gwx18_XC_45, './modules/trails/pages/unavailable/unavailable.wxml'];else __wxAppCode__['modules/trails/pages/unavailable/unavailable.wxml'] = $gwx18_XC_45( './modules/trails/pages/unavailable/unavailable.wxml' );
	;__wxRoute = "modules/trails/pages/unavailable/unavailable";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/unavailable/unavailable.js";define("modules/trails/pages/unavailable/unavailable.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=i(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=i(require("../../TrailsModel"));function i(t){return t&&t.__esModule?t:{default:t}}var s=getApp({allowDefault:!0}).tms;Page({data:{title:"服务维护中...",iconType:"default",tips:"",noResult:!0},onLoad:function(t){var e=t.title,r=t.iconType,a=t.tips,n=t.btnTxt,i=t.wecarId;e&&this.setData({title:e}),r&&this.setData({iconType:r}),a&&this.setData({tips:a}),n&&i&&this.setData({btnTxt:n}),i&&(this.wecarId=i)},onShow:function(){this.data.btnTxt&&this.queryHistoryList()},viewHistory:function(){wx.navigateTo({url:"/modules/trails/pages/list/list?wecarId=".concat(this.wecarId)})},queryHistoryList:function(){var t=this;wx.showLoading();try{(new n.default).travelList({wecarId:this.wecarId}).then((function(e){e.content&&e.content.length>0&&t.setData({noResult:!1}),wx.hideLoading()}))}catch(t){wx.hideLoading()}},activationFun:function(){var t=this;return a(e.default.mark((function i(){return e.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return wx.showLoading({title:"加载中"}),i.prev=1,i.next=4,Promise.all([n.default.getlatestTrail(t.wecarId,0),t.getSetTrailCloudParams()]).then(function(){var n=a(e.default.mark((function a(n){var i,s,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:i=r(n,2),s=i[0].traceOn,o=i[1],wx.hideLoading(),t.setTrailCloudSwitch(s,o);case 3:case"end":return e.stop()}}),a)})));return function(t){return n.apply(this,arguments)}}());case 4:i.next=10;break;case 6:i.prev=6,i.t0=i.catch(1),wx.hideLoading(),wx.showToast({title:"加载失败",icon:"none"});case 10:case"end":return i.stop()}}),i,null,[[1,6]])})))()},setTrailCloudSwitch:function(r,i){var s=this;return a(e.default.mark((function a(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.setTrailSetting(t(t({},i),{},{wecarId:s.wecarId})).then((function(t){if(0===t.errorCode){var e="/modules/trails/pages/index/index?wecarId=".concat(s.wecarId);r||(e="/modules/trails/pages/guide/guide?showTrailBtn=true&wecarId=".concat(s.wecarId)),wx.redirectTo({url:e})}else wx.showToast({title:"加载失败",icon:"none"})}));case 2:case"end":return e.stop()}}),a)})))()},getSetTrailCloudParams:function(){var t=this;return a(e.default.mark((function r(){var a,n,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.getCarManager().getCarList();case 2:return a=e.sent,n=a.find((function(e){return e.wecarId===t.wecarId})),i=n.channel,e.abrupt("return",{channel:i,switchStat:2});case 6:case"end":return e.stop()}}),r)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"activationFun",type:"bind:tap"},{name:"viewHistory",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/unavailable/unavailable.js'});require("modules/trails/pages/unavailable/unavailable.js");