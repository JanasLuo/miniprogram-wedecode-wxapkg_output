$gwx15_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_3 || [];
function gz$gwx15_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_3=true;
var x=['./pages/pai/pages/orderList/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_3_1()
var hU=e_[x[0]].i
_ai(hU,x[1],e_,x[0],1,1)
var oV=_v()
_(r,oV)
var cW=_oz(z,1,e,s,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],2,14)
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pai/pages/orderList/index.wxml'] = [$gwx15_XC_3, './pages/pai/pages/orderList/index.wxml'];else __wxAppCode__['pages/pai/pages/orderList/index.wxml'] = $gwx15_XC_3( './pages/pai/pages/orderList/index.wxml' );
	;__wxRoute = "pages/pai/pages/orderList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pai/pages/orderList/index.js";define("pages/pai/pages/orderList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../app"),(wx.webpackJsonppai=wx.webpackJsonppai||[]).push([[770],{5520:function(e,r,n){var t=n(5934),a=n(4321),o=n(6453),c=n(8769),i=n(9688),s=n(455),u=n(7588),p=n.n(u),d=n(8350),l=n(3333),f=n(7815),x=n(7456),m=n(4720),v=n(7668),g=n(688),y=n(5105),b=n(905),h=n(943),C={main:"orderList__main___bK3Fu"},Z=n(9568),j=n(5237),k=(0,j.jsx)(m.Z,{data:{img:g.Zd,content:"您还没有已领取的商品哦~"}}),w={navigationBarTitleText:"我的领取",navigationStyle:"custom",usingComponents:{"nav-bar":"/components/nav-bar/nav-bar"}};Page((0,t.createPageConfig)(function(){var e,r={title:"我的领取"},n={pageIndex:1,pageSize:10},t=p().getCurrentInstance(),u=(null===t||void 0===t||null===(e=t.router)||void 0===e?void 0:e.params)||{},m=(null===u||void 0===u?void 0:u.cbd)||"",w=(0,s.useState)(),_=(0,i.Z)(w,2),q=_[0],I=_[1],O=(0,s.useState)(0),T=(0,i.Z)(O,2),F=T[0],D=T[1];(0,b.ze)("W_jdgwxcx_CampusSampleMachine_MyOrder",30),(0,b.K5)([q]);var L=(0,s.useCallback)(function(e){console.log("handle-List-Data.data:%o"),I(e)},[]),M=(0,s.useCallback)(function(){console.log("reload page. times: "),D(function(e){return e+1})},[]),S=(0,s.useCallback)(function(){var e=(0,c.Z)((0,a.Z)().mark(function e(r){return(0,a.Z)().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,l.Fw)((0,o.Z)({},r));case 2:return e.abrupt("return",e.sent);case 3:case"end":return e.stop()}},e)}));return function(r){return e.apply(this,arguments)}}(),[]),B=(0,s.useMemo)(function(){return(0,y.y3)(x.Z,{getListData:S,listDataParams:n,NoContentComp:function(){return k}})},[S,F]),E=(0,s.useCallback)(function(){var e=(0,c.Z)((0,a.Z)().mark(function e(r,n,t){var o,c,i,s,u,d,l;return(0,a.Z)().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("handle-Btn-Click.data:%o",r,n,t),o=n||{},c=o.orderId,i=o.sku,s=o.orderType,u=t||{},d=u.btnId,l={pay:"MyOrder_UnpaidOrder_Event",cancel:"MyOrder_CancelOrder_Event"},h.j.clic(l[d],{orderid:c,skuid:i}),"cancel"!==d){e.next=8;break}return R(n),e.abrupt("return");case 8:"pay"===d&&J(n),"checkCode"===d&&(v.F3.type=2,v.F3.orderType=s||0,p().navigateTo({url:"".concat(g.ph,"&orderId=").concat(c,"&cbd=").concat(m,"&orderType=").concat(s,"&type=2")}));case 10:case"end":return e.stop()}},e)}));return function(r,n,t){return e.apply(this,arguments)}}(),[]),J=function(){var e=(0,c.Z)((0,a.Z)().mark(function e(r){var n,t,o,c;return(0,a.Z)().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.orderId,t=r.orderType,e.next=3,(0,Z.s)({orderId:n});case 3:if(o=e.sent,1===(c=o.cashCode)){e.next=7;break}return e.abrupt("return");case 7:v.F3.needReloadCabinetList=!0,v.F3.succOrderId=n,M(),v.F3.type=1,v.F3.orderType=t||0,p().navigateTo({url:"".concat(g.ph,"&orderId=").concat(n,"&cbd=").concat(m,"&orderType=").concat(t,"&type=1")});case 13:case"end":return e.stop()}},e)}));return function(r){return e.apply(this,arguments)}}(),R=function(){var e=(0,c.Z)((0,a.Z)().mark(function e(r){var n,t,o,c,i;return(0,a.Z)().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.orderId,t=r.status,e.next=3,(0,l.sl)({orderId:n});case 3:if(o=e.sent,c=o||{},i=c.errCode,console.log("Cancel-Order",o),0!==i){e.next=12;break}return v.F3.needReloadCabinetList=!0,p().showToast({title:2===t?"取消订单发起成功，待审核后完成退款":"取消成功",icon:"none"}),e.next=11,(0,h.pc)();case 11:M();case 12:case"end":return e.stop()}},e)}));return function(r){return e.apply(this,arguments)}}();return(0,j.jsxs)(d.View,{className:"".concat(C.container),children:[(0,j.jsx)(f.Z,{navBarData:r}),(0,j.jsx)(d.View,{className:"".concat(C.main," expo"),"data-eid":"testexpo",children:(0,j.jsx)(B,{expid:"MyOrder_OrderCard_Event_Expo",onBtnClick:E,onDataChange:L})})]})},"pages/orderList/index",{root:{cn:[]}},w||{}))},8350:function(e){e.exports=require("@plato/tarojs/components")},455:function(e){e.exports=require("@plato/tarojs/react")},5237:function(e){e.exports=require("@plato/tarojs/react-jsx-runtime")},5934:function(e){e.exports=require("@plato/tarojs/runtime")},7528:function(e){e.exports=require("@plato/tarojs/taro")},3019:function(e){e.exports=require("~/api/JDReport/JDReport")},257:function(e){e.exports=require("~/common/fe_report/usability")},8237:function(e){e.exports=require("~/common/finger-report/fm.min-1.1.2.6")},8051:function(e){e.exports=require("~/common/login/login.js")},3361:function(e){e.exports=require("~/libs/sha256")},3321:function(e){e.exports=require("~/miniprogram_npm/@legos/js-security-jdxcx/index.js")},4666:function(e){e.exports=require("~/models/pay/wechat_pay.js")}},function(e){var r=function(r){return e(e.s=r)};e.O(0,[216,592],function(){return r(5520)}),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/pai/pages/orderList/index.js'});require("pages/pai/pages/orderList/index.js");