$gwx11_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_9 || [];
function gz$gwx11_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_9=true;
var x=['./pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'] = [$gwx11_XC_9, './pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'];else __wxAppCode__['pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'] = $gwx11_XC_9( './pages/video_channel/index/components/help-error-cases/help-error-cases.wxml' );
	;__wxRoute = "pages/video_channel/index/components/help-error-cases/help-error-cases";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/help-error-cases/help-error-cases.js";define("pages/video_channel/index/components/help-error-cases/help-error-cases.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=require("../../../../../common/utils"),i=require("../../../common/log");new e.JDComponent({properties:{errorInfo:{type:Object,value:{type:0,nickName:"",headPicUrl:"https://img13.360buyimg.com/imagetools/jfs/t1/170882/20/21784/18285/6161017cE3ddee896/d788d14f9c2d29ee.png",icon:"",tipText:"",btnText:""}},liveInfo:{type:Object,value:{feedId:"",nonceId:"",videoId:"",isLiveClose:!0}},activityId:{type:String,value:""}},data:{},created:function(){this.triggerEventFun=(0,t.debounce)(this.triggerEventFun,200)},methods:{triggerEventFun:function(e,t,i){this.triggerEvent(e,t,i)},showToast:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},getReportParmas:function(e,t){var i=(this.data.liveInfo||{}).videoId,o=void 0===i?"":i,n=(this.data||{}).activityId,s=void 0===n?"":n,a={contentid:o||"",activityid:s||""};return e&&(a.source=e),t&&(a.type=t),a},clickReport:function(e,t,o,n){var s={eid:e,eparam:this.getReportParmas(t,n),pageId:"W_jdgwxcx_video"};o&&(s.event=o),i.ZwReport.click(s)},exposureReport:function(e,t){var o=this.getReportParmas(t);i.ZwReport.exposure({eid:e,eparam:o,pageId:"W_jdgwxcx_video"})},openLiveChannel:function(e){var t=this;try{var i=(this.data||{}).liveInfo,o=(void 0===i?{}:i)||{},n=o.nonceId,s=void 0===n?"":n,a=o.feedId,r=void 0===a?"":a,d=o.videoId,c=void 0===d?"":d;wx.openChannelsLive?s&&r&&c?(wx.openChannelsLive({feedId:r,nonceId:s,finderUserName:c,success:function(){t.clickReport("W_jdgwxcx_videofans_liveAllow",4)},fail:function(e){t.clickReport("W_jdgwxcx_videofans_liveCancel",4)}}),this.exposureReport("W_jdgwxcx_videofans_liveExpo",4)):this.showToast("跳转失败，参数异常请稍后重试~"):this.showToast("跳转失败，请升级微信最新版本后重试~~")}catch(e){this.showToast("跳转失败，请升级微信最新版本后重试！~")}},onBtnTap:function(e){var t=this.data.errorInfo,i=t.type,o=void 0===i?0:i,n=t.expoType,s=void 0===n?0:n;this.clickReport("W_jdgwxcx_videofans_GuestAssistance",null,e,s),2==o?this.openLiveChannel(e):this.triggerEventFun("onassisttap",{status:o,type:"bubblePush"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/help-error-cases/help-error-cases.js'});require("pages/video_channel/index/components/help-error-cases/help-error-cases.js");