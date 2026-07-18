$gwx63_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_43 || [];
function gz$gwx63_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleViewClick'])
Z([3,'lxevent custom-class'])
Z([[12],[[6],[[7],[3,'module']],[3,'uuidIdName']],[[5]]])
Z([[7],[3,'fixStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_43=true;
var x=['./sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_43_1()
var cMR=_mz(z,'view',['bindtap',0,'class',1,'id',1,'style',2],[],e,s,gg)
var oNR=_n('slot')
_(cMR,oNR)
_(r,cMR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.wxml'] = [$gwx63_XC_43, './sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.wxml'] = $gwx63_XC_43( './sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.js";define("sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=e(require("../../../base/event.js")),s=require("../../../constants/event-bus-names.js"),n=e(require("../../../base/lx.js")),d=require("../../../base/owl/owl-debounce-report.js"),o=e(require("../../../base/mtad/index.js")),l=e(require("../../../base/commonComponent-require.js")),h=o.default.adChargeBehavior;Component({behaviors:[l.default,h],externalClasses:["custom-class"],properties:{cid:{type:String,value:""},timeStamp:{type:String,value:"",observer:function(e,t){e!==t&&this.elementShow&&(this.validExpose=!0,this.expose())}},pageName:{type:String,value:""},rootTag:{type:String,value:""},fixStyle:{type:String,value:""},view:{type:Object,observer:function(e,t){e&&!t&&this.properties.lazyExpose&&this.elementShow&&(this.validExpose=!0,this.expose())}},view_bid:{type:String},click:{type:Object},click_bid:{type:String},lab:{type:Object,value:{}},labExtra:{type:Object,value:{}},lxKey:{type:String},uniqueKey:{type:String},lazyExpose:{type:Boolean,value:!1}},lifetimes:{ready:function(){try{!this.data.view&&this.data.view_bid&&(this.data.view={bid:this.data.view_bid,lab:this.data.lab,uniqueKey:this.data.uniqueKey||Math.random().toString()}),!this.data.click&&this.data.click_bid&&(this.data.click={bid:this.data.click_bid,lab:this.data.lab});var e=this.getCurrentPage();if(!e)return void(0,d.reportWarn)({type:"lxeventCurrentPageIsNull"});this.data.cid||(e.useDataCid?this.data.cid=e.data.cid:this.data.cid=e.cid),!this.data.widgetId&&e.widgetId&&(this.data.widgetId=e.widgetId),this.validExpose=!0,this.createLx(),this.observeView()}catch(e){console.error(e),(0,d.reportWarn)({type:"lxevent",content:e.stack})}},attached:function(){this.needReReportLx=!1;var e=this.getCurrentPage();e&&(this.needReReportLx=e.needReReportLx||!1),this.needReReportLx&&(this._reReportLx=this.reReportLx.bind(this),r.default.on(s.EventBusNames[2],this._reReportLx))},detached:function(){this.disconnectObserve(),this.needReReportLx&&r.default.off(s.EventBusNames[2],this._reReportLx)}},pageLifetimes:{show:function(){this.createLx(),this.lx&&this.lx.cid&&this.data.cid&&this.data.cid!==this.lx.cid||this.observeView()},hide:function(){this.lx&&this.lx.cid&&this.data.cid&&this.data.cid!==this.lx.cid||(this.validExpose=!0,this.disconnectObserve())}},methods:{observeView:function(){var e=this;(this.disconnectObserve(),this.data.rootTag)?this.triggerEvent("setObserverToLxEvent",{sonInstance:this},{bubbles:!0,composed:!0}):(this._observer=this.createIntersectionObserver({thresholds:[0]}),this._observer.relativeToViewport().observe(".lxevent",(function(t){e.elementShow=!1,t.intersectionRatio>0&&(e.elementShow=!0,e.expose())})))},createParentObserveView:function(){var e=arguments,t=this;return a(i().mark((function a(){var r,s;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(r=e.length>0&&void 0!==e[0]?e[0]:void 0,!t.data.rootTag||!r){i.next=11;break}if(t._observer=r,void 0!==t.uuidIdName){i.next=7;break}return i.next=6,t.asyncGetUuidIdName();case 6:t.uuidIdName=i.sent;case 7:s="".concat(t.data.rootTag," >>> #").concat(t.uuidIdName),t._observer.relativeTo(t.data.rootTag).observe(s,(function(e){t.elementShow=!1,e.intersectionRatio>0&&(t.elementShow=!0,t.expose())})),i.next=13;break;case 11:t._observer=t.createIntersectionObserver({thresholds:[0]}),t._observer.relativeToViewport().observe(".lxevent",(function(e){t.elementShow=!1,e.intersectionRatio>0&&(t.elementShow=!0,t.expose())}));case 13:case"end":return i.stop()}}),a)})))()},disconnectObserve:function(){this._observer&&this._observer.disconnect()},asyncGetUuidIdName:function(){var e=this;return new Promise((function(t){e.createSelectorQuery().select(".lxevent").boundingClientRect((function(e){if(e){var i=e.id;t(i)}else t(void 0)})).exec()}))},expose:function(){if(this.lx&&this.data.view&&this.validExpose){var e,i;this.data.view&&Object.keys(this.data.labExtra).length>0&&(this.data.view.lab=t(t({},this.data.view.lab),this.data.labExtra)),this.lx.cid=this.data.cid;var a,r,s=this.data.view.lab;if(null!==(e=s)&&void 0!==e&&e.adType&&null!==(i=s)&&void 0!==i&&i.adChargeInfo&&this.triggerAdEvent)s=this.triggerAdEvent("view",{bid:this.data.view.bid,lab:s,adInfo:{adType:null===(a=s)||void 0===a?void 0:a.adType,adChargeInfo:null===(r=s)||void 0===r?void 0:r.adChargeInfo}},{uniqueKey:this.data.view.uniqueKey});this.lx.view(this.data.view.bid,s||{},this.data.view.uniqueKey,!0),this.validExpose=!1,this.disconnectObserve()}},handleViewClick:function(){if(this.lx&&this.data.click){var e,i;this.data.click&&Object.keys(this.data.labExtra).length>0&&(this.data.click.lab=t(t({},this.data.click.lab),this.data.labExtra));var a,r,s=this.data.click.lab;if(null!==(e=s)&&void 0!==e&&e.adType&&null!==(i=s)&&void 0!==i&&i.adChargeInfo&&this.triggerAdEvent)s=this.triggerAdEvent("click",{bid:this.data.click.bid,lab:s,adInfo:{adType:null===(a=s)||void 0===a?void 0:a.adType,adChargeInfo:null===(r=s)||void 0===r?void 0:r.adChargeInfo}});this.lx.click(this.data.click.bid,s||{},!0)}},getCurrentLx:function(e,t){var i=global.lxMap[t];return i||(i=new n.default(e,t),global.lxMap[t]=i),i},createLx:function(){this.lx=this.getCurrentPage&&this.getCurrentPage().lx},reReportLx:function(e,t,i){var a;this.data.cid===e&&(this.data.widgetId&&i&&this.data.widgetId!==i||Array.isArray(t)&&t.includes(null===(a=this.data.view)||void 0===a?void 0:a.bid)||(this.lx&&this.lx.clean(),o.default.cleanAvoidRepetitionViewCache&&o.default.cleanAvoidRepetitionViewCache(),this.validExpose=!0,this.createLx(),this.observeView()))}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.js'});require("sub_medicine_pages/medicine/msc-components/biz-component/lxevent/index.js");