$gwx59_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_20 || [];
function gz$gwx59_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLive']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_20=true;
var x=['./packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_20_1()
var h5E=_v()
_(r,h5E)
if(_oz(z,0,e,s,gg)){h5E.wxVkey=1
}
h5E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'] = [$gwx59_XC_20, './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml'] = $gwx59_XC_20( './packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.wxml' );
	;__wxRoute = "packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js";define("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("P1eA",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{P1eA:function(e,n,i){i.r(n);var a=i("eijD"),t=i("9ZMt"),d=i("ONqW"),s=i("PlO7"),r={name:"channel-live-floating",data:()=>({isLive:!1,finderUserName:"",headUrl:""}),mounted(){var e=this;return Object(a.a)(function*(){yield e.getChannelId(),e.updateLiveStatus()})()},methods:{linkToLive(){Object(d.a)().log({et:"click",ei:"floating_nav_wechat_video_click",en:"视频号直播悬浮窗点击",params:{component:"floating_nav_wechat_video",nickname:this.nickname}}),t.default.$native.openChannelsLive&&t.default.$native.openChannelsLive({feedId:this.feedId,nonceId:this.nonceId,finderUserName:this.finderUserName})},updateLiveStatus(){var{finderUserName:e}=this;e&&t.default.$native.getChannelsLiveInfo&&t.default.$native.getChannelsLiveInfo({finderUserName:e,success:e=>{var{status:n,feedId:i,nonceId:a,nickname:t,headUrl:s}=e;2==n?(this.isLive=!0,this.feedId=i,this.nonceId=a,this.nickname=t,this.headUrl=s,Object(d.a)().log({et:"view",ei:"floating_nav_wechat_video_view",en:"视频号直播悬浮窗曝光",params:{component:"floating_nav_wechat_video",nickname:t}})):this.isLive=!1},fail:function(n){void 0===n&&(n={}),Object(d.a)().log({et:"view",ei:"floating_nav_wechat_video_view_fail",en:"视频号直播悬浮窗曝光失败",params:{component:"floating_nav_wechat_video",errCode:n.err_code,finderUserName:e,noticeInfo:JSON.stringify(n)}})}})},getChannelId(){return Object(s.b)().then(e=>{var{videoChannelId:n=""}=e||{},i=n;this.finderUserName=i})}},ud:!0};n.default=t.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js'});require("packages/async-feature-ext/rt/wsc-tee-dc-floating-nav-local/components/live-item/index.js");