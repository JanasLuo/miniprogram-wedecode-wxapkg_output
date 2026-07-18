$gwx30_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_40 || [];
function gz$gwx30_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_40=true;
var x=['./pages/async-packages/common-comps/components/subscribe-message/subscribe-message.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_40_1()
var oPJ=_v()
_(r,oPJ)
if(_oz(z,0,e,s,gg)){oPJ.wxVkey=1
}
oPJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/subscribe-message/subscribe-message.wxml'] = [$gwx30_XC_40, './pages/async-packages/common-comps/components/subscribe-message/subscribe-message.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/subscribe-message/subscribe-message.wxml'] = $gwx30_XC_40( './pages/async-packages/common-comps/components/subscribe-message/subscribe-message.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/subscribe-message/subscribe-message";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/subscribe-message/subscribe-message.js";define("pages/async-packages/common-comps/components/subscribe-message/subscribe-message.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../../../config/hosts.js"),i=require("../../../../../business/common/login-util.js"),r=require("../../../../../utils/reminder-time-control-util.js"),a=require("../../../../../business/common/common.js");Component({properties:{isCustomHead:{type:Boolean,value:!1},isShow:{type:Boolean,value:!1}},data:{imageCDNPath:s.imageCDNPath,visible:!1},lifetimes:{attached:function(){this.setPageRef()},detached:function(){this.hideSubscribeTip(),this.removePageRef()}},observers:{isShow:function(e){this.setData({visible:e})}},methods:{getCurrentPage:function(){var e=getCurrentPages();return e[e.length-1]||null},setPageRef:function(){var e=this.getCurrentPage(),t=this.selectOwnerComponent();e&&e===t&&!e.$subscribeRef&&(e.$subscribeRef=this)},removePageRef:function(){var e=this.getCurrentPage();e&&e.$subscribeRef===this&&(this.data.visible&&this.hideSubscribeTip(),delete e.$subscribeRef)},hideSubscribeTip:function(){this.setData({visible:!1}),this.triggerEvent("handleIsShowSubscribeMessageTip",!1)},applyCallback:function(e,t){return"function"==typeof e&&e(t)},requestSubscribeMessage:function(s){var n=this;return t(e().mark((function t(){var c,u,o,b,l,g,h,p,f,m,v,d,S,w,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c=s.tmplIds,u=void 0===c?[]:c,o=s.success,b=s.fail,l=s.complete,g=s.everyDayOptions,p=(h=void 0===g?{}:g).messageTimeStorageKey,f=h.checkDescribeMessage,m=void 0===f||f,v=h.cb,d=!0,!p){e.next=15;break}if(!m){e.next=10;break}return e.next=7,(0,i.getNeedDescribeMessage)();case 7:e.t0=e.sent,e.next=11;break;case 10:e.t0=!0;case 11:e.t0&&wx.requestSubscribeMessage?(S=wx.getStorageSync(p),d=(!S||new Date(parseInt(S))<Date.now())&&u.length>0):d=!1,e.next=16;break;case 15:d=!0;case 16:if(!d){e.next=26;break}return e.next=19,(0,a.isPopSubscription)(u);case 19:(w=e.sent)&&n.setData({visible:!0}),n.triggerEvent("handleIsShowSubscribeMessageTip",!0),x=n,wx.requestSubscribeMessage({tmplIds:u,native:!0,success:function(e){x.applyCallback(o,e)},fail:function(e){x.applyCallback(b,e)},complete:function(e){w&&x.setData({visible:!1}),n.triggerEvent("handleIsShowSubscribeMessageTip",!1),p&&(wx.setStorage({key:p,data:(0,r.getNextUtcTime)()}),v&&v()),x.applyCallback(l,e)}}),e.next=27;break;case 26:v&&v();case 27:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/subscribe-message/subscribe-message.js'});require("pages/async-packages/common-comps/components/subscribe-message/subscribe-message.js");