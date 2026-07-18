$gwx_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_25 || [];
function gz$gwx_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#2a2a52'])
Z(z[1])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'天文指南针'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_25=true;
var x=['./pages/toolbox/compass.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_25_1()
var hSJ=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,hSJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/compass.wxml'] = [$gwx_XC_25, './pages/toolbox/compass.wxml'];else __wxAppCode__['pages/toolbox/compass.wxml'] = $gwx_XC_25( './pages/toolbox/compass.wxml' );
	;__wxRoute = "pages/toolbox/compass";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/compass.js";define("pages/toolbox/compass.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../F2DFF927E2B8798C94B99120A3DB92E0.js"),a=getApp();Page({data:{direction:0,value:0,alt:0,content:"正北",planet:{},loadtime:(new Date).Format("yyyy/MM/dd hh:mm"),inittime:(new Date).Format("yyyy/MM/dd hh:mm"),leftvalue:720,chnNumChar:["日","一","二","三","四","五","六","七","八","九"],lastx:0,parameter:1},onLoad:function(e){var a=this;function o(t){return 15<=t&&t<=75?"东北":75<t&&t<105?"正东":105<=t&&t<=165?"东南":165<t&&t<195?"正南":195<=t&&t<=255?"西南":255<t&&t<285?"正西":285<=t&&t<=345?"西北":"正北"}wx.getSystemInfo({success:function(t){"Android"===t.system.substr(0,7)?a.setData({screenWidth:t.screenWidth,parameter:-1}):a.setData({screenWidth:t.screenWidth})}}),null==e.lon?wx.getLocation({type:"wgs84",success:function(t){getApp().globalData.latitude=parseFloat(t.latitude.toFixed(2)),getApp().globalData.longitude=parseFloat(t.longitude.toFixed(2)),a.mathpage()}}):(getApp().globalData.latitude=parseFloat(e.lat),getApp().globalData.longitude=parseFloat(e.lon),a.mathpage()),a.initscroll(),t=setInterval((function(){a.mathpage()}),3e4),setTimeout((function(){"--"===a.data.content&&"--"===a.data.value&&wx.showModal({title:"启动失败",content:"您的手机没有电子罗盘或被禁用",mask:!0})}),2e3),wx.startDeviceMotionListening(),wx.startCompass(),wx.onDeviceMotionChange((function(t){a.setData({alt:(t.beta*a.data.parameter).toFixed(1)})})),wx.onCompassChange((function(t){a.setData({value:t.direction.toFixed(1),direction:360-t.direction.toFixed(0),content:o(t.direction)})}))},initscroll:function(){wx.showLoading({title:"加载中",mask:!0,success:function(t){},fail:function(t){},complete:function(t){}});for(var t=new Date(new Date(this.data.inittime+":00").getTime()-432e6).getTime(),e=[],a=0;a<120;a++)e[a]={date:new Date(t+72e5*a).Format("yyyy年MM月dd日"),time:new Date(t+72e5*a).getHours(),day:new Date(t+72e5*a).Format("yyyy年MM月dd日")===(new Date).Format("yyyy年MM月dd日")?"今天":new Date(t+72e5*a).getDay()};this.setData({timeline:e}),wx.hideLoading()},timego:function(){this.data.loadtime=new Date(new Date(this.data.loadtime+":00").getTime()+6e5).Format("yyyy/MM/dd hh:mm"),this.mathpage()},timescrollstart:function(t){this.data.lastx=t.touches[0].clientX,this.setData({temptime:this.data.loadtime})},timescrollend:function(t){console.log(t);this.setData({temptime:this.data.loadtime})},timescroll:function(e){console.log(e);this.setData({loadtime:new Date(new Date(this.data.temptime+":00").getTime()+2*(e.touches[0].clientX-this.data.lastx)*60*1e3).Format("yyyy/MM/dd hh:mm")}),clearInterval(t),this.mathpage()},returnnow:function(){this.setData({loadtime:(new Date).Format("yyyy/MM/dd hh:mm"),inittime:(new Date).Format("yyyy/MM/dd hh:mm"),leftvalue:720}),this.mathpage()},mathpage:function(){console.log(this.data.loadtime);var t=new Date(this.data.loadtime+":00"),o=new e.Observer(a.globalData.latitude,a.globalData.longitude,a.globalData.altitude?a.globalData.altitude:0),n=e.Equator("Sun",t,o,!0,!0),i=e.Equator("Moon",t,o,!0,!0);this.setData({locationname:a.globalData.longitude+","+a.globalData.latitude,planet:{sun:{Altitude:parseFloat(e.Horizon(t,o,n.ra,n.dec,"normal").altitude.toFixed(2)),Azimuth:parseFloat(e.Horizon(t,o,n.ra,n.dec,"normal").azimuth.toFixed(2)),Name:"太阳",Name_en:"sun"},moon:{Altitude:parseFloat(e.Horizon(t,o,i.ra,i.dec,"normal").altitude.toFixed(2)),Azimuth:parseFloat(e.Horizon(t,o,i.ra,i.dec,"normal").azimuth.toFixed(2)),Name:"月球",Name_en:"moon"}}}),console.log(this.data.planet)},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){wx.stopCompass(),wx.stopDeviceMotionListening(),clearInterval(t)},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"天文指南针丨日月方位罗盘指北针",desc:"快速找到日月方位，让你找得到北",path:"/pages/toolbox/compass"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/compass.js'});require("pages/toolbox/compass.js");