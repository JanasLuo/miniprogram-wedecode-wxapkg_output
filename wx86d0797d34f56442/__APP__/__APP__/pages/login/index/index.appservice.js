$gwx_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_61 || [];
function gz$gwx_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showLoad'])
Z([3,'smsloginResListener'])
Z([[7],[3,'checkboxChecked']])
Z([[7],[3,'config']])
Z([[7],[3,'selfTipsDialog']])
Z([3,'changeCheckbox'])
Z([3,'no-fix'])
Z(z[3])
Z([3,'modal'])
Z([[7],[3,'smsBtn']])
Z([[7],[3,'userBtn']])
Z(z[0])
Z(z[1])
Z([1,true])
Z(z[3])
Z(z[8])
Z(z[5])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_61=true;
var x=['./pages/login/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_61_1()
var oBP=_mz(z,'index',['bindshowauthor',0,'bindsmsloginres',1,'checkboxChecked',1,'config',2],[],e,s,gg)
_(r,oBP)
var cAP=_v()
_(r,cAP)
if(_oz(z,4,e,s,gg)){cAP.wxVkey=1
var lCP=_n('view')
var eFP=_mz(z,'instruction',['bindchangecheck',5,'class',1,'config',2,'type',3],[],e,s,gg)
_(lCP,eFP)
var aDP=_v()
_(lCP,aDP)
if(_oz(z,9,e,s,gg)){aDP.wxVkey=1
}
var tEP=_v()
_(lCP,tEP)
if(_oz(z,10,e,s,gg)){tEP.wxVkey=1
var bGP=_mz(z,'index',['bindshowauthor',11,'bindsmsloginres',1,'checkboxChecked',2,'config',3,'type',4],[],e,s,gg)
_(tEP,bGP)
}
aDP.wxXCkey=1
tEP.wxXCkey=1
tEP.wxXCkey=3
_(cAP,lCP)
}
else{cAP.wxVkey=2
var oHP=_mz(z,'instruction',['bindchangecheck',16,'config',1],[],e,s,gg)
_(cAP,oHP)
}
var xIP=_n('privacy-auth-modal')
_(r,xIP)
cAP.wxXCkey=1
cAP.wxXCkey=3
cAP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/index/index.wxml'] = [$gwx_XC_61, './pages/login/index/index.wxml'];else __wxAppCode__['pages/login/index/index.wxml'] = $gwx_XC_61( './pages/login/index/index.wxml' );
	;__wxRoute = "pages/login/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/index/index.js";define("pages/login/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/defineProperty"),t=e(require("../util.js")),n=e(require("@legos/js-security-jdxcx")),o=require("../../../util/miniReport").miniReport,a=requirePlugin("loginPlugin");a.setParamsSign&&a.setParamsSign(n.default);var s=require("../fm.min.js"),g=t.default.getLoginConfig();Page({data:{config:g,stopClick:!1,checkboxChecked:!g.author},smsloginResListener:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.data.checkboxChecked||this.data.userBtn?t.default.handleJump(e.detail):this.showLoad("userBtn")},showLoad:function(e){var t=this.data,n=(t.config,t.config.appid),o=e.detail||e||"smsBtn";this.setData(i({selfTipsDialog:!0},o,!0)),a.expoLog({eid:"WXLogin_AgreementToast",pageId:"WXLogin_LoginPage",eparam:{LoginAppid:n,AuthType:"userBtn"==o?"Login":"QuickLogin"}})},changeCheckbox:function(e){this.setData({checkboxChecked:e.detail})},frequentClick:function(){this.data.checkboxChecked?wx.showToast({icon:"none",duration:3e3,title:"点击频繁，请选择其他登录方式"}):this.showLoad("smsBtn")},quickLoginHandler:function(e){o("click",{eid:"MInternetHospital_WechatLogin",ext:{id:201166,module:"互联网医院",status:"新增",event_name:"微信手机号快捷登录",view_name:"微信快捷登录",page_id:"MInternetHospital_WechatLoginPage",page_no:"99009023",click_type:1,is_order:"是",sku_position:"否",first_version:"9.2.0",lastest_version:"9.2.0",responsor:"zhouwenjun9"}});var i=e||{},t=(i.target,i.target),n=(t.dataset,t.dataset.lgid),s=void 0===n?"":n,g=this.data.config.appid;"fbd"==s?this.frequentClick():a.baseClickLog({event:e,eid:"WXLogin_QuickLogin",pageId:"WXLogin_LoginPage",eparam:{LoginAppid:g,LoginButton:"mdl"==s?"Agreement":"LoginPage"}})},getPhoneNumber:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=this.data.stopClick;if(i)wx.showToast({icon:"none",duration:3e3,title:"重复点击，请稍后再试或选择其他登录方式"});else{this.setData({stopClick:!0});var n=e.detail,o=void 0===n?{}:n,s=e.detail,g=s.iv,r=s.encryptedData,d=s.errno,c=void 0===d?-1:d;"1400001"!=="".concat(c)?(a.clickLog({event:e,eid:"WLogin_Diversion_Wechat"}),g&&r?(wx.showLoading({title:"加载中"}),this.setData({detail:o}),this.mobileLogin(),a.clickLog({event:e,eid:"WLogin_DiversionWechat_Allow"})):this.setData({stopClick:!1})):a.loginRequest({}).then((function(){return t.default.handleJump({pluginUrl:a.formatPluginPage("main")})})).catch((function(){return wx.showToast({icon:"none",title:"网络异常，请稍后再试"})}))}},mobileLogin:function(){var e=this,i=this.data,n=i.code,o=i.detail,s=o.iv,g=o.encryptedData;if(n&&s&&g){a.WXMobileLogin({iv:s,encryptedData:g,code:n}).then((function(i){return[32,33].indexOf(i.err_code)>=0?a.loginRequest({}):124==i.err_code?e.getWxcode():i})).then((function(e){var i=e.pt_key,n=e.rsa_modulus,o=e.guid;!i&&n&&o&&(e.pluginUrl=a.formatPluginPage("main","wxl=1")),t.default.handleJump(e)})).catch((function(i){wx.hideLoading(),e.setData({stopClick:!1}),console.jdLoginLog(i)}))}},getWxcode:function(){var e=this;wx.login({success:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.setData({code:i.code})}})},onLoad:function(e){var i={appId:"wx86d0797d34f56442",openId:"-100"};wx.getStorage({key:"wxUserData",success:function(e){var t=e.data,n=t.appId,o=t.openId;i.appId=n,i.openId=o},complete:function(){o("pv",{pageId:"MInternetHospital_WechatLoginPage",ext:{module:"互联网医院",status:"新增",view_name:"微信快捷登录",first_version:"9.2.0",lastest_version:"9.2.0",responsor:"zhouwenjun9"},pparam:JSON.stringify(i)})}}),a.onLoginSuccess((function(e){console.jdLoginLog(e,"登录成功")}));var n=e.riskFail;this.setData({config:t.default.getLoginConfig(e)}),n||t.default.setLoginParamsStorage(e),a.setLog(),t.default.setCustomNavigation(),this.getWxcode(),this.setFingerData()},setFingerData:function(){s.config(this,{bizKey:a.bizKey}),s.init(),s.getEid((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};a.setJdStorageSync("finger_tk",e.tk)}))},reject:function(){this.setData({selfTipsDialog:!1,userBtn:!1,smsBtn:!1})},onShow:function(){var e=t.default.getLoginConfig(),i=e.appid,n=e.hiddenLoginType;a.pvLog({ext:{LoginAppid:i},pageId:"WXLogin_LoginPage"}),2!=n&&a.expoLog({eparam:{LoginAppid:i},pageId:"WXLogin_LoginPage",eid:"WXLogin_QuickLoginButton"})}});
},{isPage:true,isComponent:true,currentFile:'pages/login/index/index.js'});require("pages/login/index/index.js");