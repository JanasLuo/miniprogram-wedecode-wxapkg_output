$gwx11_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_8 || [];
function gz$gwx11_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'taskStatus']])
Z([a,[3,'img-size guide-box flex-column '],[[2,'?:'],[[2,'=='],[[7],[3,'taskStatus']],[1,2]],[1,'login'],[1,'not-login']]])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,4]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']]])
Z([[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'reward']])
Z([[2,'!='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_8=true;
var x=['./pages/video_channel/index/components/follow-guide/follow-guide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_8_1()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
var l5B=_n('view')
_rz(z,l5B,'class',1,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,2,e,s,gg)){a6B.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){a6B.wxVkey=2
var t7B=_v()
_(a6B,t7B)
if(_oz(z,4,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
}
a6B.wxXCkey=1
_(o4B,l5B)
}
o4B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/follow-guide/follow-guide.wxml'] = [$gwx11_XC_8, './pages/video_channel/index/components/follow-guide/follow-guide.wxml'];else __wxAppCode__['pages/video_channel/index/components/follow-guide/follow-guide.wxml'] = $gwx11_XC_8( './pages/video_channel/index/components/follow-guide/follow-guide.wxml' );
	;__wxRoute = "pages/video_channel/index/components/follow-guide/follow-guide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/follow-guide/follow-guide.js";define("pages/video_channel/index/components/follow-guide/follow-guide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/navigator.js"),i=require("../../../../../bases/component.js"),t=function(e){if(e&&e.__esModule)return e;var i={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(i[t]=e[t]);return i.default=e,i}(require("../../../../../common/login/login")),o=require("../../../../../common/utils"),n=require("../../../common/log");new i.JDComponent({properties:{taskStatus:{type:Number,value:0,observer:function(e){1===e?this.exposureReport("W_jdgwxcx_videofans_signExpo"):2===e&&this.exposureReport("W_jdgwxcx_videofans_followExpo")}},activityData:{type:Object,value:{videoId:"",activityRuleUrl:"",rewardInfo:{reward:0,rewardType:0,productPic:"",productName:""}}},liveInfo:{type:Object,value:{feedId:"",nonceId:"",videoId:"",isLiveClose:!0}}},created:function(){this.startLogin=(0,o.throttle)(this.doLogin,2e3),this.triggerEventFun=(0,o.debounce)(this.triggerEventFun,200)},methods:{openLiveChannel:function(e){var i=this;this.clickReport("W_jdgwxcx_videofans_enterLive",e);try{var t=this.data.liveInfo||{},o=t.nonceId,n=void 0===o?"":o,r=t.feedId,a=void 0===r?"":r,c=t.videoId,s=void 0===c?"":c;wx.openChannelsLive?n&&a&&s?(wx.openChannelsLive({feedId:a,nonceId:n,finderUserName:s,success:function(e){i.clickReport("W_jdgwxcx_videofans_liveAllow",null,3)},fail:function(e){i.clickReport("W_jdgwxcx_videofans_liveCancel",null,3)}}),this.exposureReport("W_jdgwxcx_videofans_liveExpo",3)):this.showMsg("跳转失败，参数异常请稍后重试~"):this.showMsg("跳转失败，请升级微信最新版本后重试~~")}catch(e){this.showMsg("跳转失败，请升级微信最新版本后重试！~")}},triggerEventFun:function(e,i,t){this.triggerEvent(e,i,t)},getReportParmas:function(e){var i=this.data.activityData||{},t=i.rewardInfo,o=void 0===t?{}:t,n=i.activityId,r=void 0===n?"":n,a=i.videoId,c={contentid:(void 0===a?"":a)||"",activityid:r||"",type:o.rewardType||0};return e&&(c.source=e),c},clickReport:function(e,i,t){var o={eid:e,eparam:this.getReportParmas(t),pageId:"W_jdgwxcx_video"};i&&(o.event=i),n.ZwReport.click(o)},exposureReport:function(e,i){var t=this.getReportParmas(i);n.ZwReport.exposure({eid:e,eparam:t,pageId:"W_jdgwxcx_video"})},uploadImg:function(e){this.clickReport("W_jdgwxcx_videofans_Receive",e),this.triggerEventFun("showimgupload",{show:!0,type:"bubblePush"})},onLoginTap:function(e){this.clickReport("W_jdgwxcx_videofans_sign",e),this.startLogin()},showMsg:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},doLogin:function(){var e=this;t.getLoginPromise({mode:"forced",isNeedOfficialPin:!0,navigateType:"navigateTo",navBackType:"navigateBack",loginColor:{biz:"livemkt",dpin:0}}).then(function(i){e.triggerEventFun("logined",{code:1,type:"bubblePush"})}).catch(function(i){e.triggerEventFun("logined",{code:201,type:"bubblePush"})})},onClickRule:function(i){this.clickReport("W_jdgwxcx_videofans_ActivityRules",i),(0,e.goto)(this.data.activityData.activityRuleUrl||"")}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/follow-guide/follow-guide.js'});require("pages/video_channel/index/components/follow-guide/follow-guide.js");