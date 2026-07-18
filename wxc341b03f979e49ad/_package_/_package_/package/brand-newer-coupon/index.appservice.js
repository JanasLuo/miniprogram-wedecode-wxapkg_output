$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'coupon-container'])
Z([3,'onNavbarHeightConfirm'])
Z([a,[3,'transition: all .2s ease-out;'],[[2,'?:'],[[7],[3,'navVisible']],[1,'background:#FFF'],[1,'background:transparent']]])
Z([3,'true'])
Z([3,'品牌新客礼'])
Z([3,'text-align: center;font-family: PingFangSC-Regular;font-size: 36rpx;color: #222426;font-weight: 400;'])
Z([[6],[[7],[3,'newerCoupon']],[3,'title_image_url']])
Z([3,'brand-content'])
Z([a,[3,'margin-top: '],[[7],[3,'contentTopDistance']],[3,'rpx;background-color: '],[[6],[[7],[3,'newerCoupon']],[3,'background_color']],[3,';min-height: '],[[7],[3,'contentHeight']],[3,'rpx']])
Z([[7],[3,'isActivtyOver']])
Z([[6],[[7],[3,'newerCoupon']],[3,'inform']])
Z([3,'lxCouponItemReceived'])
Z([3,'lxCouponItemUnReceived'])
Z([3,'onClickCouponBtn'])
Z([[6],[[7],[3,'newerCoupon']],[3,'customer_coupon_package_price']])
Z([[6],[[7],[3,'newerCoupon']],[3,'brand_customer_coupon_list']])
Z([[6],[[7],[3,'newerCoupon']],[3,'customer_identity']])
Z([[6],[[7],[3,'newerCoupon']],[3,'inform_user_type']])
Z([[2,'&&'],[[7],[3,'showRegsiterModal']],[[7],[3,'userPhoneHasGet']]])
Z([3,'onCloseRegsiterModal'])
Z([3,'onClickSubmitBrandNewer'])
Z(z[16])
Z([[6],[[7],[3,'newerCoupon']],[3,'license_agreement_url']])
Z([[7],[3,'pageId']])
Z([[6],[[7],[3,'newerCoupon']],[3,'register_page_dynamic_field_info_list']])
Z([[7],[3,'userPhone']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./package/brand-newer-coupon/index.wxml','./components/page-loading/index.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var cDC=e_[x[0]].i
var hEC=e_[x[0]].j
_ai(cDC,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var cGC=_v()
_(r,cGC)
var oHC=_oz(z,1,e,s,gg)
var lIC=_gd(x[0],oHC,e_,d_)
if(lIC){
var aJC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cGC.wxXCkey=3
lIC(aJC,aJC,cGC,gg)
gg.f=cur_globalf
}
else _w(oHC,x[0],1,112)
var tKC=_n('view')
_rz(z,tKC,'class',2,e,s,gg)
var bMC=_mz(z,'nav-bar',['bind:onNavbarHeightConfirm',3,'navStyle',1,'showBack',2,'title',3,'titleStyle',4],[],e,s,gg)
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,8,e,s,gg)){eLC.wxVkey=1
}
var oNC=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,11,e,s,gg)){xOC.wxVkey=1
}
else{xOC.wxVkey=2
var oPC=_v()
_(xOC,oPC)
if(_oz(z,12,e,s,gg)){oPC.wxVkey=1
}
var fQC=_mz(z,'coupon-content',['bind:lxCouponItemReceived',13,'bind:lxCouponItemUnReceived',1,'bind:onClickCouponBtn',2,'couponTotalPrice',3,'coupons',4,'customerIdentity',5,'informUserType',6],[],e,s,gg)
_(xOC,fQC)
oPC.wxXCkey=1
}
xOC.wxXCkey=1
xOC.wxXCkey=3
_(tKC,oNC)
eLC.wxXCkey=1
_(r,tKC)
var oFC=_v()
_(r,oFC)
if(_oz(z,20,e,s,gg)){oFC.wxVkey=1
var cRC=_mz(z,'register-modal',['bind:onClickResisterClose',21,'bind:onClickSubmitNewer',1,'couponTotalPrice',2,'licenseAgreementUrl',3,'pageId',4,'registerForm',5,'userPhone',6],[],e,s,gg)
_(oFC,cRC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
cDC.pop()
hEC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/brand-newer-coupon/index.wxml'] = [$gwx1_XC_4, './package/brand-newer-coupon/index.wxml'];else __wxAppCode__['package/brand-newer-coupon/index.wxml'] = $gwx1_XC_4( './package/brand-newer-coupon/index.wxml' );
	;__wxRoute = "package/brand-newer-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/brand-newer-coupon/index.js";define("package/brand-newer-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../adapter/index.js"),i=require("../../utils/nav.js"),a=e(require("../../pages/base.js")),o=require("../../utils/param.js"),s=e(require("./log.js")),u=e(require("../../utils/throttle.js")),c=require("../../api/index.js"),d=e(require("../utils/rpxTranslate.js")),h=e(require("../../utils/business/errorInfoReport.js")),p=require("../../utils/mix.js"),l=require("../../weapp-redux/index.js").connect,g={data:{pageLoading:{show:!0}},pageName:"brand-newer-coupon",onLoad:function(e){var t=this;this.loading(!1),this.setData({pageLoading:{show:!0}}),e.q?this.queryOptions={pageId:(0,o.getQueryString)(decodeURIComponent(e.q),"pageId"),authId:(0,o.getQueryString)(decodeURIComponent(e.q),"authId")}:this.queryOptions=e,setTimeout((function(){t.fetchBrandCoupon()}),100)},onShow:function(){this._PV(),"brand-newer-coupon-login"===getApp().afterLoginAction&&this.fetchBrandCoupon(!0)},onClickCouponBtn:function(){this.setData({showRegsiterModal:!0}),this._lx_couponGet(),this._lx_authView()},onCloseRegsiterModal:function(){this.setData({showRegsiterModal:!1})},getNewwePhone:function(){var e=this;return n(t().mark((function n(){var r,i,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.newerCoupon.customer_identity,1!==Number(r)){t.next=13;break}return t.prev=2,t.next=5,(0,c.brandNewUserPhone)();case 5:i=t.sent,a=i.mobileMask,e.setData({userPhoneHasGet:!0,userPhone:a}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(2),e.setData({userPhoneHasGet:!0});case 13:case"end":return t.stop()}}),n,null,[[2,10]])})))()},onShareAppMessage:function(){var e=this.data.newerCoupon.share_data_info,t=e.path;return{title:e.title||"美团闪购",imageUrl:e.image,path:"/".concat(t)}},onClickSubmitBrandNewer:function(e){var t=e.detail,n=t.data,r=t.isSubmitSuccess,i=n.encryptionPhone,a=n.fieldList,o=n.failReason,s=n.registerRes;r&&!s&&this.fetchBrandCoupon(),r&&s&&this.handleBrandCoupon(s),this.setData({showRegsiterModal:!r});var u="",c="";a.forEach((function(e){"name"===e.field_key&&(u=e.field_value),"birthday"===e.field_key&&(c=e.field_value)})),this._lx_authBtnClick({compliance_param:i,kid_birthday:c,kid_name:u}),!r&&o&&this._lx_authToastView(o)},onNavbarHeightConfirm:function(e){var t=e.detail.height,n=wx.getWindowInfo().windowHeight;this.setData({contentHeight:(0,d.default)(Number(n),"rpx")-480,contentTopDistance:480-(0,d.default)(Number(t),"rpx")})},onClickGoHome:function(){(0,i.goMarketHomePage)()},onPageScroll:(0,u.default)((function(e){var t=e.scrollTop;this.setData({navVisible:t>=10})}),10),handleBrandCoupon:function(e){var t=this.queryOptions.pageId;if(e&&"string"==typeof e){(e=JSON.parse(e)).activity_description&&(e.activity_description=e.activity_description.split("\n")),this.setData({newerCoupon:e,pageId:t}),this.getNewwePhone();var n=e,r=n.customer_identity,i=n.pageStatus,a=n.brand_customer_coupon_list,o=n.activity_description;0!==Number(i)&&a&&a.length?(this.setData({isActivtyOver:!1}),1===Number(r)?(this.decide_type=1,this._lx_newerCouponViewInit()):(this._lx_newerCouponViewAfter(),o&&this._lx_activityDescView())):(this.setData({isActivtyOver:!0}),this._lx_activityOver())}},necessaryParamsReady:function(){var e=(0,r.getStore)().getState(),t=e.user,n=e.user.user_id,i=this.data.hasLogin,a=n&&"0"!==String(n);try{!a&&i&&h.default.reportErrorInfo("userid-is-null",JSON.stringify(t))}catch(e){}return a},fetchBrandCoupon:function(e){var i=this;return n(t().mark((function n(){var a,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=i.queryOptions.pageId,o=i.data.hasLogin,i.setData({pageLoading:{show:!0}}),i.error(),!(i.necessaryParamsReady()&&o||e)){t.next=16;break}return t.prev=4,t.next=7,(0,c.brandNewUserCoupon)({brandRequest:JSON.stringify({coupon_page_id:a})});case 7:s=t.sent,i.handleBrandCoupon(s),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(4),i.setPageError();case 14:t.next=18;break;case 16:(0,r.Login)({afterLoginAction:"brand-newer-coupon-login"}),i.setPageError();case 18:i.setData({pageLoading:{show:!1}});case 19:case"end":return t.stop()}}),n,null,[[4,11]])})))()},setPageError:function(){var e=this;this.error({message:"您的手机网络好像不太流畅哦~",img:"no-net",textOK:"重新加载",zindex:1001,ok:function(){wx.showNavigationBarLoading(),e.error({img:"no-net",message:"正在重新加载.."}),e.fetchBrandCoupon()},countDown:0})},lxCouponItemReceived:function(e){this._lx_couponItemReceived(e&&e.detail)},lxCouponItemUnReceived:function(e){this._lx_couponItemUnReceived(e&&e.detail)}};(0,r.InitPage)(p((0,a.default)(g),l((function(e){var t=e.user.token;return{hasLogin:Boolean(t)}}),(function(){return{}})),s.default));
},{isPage:true,isComponent:true,currentFile:'package/brand-newer-coupon/index.js'});require("package/brand-newer-coupon/index.js");