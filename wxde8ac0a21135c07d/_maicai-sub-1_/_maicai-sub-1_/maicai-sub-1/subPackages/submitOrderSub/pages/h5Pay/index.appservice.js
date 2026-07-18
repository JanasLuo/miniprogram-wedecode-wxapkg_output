$gwx62_XC_110=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_110 || [];
function gz$gwx62_XC_110_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_110_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_110_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_110_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_110_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_110_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_110=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_110=true;
var x=['./maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.wxml','../../../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_110_1()
var oBWB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oBWB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_110";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_110();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.wxml'] = [$gwx62_XC_110, './maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.wxml'];else __wxAppCode__['maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.wxml'] = $gwx62_XC_110( './maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.wxml' );
	;__wxRoute = "maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.js";define("maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../maicai/mt-app-adaptor"),t=(e.Page,e.getApp),r=require("../../../../../maicai/npm/@babel/runtime/helpers/interopRequireWildcard").default,a=require("../../../../../maicai/npm/@babel/runtime/helpers/interopRequireDefault").default;exports.__esModule=!0,exports.default=void 0;var i,n=a(require("../../../../../maicai/npm/@babel/runtime/regenerator/index")),o=a(require("../../../../../maicai/npm/@babel/runtime/helpers/asyncToGenerator")),s=a(require("../../../../../maicai/npm/@babel/runtime/helpers/assertThisInitialized")),u=a(require("../../../../../maicai/npm/@babel/runtime/helpers/inheritsLoose")),p=a(require("../../../../../maicai/npm/@babel/runtime/helpers/defineProperty")),c=r(require("../../../../../maicai/npm/mp-jsx/lib/index")),l=require("../../../../../maicai/utils/wx-api"),d=require("../../../../../maicai/npm/mp-jsx/lib/internal/index"),m=(d.internal_safe_get,d.internal_get_original,d.internal_inline_style,d.getElementById,d.propsManager,d.genCompid,d.genLoopCompid,require("../../../../../maicai/pages/base"));!function(e){e[e.wxNormal=1]="wxNormal",e[e.wxDowngrade=2]="wxDowngrade"}(i||(i={}));var h=t(),f=function(e){function t(){for(var t,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];return t=e.call.apply(e,[this].concat(a))||this,(0,p.default)((0,s.default)(t),"$usedState",[]),(0,p.default)((0,s.default)(t),"customComponents",[]),t}(0,u.default)(t,e);var r,a=t.prototype;return a._constructor=function(){this.state={},this.$$refs=[]},a.onLoad=function(e){e.tradeno=decodeURIComponent(e.tradeno||""),this.payTokenType=+(e.payTokenType||1),this.payToken=e.payToken,this.tradeno=e.tradeno,this.gotoType=e.gotoType,this.successUrl=decodeURIComponent(e.successUrl||""),this.errorUrl=decodeURIComponent(e.errorUrl||""),this.pay()},a.gotoPage=function(e){var t={forceGotoFn:!0,fn:"redirectTo"===this.gotoType?l.redirectTo:l.navigateTo};h.$router.goto(e,null,t)},a.validate=function(){return!(!this.payToken||!this.tradeno)||(this.toast("必要信息不完全"),!1)},a.pay=(r=(0,o.default)(n.default.mark((function e(){var t=this;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.validate()){e.next=2;break}return e.abrupt("return");case 2:h.$service.submitPay({payTokenType:this.payTokenType,tradeno:this.tradeno,payToken:this.payToken},{options:{goToType:this.gotoType||"navigateTo",successUrl:this.successUrl,errorUrl:this.errorUrl},success:function(){t.gotoPage(t.successUrl)},cancel:function(){t.toast({message:"未支付成功"}),setTimeout((function(){t.gotoPage(t.errorUrl)}),500)},fail:function(){t.toast({message:"支付失败,请稍后重试"}),setTimeout((function(){t.gotoPage(t.errorUrl)}),500)}});case 3:case"end":return e.stop()}}),e,this)}))),function(){return r.apply(this,arguments)}),a._createData=function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix,Object.assign(this.__state,{}),this.__state},t}(c.Page);exports.default=f,(0,p.default)(f,"$$events",[]),(0,p.default)(f,"$$componentPath","opt/jenkins/workspace/6709789-mtweb-ruler-core-test/RULER-WORKSPACE/src/subPackages/submitOrderSub/pages/h5Pay/index"),m(c.createPage(f));
},{isPage:true,isComponent:true,currentFile:'maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.js'});require("maicai-sub-1/subPackages/submitOrderSub/pages/h5Pay/index.js");