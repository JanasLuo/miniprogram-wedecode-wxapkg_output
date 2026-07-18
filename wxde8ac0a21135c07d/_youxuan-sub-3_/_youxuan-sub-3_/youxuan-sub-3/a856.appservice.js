$gwx40_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_86 || [];
function gz$gwx40_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'animationData']])
Z([3,'slider yoda_fixed_box'])
Z([[2,'==='],[[7],[3,'validStep']],[1,'slider']])
Z([[2,'==='],[[7],[3,'validStep']],[1,'code']])
Z([3,'sliderUpdataCaptch'])
Z([3,'img'])
Z([3,'scaleToFill'])
Z([[7],[3,'codeImage']])
Z([[2,'==='],[[6],[[7],[3,'pageData']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_86=true;
var x=['./youxuan-sub-3/a856.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_86_1()
var xABB=_mz(z,'view',['animation',0,'class',1],[],e,s,gg)
var oBBB=_v()
_(xABB,oBBB)
if(_oz(z,2,e,s,gg)){oBBB.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){oBBB.wxVkey=2
var cDBB=_mz(z,'image',['bindtap',4,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oBBB,cDBB)
}
var fCBB=_v()
_(xABB,fCBB)
if(_oz(z,8,e,s,gg)){fCBB.wxVkey=1
}
oBBB.wxXCkey=1
oBBB.wxXCkey=3
fCBB.wxXCkey=1
_(r,xABB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/a856.wxml'] = [$gwx40_XC_86, './youxuan-sub-3/a856.wxml'];else __wxAppCode__['youxuan-sub-3/a856.wxml'] = $gwx40_XC_86( './youxuan-sub-3/a856.wxml' );
	;__wxRoute = "youxuan-sub-3/a856";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-3/a856.js";define("youxuan-sub-3/a856.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,a=e().yx_req("./76a9.js"),i=e().yx_req("./b8a1.js")(t);function s(e){return e&&e.__esModule?e:{default:e}}var n=s(require("./8205.js")),o=require("./f9d2.js"),r=new(s(require("./650a.js")).default);i({properties:{title:{type:String,value:"滑块验证"},imgTitle:{type:String,value:"请输入图片中的内容"},imgButton:{type:String,value:"验证"}},props:{title:"滑块验证",imgTitle:"请输入图片中的内容",imgButton:"验证",onSliderevent:function(e){}},data:{isShow:"none",isShowHelp:"none"},methods:{showSlider:function(t){var i=this,s=t.requestCode,n=t.appletsfp,r=t.isPage,d=t.helpUrl;o.fenvp.e();var l=e().globalData.yoda_component_data;this.initData({requestCode:s,appletsfp:n,data:l,isPage:r,helpUrl:d}),e().$yodaSliderPage=this,a.mtShare&&a.getRiskControlFingerprint({success:function(e){var t=e.fingerprint;i.setData({fp:t})}});var p=a.createAnimation({transformOrigin:"50% 50%",duration:500,timingFunction:"ease",delay:0});this.animation=p},initData:function(e){var t=e.requestCode,a=e.appletsfp,i=e.data,s=e.isPage,o=e.helpUrl,r=new n.default({requestCode:t,pageData:{data:i},appletsfp:a});this.setData({sdk:r,isPage:s,helpUrl:o,moveWidth:0,codeImage:"",requestCode:t,sliderCode:"",isShow:"block",validStep:"slider",slideStatusClass:"",animationData:{},appletsfp:a,pageData:{data:i}})},sliderTouchStart:function(e){this.data.sdk.sliderTouchStart(e)},sliderTouchMove:function(e){var t=this.data.sdk.sliderTouchMove(e),a=t.deltaX,i="";t.isDone&&(i="slider-boxLoading"),this.setData({moveWidth:a,slideStatusClass:i})},sliderTouchEnd:function(){var e=this.data,t=e.sdk,i=e.requestCode,s=t.isDone;if(t.sliderTouchEnd(),s){a.showLoading({title:"验证中...",content:"验证中..."});var n=o.common.encrypt(o.fenvp.c(),i);this.setData({fc:n,slideStatusClass:"slider-boxLoading"}),t.slidEnd()}else this.setData({moveWidth:0})},sliderClose:function(){this.setData({isShow:"none"}),this.triggerEvent?this.triggerEvent("sliderevent",{status:0,code:"10204",msg:"主动关闭验证"},{bubbles:!0,composed:!0}):this.props.onSliderevent({status:0,code:"10204",msg:"主动关闭验证"})},sliderHelp:function(){var e=this.data,t=e.requestCode,i=e.helpUrl,s="../../modules/index/public?type=help&requestCode="+t;i&&(s=i+"?type=help&requestCode="+t),a.navigateTo({url:s})},sliderValideCode:function(){var e=this.data,t=e.sliderCode,a=e.pageData,i=e.fp,s=e.appletsfp,r=e.sdk.requestCode,d=o.common.encrypt(o.fenvp.c(),r);n.default.verifyCode({captchacode:t,action:a.data.action,id:1,requestCode:r,fingerprint:i,appletsfp:s,listIndex:a.data.listIndex,d:d,timesTamp:a.data.timestamp})},sliderValideCodeInput:function(e){this.setData({sliderCode:e.detail.value})},bindSliderInputFocus:function(){this.animation.top(200).step();var e=this.animation.export();this.setData({animationData:e})},bingSliderInputBlur:function(e){this.animation.top(300).step();var t=this.animation.export();this.setData({animationData:t,sliderCode:e.detail.value})},changeVerify:function(){r.changeVerify({})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-3/a856.js'});require("youxuan-sub-3/a856.js");