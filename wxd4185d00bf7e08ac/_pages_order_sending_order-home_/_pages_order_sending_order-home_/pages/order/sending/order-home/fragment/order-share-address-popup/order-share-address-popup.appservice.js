$gwx24_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_32 || [];
function gz$gwx24_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_32=true;
var x=['./pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.wxml'] = [$gwx24_XC_32, './pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.wxml'];else __wxAppCode__['pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.wxml'] = $gwx24_XC_32( './pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.wxml' );
	;__wxRoute = "pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.js";define("pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../../static/libs/wx-app-redux/connect.js"),r=require("../../../../../../utils/util.js"),t=i(require("../../order-handler/index.js")),d=i(require("../../../../../../constants/cache-key/index.js")),s=require("../../../../../../constants/common/index.js"),n=require("../../../../../../reducers/types.js"),o=i(require("../../../../../../constants/event-channel-key/index.js"));function i(e){return e&&e.__esModule?e:{default:e}}var u={properties:{},data:{},methods:{closeAddrPop:function(){(0,t.default)().setData({showShareAddr:!1})},setAddr:function(a){var i=(0,t.default)(),u=(0,r.deepCopy)(i.data.shareAddr);delete u.nickName,delete u.type,i.setData({showShareAddr:!1,shareAddr:u});var c=a.currentTarget.dataset.type,p="".concat(c,"_address");wx.setStorageSync(d.default[p.toUpperCase()],JSON.stringify(i.data.shareAddr)),c===s.ADDRESS_SOURCE_TYPE.SEND&&i.dispatch({type:n.ADDRESS_TYPES.UPDATE_SEND_ADDRESS,payload:i.data.shareAddr||{}});var l={isDefault:i.data.shareAddr.isDefault,type:i.data.expressType,source:a.currentTarget.dataset.type,shareType:s.ADDRESS_SHARE_TYPE.FRIEND_SHARE,initialOrderNo:i.data.initialOrderNo,useEventChannel:!0};wx.navigateTo({url:"/pages/address-info/add/add?".concat((0,r.objToUrlParam)(l)),success:function(a){a.eventChannel.emit(o.default.ADDRESS_TO_ADD,e({},i.data.shareAddr))}})}}};(0,r.compose)(Component,(0,a.connectComponent)((function(e){return{shareAddr:e.om.shareAddr}})))(u);
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.js'});require("pages/order/sending/order-home/fragment/order-share-address-popup/order-share-address-popup.js");