$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([[7],[3,'showPopUp']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./modules/car/components/wecarflow-card/wecarflow-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var xAQ=_v()
_(r,xAQ)
if(_oz(z,0,e,s,gg)){xAQ.wxVkey=1
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,1,e,s,gg)){oBQ.wxVkey=1
}
oBQ.wxXCkey=1
}
xAQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/wecarflow-card/wecarflow-card.wxml'] = [$gwx_XC_48, './modules/car/components/wecarflow-card/wecarflow-card.wxml'];else __wxAppCode__['modules/car/components/wecarflow-card/wecarflow-card.wxml'] = $gwx_XC_48( './modules/car/components/wecarflow-card/wecarflow-card.wxml' );
	;__wxRoute = "modules/car/components/wecarflow-card/wecarflow-card";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/wecarflow-card/wecarflow-card.js";define("modules/car/components/wecarflow-card/wecarflow-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/slicedToArray"),n=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},o=require("../../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{wecarFlowInfo:{type:Object,value:{}},currentCar:{type:Object,value:{}}},observers:{"wecarFlowInfo, currentCar":function(){var e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};Boolean(null==t?void 0:t.isTargetUser)===Boolean(null===(e=this.data.info)||void 0===e?void 0:e.isTargetUser)?r.wecarId!==this.data.carInfo.wecarId&&this.render(t,r):this.render(t,r)}},data:{display:!1,showPopUp:!1,carInfo:{},info:{}},pageLifetimes:{show:function(){this.data.display&&this.report({27:"AE010",31:this.data.info,32:this.data.showPopUp?1:2,99:{btn_show:this.data.showPopUp?1:2,wecarFlowInfo:this.data.info}})}},methods:{asyncSetData:function(e){var t=this;return o(n.default.mark((function r(){return n.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",new Promise((function(r){return t.setData(e,r)})));case 1:case"end":return r.stop()}}),r)})))()},render:function(e,t){var r=this;return o(n.default.mark((function o(){var i,s,c,u,p,w,f,d,l;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,new Promise((function(e){return setTimeout(e,1e3)}));case 2:if(null!==(i=e.conf)&&void 0!==i&&i.showModal){n.next=6;break}return n.next=5,r.asyncSetData({display:!1,info:e,carInfo:t});case 5:return n.abrupt("return");case 6:if(e.isTargetUser){n.next=10;break}return n.next=9,r.asyncSetData({display:!1,info:e,carInfo:t});case 9:return n.abrupt("return");case 10:if(e.validCarList.find((function(e){return e.wecarId===t.wecarId}))){n.next=14;break}return n.next=13,r.asyncSetData({display:!1,info:e,carInfo:t});case 13:return n.abrupt("return");case 14:if(!r.data.display||!e.isTargetUser){n.next=18;break}return n.next=17,r.asyncSetData({info:e,carInfo:t});case 17:return n.abrupt("return");case 18:return n.next=20,new Promise((function(e){return wx.getStorage({key:"index.wecarflow.show",complete:e})}));case 20:if(s=n.sent,c=s.data,0!==(u=void 0===c?[]:c).length){n.next=28;break}return n.next=26,r.asyncSetData({display:!0,showPopUp:!0,info:e,carInfo:t});case 26:return r.report({27:"AE010",31:e,32:1,99:{btn_show:1,wecarFlowInfo:e}}),n.abrupt("return");case 28:if(p=a(u,1),w=p[0],f=Date.now(),d=f-w>=864e5,l=u.filter((function(e){return f-e<6048e5})).length<3,!d||!l){n.next=37;break}return n.next=35,r.asyncSetData({display:!0,showPopUp:!0,info:e,carInfo:t});case 35:return r.report({27:"AE010",31:e,32:1,99:{btn_show:1,wecarFlowInfo:e}}),n.abrupt("return");case 37:return n.next=39,r.asyncSetData({display:!0,showPopUp:!1,info:e,carInfo:t});case 39:r.report({27:"AE010",31:e,32:2,99:{btn_show:2,wecarFlowInfo:e}});case 40:case"end":return n.stop()}}),o)})))()},close:function(){var e=this;return o(n.default.mark((function t(){var a,o,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,new Promise((function(e){return wx.getStorage({key:"index.wecarflow.show",complete:e})}));case 2:return a=t.sent,o=a.data,i=void 0===o?[]:o,t.next=7,wx.setStorage({key:"index.wecarflow.show",data:[Date.now()].concat(r(i))});case 7:e.setData({showPopUp:!1}),e.report({27:"AE011",31:e.data.wecarFlowInfo,99:{btn_show:2,wecarFlowInfo:e.data.wecarFlowInfo}});case 9:case"end":return t.stop()}}),t)})))()},viewDetail:function(e){var t=this;return o(n.default.mark((function a(){var o,i,s,c;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(o=e.currentTarget.dataset.type,t.redirectToAiquting("wecarCard".concat(o)),t.report({27:"AE012",31:t.data.wecarFlowInfo,32:o,99:{wecarFlowInfo:t.data.wecarFlowInfo,click_type:o}}),!t.data.showPopUp){a.next=15;break}return t.setData({showPopUp:!1}),a.next=7,new Promise((function(e){return wx.getStorage({key:"index.wecarflow.show",complete:e})}));case 7:if(a.t0=a.sent,a.t0){a.next=10;break}a.t0=[];case 10:return i=a.t0,s=i.data,c=void 0===s?[]:s,a.next=15,wx.setStorage({key:"index.wecarflow.show",data:[Date.now()].concat(r(c))});case 15:case"end":return a.stop()}}),a)})))()},redirectToAiquting:function(e){var r=getCurrentPages();if(r.length&&r.length<2){var a=r[0],n=a.data.options,o=void 0===n?{}:n,i={wercarId:this.data.carInfo.wercarId,from:e};a.setData({currentTab:1,amusementTab:"aiquting",options:t(t({},o),i)})}},report:function(e){var r=this.data.carInfo,a=r.wecarId,n=void 0===a?"":a,o=r.channel,i=void 0===o?"":o,s=getApp({allowDefault:!0}).tms.getReporter(),c=this.data.wecarFlowInfo.vipInfo,u=void 0===c?{}:c,p=e[99]||{},w=(new Date).getTime(),f=(1e3*(null==u?void 0:u.superGreenVipEndTime)||0)<w,d=0;u.superGreenVipEndTime&&f?d=2:u.superGreenVipEndTime&&u.superGreenVipFlag&&(d=1),s.report(t({4:n,11:i,26:"AE",30:t({superGreenVipFlag:d,superGreenVipStartTime:u.superGreenVipStartTime,superGreenVipEndTime:u.superGreenVipEndTime,btn_show:"",wecarFlowInfo:{},click_type:""},p)},e))}},tmsAutoReport:!0,tmsReportEvents:[{name:"viewDetail",type:"bind:tap"},{name:"close",type:"bind:tap"}],tmsComponentName:"wecarflow-card"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/wecarflow-card/wecarflow-card.js'});require("modules/car/components/wecarflow-card/wecarflow-card.js");