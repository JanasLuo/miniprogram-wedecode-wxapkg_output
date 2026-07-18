$gwx50_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_12 || [];
function gz$gwx50_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_12=true;
var x=['./finance-pay/pages/debug/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_12_1()
var eDD=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
eDD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/debug/index.wxml'] = [$gwx50_XC_12, './finance-pay/pages/debug/index.wxml'];else __wxAppCode__['finance-pay/pages/debug/index.wxml'] = $gwx50_XC_12( './finance-pay/pages/debug/index.wxml' );
	;__wxRoute = "finance-pay/pages/debug/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/debug/index.js";define("finance-pay/pages/debug/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t},a=t(require("./@fdfe/mp-cashier")),n=t(require("../../common/ajax")),i=t(require("../../common/util")),r=require("../../business/common-callback"),u=getApp(),o="/finance-pay/pages/debug/result";Page({data:{testClass:"test-btn",cashierLoadOptions:"",inputData:{runtime:0,productName:"微信小程序测试订单",payFeeCent:"12",expireTime:0,sellerId:"",callback_type:"redirectTo",callback_path:o,callback_app_id:"wxde8ac0a21135c07d",from:"demo_test",h5_scheme:"/index/pages/h5/h5?weburl=",auto_pay:!1,ext_param:"",outer_business_data:"",tradeno:"",pay_token:"",extraInfo:'{"useOfflinePay":1}',tmplIds:"c1lqmZ2DoFiri5kqXqYxkK-m-5g9EwtblY_Q3FYiDoU,28dFHYoxp9GenuZlb4bY3eerRT_L0CQ6p2J_Tn_nP6U,oiy8aKLjwuhOMLGOtIy-fqA0aN4PI8KIFWhNot3GSLU",swimlane:""},staticData:{riskParam:'{"partner":10}',productDesc:"test",subSellerName:"子商户名称-测试",orderTitle:"订单展示标题",productUrl:"",noLogin:0,noLoginUserId:0,distAccountInfo:"",poiId:"",orderInfo:'{"block_count":3,"block":[{"type":"type_1","title":"航班信息","content":[{"item_name":"北京 <=> 上海","item_value":null},{"item_name":"6月2日 周四 07:25xxxxxxxxx 首都T2-虹桥T2","item_value":null},{"item_name":"6月5日 周日 15:55 虹桥T2-首都T2","item_value":null}]},{"type":"type_1","title":"乘机人信息","content":[{"item_name":"张小山（成人票）","item_value":null},{"item_name":"身份证：000000000000000","item_value":null},{"item_name":"联系人：小王","item_value":null},{"item_name":"手机：13888888888","item_value":null}]},{"type":"type_2","title":"航班信息","content":[{"item_name":"成人票X1","item_value":"Y380"},{"item_name":"机建+燃油X1","item_value":"Y50"},{"item_name":"往返航意外险X2","item_value":"Y20"}]},{"type":"type_2","title":"航班信息","content":[{"item_name":"成人票X1","item_value":"Y380"},{"item_name":"机建+燃油X1","item_value":"Y50"},{"item_name":"往返航意外险X2","item_value":"Y20"}]}]}',dealInfo:'{"city":10,"menus":[{"menu_id":3760392078,"menu_price":0.0},{"menu_id":3760392090,"menu_price":53.9}],"outlet_id":10342216,"poiId":0,"type":1000}',nb_app:"weixin",payType:"wxjspay",runtimeList:["test","staging","production"]},loginData:{}},onLoad:function(t){var e=this;u.mtpay=a.default.mtpay,u.login().then(function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function n(i,r){try{var u=e[i](r),o=u.value}catch(t){return void a(t)}if(!u.done)return Promise.resolve(o).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(o)}("next")}))}}(regeneratorRuntime.mark((function a(){var n,i,r,o,c,l,s,m,p;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.mtUserId,i=t.token,r=u.$user.openId,o=u.$uuid,c=u.appId,l=u.$systemInfo||{},s=u.models.location.get()||{},0!==Object.keys(s).length){a.next=10;break}return a.next=9,u.models.location.fetch();case 9:s=a.sent;case 10:m=s.locationCity&&s.locationCity.id||1,p=u.$location||{},e.setData({loginData:{token:i,userid:n,openId:r,appId:c,nb_uuid:o,nb_ci:m,nb_location:p?(p.orig_latitude||p.latitude||0)+"_"+(p.orig_longitude||p.longitude||0):"0_0",wxSDKVersion:l.SDKVersion,system:l.system}});case 13:case"end":return a.stop()}}),a,e)}))))},orderForm:function(t){var a=t.detail.value;this.setData({inputData:a});var n=e({},this.data.inputData,this.data.loginData,this.data.staticData);if(n.sellerId||delete n.sellerId,"page"===a.radioGroup)this.enterFinancePayPage(n);else{var i=u.mtpay&&u.mtpay.requestFinancePaySDKInfo()||"";this.enterFinancePaySDK(e({},i,n))}},enterFinancePayPage:function(t){var a=this,u=this.data.staticData.runtimeList[this.data.inputData.runtime];(0,n.default)(i.default.getOrigin(u)+"/demo/genorder",e({},t)).finally((function(){})).then((function(t){a.setData({"inputData.tradeno":t.tradeNo,"inputData.pay_token":t.payToken,"inputData.callback_path":o+"?tradeno="+t.tradeNo+"&runtime="+a.data.staticData.runtimeList[a.data.inputData.runtime]},(function(){var t=a.data.inputData.tmplIds,n=[];t&&(n=t.split(","));var r=e({},a.data.inputData,{runtime:u,tmplIds:JSON.stringify(n)});wx.navigateTo({url:"../cashier/index?"+i.default.stringify(r),success:function(t){},fail:function(t){},complete:function(t){}})}))})).catch((function(t){(0,r.handleCommonError)(t)}))},enterFinancePaySDK:function(t){var a=this,c=this.data.staticData.runtimeList[this.data.inputData.runtime];(0,n.default)(i.default.getOrigin(c)+"/demo/quickpay",e({},t)).then((function(t){a.setData({"inputData.tradeno":t.tradeNo,"inputData.pay_token":t.payToken,"inputData.callback_path":o+"?tradeno="+t.tradeNo+"&runtime="+a.data.staticData.runtimeList[a.data.inputData.runtime]},(function(){var n=a.data.inputData.tmplIds,i=[];n&&(i=n.split(","));var r=e({},a.data.inputData,{runtime:c,tmplIds:JSON.stringify(i),productInfo:t.productInfo,success:function(t){"navigateBack"===a.data.inputData.callback_type&&wx.navigateTo({url:a.data.inputData.callback_path,success:function(t){},fail:function(t){},complete:function(t){}})},fail:function(t){},cancel:function(t){}});u.mtpay.requestFinancePayment(r)}))})).catch((function(t){(0,r.handleCommonError)(t)}))},runtimeChange:function(t){var e=t.detail.value;this.setData({"inputData.runtime":e})}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/debug/index.js'});require("finance-pay/pages/debug/index.js");