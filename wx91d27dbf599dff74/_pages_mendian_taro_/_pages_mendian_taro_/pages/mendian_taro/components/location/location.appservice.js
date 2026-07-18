$gwx23_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_23 || [];
function gz$gwx23_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_23=true;
var x=['./pages/mendian_taro/components/location/location.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_23_1()
var cWH=_v()
_(r,cWH)
if(_oz(z,0,e,s,gg)){cWH.wxVkey=1
}
cWH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/location/location.wxml'] = [$gwx23_XC_23, './pages/mendian_taro/components/location/location.wxml'];else __wxAppCode__['pages/mendian_taro/components/location/location.wxml'] = $gwx23_XC_23( './pages/mendian_taro/components/location/location.wxml' );
	;__wxRoute = "pages/mendian_taro/components/location/location";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/location/location.js";define("pages/mendian_taro/components/location/location.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var s in o)Object.prototype.hasOwnProperty.call(o,s)&&(t[s]=o[s])}return t},e=require("../../utils/locationHelper"),o=require("../../model/basedata");new(require("../../../../bases/component").JDComponent)({properties:{defaultText:String,position:String,theme:String,showAll:{type:Boolean,value:!1}},data:{noAuthorize:!1,needUpdate:!0,hasAddressError:!1,storeInfo:{},addressText:"请选择配送地址",hasCacheAddress:!1,cacheAddress:{},isShowTips:!1,hasShowErrorPopup:!1,style:{position:"",backgroundColor:"",textColor:""}},attached:function(){var e={position:this.data.position?"justify-content:"+this.data.position:""};switch(this.data.theme){case"black":e=t({},e,{backgroundColor:"background-color:transparent",textColor:"color: #262626"})}this.setData({style:e,noAuthorize:(0,o.getGlobalData)().noLocationAuthorize}),this.data.noAuthorize?this.updateAddressText("请选择配送地址"):this.updateAddressText(this.data.defaultText||"")},methods:{updateAddress:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.detailAddress,s=t.fourAddress,d=void 0===s?"":s,r=t.lng,a=void 0===r?"0":r,i=t.lat,n=void 0===i?"0":i,l=t.provinceId,h=void 0===l?0:l,c=t.cityId,u=void 0===c?0:c,p=t.countyId,A=void 0===p?0:p,v=t.townId,g=void 0===v?0:v,f=this.data.defaultText||"您的收货地址不在配送范围内，请重新选择";(0,o.setGlobalData)({orderLng:a,orderLat:n,locationId:h+"-"+u+"-"+A+"-"+g,addressText:e||d.replace(/_/g,"")}),this.updateAddressText(e||d||f),this.triggerEvent("updateAddressHandler")},updateAddressText:function(t){t&&this.setData({addressText:t})},addressClick:function(){this.openSelectAddress(),this.triggerEvent("locationClick")},openSelectAddress:function(){var t=this;this.data.showAll,(0,e.showAddressSelectPage)().then(function(e){e&&e.hasOwnProperty("provinceId")&&t.updateAddress(e)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/location/location.js'});require("pages/mendian_taro/components/location/location.js");