$gwx49_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_0 || [];
function gz$gwx49_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_0=true;
var x=['./pages/carNew/myctrip/index/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_v()
_(r,xC)
var oD=_oz(z,1,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],2,14)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/carNew/myctrip/index/index.wxml'] = [$gwx49_XC_0, './pages/carNew/myctrip/index/index.wxml'];else __wxAppCode__['pages/carNew/myctrip/index/index.wxml'] = $gwx49_XC_0( './pages/carNew/myctrip/index/index.wxml' );
	;__wxRoute = "pages/carNew/myctrip/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/carNew/myctrip/index/index.js";define("pages/carNew/myctrip/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.tripTaroGlobal62=wx.tripTaroGlobal62||[]).push([[7486],{4349:function(e,n,t){var o=t(2180),r=t(3212),i=t(298),a=t(7042),s=t(4460),c=t(597),l=t(1865),u=t(1867),f=t(5023),m=t(2954),p=t.n(m),g=t(1515),d=t(3675),h=t.n(d),x=t(5440),v=t(9796),w=t(642),C=t(4263),j={makeCall:function(){h().makePhoneCall({phoneNumber:"4006125929"})},formatBizType:function(e){var n=e;switch(n){case"HotelDomestic":case"HotelMask":case"HotelInternational":n="Hotel";break;case"FlightDomestic":case"FlightInternational":n="Flight"}return n},device:{getClientVersion:function(){return"6.20"},getChannel:function(){return"WX"}},users:{name:"abc",checkLogin:function(e){if(!e||"function"!=typeof e)return h().user.isLogin();h().user.checkLoginStatusFromServer(e)},login:function(e){e||(e={}),e.param&&"object"===(0,r.Z)(e.param)||(e.param={}),e.callback&&"function"==typeof e.callback||(e.callback=function(){}),h().user.login(e)},logout:function(e){"function"!=typeof e&&(e=function(){}),h().user.logout(e)}}};function N(e){var n=e,t=(n=void 0===n?{}:n).callbacks||{};this.url=n.url||"",this.params=this.buildParam(n.params),this.onSuccess="function"==typeof t.onSuccess?t.onSuccess:null,this.onError="function"==typeof t.onError?t.onError:null,this.onComplete="function"==typeof t.onComplete?t.onComplete:null}N.prototype.execute=function(){if(this.url){var e=this;h().request({url:e.url,data:e.params,success:function(n){n&&200===n.statusCode&&n.data&&n.data.ResponseStatus&&"Success"===n.data.ResponseStatus.Ack?e.onSuccess&&e.onSuccess(n.data):e.onError&&e.onError(n)},fail:function(n){e.onError&&e.onError(n)},complete:function(n){e.onComplete&&e.onComplete(n)}})}},N.prototype.buildParam=function(e){var n={ClientVersion:j.device.getClientVersion(),Channel:j.device.getChannel(),contentType:"json"};for(var t in e)e.hasOwnProperty(t)&&(n[t]=e[t]);return n};var k=N,b=t(6533),L=t(5436),y="尊贵的会员",T="https://pic.c-ctrip.com/h5/rwd_myctrip/portrain_unlogin.png",S=["普通会员","金牌会员","白金会员","钻石会员"],Z={getUserAvatar:function(e){var n="";try{n=e.AvatarNameEntities[0]&&e.AvatarNameEntities[0].URL}catch(e){n=T}return n},getUserName:function(e){return(null==e?void 0:e.UserName)||"尊贵的会员"},getUserCouponCount:function(e){var n=e.userAvailableCouponCount||0;return n&&parseInt(n,10)>=1e3&&(n="999+"),n},getLevel:function(e){if(!e||!e.Grade)return"";var n=parseInt(e.Grade,10);return n>=30?3:n>=20?2:n>=10?1:0},getUserLevel:function(e){var n=Z.getLevel(e);return S[n]},getUserWelfare:function(e){return Z.getLevel(e),"领会员福利"}},_=function(e){function n(e){var t;return(0,a.Z)(this,n),t=(0,c.Z)(this,n,[e]),(0,f.Z)(t,"getUserInfo",(function(){var e=t,n="",o="",r="",a="";new k({url:"/restapi/soa2/10098/GetMemberSummaryInfo",callbacks:{onSuccess:function(e){e&&e.Result&&0===e.Result.ResultCode?(n=Z.getUserName(e),o=Z.getUserAvatar(e),r=Z.getUserLevel(e),a=Z.getUserWelfare(e)):(n=y,o=T)},onError:function(){n=y,o=T},onComplete:function(){e.setState((0,i.Z)((0,i.Z)({},e.state),{},{userName:n,userAvatar:o,userLevel:r,userWelfare:a}))}}}).execute()})),(0,f.Z)(t,"getUserAvailableCouponCount",(function(){var e=t;new k({url:"/restapi/soa2/11868/selectUserAvailableCouponCountForH5",callbacks:{onSuccess:function(n){n&&0===n.code&&e.setState((0,i.Z)((0,i.Z)({},e.state),{},{couponCount:Z.getUserCouponCount(n)}))},onError:function(){}}}).execute()})),(0,f.Z)(t,"checkLogin",(function(e){return e&&"function"==typeof e?h().user.checkLoginStatusFromServer(e):h().user.isLogin()})),(0,f.Z)(t,"getLoginStatus",(function(){var e=t;e.checkLogin((function(n){e.setState((0,i.Z)((0,i.Z)({},e.state),{},{isLogin:n,isShowUserBlock:!0})),n&&e.getUserInfo()}))})),(0,f.Z)(t,"jumpAction",(function(e){t.state.isLogin?h().navigateTo(e):j.users.login({callback:function(n){n&&0===n.ReturnCode&&h().navigateTo(e)}})})),(0,f.Z)(t,"jumpToCoupon",(function(){var e={url:"/pages/carNew/myctrip/promocode/index?dded=222"};t.jumpAction(e)})),(0,f.Z)(t,"jumpToList",(function(){var e={data:{id:"car"},url:"/pages/myctrip/list/list?id=car"};t.jumpAction(e)})),(0,f.Z)(t,"jumpToPolicy",(function(){var e=x.Platform.PRIVAVYPOLICY_URL.prd;(0,b.V4)(e,{needLogin:!1})})),(0,f.Z)(t,"makeCall",(function(){j.makeCall()})),(0,f.Z)(t,"jumpToH5",(function(e){var n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];(0,b.V4)(e,{needLogin:n})})),(0,f.Z)(t,"logout",(function(){var e=t;C.Utils.showModal({title:"确定退出登录？",confirmText:"退出登录",showCancel:!0,cancelText:"取消",success:function(n){n&&n.confirm&&(w.default.setUserFetchCacheId(),j.users.logout((function(n){if(n){e.setState((0,i.Z)((0,i.Z)({},e.state),{},{isLogin:!1,couponCount:0}));var t=d.__global.env.toLowerCase();e.jumpToH5(x.Platform.LOGINOUT_H5_CTICKET_URL[t],!1)}else C.Utils.showModal({title:"退出登录失败，请重新再试！",showCancel:!1})})))}})})),(0,f.Z)(t,"login",(function(e){console.log("onclick login"),e||(e={}),e.param&&"object"===(0,r.Z)(e.param)||(e.param={}),e.callback&&"function"==typeof e.callback||(e.callback=function(e){}),h().user.login(e)})),t.state={userName:"",userLevel:"",userAvatar:"",userWelfare:"",couponCount:"",isLogin:!1,isShowUserBlock:!1},t}return(0,u.Z)(n,e),(0,s.Z)(n,[{key:"getPageId",value:function(){var e;return this.pageId=null===(e=C.Channel.getPageId())||void 0===e||null===(e=e.DOMESTIC_MINE)||void 0===e?void 0:e.ID,this.pageId}},{key:"componentDidShow",value:function(){(0,l.Z)(n,"componentDidShow",this,3)([]),this.getLoginStatus()}},{key:"componentDidHide",value:function(){(0,l.Z)(n,"componentDidHide",this,3)([])}},{key:"componentDidMount",value:function(){p().setNavigationBarTitle({title:"我的携程"}),this.getLoginStatus()}},{key:"render",value:function(){var e=this,n=this.state,t=n.isShowUserBlock,o=n.isLogin,r=n.userAvatar,i=n.userName,a=n.userWelfare,s=n.couponCount,c=C.Utils.isCustomizationHomePage();return(0,L.jsxs)(L.Fragment,{children:[t&&o&&(0,L.jsxs)(g.View,{className:"logined",children:[(0,L.jsx)(g.Image,{onClick:function(){e.logout()},className:"user_head",src:r}),(0,L.jsx)(g.Text,{className:"user_name",children:i}),(0,L.jsxs)(g.View,{className:"user_leavel",children:[(0,L.jsx)(g.Text,{className:"",children:a}),(0,L.jsx)(g.View,{className:"wx-icon icon-arrow"})]})]}),t&&!o&&(0,L.jsxs)(g.View,{className:"unlogin",children:[(0,L.jsx)(g.Text,{className:"slogan",children:"登录携程，开启旅程"}),(0,L.jsx)(g.Button,{onClick:function(){e.login()},className:"wx-button btn-primary btn-login",children:"登录/注册"})]}),!t&&(0,L.jsx)(g.View,{className:"unlogin"}),(0,L.jsx)(g.View,{className:"order_list",children:(0,L.jsxs)(g.View,{onClick:function(){e.jumpToList()},"data-id":"all",className:"list-box",children:[(0,L.jsx)(g.Text,{className:"order_type",children:"我的订单"}),(0,L.jsxs)(g.View,{className:"order_right_info",children:["查看全部订单",(0,L.jsx)(g.View,{className:"wx-icon list_arrow"})]})]})}),!c&&(0,L.jsx)(g.View,{className:"order_list",children:(0,L.jsxs)(g.View,{onClick:function(){e.jumpToCoupon()},"data-id":"promoCode",className:"list-box",children:[(0,L.jsx)(g.Text,{className:"order_type",children:"优惠券"}),(0,L.jsxs)(g.View,{className:"order_right_info",children:[(0,L.jsx)(g.Text,{className:"coupons_number",children:s?"".concat(s,"张"):""}),(0,L.jsx)(g.View,{className:"wx-icon list_arrow"})]})]})}),(0,L.jsx)(g.View,{className:"order_list",children:(0,L.jsxs)(g.View,{onClick:this.jumpToPolicy,"data-id":"promoCode",className:"list-box",children:[(0,L.jsx)(g.Text,{className:"order_type",children:"个人信息保护政策"}),(0,L.jsx)(g.View,{className:"order_right_info",children:(0,L.jsx)(g.View,{className:"wx-icon list_arrow"})})]})})]})}}])}(v.Z);Page((0,o.createPageConfig)(_,"pages/carNew/myctrip/index/index",{root:{cn:[]}},{navigationBarTextStyle:"black",navigationBarBackgroundColor:"#ffffff",navigationBarTitleText:"我的携程"}||{}))},9181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},1783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},6884:function(e){e.exports=require("../../../../cwx/cwx")},5238:function(e){e.exports=require("../../../../cwx/ext/global")},3675:function(e){e.exports=require("../../../../cwx/cwx")},4353:function(e){e.exports=require("../../../../cwx/cwx.js")},6346:function(e){e.exports=require("../../../../cwx/ext/global")}},function(e){e.O(0,[2107,1216,8592],(function(){return n=4349,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/carNew/myctrip/index/index.js'});require("pages/carNew/myctrip/index/index.js");