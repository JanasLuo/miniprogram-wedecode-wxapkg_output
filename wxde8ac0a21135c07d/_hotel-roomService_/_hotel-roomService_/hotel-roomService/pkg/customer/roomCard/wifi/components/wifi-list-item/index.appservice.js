$gwx34_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_102 || [];
function gz$gwx34_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wifi-row'])
Z([3,'connectWifi'])
Z([3,'wifi-info'])
Z([[6],[[7],[3,'wifiInfo']],[3,'roomNo']])
Z([[2,'!'],[[7],[3,'lowApp']]])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_102=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_102_1()
var tSAB=_n('view')
_rz(z,tSAB,'class',0,e,s,gg)
var bUAB=_mz(z,'view',['catch:tap',1,'class',1],[],e,s,gg)
var oVAB=_v()
_(bUAB,oVAB)
if(_oz(z,3,e,s,gg)){oVAB.wxVkey=1
}
oVAB.wxXCkey=1
_(tSAB,bUAB)
var eTAB=_v()
_(tSAB,eTAB)
if(_oz(z,4,e,s,gg)){eTAB.wxVkey=1
}
eTAB.wxXCkey=1
_(r,tSAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.wxml'] = [$gwx34_XC_102, './hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.wxml'] = $gwx34_XC_102( './hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js"),t=require("../configs/utils");Component({properties:{wifiInfo:Object,connectStatus:String,lowApp:Boolean,fromSearch:{type:Boolean,default:!1}},methods:{copyPwd:function(){(0,t.setClipboardData)(this.data.wifiInfo.wifiPwd).then((function(){i.bridge.invoke("showToast",{title:"密码已复制",icon:"none",duration:1e3})})),this.triggerEvent("show-copy-dialog",{roomNo:this.data.wifiInfo.roomNo,wifiName:this.data.wifiInfo.wifiName,wifiPwd:this.data.wifiInfo.wifiPwd});var e=(0,i.getWifiStatusType)(this.data.connectStatus);this.data.lowApp||this.data.fromSearch||("success"===e||"fake"===e?this.triggerEvent("successWifiListClick",{button_name:"2"}):"fail"===e?this.triggerEvent("failWifiListClick",{button_name:"2"}):"break"===e&&this.triggerEvent("breakWifiClick",{button_name:"2",status:this.data.connectStatus}))},connectWifi:function(){this.data.lowApp||this.triggerEvent("connect-wifi",this.data.wifiInfo)}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/components/wifi-list-item/index.js");