$gwx19_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_5 || [];
function gz$gwx19_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_5=true;
var x=['./modules/travelmap/pages/edittag/edittag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/travelmap/pages/edittag/edittag.wxml'] = [$gwx19_XC_5, './modules/travelmap/pages/edittag/edittag.wxml'];else __wxAppCode__['modules/travelmap/pages/edittag/edittag.wxml'] = $gwx19_XC_5( './modules/travelmap/pages/edittag/edittag.wxml' );
	;__wxRoute = "modules/travelmap/pages/edittag/edittag";__wxRouteBegin = true;__wxAppCurrentFile__="modules/travelmap/pages/edittag/edittag.js";define("modules/travelmap/pages/edittag/edittag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=t(require("../../logic/TravelAPI"));function t(e){return e&&e.__esModule?e:{default:e}}var n=t(require("../../logic/TravelVendor")).default.logger;Page({data:{content:"",maxLength:6,contentChanged:!1},oriContent:"",onLoad:function(e){var t=e.content;t&&(this.oriContent=decodeURIComponent(t),this.setData({content:this.oriContent}))},input:function(e){var t=e.detail,n=t.value;if(229!==t.keyCode){var a=n!==this.oriContent;this.setData({content:n,contentChanged:a})}},save:function(){var t=this;if(this.checkCanUpdate()){if(/[^a-zA-Z0-9\u4E00-\u9FA5]/g.test(this.data.content))this.showModal("自定义状态仅支持输入中英文和数字哦");else{wx.showLoading({title:"保存中...",mask:!0});var a=encodeURIComponent(this.data.content);e.default.updateUserTag(-1,a).then((function(){wx.hideLoading(),wx.showToast({title:"保存成功",mask:!0,image:"/modules/travelmap/images/success.png"}),setTimeout(wx.navigateBack,1500),t.setUpdateTime()})).catch((function(a){wx.hideLoading();var o=a&&a.resData||{},i=e.default.getTravelErrMsgMap()[o.err]||"保存失败";t.showModal(i,(function(){87014!==o.err&&wx.navigateBack()})),n.error({err:a,errName:"发布集结用户状态失败"})}))}}else this.showModal("非常抱歉，操作过于频繁，请稍后再试！")},getUpdateTime:function(){return wx.getStorageSync("updateTravelUserTagTime")||0},setUpdateTime:function(){wx.setStorageSync("updateTravelUserTagTime",Date.now())},checkCanUpdate:function(){var e=this.getUpdateTime();return Date.now()-e>3e4},showModal:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.showModal({content:e,success:t,title:"提示",showCancel:!1,confirmColor:"#1569f3"})},tmsAutoReport:!0,tmsReportEvents:[{name:"input",type:"bind:input"},{name:"save",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/travelmap/pages/edittag/edittag.js'});require("modules/travelmap/pages/edittag/edittag.js");