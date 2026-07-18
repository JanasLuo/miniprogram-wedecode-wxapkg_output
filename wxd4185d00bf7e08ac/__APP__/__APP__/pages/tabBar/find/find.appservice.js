$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'welfareUrl']])
Z([1,false])
Z([[7],[3,'isShowSubscribeMessageTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./pages/tabBar/find/find.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
var oHB=_mz(z,'subscribe-message',['isCustomHead',1,'isShow',1],[],e,s,gg)
_(r,oHB)
bGB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/tabBar/find/find.wxml'] = [$gwx_XC_4, './pages/tabBar/find/find.wxml'];else __wxAppCode__['pages/tabBar/find/find.wxml'] = $gwx_XC_4( './pages/tabBar/find/find.wxml' );
	;__wxRoute = "pages/tabBar/find/find";__wxRouteBegin = true;__wxAppCurrentFile__="pages/tabBar/find/find.js";define("pages/tabBar/find/find.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../config/hosts.js"),n=S(require("../../../constants/cache-key/index.js")),s=require("../../../constants/web-view/index.js"),i=require("../../../utils/util.js"),r=require("../../../utils/reminder-time-control-util.js"),o=require("../../../static/libs/wx-app-redux/index.js"),c=require("../../../constants/template-id/index.js"),l=S(require("../../../reducers/common-reducer/action-types.js")),d=require("../../../service/api/member/member.js"),u=require("../../../business/common/common.js"),f=require("../../../business/common/sensors.js"),m=require("../../../constants/event-tracking/sensors-event/event-name-map.js");function S(e){return e&&e.__esModule?e:{default:e}}var b={data:{welfareUrl:"",sceneInfo:{sceneVal:"",id:""},isShowSubscribeMessageTip:!1},shareParam:{title:"",path:"",imageUrl:""},needloadWelfarePage:!1,from:"",onLoad:function(e){this.from=e.from||"",this.sceneInfo=this.sceneSplit(decodeURIComponent(e.scene||"")),this.needloadWelfarePage=!0,this.from&&"external"===this.from&&this.loadWelfarePage(this.sceneInfo),Date.now()>wx.getStorageSync(n.default.PREV_SHOW_WELFARE_NEW_ICON)&&(wx.setStorageSync(n.default.PREV_SHOW_WELFARE_NEW_ICON,(0,r.getNextUtcTime)()),wx.removeTabBarBadge({index:2}))},onShow:function(){var e=this;(0,d.wxMemIsBindReq)().then((function(t){var a=t.data;if(e.needUpdateBindMobile)return e.needUpdateBindMobile=!1,e.needloadWelfarePage=!1,void(e.lastBindMobile=a.obj&&a.obj.mobile?a.obj.mobile:void 0);a.success&&a.obj?(e.needloadWelfarePage=!1,a.obj.mobile!==e.lastBindMobile&&(e.lastBindMobile=a.obj.mobile,e.needloadWelfarePage=!0)):e.lastBindMobile&&(e.lastBindMobile=void 0,e.needloadWelfarePage=!0)})).catch((function(){e.lastBindMobile&&(e.lastBindMobile=void 0,e.needloadWelfarePage=!0),e.needUpdateBindMobile&&(e.needUpdateBindMobile=!1)})),(0,f.sensorsTrack)(m.SENSORS_EVENT_NAME.WX_SUPER_COUPON_VIEW,{on_show:"1"})},subscribeAndLoadPage:function(){var a=this;return t(e().mark((function t(){var s,i,o,l,d,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=(new Date).getTime(),i=wx.getStorageSync(n.default.FIND_PAGE_ACTIVITY_PROGRESS),o=!i||s>new Date(i).getTime(),l=a,!o||!wx.requestSubscribeMessage){e.next=13;break}return d=[c.TEMPLATE_ID.FIND_PAGE_ACTIVITY_PROGRESS,c.TEMPLATE_ID.FIND_PAGE_ACTIVITY_EXPIRE,c.TEMPLATE_ID.SIGN_TO_REMAND],e.next=8,(0,u.isPopSubscription)(d);case 8:(f=e.sent)&&a.setData({isShowSubscribeMessageTip:!0}),wx.requestSubscribeMessage({tmplIds:d,native:!0,complete:function(){f&&l.setData({isShowSubscribeMessageTip:!1}),wx.setStorageSync(n.default.FIND_PAGE_ACTIVITY_PROGRESS,(0,r.getNextUtcTime)()),l.loadWelfarePage(l.sceneInfo)}}),e.next=14;break;case 13:a.needloadWelfarePage&&l.loadWelfarePage(l.sceneInfo);case 14:case"end":return e.stop()}}),t)})))()},tabClickSensor:function(e){wx.getStorageSync(n.default.CUR_TAB_NAME)!==e.text&&(0,f.sensorsTrack)(m.SENSORS_EVENT_NAME.TABBAR_CLICK,{btn_name:"会员福利"}),wx.setStorageSync(n.default.CUR_TAB_NAME,e.text)},onTabItemTap:function(e){this.dispatch({type:l.default.UPDATE_TAB_ROUTER_HISTORY,payload:e.pagePath}),this.subscribeAndLoadPage(),this.tabClickSensor(e)},sceneSplit:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t={sceneVal:"",id:""};if(e){var a=e.split("__");a[0]===s.SCENE_CONSTANT.SFC_GIFT.type&&(t.sceneVal=a[0]||"",t.id=a[1]||"")}return t},loadWelfarePage:function(e){var t=wx.getStorageSync("".concat(this.store.getState().common.hostType,"STG_sessionId")),n=(new Date).getTime();this.setData({welfareUrl:"".concat(a.actualHost.cxHostName,"/wxaccess/weixin/activity/sfwxappczfl?p1=").concat(e.id||622,"&suuid=").concat(t,"&timestamp=").concat(n)})},postMessageHandler:function(e){var t=this;(e.detail.data||[]).forEach((function(e){var a=e.type,n=e.params;if(a===s.POST_MESSAGE_TYPE.UPDATE_SHARE_PARAM){var i=n.title,r=n.path,o=n.imageUrl,c=t.shareParam;c.title=i||"",c.path=r||"",c.imageUrl=o||""}}))},onShareAppMessage:function(){return this.shareParam}};(0,i.compose)(Page,(0,o.connectPage)())(b);
},{isPage:true,isComponent:true,currentFile:'pages/tabBar/find/find.js'});require("pages/tabBar/find/find.js");