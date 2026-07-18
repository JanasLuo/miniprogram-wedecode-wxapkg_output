$gwx34_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_93 || [];
function gz$gwx34_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'notHotelWifi']]],[[2,'!=='],[[7],[3,'wifiStatusType']],[1,'success']]])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_93=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_93_1()
var o49=_v()
_(r,o49)
if(_oz(z,0,e,s,gg)){o49.wxVkey=1
}
o49.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.wxml'] = [$gwx34_XC_93, './hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.wxml'] = $gwx34_XC_93( './hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,i=require("../configs/constant"),s=require("../../../../../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js");function a(){return(a=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var s=arguments[i];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(t[a]=s[a])}return t}).apply(this,arguments)}var n=((t={})[i.wifiStatusCodeMap.waiting]={textWarning:!1,statusText:"Wi-Fi连接中…",statusDescription:"美团酒店正在为您连接Wi-Fi，请耐心等待～"},t[i.wifiStatusCodeMap.waitingEnsure]={textWarning:!1,statusText:"Wi-Fi连接中…",statusDescription:"美团酒店正在为您连接Wi-Fi，请耐心等待～"},t[i.wifiStatusCodeMap.reconnecting]={textWarning:!1,statusText:"Wi-Fi连接中…",statusDescription:"美团酒店正在为您连接Wi-Fi，请耐心等待～"},t[i.wifiStatusCodeMap.connectKnownWifi]={textWarning:!1,statusText:"连接成功",statusDescription:"美团酒店已为您连接Wi-Fi，请放心使用！"},t[i.wifiStatusCodeMap.fakeConnectKnownWifi]={textWarning:!0,statusText:"连接成功",statusDescription:"检测到设备仍使用流量，建议前往 [设置] 重新连接"},t[i.wifiStatusCodeMap.connectUnknownWifi]={textWarning:!1,statusText:"连接成功",statusDescription:""},t[i.wifiStatusCodeMap.connectfail]={textWarning:!1,statusText:"连接失败",statusDescription:"您可尝试以下方法进行连接"},t[i.wifiStatusCodeMap.wrongSSID]={textWarning:!1,statusText:"连接失败",statusDescription:"您可尝试以下方法进行连接"},t[i.wifiStatusCodeMap.wrongPassword]={textWarning:!1,statusText:"连接失败",statusDescription:"您可尝试以下方法进行连接"},t[i.wifiStatusCodeMap.notAuthWifi]={textWarning:!0,statusText:"尚未打开WLAN开关",statusDescription:"您可尝试以下方法进行连接"},t[i.wifiStatusCodeMap.notAuthLocation]={textWarning:!1,statusText:"尚未打开定位开关",statusDescription:"您可尝试以下方法进行连接"},t[i.wifiStatusCodeMap.notfindWifi]={textWaring:!1,statusText:"未找到匹配的Wi-Fi",statusDescription:"您可尝试以下方法进行连接"},t[i.wifiStatusCodeMap.notAuthConnect]={textWarning:!1,statusText:"连接暂停",statusDescription:"您可尝试以下方法继续连接"},t),e={waiting:"waiting-icon",success:"success-icon",fail:"fail-icon",break:"break-icon",fake:"success-icon"};Component({properties:{connectStatus:{type:Number,observer:function(t){var i=n[t];console.log(i);var o=(0,s.getWifiStatusType)(t),r=e[o];this.setData(a({},i,{iconClass:r,wifiStatusType:o}))}}},data:a({},n[i.wifiStatusCodeMap.waiting],{iconClass:e.waiting,wifiStatusType:!1})});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/components/connect-status/index.js");