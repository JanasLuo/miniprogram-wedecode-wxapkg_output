$gwx_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_37 || [];
function gz$gwx_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'templateId']]]],[[2,'!'],[[2,'!'],[[7],[3,'machData']]]]],[[2,'!'],[[2,'!'],[[7],[3,'contextId']]]]])
Z([3,'onError'])
Z([[7],[3,'biz']])
Z([[7],[3,'contextId']])
Z([[7],[3,'machData']])
Z([[7],[3,'moduleId']])
Z([[7],[3,'templateId']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_37=true;
var x=['./components/mach-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_37_1()
var xAQ=_v()
_(r,xAQ)
if(_oz(z,0,e,s,gg)){xAQ.wxVkey=1
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,1,e,s,gg)){oBQ.wxVkey=1
var fCQ=_mz(z,'mach-container',['bind:moduleError',2,'biz',1,'contextId',2,'machData',3,'moduleId',4,'templateId',5],[],e,s,gg)
_(oBQ,fCQ)
}
oBQ.wxXCkey=1
oBQ.wxXCkey=3
}
xAQ.wxXCkey=1
xAQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/mach-container/index.wxml'] = [$gwx_XC_37, './components/mach-container/index.wxml'];else __wxAppCode__['components/mach-container/index.wxml'] = $gwx_XC_37( './components/mach-container/index.wxml' );
	;__wxRoute = "components/mach-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/mach-container/index.js";define("components/mach-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../@babel/runtime/helpers/interopRequireDefault").default;require("../../@babel/runtime/helpers/Arrayincludes");var r=require("../../@babel/runtime/helpers/objectWithoutProperties");require("../../@babel/runtime/helpers/Objectentries");var a=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),s=e(require("../../npm/r2x/module-container/lib/index.js")),u=require("../../adapter/index.js"),c=t(require("../../utils/business/errorInfoReport.js")),o=require("../../pages/index/index-container-utils.js"),l=require("../../constants.js"),d=["eventid","chargeinfo","adtype"],p=["eventid","chargeinfo","adtype"],h=require("../../api/index.js").machRequestApi,m=require("../../npm/qs/lib/index.js"),f=require("../../utils/store-search-statistics-util.js"),v={},b="../../sub-mach/template-map.js",g=[function(){return require.async(b)}],y=new Map,_=function(e,t,r){var a=Promise.resolve(e());return t.set(r,(function(){return a})),a.then((function(e){return t.set(r,(function(){return e})),{status:"ful",value:e}})).catch((function(e){return t.delete(r),{status:"rej",reason:e}}))},x=u.wxAPI.navigateTo,j=u.wxAPI.switchTab,w=require("../../api/analytics.js").event,q=function(e,t){return new RegExp("^(".concat(e,")")).test(t)},I=function(e){return e.replace("https://sgwxapp","")};require("../../npm/@sgfe/sg-replace-comp/index.js").component({externalClasses:["my-class"],properties:{machData:{type:Object,value:""},templateId:String,styles:String,extraData:Object,moduleId:String,biz:String},data:{contextId:null,show:!0},lifetimes:{attached:function(){var e,t=this,b=this;s.default.registerKNB("eventBusOnWeapp",(function(e,t){u.eventBus.on(e,(function(e){var r=e.messageName,a=e.messageData;t({messageName:r,messageData:a})}))})),s.default.registerKNB("openWebview",(function(e){b.jump(I(e.url))})),s.default.registerKNB("getUserInfo",(function(e){var t=e.success,r=e.fail;try{var a=(0,u.getStore)().getState().user||wx.getStorageSync("user");t&&t({userId:a&&a.user_id?a.user_id:"-1"})}catch(e){r&&r(e)}})),s.default.registerKNB("login",(function(){(0,u.Login)()})),s.default.registerNativeModule("wmsmapi",{request:(e=i(a().mark((function e(t){var r,i,s;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.path,i=t.parameters,e.prev=1,e.next=4,h(n(n({},i),{},{tileUrl:r}));case 4:return s=e.sent,e.abrupt("return",{code:0,data:{code:0,data:s}});case 8:return e.prev=8,e.t0=e.catch(1),e.abrupt("return",{code:0,data:{code:e.t0.code||1,msg:e.t0.message}});case 11:case"end":return e.stop()}}),e,null,[[1,8]])}))),function(t){return e.apply(this,arguments)})});var x,j,q=s.ContainerContext.createContext({templateMap:(x=g,j="requireUserTem",Promise.all(x.map((function(e,t){return y.has(t)?Promise.resolve(y.get(t)()).then((function(e){return{status:"ful",value:e}})).catch((function(){return y.delete(t),_(e,y,t)})):_(e,y,t)}))).then((function(e){try{v[j]||(v[j]=!0,c.default.raptorSetMetric(j,1,{status:(e||[]).map((function(e){return e&&e.status||"fulrej"})).join(","),keys:(e||[]).map((function(e){return e&&e.value?Object.keys("[object Object]"===Object.prototype.toString.call(e.value)?e.value:{}).length:"-1"})).join(",")}))}catch(e){console.log(e)}return e.reduce((function(e,t){return"ful"===t.status?Object.assign({},e,t.value):e}),{})}))),onLxEvent:function(e,t,r){var a=r.dynBundleVer,n=t||{},i=n.bid,s=n.lab,u=n.val_lab,c=n.sh;if(i)if(u){var o=f.appendCommonParams(u),l=this.data&&this.data.machData&&this.data.machData.mach_custom_env_value&&this.data.machData.mach_custom_env_value.index,d=this.data&&this.data.machData&&this.data.machData.mach_custom_env_value&&this.data.machData.mach_custom_env_value.bu_id?this.data.machData.mach_custom_env_value.bu_id:null;d&&(o.bu_id=d),f.appendIndex(i,o,l),f.appendPoiProductCardIndex(i,o,l),u.ad&&(o.dynBundleVer=a,o.dynBundleId=this.data.templateId),w({event_type:1===e?"view":"click",val_bid:i,val_lab:o})}else{if(!0===c&&s.charge_info){var p=s.charge_info;try{"string"==typeof p&&(p=m.parse(p||""))}catch(e){}var h={adType:s.ad_type||s.adType,adChargeInfo:p};s.ad=JSON.stringify(h),s.dynBundleVer=a,s.dynBundleId=s.templateId||this.data.templateId}s&&i&&w({event_type:1===e?"view":"click",val_bid:i,val_lab:s})}},onShEvent:function(e,t,r){var a=r.dynBundleVer;try{var n=t.bid,i=t.lab,u=t.val_lab;if(!n)return;var c=i||u||{},o=c.ad_type,d=c.charge_info;try{"string"==typeof d&&(d=m.parse(d||""))}catch(e){}var p=m.parse(m.stringify(d||{}));for(var h in p)if(Array.isArray(p[h])&&p[h].length){var f=p[h];p[h]=f[0],p[h].length>1&&(p["actenv_".concat(h)]=f[f.length-1])}var v=Object.entries(p);v=(v=v.map((function(e){return"".concat(e[0],"=").concat(e[1])}))).join("&"),v="".concat(v,"&dynBundleId=").concat(c.templateId||this.data.templateId||"","&dynBundleVer=").concat(a),s.NativeModules.call("wmstatistics",1===e?"viewsh":"clicksh",JSON.stringify({eventid:n,chargeinfo:v,adtype:o,ext:m.stringify({mach_type:"R2XModule",wm_ctype:l.NAME}),templateId:c.templateId||""}),(function(){}))}catch(e){}},onClick:function(e){return b.jump(e),!0},machNativeEventHandler:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"{}",r={};try{r=JSON.parse(t)}catch(e){r=t,console.log(e)}switch(e){case"jump":b.jump(I(r.scheme));break;case"jump_to_search":var a=r.scheme.replace("categoryType","category_type").replace("query","keyword");a+="&src_page=p_homepage&source=search_down_text",b.jump(I(a));break;case"home_kingkong_update_bubble_data":var n=this.data.machData.primary_filter_condlist,i=void 0===n?[]:n,s=i.findIndex((function(e){return e.bubble&&e.bubble.bubble_id===r.bubble.bubble_id}));(0,o.getBubbleLocalInfo)(s,i.length,r.bubble.show_strategy,r.bubble);break;default:b.triggerEvent(e,r)}},renderListener:function(e){"success"===(e||{}).type&&b.triggerEvent("machRenderSuccess")}});s.default.registerNativeModule("smstatistics",{viewlx:function(e){q&&q.opt.onLxEvent.call(t,1,e,{})},clicklx:function(e){q&&q.opt.onLxEvent.call(t,2,e,{})},viewsh:function(e){var a=e||{},i=a.eventid,s=a.chargeinfo,u=a.adtype,c=r(a,d),o={bid:i,lab:n({ad_type:u,charge_info:s},c)};q&&q.opt.onShEvent.call(t,1,o,{})},clicksh:function(e){var a=e||{},i=a.eventid,s=a.chargeinfo,u=a.adtype,c=r(a,p),o={bid:i,lab:n({ad_type:u,charge_info:s},c)};q&&q.opt.onShEvent.call(t,2,o,{})}}),this.setData({contextId:q.id})}},methods:{jump:function(e){var t=e;if(t&&t.indexOf("undefined&")>-1){var r=(this.data.machData||{}).product.scheme;t=t.replace("undefined",r)}if(q("https|http",t))x({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(t)),notNeedAdapter:!1});else if(function(e){return["/pages/index/index","/pages/orders/orders","/pages/mine/mine"].some((function(t){return q(t,e)}))}(t))j({url:t});else{var a=(this.data.machData||{}).mach_biz_custom_data,n=(void 0===a?{}:a).source_id;t.includes("/web-view/web-view"),x({url:t,isPreLoad:"supermarket-poi-card-style"===n})}},onError:function(e){try{this.triggerEvent("machRenderFailure",e);var t=e&&e.detail&&e.detail||{error:{error:{},type:"default"}},r=t.error.type;if("SystemError"===r&&(this.triggerEvent("machSystemError",e),t.error.msg.indexOf("找不到执行的Function")>-1))return;if(["ExprError","JSError"].includes(r)&&delete t.error.error.stack,"ExprError"===r)return;c.default.reportErrorInfo("mach-module-error",JSON.stringify(t))}catch(e){}}}});
},{isPage:false,isComponent:true,currentFile:'components/mach-container/index.js'});require("components/mach-container/index.js");