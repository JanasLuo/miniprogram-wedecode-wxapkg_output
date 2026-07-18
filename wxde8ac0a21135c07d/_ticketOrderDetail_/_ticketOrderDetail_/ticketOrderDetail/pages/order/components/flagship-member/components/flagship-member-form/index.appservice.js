$gwx79_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_87 || [];
function gz$gwx79_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'flagship-member-form'])
Z([[7],[3,'needName']])
Z([[7],[3,'needIdcard']])
Z([[2,'!=='],[[7],[3,'btnState']],[1,'default']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_87=true;
var x=['./ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_87_1()
var aRW=_n('view')
_rz(z,aRW,'class',0,e,s,gg)
var tSW=_v()
_(aRW,tSW)
if(_oz(z,1,e,s,gg)){tSW.wxVkey=1
}
var eTW=_v()
_(aRW,eTW)
if(_oz(z,2,e,s,gg)){eTW.wxVkey=1
}
var bUW=_v()
_(aRW,bUW)
if(_oz(z,3,e,s,gg)){bUW.wxVkey=1
}
tSW.wxXCkey=1
eTW.wxXCkey=1
bUW.wxXCkey=1
_(r,aRW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.wxml'] = [$gwx79_XC_87, './ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.wxml'] = $gwx79_XC_87( './ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.js";define("ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../../../common/utils/event-bus")),t=r(require("../../../../../../common/utils/event-types")),a=r(require("../../../../../../common/WXAPI.js")),n=r(require("../../../../data-center/index")),i=r(require("../../../../../../common/utils/formatter"));function r(e){return e&&e.__esModule?e:{default:e}}Component({properties:{memberRegisteredInfo:{type:Object,observer:function(e){var t,a,r,s=this,d=!1,o=!1;e.elements.forEach((function(l){switch(l.elementKey){case"phone":t=i.default.mobile(l.defaultValue)||i.default.mobile(e.memberMobile)||"";break;case"name":a=l.defaultValue||"",n.default.Data.flagshipInfo.memberRegisteredInfo.memberName=s.removeSpaces(a),o=!0;break;case"idcard":r=i.default.ChineseIDCard(l.defaultValue)||"",n.default.Data.flagshipInfo.memberRegisteredInfo.memberIdcard=s.removeSpaces(r),d=!0}})),this.setData({phone:t,name:a,idcard:r,needIdcard:d,needName:o,btnState:t?"default":"active",btnText:t?"使用非美团手机号":"获取验证码"})}}},data:{btnText:"使用非美团手机号",btnState:"default",phone:"",verifyCode:"",extraPhoneMCType:4,getMessageMCType:1,name:"",needName:!1,idcard:"",needIdcard:!1},timer:null,methods:{removeSpaces:function(e){return e.replace(/\s*/g,"")},formBtnClick:function(){var n=this;switch(this.data.btnState){case"default":this.setData({btnText:"获取验证码",btnState:"active"}),e.default.$emit(t.default.Order.FLAGSHIP_MC,this.data.extraPhoneMCType);break;case"active":this.sendMessage().then((function(e){e&&0===Number(e.code)&&(n.countDown(60),n.setData({btnState:"finish"})),a.default.showToast({title:e.message,icon:"none"})})),e.default.$emit(t.default.Order.FLAGSHIP_MC,this.data.getMessageMCType)}},countDown:function(e){var t=this;0===e?this.setData({btnText:"获取验证码",btnState:"active"}):(this.setData({btnText:"已发送（"+e+"s）"}),clearTimeout(this.timer),this.timer=setTimeout((function(){return t.countDown(--e)}),1e3))},changePhoneValue:function(e){var t=e&&e.detail&&e.detail.value;3!==t.length&&8!==t.length&&(t=i.default.mobile(t),new RegExp(/^1[0-9]{10}$/).test(t.replace(/\s/gi,""))&&a.default.hideKeyboard()),this.setData({phone:t}),n.default.Data.flagshipInfo.memberRegisteredInfo.memberMobile=this.removeSpaces(t)},changeName:function(e){var t=e&&e.detail&&e.detail.value;this.setData({name:t}),n.default.Data.flagshipInfo.memberRegisteredInfo.memberName=t},changeIdcard:function(e){var t=e&&e.detail&&e.detail.value;6!==t.length&&15!==t.length&&(t=i.default.ChineseIDCard(t)),this.setData({idcard:t}),n.default.Data.flagshipInfo.memberRegisteredInfo.memberIdcard=this.removeSpaces(t)},changeVerifyCodeValue:function(e){var t=e&&e.detail&&e.detail.value;this.setData({verifyCode:t}),n.default.Data.flagshipInfo.verificationCode=t},sendMessage:function(){return n.default.getFlagshipVerifyCode()}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.js'});require("ticketOrderDetail/pages/order/components/flagship-member/components/flagship-member-form/index.js");