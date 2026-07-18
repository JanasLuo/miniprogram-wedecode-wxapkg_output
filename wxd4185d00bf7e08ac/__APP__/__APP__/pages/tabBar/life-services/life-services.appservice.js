$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];
function gz$gwx_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isShowSubscribeMessageTip']]])
Z([1,false])
Z([[7],[3,'isShowSubscribeMessageTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./pages/tabBar/life-services/life-services.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var lAD=_v()
_(r,lAD)
if(_oz(z,0,e,s,gg)){lAD.wxVkey=1
}
var aBD=_mz(z,'subscribe-message',['isCustomHead',1,'isShow',1],[],e,s,gg)
_(r,aBD)
lAD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/tabBar/life-services/life-services.wxml'] = [$gwx_XC_6, './pages/tabBar/life-services/life-services.wxml'];else __wxAppCode__['pages/tabBar/life-services/life-services.wxml'] = $gwx_XC_6( './pages/tabBar/life-services/life-services.wxml' );
	;__wxRoute = "pages/tabBar/life-services/life-services";__wxRouteBegin = true;__wxAppCurrentFile__="pages/tabBar/life-services/life-services.js";define("pages/tabBar/life-services/life-services.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),s=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=b(require("../../../reducers/common-reducer/action-types.js")),n=b(require("../../../constants/cache-key/index.js")),i=require("../../../constants/template-id/index.js"),o=require("../../../config/hosts.js"),a=require("../../../static/libs/wx-app-redux/index.js"),u=require("../../../service/api/member/member.js"),c=require("../../../utils/util.js"),S=require("../../../utils/reminder-time-control-util.js"),l=require("../../../business/common/common.js"),h=require("../../../business/common/sensors.js"),E=require("../../../constants/event-tracking/sensors-event/event-name-map.js");function b(e){return e&&e.__esModule?e:{default:e}}var d={data:{url:"",isShowSubscribeMessageTip:!1},newMobile:"",oldMobile:null,newSessionId:"",oldSessionId:null,onLoad:function(){Date.now()>wx.getStorageSync(n.default.PREV_SHOW_LIFE_SERVICES_NEW_ICON)&&(wx.setStorageSync(n.default.PREV_SHOW_LIFE_SERVICES_NEW_ICON,(0,S.getNextUtcTime)()),wx.removeTabBarBadge({index:3}))},onShow:function(){var e=this;this.checkLogined().then((function(s){e.newMobile=s,e.newSessionId=e.store.getState().user.sessionId||""})).then(this.checkShouldRefresh.bind(this)).then((function(s){return s&&e.refresh()})).catch(this.refresh.bind(this)),(0,h.sensorsTrack)(E.SENSORS_EVENT_NAME.WX_LIFE_SERVICE_VIEW,{on_show:"1"})},onHide:function(){this.oldMobile=this.newMobile,this.oldSessionId=this.newSessionId},tabClickSensor:function(e){wx.getStorageSync(n.default.CUR_TAB_NAME)!==e.text&&(0,h.sensorsTrack)(E.SENSORS_EVENT_NAME.TABBAR_CLICK,{btn_name:"生活服务"}),wx.setStorageSync(n.default.CUR_TAB_NAME,e.text)},onTabItemTap:function(e){if(this.dispatch({type:r.default.UPDATE_TAB_ROUTER_HISTORY,payload:e.pagePath}),this.tabClickSensor(e),this.shouldShowSubscribeMessage()){this.showSubscribeMessage().then((function(){wx.setStorageSync(n.default.LIFE_SERVICES_SHOW_SUBSCRIBE_TIME,(0,S.getNextUtcTime)())}),(function(){return null}))}},onShareAppMessage:function(){return{title:"生活服务 为你精选",path:"/pages/tabBar/life-services/life-services"}},checkLogined:function(){return t(s().mark((function e(){var t,r,n,i,o;return s().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,u.wxMemIsBindReq)();case 2:return t=e.sent,r=(t||{}).data,i=(n=r||{}).success,o=n.obj,e.abrupt("return",i&&o&&o.mobile?o.mobile:"");case 6:case"end":return e.stop()}}),e)})))()},checkShouldRefresh:function(){if(this.store.getState().common.refreshLifeServices)return this.dispatch({type:r.default.UPDATE_REFRESH_LIFE_SERVICES,payload:!1}),!0;var e=this.newSessionId,s=this.oldSessionId,t=this.newMobile,n=this.oldMobile;return e!==s||t!==n},refresh:function(){var e=this.newSessionId,s=!!this.newMobile,t={"wxapp-version":o.version,suuid:s?e:"",timestamp:Date.now()},r="".concat(o.actualHost.cxHostName,"/we/cxmodules/live?").concat((0,c.objToUrlParam)(t));this.setData({url:r})},shouldShowSubscribeMessage:function(){var e=Number(wx.getStorageSync(n.default.LIFE_SERVICES_SHOW_SUBSCRIBE_TIME)),s=Date.now();return Number.isNaN(e)||s-e>=0},showSubscribeMessage:function(){var r=this;return t(s().mark((function t(){var n,o,a,u,S,h,E;return s().wrap((function(s){for(;;)switch(s.prev=s.next){case 0:if("function"==typeof wx.requestSubscribeMessage){s.next=2;break}return s.abrupt("return",Promise.reject(new TypeError("wx.requestSubscribeMessage is not a function")));case 2:return n=(0,c.usePromise)(),o=e(n,3),a=o[0],u=o[1],S=o[2],h=[i.TEMPLATE_ID.LIFE_SERVICES_ORDER_STATUS_NOTICE,i.TEMPLATE_ID.LIFE_SERVICES_ACT_PROGRESS_NOTICE,i.TEMPLATE_ID.LIFE_SERVICES_TRANSACTION_NOTICE],s.next=6,(0,l.isPopSubscription)(h);case 6:return(E=s.sent)&&r.setData({isShowSubscribeMessageTip:!0}),wx.requestSubscribeMessage({tmplIds:h,native:!0,success:u,fail:S,complete:function(){E&&r.setData({isShowSubscribeMessageTip:!1})}}),s.abrupt("return",a);case 10:case"end":return s.stop()}}),t)})))()}};(0,c.compose)(Page,(0,a.connectPage)())(d);
},{isPage:true,isComponent:true,currentFile:'pages/tabBar/life-services/life-services.js'});require("pages/tabBar/life-services/life-services.js");