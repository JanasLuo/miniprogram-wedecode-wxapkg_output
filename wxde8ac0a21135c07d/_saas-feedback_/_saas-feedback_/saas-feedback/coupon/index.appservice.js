$gwx23_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_0 || [];
function gz$gwx23_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-content'])
Z([[7],[3,'isHaveCoupons']])
Z([[2,'!'],[[7],[3,'isCouponModuleShow']]])
Z([3,'phone-icon'])
Z([3,'widthFixed'])
Z([3,'http://p1.meituan.net/codeman/34b131cbcaf1954259296f8439c0c409371.png'])
Z([[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_0=true;
var x=['./saas-feedback/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var oD=_n('formcover')
var fE=_v()
_(oD,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(fE,cF)
}
else{fE.wxVkey=2
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
fE.wxXCkey=1
fE.wxXCkey=3
_(xC,oD)
}
else{xC.wxVkey=2
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['saas-feedback/coupon/index.wxml'] = [$gwx23_XC_0, './saas-feedback/coupon/index.wxml'];else __wxAppCode__['saas-feedback/coupon/index.wxml'] = $gwx23_XC_0( './saas-feedback/coupon/index.wxml' );
	;__wxRoute = "saas-feedback/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="saas-feedback/coupon/index.js";define("saas-feedback/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),a=t(require("../script/config.js")),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,n=require("../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../npm/@analytics/wechat-sdk/lib/index.js"),d=getApp();n({extraParam:{tenantId:"",poiId:"",orderId:"",tradeNo:"",commentId:"",unionId:""},data:{isHaveCoupons:!0,isCouponModuleShow:!1,mobile:"",coupons:[]},onLoad:function(t){this.extraParam=t},onShow:function(){var t=this;d.getOpenId().then((function(e){var a=t.extraParam,o=a.poiId,n=a.orderId,d=a.tradeNo;i.pageView("c_ni75lg54",{open_id:e,poi_id:o,order_id:n||"",trade_no:d||"",comment_id:t.extraParam.commentId})})),this.data.isHaveCoupons&&!this.data.isCouponModuleShow&&i.moduleView("b_e7x21z5y")},handleInput:function(t){var e=t.detail.value;this.setData({mobile:e})},getCoupon:function(){var t=this;if(/^[1][3,4,5,7,8][0-9]{9}$/.test(this.data.mobile)){d.showLoading();var n=this.extraParam,s=n.tenantId,u=n.poiId;(0,e.request)({url:a.default.couponStatus,method:"POST",data:{tenantId:s,poiId:u}}).then((function(e){e&&e.data&&e.data.status&&0===e.data.status.code&&(e.data.data.hasActivity?t.getCouponList():(d.hideLoading(),t.setData({isHaveCoupons:!1}),i.moduleView("b_cdqncaf5")))})),i.moduleClick("b_jkaharu5")}else o.showToast({title:"请输入正确的手机号码",icon:"none"})},getCouponList:function(){var t=this,n=Object.assign(this.extraParam,{mobile:this.data.mobile});(0,e.request)({url:a.default.couponGet,method:"POST",data:n}).then((function(e){if(d.hideLoading(),e&&e.data&&e.data.data){var a=e.data.status,n=a.code,s=a.msg,u=e.data.data.coupons;switch(u&&u.length&&u.map((function(t){var e=new Date(Number(t.endTime));t.endTime=e.getFullYear()+"-"+(e.getMonth()+1)+"-"+e.getDate()})),n){case 0:return void t.setData({coupons:u||[],isCouponModuleShow:!0,isHaveCoupons:u&&u.length>0},(function(){t.data.isHaveCoupons?i.moduleView("b_q38vmz5d"):i.moduleView("b_cdqncaf5")}));case 20110:return void(d.globalData.token?o.showToast({title:s,icon:"none"}):t.goLogin());default:o.showToast({title:s,icon:"none"})}}}))},goLogin:function(){var t=this;d.login((function(){t.getCouponList()}))},goToUse:function(t){var e=t.currentTarget.dataset.channel,a=this.data.coupons,o=e||a&&a.length&a[0].target;i.moduleClick("b_ta168nk3",{channel_id:o})},goHome:function(){o.switchTab({url:"/index/pages/mt/mt"}),i.moduleClick("b_el1uq0us")}});
},{isPage:true,isComponent:true,currentFile:'saas-feedback/coupon/index.js'});require("saas-feedback/coupon/index.js");