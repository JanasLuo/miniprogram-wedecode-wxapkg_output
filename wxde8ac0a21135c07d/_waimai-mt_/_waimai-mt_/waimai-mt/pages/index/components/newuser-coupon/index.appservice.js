$gwx65_XC_146=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_146 || [];
function gz$gwx65_XC_146_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_146_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_146_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_146_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_146_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_146_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_146=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_146=true;
var x=['./waimai-mt/pages/index/components/newuser-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_146_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_146";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_146();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/newuser-coupon/index.wxml'] = [$gwx65_XC_146, './waimai-mt/pages/index/components/newuser-coupon/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/newuser-coupon/index.wxml'] = $gwx65_XC_146( './waimai-mt/pages/index/components/newuser-coupon/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/newuser-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/newuser-coupon/index.js";define("waimai-mt/pages/index/components/newuser-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=require("../../../../mt-app-adaptor.js").wx,n=require("../../../../components/login-sdkV2/index.js"),r=require("../../../../utils/lx.js"),a=require("../../constants.js"),t=require("../../../../common/margarita/index.js"),o=require("../../../../utils/change-url-arg.js");(0,t.createModuleComponent)({properties:{newUserCoupon:{type:Object,value:null,observer:function(e){e&&this.reportMV()}}},data:{},attached:function(){var i=this;e=function(e){var n=i.properties.newUserCoupon.linkUrl;i.navToRedpackPage(e||n)},this.$on("navToRedpackPage",e)},detached:function(){this.$off("navToRedpackPage",e)},methods:{reportMV:function(){var e=this.properties.newUserCoupon.code;if(e!==a.NEWUSER_ACTION.HIDE_ENTRY)switch(e){case a.NEWUSER_ACTION.GET_COUPON:this.lxNewuserGetRedpackView();break;case a.NEWUSER_ACTION.SHOW_COUPON:this.lxRedpackUsingCouponView();break;case a.NEWUSER_ACTION.UNLOGIN:this.lxNewuserEntryView()}},navToRedpackPage:function(e){var n=global.mmb.getUserInfoSync()||{},r=n.nickName,a=n.avatarUrl;e=o.changeUrlArg(e,"nickName",r),e=o.changeUrlArg(e,"avatarUrl",a);var t=encodeURI(e);i.navigateTo({url:"/pages/web-view/web-view?isHideShareMenu=1&type=REDIRECT&redirectUrl="+encodeURIComponent(t)})},setNewUserCouponScrollTop:function(){var e=this,n=i.createSelectorQuery();n.select(".redpack-entry-container").boundingClientRect(),n.selectViewport().scrollOffset(),n.exec((function(i){if(i[0]&&i[1]){var n=24/i[0].left,r=e.cacheScrollTop||0,a=r+i[0].top+i[0].height-90/n;e.newUserRedpackScrollTop=a;var t=r>a;e.data.showNewUserGuideLayer!==t&&e.setData({showNewUserGuideLayer:t})}}))},onRedpackImgClick:function(e){var i=this.properties.newUserCoupon.linkUrl;e.currentTarget.dataset.islogin?(this.lxNewuserGetRedpackClick(),this.navToRedpackPage(i)):(this.lxNewuserEntryClick(),n.loginPlugin.wxLogin({afterLoginAction:"navToRedpackPage"}))},onUsingcoupon:function(){this.lxRedpackUsingCouponClick(),this.triggerEvent("scrollToNearPoi")},lxNewuserEntryClick:function(){r.lxMge.click({val_bid:"b_wat6k1nh"})},lxNewuserEntryView:function(){r.lxMge.view({val_bid:"b_aur5vx0l"})},lxNewuserGetRedpackClick:function(){r.lxMge.click({val_bid:"b_vcuacpkz"})},lxNewuserGetRedpackView:function(){r.lxMge.view({val_bid:"b_f1lbwgh4"})},lxRedpackUsingCouponClick:function(){r.lxMge.click({val_bid:"b_7co8mr24"})},lxRedpackUsingCouponView:function(){r.lxMge.view({val_bid:"b_4ogwbwv9"})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/newuser-coupon/index.js'});require("waimai-mt/pages/index/components/newuser-coupon/index.js");