$gwx_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_34 || [];
function gz$gwx_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-subblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'极轴镜模拟'])
Z([[7],[3,'locationname']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_34=true;
var x=['./pages/toolbox/polar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_34_1()
var x1L=_n('view')
_rz(z,x1L,'class',0,e,s,gg)
var f3L=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(x1L,f3L)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,11,e,s,gg)){o2L.wxVkey=1
}
o2L.wxXCkey=1
_(r,x1L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/polar.wxml'] = [$gwx_XC_34, './pages/toolbox/polar.wxml'];else __wxAppCode__['pages/toolbox/polar.wxml'] = $gwx_XC_34( './pages/toolbox/polar.wxml' );
	;__wxRoute = "pages/toolbox/polar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/polar.js";define("pages/toolbox/polar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a,o,e=getApp(),t=require("../../E4124953E2B8798C82742154E45C92E0.js"),l=require("../../40299F71E2B8798C264FF776ED0E92E0.js"),n=require("../../B95D10C2E2B8798CDF3B78C5329D92E0.js"),i=require("../../6CE6C273E2B8798C0A80AA74EB9F92E0.js"),r=(new Array(s(2,31,49.09),c(89,15,50.78)),new Array(s(2,50,49.09),c(89,19,50.8)),new Array(s(2,58,11.09),c(89,20,40)),new Array(s(2,58,32),c(89,21,25)));function s(a,o,e){return(e=e+60*o+3600*a)*(1/240)}function c(a,o,e){return a+o/60+e/3600}Page({data:{szog:0,picker:["艾顿","星特朗","信达"],scope:[{name:"艾顿",ratio:3.9},{name:"星特朗",ratio:3.45},{name:"信达",ratio:4.3}],loadtime:(new Date).Format("yyyy/MM/dd hh:mm:ss"),index:0},lazyPolarscopeDisplay:function(){console.log("定位",e.globalData.longitude,e.globalData.latitude,e.globalData.locationname);var a=this.lazyPolarscopeHourAngleOfPolaris()/15;console.log("北极星时角",a);var o=a-12;o<0&&(o+=24);var t=o/2,l=Math.round(360*(12-t)/12);console.log("旋转角度",l),console.log("北极星表盘位置",this.lazyPolarscopeDecimal(12-t,2)),this.setData({szog:l,RA:r[0].toFixed(2),DEC:this.lazyPolarscopeDecimal(12-t,2),HA:a.toFixed(2),loadtime:(new Date).Format("yyyy/MM/dd hh:mm:ss")})},lazyPolarscopeHourAngleOfPolaris:function(){var a=this.lazyPolarscopeLocalSiderealTimeInDeg(),o=r[0];console.log("北极星赤经",o);var e=a-o;return e<0&&(e+=360),e>360&&(e-=360),e},lazyPolarscopeLocalSiderealTimeInDeg:function(){var a=new Date,o=l.DateToJD(a),t=n.eSmart(o),r=15*new i.HourAngle(t).deg();console.log(o,new i.HourAngle(t).toString(1),r);for(var s=280.46061837+360.98564736629*(o-2451545)+e.globalData.longitude+r;s<0;)s+=360;for(;s>360;)s-=360;return console.log("恒星时",s/15),s},lazyPolarscopeDecimal:function(a,o){o||(o=3);for(var e=1;o>0;)e*=10,o-=1;return Math.round(a*e)/e},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},onLoad:function(o){a=new t({key:"6DCBZ-AYZC3-ATE3O-YPOB5-MZ7LQ-QIBJ2"})},PickerChange:function(a){console.log(a),this.setData({index:a.detail.value})},getLocationByLonglat:function(o,t){var l=this;l.setData({locationname:"",city:""}),a.reverseGeocoder({location:{latitude:o,longitude:t},success:function(a){console.log(a),getApp().globalData.locationname=a.result.formatted_addresses?a.result.formatted_addresses.recommend:a.result.address,getApp().globalData.city=a.result.address_component.city,l.setData({locationname:e.globalData.locationname,city:e.globalData.city})},complete:function(){l.setData({latitude:parseFloat(e.globalData.latitude.toFixed(2)),longitude:parseFloat(e.globalData.longitude.toFixed(2))}),l.lazyPolarscopeDisplay()}})},onReady:function(){},onShow:function(){var a=this;""==e.globalData.locationname?e.hasLoad().then((function(o){console.log("从首页获取了全局定位",e.globalData.latitude,e.globalData.longitude),a.getLocationByLonglat(e.globalData.latitude,e.globalData.longitude)})):(a.setData({locationname:e.globalData.locationname,latitude:parseFloat(e.globalData.latitude.toFixed(2)),longitude:parseFloat(e.globalData.longitude.toFixed(2))}),a.lazyPolarscopeDisplay()),o=setInterval((function(){a.lazyPolarscopeDisplay()}),15e3)},onHide:function(){},onUnload:function(){clearInterval(o)},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"极轴镜模拟丨实时北极星位置",desc:"快速找到北极星，对好极轴",path:"/pages/toolbox/polar"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/polar.js'});require("pages/toolbox/polar.js");