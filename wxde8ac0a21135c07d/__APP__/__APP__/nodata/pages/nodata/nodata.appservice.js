$gwx_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_47 || [];
function gz$gwx_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'../../../dynamic/weak-network.svg'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_47=true;
var x=['./nodata/pages/nodata/nodata.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_47_1()
var b3O=_n('image')
_rz(z,b3O,'src',0,e,s,gg)
_(r,b3O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['nodata/pages/nodata/nodata.wxml'] = [$gwx_XC_47, './nodata/pages/nodata/nodata.wxml'];else __wxAppCode__['nodata/pages/nodata/nodata.wxml'] = $gwx_XC_47( './nodata/pages/nodata/nodata.wxml' );
	;__wxRoute = "nodata/pages/nodata/nodata";__wxRouteBegin = true;__wxAppCurrentFile__="nodata/pages/nodata/nodata.js";define("nodata/pages/nodata/nodata.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t,e,a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,o=require("../../../utils/cat.js").page,i=getApp(),n=require("../../../utils/lx.js"),s=require("../../../utils/util.js"),r={getLocation:{info:"获取定位失败，请打开定位权限，或者检查网络环境",infoErr:"",btnTxt:"打开定位权限",eventName:"getLocation",extTips:"小程序定位依赖微信的定位功能，您的微信可能没有定位权限"},chooseLocation:{info:"选择地理位置失败，请打开定位权限，或者检查网络环境",infoErr:"",btnTxt:"打开定位权限",eventName:"getLocation",extTips:"小程序定位依赖微信的定位功能，您的微信可能没有定位权限"},networkData:{info:"无法连接网络，请检查网络环境",btnTxt:"点击重试",eventName:"getNetworkData"},cityInfoData:{info:"获取城市信息失败，请点击重试",btnTxt:"点击重试",eventName:"getCityInfo"}},c={getLocation:"scope.userLocation",chooseLocation:"scope.userLocation",getUserInfo:"scope.userInfo",saveImageToPhotosAlbum:"scope.writePhotosAlbum",saveVideoToPhotosAlbum:"scope.writePhotosAlbum"};o({data:{tempData:null,formalData:null,isSend:!0,backUrl:"",defaultBackUrl:"/index/pages/mt/mt",showExtTips:!1,ready:!1,defaultData:{title:"您的网络似乎不太好",secondTitle:"请检查网络设置或稍后重试",btnText:"重试"}},onReady:function(){},onShow:function(){t=(new Date).getTime()-0,i.lxPvReport(s.getCid(),{cause:e})},onHide:function(){n.pageDisappear({duration:(new Date).getTime()-t})},onLoad:function(t){var o=c[t.type]?"openSetting":t.type,i=t.type,n=t.backUrl,l=void 0===n?"":n;try{l=decodeURIComponent(l)||this.data.defaultBackUrl}catch(t){l=this.data.defaultBackUrl}switch(this.setData({errorType:o,funcName:i,backUrl:l}),o){case"openSetting":s.canIUse("getSetting")&&a.getSetting({success:this.checkSetting}),this.setData({formalData:r[i]}),e="location";break;case"network":this.setData({formalData:r.networkData}),e="network";break;case"cityInfo":this.setData({formalData:r.cityInfoData}),e="cityInfo";break;default:this.setData({formalData:r.openSetting}),e="location"}},reattempt:function(){n.moduleClick("b_6oqa2zxx"),this.data.backUrl?this.data.backUrl.startsWith("/index/pages/mt/mt")?a.reLaunch({url:this.data.backUrl}):a.redirectTo({url:this.data.backUrl}):a.reLaunch({url:this.data.defaultBackUrl})}});
},{isPage:true,isComponent:true,currentFile:'nodata/pages/nodata/nodata.js'});require("nodata/pages/nodata/nodata.js");