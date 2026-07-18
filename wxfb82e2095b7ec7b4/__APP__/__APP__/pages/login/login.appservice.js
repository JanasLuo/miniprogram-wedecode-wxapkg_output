$gwx_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_93 || [];
function gz$gwx_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'login'])
Z([3,'my-modal'])
Z([3,'onGetCode'])
Z([[7],[3,'sign_modal']])
Z([3,'onChange'])
Z([3,'#ff7800'])
Z([3,'16px'])
Z([[7],[3,'isAttentionChecked']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_93=true;
var x=['./pages/login/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_93_1()
var l5W=_n('navigation-bar')
_rz(z,l5W,'from',0,e,s,gg)
_(r,l5W)
var a6W=_n('view')
_rz(z,a6W,'class',1,e,s,gg)
var t7W=_mz(z,'sign',['bind:myevent',2,'signHidden',1],[],e,s,gg)
_(a6W,t7W)
var e8W=_mz(z,'van-checkbox',['bind:change',4,'checkedColor',1,'iconSize',2,'value',3],[],e,s,gg)
_(a6W,e8W)
_(r,a6W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/login.wxml'] = [$gwx_XC_93, './pages/login/login.wxml'];else __wxAppCode__['pages/login/login.wxml'] = $gwx_XC_93( './pages/login/login.wxml' );
	;__wxRoute = "pages/login/login";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/login.js";define("pages/login/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/util.js"),n=require("../../utils/https.js"),t=getApp();Page({data:{sign_modal:!0,isAttentionChecked:!1},onLoad:function(e){wx.hideShareMenu({success:function(e){}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},preventD:function(){},formSubmit:function(e){t.formSubmit(e)},onChange:function(e){this.setData({isAttentionChecked:e.detail})},getLogin:function(o){var s=this,i=o.nickName.replace(/[^-|^（|^）|^\d|^\[a-zA-Z\]|^\[\u4e00-\u9fa5\]]/g,"");i&&i.length>8&&(i=i.slice(0,8)),n.requestPost({url:e.pageInfo.BSurl+"login!login",params:{nickname:i||"微信用户",platform:"2",username:wx.getStorageSync("unionid"),url:o.avatarUrl,openId:wx.getStorageSync("openid")},message:"获取登录信息",success:function(e){var n={};if(""===e.accessToken)return s.setData({sign_modal:!1}),void(n={nickname:"",phone:"",username:"",accessToken:"",photo:"",userId:""});var o=e.user.nickname;o.length>8&&(o=o.slice(0,8)),n={nickname:o,phone:e.user.mobile,username:e.user.username,accessToken:e.accessToken.accessToken,photo:e.user.photo,userId:e.user.id},wx.setStorageSync("myLocationInfo",n),t.globalData.visitor=!1;var i=getCurrentPages(),a=i[i.length-2];"pages/visitor/visitor"==a.route&&(a=i[i.length-3]),a||wx.switchTab({url:"/pages/index/index"});var u=[],r="/"+a.route;for(var c in a.options)u.push(c);for(var g=0;g<u.length;g++)r+=0==g?"?"+u[g]+"="+a.options[u[g]]:"&"+u[g]+"="+a.options[u[g]];wx.reLaunch({url:r,fail:function(){wx.switchTab({url:"/pages/index/index"})}})},fail:function(e){}})},headimgHD:function(e){return!(e=e.split("/"))[e.length-1]||46!=e[e.length-1]&&64!=e[e.length-1]&&96!=e[e.length-1]&&132!=e[e.length-1]||(e[e.length-1]=0),e=e.join("/")},getUserProfile:function(){var t=this,o=this,s=wx.getStorageSync("unionid");!1!==o.data.isAttentionChecked?wx.getUserProfile({desc:"获取用户相关信息",success:function(i){if(wx.setStorageSync("userInfo",i.userInfo),""===s){var a="";wx.getUserInfo({success:function(e){a=e}}),wx.checkSession({success:function(){o.getUnionId(a)},fail:function(){wx.login({success:function(t){e.pageInfo.appId;var s=t.code;n.requestPost({message:"获取登录信息",url:e.pageInfo.BSurl+e.apiInfo.wxOauthAuthResult,params:{code:s},hideModal:!0,success:function(e){wx.setStorageSync("sessionKey",e.authresult.sessionKey),o.getUnionId(a)}})}})}})}else t.getLogin(i.userInfo)},fail:function(e){}}):wx.showToast({title:"请阅读服务协议及用户使用规则！",icon:"none",mask:!0})},bindGetUserInfo:function(t){var o=t,s=this,i=wx.getStorageSync("unionid");if(t.detail.userInfo)t.detail.userInfo.avatarUrl=this.headimgHD(t.detail.userInfo.avatarUrl),wx.setStorageSync("userInfo",t.detail.userInfo),""===i?wx.checkSession({success:function(){s.getUnionId(o.detail)},fail:function(){wx.login({success:function(t){e.pageInfo.appId;var i=t.code;n.requestPost({message:"获取登录信息",url:e.pageInfo.BSurl+e.apiInfo.wxOauthAuthResult,params:{code:i},hideModal:!0,success:function(e){wx.setStorageSync("sessionKey",e.authresult.sessionKey),s.getUnionId(o.detail)}})}})}}):this.getLogin(t.detail.userInfo);else{s.triggerEvent("myevent",{deny:!0})}},getUnionId:function(t){var o=this,s=wx.getStorageSync("userInfo");n.requestPost({message:"获取登录信息",url:e.pageInfo.BSurl+e.apiInfo.wxOauthDecodeUserInfo,params:{encryptedData:t.encryptedData,sessionKey:wx.getStorageSync("sessionKey"),iv:t.iv},success:function(e){wx.setStorageSync("openid",e.userinfojson.openId),wx.setStorageSync("unionid",e.userinfojson.unionId),o.getLogin(s)}})},goWebView1:function(){wx.navigateTo({url:"/pages/show-web/show-web?src=html/singup/serviceAgreement.jsp"})},goWebView2:function(){wx.navigateTo({url:"/pages/show-web/show-web?src=html/singup/userRule.jsp"})},goIndex:function(){wx.navigateBack()},onGetCode:function(e){""==e.detail.myLocationInfo.accessToken?this.setData({sign_modal:!1}):wx.navigateBack({})}});
},{isPage:true,isComponent:true,currentFile:'pages/login/login.js'});require("pages/login/login.js");