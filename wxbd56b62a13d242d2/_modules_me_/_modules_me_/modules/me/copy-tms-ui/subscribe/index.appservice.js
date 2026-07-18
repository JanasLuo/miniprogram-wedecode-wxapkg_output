$gwx8_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
function gz$gwx8_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleSubscribe'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_8=true;
var x=['./modules/me/copy-tms-ui/subscribe/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_8_1()
var o8C=_n('slot')
_rz(z,o8C,'bindtap',0,e,s,gg)
_(r,o8C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/subscribe/index.wxml'] = [$gwx8_XC_8, './modules/me/copy-tms-ui/subscribe/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/subscribe/index.wxml'] = $gwx8_XC_8( './modules/me/copy-tms-ui/subscribe/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/subscribe/index.js";define("modules/me/copy-tms-ui/subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var t,r=require("../../../../@babel/runtime/helpers/objectSpread2"),s=(t=require("../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},n=require("../../../../@babel/runtime/helpers/asyncToGenerator");var a=getApp({allowDefault:!0}).tms,i=a.getReporter().report,u=a.createRequest(),o={READY:"onDataReady",TAP:"onSubscribeTap",RESULT:"onSubscribeResult",SAVE:"onSubscribeSave"},c={TGO1001:{31:"订阅组件初始化"},TGO1002:{31:"获取模板状态"},TGO1003:{31:"触发订阅"},TGO1004:{31:"保存用户订阅操作数据"}};Component({properties:{sceneId:{type:String,value:""},filterList:{type:Array,value:[]},pushList:{type:Array,value:[]},extraSign:{type:String,value:""}},observers:{sceneId:function(e){e&&this.fetchTemplateId()}},data:{templateIds:[],tmplIdsPending:!1,templateType:{}},methods:{fetchTemplateId:function(){var e=this;return n(s.default.mark((function t(){var r,n,a,i,o,c,p,l,d,m;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.report("TGO1001"),e.data.tmplIdsPending=!0,"subscriptioncenter/user/miniprogram/template/list",t.next=5,u.post("subscriptioncenter/user/miniprogram/template/list",{sceneId:e.data.sceneId});case 5:r=t.sent,a=(n=r||{}).resCode,i=n.resData,c=(o=i||{}).code,p=o.data,0===(l={status:a||c}).status&&(d=p.templateIds,m=p.templateType,l.templateIds=d,e.setData({templateIds:d,templateType:m,tmplIdsPending:!1})),e.onEvent("READY",l),e.report("TGO1002",{37:a,36:c});case 12:case"end":return t.stop()}}),t)})))()},handleSubscribe:function(){var e=this;return this.data.tmplIdsPending?(this.onEvent("TAP",{status:2}),this.report("TGO1003",{37:2}),Promise.reject({status:2})):(this.onEvent("TAP",{status:0}),new Promise((function(t,s){var n=e.data.templateIds;wx.requestSubscribeMessage({tmplIds:n,success:function(s){e.onEvent("RESULT",r({status:0},s));var n=Object.keys(s).filter((function(e){return"accept"===s[e]}));e.report("TGO1003",{37:0,36:n.join(",")}),t(r({status:0},s)),e.saveSubscribe(s)},fail:function(t){e.onEvent("RESULT",r({status:3,templateIds:n},t)),e.report("TGO1003",{37:3,35:null==t?void 0:t.message}),s(r({status:3,templateIds:n},t))}})})))},filtSubscribe:function(e){var t=this.data.filterList;return t.length>0?e.filter((function(e){return!t.includes(e)})):e},platformSubscribe:function(e,t,s){var n=this.data.templateType;if(e.filter((function(e){return!n||1===n[e]})).length){var a=r(r({},t),{},{rejectTemplateIds:s,subscribeTemplateIds:e});return u.post("subscriptioncenter/user/miniprogram/template/subscribe",a)}return Promise.resolve(!0)},businessSubscribe:function(t,s){var n=this.data,a=n.templateType,i=n.pushList,o=n.extraSign,c=t.filter((function(e){return a&&2===a[e]}));if(c.length){var p=c.map((function(t){var r=i.filter((function(e){return e.templateId===t})),s=e(r,1)[0]||{templateId:t};return o&&(s.extraSign=o),s})),l=r(r({},s),{},{subscribeTemplates:p});return u.post("subscriptioncenter/bizPush/api/subscribeWxTemplate",l)}return Promise.resolve(!0)},saveSubscribe:function(e){var t=this;return n(s.default.mark((function n(){var i,u,o,c,p,l,d,m,b,f,v;return s.default.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:return i=t.data,u=i.sceneId,o=i.templateIds,c=i.templateType,p=[],l=[],o.forEach((function(t){"accept"===e[t]?p.push(t):"reject"===e[t]&&l.push(t)})),s.next=6,a.getLoginInfo();case 6:d=s.sent,m=d.openId,b={sceneId:u,openId:m},f=t.filtSubscribe(p),v=[t.platformSubscribe(f,b,l),t.businessSubscribe(f,b)],Promise.all(v).then((function(e){var r=e.filter((function(e){return!0!==e&&(e.errCode||e.resData.code)}));r.lenghth?(t.onEvent("SAVE",{status:4,errList:r}),t.report("TGO1004",{37:4,36:f.join(","),35:l.join(","),34:JSON.stringify(c)})):(t.onEvent("SAVE",{status:0,resList:e}),t.report("TGO1004",{37:0,36:f.join(","),35:l.join(","),34:JSON.stringify(c)}))})).catch((function(e){t.onEvent("SAVE",r({status:4},e)),t.report("TGO1004",{37:4,36:f.join(","),35:l.join(","),34:JSON.stringify(c)})}));case 12:case"end":return s.stop()}}),n)})))()},onEvent:function(e,t){var r=o[e];r&&this.triggerEvent(r,t)},report:function(e,t){var s;if(!c[e])throw Error("未定义的埋点信息".concat(e));i(r({26:"TGO",27:e,40:this.data.sceneId,39:this.data.filterList,38:null===(s=this.data.templateIds)||void 0===s?void 0:s.join(",")},t))}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleSubscribe",type:"bind:tap"}],tmsComponentName:"subscribe"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/subscribe/index.js'});require("modules/me/copy-tms-ui/subscribe/index.js");