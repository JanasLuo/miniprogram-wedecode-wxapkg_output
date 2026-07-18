$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];
function gz$gwx_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#2a2a52'])
Z([3,'#1e1e36'])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'卫星云图'])
Z([[8],'imgLoadList',[[7],[3,'imgLoadList']]])
Z([3,'img-loader'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./pages/cloud/cloud.wxml','../../utils/img-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var xOC=e_[x[0]].i
var oPC=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,oPC)
_ai(xOC,x[1],e_,x[0],4,2)
var fQC=_v()
_(r,fQC)
var cRC=_oz(z,11,e,s,gg)
var hSC=_gd(x[0],cRC,e_,d_)
if(hSC){
var oTC=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
fQC.wxXCkey=3
hSC(oTC,oTC,fQC,gg)
gg.f=cur_globalf
}
else _w(cRC,x[0],5,14)
xOC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cloud/cloud.wxml'] = [$gwx_XC_6, './pages/cloud/cloud.wxml'];else __wxAppCode__['pages/cloud/cloud.wxml'] = $gwx_XC_6( './pages/cloud/cloud.wxml' );
	;__wxRoute = "pages/cloud/cloud";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cloud/cloud.js";define("pages/cloud/cloud.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=require("../../utils/img-loader.js");Page({data:{StatusBar:a.globalData.StatusBar,CustomBar:a.globalData.CustomBar,timer1:!1,cloudimageurl:[],imgalist:["http://img.nsmc.org.cn/CLOUDIMAGE/FY4B/AGRI/GCLR/FY4B_REGC_GCLR.JPG?"+Math.round((new Date).getTime()/3e5)],radarimageurl:"",imgalist_radar:[],cloudimagename:["风云4号","Himawari-8号","风云2号","天安南2号"],cloudimagedesc:["FY4B真彩色云图","向日葵8号云图","FY2H彩色云图","GK2A彩色增强云图"],cloudimageclass:["cloud-image-1","cloud-image-2","cloud-image-3","cloud-image-4"],TabCur:0,scrollLeft:0,radarname:["全国","东北","华北","华东","华中","华南","西南","西北"],radarclass:["ACHN","ANEC","ANCN","AECN","ACCN","ASCN","ASWC","ANWC"],TabCurRadar:0,scrollLeftRadar:0,weathername:["能见度","风场","强降水","气温","地闪"],weatherclass:["APWF","STFC","WEAP","STFC","WEAP"],weatherclass_full:["/SEVP_NMC_APWF_SOB_EQ2_ACHN_L89_P9_","/SEVP_NMC_STFC_SFER_EDA_ACHN_L88_PB_","/SEVP_NMC_WEAP_SOB_EAR_ACHN_L88_PE_","/SEVP_NMC_STFC_SFER_ET0_ACHN_L88_PB_","/SEVP_NMC_WEAP_SOB_ELTN_ACHN_LNO_PE_"],TabCurWeather:0,scrollLeftWeather:0},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/index/index"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},tabSelect:function(a){console.log(this.data.cloudimageurl[a.currentTarget.dataset.id]),this.setData({TabCur:a.currentTarget.dataset.id,scrollLeft:60*(a.currentTarget.dataset.id-1),imgalist:[this.data.cloudimageurl[a.currentTarget.dataset.id]]}),wx.showLoading({title:"玩命加载中...",mask:!0}),this.imgLoader.load(this.data.cloudimageurl[this.data.TabCur],(function(a,t){console.log("图片加载完成",a,t.src,t.width,t.height),wx.hideLoading()}))},tabSelectRadar:function(a){this.setData({TabCurRadar:a.currentTarget.dataset.id,scrollLeftRadar:60*(a.currentTarget.dataset.id-1)}),wx.showLoading({title:"玩命加载中...",mask:!0}),this.radar()},tabSelectWeather:function(a){this.setData({TabCurWeather:a.currentTarget.dataset.id,scrollLeftWeather:60*(a.currentTarget.dataset.id-1)}),wx.showLoading({title:"玩命加载中...",mask:!0}),this.weather()},setcloudimageurl:function(){this.setData({cloudimageurl:["http://img.nsmc.org.cn/CLOUDIMAGE/FY4B/AGRI/GCLR/FY4B_REGC_GCLR.JPG?"+Math.round((new Date).getTime()/3e5),"https://www.cwa.gov.tw/Data/satellite/LCC_VIS_TRGB_1000/LCC_VIS_TRGB_1000.jpg","https://img.nsmc.org.cn/CLOUDIMAGE/FY2H/GLL/FY2H_ETV_SEC_GLB.jpg?"+Math.round((new Date).getTime()/3e5),"https://www.weather.go.kr/repositary/image/sat/gk2a/EA/gk2a_ami_le1b_rgb-daynight_ea020lc_"+new Date(new Date((new Date).getFullYear(),(new Date).getMonth(),(new Date).getDate(),(new Date).getHours(),10*parseInt((new Date).getMinutes()/10)-20).getTime()+60*(new Date).getTimezoneOffset()*1e3).Format("yyyyMMddhhmm")+".thn.png"]})},onLoad:function(a){this.imgLoader=new t(this);this.setcloudimageurl(),wx.showLoading({title:"玩命加载中...",mask:!0}),this.imgLoader.load(this.data.cloudimageurl[this.data.TabCur],(function(a,t){console.log("图片加载完成",a,t.src,t.width,t.height),wx.hideLoading()})),this.radar(),this.weather()},radar:function(){var a=this;wx.showLoading({title:"图片加载中"});var t=new Date;t=new Date(t.getTime());var e=new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),6*parseInt(t.getMinutes()/6)-12);new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),6*parseInt(t.getMinutes()/6)-12);var r="http://image.nmc.cn/product/"+(e=new Date(e.getTime()+60*e.getTimezoneOffset()*1e3)).Format("yyyy/MM/dd/")+"RDCP/SEVP_AOC_RDCP_SLDAS3_ECREF_"+a.data.radarclass[a.data.TabCurRadar]+"_L88_PI_"+e.Format("yyyyMMddhhmm")+"00000.PNG";console.log(r);var i="http://image.nmc.cn/product/"+e.Format("yyyy/MM/dd/")+"RDCP/SEVP_AOC_RDCP_SLDAS3_ECREF_"+a.data.radarclass[a.data.TabCurRadar]+"_L88_PI_"+e.Format("yyyyMMddhhmm")+"00000.PNG";a.setData({radarimageurl:r,imgalist_radar:[i]}),this.imgLoader.load(this.data.radarimageurl,(function(r,i){if(console.log("图片加载完成",r,i.src,i.width,i.height),null==i.width){e=new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),6*parseInt(t.getMinutes()/6)-18),new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),6*parseInt(t.getMinutes()/6)-18);var d="http://image.nmc.cn/product/"+e.Format("yyyy/MM/dd/")+"RDCP/SEVP_AOC_RDCP_SLDAS_EBREF_"+a.data.radarclass[a.data.TabCurRadar]+"_L88_PI_"+e.Format("yyyyMMddhhmm")+"00001.PNG",s="http://image.nmc.cn/product/"+e.Format("yyyy/MM/dd/")+"RDCP/SEVP_AOC_RDCP_SLDAS_EBREF_"+a.data.radarclass[a.data.TabCurRadar]+"_L88_PI_"+e.Format("yyyyMMddhhmm")+"00001.PNG";a.setData({radarimageurl:d,imgalist_radar:[s]})}wx.hideLoading()}))},weather:function(){var a=this;wx.showLoading({title:"图片加载中"});var t=new Date;t=new Date(t.getTime());var e=new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours()-1);new Date(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours()-1),"风场"!==a.data.weathername[a.data.TabCurWeather]&&"气温"!==a.data.weathername[a.data.TabCurWeather]||(e=new Date(e.getTime()+60*e.getTimezoneOffset()*1e3));var r="http://image.nmc.cn/product/"+e.Format("yyyy/MM/dd/")+a.data.weatherclass[a.data.TabCurWeather]+"/small"+a.data.weatherclass_full[a.data.TabCurWeather]+e.Format("yyyyMMddhhmm")+"00000.jpg",i="http://image.nmc.cn/product/"+e.Format("yyyy/MM/dd/")+a.data.weatherclass[a.data.TabCurWeather]+a.data.weatherclass_full[a.data.TabCurWeather]+e.Format("yyyyMMddhhmm")+"00000.jpg";a.setData({weatherimageurl:r,imgalist_weather:[i]}),this.imgLoader.load(this.data.weatherimageurl,(function(r,i){if(console.log("图片加载完成",r,i.src,i.width,i.height),null==i.width){e=new Date(t.getFullYear(),t.getMonth(),t.getDate()),new Date(t.getFullYear(),t.getMonth(),t.getDate());var d="http://image.nmc.cn/product/"+e.Format("yyyy/MM/dd/")+a.data.weatherclass[a.data.TabCurWeather]+"/small"+a.data.weatherclass_full[a.data.TabCurWeather]+e.Format("yyyyMMddhhmm")+"00000.jpg",s="http://image.nmc.cn/product/"+e.Format("yyyy/MM/dd/")+a.data.weatherclass[a.data.TabCurWeather]+a.data.weatherclass_full[a.data.TabCurWeather]+e.Format("yyyyMMddhhmm")+"00000.jpg";a.setData({weatherimageurl:d,imgalist_weather:[s]})}wx.hideLoading()}))},onShareAppMessage:function(){return{title:"天文通高清卫星云图",desc:this.data.cloudimagename+"高清真实色卫星云图",path:"/pages/cloud/cloud",imageUrl:this.data.cloudimageurl[this.data.TabCur]}},previewImage:function(a){var t=a.target.dataset.src;"https://www.cwa.gov.tw/Data/satellite/LCC_VIS_TRGB_1000/LCC_VIS_TRGB_1000.jpg"===t&&(t="https://www.cwa.gov.tw/Data/satellite/LCC_VIS_TRGB_2750/LCC_VIS_TRGB_2750.jpg"),this.onShow(),this.imgLoader.load(this.data.imgalist[0],(function(a,t){console.log("图片加载完成",a,t.src,t.width,t.height),wx.hideLoading()})),wx.previewImage({current:t,urls:this.data.imgalist})},previewImage_radar:function(a){var t=a.target.dataset.src;this.onShow(),wx.previewImage({current:t,urls:this.data.imgalist_radar}),this.imgLoader.load(this.data.imgalist_radar,(function(a,t){console.log("图片加载完成",a,t.src,t.width,t.height),wx.hideLoading()}))},previewImage_weather:function(a){var t=a.target.dataset.src;this.onShow(),wx.previewImage({current:t,urls:this.data.imgalist_weather}),this.imgLoader.load(this.data.imgalist_weather,(function(a,t){console.log("图片加载完成",a,t.src,t.width,t.height),wx.hideLoading()}))},refreshImage:function(){this.setcloudimageurl(),wx.showLoading({title:"玩命加载中...",mask:!0}),this.imgLoader.load(this.data.cloudimageurl[this.data.TabCur],(function(a,t){console.log("图片加载完成",a,t.src,t.width,t.height),wx.hideLoading()}))},openfy2a:function(a){wx.navigateTo({url:"/pages/cloud/fy2a"})},openhimawari:function(a){wx.navigateTo({url:"/pages/cloud/himawari"})}});
},{isPage:true,isComponent:true,currentFile:'pages/cloud/cloud.js'});require("pages/cloud/cloud.js");