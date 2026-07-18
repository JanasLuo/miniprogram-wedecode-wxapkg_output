$gwx23_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_1 || [];
function gz$gwx23_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'adid']])
Z([[7],[3,'areaid']])
Z([3,'onCloseAddress'])
Z([3,'onSwitchAddress'])
Z([[7],[3,'latitude']])
Z([[7],[3,'longitude']])
Z([1,2])
Z([[7],[3,'shopParams']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_1=true;
var x=['./pages/mendian_taro/components/address/address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_1_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'address-layer',['loadAddressList',-1,'showClose',-1,'adid',1,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'latitude',4,'longitude',5,'mode',6,'shopParams',7,'showAddressLayerFlag',8],[],e,s,gg)
_(xC,oD)
}
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/address/address.wxml'] = [$gwx23_XC_1, './pages/mendian_taro/components/address/address.wxml'];else __wxAppCode__['pages/mendian_taro/components/address/address.wxml'] = $gwx23_XC_1( './pages/mendian_taro/components/address/address.wxml' );
	;__wxRoute = "pages/mendian_taro/components/address/address";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/address/address.js";define("pages/mendian_taro/components/address/address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},t=require("../../../../bases/component"),a=require("../../utils/util"),n=require("../../model/basedata"),s=require("../../utils/locationHelper"),d=null;new t.JDComponent({data:{visible:!1,adid:"",areaid:"",thisPagePath:"",longitude:0,latitude:0,shopParams:{venderid:null,shopid:null,shoptype:null}},lifetimes:{ready:function(){this.initData(),this.setAddrData(),this.initEvent()}},methods:{initEvent:function(){var e=this,t=getApp().event;t.on("mendianStore:address_show",function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.data.thisPagePath==(0,a.getCurrentPagePath)()&&(t.next&&(d=t.next),e.setAddrData().then(function(){return e.openAddress()}).catch(function(){return e.openAddress()}))}),t.on("mendianStore:address_hide",function(){e.data.thisPagePath==(0,a.getCurrentPagePath)()&&e.hideAddress()})},initData:function(){this.setData(e({thisPagePath:(0,a.getCurrentPagePath)()},this.getShopParams()))},setAddrData:function(){var t=this;return(0,s.getAddress)().then(function(n){var s=n.addressId,d=n.areaId,i=n.lng,r=n.lat;t.setData(e({thisPagePath:(0,a.getCurrentPagePath)(),adid:s,areaid:d,longitude:i,latitude:r},t.getShopParams()))})},getShopParams:function(){var e=(0,n.getGlobalData)();return{shopParams:{venderid:e.venderId,shopid:e.storeId,shoptype:e.venderSource}}},openAddress:function(){this.setData({visible:!0})},hideAddress:function(){this.setData({visible:!1}),d=null},onSwitchAddress:function(e){var t=e.detail,a=t.areaId,n=t.addressName,i=t.coordinate,r=t.areaName,o=t.addrName,h=i.split(","),u=a.split("_");(0,s.saveLBSAddress)(e.detail),d&&d({detailAddress:n||o,fourAddress:r,lng:h[1],lat:h[2],provinceId:u[0],cityId:u[1],countyId:u[2],townId:u[3]})},onCloseAddress:function(e){this.hideAddress()}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/address/address.js'});require("pages/mendian_taro/components/address/address.js");