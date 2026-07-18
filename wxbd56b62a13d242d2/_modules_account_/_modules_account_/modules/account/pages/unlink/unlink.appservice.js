$gwx0_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_20 || [];
function gz$gwx0_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'pending']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_20=true;
var x=['./modules/account/pages/unlink/unlink.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_20_1()
var hKD=_v()
_(r,hKD)
if(_oz(z,0,e,s,gg)){hKD.wxVkey=1
}
hKD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/unlink/unlink.wxml'] = [$gwx0_XC_20, './modules/account/pages/unlink/unlink.wxml'];else __wxAppCode__['modules/account/pages/unlink/unlink.wxml'] = $gwx0_XC_20( './modules/account/pages/unlink/unlink.wxml' );
	;__wxRoute = "modules/account/pages/unlink/unlink";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/unlink/unlink.js";define("modules/account/pages/unlink/unlink.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("../../logic/Controller"));function a(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0}).tms.getLogManager(),i=n.default.hidePhoneCenter;Page({data:{title:"",displayPhone:"",pending:!0,linked:!1},wecarId:"",pageSrc:"",onloadOptions:{},logProm:null,onLoad:function(e){var t=e.wecarId,a=void 0===t?"":t,o=e.from;this.onloadOptions=e,"templateMsg"===o&&n.default.report(n.default.ClickTmplMsgReporter.actionEvents.rmLinkAccount,a,n.default.ClickTmplMsgReporter.actionCategory)},onShow:function(){var e=this.onloadOptions,t=e.vPhone,n=e.vName;e.wecarId?this.refreshUnionPage():this.setData({displayPhone:t,title:n,linked:!0,pending:!1})},refreshUnionPage:function(){var e=this,t=this.onloadOptions,a=t.wecarId,i=t.from;wx.showNavigationBarLoading(),this.setData({pending:!0});var r=n.default.getCachedLinkAccount();r&&r.wecarId===a&&r.isLinked&&(this.updateUnion(r),this.setData({linked:!0,pending:!1})),n.default.getLinkedCarAccount(a).then((function(t){wx.hideNavigationBarLoading();var n=null==t?void 0:t.isLinked;e.setData({linked:n,pending:!1}),n?e.updateUnion(t):"setting"===i&&wx.redirectTo({url:"/modules/account/pages/link/link?from=".concat("setting")})})).catch((function(e){wx.showToast({title:"同步数据失败",icon:"none"}),o.error(e)}))},updateUnion:function(e){if(e){var t=(null==e?void 0:e.vUserInfo)||{},n=t.brandName,a=void 0===n?"":n,o=t.modelName,r=void 0===o?"":o,c=t.vPhone,s=void 0===c?"":c,d="".concat(a).concat(r),l=s?i(s):"";this.setData({displayPhone:l,title:d})}},unbind:function(){var a,o=this.data.title,i=this.onloadOptions,r=i.wecarId,c=i.vName,s=i.from;wx.showModal({title:"提示",content:"解除账号关联后，你将无法使用".concat(o,"专享服务，确定要解除账号关联吗？"),confirmText:"确定",success:(a=t(e.default.mark((function t(a){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.confirm){e.next=20;break}if(wx.showLoading({title:"解除关联中",mask:!0}),e.prev=3,!r){e.next=9;break}return e.next=7,n.default.unlinkAccount(r,void 0);case 7:e.next=11;break;case 9:return e.next=11,n.default.unlinkAcct(c);case 11:return wx.showToast({title:"解除关联成功"}),e.next=14,new Promise((function(e){return setTimeout(e,1500)}));case 14:"setting"===s||"acctInfo"===s?wx.navigateBack():wx.redirectTo({url:"/modules/car/index/index"}),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(3),wx.showToast({title:"解除关联失败",icon:"none"});case 20:case"end":return e.stop()}}),t,null,[[3,17]])}))),function(e){return a.apply(this,arguments)})})},goHome:function(){wx.redirectTo({url:"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"unbind",type:"bind:tap"},{name:"goHome",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/unlink/unlink.js'});require("modules/account/pages/unlink/unlink.js");