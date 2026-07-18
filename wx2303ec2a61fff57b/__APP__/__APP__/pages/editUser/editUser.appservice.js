$gwx_XC_144=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_144 || [];
function gz$gwx_XC_144_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_144_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChooseAvatar'])
Z([3,'open-button'])
Z([3,'chooseAvatar'])
Z([3,'right'])
Z([3,'头像'])
Z([[2,'!'],[[7],[3,'isCoachIdentity']]])
Z([3,'名称'])
Z([3,'no-edit'])
Z([3,'用户编号'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'userCode']])
Z([3,'onGetPhoneNumber'])
Z([3,'update-mobile-button'])
Z([3,'getPhoneNumber'])
Z([3,'绑定手机号'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'mobile']])
Z(z[7])
Z([3,'绑定微信'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'nickname']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_144_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_144=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_144=true;
var x=['./pages/editUser/editUser.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_144_1()
var t5JB=_n('van-cell-group')
var e6JB=_mz(z,'button',['bind:chooseavatar',0,'class',1,'openType',1],[],e,s,gg)
var b7JB=_mz(z,'van-cell',['center',-1,'isLink',-1,'class',3,'title',1],[],e,s,gg)
_(e6JB,b7JB)
_(t5JB,e6JB)
var o8JB=_mz(z,'van-cell',['center',-1,'isLink',5,'title',1],[],e,s,gg)
_(t5JB,o8JB)
var x9JB=_mz(z,'van-cell',['center',-1,'class',7,'title',1,'value',2],[],e,s,gg)
_(t5JB,x9JB)
var o0JB=_mz(z,'button',['bindgetphonenumber',10,'class',1,'openType',2],[],e,s,gg)
var fAKB=_mz(z,'van-cell',['center',-1,'isLink',-1,'title',13,'value',1],[],e,s,gg)
_(o0JB,fAKB)
_(t5JB,o0JB)
var cBKB=_mz(z,'van-cell',['center',-1,'class',15,'title',1,'value',2],[],e,s,gg)
_(t5JB,cBKB)
_(r,t5JB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_144";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_144();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/editUser/editUser.wxml'] = [$gwx_XC_144, './pages/editUser/editUser.wxml'];else __wxAppCode__['pages/editUser/editUser.wxml'] = $gwx_XC_144( './pages/editUser/editUser.wxml' );
	;__wxRoute = "pages/editUser/editUser";__wxRouteBegin = true;__wxAppCurrentFile__="pages/editUser/editUser.js";define("pages/editUser/editUser.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("@/utils/common"),a=require("@/request/user-server"),t=require("@/request/common");Page({data:{userBaseInfo:{},avatarUrl:"",isCoachIdentity:!1},onLoad:function(){(0,e.isLogin)()&&(this.getUserIdentity(),this.getUserBaseInfo())},handleUpdateUserAvatar:function(e,t){var n=this;wx.showLoading({title:"加载中"});var o={tempHeadImg:t};(0,a.reqUpdateUserHeadImgOrRealName)(o).then((function(){wx.hideLoading(),n.setData({"userBaseInfo.headImg":e}),wx.showToast({title:"头像更新成功",icon:"none"})})).catch((function(){wx.hideLoading()}))},getUserBaseInfo:function(){var t=this;(0,a.reqUserInfo)().then((function(a){var n=a.code,o=a.data;0===n&&(o.headImg=(0,e.ossImageUrl)(o.headImg),t.setData({userBaseInfo:o}))}))},onChooseAvatar:function(e){var a=this,n=e.detail.avatarUrl;console.log(e.detail,"detail"),(0,t.uploadFile)(n).then((function(e){var t=e.data;a.handleUpdateUserAvatar(n,t)}))},getUserIdentity:function(){var e=this;(0,a.checkUserIsCoach)().then((function(a){var t=a.code,n=a.data;0===t&&e.setData({isCoachIdentity:n})}))},handleUpdateUserName:function(e){var t=this,n=e.detail.value;if(n!==this.data.userBaseInfo.realName){var o={realName:n};wx.showLoading({title:"加载中"}),(0,a.reqUpdateUserHeadImgOrRealName)(o).then((function(){t.setData({"userBaseInfo.realName":n}),wx.hideLoading(),wx.showToast({title:"昵称更新成功",icon:"none"})})).catch((function(){wx.hideLoading()}))}},onGetPhoneNumber:function(e){var a=e.detail,t=a.code,n=a.errMsg;"getPhoneNumber:ok"===n?this.handleUpdateUserMobile(t):wx.showToast({title:n,icon:"none"})},handleUpdateUserMobile:function(e){var t={code:e,channel:"WECHAT_APPLET"};(0,a.reqUpdateUserMobile)(t).then((function(){wx.showToast({title:"手机号码更新成功",icon:"none"})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/editUser/editUser.js'});require("pages/editUser/editUser.js");