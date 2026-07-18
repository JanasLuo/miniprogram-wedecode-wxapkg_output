$gwx50_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_15 || [];
function gz$gwx50_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'promotion-container tiny'])
Z([[7],[3,'payType']])
Z([[7],[3,'haveDiscount']])
Z([[2,'&&'],[[7],[3,'haveDiscount']],[[7],[3,'showDiscountDetail']]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_15=true;
var x=['./finance-pay/pages/promotion/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_15_1()
var cJD=e_[x[0]].j
var hKD=_n('view')
_rz(z,hKD,'class',0,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,1,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,2,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(hKD,oND)
if(_oz(z,3,e,s,gg)){oND.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
oND.wxXCkey=1
_(r,hKD)
_ic(x[1],e_,x[0],e,s,r,gg);
cJD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/promotion/index.wxml'] = [$gwx50_XC_15, './finance-pay/pages/promotion/index.wxml'];else __wxAppCode__['finance-pay/pages/promotion/index.wxml'] = $gwx50_XC_15( './finance-pay/pages/promotion/index.wxml' );
	;__wxRoute = "finance-pay/pages/promotion/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/promotion/index.js";define("finance-pay/pages/promotion/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function a(a){return a&&a.__esModule?a:{default:a}}var t=require("../../common/monitor"),e=require("../../common/initialize"),n=a(require("../../common/env")),o=require("../../common/analytics"),r=a(require("../../common/util")),i=require("../../business/common-callback"),s=a(require("../../common/constants")),c=require("../../business/subscribe"),l=s.default.CASHIER_TYPE_FOR_BUSINESS;Page({data:{extParam:"",tradeno:"",shareInfo:{title:"享美食，爱玩乐，看电影",path:"/index/pages/mt/mt",imageUrl:"https://p0.meituan.net/scarlett/aac9305d09153ea6f2eb518446e40ebc53551.png"},haveDiscount:"",pageTitle:"",finalMoney:"",discount:"",showDiscountDetail:!1,hasCallback:!1,completeBtnThrottle:!1},onLoad:function(a){(0,t.reportMetric)("miniprogram_promotion_onload_start"),(0,e.init)(a),this.setData({extParam:n.default.merchantQueryParams.extParam,tradeno:n.default.tradeno},(function(){(0,t.reportMetric)("miniprogram_promotion_onload_end")}));var i=n.default.promotion,s=r.default.getProp(i,["dynamicLayout","jsData","transInfo","reduceDetail","text"],"");this.setData({haveDiscount:s,pageTitle:r.default.getProp(i,["dynamicLayout","jsData","transInfo","pageTitle"],""),finalMoney:r.default.getProp(i,["dynamicLayout","jsData","transInfo","finalMoney"],"").replace("¥",""),discount:r.default.getProp(i,["dynamicLayout","jsData","transInfo","reduceDetail","reducePage"],[]),payType:r.default.getProp(i,["dynamicLayout","jsData","transInfo","payTypeDesc"],"")}),s&&(0,o.moduleView)("b_pay_qbnjpkgd_mv",{tradeNo:n.default.tradeno})},onShow:function(){(0,o.pageView)("c_pay_szt8xg33",{tradeNo:n.default.tradeno})},onShareAppMessage:function(){return this.data.shareInfo},customShareInfo:function(a){var t=Object.assign(this.data.shareInfo,a.detail);this.setData({shareInfo:t})},triggerDetail:function(){(0,o.moduleClick)("b_pay_qbnjpkgd_mc",{tradeNo:n.default.tradeno,type:this.data.showDiscountDetail?"收起详情":"展开详情"});var a=!this.data.showDiscountDetail;this.setData({showDiscountDetail:a})},callbackSDKPayFun:function(){if(!this.data.hasCallback){var a=n.default.payResultInfo,t=a.payResultStatus,e=a.resultSouceType,o=n.default.subscribeMessage,r={resultSouceType:e,cashierType:l.standardMiniprogramCashier};Object.keys(o).length>0&&(r.subscribeMessage=o),this.data.hasCallback=!0,(0,i.callbackSDKPay)(t,r)}},completeBtnHandler:function(){var a=this;this.data.completeBtnThrottle||(this.data.completeBtnThrottle=!0,(0,c.subscribeHandler)((function(){a.data.completeBtnThrottle=!1,a.callbackTypeHanler()})))},callbackTypeHanler:function(){if("navigateBack"===n.default.merchantQueryParams.callbackType)(0,i.backMiniprogram)(this.callbackSDKPayFun);else{var a=n.default.merchantQueryParams.callbackPath||"";(0,i.redirectToCurrMiniprogram)(a)}},onUnload:function(){this.callbackSDKPayFun()}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/promotion/index.js'});require("finance-pay/pages/promotion/index.js");