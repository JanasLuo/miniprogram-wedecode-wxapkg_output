$gwx18_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_39 || [];
function gz$gwx18_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_39=true;
var x=['./pages/my_pages/silverSetting/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_39_1()
var c6Q=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,c6Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/silverSetting/index.wxml'] = [$gwx18_XC_39, './pages/my_pages/silverSetting/index.wxml'];else __wxAppCode__['pages/my_pages/silverSetting/index.wxml'] = $gwx18_XC_39( './pages/my_pages/silverSetting/index.wxml' );
	;__wxRoute = "pages/my_pages/silverSetting/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/silverSetting/index.js";define("pages/my_pages/silverSetting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page"),o=require("./model"),t=require("../../../common/silverHairedTools"),a=require("./reportManager");new e.JDPage({data:{openstatus:!1,navBarData:{pageKey:"my",isShowCapsule:!0,title:"模式切换"},silverInfo:{}},onLoad:function(e){},onShow:function(){var e=getApp().silverHairInfo;e&&"1"==e.oldVersion&&this.setData({openstatus:!0}),(0,a.reportExposure)({eid:"W_jdgwxcx_MyJD_accountSet_silver",eparam:e&&"1"==e.oldVersion?"1":"2",pageId:"W_jdgwxcx_MyJD_accountSet_page"})},onUnload:function(){},getNavInfo:function(e){var o=e.detail,t=o.isSupportNav,a=o.navHeight;console.log("get nav info======>",e.detail),this.setData({navHeight:a,isSupportNav:t})},onTap:function(){var e=this,n=this.data.openstatus?"0":"1";(0,a.reportClick)({eid:"W_jdgwxcx_MyJD_accountSet_silver_click",eparam:"1"==n?"1":"2",pageId:"W_jdgwxcx_MyJD_accountSet_page"});var i=getApp().appType,r=getApp().systemInfo.platform;if("qq"!=i&&"windows"!=r&&"mac"!=r)try{var s=wx.getAppBaseInfo();console.log("get base info====>",s);var p={actionType:n};(0,o.updateSilverInfo)(p).then(function(o){console.log("get update result====>",o.body);var a=o.body;if(a&&"0"==a.code){var n={oldVersion:a.oldVersion,crowdIdentificationSigns:a.crowdIdentificationSigns,openType:a.openType,experimentInfo:{}};(0,t.updateSilverHairInfo)(n),e.setData({openstatus:!e.data.openstatus},function(){var o="已开启长辈版";e.data.openstatus||(o="已切换为标准版"),wx.showToast({title:o,icon:"none",duration:1e3}),e.$setTimeout(function(){e.$goto("/pages/index/index","switchTab")},1500)})}}).catch(function(e){console.error("get error====>",e)})}catch(e){wx.showToast({title:"当前微信版本不支持长辈版，请升级~",icon:"none",duration:2e3})}else wx.showToast({title:"当前功能仅支持手机端微信使用~",icon:"none",duration:2e3})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/silverSetting/index.js'});require("pages/my_pages/silverSetting/index.js");