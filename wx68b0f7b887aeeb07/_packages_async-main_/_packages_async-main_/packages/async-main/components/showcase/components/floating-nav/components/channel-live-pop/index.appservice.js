$gwx58_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_98 || [];
function gz$gwx58_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLive']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_98=true;
var x=['./packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_98_1()
var tUU=_v()
_(r,tUU)
if(_oz(z,0,e,s,gg)){tUU.wxVkey=1
}
tUU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.wxml'] = [$gwx58_XC_98, './packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.wxml'];else __wxAppCode__['packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.wxml'] = $gwx58_XC_98( './packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.wxml' );
	;__wxRoute = "packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.js";define("packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("h5v/",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"h5v/":function(e,t,i){i.r(t);var n=i("rqVN"),a=i("Dcfi"),s=i("0Ckh"),r=i("qHGj"),o=i("Eagg"),d=getApp();Object(n.b)({data:{isLive:!1,finderUserName:"",headUrl:""},properties:{info:{type:Object,value:{}}},methods:{linkToLive(){d.logger&&d.logger.log({et:"click",ei:"floating_nav_wechat_video_click",en:"视频号直播悬浮窗点击",params:{component:"floating_nav_wechat_video",nickname:this.nickname}}),this.feedId&&this.nonceId?wx.openChannelsLive({feedId:this.feedId,nonceId:this.nonceId,finderUserName:this.data.finderUserName}):wx.showToast({title:"视频号直播id为空",icon:"none"})},updateLiveStatus(){var{finderUserName:e}=this.data;e&&wx.getChannelsLiveInfo&&wx.getChannelsLiveInfo({finderUserName:e,success:e=>{var{status:t,feedId:i,nonceId:n,nickname:a,headUrl:s}=e;2==+t?(this.setData({isLive:!0,headUrl:s}),this.feedId=i,this.nonceId=n,this.nickname=a,this.triggerEvent("update-live-status",!0),d.logger&&d.logger.log({et:"view",ei:"floating_nav_wechat_video_view",en:"视频号直播悬浮窗曝光",params:{component:"floating_nav_wechat_video",nickname:a}})):this.setData({isLive:!1})},fail:t=>{d.logger&&d.logger.log({et:"view",ei:"floating_nav_wechat_video_view_fail",en:"视频号直播悬浮窗曝光失败",params:{component:"floating_nav_wechat_video",errCode:t.err_code,finderUserName:e,noticeInfo:JSON.stringify(t)}})}})},getChannelId(){return Object(a.b)().then(e=>{var{videoChannelId:t=""}=e||{},i=t;this.setData({finderUserName:i})})},handlePullDownRefresh(){this.updateLiveStatus()}},ready(){this.on&&this.on(s.a.PULL_DOWN,this.handlePullDownRefresh),d.getShopInfo().then(e=>{var{shopMetaInfo:t={}}=e;if(!Object(r.d)(t)){if(!([96391935,90777808,73366021,90957577].indexOf(+this.kdtId)>-1))return}Object(o.d)()||Object(o.c)()||this.getChannelId().then(()=>{this.updateLiveStatus()})})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.js'});require("packages/async-main/components/showcase/components/floating-nav/components/channel-live-pop/index.js");