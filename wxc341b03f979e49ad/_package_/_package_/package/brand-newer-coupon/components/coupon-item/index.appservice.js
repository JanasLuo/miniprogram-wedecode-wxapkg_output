$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[2,'~'],[[2,'~'],[[7],[3,'customerIdentity']]]],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./package/brand-newer-coupon/components/coupon-item/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var oHB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
oHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/brand-newer-coupon/components/coupon-item/index.wxml'] = [$gwx1_XC_1, './package/brand-newer-coupon/components/coupon-item/index.wxml'];else __wxAppCode__['package/brand-newer-coupon/components/coupon-item/index.wxml'] = $gwx1_XC_1( './package/brand-newer-coupon/components/coupon-item/index.wxml' );
	;__wxRoute = "package/brand-newer-coupon/components/coupon-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/brand-newer-coupon/components/coupon-item/index.js";define("package/brand-newer-coupon/components/coupon-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../adapter/index.js"),i=require("../../../../api/index.js"),u=e(require("../../../../utils/throttle.js")),s=o.wxAPI.navigateTo,a=require("../../../../pages/component_base.js"),c=new Map([[0,{btnMode:"received",showMark:!0,text:"去使用"}],[1,{btnMode:"unreceived",showMark:!1,text:"领取"}]]);require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[a],properties:{coupon:{type:Object},customerIdentity:{type:String}},observers:{coupon:function(e,t){e&&(t&&e.coupon_receive_status===t.coupon_receive_status||this.setData({btnStyleObj:c.get(Number(e.coupon_receive_status))}))}},data:{btnStyleObj:{}},methods:{onBtnClick:(0,u.default)((function(){var e=this.properties.coupon,t=c.has(Number(e.coupon_receive_status))&&c.get(Number(e.coupon_receive_status)).btnMode;if(t)return"received"===t?(this.triggerEvent("lxCouponItemReceived",e),void s({url:e.scheme_url})):void this.handleReceiveCoupon()}),150),handleReceiveCoupon:function(){var e=this;return n(t().mark((function n(){var o,u,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.properties.coupon,t.prev=1,u={coupon_id:o.coupon_id,activity_id:o.activity_id,extra_data:JSON.stringify({brandAuthId:o.authId})},t.next=5,(0,i.getThisCoupon)(u);case 5:e.setData({coupon:r(r({},o),{},{coupon_receive_status:0})}),e.triggerEvent("lxCouponItemUnReceived",r(r({},o),{},{result_type:0})),t.next=14;break;case 9:t.prev=9,t.t0=t.catch(1),s=t.t0.msg,e.toast({message:s||"领取失败"}),e.triggerEvent("lxCouponItemUnReceived",r(r({},o),{},{result_type:2}));case 14:case"end":return t.stop()}}),n,null,[[1,9]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'package/brand-newer-coupon/components/coupon-item/index.js'});require("package/brand-newer-coupon/components/coupon-item/index.js");