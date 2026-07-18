$gwx_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_52 || [];
function gz$gwx_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'videoSource']],[1,0]],[[2,'==='],[[7],[3,'videoSource']],[1,1]]],[[2,'==='],[[7],[3,'videoSource']],[1,2]]])
Z([[7],[3,'animationData']])
Z([3,'animationend'])
Z([3,'bdee1'])
Z([3,'handEnded'])
Z([[7],[3,'linkConfig']])
Z([[7],[3,'linkType']])
Z([[2,'==='],[[7],[3,'videoSource']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_52=true;
var x=['./components/home-video-ad/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_52_1()
var aRP=_v()
_(r,aRP)
if(_oz(z,0,e,s,gg)){aRP.wxVkey=1
var tSP=_mz(z,'view',['animation',1,'bind:transitionend',1,'class',2],[],e,s,gg)
var bUP=_mz(z,'a',['bind:video-ended',4,'linkConfig',1,'linkType',2],[],e,s,gg)
_(tSP,bUP)
var eTP=_v()
_(tSP,eTP)
if(_oz(z,7,e,s,gg)){eTP.wxVkey=1
}
eTP.wxXCkey=1
_(aRP,tSP)
}
aRP.wxXCkey=1
aRP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/home-video-ad/index.wxml'] = [$gwx_XC_52, './components/home-video-ad/index.wxml'];else __wxAppCode__['components/home-video-ad/index.wxml'] = $gwx_XC_52( './components/home-video-ad/index.wxml' );
	;__wxRoute = "components/home-video-ad/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/home-video-ad/index.js";define("components/home-video-ad/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HiYn",Object.assign({},require("~/v.js").modules,{HiYn:function(e,i,t){t.r(i);var a=t("Fcif"),o=t("a1Mm"),d=3,r=getApp(),{isRetailApp:n=!1}=r.globalData||{};Component({properties:{pageHide:{type:Boolean,default:!1},isEnterShop:{type:Boolean,default:!1}},observers:{pageHide(e){e&&this.data.timeNum>0&&r.logger&&r.logger.log({et:"view",ei:"cover_ad_hide_weapp",en:"启动页-展示时关闭小程序",pt:"retailhome"})},"isEnterShop, timeNum":function(e,i){e&&0===i&&(this.triggerEvent("coverAdHide"),this.handEnded())}},data:{videoMute:!0,videoSrc:"",timeNum:d,videoSource:null,videoChannelId:"",videoId:"",imageUrl:"",linkType:0,linkConfig:{}},ready(){var{videoAdPromise:e}=r.globalData;e?(e.then(e=>{this.triggerEvent("coverAdShow");var{playUrl:i,maxWaitTime:t=d,videoSource:a,videoChannelId:o,videoId:n,imageUrl:l,linkType:s,linkConfig:h}=e||{};this.setData({videoSrc:i,timeNum:t,videoSource:a,videoChannelId:o,videoId:n,imageUrl:this.formatImg(l),linkType:s,linkConfig:h}),r.globalData.videoAdPromise=null,this.handleLogger("view","home_ad_show","启动页-展示",{video_source:a})}),setTimeout(()=>{var e=setInterval(()=>{this.setData({timeNum:this.data.timeNum-1}),0===this.data.timeNum&&(clearInterval(e),this.handEnded())},1e3)},1e3)):(this.triggerEvent("coverAdShow"),this.triggerEvent("coverAdHide"))},methods:{formatImg(e){if(e){var i=e.split("?")[0],t=i.split(".").reverse()[0];return Object(o.a)(i,(n?"!1125x0.":"!750x0.")+t)}},onMutedClick(){this.setData({videoMute:!this.data.videoMute})},handEnded(){if(!n||this.data.isEnterShop){var e=wx.createAnimation({duration:150,timingFunction:"linear"}).opacity(0).step();this.setData({animationData:e.export()}),setTimeout(()=>{this.setData({videoSrc:""})},200)}},animationend(){this.setData({videoSource:null,videoSrc:""})},handleImageClick(){this.handleLogger("click","home_ad_click_img","点击图片")},handleSkipClick(){this.handleLogger("click","home_ad_click_skip","开屏广告点击跳过",{video_source:this.data.videoSource}),this.handEnded()},handleLogger(e,i,t,o){void 0===o&&(o={}),r.logger&&r.logger.log({et:e,ei:i,en:t,params:Object(a.a)({component:"home_video_ad"},o)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'components/home-video-ad/index.js'});require("components/home-video-ad/index.js");