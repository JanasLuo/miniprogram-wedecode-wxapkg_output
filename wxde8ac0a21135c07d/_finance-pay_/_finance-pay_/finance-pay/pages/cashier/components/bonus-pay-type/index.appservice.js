$gwx10_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
function gz$gwx10_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_0=true;
var x=['./finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = [$gwx10_XC_0, './finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = $gwx10_XC_0( './finance-pay/pages/cashier/components/bonus-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/bonus-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/bonus-pay-type/index.js";define("finance-pay/pages/cashier/components/bonus-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt.js")),s=e(require("../../../../common/util.js")),i=require("../../../../common/analytics.js"),u=e(require("../../../../common/constants.js")),o=u.default.DATA_SWITCH_EVENT,n=u.default.DISABLED_BONUS_EVENT,a=u.default.MT_BACKUP_PAY,r=u.default.ECNY_PAY;Component({properties:{selectedPayType:String,bonus:{type:Object,observer:function(){var e=this.properties.selectedPayType,t=s.default.isValidObject(this.properties.bonus),u=t&&this.properties.bonus.bonusReduce<=0||e===a||e===r,o=!u&&this.properties.bonus.bonusUseSwitch,n=this.properties.bonus.bonusReduce;this.setData({disabled:u,hasBonus:t,bonusReduce:Number.parseFloat(n).toFixed(2)}),u||this.setData({originBonusUseSwitch:o}),this.properties.bonus.bonusUseSwitch!==o&&this.setData({"bonus.bonusUseSwitch":o}),this.emitBonusSwitch(o),t&&(0,i.moduleView)("b_pay_mgniab9u_mv",{switchValue:o})}}},data:{hasBonus:!1,disabled:!1,originBonusUseSwitch:!1,bonusReduce:""},attached:function(){this.bonusDisabledListener()},methods:{switchBonus:function(e){var t=e.detail.value;this.setData({originBonusUseSwitch:t}),this.emitBonusSwitch(t),(0,i.moduleClick)("b_pay_mgniab9u_mc",{switchValue:t})},emitBonusSwitch:function(e){t.default.emit(o,{switchStatus:e})},bonusDisabledListener:function(){var e=this;t.default.on(n,(function(t){t&&e.data.hasBonus?(e.setData({disabled:!0,"bonus.bonusUseSwitch":!1}),e.emitBonusSwitch(!1)):e.data.hasBonus&&e.setData({disabled:!1,"bonus.bonusUseSwitch":e.data.originBonusUseSwitch})}))}},detached:function(){t.default.off(n)}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/bonus-pay-type/index.js'});require("finance-pay/pages/cashier/components/bonus-pay-type/index.js");