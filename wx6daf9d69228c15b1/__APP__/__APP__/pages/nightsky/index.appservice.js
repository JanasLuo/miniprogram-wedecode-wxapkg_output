$gwx_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_17 || [];
function gz$gwx_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#0e0c10'])
Z(z[1])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#aa9988'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'实时星图'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_17=true;
var x=['./pages/nightsky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_17_1()
var lQI=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,lQI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/nightsky/index.wxml'] = [$gwx_XC_17, './pages/nightsky/index.wxml'];else __wxAppCode__['pages/nightsky/index.wxml'] = $gwx_XC_17( './pages/nightsky/index.wxml' );
	;__wxRoute = "pages/nightsky/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/nightsky/index.js";define("pages/nightsky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../65DA30F1E2B8798C03BC58F66E30A2E0.js")),e=getApp(),o=require("../../E4124953E2B8798C82742154E45C92E0.js"),n=[];Page({data:{modalName:null,time:(new Date).Format("hh:mm"),date:(new Date).Format("yyyy/MM/dd"),showcn:0,locationname:"",label_name:["深空天体","恒星名","星座连线","星座名"],label:[!0,!1,!0,!1]},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},label_change:function(t){var e=this.data.label;e[t.currentTarget.dataset.label]=!e[t.currentTarget.dataset.label],this.setData({label:e}),a.default.set_label(e)},time_change:function(t){var e=parseFloat(t.currentTarget.dataset.time),o=new Date(this.data.date_time+":00").getTime()+60*e*60*1e3;this.setData({date_time:new Date(o).Format("yyyy/MM/dd hh:mm")}),a.default.set_time(o)},onfresh:function(){var t=(new Date).getTime();this.setData({date_time:new Date(t).Format("yyyy/MM/dd hh:mm")}),a.default.set_time(t)},showModal:function(t){this.setData({modalName:t.currentTarget.dataset.target})},hideModal:function(t){if(this.setData({modalName:null}),"sure"===t.currentTarget.dataset.sure){this.setData({date_time:this.data.date.replace(/-/g,"/")+" "+this.data.time,event:{name:"undefined",time:"undefined"}}),a.default.set_time(new Date(this.data.date_time).getTime())}if("now"===t.currentTarget.dataset.sure){this.setData({date_time:(new Date).Format("yyyy/MM/dd hh:mm"),event:{name:"undefined",time:"undefined"}}),a.default.set_time(new Date(this.data.date_time).getTime())}},TimeChange:function(t){this.setData({time:t.detail.value})},DateChange:function(t){this.setData({date:t.detail.value})},getcontent:function(){var t=new Date;this.setData({date_time:t.Format("yyyy/MM/dd hh:mm"),showcn:0,locationname:e.globalData.locationname,city:e.globalData.city,longitude:parseFloat(e.globalData.longitude.toFixed(4)),latitude:parseFloat(e.globalData.latitude.toFixed(4))}),a.default.canvasApp(this.data.longitude,this.data.latitude,new Date(this.data.date_time+":00").getTime(),this.data.label),this.setData({showcn:1})},getLocationByLonglat:function(a,o){var n=this;n.setData({locationname:"",city:""}),t.reverseGeocoder({location:{latitude:a,longitude:o},success:function(t){console.log(t),getApp().globalData.locationname=t.result.formatted_addresses?t.result.formatted_addresses.recommend:t.result.address,getApp().globalData.city=t.result.address_component.city,n.setData({locationname:e.globalData.locationname,city:e.globalData.city}),n.history_storage()},complete:function(){n.getcontent()}})},history_storage:function(){var t={city:e.globalData.city,locationname:e.globalData.locationname,latitude:e.globalData.latitude,longitude:e.globalData.longitude};if(wx.getStorageSync("history").length>0&&wx.getStorageSync("history").length<5){var a=wx.getStorageSync("history").findIndex((function(a){return a.locationname==t.locationname}));a<0?(n=wx.getStorageSync("history").concat(t),wx.setStorageSync("history",n)):((n=wx.getStorageSync("history")).splice(a,1),n=n.concat(t),wx.setStorageSync("history",n))}else if(wx.getStorageSync("history").length>=5){var o=wx.getStorageSync("history").findIndex((function(a){return a.locationname==t.locationname}));o>-1?((n=wx.getStorageSync("history")).splice(o,1),n=n.concat(t),wx.setStorageSync("history",n)):((n=wx.getStorageSync("history")).splice(0,1),n=n.concat(t),wx.setStorageSync("history",n))}else n=n.concat(t),wx.setStorageSync("history",n)},openAddress:function(){wx.navigateTo({url:"/pages/user/location"})},saveImage:function(){wx.createSelectorQuery().select("#planicanvas").fields({node:!0,size:!0}).exec((function(t){var a=t[0].node.toDataURL("image/jpeg",.8);wx.previewImage({urls:[a]})}))},onLoad:function(a){var n=this;t=new o({key:"6DCBZ-AYZC3-ATE3O-YPOB5-MZ7LQ-QIBJ2"}),null==a.lon?""==e.globalData.locationname?e.hasLoad().then((function(t){console.log("从首页获取了全局定位",e.globalData.latitude,e.globalData.longitude),n.getLocationByLonglat(e.globalData.latitude,e.globalData.longitude)})):this.getcontent():(getApp().globalData.latitude=parseFloat(a.lat),getApp().globalData.longitude=parseFloat(a.lon),getApp().globalData.locationname=decodeURIComponent(a.name),this.getcontent())},onReady:function(){},onShow:function(){e.globalData.locationname!=this.data.locationname&&null!=e.globalData.locationname&&(console.log("不一样",e.globalData.locationname),console.log(this.data.locationname),this.setData({locationname:e.globalData.locationname,city:e.globalData.city,longitude:parseFloat(e.globalData.longitude.toFixed(4)),latitude:parseFloat(e.globalData.latitude.toFixed(4))}),a.default.set_location(e.globalData.longitude,e.globalData.latitude))},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"实时星图："+this.data.locationname+"丨天文通",desc:"查询实时星图，掌握天体动态",path:"/pages/nightsky/index?lon="+e.globalData.longitude+"&lat="+e.globalData.latitude+"&name="+encodeURIComponent(e.globalData.locationname)}}});
},{isPage:true,isComponent:true,currentFile:'pages/nightsky/index.js'});require("pages/nightsky/index.js");