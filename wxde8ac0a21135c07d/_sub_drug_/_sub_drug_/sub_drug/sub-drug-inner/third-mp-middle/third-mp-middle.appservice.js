$gwx59_XC_113=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_113 || [];
function gz$gwx59_XC_113_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_113_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_113_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_113_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showJumpButton']])
Z([3,'widthFix'])
Z([3,'https://p1.meituan.net/waimaiwxapp/e4229e44d4c306f8683b86f9233e929336706.png'])
Z([3,'width: 468rpx;'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_113_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_113_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_113=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_113=true;
var x=['./sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_113_1()
var lKNB=_v()
_(r,lKNB)
if(_oz(z,0,e,s,gg)){lKNB.wxVkey=1
var aLNB=_mz(z,'image',['mode',1,'src',1,'style',2],[],e,s,gg)
_(lKNB,aLNB)
}
lKNB.wxXCkey=1
lKNB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_113";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_113();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.wxml'] = [$gwx59_XC_113, './sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.wxml'] = $gwx59_XC_113( './sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.js";define("sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../shangou/utils/business/errorInfoReport.js")),r=e(require("./constants.js")),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0});(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({cache:null,data:{jumpFlag:!1,showJumpButton:!1,descText:"",btnText:""},onLoad:function(e){getApp().___source_BU="drug",this.cache=this.getPrePageCache(),this.__query=t({autoOpen:"1",isNativeEvent:""},e),this.setData({descText:this.safeDecodeTwice(e.descText||""),btnText:this.safeDecodeTwice(e.btnText||"")}),"1"===this.__query.isNativeEvent?this.openMiniProgram():"0"===this.__query.isNativeEvent||"1"===this.__query.autoOpen&&this.cache.__is_third_miniprogram_called?this.setData({showJumpButton:!0}):this.openMiniProgram()},openMiniProgram:function(){var e=this,t=this.__query,n=t.targetPath,o=void 0===n?"":n,s=t.appId,u=void 0===s?"":s,c=t.failUrl,d=void 0===c?"":c,p=t.failBackDelta,l=void 0===p?0:p,m=t.timer,h=void 0===m?300:m,_=t.envVersion,f=void 0===_?"":_,g=t.extraData,v=void 0===g?"":g;i.navigateToMiniProgram({appId:u,path:this.safeDecodeTwice(o),envVersion:r.default[f]||"",extraData:this.parseExtraData(v),fail:function(t){if("navigateToMiniProgram:fail cancel"===t.errMsg){if(e.cache.__is_third_miniprogram_called=!1,!d)return void i.navigateBack({delta:Number(l)});Number(l)>0&&i.navigateBack({delta:Number(l)}),setTimeout((function(){i.redirectTo({url:e.safeDecodeTwice(d),fail:function(e){a.default.reportErrorInfo("jump-middle-fail-cancel",e)}})}),Number(h)||300)}else a.default.reportErrorInfo("jump-middle-fail",{query:e.__query,__is_third_miniprogram_called:e.cache.__is_third_miniprogram_called,errMsg:t.errMsg}),i.navigateBack()},success:function(){e.data.jumpFlag=!0,e.cache.__is_third_miniprogram_called=!0,e.data.showJumpButton&&e.setData({showJumpButton:!1})},complete:function(){}})},onUnload:function(){getApp().___source_BU=""},onShow:function(){this.data.jumpFlag&&i.navigateBack()},parseExtraData:function(e){var t=decodeURIComponent(e);try{return JSON.parse(t||"{}")}catch(e){return a.default.reportErrorInfo("jump-middle-fail",e),null}},safeDecodeTwice:function(e){var t=e;try{t=decodeURIComponent(decodeURIComponent(e))}catch(e){a.default.reportErrorInfo("jump-middle-fail-safeDecodeTwice",e)}return t},getPrePageCache:function(){var e=getCurrentPages()||[];return e[e.length-2]||getApp()}});
},{isPage:true,isComponent:true,currentFile:'sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.js'});require("sub_drug/sub-drug-inner/third-mp-middle/third-mp-middle.js");