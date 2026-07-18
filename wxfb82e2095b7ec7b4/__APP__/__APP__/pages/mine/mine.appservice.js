$gwx_XC_96=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_96 || [];
function gz$gwx_XC_96_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_96_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_96_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_96_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-toast'])
Z([3,'top-main'])
Z([[2,'>'],[[6],[[7],[3,'platformmembervo']],[3,'level']],[1,0]])
Z([[7],[3,'iconList']])
Z([3,'name'])
Z([[6],[[7],[3,'item']],[3,'methods']])
Z([3,'icon-item'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'成长值']])
Z([[2,'==='],[[6],[[7],[3,'platformmembervo']],[3,'platformMemberState']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_96_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_96_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_96=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_96=true;
var x=['./pages/mine/mine.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_96_1()
var lOY=_n('van-toast')
_rz(z,lOY,'id',0,e,s,gg)
_(r,lOY)
var aPY=_n('view')
_rz(z,aPY,'class',1,e,s,gg)
var tQY=_v()
_(aPY,tQY)
if(_oz(z,2,e,s,gg)){tQY.wxVkey=1
}
var bSY=_v()
_(aPY,bSY)
var oTY=function(oVY,xUY,fWY,gg){
var hYY=_mz(z,'view',['bind:tap',5,'class',1],[],oVY,xUY,gg)
var oZY=_v()
_(hYY,oZY)
if(_oz(z,7,oVY,xUY,gg)){oZY.wxVkey=1
}
oZY.wxXCkey=1
_(fWY,hYY)
return fWY
}
bSY.wxXCkey=2
_2z(z,3,oTY,e,s,gg,bSY,'item','index','name')
var eRY=_v()
_(aPY,eRY)
if(_oz(z,8,e,s,gg)){eRY.wxVkey=1
}
tQY.wxXCkey=1
eRY.wxXCkey=1
_(r,aPY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_96";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_96();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mine/mine.wxml'] = [$gwx_XC_96, './pages/mine/mine.wxml'];else __wxAppCode__['pages/mine/mine.wxml'] = $gwx_XC_96( './pages/mine/mine.wxml' );
	;__wxRoute = "pages/mine/mine";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mine/mine.js";define("pages/mine/mine.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=(e=require("../../miniprogram_npm/@vant/weapp/toast/toast"))&&e.__esModule?e:{default:e};var o=require("../../utils/util.js"),a=require("../../utils/https.js"),t=getApp();Page({data:{vipList:{0:"",1:"http://qiniu.wangqiuban.cn/FhW5npN3xth7wZW3AaoZa3A4U_Kh",2:"http://qiniu.wangqiuban.cn/FvPpL7MAuR1VsnQ2f9XBUCX7FxRX"},iconList:[{name:"收藏",icon:"http://qiniu.wangqiuban.cn/FvucOrICJzXP1AH4s_lIHMze5zsF",methods:"showToast"},{name:"账户",icon:"http://qiniu.wangqiuban.cn/FvGFNuD5otpXLQUQtYWCu7vfdtPD",methods:"skipToAccount"},{name:"青苗计划",icon:"http://qiniu.wangqiuban.cn/FpJiiFXdgv4MxGONlvrvHLpZcWMI",methods:"goChildMine"},{name:"成长值",icon:"http://qiniu.wangqiuban.cn/FkGf0KbPG1niVsHroEZgKpABRV-p",methods:"goRefuelling"}],orderList:[{name:"订场",img:"http://qiniu.wangqiuban.cn/FvFsF_M5rCtootvN5UIb6Eaceon8",methods:"myVenue"},{name:"顺风球",img:"http://qiniu.wangqiuban.cn/FkUnJTvZymnkABXuZrNM7OpeL707",methods:"goFollowBall"},{name:"充值卡",img:"http://qiniu.wangqiuban.cn/FqC1PBqHVhI7-4XQCnGweE_mgcFx",methods:"goDiscount"},{name:"活动",img:"http://qiniu.wangqiuban.cn/FqGw_oNGW3eACxn9T_fgNn4KPy35",methods:"goChildOrder2"},{name:"少儿体测",img:"http://qiniu.wangqiuban.cn/FsR1F_an5XKX_s2o7VXa-OUzM480",methods:"goChildOrder8"},{name:"少儿课程",img:"http://qiniu.wangqiuban.cn/FguVqmoHw0KayZQXoME6-l08nOp6",methods:"goChildOrder1"},{name:"组班学球",img:"http://qiniu.wangqiuban.cn/FgjivcziDsc9eFto8FLSCLbDl_1a",methods:"goGroup"},{name:"比赛",img:"http://qiniu.wangqiuban.cn/Fo6gT2FsQJqDUnydIwmhOcljASjS",methods:"goMatch"}],projectList:[{name:"已购好物",img:"http://qiniu.wangqiuban.cn/FluNMN2z_MfXXryddF45_HSlyJG7",methods:"goShopOrder"},{name:"抢先订场",img:"http://qiniu.wangqiuban.cn/FgmNdEtcxT24MjccjF1DatSbx7AT",methods:"handleSiteBookingToast"},{name:"已购研学",img:"http://qiniu.wangqiuban.cn/FvIcmW2Epl2NAgXEdyvxffr8vtKM",methods:"goSupport"},{name:"我的教案",img:"http://qiniu.wangqiuban.cn/FlNIJmnlkS5XyD4SZnoTJhHNAbPv",methods:"goMyJiao"},{name:"我的素材",img:"http://qiniu.wangqiuban.cn/Fp8oWavzztbjK7cKqdy2zVkJAm0q",methods:"goMySu"}],myLocationInfo:{},platformmembervo:{},dowmloadHidden:!0,lastMoney:"",memberGiftType:0,usertopvo:{isShowVenuesManageButton:0}},onShareAppMessage:function(e){return e.from,{}},onLoad:function(){wx.hideShareMenu({success:function(e){}})},onShow:function(){var e=wx.getStorageSync("userInfo"),n=wx.getStorageSync("myLocationInfo");n.accessToken&&this.getMember(),this.setData({myUserInfo:e,myLocationInfo:n}),this.getMemberGiftType(),this.getMemberPrice()},showLogin:function(){wx.navigateTo({url:"/pages/login/login"})},formSubmit:function(e){t.formSubmit(e)},goMatch:function(){var e=wx.getStorageSync("myLocationInfo");wx.getStorageSync("userInfo")&&e&&""!=e.accessToken?wx.navigateTo({url:"/game/pages/my-game/my-game"}):wx.navigateTo({url:"/pages/login/login"})},goFollowBall:function(){wx.navigateTo({url:"/venues/pages/mine-passingly/mine-passingly"})},goTrain:function(){var e=wx.getStorageSync("myLocationInfo"),n=wx.getStorageSync("userInfo");n&&e&&""!=e.accessToken?wx.navigateTo({url:"/choiceness/pages/my-train/my-train"}):n?""==e.accessToken&&this.setData({sign_modal:!1}):wx.navigateTo({url:"/pages/login/login"})},goSupport:function(){wx.navigateTo({url:"/choiceness/pages/my-order/my-order?current=tab1"})},goShopOrder:function(){wx.navigateTo({url:"/choiceness/pages/my-order/my-order?current=tab2"})},handleSiteBookingToast:function(){wx.showToast({title:"敬请期待",icon:"none",duration:2e3})},goForestallSiteBooking:function(){wx.navigateTo({url:"/manage/pages/forestall-site-booking/index"})},goChildOrder1:function(){wx.navigateTo({url:"/venues/pages/children-order/children-order?typeStr=1,3,5,6,7"})},goChildOrder8:function(){wx.navigateTo({url:"/venues/pages/children-order/children-order?typeStr=8,10&type=10"})},goChildOrder9:function(){wx.navigateTo({url:"/venues/pages/children-order/children-order?type=9"})},goChildOrder2:function(){wx.navigateTo({url:"/venues/pages/children-order/children-order?type=2"})},goChildOrder3:function(){wx.navigateTo({url:"/venues/pages/children-order/children-order?type=3"})},goChildOrder5:function(){wx.navigateTo({url:"/venues/pages/children-order/children-order?type=5"})},getMember:function(){var e=wx.getStorageSync("myLocationInfo"),n=this;a.requestPostOut({url:o.pageInfo.AppUrl+o.apiInfo.userTopView,enableVisitor:!0,params:{accessToken:e.accessToken},message:"获取信息",success:function(e){n.setData({platformmembervo:e.usertopvo}),wx.stopPullDownRefresh()},fail:function(e){}})},goBuyMember:function(){var e=wx.getStorageSync("myLocationInfo"),n=wx.getStorageSync("userInfo");n&&e&&""!=e.accessToken?wx.navigateTo({url:"/pages/join-member/join-member"}):n?""==e.accessToken&&this.setData({sign_modal:!1}):wx.navigateTo({url:"/pages/login/login"})},goUnderstand:function(){var e=wx.getStorageSync("myLocationInfo"),n=wx.getStorageSync("userInfo");n&&e&&""!=e.accessToken?wx.navigateTo({url:"/pages/get-earnings/get-earnings"}):n?""==e.accessToken&&this.setData({sign_modal:!1}):wx.navigateTo({url:"/pages/login/login"})},unbind:function(){var e=wx.getStorageSync("myLocationInfo"),n=this;n.data.platformmembervo.leftReleaseTime>0?wx.showModal({title:"解绑确认",content:"确定解除"+n.data.platformmembervo.username+"的绑定吗？你还剩"+n.data.platformmembervo.leftReleaseTime+"次解绑机会",confirmText:"确认解绑",cancelText:"再想想",cancelColor:"#000000",confirmColor:"#deaf80",success:function(t){t.confirm&&a.requestPost({url:o.pageInfo.BSurl+o.apiInfo.userreleaseWechat,params:{username:wx.getStorageSync("unionid"),accessToken:e.accessToken},message:"正在解绑",success:function(e){wx.removeStorageSync("myLocationInfo"),wx.reLaunch({url:"/pages/like/like?type=999"}),n.onShow()},fail:function(e){wx.showModal({title:"提示",content:e.data.msg+"\r\n请咨询小清同学",cancelText:"知道了",confirmText:"联系小清",confirmColor:"#deaf80",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"18912380040"})}})}})}}):wx.showModal({title:"提示",content:"该账号已无解绑次数，\r\n如需解绑请咨询小清同学",cancelText:"知道了",confirmText:"联系小清",confirmColor:"#deaf80",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"18912380040"})}})},goWechatSku:function(){wx.navigateToMiniProgram({appId:"wx7e68a5904e19913f",path:"/pages/index/index",extraData:{},envVersion:"release",success:function(e){}})},goWechatStudy:function(){wx.navigateToMiniProgram({appId:"wxd1b5bd8a397e969f",path:"/pages/index/index",extraData:{},envVersion:"release",success:function(e){}})},showDownload:function(){wx.showModal({title:"温馨提示",content:"了解详情，请联系小清同学\r\n18912380040 ",confirmText:"确定",cancelText:"取消",cancelColor:"#000",confirmColor:"#deaf80",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"18912380040"})}}),this.setData({dowmloadHidden:!1})},addVenues:function(){wx.navigateTo({url:"/pages/sports-shop/sports-shop"})},addRen:function(){wx.navigateTo({url:"/pages/ren-register/ren-register"})},goGroup:function(){var e=wx.getStorageSync("myLocationInfo"),n=wx.getStorageSync("userInfo");n&&e&&""!=e.accessToken?wx.navigateTo({url:"/venues/pages/my-group-class/my-group-class"}):n?""==e.accessToken&&this.setData({sign_modal:!1}):wx.navigateTo({url:"/pages/login/login"})},myVenue:function(){wx.navigateTo({url:"/venues/pages/sku-order/sku-order"})},goDiscount:function(){wx.navigateTo({url:"/pages/discount/discount"})},goMyJiao:function(){wx.navigateTo({url:"/citywide/pages/my-jiao/my-jiao"})},goMySu:function(){wx.navigateTo({url:"/citywide/pages/my-su/my-su"})},goRefuelling:function(){wx.navigateTo({url:"/pages/refuelling/refuelling"})},goUserInfo:function(){t.globalData.visitor?wx.navigateTo({url:"/pages/login/login"}):wx.navigateTo({url:"/pages/user-info/user-info"})},goChildMine:function(){wx.navigateTo({url:"/match/pages/child-mine/child-mine"})},goSportsman:function(){var e=wx.getStorageSync("myLocationInfo");a.requestPost({url:o.pageInfo.AppUrl+o.apiInfo.identifyCheckCoach,enableVisitor:!0,params:{accessToken:e.accessToken},message:"",success:function(e){2==e.data.state?(0,n.default)("等待审核中"):wx.navigateTo({url:"/pages/sportsman/sportsman"})},fail:function(e){}},!0)},getMemberGiftType:function(){var e=this,n=wx.getStorageSync("myLocationInfo");a.requestPost({url:o.pageInfo.AppUrl+o.apiInfo.userViewMemberGift,enableVisitor:!0,params:{accessToken:n.accessToken},message:"正在获取",hideModal:!0,success:function(n){e.setData({memberGiftType:n.data})},fail:function(e){}})},getMemberPrice:function(){var e=this,n=wx.getStorageSync("myLocationInfo");a.requestPost({url:o.pageInfo.AppUrl+o.apiInfo.userTopView,enableVisitor:!0,params:{accessToken:n.accessToken},success:function(n){e.setData({usertopvo:n.usertopvo})}},!0)},goManage:function(){wx.navigateTo({url:"/manage/pages/manage-home/manage-home"})},showToast:function(){wx.showToast({title:"请使用APP查看，谢谢！",icon:"none",duration:2e3})},skipToSetting:function(){wx.navigateTo({url:"/pages/setting/index?username=".concat(this.data.platformmembervo.username,"&leftReleaseTime=").concat(this.data.platformmembervo.leftReleaseTime)})},skipToAccount:function(){wx.navigateTo({url:"/pages/account/index"})}});
},{isPage:true,isComponent:true,currentFile:'pages/mine/mine.js'});require("pages/mine/mine.js");