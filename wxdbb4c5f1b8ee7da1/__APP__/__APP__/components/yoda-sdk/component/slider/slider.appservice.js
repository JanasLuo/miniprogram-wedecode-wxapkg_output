$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./components/yoda-sdk/component/slider/slider.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var a0L=_v()
_(r,a0L)
if(_oz(z,0,e,s,gg)){a0L.wxVkey=1
}
a0L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/yoda-sdk/component/slider/slider.wxml'] = [$gwx_XC_26, './components/yoda-sdk/component/slider/slider.wxml'];else __wxAppCode__['components/yoda-sdk/component/slider/slider.wxml'] = $gwx_XC_26( './components/yoda-sdk/component/slider/slider.wxml' );
	;__wxRoute = "components/yoda-sdk/component/slider/slider";__wxRouteBegin = true;__wxAppCurrentFile__="components/yoda-sdk/component/slider/slider.js";define("components/yoda-sdk/component/slider/slider.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("./sliderSDK")),a=e(require("./sliderAPI")),i=require("../../modules/utils/config"),o=getApp();Component({externalClasses:["external-pop-slider"],properties:{title:{type:String,value:"验证"},imgTitle:{type:String,value:"请输入图片中的内容"},imgButton:{type:String,value:"验证"}},data:{isShow:!1},attached:function(){console.log("attached")},moved:function(){console.log("moved")},detached:function(){console.log("detached")},ready:function(){console.log("ready")},methods:{showSlider:function(e){var s=this,n=e.requestCode;i.rohr.i(i.rohrConfig.i),a.default.getPageData(n).then((function(e){var a=new t.default({requestCode:n,pageData:e});o.$loginPage=s,s.setData({sdk:a,moveWidth:0,codeImage:"",requestCode:n,sliderCode:"",isShow:!0,validStep:"slider",slideStatusClass:"",animationData:{},pageData:e})})).catch((function(e){s.triggerEvent("sliderEvent",{status:0,code:99999},{bubbles:!0,composed:!0})}));var d=wx.createAnimation({transformOrigin:"50% 50%",duration:500,timingFunction:"ease",delay:0});this.animation=d},sliderVerifySuccess:function(e){var t=getApp().$loginPage,a="";e&&(a=e.response_code);var i=t.data.requestCode;wx.showToast({title:"验证成功",complete:function(){t.setData({isShow:!1}),t.triggerEvent("sliderEvent",{status:1,requestCode:i,responseCode:a},{bubbles:!0,composed:!0})}})},sliderTouchStart:function(e){this.data.sdk.sliderTouchStart(e)},sliderTouchMove:function(e){var t=this.data.sdk.sliderTouchMove(e),a=t.deltaX,i="";t.isDone&&(i="slider-boxLoading"),this.setData({moveWidth:a,slideStatusClass:i})},sliderTouchEnd:function(e){var t=this.data.sdk;t.isDone?this.setData({slideStatusClass:"slider-boxLoading"}):(t.sliderTouchEnd(e),this.setData({moveWidth:0}))},sliderClose:function(){this.setData({isShow:!1}),this.triggerEvent("sliderEvent",{status:0,code:33333},{bubbles:!0,composed:!0})},sliderValideCode:function(e){var t=this,i=this.data,o=i.sliderCode,s=i.pageData,n=i.sdk.requestCode;a.default.verfiyCode({captchacode:o,action:s.action,id:1,requestCode:n}).then((function(e){var a=e.status,i=e.error,o=e.data;1===a?t.sliderVerifySuccess(o):0===a&&121020===i.code?(wx.showToast({title:i.message,icon:"loading"}),t.sliderUpdataCaptch()):wx.showToast({title:i.message,icon:"none",duration:2e3,complete:function(){t.triggerEvent("sliderEvent",{status:0,code:i.code},{bubbles:!0,composed:!0})}})}),(function(e){t.triggerEvent("sliderEvent",{status:0,code:99999},{bubbles:!0,composed:!0})}))},sliderUpdataCaptch:function(){var e=this.data,t=e.pageData,a=e.sdk;this.setData({codeImage:i.YodaServer.getYodaServer().getServer()+"/v2/captcha?request_code="+a.requestCode+"&action="+t.action+"&captchaHash="+Number(new Date),sliderCode:""})},sliderValideCodeInput:function(e){var t=e.detail.value;this.setData({sliderCode:t})},bindSliderInputFocus:function(e){var t=this.data.animationData;this.animation.top(200).step(),t=this.animation.export(),this.setData({animationData:t})},bingSliderInputBlur:function(e){var t=this.data.animationData;this.animation.top(300).step(),t=this.animation.export(),this.setData({animationData:t})},onTapPage:function(e){i.rohr.t(e)},onTouchMovePage:function(e){i.rohr.m(e)}}})}();
},{isPage:false,isComponent:true,currentFile:'components/yoda-sdk/component/slider/slider.js'});require("components/yoda-sdk/component/slider/slider.js");