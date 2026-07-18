$gwx8_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
function gz$gwx8_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'commonReportData']])
Z([[7],[3,'notifyBarConfig']])
Z([[7],[3,'extraParams']])
Z([[7],[3,'notifyBarReportConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_3=true;
var x=['./finance/pages/pay/components/pay-notify/pay-notify.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_3_1()
var o0=_mz(z,'NotifyBar',['commonReportData',0,'config',1,'extraParams',1,'reportConfig',2],[],e,s,gg)
_(r,o0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance/pages/pay/components/pay-notify/pay-notify.wxml'] = [$gwx8_XC_3, './finance/pages/pay/components/pay-notify/pay-notify.wxml'];else __wxAppCode__['finance/pages/pay/components/pay-notify/pay-notify.wxml'] = $gwx8_XC_3( './finance/pages/pay/components/pay-notify/pay-notify.wxml' );
	;__wxRoute = "finance/pages/pay/components/pay-notify/pay-notify";__wxRouteBegin = true;__wxAppCurrentFile__="finance/pages/pay/components/pay-notify/pay-notify.js";define("finance/pages/pay/components/pay-notify/pay-notify.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../finance/@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../finance/@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../utils/getHost.js").getQrApiHost,a=require("../../../../utils/appId.js").MT_LIFE_APPID,o=require("../../../../log/actionTypes.js").actionTypes;Component({properties:{},data:{notifyBarConfig:{},notifyBarReportConfig:{viewKey:o.finance_pay_notify_view,clickKey:o.finance_pay_notify_click},commonReportData:{},extraParams:{}},methods:{initHamletsComponents:function(n){var o=this;return t(e().mark((function t(){var i,r,s,c,p,d,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.poi,r=n.openId,s=n.uuid,e.prev=1,o.setData({extraParams:{appId:a,openId:r,poiId:i.poiId,uuid:s,sn:s,cityId:i.cityId},commonReportData:{biz_param:{mt_poi_id:i.poiId,city_id:i.cityId,account_type:1,os:"",notice_type:"",account_id:r,mt_user_id:"",biz_content:{}}}}),e.next=5,o.getUserProfile(r);case 5:return c=e.sent,p=c.customerTypeList,d=void 0===p?[]:p,e.next=9,o.getComponentsOfPage(i,r,d);case 9:u=e.sent,o.setData({notifyBarConfig:u.qrcode_notifyBar_xcx||{}}),o.setPreAssignStorage(u.qrcode_notifyBar_xcx),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(1),console.log(e.t0);case 17:case"end":return e.stop()}}),t,null,[[1,14]])})))()},getUserProfile:function(e){return new Promise((function(t,o){wx.request({url:n("getUserProfile"),data:{openId:e,appId:a,profileType:"1,3,4"},method:"GET",success:function(e){e&&e.data&&0===e.data.code?t(e.data.data):o()},fail:function(e){o(e)}})}))},getComponentsOfPage:function(e,t,o){var i=e.cityId,r=e.poiId;return new Promise((function(e,s){wx.request({url:n("getComponentsOfPage"),data:{pid:"qrcode_ctob_xcx",componentIdList:["qrcode_notifyBar_xcx"],dimensions:{cityId:parseInt(i,10),payWay:"WEIXIN",customerTypes:o,poiId:r},extraParams:{openId:t,payWay:"WEIXIN",appId:a,poiId:r}},method:"POST",success:function(t){t&&t.data&&200===t.data.code?e(t.data.data):s()},fail:function(e){s(e)}})}))},setPreAssignStorage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.value;if(t&&"{}"!==JSON.stringify(t)){var n=t.businessInterfaceUrl,a=t.content,o=n&&n.indexOf("api/condition/queryPreAssign")>-1;o&&a&&a.length&&wx.setStorage({key:"finance_mtCoupon_preAssign",data:a})}}}});
},{isPage:false,isComponent:true,currentFile:'finance/pages/pay/components/pay-notify/pay-notify.js'});require("finance/pages/pay/components/pay-notify/pay-notify.js");