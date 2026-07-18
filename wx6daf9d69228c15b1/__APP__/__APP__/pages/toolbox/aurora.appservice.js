$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2B2B47'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'极光预报'])
Z([[2,'!='],[[7],[3,'forecast']],[1,undefined]])
Z([[8],'imgLoadList',[[7],[3,'imgLoadList']]])
Z([3,'img-loader'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./pages/toolbox/aurora.wxml','../../utils/img-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var bUI=e_[x[0]].i
var oVI=_n('view')
_rz(z,oVI,'class',0,e,s,gg)
var oXI=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(oVI,oXI)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,11,e,s,gg)){xWI.wxVkey=1
}
xWI.wxXCkey=1
_(r,oVI)
_ai(bUI,x[1],e_,x[0],4,2)
var fYI=_v()
_(r,fYI)
var cZI=_oz(z,13,e,s,gg)
var h1I=_gd(x[0],cZI,e_,d_)
if(h1I){
var o2I=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
fYI.wxXCkey=3
h1I(o2I,o2I,fYI,gg)
gg.f=cur_globalf
}
else _w(cZI,x[0],5,14)
bUI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/aurora.wxml'] = [$gwx_XC_19, './pages/toolbox/aurora.wxml'];else __wxAppCode__['pages/toolbox/aurora.wxml'] = $gwx_XC_19( './pages/toolbox/aurora.wxml' );
	;__wxRoute = "pages/toolbox/aurora";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/aurora.js";define("pages/toolbox/aurora.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=getApp(),e=require("../../utils/img-loader.js"),o=require("../../E4124953E2B8798C82742154E45C92E0.js");Page({data:{contenturl:"",loadtime:"",locationname:"",imgalist:[""],polarname:["北极","南极","今夜","明夜"],polar:["north","south"],TabCur:0,scrollLeft:0,canRefresh:!0,obsAddress:[{name:"漠河北极村",latitude:53.4657,longitude:122.3709},{name:"喀纳斯国家地质公园",latitude:48.8899,longitude:87.107},{name:"芬兰拉普兰",latitude:69.027864,longitude:24.149589},{name:"俄罗斯摩尔曼斯克",latitude:68.983,longitude:33.133},{name:"加拿大黄刀镇",latitude:62.44167,longitude:-114.3983}]},tabSelect:function(t){this.setData({TabCur:t.currentTarget.dataset.id,scrollLeft:60*(t.currentTarget.dataset.id-1)}),wx.showLoading({title:"玩命加载中...",mask:!0}),this.getcontent()},getcontent:function(){var t;wx.showLoading({title:"图片加载中..."}),0==this.data.TabCur||1==this.data.TabCur?t="https://services.swpc.noaa.gov/images/animations/ovation/"+this.data.polar[this.data.TabCur]+"/latest.jpg?"+Math.random():2==this.data.TabCur?t="https://services.swpc.noaa.gov/experimental/images/aurora_dashboard/tonights_static_viewline_forecast.png?"+Math.random():3==this.data.TabCur&&(t="https://services.swpc.noaa.gov/experimental/images/aurora_dashboard/tomorrow_nights_static_viewline_forecast.png?"+Math.random()),this.getKP(),this.getOV(),this.setData({contenturl:t,imgalist:[t]}),this.imgLoader.load(this.data.contenturl,(function(t,a){console.log("图片加载完成",t,a.src,a.width,a.height),wx.hideLoading()}))},previewImage:function(t){var a=t.target.dataset.src;this.onShow(),this.imgLoader.load(this.data.imgalist,(function(t,a){console.log("图片加载完成",t,a.src,a.width,a.height),wx.hideLoading()})),wx.previewImage({current:a,urls:this.data.imgalist})},refreshImage:function(){var t=this;0!=t.data.canRefresh?(t.setData({canRefresh:!1}),t.getcontent(),setTimeout((function(){t.setData({canRefresh:!0})}),5e3)):wx.showToast({title:"操作太频繁啦，请等几秒再试试。",icon:"none",duration:2e3})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},getKP:function(){var t=[],a=this;wx.cloud.callFunction({name:"getJson",data:{url:"https://7477-twt01-e8d668-1253599544.tcb.qcloud.la/aurora/aorora.json?sign=5fa8b5ff78d5eb618d5bba39896b2ca6&t=1635572448"}}).then((function(e){e.result.forEach((function(e,o,n){if("observed"!=e[2]){var i=new Date(new Date(e[0].replace(/-/g,"/")).Format("yyyy-MM-ddThh:mm:ssZ")).Format("dd日hh时"),s=parseInt(e[1]);t.push({time:i,kp:s,value:e[1]})}a.setData({KPList:t})}))})).catch((function(t){}))},getOV:function(){var t=this;wx.cloud.callFunction({name:"getJson",data:{url:"https://7477-twt01-e8d668-1253599544.tcb.qcloud.la/aurora/ovation.json?sign=0259f4dc0e2b523ab6c0e4a1685f5dd6&t=1636096833"}}).then((function(e){if(console.log(e),a.globalData.longitude){var o=t.getCords360(a.globalData.longitude,a.globalData.latitude),n=e.result.coordinates.find((function(t){return t[0]===o[0]&&t[1]===o[1]}))[2];t.data.obsAddress.forEach((function(a){var o=t.getCords360(a.longitude,a.latitude);a.forecast=e.result.coordinates.find((function(t){return t[0]===o[0]&&t[1]===o[1]}))[2]})),t.setData({longitude:a.globalData.longitude.toFixed(2),latitude:a.globalData.latitude.toFixed(2),forecast:n,ovtime:new Date(e.result["Forecast Time"]).Format("yyyy-MM-dd hh:mm"),obsAddress:t.data.obsAddress})}else a.hasLoad().then((function(o){t.getLocationByLonglat(a.globalData.latitude,a.globalData.longitude);var n=t.getCords360(a.globalData.longitude,a.globalData.latitude),i=e.result.coordinates.find((function(t){return t[0]===n[0]&&t[1]===n[1]}))[2];t.data.obsAddress.forEach((function(a){var o=t.getCords360(a.longitude,a.latitude);a.forecast=e.result.coordinates.find((function(t){return t[0]===o[0]&&t[1]===o[1]}))[2]})),t.setData({longitude:a.globalData.longitude.toFixed(2),latitude:a.globalData.latitude.toFixed(2),forecast:i,ovtime:new Date(e.result["Forecast Time"]).Format("yyyy-MM-dd hh:mm"),obsAddress:t.data.obsAddress})}))})).catch((function(t){}))},getCords360:function(t,a){var e=(t+360)%360,o=(a+360)%360;return[Math.round(e),Math.round(o)]},getLocationByLonglat:function(e,o){var n=this;n.setData({locationname:"",city:""}),t.reverseGeocoder({location:{latitude:e,longitude:o},success:function(t){getApp().globalData.locationname=t.result.formatted_addresses?t.result.formatted_addresses.recommend:t.result.address,getApp().globalData.city=t.result.address_component.city,n.setData({locationname:a.globalData.locationname,city:a.globalData.city}),n.history_storage()}})},history_storage:function(){var t={city:a.globalData.city,locationname:a.globalData.locationname,latitude:a.globalData.latitude,longitude:a.globalData.longitude};if(wx.getStorageSync("history").length>0&&wx.getStorageSync("history").length<5){var e=wx.getStorageSync("history").findIndex((function(a){return a.locationname==t.locationname}));e<0?(history=wx.getStorageSync("history").concat(t),wx.setStorageSync("history",history)):(history=wx.getStorageSync("history"),history.splice(e,1),history=history.concat(t),wx.setStorageSync("history",history))}else if(wx.getStorageSync("history").length>=5){var o=wx.getStorageSync("history").findIndex((function(a){return a.locationname==t.locationname}));o>-1?(history=wx.getStorageSync("history"),history.splice(o,1),history=history.concat(t),wx.setStorageSync("history",history)):(history=wx.getStorageSync("history"),history.splice(0,1),history=history.concat(t),wx.setStorageSync("history",history))}else history=history.concat(t),wx.setStorageSync("history",history)},onLoad:function(a){this.imgLoader=new e(this),t=new o({key:"6DCBZ-AYZC3-ATE3O-YPOB5-MZ7LQ-QIBJ2"});this.getcontent();var n=new Date;this.setData({loadtime:n.Format("yyyy/MM/dd hh:mm")})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.refreshImage(),wx.stopPullDownRefresh({success:function(t){}})},onReachBottom:function(){},onShareAppMessage:function(){return{title:"极光预报丨天文通极光概率预报图像",desc:"查询实时极光概率预报图像，观测极光的好助手",path:"/pages/toolbox/aurora",imageUrl:this.data.contenturl}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/aurora.js'});require("pages/toolbox/aurora.js");