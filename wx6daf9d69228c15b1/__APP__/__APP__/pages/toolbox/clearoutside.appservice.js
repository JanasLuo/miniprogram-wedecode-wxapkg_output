$gwx_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_22 || [];
function gz$gwx_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1=[];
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
Z([3,'ClearOutside预报'])
Z([[8],'imgLoadList',[[7],[3,'imgLoadList']]])
Z([3,'img-loader'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_22=true;
var x=['./pages/toolbox/clearoutside.wxml','../../utils/img-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_22_1()
var hEJ=e_[x[0]].i
var oFJ=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,oFJ)
_ai(hEJ,x[1],e_,x[0],4,2)
var cGJ=_v()
_(r,cGJ)
var oHJ=_oz(z,11,e,s,gg)
var lIJ=_gd(x[0],oHJ,e_,d_)
if(lIJ){
var aJJ=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
cGJ.wxXCkey=3
lIJ(aJJ,aJJ,cGJ,gg)
gg.f=cur_globalf
}
else _w(oHJ,x[0],5,14)
hEJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/clearoutside.wxml'] = [$gwx_XC_22, './pages/toolbox/clearoutside.wxml'];else __wxAppCode__['pages/toolbox/clearoutside.wxml'] = $gwx_XC_22( './pages/toolbox/clearoutside.wxml' );
	;__wxRoute = "pages/toolbox/clearoutside";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/clearoutside.js";define("pages/toolbox/clearoutside.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=getApp(),e=require("../../utils/img-loader.js"),o=require("../../E4124953E2B8798C82742154E45C92E0.js"),n=[];Page({data:{contenturl:"",loadtime:"",locationname:"",imgalist:[""],showcn:0,canRefresh:!0},getcontent:function(){var t=this;t.setData({showcn:0,locationname:a.globalData.locationname,city:a.globalData.city}),wx.showLoading({title:"预报加载中..."});var e=new Date,o=new Date("1858/11/17"),n=e.getTime()-o.getTime()+60*e.getTimezoneOffset()*1e3;console.log(e.getTimezoneOffset());var l=n/864e5;console.log(a.globalData.latitude);var i="http://clearoutside.com/forecast_image_large/"+a.globalData.latitude.toFixed(2)+"/"+a.globalData.longitude.toFixed(2)+"/forecast.png?"+l.toFixed(5);console.log(i),t.setData({longitude:parseFloat(a.globalData.longitude.toFixed(4)),latitude:parseFloat(a.globalData.latitude.toFixed(4)),contenturl:i,imgalist:[i],loadtime:e.Format("yyyy/MM/dd hh:mm")}),this.imgLoader.load(this.data.contenturl,(function(a,e){console.log("图片加载完成",a,e.src,e.width,e.height),wx.hideLoading(),t.setData({showcn:1})}))},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},openAddress:function(){wx.navigateTo({url:"/pages/user/location"})},previewImage:function(t){var a=t.target.dataset.src;wx.previewImage({current:a,urls:this.data.imgalist})},refreshImage:function(){var t=this;0!=t.data.canRefresh?(t.setData({canRefresh:!1}),t.getcontent(),setTimeout((function(){t.setData({canRefresh:!0})}),5e3)):wx.showToast({title:"操作太频繁啦，请等几秒再试试。",icon:"none",duration:2e3})},getLocationByLonglat:function(e,o){var n=this;n.setData({locationname:"",city:""}),t.reverseGeocoder({location:{latitude:e,longitude:o},success:function(t){console.log(t),getApp().globalData.locationname=t.result.formatted_addresses?t.result.formatted_addresses.recommend:t.result.address,getApp().globalData.city=t.result.address_component.city,n.setData({locationname:a.globalData.locationname,city:a.globalData.city}),n.history_storage()},complete:function(){n.getcontent()}})},history_storage:function(){var t={city:a.globalData.city,locationname:a.globalData.locationname,latitude:a.globalData.latitude,longitude:a.globalData.longitude};if(wx.getStorageSync("history").length>0&&wx.getStorageSync("history").length<5){var e=wx.getStorageSync("history").findIndex((function(a){return a.locationname==t.locationname}));e<0?(n=wx.getStorageSync("history").concat(t),wx.setStorageSync("history",n)):((n=wx.getStorageSync("history")).splice(e,1),n=n.concat(t),wx.setStorageSync("history",n))}else if(wx.getStorageSync("history").length>=5){var o=wx.getStorageSync("history").findIndex((function(a){return a.locationname==t.locationname}));o>-1?((n=wx.getStorageSync("history")).splice(o,1),n=n.concat(t),wx.setStorageSync("history",n)):((n=wx.getStorageSync("history")).splice(0,1),n=n.concat(t),wx.setStorageSync("history",n))}else n=n.concat(t),wx.setStorageSync("history",n)},onLoad:function(n){this.imgLoader=new e(this);var l=this;t=new o({key:"6DCBZ-AYZC3-ATE3O-YPOB5-MZ7LQ-QIBJ2"}),null==n.lon?""==a.globalData.locationname?a.hasLoad().then((function(t){console.log("从首页获取了全局定位",a.globalData.latitude,a.globalData.longitude),l.getLocationByLonglat(a.globalData.latitude,a.globalData.longitude)})):this.getcontent():(getApp().globalData.latitude=parseFloat(n.lat),getApp().globalData.longitude=parseFloat(n.lon),getApp().globalData.locationname=decodeURIComponent(n.name),this.getcontent())},onReady:function(){},onShow:function(){a.globalData.locationname!=this.data.locationname&&null!=a.globalData.locationname&&(console.log("不一样",a.globalData.locationname),console.log(this.data.locationname),this.getcontent())},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.refreshImage(),wx.stopPullDownRefresh({success:function(t){}})},onReachBottom:function(){},onShareAppMessage:function(){return{title:"位置："+this.data.locationname+"丨天文通ClearOutside天文气象图",desc:"天文气象预报，一图看懂3日天气",path:"/pages/toolbox/clearoutside?lon="+a.globalData.longitude+"&lat="+a.globalData.latitude+"&name="+encodeURIComponent(a.globalData.locationname)}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/clearoutside.js'});require("pages/toolbox/clearoutside.js");