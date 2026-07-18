$gwx24_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_4 || [];
function gz$gwx24_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'addressList']])
Z([[6],[[7],[3,'receiveInfo']],[3,'id']])
Z([[6],[[7],[3,'receiveInfo']],[3,'area']])
Z([3,'closeAddressLayer'])
Z([3,'switchAddress'])
Z([[7],[3,'showAddressLayerFlag']])
Z([1,true])
Z([3,'aXTnlPs6k5B1KoreYZ73wH2SJkR84ZJ2MI34FSsfv+E\x3d'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_4=true;
var x=['./pages/item_v2/subPackages/components/noticeForm/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_4_1()
var oVB=_mz(z,'AddressLayer',['addressList',0,'adid',1,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'showAddressLayerFlag',4,'showOverseaTabBar',5,'token',6],[],e,s,gg)
_(r,oVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/components/noticeForm/index.wxml'] = [$gwx24_XC_4, './pages/item_v2/subPackages/components/noticeForm/index.wxml'];else __wxAppCode__['pages/item_v2/subPackages/components/noticeForm/index.wxml'] = $gwx24_XC_4( './pages/item_v2/subPackages/components/noticeForm/index.wxml' );
	;__wxRoute = "pages/item_v2/subPackages/components/noticeForm/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item_v2/subPackages/components/noticeForm/index.js";define("pages/item_v2/subPackages/components/noticeForm/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var t=require("../../../../../bases/component"),a=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("./model"));new t.JDComponent({data:{receiveInfo:{},validate:!1,validatePrice:!0,addressList:[],showAddressLayerFlag:!1,validityArray:[{key:"ONE_WEEK",value:"一周内"},{key:"ONE_MONTH",value:"一个月内"},{key:"THREE_MONTH",value:"三个月内"}],selectedValidateKey:"ONE_WEEK",validateMap:{ONE_WEEK:"一周",ONE_MONTH:"一个月",THREE_MONTH:"三个月"},loadAddress:!1},properties:{autoBuy:Boolean,flag:String},methods:{onInputChange:function(t){var a=t.target.dataset.type;this.setData(e({},a,t.detail.value))},changeValidity:function(e){this.setData({selectedValidateKey:e.target.dataset.validatekey}),this.triggerEvent("selectedvalidatekeyChange",e.target.dataset.validatekey)},switchAddress:function(e){var t=e.detail,a=t.adid,r=t.areaName,s=t.areaId,i=this.data.addressList.filter(function(e){return e.id==a});i.length?this.setData({receiveInfo:this._clone(i[0])}):this.setData({"receiveInfo.address":r.replace(/_/g,""),"receiveInfo.addressType":2,"receiveInfo.id":0,"receiveInfo.area":s}),this.closeAddressLayer()},_clone:function(e){return JSON.parse(JSON.stringify(e))},closeAddressLayer:function(){this.setData({showAddressLayerFlag:!1})},openAddressLayer:function(){this.setData({showAddressLayerFlag:!0})},clearInput:function(t){var a=t.target.dataset.type;this.setData(e({},a,""))},getAddress:function(){var e=this;a.getReceiverInfo(this.data.flag).then(function(t){var a=t.filter(function(e){return e.isAddressDefault}),r=a[0]?a[0]:t[0]?t[0]:{};e.setData({receiveInfo:e._clone(r),addressList:t,loadAddress:!0})})}},observers:{"receiveInfo.**":function(e){this.triggerEvent("formchange",e)},autoBuy:function(e){e&&!this.data.loadAddress&&this.getAddress()}}},"notice-form");
},{isPage:false,isComponent:true,currentFile:'pages/item_v2/subPackages/components/noticeForm/index.js'});require("pages/item_v2/subPackages/components/noticeForm/index.js");