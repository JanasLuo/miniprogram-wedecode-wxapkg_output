$gwx55_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_46 || [];
function gz$gwx55_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d4']])
Z([3,'_e0'])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d1']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_46=true;
var x=['./food3/pages/spread-qrcode-landing/pages/Home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_46_1()
var cNN=_v()
_(r,cNN)
if(_oz(z,0,e,s,gg)){cNN.wxVkey=1
var hON=_mz(z,'c-2f5904',['__tagId',1,'cooperateType',1,'initialCommentData',2,'isMustEatPoi',3,'onPageDataChange',4,'pageData',5,'poiId',6],[],e,s,gg)
_(cNN,hON)
}
cNN.wxXCkey=1
cNN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food3/pages/spread-qrcode-landing/pages/Home/index.wxml'] = [$gwx55_XC_46, './food3/pages/spread-qrcode-landing/pages/Home/index.wxml'];else __wxAppCode__['food3/pages/spread-qrcode-landing/pages/Home/index.wxml'] = $gwx55_XC_46( './food3/pages/spread-qrcode-landing/pages/Home/index.wxml' );
	;__wxRoute = "food3/pages/spread-qrcode-landing/pages/Home/index";__wxRouteBegin = true;__wxAppCurrentFile__="food3/pages/spread-qrcode-landing/pages/Home/index.js";define("food3/pages/spread-qrcode-landing/pages/Home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../npm/@max/jsx2mp-runtime_1.0.9"),n=require("../../../npm/_max/leez-style-util_2.2.12/lib/main/index.js"),s=require("../../utils/mix/lx/index.weapp"),u=require("../../utils/lxReporter"),p=require("../../utils/api/loginstate.weapp"),c=require("../../utils/jump"),l=require("../../api/poiInfo"),d=require("../../api/bizNews"),m=require("../../api/workWeixin"),f=require("../../api/resource"),g=require("../../api/recommendedDishList"),x=require("../../api/dealList"),v=require("./service"),h=require("../../utils/mix/toast/index.weapp"),b=require("../../api/commentInfo"),C=require("../../utils/mix/report/index.weapp"),I=require("../../constant/index");(0,C.getOwl)(),(0,s.initLxSDK)(),(0,n.setRemConfig)({enabled:!0});function D(o){var n=function(e){var r=null==e?void 0:e.location._currentPageOptions;return{poiId:null==r?void 0:r.poiId,cooperateType:null==r?void 0:r.cooperate_type}}(o),s=n.poiId,D=n.cooperateType,E=(0,a.useState)({}),_=t(E,2),k=_[0],T=_[1],q=(0,a.useState)(null),w=t(q,2),S=w[0],L=w[1],M=(0,a.useState)(!1),P=t(M,2),y=P[0],R=P[1],z=(0,a.useMemo)((function(){return(null==S?void 0:S.length)?{data:S,limit:25,start:0,poiId:s}:null}),[S,s]);(0,a.useEffect)((function(){u.lxReporter.init({poiId:s,cooperateType:D}),u.lxReporter.pvReport()}),[D,s]);var K=(0,a.useCallback)(r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,p.ensureLogin)();case 3:return e.next=5,(0,p.checkLogin)();case 5:if(e.sent){e.next=11;break}return console.info("initCheck 未登录 redirectToPoi"),(0,c.redirectToFoodHome)(),(0,C.reportMetric)(I.METRIC_KEYS.login,0),e.abrupt("return");case 11:(0,C.reportMetric)(I.METRIC_KEYS.login,1),e.next=18;break;case 14:e.prev=14,e.t0=e.catch(0),(0,C.reportError)("SpreadQrCode-login_error",e.t0),(0,C.reportMetric)(I.METRIC_KEYS.login,0);case 18:case"end":return e.stop()}}),r,null,[[0,14]])}))),[]),N=(0,a.useCallback)(r(e().mark((function r(){var i,o,a,n,u,p,h,b,E,_,k,q,w,S,L;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Promise.all([(0,l.getPoiInfo)(s),(0,d.getBizNews)(s),(0,g.getDishList)(s),(0,x.getDealList)(s),(0,m.getWorkWeixin)(s),(0,f.getResource)(s,D)]);case 3:if(o=e.sent,a=t(o,6),n=a[0],u=a[1],p=a[2],h=a[3],b=a[4],E=a[5],(0,v.pageDataCheck)({poiInfo:n,dishData:p,bizNews:u})){e.next=17;break}return(0,c.redirectToPoi)(s),(0,C.reportMetric)(I.METRIC_KEYS.mainDataCheck,0),(0,C.reportError)("SpreadQrCode-initFirstPageData_error",{},{tags:{poiId:s,cooperateType:D,poiInfo:n,dishData:p,bizNews:u,workWeixin:b,resource:E}}),e.abrupt("return");case 17:(null==h?void 0:h.mustEatPoi)?R(!0):R(!1),_=(0,v.parseDishData)(p),k=_.recommendDeal,q=_.bizSpeciality,w=[],S=[],(null==h?void 0:h.mealList)&&(w=h.mealList.filter((function(e){return!(null==e?void 0:e.mustEatDeal)})),S=h.mealList.filter((function(e){return null==e?void 0:e.mustEatDeal}))),L=(null===(i=null==h?void 0:h.coupon)||void 0===i?void 0:i.couponList)||[],T({poiInfo:n,bizNews:u,recommendDeal:k,bizSpeciality:q,dealList:w,mustEatDealList:S,workWeixin:b,couponList:L,resource:E}),(0,C.reportMetric)(I.METRIC_KEYS.mainDataCheck,1),e.next=32;break;case 27:e.prev=27,e.t0=e.catch(0),(0,c.redirectToPoi)(s),(0,C.reportError)("SpreadQrCode-initFirstPageData_error",e.t0,{tags:{poiId:s,cooperateType:D}}),(0,C.reportMetric)(I.METRIC_KEYS.mainDataCheck,0);case 32:case"end":return e.stop()}}),r,null,[[0,27]])}))),[D,s]),Y=(0,a.useCallback)(r(e().mark((function r(){var i,o,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([(0,b.getCommentInfos)({poiId:s,limit:25,start:0})]);case 2:i=e.sent,o=t(i,1),a=o[0],L(null==a?void 0:a.commentInfos);case 6:case"end":return e.stop()}}),r)}))),[s]),j=(0,a.useCallback)(r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,K();case 2:N(),Y();case 4:case"end":return e.stop()}}),r)}))),[K,N,Y]),W=(0,a.useCallback)((function(e){T((function(r){return i(i({},r||{}),e)}))}),[]);(0,a.useEffect)((function(){s?j():((0,h.showToast)({title:"商户poiId缺失",duration:1e3}),setTimeout((function(){s||((0,c.redirectToFoodHome)(),(0,C.reportError)("SpreadQrCode-商户poiId缺失",{},{tags:{poiId:s,cooperateType:D}}))}),1e3))}),[s,j,D]),console.log("[main]",{pageData:k,cooperateType:D,props:o,initialCommentData:z}),this._updateChildProps("0",{pageData:k,poiId:s,cooperateType:D,onPageDataChange:W,initialCommentData:z,isMustEatPoi:y}),this._updateData({_d0:k,_d1:s,_d2:D,_d3:z,_d4:y}),this._updateMethods({_e0:W})}var E;(0,a.registerNativeEventListeners)(D,["onPageScroll"]),E=(0,a.memo)(D),o((0,a.createPage)(E,{events:["_e0"]}));
},{isPage:true,isComponent:true,currentFile:'food3/pages/spread-qrcode-landing/pages/Home/index.js'});require("food3/pages/spread-qrcode-landing/pages/Home/index.js");