$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([[2,'==='],[[7],[3,'pageState']],[1,'changePhone']])
Z([[2,'==='],[[7],[3,'pageState']],[1,'bindNewPhone']])
Z([[2,'==='],[[7],[3,'pageState']],[1,'checkSucc']])
Z([3,'yodaEvent'])
Z([3,'yoda-component'])
Z([3,'yoda'])
Z([3,'yodaRef'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./account/account-ext/pages/change-bind-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var x5=_n('view')
_rz(z,x5,'class',0,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,1,e,s,gg)){o6.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){o6.wxVkey=2
}
else{o6.wxVkey=3
var f7=_v()
_(o6,f7)
if(_oz(z,3,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
}
o6.wxXCkey=1
_(r,x5)
var c8=_mz(z,'yodaComp',['bind:yodaevent',4,'class',1,'id',2,'ref',3],[],e,s,gg)
_(r,c8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/change-bind-phone/index.wxml'] = [$gwx0_XC_5, './account/account-ext/pages/change-bind-phone/index.wxml'];else __wxAppCode__['account/account-ext/pages/change-bind-phone/index.wxml'] = $gwx0_XC_5( './account/account-ext/pages/change-bind-phone/index.wxml' );
	;__wxRoute = "account/account-ext/pages/change-bind-phone/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/change-bind-phone/index.js";define("account/account-ext/pages/change-bind-phone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../account-core/index.js"),o=require("../../login/index.js");require("../../../npm/vendor.js");var i=n.modules.monitor.getOwlPage()||Page,a=n.utils,r=a.CallError,c=a.MtAPIError,s=a.CanceledError,u=a.saveLoginData,h=a.asyncFunctionWrapper,d=o.extUtils,f=d.EVENT_KEYS,l=d.showModal,m=d.throttle,C=o.extConfig,g=C.changeBindPageOption,p=C.customTips,k=o.controller,w=k.requestSmartCheck,v=k.requestNewSmsCode,P=k.requestVerifyNewPhone,I=k.getExtInfo,b=k.getVerifyInfo,x=k.getInfoUrl;i({token:"",ticket:"",willUnload:!1,newPhoneNumber:"",smartCheckRequestCode:"",smartCheckResponseCode:"",extInfoParam:{id:4,fingerprint:"",request_code:"",mobile:""},setBindMobileAction:"setbindmobile",data:{title:"更换手机号",pageState:"checking",checkImage:{succSrc:"https://p1.meituan.net/codeman/4425def0f660e5ea550909ad6f9c6f269881.png",shieldSrc:"https://p1.meituan.net/codeman/bb9ff1fc8ab8da0f4241399e4f29376c4681.png",rotateSrc:"https://p1.meituan.net/codeman/d10f442abb65b5f816ffc98acdd914bd6992.png"},checkText:"正在进行智能安全检测...",canGetNewCode:!1,countdown:{limit:60,hidden:!0},focus:!0,configData:g},onLoad:function(){var e=this,i=n.core.getWxIdsSync()||{},a=i.openIdCipher,c=i.unionIdCipher,s=n.core.getAuthInfo().then((function(t){var o=(t||{}).token;if(!o)throw new r("换绑手机号前未登录");return e.token=o,(a&&c?Promise.resolve({openIdCipher:a,unionIdCipher:c}):n.fetchWxIds()).then((function(e){var t=e.openIdCipher,n=e.unionIdCipher;return w({token:o,openIdCipher:t,unionIdCipher:n})}))}));Promise.all([this.changeCheckText("正在检测您的账户环境...").then((function(){return e.changeCheckText("正在检测当前账号状态...")})),s]).then((function(n){var i=t(n,2),a=(i[0],i[1]);if(!e.willUnload){var r=a.requestCode,c=a.ticket;if(e.ticket=c,r)return e.smartCheckRequestCode=r,o.default.launchPageYoda(r).then((function(t){var n=t.responseCode;e.smartCheckResponseCode=n,e.setData({checkText:"您的账户当前处于安全环境，可直接输入要更换的新手机号",pageState:"checkSucc"})}));e.setData({checkText:"您的账户当前处于安全环境，可直接输入要更换的新手机号",pageState:"checkSucc"})}})).catch((function(e){n.modules.event.emit(f.changeBindPhone,{status:0,error:e}),wx.navigateBack()}))},onReady:function(){wx.setNavigationBarTitle({title:this.data.title})},onShow:function(){var e=o.default.session&&o.default.session.changeBindPageOnShow;e&&e()},onUnload:function(){n.modules.event.emit(f.changeBindPhone,{status:0,error:new s("用户从换绑手机号页面退出")})},changeCheckText:function(e){var t=this;return new Promise((function(n){setTimeout((function(){t.setData({checkText:e}),n(e)}),900)}))},onChangePhoneClick:function(){var e=o.default.session&&o.default.session.changePhoneButtonClick;e&&e(),this.setData({pageState:"changePhone"})},phoneInputHandler:function(e){var t=e&&e.detail;if(t){var n=t.value;this.newPhoneNumber=n,this.setData({canGetNewCode:/^1[0-9]\d{9}$/.test(this.newPhoneNumber)})}},onGetNewCodeClick:m((function(){if(this.data.canGetNewCode){var e=o.default.session&&o.default.session.changePhoneGetNewCode;return e&&e(),h(this.getNewSmsCode,"getNewSmsCode").call(this).catch((function(e){e instanceof s||l({title:"错误",content:e.msg})}))}})),getNewSmsCode:function(){var e=this;return v({mobile:this.newPhoneNumber,token:this.token,requestCode:this.smartCheckRequestCode,responseCode:this.smartCheckResponseCode,ticket:this.ticket,confirm:0}).then((function(t){return t&&101055===t.code?l({showCancel:!0,content:t.message}).then((function(t){if(t)return v({mobile:e.newPhoneNumber,token:e.token,requestCode:e.smartCheckRequestCode,responseCode:e.smartCheckResponseCode,ticket:e.ticket,confirm:1})})):t})).then((function(t){if(t&&t.data){var o=t.data.requestCode;return e.extInfoParam={id:4,request_code:o,fingerprint:"",mobile:"".concat(e.newPhoneNumber)},e.requestExtInfo(e.setBindMobileAction,e.extInfoParam)}throw new c(n.config.ucUrls.sendnewcode,t)}))},requestExtInfo:function(e,t){var n=this;return I(e,t).then((function(t){if(1===t.status)n.setData({pageState:"bindNewPhone"}),n.startCountdown();else{var i=t.error;switch(i.code){case 121048:case 121060:return o.default.launchCompYoda(i.request_code,n).then((function(){return n.requestExtInfo(e,n.extInfoParam)}));default:throw new c(x(e),i)}}}))},startCountdown:function(){var e,t=this,n=this.data.countdown;n.hidden=!1;var o=function(){n.limit--,n.limit<0&&(n.limit=60,n.hidden=!0,clearInterval(e)),t.setData({countdown:n})};e=setInterval(o,1e3),o(),wx.showToast({title:p.SMSCodeSent})},codeInputHandler:m((function(e){var t=e&&e.detail;if(t){var n=t.value;if(n&&6===n.length)return h(this.verifyNewPhone,"verifyNewPhone").call(this,n).catch((function(e){e instanceof s||l({title:"错误",content:e.msg})}))}})),verifyNewPhone:function(t){var n=this;return b(this.setBindMobileAction,e(e({},this.extInfoParam),{},{smscode:t})).then((function(e){var t=e.response_code;return P({mobile:n.newPhoneNumber,token:n.token,requestCode:n.extInfoParam.request_code,responseCode:t,ticket:n.ticket})})).then((function(e){n.changeComplete(e)}))},changeComplete:function(t){0===t.success?n.core.getAuthInfo().then((function(o){if(null==o?void 0:o.token){var i=e(e({},o),{},{token:t.token});n.modules.event.emit(f.changeBindPhone,{status:1,data:i}),u(i),wx.navigateBack()}})):l({content:p.changeBindFail})},sendVerifyCodeClick:m((function(){return h(this.requestExtInfo,"requestExtInfo").call(this,this.setBindMobileAction,this.extInfoParam)}))});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/change-bind-phone/index.js'});require("account/account-ext/pages/change-bind-phone/index.js");