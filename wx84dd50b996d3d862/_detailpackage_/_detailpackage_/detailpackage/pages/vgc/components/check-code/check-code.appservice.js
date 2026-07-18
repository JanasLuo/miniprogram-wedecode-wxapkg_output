$gwx7_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_54 || [];
function gz$gwx7_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([[7],[3,'show']])
Z([3,'99999'])
Z([[2,'!=='],[[7],[3,'codeTimeCount']],[1,60]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_54=true;
var x=['./detailpackage/pages/vgc/components/check-code/check-code.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_54_1()
var cI3=_mz(z,'pop-up',['bind:hide',0,'show',1,'zIndex',1],[],e,s,gg)
var oJ3=_v()
_(cI3,oJ3)
if(_oz(z,3,e,s,gg)){oJ3.wxVkey=1
}
oJ3.wxXCkey=1
_(r,cI3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/vgc/components/check-code/check-code.wxml'] = [$gwx7_XC_54, './detailpackage/pages/vgc/components/check-code/check-code.wxml'];else __wxAppCode__['detailpackage/pages/vgc/components/check-code/check-code.wxml'] = $gwx7_XC_54( './detailpackage/pages/vgc/components/check-code/check-code.wxml' );
	;__wxRoute = "detailpackage/pages/vgc/components/check-code/check-code";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/vgc/components/check-code/check-code.js";define("detailpackage/pages/vgc/components/check-code/check-code.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,n=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=c(require("../../../../../utils/debounce.js")),s=c(require("../../../../../utils/util")),a=c(require("../../../../../utils/throttle")),u=require("../../../../../utils/verify");function c(e){return e&&e.__esModule?e:{default:e}}Component({properties:{inputNum:{type:Number,value:6}},data:{_code:"",show:!1,compId:"",inputWidth:"58rpx",inputHeight:"74rpx",codeTimeCount:60,code_isFocus:!1},lifetimes:{attached:(t=o(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.initCode();case 1:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)})},pageLifetimes:{show:function(){this.initCode()}},methods:{hideClick:(0,r.default)((function(){this.setData({show:!1,submitCode:""}),this.initCode()}),300),showClick:(0,r.default)((function(e,t){var n=this;this.setData({compId:t,submitPhone:e,codeTimeCount:60,submitCode:""},(function(){wx.showLoading(),n.initCode(),n.getCodeClick("onLoad")}))}),300),initCode:function(){var e=this.data.inputNum,t=Array.from({length:e},(function(e,t){return""}));this.setData({inputLength:t})},resetFocus:function(){var e=this;this.data.code_isFocus||this.setData({code_isFocus:!0},(function(){console.log("code_isFocus",e.data.code_isFocus)}))},setFocus:function(){var e=this;this.setData({code_isFocus:!1},(function(){console.log("code_isFocus",e.data.code_isFocus)}))},cinSubmitInfo:(0,a.default)((function(t){for(var r=this,s=t.currentTarget.dataset.value,a=t.detail.value,c=this.data,d=c.inputLength,h=c.submitPhone,l=a.trim(),f=l.split(""),p=0;p<6;p++)null!=f[p]?d[p]=f[p]:d[p]="";this.setData(n(n({},s,l),"inputLength",d),o(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(6!==l.length){t.next=21;break}if(r.data._code!==l){t.next=3;break}return t.abrupt("return");case 3:return r.data._code=l,wx.showLoading(),t.prev=5,t.next=8,(0,u.smsValidateCodeV2)(h,l);case 8:if(t.sent){t.next=13;break}return wx.hideLoading(),wx.showToast({icon:"none",title:"验证码不正确"}),t.abrupt("return");case 13:wx.hideLoading(),r.setData({show:!1,submitCode:""},(function(){e&&clearTimeout(e),e=setTimeout((function(){r.data._code=""}),200),r.initCode(),wx.hideKeyboard(),r.triggerEvent("code",r.data.compId)})),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(5),wx.hideLoading(),console.error("获取验证码-error",t.t0);case 21:case"end":return t.stop()}}),t,null,[[5,17]])}))))}),200),getCodeClick:(0,r.default)(function(){var e=o(i().mark((function e(t){var n,o,r,a,c;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,o=n.submitPhone,60===n.codeTimeCount){e.next=5;break}return console.log("已发送验证码，请稍等。。。"),wx.hideLoading(),e.abrupt("return");case 5:if(!(r=s.default.regExpPhone(o))){e.next=10;break}return wx.hideLoading(),wx.showToast({icon:"none",title:r}),e.abrupt("return");case 10:if("onLoad"!==t){e.next=35;break}return e.prev=11,e.next=14,new Promise((function(e){wx.getNetworkType({success:function(t){"none"===t.networkType&&e(!0),e(!1)},fail:function(){e(!1)}})}));case 14:if(a=e.sent,console.log("IsNetwork",a),!a){e.next=20;break}return wx.showToast({icon:"none",title:"当前无法访问网络"}),wx.hideLoading(),e.abrupt("return");case 20:return e.next=22,(0,u.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:o},!0);case 22:if(c=e.sent,setTimeout((function(){wx.hideLoading()}),2e3),!(c&&11===c.returncode||c&&13===c.returncode)){e.next=26;break}return e.abrupt("return");case 26:return wx.hideLoading(),this.setData({show:!0,code_isFocus:!0}),e.abrupt("return");case 31:e.prev=31,e.t0=e.catch(11),wx.hideLoading(),console.error(e.t0);case 35:(0,u.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:o},!0),this.setData({show:!0});case 37:case"end":return e.stop()}}),e,this,[[11,31]])})));return function(t){return e.apply(this,arguments)}}())}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/pages/vgc/components/check-code/check-code.js'});require("detailpackage/pages/vgc/components/check-code/check-code.js");