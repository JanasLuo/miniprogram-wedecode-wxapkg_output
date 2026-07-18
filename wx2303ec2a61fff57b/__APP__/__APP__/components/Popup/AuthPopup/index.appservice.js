$gwx_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_20 || [];
function gz$gwx_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([[7],[3,'showAuth']])
Z([3,'onChange'])
Z([3,'#FF9B26'])
Z([3,'16px'])
Z([3,'square'])
Z([[7],[3,'checked']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_20=true;
var x=['./components/Popup/AuthPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_20_1()
var oLF=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',0,'show',1],[],e,s,gg)
var lMF=_mz(z,'van-checkbox',['bind:change',2,'checkedColor',1,'iconSize',2,'shape',3,'value',4],[],e,s,gg)
_(oLF,lMF)
_(r,oLF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/Popup/AuthPopup/index.wxml'] = [$gwx_XC_20, './components/Popup/AuthPopup/index.wxml'];else __wxAppCode__['components/Popup/AuthPopup/index.wxml'] = $gwx_XC_20( './components/Popup/AuthPopup/index.wxml' );
	;__wxRoute = "components/Popup/AuthPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/Popup/AuthPopup/index.js";define("components/Popup/AuthPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("@/utils/eventBus")),t=o(require("@/storage/StorageVar")),n=require("@/enums/index");function o(e){return e&&e.__esModule?e:{default:e}}var i=new(o(require("@/libs/Auth")).default);Component({properties:{showAuth:{type:Boolean,value:!1}},data:{checked:!1},methods:{showToast:function(){wx.showToast({title:"请先查看并同意协议",icon:"none"})},toAgreement:function(){wx.navigateTo({url:"/pages/agreement/privacyAgreement/privacyAgreement"})},toUserAgreement:function(){wx.navigateTo({url:"/pages/agreement/userAgreement/userAgreement"})},onGetPhoneNumber:function(e){wx.hideLoading();var t=e.detail,n=t.code,o=t.errMsg;1400001!==t.errno?"getPhoneNumber:fail user deny"!==o?n&&this.login(n):wx.showToast({title:"您已拒绝登录",icon:"none"}):wx.showModal({title:"资源包额度不足",content:"微信手机号快速验证组件资源包额度不足",showCancel:!1})},login:function(o){var r=this;wx.showLoading({title:"登录中...",mask:!0});i.login(o).then((function(o){var i=o.userinfo;r.onClose();var s=i.userIdentity||n.RoleEnum.MEMBER;wx.setStorageSync(t.default.SELECTED_ROLE,s),r.triggerEvent("finshLogin"),e.default.trigger("changeUserRole",s),e.default.trigger("loginSuccess"),wx.showToast({title:"登录成功",icon:"success",duration:2e3})})).catch((function(e){console.log(e,"error"),wx.showToast({title:"登录失败",icon:"none"})})).finally((function(){return wx.hideLoading()}))},showPopup:function(){this.setData({showAuth:!0})},onClose:function(){this.setData({showAuth:!1})},onChange:function(e){this.setData({checked:e.detail})}}});
},{isPage:false,isComponent:true,currentFile:'components/Popup/AuthPopup/index.js'});require("components/Popup/AuthPopup/index.js");