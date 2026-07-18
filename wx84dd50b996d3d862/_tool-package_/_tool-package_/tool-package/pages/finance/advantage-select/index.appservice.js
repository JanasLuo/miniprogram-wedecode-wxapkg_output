$gwx10_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_34 || [];
function gz$gwx10_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'金融用车方案'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_34=true;
var x=['./tool-package/pages/finance/advantage-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_34_1()
var o0J=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o0J)
var lAK=_n('app-privacy-setting')
_rz(z,lAK,'id',3,e,s,gg)
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/advantage-select/index.wxml'] = [$gwx10_XC_34, './tool-package/pages/finance/advantage-select/index.wxml'];else __wxAppCode__['tool-package/pages/finance/advantage-select/index.wxml'] = $gwx10_XC_34( './tool-package/pages/finance/advantage-select/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/advantage-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/advantage-select/index.js";define("tool-package/pages/finance/advantage-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../../requests/request.js")),a=o(require("../../../../utils/debounce.js"));function o(e){return e&&e.__esModule?e:{default:e}}function i(e,t){var n={};return e.reduce((function(e,r){return n[r[t]]||(n[r[t]]=!0,e.push(r)),e}),[])}function u(e,t){var n=(e=e.toString()).indexOf(".");return e=-1!==n?e.substring(0,t+n+1):e.substring(0),parseFloat(e).toFixed(t)}Page({data:{itemId:0,current:0,advantageInfo:"",installmentTop:[],loanProductNameOptions:[],downPaymentOptions:[],loanPeriodsOptions:[],pickCurrent:0},onLoad:function(e){var r=this;this.setData({itemId:e.itemId,current:parseInt(e.current)},n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getDescData();case 2:case"end":return e.stop()}}),e)}))))},selectOptionclick:(0,a.default)((function(e){var t=e.currentTarget.dataset,n=t.type,r=t.item,a=t.length;if(0!==parseInt(a)){var o,i=this.data,u=i.advantageInfo,s=i.installmentTop;if("downPayment"===n){var c=s.filter((function(e){return e.downPayment===r.downPayment}));o=(c=(c=c.filter((function(e){return e.loanProductName===u.loanProductName}))).filter((function(e){return e.periods===u.periods})))[0]}if("loanPeriods"===n){var d=s.filter((function(e){return e.periods===r.periods}));o=(d=(d=d.filter((function(e){return e.loanProductName===u.loanProductName}))).filter((function(e){return e.downPayment===u.downPayment})))[0]}this.setData({advantageInfo:o})}}),300),postInfoToPrev:function(){var t=this.data,n=t.itemId,r=t.advantageInfo,a=t.installmentTop,o=getCurrentPages();if(1!==o.length){var i,u,s,c={itemId:parseInt(n),data:e(e({},r),{},{__index:(i=a,u=r,s=i.map((function(e){return JSON.stringify(e)})),s.indexOf(JSON.stringify(u)))})};o.length>1&&o[o.length-2].setData({selectAdvantageInfo:c}),o.length>2&&o[o.length-3].setData({selectAdvantageInfo:c}),wx.navigateBack()}else console.log("当前页选择的方案",r)},getDescData:function(){var a=this;return n(t().mark((function n(){var o,s,c,d,l,f,p,m,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=a.data,s=o.current,c=o.itemId,t.prev=1,t.next=4,r.default.getFinanceZhizuApi({data:{onItemDescription:1,onInstallment:1,_appid:"mall",urltype:"get",itemId:c}});case 4:if(0!==(d=t.sent).returncode||!d.result){t.next=14;break}l=(d.result.installmentTop||[]).map((function(t){return e(e({},t),{},{downPaymentStr:0===t.downPayment?0:u(t.downPayment/1e4,2)})})),f=l[s],p=i(l,"loanProductName"),m=i(l,"downPaymentPercent"),g=i(l,"periods"),a.setData({advantageInfo:f,installmentTop:l,loanProductNameOptions:p,downPaymentOptions:m,loanPeriodsOptions:g},(function(){var e=p.map((function(e){return e.loanProductName})).indexOf(f.loanProductName);a.setData({pickCurrent:e})})),t.next=15;break;case 14:throw d;case 15:t.next=20;break;case 17:t.prev=17,t.t0=t.catch(1),console.error("方案详情",t.t0);case 20:case"end":return t.stop()}}),n,null,[[1,17]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/advantage-select/index.js'});require("tool-package/pages/finance/advantage-select/index.js");