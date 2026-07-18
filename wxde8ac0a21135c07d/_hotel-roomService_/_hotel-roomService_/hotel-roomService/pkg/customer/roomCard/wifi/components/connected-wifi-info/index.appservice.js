$gwx34_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_95 || [];
function gz$gwx34_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'connectedWifi']],[3,'roomNo']],[[2,'!=='],[[7],[3,'wifiStatusType']],[1,'success']]])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_95=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_95_1()
var hG0=_v()
_(r,hG0)
if(_oz(z,0,e,s,gg)){hG0.wxVkey=1
}
hG0.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'] = [$gwx34_XC_95, './hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml'] = $gwx34_XC_95( './hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js"),t=require("../configs/constant");Component({properties:{connectedWifi:{type:Object,observer:function(i){i.wifiPwd&&this.triggerEvent("lookPwdView")}},connectStatus:{type:Number,observer:function(e){e===t.wifiStatusCodeMap.connectUnknownWifi&&this.setData({notHotelWifi:!0});var o=(0,i.getWifiStatusType)(e);this.setData({wifiStatusType:o})}},notHotelWifi:{type:Boolean}},data:{ciphertext:"*********",pwdVisible:!1,notHotelWifi:!1,wifiStatusType:!1},methods:{btnClick:function(){this.triggerEvent("show-pwd-dialog",{roomNo:this.data.connectedWifi.roomNo,wifiName:this.data.connectedWifi.wifiName,wifiPwd:this.data.connectedWifi.wifiPwd}),i.bridge.invoke("setClipboardData",{_mt:{sceneToken:"dd-577a797a5b68d83f"},data:this.data.connectedWifi.wifiPwd,success:function(){i.bridge.invoke("showToast",{title:"密码已复制",icon:"none",duration:1e3})}}),this.triggerEvent("lookPwdClick")},togglePwdVisible:function(){this.setData({pwdVisible:!this.data.pwdVisible})}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/components/connected-wifi-info/index.js");