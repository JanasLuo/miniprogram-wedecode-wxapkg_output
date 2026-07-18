$gwx56_XC_116=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_116 || [];
function gz$gwx56_XC_116_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_116_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_116_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_116_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_116_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_116_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_116=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_116=true;
var x=['./shangou/pages/preview-middle/index.wxml','../base-template.wxml','../../components/page-loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_116_1()
var oLKB=e_[x[0]].j
var xMKB=e_[x[0]].i
_ic(x[1],e_,x[0],e,s,r,gg);
_ai(xMKB,x[2],e_,x[0],1,39)
var oNKB=_v()
_(r,oNKB)
var fOKB=_oz(z,1,e,s,gg)
var cPKB=_gd(x[0],fOKB,e_,d_)
if(cPKB){
var hQKB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oNKB.wxXCkey=3
cPKB(hQKB,hQKB,oNKB,gg)
gg.f=cur_globalf
}
else _w(fOKB,x[0],1,107)
xMKB.pop()
oLKB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[2]],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_116";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_116();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/pages/preview-middle/index.wxml'] = [$gwx56_XC_116, './shangou/pages/preview-middle/index.wxml'];else __wxAppCode__['shangou/pages/preview-middle/index.wxml'] = $gwx56_XC_116( './shangou/pages/preview-middle/index.wxml' );
	;__wxRoute = "shangou/pages/preview-middle/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/pages/preview-middle/index.js";define("shangou/pages/preview-middle/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(e(require("../../app.js")),require("../../adapter/index.js")),s=e(require("../base.js")),o=require("../../components/cart/cart-ui/js/submit.js"),n=e(require("../../components/cart/cart-ui/js/preview-metrice-tag.js")),u=e(require("../../utils/business/errorInfoReport.js")),c=e(require("../../utils/mix.js")),p=require("../../actions/poi.js"),d=e(require("../../utils/get-poi-id.js")),m=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),f=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l={data:{pageLoading:{show:!1}},onLoad:function(e){this.loading(!1);var t=e.data;this.previewParams=this.checkPreviewParams(t),this.invokeSubmit()},onShow:function(){var e=getApp();"submit"===e.afterLoginAction&&(e.afterLoginAction="",this.invokeSubmit()),this.orderRiskVerfy()},pageLoading:function(e){this.setData({"pageLoading.show":!!e})},orderRiskVerfy:function(){var e=this;return i(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,a.Yoda)("risk-notify");case 3:t.sent&&e.invokeSubmit(),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),e.toast({message:t.t0.message});case 10:case"end":return t.stop()}}),t,null,[[0,7]])})))()},submitParamsReady:function(){var e=this.previewParams,r=e.poiId,i=e.poi_id_str,s=e.foodlist,o=e.touchPoint,u=e.extraData,c=void 0===u?{}:u,d=e.buzType;return(0,a.getStore)().dispatch((0,p.setid)({id:r,poi_id_str:i})),{from:"auto-preview",poiId:r||-100,poi_id_str:i,foodlist:s,touchPoint:o,extraData:t({wm_poi_id:r||-100,poi_id_str:i},c),buzType:d,operateType:n.default["H5-AUTO-PRIVEW"],afterPreviewFail:this.afterPreviewFail.bind(this)}},invokeSubmit:function(){var e=this.submitParamsReady();this.cartErrMsg=e,this.previewSubmit(e)},checkPreviewParams:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(e)try{var t=JSON.parse(decodeURIComponent(e));if(t&&(0,d.default)(t.poiId,t.poi_id_str)&&t.foodlist)return t}catch(e){}return this.alert({message:"未知原因导致提单失败",ok:function(){m.navigateBack()}}),null},afterPreviewFail:function(e){var t=e.code,r=e.message,i=r;"request:fail timeout"===i&&(i="当前网络不可用，请稍后重试"),this.alert({message:i||"未知错误 ".concat(t),ok:function(){m.navigateBack()}}),t&&504!==t?u.default.raptorSetMetric("go-to-settlement-api-fail",1,{code:t,message:r,file:"preview-middle",cartError:JSON.stringify(this.cartErrMsg||{})}):504!==t&&u.default.catReport("go-to-settlement-fail",JSON.stringify({code:t,message:r,cartError:this.cartErrMsg,errorFrom:"src-work/pages/preview-middle/index.js"}))}};(0,a.InitPage)((0,c.default)((0,s.default)(l),o.submitForPage),f);
},{isPage:true,isComponent:true,currentFile:'shangou/pages/preview-middle/index.js'});require("shangou/pages/preview-middle/index.js");