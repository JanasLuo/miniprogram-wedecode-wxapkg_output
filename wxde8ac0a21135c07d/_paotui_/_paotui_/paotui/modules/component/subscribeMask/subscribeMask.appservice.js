$gwx102_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_27 || [];
function gz$gwx102_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[2,'?:'],[[7],[3,'smallScreen']],[1,'smallScreenStyle'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isNativeNavigation']],[1,'personCenterImgHight'],[1,'']]])
Z([[2,'?:'],[[7],[3,'smallScreen']],[1,'//p0.meituan.net/paotui/kxjt5evn8o.png'],[1,'//p0.meituan.net/paotui/kxjt5dgwduc.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_27=true;
var x=['./paotui/modules/component/subscribeMask/subscribeMask.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_27_1()
var tKJ=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,tKJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/subscribeMask/subscribeMask.wxml'] = [$gwx102_XC_27, './paotui/modules/component/subscribeMask/subscribeMask.wxml'];else __wxAppCode__['paotui/modules/component/subscribeMask/subscribeMask.wxml'] = $gwx102_XC_27( './paotui/modules/component/subscribeMask/subscribeMask.wxml' );
	;__wxRoute = "paotui/modules/component/subscribeMask/subscribeMask";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/subscribeMask/subscribeMask.js";define("paotui/modules/component/subscribeMask/subscribeMask.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../npm/tslib/tslib.es6.js"),s=(require("./constant.js"),e(require("../../api/lx.js")),require("../../api/wx.js"),e(require("../../utils/util.js"))),i=e(require("../../global.js")),t=(require("../../api/request.js"),require("../../api/urls.js"),e(require("../../utils/subscribeMessageSwitch.js"))),n=require("../../utils/abtest.js");require("../../../constants.js");var u=e(require("../../customComponent.js")),o=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0});s.default.compareVersion(i.default.systemInfo.SDKVersion,"2.8.2"),i.default.isAndroid?s.default.compareVersion(i.default.systemInfo.version,"7.0.7"):i.default.isIOS&&s.default.compareVersion(i.default.systemInfo.version,"7.0.6"),(0,u.default)({properties:{subscribeMask:{type:Object,value:{}},isNativeNavigation:{type:Boolean,value:!1}},lifetimes:{attached:function(){var e,r;e=!1,(r=o.getSystemInfoSync()).windowHeight/r.windowWidth<1.8&&(e=!0),e&&this.setData({smallScreen:!0})}},data:{isShow:!1,smallScreen:!1},methods:{factory:function(e,s,i){return void 0===s&&(s=!0),void 0===i&&(i=!1),(0,r.__awaiter)(this,void 0,void 0,(function(){return(0,r.__generator)(this,(function(e){switch(e.label){case 0:return[2,function(){return Promise.resolve()}];case 1:return e.trys.push([1,3,,4]),[4,t.default];case 2:return e.sent().subscribeMessageSwitch,this.setData({isShow:!1}),[2,function(){return Promise.resolve()}];case 3:return e.sent(),this.setData({isShow:!1}),[2,function(){return Promise.resolve()}];case 4:return[2]}}))}))},subscribeOnPay:function(e){var r=e.businessType,s=e.orderViewId;return 1===r?this.subscribeOnDeliveryPay({orderId:s}):2===r?this.subscribeOnBuyPay({orderId:s}):void 0},subscribeOnCancel:function(e){var r=e.businessType,s=e.orderViewId;return 1===r?this.subscribeOnDeliveryCancel({orderId:s}):2===r?this.subscribeOnBuyCancel({orderId:s}):void 0},subscribeOnDeliveryPay:function(e){return this.factory("deliveryOrder",!0,!1,!1,e)},subscribeOnBuyPay:function(e){var r;return this.factory("B"===(null===(r=null==n.globalAbTestByUserId?void 0:n.globalAbTestByUserId.testIdMapping)||void 0===r?void 0:r.wx_message_v1)?"buyOrderAll":"buyOrder",!0,!1,!1,e)},subscribeOnDeliveryCancel:function(e){return this.factory("deliveryCancel",!0,!1,!1,e)},subscribeOnBuyCancel:function(e){return this.factory("buyCancel",!0,!1,!1,e)},subscribeOnInvoice:function(e){return this.factory("invoice",!1,!1,!1,e)},subscribeOnCoupon:function(e){var r;return"B"!==(null===(r=null==n.globalAbTestByUserId?void 0:n.globalAbTestByUserId.testIdMapping)||void 0===r?void 0:r.wx_message_v1)||this.factory("coupon",!1,!0,!0,e)},subscribeOnDeliveryUnpaid:function(e){var r,s=e.orderViewId;return"B"!==(null===(r=null==n.globalAbTestByUserId?void 0:n.globalAbTestByUserId.testIdMapping)||void 0===r?void 0:r.wx_message_v1)||this.factory("deliveryUnpaid",!0,!1,!0,{orderId:s})},subscribeOnBuyUnpaid:function(e){var r,s=e.orderViewId;return"B"!==(null===(r=null==n.globalAbTestByUserId?void 0:n.globalAbTestByUserId.testIdMapping)||void 0===r?void 0:r.wx_message_v1)||this.factory("buyUnpaid",!0,!1,!0,{orderId:s})},subscribeOnImgNoCheckUnpaid:function(e){return this.factory("imgNoCheckUnpaid",!1,!1,!1,e)}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/subscribeMask/subscribeMask.js'});require("paotui/modules/component/subscribeMask/subscribeMask.js");