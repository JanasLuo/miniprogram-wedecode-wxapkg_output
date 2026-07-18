$gwx_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_79 || [];
function gz$gwx_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'/miniprogram/activity/buyTenGiveOne/coach-sign-banner.webp'])
Z([3,'rule-main'])
Z([3,'/miniprogram/activity/buyTenGiveOne/coach-sign-rule1.webp'])
Z([3,'/miniprogram/activity/buyTenGiveOne/coach-sign-rule2.webp'])
Z([3,'/miniprogram/activity/buyTenGiveOne/coach-sign-rule3.webp'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_79=true;
var x=['./pages/activity/buyTenGiveOne/coachEntry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_79_1()
var hIT=_n('oss-image')
_rz(z,hIT,'url',0,e,s,gg)
_(r,hIT)
var oJT=_n('view')
_rz(z,oJT,'class',1,e,s,gg)
var cKT=_n('oss-image')
_rz(z,cKT,'url',2,e,s,gg)
_(oJT,cKT)
var oLT=_n('oss-image')
_rz(z,oLT,'url',3,e,s,gg)
_(oJT,oLT)
var lMT=_n('oss-image')
_rz(z,lMT,'url',4,e,s,gg)
_(oJT,lMT)
_(r,oJT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/buyTenGiveOne/coachEntry/index.wxml'] = [$gwx_XC_79, './pages/activity/buyTenGiveOne/coachEntry/index.wxml'];else __wxAppCode__['pages/activity/buyTenGiveOne/coachEntry/index.wxml'] = $gwx_XC_79( './pages/activity/buyTenGiveOne/coachEntry/index.wxml' );
	;__wxRoute = "pages/activity/buyTenGiveOne/coachEntry/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/buyTenGiveOne/coachEntry/index.js";define("pages/activity/buyTenGiveOne/coachEntry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("@/common/index"),a=require("@/utils/common.js"),r=require("@/request/buyTenGiveOne.js"),s=require("@/request/generic-server"),i=require("@/request/coach-server");Page({data:{btnStatus:{class:"",type:"signUp",name:"我要报名"}},onLoad:function(n){var r=this;return t(e().mark((function t(){var i,u,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!n.scene){e.next=5;break}return e.next=3,(0,s.reqQRCodeQuery)({sceneId:n.scene});case 3:i=e.sent,n=(0,a.safeJsonParse)(i.data);case 5:o=(u=n).shareId,c=u.registerSource,o&&wx.setStorageSync("shareId",o),c&&wx.setStorageSync("registerSource",c),wx.reportEvent("event_0016",{}),r.initStatus();case 10:case"end":return e.stop()}}),t)})))()},initStatus:(0,n.loginRequired)((function(){var e=this;(0,r.getActivityAuditResult)().then((function(t){var n=t.data.state;0===n?e.addStatus({class:"disabled",type:null,name:"报名审核中"}):1===n?e.addStatus({class:"agree",type:"agree",name:"审核通过，点击领取出单秘笈"}):2===n&&e.addStatus({class:"disabled",type:null,name:"您的审核不通过，请联系助教老师"})}))})),onSignUp:function(e){var t=e.currentTarget.dataset.type;this[t]&&this[t]()},addStatus:function(e){this.setData({btnStatus:e})},signUp:function(){var n=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.reportEvent("event_0017",{}),e.next=3,(0,i.checkUserIsRegisterCoach)();case 3:if(!e.sent.data){e.next=14;break}return e.next=7,(0,r.coachSignUp)();case 7:if(e.sent.data){e.next=10;break}return e.abrupt("return");case 10:n.isToast(),n.addStatus({class:"disabled",type:null,name:"报名审核中"}),e.next=15;break;case 14:wx.navigateTo({url:"/pages/settled/stepOne/stepOne"});case 15:case"end":return e.stop()}}),t)})))()},isToast:function(){wx.showToast({title:"感谢参与！审核结果我们将有老师联系您~",icon:"none",duration:2e3})},agree:function(){wx.navigateTo({url:"/pages/activity/buyTenGiveOne/coachEntry/operateMethod/index"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"恭喜您获得爱教练百万补贴参与资格~",imageUrl:(0,a.ossImageUrl)("/miniprogram/activity/buyTenGiveOne/coach-share-card-image.png"),path:(0,n.getPageSharePath)({path:null,params:{registerSource:"r6"}})}}});
},{isPage:true,isComponent:true,currentFile:'pages/activity/buyTenGiveOne/coachEntry/index.js'});require("pages/activity/buyTenGiveOne/coachEntry/index.js");