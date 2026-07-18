$gwx84_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_15 || [];
function gz$gwx84_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'authComplete']]])
Z([[7],[3,'showTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_15=true;
var x=['./acquire/caster/page-evaluate-auth/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_15_1()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var aRB=_v()
_(lQB,aRB)
if(_oz(z,1,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
}
else{lQB.wxVkey=2
}
lQB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/page-evaluate-auth/index.wxml'] = [$gwx84_XC_15, './acquire/caster/page-evaluate-auth/index.wxml'];else __wxAppCode__['acquire/caster/page-evaluate-auth/index.wxml'] = $gwx84_XC_15( './acquire/caster/page-evaluate-auth/index.wxml' );
	;__wxRoute = "acquire/caster/page-evaluate-auth/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/page-evaluate-auth/index.js";define("acquire/caster/page-evaluate-auth/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("acquire",{privacyMode:!1}),r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../js-util/index"),o=a.navigateTo,u=a.openMtPage,s=a.log,c=a.isMMP,h=require("../js-api-pay-result/index"),d=h.authCallback,p=h.queryAuth,g=getApp(),l=require("../js-monitor/index");r({data:{query:{},isAgree:!1,showTip:!1,authComplete:!1},onLoad:function(e){this.setData({query:e}),s.info("query",e)},onShow:function(){c()&&this.authCheck()},jumpToAgreement:function(e){var t=(null==e?void 0:e.target.dataset).type;o("page-webview-h5",{weburl:encodeURIComponent("service"===t?"https://rules-center.meituan.com/m/detail/guize/4?activeRule=1":"https://rules-center.meituan.com/m/detail/2")})},cancelAuth:function(){"H5"!==this.data.query.entry?n.showToast({title:"首次评价需先授权",duration:1e3,icon:"none",complete:function(){setTimeout((function(){n.navigateBack()}),1e3)}}):n.exitMiniProgram()},confirmAuth:(e=i(t().mark((function e(){var i,r,a,o,h,p,l,m,f=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.data.isAgree){e.next=3;break}return this.data.showTip||this.setData({showTip:!0}),e.abrupt("return");case 3:if(i=this.data.query,r=i.payOrderId,a=i.mtUserId,o=i.unionId,h=i.targetType,p=i.origin,l=i.poiId,m=i.businessOrderId,a&&o){e.next=7;break}return e.next=7,new Promise((function(e,t){try{getApp().login().then((function(){s.info("getLoginInfo",g.globalData),a=g.globalData.userId||"",o=g.globalData.unionId||"",e()}))}catch(e){t()}}));case 7:d({src:c()?2:1,payOrderId:r,mtUserId:Number(a),unionId:o,targetType:h,code:"200",origin:Number(p),poiId:Number(l),businessOrderId:m}).then((function(e){n.setStorageSync("evaluating-".concat(r),1),c()?(f.setData({authComplete:!0}),u(e.path)):n.redirectTo({url:e.path})})).catch((function(){n.showToast({title:"授权失败",duration:1e3,icon:"none",complete:function(){setTimeout((function(){n.navigateBack()}),1e3)}})}));case 8:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),authCheck:function(){var e=this.data.query,t=e.mtUserId,i=e.unionId,r=e.origin;p({mtUserId:t,unionId:i,origin:r,targetType:"MT",channel:"MT"}).then((function(e){null!=e&&e.isUserAuth&&n.navigateBack()})).catch((function(e){l.reportCustomError("查询授权异常",e),s.error("查询授权异常",e)}))},toggleRadio:function(){this.setData({isAgree:!this.data.isAgree}),this.data.isAgree&&this.setData({showTip:!1})}});
},{isPage:true,isComponent:true,currentFile:'acquire/caster/page-evaluate-auth/index.js'});require("acquire/caster/page-evaluate-auth/index.js");