$gwx9_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_2 || [];
function gz$gwx9_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_2=true;
var x=['./club/pages/ClubActivities/ClubActivities.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club/pages/ClubActivities/ClubActivities.wxml'] = [$gwx9_XC_2, './club/pages/ClubActivities/ClubActivities.wxml'];else __wxAppCode__['club/pages/ClubActivities/ClubActivities.wxml'] = $gwx9_XC_2( './club/pages/ClubActivities/ClubActivities.wxml' );
	;__wxRoute = "club/pages/ClubActivities/ClubActivities";__wxRouteBegin = true;__wxAppCurrentFile__="club/pages/ClubActivities/ClubActivities.js";define("club/pages/ClubActivities/ClubActivities.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../utils/qqmap-wx-jssdk.js"),a=getApp(),c=require("../../../utils/util");Page({data:{clubActiveList:"",clubId:"",citys:"",province:"",Downprovince:""},serch:function(t){wx.navigateTo({url:"/pages/search2/search2?clubId="+this.data.clubId})},onLoad:function(a){var c=wx.getStorageSync("province"),i=a.createOpenId;this.setData({clubId:a.clubId,createOpenId:i,province:c||""}),t=new e({key:"OZSBZ-6JLK4-T6EUK-DF52C-WP5LJ-36FY7"})},getinfo:function(){var t=this,e={clubId:this.data.clubId};c.requestGet(a.globalData.url+"xqwl-club/api/activityInfo/findAll",e,(function(e){t.setData({clubActiveList:e.data.data})}))},clunHome:function(t){var e=this.data.createOpenId,a=t.currentTarget.dataset.id;wx.navigateTo({url:"/club/pages/ActivityManagement/ActivityManagement?id="+a+"&createOpenId="+e})},onShow:function(){this.getinfo()},getLocation:function(){var t=this;t.setData({showLocationSetting:!1}),wx.getSetting({success:function(e){e.authSetting["scope.userLocation"]?wx.getLocation({type:"wgs84",success:function(e){var a=e.latitude,c=e.longitude;e.speed,e.accuracy;t.getLocal(a,c)},fail:function(t){}}):wx.authorize({scope:"scope.userLocation",success:function(){wx.getLocation({type:"wgs84",success:function(e){var a=e.latitude,c=e.longitude;e.speed,e.accuracy;t.getLocal(a,c)},fail:function(t){}})},fail:function(e){t.setData({showLocationSetting:!0})}})}})},getLocal:function(e,a){var c=this;t.reverseGeocoder({location:{latitude:e,longitude:a},success:function(t){var i=t.result.ad_info.province,n=t.result.ad_info.city;wx.setStorageSync("city",n);var o=c.data.array;wx.setStorageSync("citys",JSON.stringify(o)),c.setData({province:i,Topprovince:i,city:n,latitude:e,longitude:a,arrays:o,current:1}),wx.setStorageSync("province",c.data.province)}})},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'club/pages/ClubActivities/ClubActivities.js'});require("club/pages/ClubActivities/ClubActivities.js");