$gwx58_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_83 || [];
function gz$gwx58_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWxButton']])
Z([3,'handleAgreePrivacyAuth'])
Z([3,'handleGetMobile'])
Z([3,'handleClick'])
Z([[7],[3,'btnId']])
Z([3,'account-wx-button btn-class'])
Z([[7],[3,'openType']])
Z([[7],[3,'mobileQuotaToast']])
Z([[7],[3,'customStyle']])
Z([1,true])
Z([3,'handleShowLogin'])
Z(z[5])
Z(z[8])
Z([3,'handlePopupClose'])
Z([3,'handleLoginYzFail'])
Z([3,'handleLoginYzSuccess'])
Z([[7],[3,'isFromAuthComponent']])
Z([[2,'||'],[[7],[3,'showYzLogin']],[[7],[3,'autoShowYzLogin']]])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_83=true;
var x=['./packages/async-main/components/account/wx-login-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_83_1()
var fAS=_v()
_(r,fAS)
if(_oz(z,0,e,s,gg)){fAS.wxVkey=1
var cBS=_mz(z,'button',['bindagreeprivacyauthorization',1,'bindgetphonenumber',1,'bindtap',2,'buttonId',3,'class',4,'openType',5,'phoneNumberNoQuotaToast',6,'style',7],[],e,s,gg)
var hCS=_n('slot')
_(cBS,hCS)
_(fAS,cBS)
}
else{fAS.wxVkey=2
var oDS=_mz(z,'button',['bind:tap',10,'class',1,'style',2],[],e,s,gg)
var cES=_n('slot')
_(oDS,cES)
_(fAS,oDS)
var oFS=_mz(z,'a',['bind:closeAccountLogin',13,'bind:loginFail',1,'bind:loginSuccess',2,'isFromAuthComponent',3,'show',4],[],e,s,gg)
_(fAS,oFS)
}
var lGS=_n('b')
_rz(z,lGS,'id',18,e,s,gg)
_(r,lGS)
fAS.wxXCkey=1
fAS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/account/wx-login-button/index.wxml'] = [$gwx58_XC_83, './packages/async-main/components/account/wx-login-button/index.wxml'];else __wxAppCode__['packages/async-main/components/account/wx-login-button/index.wxml'] = $gwx58_XC_83( './packages/async-main/components/account/wx-login-button/index.wxml' );
	;__wxRoute = "packages/async-main/components/account/wx-login-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/account/wx-login-button/index.js";define("packages/async-main/components/account/wx-login-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/atv",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/atv":function(e,t,o){o.r(t);var n=o("QxN7"),a=o("hHpg"),i=o("u8kV"),r=o("WRHT"),{authLogger:s}=n.platform,l=getApp();Object(i.c)({properties:{customStyle:String,autoShowYzLogin:Boolean,mobileQuotaToast:Boolean,isFromAuthComponent:{type:Boolean,value:!1},needPlatformPrivacyAuth:{type:Boolean,value:!1}},data:{showWxButton:Object(r.b)(),showYzLogin:!1,btnId:"native-mobile-btn_"+Date.now(),openType:"getPhoneNumber"},externalClasses:["btn-class"],observers:{needPlatformPrivacyAuth(e){this.setYZData({openType:"getPhoneNumber"+(e?"|agreePrivacyAuthorization":"")})}},attached(){this.init()},methods:{init(){l.getAuthorizeData().then(e=>{e.mobileAuthDisabled&&this.setYZData({showWxButton:!1},{immediate:!0})})},handleClick(){s.logNativeMobileClick({}),this.showLoading("",1e3)},showLoading(e,t){void 0===t&&(t=0),a.a.loading({message:e,duration:t,forbidClick:!0,mask:!0,zIndex:20009})},handleGetMobile(e){this.triggerEvent("getMobile",e)},handleShowLogin(){this.setYZData({showYzLogin:!0})},handleCloseLogin(){this.setYZData({showYzLogin:!1})},handlePopupClose(){this.handleCloseLogin(),this.triggerEvent("onclose")},handleLoginYzSuccess(e){this.handleCloseLogin(),this.triggerEvent("onSuccess",e.detail)},handleLoginYzFail(e){this.triggerEvent("onFail",e.detail)},handleAgreePrivacyAuth(){this.data.needPlatformPrivacyAuth&&n.platform.resolvePrivacyAuth(this.data.btnId)}}})},WRHT:function(e,t,o){o.d(t,"b",function(){return a});var n=o("z24M");var a=()=>{var e=getApp().getSystemInfoSync();return!Object(n.a)("transactionWeappFlag")&&(!e.environment||"wxwork"!==e.environment||"ios"!==e.platform)};t.a=function(e){void 0===e&&(e={});var t=getCurrentPages();e=Object.assign({selector:"#account-wx-login",context:t.length?t[t.length-1]:null},e);var{context:o}=e;if(!o||!o.selectComponent)throw new Error("context is required");var n=o.selectComponent(e.selector);if(!n)throw new Error("Can not find the selector "+e.selector);e.selectComponent=n,n.wxLogin&&n.wxLogin(e)}}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/account/wx-login-button/index.js'});require("packages/async-main/components/account/wx-login-button/index.js");