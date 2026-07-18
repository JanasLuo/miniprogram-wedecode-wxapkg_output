$gwx34_XC_96=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_96 || [];
function gz$gwx34_XC_96_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_96_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_96_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_96_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stop'])
Z([3,'modal-box'])
Z([3,'modal-content'])
Z([[7],[3,'showFakeText']])
Z([3,'item'])
Z([[7],[3,'trimedWifiInfo']])
Z([[6],[[7],[3,'item']],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_96_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_96_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_96=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_96=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_96_1()
var cI0=_mz(z,'view',['catch:touchmove',0,'class',1],[],e,s,gg)
var oJ0=_n('view')
_rz(z,oJ0,'class',2,e,s,gg)
var lK0=_v()
_(oJ0,lK0)
if(_oz(z,3,e,s,gg)){lK0.wxVkey=1
}
var aL0=_v()
_(oJ0,aL0)
var tM0=function(bO0,eN0,oP0,gg){
var oR0=_v()
_(oP0,oR0)
if(_oz(z,6,bO0,eN0,gg)){oR0.wxVkey=1
}
oR0.wxXCkey=1
return oP0
}
aL0.wxXCkey=2
_2z(z,5,tM0,e,s,gg,aL0,'item','index','')
lK0.wxXCkey=1
_(cI0,oJ0)
_(r,cI0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_96";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_96();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.wxml'] = [$gwx34_XC_96, './hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.wxml'] = $gwx34_XC_96( './hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../configs/constant");Component({properties:{wifiInfo:Object,connectStatus:{type:Number,observer:function(i){this.setData({showFakeText:i===t.wifiStatusCodeMap.fakeConnectKnownWifi})}}},data:{trimedWifiInfo:[],showFakeText:!1},lifetimes:{attached:function(){this.setData({trimedWifiInfo:[{key:"roomNo",label:"房间号",value:this.data.wifiInfo.roomNo||""},{key:"wifiName",label:"Wi-Fi",value:this.data.wifiInfo.wifiName||""},{key:"wifiPwd",label:"密码",value:this.data.wifiInfo.wifiPwd||""}]})}},methods:{stop:function(){return!1},cancel:function(){this.triggerEvent("close-copy-dialog")},btnClick:function(){this.triggerEvent("copyWifiModalClick"),i.connectWifi({SSID:this.data.wifiInfo.wifiName,password:this.data.wifiInfo.wifiPwd,maunal:!0})}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/components/copy-pwd-dialog/index.js");