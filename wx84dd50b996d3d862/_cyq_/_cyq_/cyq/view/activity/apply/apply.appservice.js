$gwx8_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_11 || [];
function gz$gwx8_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_11=true;
var x=['./cyq/view/activity/apply/apply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_11_1()
var aRB=_n('van-toast')
_rz(z,aRB,'id',0,e,s,gg)
_(r,aRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/apply/apply.wxml'] = [$gwx8_XC_11, './cyq/view/activity/apply/apply.wxml'];else __wxAppCode__['cyq/view/activity/apply/apply.wxml'] = $gwx8_XC_11( './cyq/view/activity/apply/apply.wxml' );
	;__wxRoute = "cyq/view/activity/apply/apply";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/apply/apply.js";define("cyq/view/activity/apply/apply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../requests/request.js")),a=i(require("../../../lib/ui/toast/toast.js")),e=i(require("../../../../service/user.js"));function i(t){return t&&t.__esModule?t:{default:t}}Page({data:{userinfo:!1,propData:{},name:"",phone:"",num:1,curPrice:0,minusBtnActive:!1,plusBtnActive:!0,isDoingApply:!1,isIphoneX:!1},onLoad:function(t){this.setData({isIphoneX:getApp().globalData.isIphoneX});var a=this;this.getOpenerEventChannel().on("appendApplyFromDetail",(function(t){a.setData({propData:t,curPrice:t.price*a.data.num})})),this.getUserInfo()},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_join_activity_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_join_activity_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_join_activity_pv")},submitApply:function(){var i=this;if(getApp().ah_stat().Event.stat("evt","click","autowx_home_takein_activity_click"),!this.data.isDoingApply)if(e.default.getUser())if(this.data.name)if(this.data.phone)if(/^[1][3,4,5,6,7,8,9][0-9]{9}$/.test(this.data.phone)){this.setData({isDoingApply:!0});try{t.default.getActivityDetailById({data:{activityId:this.data.propData.id,_appid:"app"}}).then((function(t){if(0===t.returncode)if(1===t.result.applyState){var e={data:{uc_ticket:i.data.userinfo.data.session,activityId:i.data.propData.id,name:i.data.name,phone:i.data.phone,number:i.data.num,_appid:"app"}};i.postActivityApply(e)}else 0===t.result.applyState?(0,a.default)("报名未开始"):2===t.result.applyState?(0,a.default)("报名已结束"):3===t.result.applyState&&(0,a.default)("报名已取消");else(0,a.default)("网络异常")}))}catch(t){(0,a.default)("网络异常")}finally{this.setData({isDoingApply:!1})}}else(0,a.default)("请输入正确的手机号");else(0,a.default)("手机号不能为空");else(0,a.default)("姓名不能为空");else e.default.authorizelogin()},postActivityApply:function(e){var i=this;try{t.default.postActivityApply(e).then((function(t){0===t.returncode?wx.redirectTo({url:"/cyq/view/activity/success/success?id=".concat(i.data.propData.id),fail:function(){(0,a.default)("网络异常")}}):101===t.returncode?(0,a.default)(t.message):(0,a.default)("网络异常，报名失败")}))}catch(t){(0,a.default)("网络异常")}},getUserInfo:function(){var t=wx.getStorageSync("cachekey.userinfo");t?this.setData({userinfo:t}):(this.setData({userinfo:!1}),e.default.authorizelogin())},minusNum:function(){if(this.data.minusBtnActive){var t=--this.data.num;t<=1&&this.setData({minusBtnActive:!1}),t<=this.data.propData.maxNum-this.data.propData.curNum&&this.setData({plusBtnActive:!0}),this.setData({num:t}),this.setData({curPrice:this.data.propData.price*this.data.num})}},plusNum:function(t){if(this.data.plusBtnActive){var a=++this.data.num;a>1&&this.setData({minusBtnActive:!0}),a!==this.data.propData.maxNum-this.data.propData.curNum&&10!==a||this.setData({plusBtnActive:!1}),this.setData({num:a}),this.setData({curPrice:this.data.propData.price*this.data.num})}},confirmName:function(t){this.setData({name:t.detail.value.replace(/\s+/g,"")})},confirmPhone:function(t){this.setData({phone:t.detail.value})}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/apply/apply.js'});require("cyq/view/activity/apply/apply.js");