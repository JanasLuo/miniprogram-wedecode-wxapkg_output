$gwx10_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_20 || [];
function gz$gwx10_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'c_fup-box'])
Z([3,'c_fup-icon'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'materials']],[3,'icon']])
Z([[6],[[7],[3,'materials']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_20=true;
var x=['./finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_20_1()
var bYE=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var x1E=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(bYE,x1E)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,5,e,s,gg)){oZE.wxVkey=1
}
oZE.wxXCkey=1
_(r,bYE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'] = [$gwx10_XC_20, './finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'];else __wxAppCode__['finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml'] = $gwx10_XC_20( './finance-pay/pages/promotion/components/fup-pgy-cell/index.wxml' );
	;__wxRoute = "finance-pay/pages/promotion/components/fup-pgy-cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/promotion/components/fup-pgy-cell/index.js";define("finance-pay/pages/promotion/components/fup-pgy-cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=e(require("../../../../common/env.js")),n=require("../../../../common/monitor.js"),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),p=getApp(),u=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=p.globalData,r=t.mpContainer,a=t.appName,i=t.waimai_ctype,n="default";"group"===a?n="mt":"waimai_wxapp"===r?n="wm":"pinhaofan_wxapp"===i&&(n="phf");var o=e[n];return"function"==typeof o?o():o};Component({properties:{info:{type:Array,value:[]}},data:{materials:{},titles:[]},attached:function(){var e=this.data.info?this.data.info[0]:null;if(e&&e.materials){var t=e.materials,r=t.title,i=t.highlight,n=[];if(i&&r.indexOf(i)>-1){var o=r.split(i),p=a(o,2),u=p[0],l=p[1];u&&n.push({value:u,type:"normal"}),n.push({value:i,type:"primary"}),l&&n.push({value:l,type:"normal"})}else n.push({value:r,type:"normal"});this.setData({materials:e.materials,titles:n})}},pageLifetimes:{show:function(){this.reportMv()}},methods:{pgy:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t,r){if(e.stat)t(e.stat);else{var a=u({mt:"../../../../../fup-wallet/pgy.js",wm:"../../../../../../fup-wallet/wallet/pgy.js",phf:"../../../../../../async-packages/pay-fup/wallet/pgy.js"});require(a,(function(r){var a=r.CommonStatManager;e.stat=new a,e.stat.init(e.data.info,"12878",i.default.merchantQueryParams.from,{},{},{category:"pay",cid:"c_pay_szt8xg33"}),t(e.stat)}),(function(e){var t=e.errMsg;(0,n.reportDetailJsError)("fup-pgy-cell-pgy",{error:t},"error"),r(t)}))}})));case 1:case"end":return t.stop()}}),r)})))()},reportMv:function(){var e=this;this.pgy().then((function(t){t.moduleShow(0,{biz_id:e.data.materials.bizId||"-999"},{bid:"b_pay_dwmetmvz_mv"})})).catch((function(){}))},reportMc:function(){var e=this;this.pgy().then((function(t){t.moduleClick(0,{biz_id:e.data.materials.bizId||"-999"},!0,{bid:"b_pay_mlcl0980_mc"})})).catch((function(){}))},onClick:function(){this.reportMc();var e,t=this.data.materials,r=t.jumptype,a=t.url,i=t.bizId;switch(r){case"1":e=u({mt:"/index/pages/h5/h5?f_token=1&f_userId=1&weburl=".concat(encodeURIComponent(a)),wm:"/pages/web-view/web-view?type=DIRECT&onHideRemain=true&wxapp_force_login=1&webviewUrl=".concat(encodeURIComponent(a)),phf:"/pages/web-view/web-view?needLogin=1&webviewUrl=".concat(encodeURIComponent(a)),default:function(){(0,n.reportDetailJsError)("fup-pgy-cell-route",{error:"未知小程序H5跳转路径:bizId="+i},"error")}});break;case"2":e=a;break;default:(0,n.reportDetailJsError)("fup-pgy-cell-route",{error:"未知跳转类型:"+r},"error")}e&&o.navigateTo({url:e,fail:function(e){(0,n.reportDetailJsError)("fup-pgy-cell-route",e,"error")}})}}});
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/promotion/components/fup-pgy-cell/index.js'});require("finance-pay/pages/promotion/components/fup-pgy-cell/index.js");