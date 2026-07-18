$gwx10_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_81 || [];
function gz$gwx10_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'油卡充值'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_81=true;
var x=['./tool-package/pages/oilsecure/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_81_1()
var oBX=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oBX)
var fCX=_n('app-privacy-setting')
_rz(z,fCX,'id',3,e,s,gg)
_(r,fCX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/index/index.wxml'] = [$gwx10_XC_81, './tool-package/pages/oilsecure/index/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/index/index.wxml'] = $gwx10_XC_81( './tool-package/pages/oilsecure/index/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/index/index.js";define("tool-package/pages/oilsecure/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("../../../../utils/debounce.js")),a=(o(require("../../../../utils/util.js")),require("../../../utils/helper.js")),r=o(require("../../../../requests/request"));function o(e){return e&&e.__esModule?e:{default:e}}var i;Page({data:{myInfo:"",list:[{price:"100",sellPrice:"96"},{price:"200",sellPrice:"198"},{price:"500",sellPrice:"490"},{price:"1000",sellPrice:"960"}],clickIndex:"",statementChecked:!0},onLoad:function(e){},onReady:function(){},onShow:(i=t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserInfo();case 2:return e.next=4,this.getQueryPrice();case 4:case"end":return e.stop()}}),t,this)}))),function(){return i.apply(this,arguments)}),getUserInfo:function(){var n=this;return t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getUserInfo)();case 2:(r=e.sent).userid&&n.setData({myInfo:r});case 4:case"end":return e.stop()}}),t)})))()},getQueryPrice:function(){var n=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.data.myInfo,e.prev=1,e.next=4,r.default.getQueryPrice({data:{platform:"706"}});case 4:a=e.sent,console.log(a,"miane"),e.next=11;break;case 8:throw e.prev=8,e.t0=e.catch(1),e.t0;case 11:case"end":return e.stop()}}),t,null,[[1,8]])})))()},handleItem:function(e){var t=e.currentTarget.dataset.index;this.setData({clickIndex:t})},statementCheckTap:function(){this.setData({statementChecked:!this.data.statementChecked})},toLogin:function(){wx.navigateTo({url:"/view/login/login?noauth=1"})},toOrder:(0,n.default)((function(){this.data.myInfo.userid?console.log("充值订单是H5"):this.toLogin()}),300),toCardEdit:(0,n.default)((function(){this.data.myInfo.userid?wx.navigateTo({url:"/tool-package/pages/oilsecure/card-edit/index?type=add"}):this.toLogin()}),300),toCardManage:(0,n.default)((function(){this.data.myInfo.userid?wx.navigateTo({url:"/tool-package/pages/oilsecure/card-manage/index"}):this.toLogin()}),300),toTicketManage:(0,n.default)((function(){this.data.myInfo.userid?wx.navigateTo({url:"/tool-package/pages/oilsecure/ticket-manage/index"}):this.toLogin()}),300),toServiceAgreement:(0,n.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("http://platform.app.autohome.com.cn/platform_v8.2.0/api/addoil/agree"))})}),300),toCommonProblem:(0,n.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://wz.autohome.com.cn/topic/2020/11/cfw-oilcard-charge/#/notice"))})})),callCustomerService:(0,n.default)((function(){getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):wx.makePhoneCall({phoneNumber:"400-866-2126"})}))});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/index/index.js'});require("tool-package/pages/oilsecure/index/index.js");