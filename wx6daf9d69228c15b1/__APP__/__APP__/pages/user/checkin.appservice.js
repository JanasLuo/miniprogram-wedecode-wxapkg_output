$gwx_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_43 || [];
function gz$gwx_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'打卡'])
Z([[2,'!'],[[7],[3,'now_weather']]])
Z([3,'padding board margin bg-subblue flex flex-direction align-center justify-between'])
Z([[2,'>='],[[7],[3,'moonlight']],[1,0]])
Z([[6],[[7],[3,'now_weather']],[3,'now']])
Z([3,'flex align-center justify-around'])
Z([[7],[3,'canCheckin']])
Z(z[16])
Z(z[16])
Z([[6],[[7],[3,'checkHistory']],[3,'length']])
Z([3,'margin flex flex-direction align-center bg-subblue text-white-50 radius text-df'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'checkinList']])
Z([[2,'<'],[[7],[3,'idx']],[[7],[3,'showCount']]])
Z([[2,'=='],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'checkinList']],[3,'length']],[1,1]]])
Z([[2,'!'],[[6],[[7],[3,'checkinList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_43=true;
var x=['./pages/user/checkin.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_43_1()
var hAN=_n('view')
_rz(z,hAN,'class',0,e,s,gg)
var oDN=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(hAN,oDN)
var oBN=_v()
_(hAN,oBN)
if(_oz(z,11,e,s,gg)){oBN.wxVkey=1
}
else{oBN.wxVkey=2
var lEN=_n('view')
_rz(z,lEN,'class',12,e,s,gg)
var aFN=_v()
_(lEN,aFN)
if(_oz(z,13,e,s,gg)){aFN.wxVkey=1
}
var tGN=_v()
_(lEN,tGN)
if(_oz(z,14,e,s,gg)){tGN.wxVkey=1
}
var eHN=_n('view')
_rz(z,eHN,'class',15,e,s,gg)
var bIN=_v()
_(eHN,bIN)
if(_oz(z,16,e,s,gg)){bIN.wxVkey=1
}
var oJN=_v()
_(eHN,oJN)
if(_oz(z,17,e,s,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(eHN,xKN)
if(_oz(z,18,e,s,gg)){xKN.wxVkey=1
}
bIN.wxXCkey=1
oJN.wxXCkey=1
xKN.wxXCkey=1
_(lEN,eHN)
aFN.wxXCkey=1
tGN.wxXCkey=1
_(oBN,lEN)
}
var cCN=_v()
_(hAN,cCN)
if(_oz(z,19,e,s,gg)){cCN.wxVkey=1
}
var oLN=_n('view')
_rz(z,oLN,'class',20,e,s,gg)
var cNN=_v()
_(oLN,cNN)
var hON=function(cQN,oPN,oRN,gg){
var aTN=_v()
_(oRN,aTN)
if(_oz(z,24,cQN,oPN,gg)){aTN.wxVkey=1
}
var tUN=_v()
_(oRN,tUN)
if(_oz(z,25,cQN,oPN,gg)){tUN.wxVkey=1
}
aTN.wxXCkey=1
tUN.wxXCkey=1
return oRN
}
cNN.wxXCkey=2
_2z(z,23,hON,e,s,gg,cNN,'item','idx','')
var fMN=_v()
_(oLN,fMN)
if(_oz(z,26,e,s,gg)){fMN.wxVkey=1
}
fMN.wxXCkey=1
_(hAN,oLN)
oBN.wxXCkey=1
cCN.wxXCkey=1
_(r,hAN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/user/checkin.wxml'] = [$gwx_XC_43, './pages/user/checkin.wxml'];else __wxAppCode__['pages/user/checkin.wxml'] = $gwx_XC_43( './pages/user/checkin.wxml' );
	;__wxRoute = "pages/user/checkin";__wxRouteBegin = true;__wxAppCurrentFile__="pages/user/checkin.js";define("pages/user/checkin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a,t=getApp(),e=require("../../E4124953E2B8798C82742154E45C92E0.js"),n=require("../../F2DFF927E2B8798C94B99120A3DB92E0.js"),o=[];Page({data:{locationname:"",loadtime:"",canCheckin:!1,checkinLoading:!1,checkinListCount:0,showCount:30},getWeatherHistory:function(){var a=this,e=0,n=0,o=0,i=0,c=0;wx.cloud.init({env:"twt01-e8d668"}),wx.cloud.database({env:"twt01-e8d668"}).collection("usercheckin").where({_openid:t.globalData.openid}).orderBy("date","desc").get({success:function(t){console.log(t),t.data.forEach((function(t){var s=a.now_weathericon(t.weather.icon);101==s||104==s?e++:302==s||300==s||305==s||350==s||404==s?o++:500==s||503==s?i++:400==s?c++:n++})),a.setData({checkHistory:{length:t.data.length,cloud:e,wind:i,rain:o,sun:n,snow:c,per:Math.round(n/t.data.length*100)}})}})},getcontent:function(){var a=(new Date).Format("yyyy/MM/dd hh:mm:ss"),e=t.globalData.locationname;this.setData({loadtime:a,locationname:e}),this.http_hefeng(),this.moonphase(),this.getCheckList()},http_openweather_current:function(){var a=this;wx.request({url:t.globalData.api+"/owm/now/"+t.globalData.latitude+"/"+t.globalData.longitude,success:function(t){"200"==t.data.cod?a.setData({now_weather:{now:{temp:Math.round(t.data.main.temp),feelsLike:Math.round(t.data.main.feels_like),cloud:Math.round(t.data.clouds.all),vis:Math.round(t.data.visibility/1e3),humidity:Math.round(t.data.main.humidity),dew:Math.round(t.data.main.temp-100*(1-t.data.main.humidity/100)/5),windDir:t.data.wind.deg+"°",windSpeed:Math.round(3.6*t.data.wind.speed),pressure:Math.round(t.data.main.pressure),precip:t.data.rain?JSON.stringify(t.data.rain).substr(7):0,text:t.data.weather[0].description}},now_weathericon:"../../images/15days/"+t.data.weather[0].icon+".png"}):a.http_hefeng()},fail:function(){}})},http_hefeng:function(){var a=this;a.setData({now_weather:null,now_weathericon:null}),wx.request({url:"https://devapi.heweather.net/v7/weather/now?location="+t.globalData.longitude+","+t.globalData.latitude+"&key="+t.globalData.he_key[parseInt((100*Math.random()%1).toFixed(0))],enableCache:!0,cacheExpireTime:300,header:{"content-type":"application/json"},success:function(t){"200"===t.data.code?a.setData({now_weather:t.data,now_weathericon:"../../images/now_weather/"+a.now_weathericon(t.data.now.icon)+".png"}):(a.http_openweather_current(),console.log("获取实时天气失败，请参考其它预报信息"))},fail:function(){wx.showToast({title:"获取实时天气失败，请参考其它预报信息",icon:"none",duration:2e3})},complete:function(){}})},now_weathericon:function(a){switch(a){case"101":case"102":a="101";break;case"104":case"154":a="104";break;case"302":case"303":case"304":a="302";break;case"300":case"301":a="300";break;case"350":case"351":a="350";break;case"305":case"309":case"314":case"306":case"315":case"399":case"313":case"308":case"307":case"310":case"311":case"312":case"316":case"317":case"318":a="305";break;case"404":case"405":case"406":case"456":a="404";break;case"500":case"501":case"514":case"515":case"509":case"510":case"502":case"511":case"512":case"513":a="500";break;case"503":case"504":case"507":case"508":a="503";break;case"400":case"407":case"457":case"408":case"401":case"499":case"409":case"402":case"403":case"410":a="400"}return a},moonphase:function(){var a,t=n.MoonPhase(new Date(this.data.loadtime))/360,e=n.Illumination("Moon",new Date(this.data.loadtime));a=t<.03||t>.98?"新月":t<.24?"蛾眉月":t<.27?"上弦月":t<.47?"渐盈凸月":t<.52?"满月":t<.73?"渐亏凸月":t<.76?"下弦月":"残月";var o=Math.round(32*t),i=Math.round(100*e.phase_fraction);this.setData({moonname:a,moonphase:o,moonlight:i})},getLocationByLonglat:function(e,n){var o=this;o.setData({locationname:"",city:""}),a.reverseGeocoder({location:{latitude:e,longitude:n},success:function(a){console.log(a),getApp().globalData.locationname=a.result.formatted_addresses?a.result.formatted_addresses.recommend:a.result.address,getApp().globalData.city=a.result.address_component.city,o.setData({locationname:t.globalData.locationname,city:t.globalData.city}),o.history_storage()},fail:function(a){console.log(a)},complete:function(){o.getcontent()}})},history_storage:function(){var a={city:t.globalData.city,locationname:t.globalData.locationname,latitude:t.globalData.latitude,longitude:t.globalData.longitude};if(wx.getStorageSync("history").length>0&&wx.getStorageSync("history").length<5){var e=wx.getStorageSync("history").findIndex((function(t){return t.locationname==a.locationname}));e<0?(o=wx.getStorageSync("history").concat(a),wx.setStorageSync("history",o)):((o=wx.getStorageSync("history")).splice(e,1),o=o.concat(a),wx.setStorageSync("history",o))}else if(wx.getStorageSync("history").length>=5){var n=wx.getStorageSync("history").findIndex((function(t){return t.locationname==a.locationname}));n>-1?((o=wx.getStorageSync("history")).splice(n,1),o=o.concat(a),wx.setStorageSync("history",o)):((o=wx.getStorageSync("history")).splice(0,1),o=o.concat(a),wx.setStorageSync("history",o))}else o=o.concat(a),wx.setStorageSync("history",o)},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/user/index"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},getMyCheckin:function(){var a=this;return new Promise((function(e,n){var o=a;wx.cloud.database({env:"twt01-e8d668"}).collection("usercheckin").where({_openid:t.globalData.openid,date:(new Date).Format("yyyy/MM/dd")}).get().then((function(a){o.setData({checkinLoading:!1}),0==a.data.length?(o.setData({canCheckin:!0}),o.getcontent(),e()):(o.setData({canCheckin:!1,locationname:a.data[0].locationname,moonphase:a.data[0].moonphase,moonlight:a.data[0].moonlight,loadtime:new Date(a.data[0].time).Format("yyyy/MM/dd hh:mm:ss"),now_weather:{now:a.data[0].weather},now_weathericon:a.data[0].weathericon}),e())}))}))},getCheckList:function(){var a=this;wx.cloud.init({env:"twt01-e8d668"}),a.setData({userinfo:t.globalData.userinfo}),wx.cloud.callFunction({name:"getCheckinList",data:{date:(new Date).Format("yyyy/MM/dd")},success:function(t){t.result.list.forEach((function(a){a.time=new Date(a.time).Format("hh:mm")})),a.setData({checkinList:t.result.list,checkinListCount:t.result.list.length})}}),a.getWeatherHistory()},checkin:function(){var a=this;console.log("打卡"),wx.cloud.init({env:"twt01-e8d668"});var e=wx.cloud.database({env:"twt01-e8d668"}),n=e.command;t.globalData.userinfo.update&&0==a.data.checkinLoading?(a.setData({checkinLoading:!0}),e.collection("usercheckin").add({data:{time:new Date(a.data.loadtime).getTime(),date:new Date(a.data.loadtime).Format("yyyy/MM/dd"),weather:a.data.now_weather.now,locationname:a.data.locationname,lat:t.globalData.latitude,lon:t.globalData.longitude,weathericon:a.data.now_weathericon,moonphase:a.data.moonphase,moonlight:a.data.moonlight},success:function(o){e.collection("userinfo").doc(t.globalData.openid).update({data:{points:n.inc(1),checkCount:n.inc(1)},success:function(t){a.getMyCheckin().then((function(t){a.refreshUserinfo(),wx.showToast({title:"打卡成功，宇宙币 +1",icon:"none"}),console.log("打卡完刷新信息"),a.getCheckList()}))}})}})):(wx.showToast({title:"请确保授权登陆成功后操作"}),wx.navigateTo({url:"/pages/user/login"}))},refreshUserinfo:function(){var a=this;wx.cloud.init({env:"twt01-e8d668"});var e=wx.cloud.database({env:"twt01-e8d668"});e.command;e.collection("userinfo").where({_id:t.globalData.openid}).get().then((function(e){console.log(e),e.data.length>0&&(getApp().globalData.userinfo=e.data[0],wx.setStorageSync("userInfo",t.globalData.userinfo),a.setData({userinfo:t.globalData.userinfo}))}))},onLoad:function(n){var o=this;wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var i=this;wx.cloud.init({env:"twt01-e8d668"}),a=new e({key:t.globalData.qqmap_key||"6DCBZ-AYZC3-ATE3O-YPOB5-MZ7LQ-QIBJ2"}),i.getMyCheckin().then((function(a){0==a&&(null==n.lon?""==t.globalData.locationname?t.hasLoad().then((function(a){console.log("从首页获取了全局定位",t.globalData.latitude,t.globalData.longitude),i.getLocationByLonglat(t.globalData.latitude,t.globalData.longitude)})):o.getcontent():(getApp().globalData.latitude=parseFloat(n.lat),getApp().globalData.longitude=parseFloat(n.lon),getApp().globalData.locationname=decodeURIComponent(n.name),o.getcontent()))}))},onReady:function(){},onShow:function(){this.getCheckList()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.setData({showCount:this.data.showCount+20})},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/user/checkin.js'});require("pages/user/checkin.js");