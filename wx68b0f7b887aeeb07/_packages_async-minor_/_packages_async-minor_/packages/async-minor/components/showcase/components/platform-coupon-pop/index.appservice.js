$gwx57_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_76 || [];
function gz$gwx57_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickDialogConfirm'])
Z([3,'cross-store-coupon-dialog'])
Z([1,true])
Z([[7],[3,'crossDialogShow']])
Z([1,false])
Z([[7],[3,'crossDialogTitle']])
Z(z[2])
Z([[7],[3,'authDialogShow']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'onAuthClose'])
Z([3,'onAuthSuccess'])
Z([3,'mobile-dialog__content-button-confirm'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_76=true;
var x=['./packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_76_1()
var cXR=_mz(z,'a',['bind:close',0,'class',1,'closeOnClickOverlay',1,'show',2,'showConfirmButton',3,'title',4,'useSlot',5],[],e,s,gg)
_(r,cXR)
var fWR=_v()
_(r,fWR)
if(_oz(z,7,e,s,gg)){fWR.wxVkey=1
var hYR=_mz(z,'b',['authTypeList',8,'bind:fail',1,'bind:next',2,'class',3],[],e,s,gg)
_(fWR,hYR)
}
fWR.wxXCkey=1
fWR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'] = [$gwx57_XC_76, './packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'] = $gwx57_XC_76( './packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/components/platform-coupon-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/components/platform-coupon-pop/index.js";define("packages/async-minor/components/showcase/components/platform-coupon-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("apz0",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{apz0:function(o,t,a){a.r(t);var e=a("DXKY"),i=a("9Bnu"),s=a("taYb"),l=a("2wjL"),r=a("GFa9"),c=a("jA1y");Component({properties:{},data:{crossDialogShow:!1,crossDialogTitle:"已经添加至我的优惠券",authDialogShow:!1,tempAlias:""},attached(){e.a.on("feature-platform-coupon:open",o=>{var t=s.a.toCamelCase(o),{promoterResourceAlias:a="",linkType:e="",linkUrl:r=""}=t,c="";c="platform_coupon"===e?(l.a.getAll(r)||{}).promoterResourceAlias:a,Object(i.a)().then(o=>{o.mobile?this.touchPlatformCoupon(c):this.setData({authDialogShow:!0,tempAlias:c})})})},methods:{computedDialogTitle(o){this.setData({crossDialogTitle:o?"你已添加过该优惠券":"已经添加至我的优惠券",crossDialogShow:!0})},onAuthClose(){this.setData({authDialogShow:!1})},onAuthSuccess(){this.setData({authDialogShow:!1}),this.touchPlatformCoupon(this.data.tempAlias)},touchPlatformCoupon(o){var t={operator:{},alias:o};Object(c.c)({path:"/wscdeco/ump/platformCoupon/touchCoupon.json",method:"POST",data:t}).then(o=>{var{code:t,msg:a}=o;t?349303005===t?this.computedDialogTitle(!0):wx.showToast({title:a||"未知错误",icon:"none"}):this.computedDialogTitle(!1)}).catch(o=>{wx.showToast({title:o||"未知错误",icon:"none"}),this.setData({tempAlias:""})})},viewCoupon(){r.a.navigate({url:"/packages/user/mediator-coupon/list/index"}),this.onClickDialogConfirm()},onClickDialogConfirm(){this.setData({crossDialogShow:!1,crossDialogTitle:"已经添加至我的优惠券",tempAlias:""})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/components/platform-coupon-pop/index.js'});require("packages/async-minor/components/showcase/components/platform-coupon-pop/index.js");