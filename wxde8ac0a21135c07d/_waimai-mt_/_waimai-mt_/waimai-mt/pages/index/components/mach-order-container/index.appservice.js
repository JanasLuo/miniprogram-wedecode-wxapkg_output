$gwx65_XC_143=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_143 || [];
function gz$gwx65_XC_143_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_143_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_143_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_143_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'templateId']]]],[[2,'!'],[[7],[3,'hideTemplate']]]],[[2,'!'],[[2,'!'],[[7],[3,'contextId']]]]])
Z([3,'moduleError'])
Z([3,'waimai_order'])
Z([[7],[3,'contextId']])
Z([[7],[3,'customEnvs']])
Z([[7],[3,'data']])
Z([1,false])
Z([3,'wx_wm_order'])
Z([[7],[3,'templateId']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_143_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_143_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_143=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_143=true;
var x=['./waimai-mt/pages/index/components/mach-order-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_143_1()
var bK7=_v()
_(r,bK7)
if(_oz(z,0,e,s,gg)){bK7.wxVkey=1
var oL7=_mz(z,'common-container',['bind:moduleError',1,'biz',1,'contextId',2,'customEnvs',3,'data',4,'debug',5,'moduleId',6,'templateId',7],[],e,s,gg)
_(bK7,oL7)
}
bK7.wxXCkey=1
bK7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_143";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_143();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/mach-order-container/index.wxml'] = [$gwx65_XC_143, './waimai-mt/pages/index/components/mach-order-container/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/mach-order-container/index.wxml'] = $gwx65_XC_143( './waimai-mt/pages/index/components/mach-order-container/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/mach-order-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/mach-order-container/index.js";define("waimai-mt/pages/index/components/mach-order-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/typeof"),t=require("../../../../mt-app-adaptor.js"),r=t.Component,a=t.wx,i=t.getCurrentPages,n=require("../../../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),o=n(require("../../../../npm/babel/runtime7_2_0/helpers/extends.js")),s=n(require("../../../../npm/babel/runtime7_2_0/regenerator/index.js")),d=require("../../../../../npm/@fdfe/mp-cashier/dist/index.js"),u=(require("../../../../npm/promise-polyfill6_0_2/promise.js"),require("../../../../utils/warden.config.js")),l=require("../../../../common/request-id/request-id.js"),c=n(require("../../../../utils/order-risk.js")),m=n(require("../../../../utils/trace-tag-manager.js")),p=require("../../../../utils/router.js"),f=require("../../../../npm/promise-polyfill6_0_2/promise.js");Object.defineProperty(exports,"__esModule",{value:!0});var h=require("../../../../npm/r2x/module-container1_5_2/lib/index.js"),b=require("../../../../api/index.js"),g=require("../../../../utils/subscribe-message.js"),_=require("../../../../utils/mtpayNew.js"),v=require("../../../../utils/mtpay.js"),w=require("../../../../api/wx.js"),x=require("../../../../api/v8-order-preview-param.js");global.orderAPIMap||(global.orderAPIMap={apiInfo:b,subscribeMessage:g,mtpayNew:_,mtpay:v,wxApi:w,getRequestId:l.get,orderRisk:c.default,traceTagManager:m.default,navLog:p.navLog,v8OrderPreview:x,WMPerfAppFmp:p.WMPerfAppFmp,WMPerfAppLvc:p.WMPerfAppLvc}),r({behaviors:[],properties:{debug:Boolean,data:Object,templateId:String,moduleId:String,cid:String,customLxExtra:Object,customEnvs:Object,isNavi:Boolean},data:{contextId:null,context:null,hideTemplate:!1,overflowStyle:"overflow:hidden"},observers:{data:function(){if(this.data.hideTemplate&&this.setData({hideTemplate:!1}),this.data.context){var e=i()[i().length-1];e&&e.addRocksMachContext&&e.addRocksMachContext(this.properties.moduleId,this.data.context,this)}}},lifetimes:{created:function(){var e=i()[i().length-1];e&&e.getPageCid&&(this.cidFromPage=e.getPageCid())},attached:function(){var t=this;this,h.default.registerNativeModule("wmrocksorder",{calculationStringWidth:function(e){var t=e.content,r=e.fontSize,i=a.createContext("canvas");return i.setFontSize(r),{status:1,data:{content:i.measureText(t).width}}},cache:function(e){return global.orderMachCache?global.orderMachCache(e):{}},localToastIdentifier:function(e){return global.orderMachLocalToastIdentifier?global.orderMachLocalToastIdentifier(e):{}},currentDate:function(e){var t=Date.parse(new Date);return{status:0,data:{content:Math.floor(t/1e3)}}},order_confirm_data:function(e){var t=i()[i().length-1];return t.orderMachConfirmData?t.orderMachConfirmData(e):{status:0,data:{}}},getSdkInfo:function(e){return d.mtpay.requestFinancePaySDKInfo()},startPay:function(t){return s.default.async((function(r){for(;;)switch(r.prev=r.next){case 0:if(!global.orderMachStartPay){r.next=4;break}return r.abrupt("return",new f((function(r,a){global.orderMachStartPay(t).then((function(t){r("object"==e(t)?t:{resultCode:1})}))})));case 4:return r.abrupt("return",{resultCode:1});case 5:case"end":return r.stop()}}))},show_confirm_dialog:function(e){return s.default.async((function(t){for(;;)switch(t.prev=t.next){case 0:if(!global.orderMachShowConfirmDialog){t.next=2;break}return t.abrupt("return",new f((function(t,r){global.orderMachShowConfirmDialog(e).then((function(e){t(e)}))})));case 2:return t.abrupt("return",{status:0,data:{which:-2}});case 3:case"end":return t.stop()}}))},delete_address_item:function(e){return s.default.async((function(t){for(;;)switch(t.prev=t.next){case 0:if(!global.handleDeleteAddress){t.next=2;break}return t.abrupt("return",new f((function(t,r){global.handleDeleteAddress(e).then((function(e){t(e)}))})));case 2:return t.abrupt("return",{status:0,data:{}});case 3:case"end":return t.stop()}}))}});var r=[require.async("../../../../../waimai-mt-sub-5/packages/mach-order-template/index.js"),require.async("../../../../../waimai-mt-sub-2/packages/mach-mactivity-template/index.js"),require.async("../../../../../waimai-mt-sub-6/packages/mach-supermarket-template/index.js")],n=h.default.createContext({onClick:function(e){if(global.orderDetailMachClickHandler)return global.orderDetailMachClickHandler(t.data.templateId,e),!0},onLongpress:function(){return!0},machNativeEventHandler:function(e,r){global.orderMachNativeEventHandler&&global.orderMachNativeEventHandler(t.data.templateId,e,r)},onLxEvent:function(r,a,i){i.uniqueID;var n=1===r?"view":"click",s=a.cid,d=void 0===s?"":s,u=a.bid,l=a.lab,c=void 0===l?{}:l,m=t.cidFromPage?t.cidFromPage:t.properties.cid;d&&d.length>0&&(m=d),m||(m="c_hgowsqb"),c&&"object"==e(c)?c.unified=1:c={unified:1};var p=Object.assign({},(0,o.default)({},c),{cid:m});global.mmb.lx[n](u,p)},onShEvent:function(){return!1},templateMap:r}),u=i()[i().length-1],l=u.options&&u.options.biz_line,c="",m="overflow:hidden";"waimai_order_order_confirm_deliverytime_style_2"===this.data.templateId&&"shangou"===l?c="border-top-right-radius: 0;border-top-left-radius: 0;":"waimai_order_order_confirm_mt_delivery_style_1"===this.data.templateId&&"shangou"===l?c="border-bottom-right-radius: 0;border-bottom-left-radius: 0;":"waimai_order_status_button_list_area_style_1"===this.data.templateId&&(m="overflow:visible"),this.setData({contextId:n.id,context:n,sgStyle:c,overflowStyle:m}),u&&u.addRocksMachContext&&u.addRocksMachContext(this.properties.moduleId,n,this)},ready:function(){var e=this,t=i()[i().length-1];"wm_confirm_order_additional_bargain"!==this.data.moduleId&&"wm_confirm_order_time_insurance"!==this.data.moduleId&&"wm_confirm_order_extend_information_mach"!==this.data.moduleId||setTimeout((function(){var r=e.createSelectorQuery();r.select("#"+e.data.moduleId).boundingClientRect(),r.exec((function(r){t&&t.orderMachViewPosition&&t.orderMachViewPosition(e.data.moduleId,r)}))}),1e3)}},methods:{moduleError:function(e){(0,u.customError)({level:"info",error_level_sub:"马赫模版内部报错",content:e||""}),this.setData({hideTemplate:!0})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/mach-order-container/index.js'});require("waimai-mt/pages/index/components/mach-order-container/index.js");