$gwx48_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_18 || [];
function gz$gwx48_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'couponInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_18=true;
var x=['./waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_18_1()
var oNI=_v()
_(r,oNI)
if(_oz(z,0,e,s,gg)){oNI.wxVkey=1
}
oNI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.wxml'] = [$gwx48_XC_18, './waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.wxml'] = $gwx48_XC_18( './waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.js";define("waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../../adapter/base/baseComponent/common.js")),r=require("../../../utils/waimai-version.js"),a=e(require("../../../adapter/globalData/getAppPHF.js")),s=e(require("../../../utils/requestNewUserRights.js")),o=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0}),u=require("../../../constants.js").EVENT,h=(0,a.default)();(0,i.default)({properties:{pageId:{type:Number,value:1},pageCid:{type:String,value:"c_waimai_4doz7gra"}},data:{couponInfo:null},pageLifetimes:{show:function(){this.loginStatusChange&&(this.requestRights({activityUniqueId:"pinhaofan_xin_ren_kai_ping,pinhaofan-olduserrights"}),this.loginStatusChange=!1)}},lifetimes:{attached:function(){this.requestRights(),this.observeLoginStatus(),this.observeChannelId(),this.observeLocationChange()},detached:function(){o.offAppShow&&o.offAppShow(this.listener)}},methods:{requestRights:function(e){var i=this;return n(t().mark((function n(){var r,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=(e||{}).activityUniqueId,t.next=4,(0,s.default)({activityUniqueId:r,showRights:!1,pageId:i.properties.pageId});case 4:(a=t.sent)&&1===a.sendResult&&(a.newUser?i.triggerEvent("pageRefresh"):i.triggerEvent("productListRefresh"));case 6:case"end":return t.stop()}}),n)})))()},getCurrentPage:function(){var e="",t=getCurrentPages();return t&&0!==t.length&&(e=(t[t.length-1]||{}).route),e},observeLoginStatus:function(){var e=this;this.loginStatusChange=!1,h.eventBus.on("user:login",(function(){e.loginStatusChange=!0}))},observeChannelId:function(){var e=this;this.channelId=(0,r.getVersionChannelCode)(),this.listener=function(){try{setTimeout((function(){if("pages/index/index"===e.getCurrentPage()){var t=(0,r.getVersionChannelCode)();e.channelId!==t&&(e.channelId=t,e.requestRights({activityUniqueId:"pinhaofan_xin_ren_kai_ping,pinhaofan-olduserrights"}))}}),500)}catch(e){}},o.onAppShow&&o.onAppShow(this.listener)},observeLocationChange:function(){var e=this;(0,a.default)().eventBus.on(u.LOCATION_CHANGE,(function(){setTimeout((function(){"pages/index/index"===e.getCurrentPage()&&e.requestRights()}),200)}))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.js'});require("waimai-bargain-sub1/async-market-components/new-user-giftpacks/sendRightsComp/index.js");