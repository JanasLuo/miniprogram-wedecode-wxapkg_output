$gwx37_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_20 || [];
function gz$gwx37_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'userType']],[[2,'-'],[1,2]]])
Z([3,'wrap'])
Z([3,'closeRuleClick'])
Z([3,'showRuleClick'])
Z([[7],[3,'ruleList']])
Z([3,'goRide'])
Z([3,'showQrPop'])
Z([3,'clickShare'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'userType']],[1,0]],[1,'b_mobaidanche_14ioe064_mc'],[1,'b_mobaidanche_INVITE_BUTTON_mc']])
Z([[7],[3,'isLoginSuccess']])
Z([[7],[3,'pageType']])
Z([1,null])
Z([[7],[3,'userType']])
Z([[2,'!=='],[[7],[3,'userType']],[1,0]])
Z([[8],'stepList',[[7],[3,'stepList']]])
Z([3,'invite-step'])
Z([[7],[3,'mxShowQrPop']])
Z([3,'qrPopClose'])
Z([[7],[3,'mxQrcodeImageUrl']])
Z([3,'pop-scanqr-img'])
Z([3,'widthFix'])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_20=true;
var x=['./mobikeDynamic/subPackages/activity/pages/invite_coupon/index.wxml','../../template/invite_step.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_20_1()
var a6P=e_[x[0]].i
_ai(a6P,x[1],e_,x[0],1,1)
var t7P=_v()
_(r,t7P)
if(_oz(z,0,e,s,gg)){t7P.wxVkey=1
var e8P=_n('view')
_rz(z,e8P,'class',1,e,s,gg)
var xAQ=_mz(z,'invite-rule',['bind:closeRuleClick',2,'bind:showRuleClick',1,'ruleList',2],[],e,s,gg)
_(e8P,xAQ)
var oBQ=_mz(z,'invite-buttons',['bind:goRide',5,'bind:qrClick',1,'bind:share',2,'data-track-bid',3,'isLoginSuccess',4,'pageType',5,'recommendSwitch',6,'userType',7],[],e,s,gg)
_(e8P,oBQ)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,13,e,s,gg)){b9P.wxVkey=1
var fCQ=_v()
_(b9P,fCQ)
var cDQ=_oz(z,15,e,s,gg)
var hEQ=_gd(x[0],cDQ,e_,d_)
if(hEQ){
var oFQ=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
fCQ.wxXCkey=3
hEQ(oFQ,oFQ,fCQ,gg)
gg.f=cur_globalf
}
else _w(cDQ,x[0],1,1769)
}
var o0P=_v()
_(e8P,o0P)
if(_oz(z,16,e,s,gg)){o0P.wxVkey=1
var cGQ=_n('mask-pop')
_rz(z,cGQ,'bind:close',17,e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,18,e,s,gg)){oHQ.wxVkey=1
var lIQ=_mz(z,'image',['class',19,'mode',1,'src',2],[],e,s,gg)
_(oHQ,lIQ)
}
oHQ.wxXCkey=1
oHQ.wxXCkey=3
_(o0P,cGQ)
}
b9P.wxXCkey=1
o0P.wxXCkey=1
o0P.wxXCkey=3
_(t7P,e8P)
}
t7P.wxXCkey=1
t7P.wxXCkey=3
a6P.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/activity/pages/invite_coupon/index.wxml'] = [$gwx37_XC_20, './mobikeDynamic/subPackages/activity/pages/invite_coupon/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/activity/pages/invite_coupon/index.wxml'] = $gwx37_XC_20( './mobikeDynamic/subPackages/activity/pages/invite_coupon/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/activity/pages/invite_coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/activity/pages/invite_coupon/index.js";define("mobikeDynamic/subPackages/activity/pages/invite_coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i,e,t=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,n=(require("../../../../../npm/@mtfe/mt-weapp-monitor/lib/index.js").default.getInstance().page,require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").getApp),o=require("../../../../utils/main"),a=require("../../../../libs/main"),s=require("../../services/activity");require("../../../../app"),i=n(),e="undefined"==typeof DYNAMIC?"normal":DYNAMIC,(0,o.MPage)({mixins:[require("../../mixins/invite.js")],data:{pageType:"coupon",couponInfo:null,noCouponMsg:""},couponQueryData:{},onLoad:function(e){var t=this,n=e.dynamicStartTime,o=void 0===n?0:n;o&&a.metrics.addPoint({key:"package_dowload_time",step:"end",duration:Date.now()-o}),this.inviteRule(),this.couponQueryData=e||{},i._getUserInfo.then((function(){t.setData({isLoginSuccess:!0}),t.initPage()})).catch((function(){t.setData({userType:-1,noCouponMsg:"未登录",isLoginSuccess:!1}),t._goLogin()}))},onShareAppMessage:function(i){return"menu"===i.from&&this._inviteTrack("MC","b_mobaidanche_Y_share_mc"),this._initShare()},initPage:function(){var i,t,n=this,a=this.couponQueryData,u=a.iuuid,r=void 0===u?"":u,c=a.utm_source,m=void 0===c?"":c,p=a.scene,d=void 0===p?"":p;i=(d=decodeURIComponent(d)).split(":")||[],r=r||i[1]||"",m=m||i[2]||"",this.setData({iuuid:r}),t={iuuid:r,utmSource:m},(0,s.bikeInvitationActivity)(t).then((function(i){var t,a,s,u,r=i&&i.data||{},c=r.activityPageUserType,m=r.invitedCoupon,p=void 0===m?[]:m,d=r.miniProgramTemplates,g=void 0===d?[]:d,h=r.userStatus,y=void 0===h?0:h,v=r.iuuid,_=void 0===v?"":v,l=p&&p[0]||null,f="";-1===[0,1].indexOf(c)?(n.showToast(i.message),f=i.message||"系统繁忙，请稍后重试"):l||1!==c||(f="您已是单车老用户<br />快去邀好友得免费骑行卡"),l&&l.expirationTime&&(t=+(t=l.expirationTime)||t.toString().replace(/-/g,"/"),l.expirationTime=(0,o.dateFormat)(t,"yyyy.mm.dd")),l&&l.discountText&&(s=(a=l.discountText.match(/(.*)<i>(.*)<\/i>/))[1]||0,u=a[2]||"元",l.num=s,l.unit=u),(0,o.owlCustomReport)("bike_activity_invite",{type:e,step:"init"}),n.setData({iuuid:_,couponInfo:l,miniProgramTemplates:g||[],noCouponMsg:f,userStatus:y,userType:c})})).catch((function(i){508===i.code?n.$redirect({url:"/mobikeDynamic/subPackages/activity/pages/invite/index"}):n.setData({userType:-1,noCouponMsg:i.message||"系统繁忙，请稍后重试"})})).finally((function(){o.lx.pageView("c_mobaidanche_RECEIVE_REWARDS_PAGE",{custom:{entity_status:n.data.userType,utm_source:m}})}))},goRide:function(){this._inviteTrack("MC","b_mobaidanche_RECEIVE_RIDE_BUTTON_mc"),this._goRide()},showRuleClick:function(){this.setData({isMaskShow:!0})},closeRuleClick:function(){this.setData({isMaskShow:!1})}},t);
},{isPage:true,isComponent:true,currentFile:'mobikeDynamic/subPackages/activity/pages/invite_coupon/index.js'});require("mobikeDynamic/subPackages/activity/pages/invite_coupon/index.js");