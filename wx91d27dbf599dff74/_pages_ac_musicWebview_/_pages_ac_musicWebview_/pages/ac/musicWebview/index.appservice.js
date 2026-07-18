$gwx77_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx77_XC_0 || [];
function gz$gwx77_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx77_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx77_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx77_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindMessage'])
Z([[7],[3,'pageUrl']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showCoveView']],[[7],[3,'finderUserName']]],[[7],[3,'liveImg']]])
})(__WXML_GLOBAL__.ops_cached.$gwx77_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx77_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx77_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx77_XC_0=true;
var x=['./pages/ac/musicWebview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx77_XC_0_1()
var oB=_mz(z,'web-view',['bindmessage',0,'src',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx77_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx77_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ac/musicWebview/index.wxml'] = [$gwx77_XC_0, './pages/ac/musicWebview/index.wxml'];else __wxAppCode__['pages/ac/musicWebview/index.wxml'] = $gwx77_XC_0( './pages/ac/musicWebview/index.wxml' );
	;__wxRoute = "pages/ac/musicWebview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ac/musicWebview/index.js";define("pages/ac/musicWebview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},t=require("./ping.js"),o=require("../../../common/request/request"),a=require("../../../common/utils"),n=wx.getAccountInfoSync().miniProgram.envVersion,i=wx.getSystemInfoSync().SDKVersion,r=!1;console.log(i,"1---------------"),Page({data:{pageUrl:"",title:"京东购物",path:"",imageUrl:"",showCoveView:!1,options:{},finderUserName:"",liveImg:"",eventParam:{}},onLoad:function(o){var n=this;try{console.log("web-view options----------"+JSON.stringify(o)),console.log("web-view options.scene----------"+decodeURIComponent(o.scene))}catch(e){console.log("log error"+e)}var r=decodeURIComponent(o.pageUrl||"");r&&r.indexOf("https://")<0&&o.pageUrl&&o.pageUrl.indexOf("https%253A%252F%252F")>=0&&(r=decodeURIComponent(r||""));var l=o.scene?decodeURIComponent(o.scene):"";if(l)try{for(var s=l.split("&"),c={},g=0;g<s.length;g++)c[s[g].substring(0,s[g].indexOf("="))]=s[g].substring(s[g].indexOf("=")+1,s[g].length);c.pageUrl&&(r=decodeURIComponent(c.pageUrl||"")),console.log("web-view options.scene----------"+JSON.stringify(c))}catch(e){console.log("getScene error "+e)}var p={acid:o.linkId||"",activityId:o.linkId||"",wegame_biz_type:"minapp"};try{(0,t.sendClick)({eventId:"Babel_dev_expo_other_partydraw_homepage",eventParam:e({wegame_flag:"pv"},p)}),r=r.replace("pro.m.jd.com/mall/active/","pro.m.jd.com/wq/active/")}catch(e){console.log("pageUrl.replace-error-"+e)}console.log("pageUrl-"+r+"------"),this.setData({options:o||{},pageUrl:r,eventParam:p},function(){n.getStaticInfo()});var d=setTimeout(function(){clearTimeout(d);var e=(0,a.compareVersion)(i,"2.15.0")>=0;n.setData({showCoveView:!!e})},200)},bindMessage:function(e){console.log(e,"1-1------------");var t=e.detail.data||[];if(console.log("H5页面postMessage内容---------："+t),t.length)try{var o=t[t.length-1]||"{}";console.log("H5页面postMessage最后一条消息---------："+o);var a=o.title,n=void 0===a?"":a,i=o.path,r=void 0===i?"":i,l=o.imageUrl,s=void 0===l?"":l;if(!n||!r||!s)return void console.log("分享title，path，imageURl未设置---------title："+n+"-path"+r+"-imageUrl"+s);this.setData({title:n,path:r,imageUrl:s})}catch(e){console.log(e,"bindMessage error")}},onShareAppMessage:function(){var o=this.data,a=o.title,n=o.path,i=o.imageUrl,r=o.options,l=o.eventParam;try{(0,t.sendClick)({eventId:"Babel_dev_other_partydraw_WShareClick",eventParam:e({wegame_flag:"cli"},l)})}catch(e){console.log("分享埋点异常---",e)}return n=n||"/pages/ac/musicWebview/index?pageUrl="+encodeURIComponent(pageUrl||"")+"&linkId="+(r.linkId||""),console.log("分享-title："+a+"-path"+n+"-imageUrl"+i),{title:a,path:n,imageUrl:i}},getStaticInfo:function(){var a=this,i=this.data,r=i.options,l=i.eventParam,s="develop"===n?"https://beta-api.m.jd.com/api":"https://api.m.jd.com/api";o.request.get({url:s,data:{appid:"activities_platform",body:JSON.stringify({linkId:r.linkId}),functionId:"getStaticResource"},channel:"http-direct"}).then(function(o){var n=o.body||{};if(console.log(n.data),n&&n.data&&n.data.staticJson)try{var i=JSON.parse(n.data.staticJson);console.log("看看staticJson----",i),a.setData({liveImg:i.liveImg||"",finderUserName:i.finderUserName||""}),i.liveImg&&i.finderUserName&&(0,t.sendClick)({eventId:"Babel_dev_expo_other_partydraw_LiveReturn",eventParam:e({wegame_flag:"pv"},l)})}catch(e){console.log("静态接口返回数据格式错误",e)}else console.log("获取静态资源error---"+n)}).catch(function(e){console.log(e)})},openMusicLive:function(){console.log("openMusicLive--------------------------");var o=this.data,a=o.finderUserName,n=o.eventParam;if(r||!a)return!a&&console.log("直播间ID--finderUserName为空"+a),void(r&&console.log("跳视频号锁异常----"+r));r=!0;try{(0,t.sendClick)({eventId:"Babel_dev_other_partydraw_ClickLiveReturn",eventParam:e({wegame_flag:"cli"},n)})}catch(e){console.log("跳转直播间埋点异常---",e)}wx.openChannelsLive({finderUserName:a,complete:function(e){r=!1,console.log(e)}})}});
},{isPage:true,isComponent:true,currentFile:'pages/ac/musicWebview/index.js'});require("pages/ac/musicWebview/index.js");