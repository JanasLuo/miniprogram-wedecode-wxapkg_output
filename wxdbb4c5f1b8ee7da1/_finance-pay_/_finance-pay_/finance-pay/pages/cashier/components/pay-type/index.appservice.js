$gwx50_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_10 || [];
function gz$gwx50_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPayInfo']])
Z([3,'selectPayTypeFun'])
Z([[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info pay-info-unusable'],[1,'pay-info']])
Z([[7],[3,'wxPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_10=true;
var x=['./finance-pay/pages/cashier/components/pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_10_1()
var fQC=_v()
_(r,fQC)
if(_oz(z,0,e,s,gg)){fQC.wxVkey=1
var cRC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hSC=_n('pay-type-cell')
_rz(z,hSC,'payInfo',3,e,s,gg)
_(cRC,hSC)
_(fQC,cRC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-type/index.wxml'] = [$gwx50_XC_10, './finance-pay/pages/cashier/components/pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-type/index.wxml'] = $gwx50_XC_10( './finance-pay/pages/cashier/components/pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-type/index.js";define("finance-pay/pages/cashier/components/pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../../../../common/mitt")),a=require("../../../../common/monitor"),s=e(require("../../../../common/util")),o=e(require("../../../../common/constants")),n=o.default.SHOW_MTPAY_EVENT,i=o.default.WX_JSPAY,r=o.default.CHANGE_PAY_TYPE,u=1,f=4;Component({properties:{payInfo:{type:Object,observer:"getPayInfo"},selected:{type:Boolean}},data:{wxPayInfo:{},showPayInfo:!1,isUnusableStatus:!1},methods:{getPayInfo:function(){if(s.default.isValidObject(this.properties.payInfo)){var e=this.properties.payInfo,t=e.icon,a=void 0===t?{}:t,o=e.name,n=e.exceed_desc,i=e.status_info,r=e.status,l=i;r===f&&(l=n);var c=a.enable,p=!1;r!==u&&r!==f||(c=a.disable,p=!0),this.setData({wxPayInfo:{iconUrl:c,name:o,payInfoDesc:l},showPayInfo:!0}),this.setUnstableStatus(p)}},setUnstableStatus:function(e){this.setData({isUnusableStatus:e}),t.default.emit(n,{show:e,selected:e,wxUsable:!e}),e&&(0,a.reportDetailJsError)("收银台首页支付方式不可用，请立刻处理",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(r,i)}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-type/index.js'});require("finance-pay/pages/cashier/components/pay-type/index.js");