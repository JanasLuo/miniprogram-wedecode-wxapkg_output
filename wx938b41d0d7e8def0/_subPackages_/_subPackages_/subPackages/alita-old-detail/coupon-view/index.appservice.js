$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./subPackages/alita-old-detail/coupon-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/alita-old-detail/coupon-view/index.wxml'] = [$gwx0_XC_3, './subPackages/alita-old-detail/coupon-view/index.wxml'];else __wxAppCode__['subPackages/alita-old-detail/coupon-view/index.wxml'] = $gwx0_XC_3( './subPackages/alita-old-detail/coupon-view/index.wxml' );
	;__wxRoute = "subPackages/alita-old-detail/coupon-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/alita-old-detail/coupon-view/index.js";define("subPackages/alita-old-detail/coupon-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(e(require("../../../lib/regenerator.js")),e(require("../../../lib/login/login"))),i=e(require("../../../lib/toast/index")),u=getApp();Component({properties:{activity:{type:Object,observer:function(){this.init()}},itemId:{type:String,default:""}},data:{activityItem:{},subActivity:{},applicable:!1,enable:!1,text:""},ready:function(){},methods:{init:function(){var e=this.data.activity,t={};if(e&&e.subCouponActExs&&e.subCouponActExs.length>0&&(t=e.subCouponActExs[0]),e){var r=e.applicable,n=r?"领取":"已领";this.setData({activityItem:e,subActivity:t,enable:r,text:n})}},onClickGetButton:function(){this.data.enable&&(u.$sendClickEvent("".concat(u.$spmA,".project.layer_coupon.dreceive"),{clicktitle:this.data.subActivity?this.data.subActivity.name:"",item_id:this.data.itemId}),this.getCoupon())},loginSuccess:function(){return n(r().mark((function e(){var t,n,i;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.isLogin();case 2:if(t=e.sent){e.next=9;break}return e.next=6,a.default.login();case 6:return n=e.sent,i=n.success,e.abrupt("return",i);case 9:return e.abrupt("return",t);case 10:case"end":return e.stop()}}),e)})))()},getCoupon:function(){var e=this;return n(r().mark((function n(){var a,s,c,o,p,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.loginSuccess();case 2:if(r.sent){r.next=5;break}return r.abrupt("return");case 5:return a=e.data.activityItem.couponActSpreadId,s={couponActSpreadId:a,calcNextApplicable:!0},r.next=9,u.$fetch({url:"mtop.damai.wireless.mkt.coupon.applyCoupon4User",v:"1.0",data:s});case 9:if(c=r.sent,o=t(c,2),p=o[0],l=o[1],!p){r.next=23;break}if("FAIL_SYS_SESSION_EXPIRED"!==p.code){r.next=17;break}return e.getCoupon(),r.abrupt("return");case 17:if("30110105"!==p.code){r.next=20;break}return e.setData({enable:!1,text:"已结束"}),r.abrupt("return");case 20:return"30110102"===p.code&&e.setData({enable:!1,text:"已领取"}),i.default.show(p.message),r.abrupt("return");case 23:l&&(l.successCoupons&&l.successCoupons.length>0?(i.default.show("领取成功"),e.setData({enable:l.nextApplicable,text:l.nextApplicable?"领取":"已领"})):i.default.show("领取失败"));case 24:case"end":return r.stop()}}),n)})))()}}});
},{isPage:false,isComponent:true,currentFile:'subPackages/alita-old-detail/coupon-view/index.js'});require("subPackages/alita-old-detail/coupon-view/index.js");