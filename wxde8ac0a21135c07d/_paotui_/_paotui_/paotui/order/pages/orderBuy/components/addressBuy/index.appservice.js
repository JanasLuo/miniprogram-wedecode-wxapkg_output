$gwx102_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_36 || [];
function gz$gwx102_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[2,'==='],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'addressType']],[1,1]])
Z([[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'errorTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_36=true;
var x=['./paotui/order/pages/orderBuy/components/addressBuy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_36_1()
var tAM=_n('view')
_rz(z,tAM,'class',0,e,s,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,1,e,s,gg)){eBM.wxVkey=1
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,2,e,s,gg)){bCM.wxVkey=1
}
eBM.wxXCkey=1
bCM.wxXCkey=1
_(r,tAM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/components/addressBuy/index.wxml'] = [$gwx102_XC_36, './paotui/order/pages/orderBuy/components/addressBuy/index.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/components/addressBuy/index.wxml'] = $gwx102_XC_36( './paotui/order/pages/orderBuy/components/addressBuy/index.wxml' );
	;__wxRoute = "paotui/order/pages/orderBuy/components/addressBuy/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/order/pages/orderBuy/components/addressBuy/index.js";define("paotui/order/pages/orderBuy/components/addressBuy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,s=require("../../../../../npm/tslib/tslib.es6.js"),t=e(require("../../../../../modules/api/lx.js")),r=require("../../../../../modules/utils/storage.js"),i=require("../../interface.js"),d=require("../../store/index.js");require("../../../../../modules/global.js"),require("../../../../../constants.js"),require("../../../../../modules/api/urls.js"),require("../../../../../modules/api/request.js"),require("../../../../../modules/utils/abtest.js"),require("../../../../../modules/utils/bmMonitor.js"),require("../../../../../modules/api/monitor/cat.js"),require("../../../../../modules/utils/event.js"),require("../../../../../modules/api/login.js"),require("../../../../../modules/utils/traceId.js"),require("../../../../../modules/utils/user.js");var u=require("../../../../../modules/utils/serialize.js");require("../../../../../interface/order/submit.js"),(0,e(require("../../../../../modules/customComponent.js")).default)({attached:function(){(0,d.useStore)(this,["addressSection.buy"])},methods:{clickSelectBuyAddressTypeSpecific:function(){(0,d.dispatch)({hasEdited:!0}),this.selectBuyAddressTypeSpecific()},selectBuyAddressTypeSpecific:function(){t.default.click("b_gk7zpr8q"),(0,d.dispatch)((function(e){return e.selectBuyAddressType}),i.IADDRESS_BUY_TYPE.ADDRESS_BUY_TYPE_SPECIFIC),(0,d.dispatch)((function(e){return e.preview}))},clickSelectBuyAddressTypeNormal:function(){(0,d.dispatch)({hasEdited:!0}),this.selectBuyAddressTypeNormal()},selectBuyAddressTypeNormal:function(){t.default.click("b_73chxm8n"),(0,d.dispatch)((function(e){return e.selectBuyAddressType}),i.IADDRESS_BUY_TYPE.ADDRESS_BUY_TYPE_NORMAL),(0,d.dispatch)((function(e){return e.preview}))},toSendAddress:function(){var e=(0,d.getState)((function(e){return e.addressSection})),i=e.buy,a=e.recipient;t.default.click("b_qgqk736j",{click_hasvalue:i.address?1:0});var l={};if(i.address)l=i;else if(a.address)l=a;else{var n=(0,r.getItem)("actualLocation");l={latitude:n.lat,longitude:n.lng}}(0,r.setItem)("receiveAddr",a),(0,d.dispatch)((function(e){return e.openOrderModifyPage}),(0,u.serializeQueryUrl)("/address/pages/addressSelect/addressSelect",{addrType:1,actLatitude:l.latitude,actLongitude:l.longitude})).then((function(t){var r=t.data;console.log("选择的购买地址",r),(0,d.dispatch)({hasEdited:!0,"addressSection.buy":(0,s.__assign)((0,s.__assign)({},e.buy),{latitude:r.lat,longitude:r.lng,poiName:r.title,address:r.address})}),(0,d.dispatch)((function(e){return e.setOriginalAddress}),{type:"fetchAddress",address:{name:r.address,houseNum:e.buy.houseNumber,lat:r.lat,lng:r.lng}}),(0,d.dispatch)((function(e){return e.calculateDistance}))}))}},observers:{"addressSection.buy.**":function(e){if(e){var s=(0,d.getState)(),r=s.addressSection,i=s.BuyIsReported,u=s.noOptionsBuy;!i&&u&&e&&r&&(2===r.buy.addressType||1===r.buy.addressType&&r.buy.address)&&((0,d.dispatch)({BuyIsReported:!0}),t.default.view("b_banma_t2icl13b_mv",{businessType:2}))}}}});
},{isPage:false,isComponent:true,currentFile:'paotui/order/pages/orderBuy/components/addressBuy/index.js'});require("paotui/order/pages/orderBuy/components/addressBuy/index.js");