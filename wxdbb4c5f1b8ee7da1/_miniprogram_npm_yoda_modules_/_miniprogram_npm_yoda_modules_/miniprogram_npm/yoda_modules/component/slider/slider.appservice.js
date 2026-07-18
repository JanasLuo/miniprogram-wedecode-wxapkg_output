$gwx54_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_2 || [];
function gz$gwx54_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'pageData']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_2=true;
var x=['./miniprogram_npm/yoda_modules/component/slider/slider.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_2_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['miniprogram_npm/yoda_modules/component/slider/slider.wxml'] = [$gwx54_XC_2, './miniprogram_npm/yoda_modules/component/slider/slider.wxml'];else __wxAppCode__['miniprogram_npm/yoda_modules/component/slider/slider.wxml'] = $gwx54_XC_2( './miniprogram_npm/yoda_modules/component/slider/slider.wxml' );
	;__wxRoute = "miniprogram_npm/yoda_modules/component/slider/slider";__wxRouteBegin = true;__wxAppCurrentFile__="miniprogram_npm/yoda_modules/component/slider/slider.js";define("miniprogram_npm/yoda_modules/component/slider/slider.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("./sliderSDK")),i=require("./../../utils/union"),a=new(e(require("./../../utils/api")).default);Component({properties:{title:{type:String,value:"滑块验证"},imgTitle:{type:String,value:"请输入图片中的内容"},imgButton:{type:String,value:"验证"}},props:{title:"滑块验证",imgTitle:"请输入图片中的内容",imgButton:"验证",onSliderevent:function(e){console.log(e)}},data:{isShow:"none",isShowHelp:"none"},methods:{showSlider:function(e){var t=this,a=e.requestCode,s=e.appletsfp,n=e.isPage,o=e.helpUrl;i.fenvp.e();var d=getApp().globalData.yoda_component_data;this.initData({requestCode:a,appletsfp:s,data:d,isPage:n,helpUrl:o}),getApp().$yodaSliderPage=this,wx.mtShare&&wx.getRiskControlFingerprint({success:function(e){var i=e.fingerprint;t.setData({fp:i})}});var r=wx.createAnimation({transformOrigin:"50% 50%",duration:500,timingFunction:"ease",delay:0});this.animation=r},initData:function(e){var i=e.requestCode,a=e.appletsfp,s=e.data,n=e.isPage,o=e.helpUrl,d=new t.default({requestCode:i,pageData:{data:s},appletsfp:a});this.setData({sdk:d,isPage:n,helpUrl:o,moveWidth:0,codeImage:"",requestCode:i,sliderCode:"",isShow:"block",validStep:"slider",slideStatusClass:"",animationData:{},appletsfp:a,pageData:{data:s}})},sliderTouchStart:function(e){this.data.sdk.sliderTouchStart(e)},sliderTouchMove:function(e){var t=this.data.sdk.sliderTouchMove(e),i=t.deltaX,a="";t.isDone&&(a="slider-boxLoading"),this.setData({moveWidth:i,slideStatusClass:a})},sliderTouchEnd:function(){var e=this.data,t=e.sdk,a=e.requestCode,s=t.isDone;if(t.sliderTouchEnd(),s){wx.showLoading({title:"验证中...",content:"验证中..."});var n=i.common.encrypt(i.fenvp.c(),a);this.setData({fc:n,slideStatusClass:"slider-boxLoading"}),t.slidEnd()}else this.setData({moveWidth:0})},sliderClose:function(){this.setData({isShow:"none"}),this.triggerEvent?this.triggerEvent("sliderevent",{status:0,code:"10204",msg:"主动关闭验证"},{bubbles:!0,composed:!0}):this.props.onSliderevent({status:0,code:"10204",msg:"主动关闭验证"})},sliderHelp:function(){var e=this.data,t=e.requestCode,i=e.helpUrl,a="../../modules/index/public?type=help&requestCode="+t;i&&(a=i+"?type=help&requestCode="+t),wx.navigateTo({url:a})},sliderValideCode:function(){var e=this.data,a=e.sliderCode,s=e.pageData,n=e.fp,o=e.appletsfp,d=e.sdk.requestCode,r=i.common.encrypt(i.fenvp.c(),d);t.default.verifyCode({captchacode:a,action:s.data.action,id:1,requestCode:d,fingerprint:n,appletsfp:o,listIndex:s.data.listIndex,d:r,timesTamp:s.data.timestamp})},sliderValideCodeInput:function(e){this.setData({sliderCode:e.detail.value})},bindSliderInputFocus:function(){this.animation.top(200).step();var e=this.animation.export();this.setData({animationData:e})},bingSliderInputBlur:function(e){this.animation.top(300).step();var t=this.animation.export();this.setData({animationData:t,sliderCode:e.detail.value})},changeVerify:function(){a.changeVerify({})}}})}();
},{isPage:false,isComponent:true,currentFile:'miniprogram_npm/yoda_modules/component/slider/slider.js'});require("miniprogram_npm/yoda_modules/component/slider/slider.js");