$gwx96_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_16 || [];
function gz$gwx96_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleStartBtnTap'])
Z([3,'start-btn-image'])
Z([3,'https://p1.meituan.net/scarlett/6071af10d204a296ed8ef645e67f5f602587.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_16=true;
var x=['./mtMall/components/customVideo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_16_1()
var o4J=_mz(z,'image',['bindtap',0,'class',1,'src',1],[],e,s,gg)
_(r,o4J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/customVideo/index.wxml'] = [$gwx96_XC_16, './mtMall/components/customVideo/index.wxml'];else __wxAppCode__['mtMall/components/customVideo/index.wxml'] = $gwx96_XC_16( './mtMall/components/customVideo/index.wxml' );
	;__wxRoute = "mtMall/components/customVideo/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/customVideo/index.js";define("mtMall/components/customVideo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),i=t(require("../../utils/constantConfig.js")),a=t(require("../../utils/event.js")),o=require("../../utils/util.js"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("mtMall",{privacyMode:!0}),s=i.default.VIDEO_STATUS;(0,e.component)({properties:{url:{type:String,value:"",observer:"handleUrl"},videoId:{type:String,value:"customVideo"},poster:{type:String,value:""},useH5Video:{type:Boolean,value:!1},grayMask:{type:Boolean,value:!1}},data:{startPlay:!1,showControls:!1},lifetimes:{attached:function(){this.videoStatus=s.PREPARE,this.productDetailVideoFMP=this.startMetricsPoint("productDetailVideoFMP",{num:1})},ready:function(){this.init()}},attached:function(){this.videoStatus=s.PREPARE,this.productDetailVideoFMP=this.startMetricsPoint("productDetailVideoFMP",{num:1})},ready:function(){this.init()},methods:{init:function(){this.videoContext=r.createVideoContext(this.properties.videoId,this);var t=this.videoContext.play,e=this;this.videoContext.play=function(){e.setStartPlayStatus(s.PLAYING),e.videoPlaySuccessHandler=e.startMetricsPoint("productDetailVideoPlaySuccess",{num:1}),e.videoPlayErrorHandler=e.startMetricsPoint("productDetailVideoPlayError",{num:1});for(var i=arguments.length,a=new Array(i),o=0;o<i;o++)a[o]=arguments[o];t&&t.apply(this,a),e.monitorTimeOut()},this.playTime=0,this.triggerEvent("videoContext",{videoContext:this.videoContext}),this.productDetailVideoFMP&&(this.productDetailVideoFMP.add(),this.productDetailVideoFMP.end())},setStartPlayStatus:function(t){t===s.PLAYING&&this.setData({startPlay:!0})},registerVideoPlayEvent:function(){var t=this;a.default.on("videoPlayEvent",(function(e){e===s.PLAYING&&t.setData({startPlay:!0})}))},videoStatusChange:function(t){this.videoStatus=t,this.triggerEvent("videoStatusChange",this.videoStatus)},handleVideoReady:function(){this.setData({mmpVideoReady:!0}),this.triggerEvent("videoIsReady",this.videoStatus)},handlePlay:function(t){var e=(t||{}).timeStamp;this.playTime=e||0,this.videoStatusChange(s.PLAYING),this.startTime=+new Date,this.setData({showControls:!0}),this.videoSuccessMetrics(Date.now()),this.clearTimeout(),(0,o.owlCustomReport)("thh-custom-video-load",0,{type:"success",name:"product-video-load-rate"})},handleStartBtnTap:function(){this.videoContext&&this.videoContext.play()},handlePause:function(t){var e=(t||{}).timeStamp,i=this.handleDiffTime(e);this.calculatePlayTime(i),this.videoStatusChange(s.PAUSE)},handleEnded:function(t){var e=(t||{}).timeStamp,i=this.handleDiffTime(e);this.calculatePlayTime(i),this.videoStatusChange(s.END),this.setData({startPlay:!1,showControls:!1})},videoSuccessMetrics:function(t){this.videoPlaySuccessHandler&&(this.videoPlaySuccessHandler.add(),this.videoPlaySuccessHandler.end(),e.metrics.addRate({url:"productDetailVideoPlayRate",key:"total"}),e.metrics.addRate({url:"productDetailVideoPlayRate",key:"success",value:Date.now()-t}))},videoErrorMetrics:function(t){this.videoPlayErrorHandler&&(this.videoPlayErrorHandler.add(),this.videoPlayErrorHandler.end(),e.metrics.addRate({url:"productDetailVideoPlayRate",key:"total"}),e.metrics.addRate({url:"productDetailVideoPlayRate",key:"fail",value:Date.now()-t}))},handleError:function(t){this.videoStatusChange(s.ERROR),this.videoErrorMetrics(Date.now()),(0,o.owlErrorReport)("R_2",t.detail.errMsg),this.clearTimeout(),(0,o.owlCustomReport)("thh-custom-video-load",1,{type:"fail",name:"product-video-load-rate"})},calculatePlayTime:function(t){var e=Math.floor(t/1e3);this.triggerEvent("playTime",e)},handleDiffTime:function(t){var e=0;try{e=t-this.playTime||0}catch(t){}return e},monitorTimeOut:function(){var t=this;this.__timeoutTimer&&this.clearTimeout(),this.__timeoutTimer=setTimeout((function(){t.__timeoutTimer=null,(0,o.owlCustomReport)("thh-custom-video-load",0,{type:"timeout",name:"product-video-load-rate"})}),1e4)},clearTimeout:function(t){function e(){return t.apply(this,arguments)}return e.toString=function(){return t.toString()},e}((function(){clearTimeout(this.__timeoutTimer),this.__timeoutTimer=null}))}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/customVideo/index.js'});require("mtMall/components/customVideo/index.js");