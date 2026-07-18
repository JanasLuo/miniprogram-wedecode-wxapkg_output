$gwx3_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
function gz$gwx3_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([3,'center'])
Z([[7],[3,'show']])
Z([3,'9999'])
Z([[2,'!=='],[[7],[3,'codeTimeCount']],[1,60]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_8=true;
var x=['./view/calculator/components/check-code/check-code.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_8_1()
var oRE=_mz(z,'pop-up',['bind:hide',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,4,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/check-code/check-code.wxml'] = [$gwx3_XC_8, './view/calculator/components/check-code/check-code.wxml'];else __wxAppCode__['view/calculator/components/check-code/check-code.wxml'] = $gwx3_XC_8( './view/calculator/components/check-code/check-code.wxml' );
	;__wxRoute = "view/calculator/components/check-code/check-code";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/check-code/check-code.js";define("view/calculator/components/check-code/check-code.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../../utils/debounce")),i=u(require("../../../../utils/util")),s=require("../../../../utils/verify");function u(e){return e&&e.__esModule?e:{default:e}}var o,a="";Component({properties:{inputNum:{type:Number,value:6}},data:{show:!1,inputWidth:"58rpx",inputHeight:"74rpx",codeTimeCount:60,codeIsFocus:!1},lifetimes:{attached:(o=n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.initCode();case 1:case"end":return e.stop()}}),e,this)}))),function(){return o.apply(this,arguments)})},pageLifetimes:{show:function(){this.initCode()}},methods:{hideClick:(0,r.default)((function(){this.setData({show:!1})}),300),showClick:(0,r.default)((function(e){var t=this;this.setData({submitPhone:e,codeTimeCount:60},(function(){t.getCodeClick("onLoad")}))}),300),initCode:function(){var e=this.data.inputNum,t=Array.from({length:e},(function(){return""}));this.setData({inputLength:t})},resetFocus:function(){this.setData({codeIsFocus:!0})},blurFocus:function(){this.setData({codeIsFocus:!1})},cinSubmitInfo:function(r){for(var i=this,u=r.currentTarget.dataset.value,o=r.detail.value,c=this.data,h=c.inputLength,f=c.submitPhone,l=o.trim(),d=l.split(""),p=0;p<6;p++)null!=d[p]?h[p]=d[p]:h[p]="";this.setData(e(e({},u,l),"inputLength",h),n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(6!==l.length){e.next=17;break}if(a!==l){e.next=3;break}return e.abrupt("return");case 3:return a=l,e.prev=4,e.next=7,(0,s.smsValidateCodeV2)(f,l);case 7:if(e.sent){e.next=11;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 11:i.setData({show:!1,submitCode:"",inputLength:Array(6).fill("")},(function(){i.triggerEvent("code")})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(4),console.error(e.t0);case 17:case"end":return e.stop()}}),e,null,[[4,14]])}))))},getCodeClick:(0,r.default)(function(){var e=n(t().mark((function e(n){var r,u,o,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,u=r.submitPhone,60===r.codeTimeCount){e.next=4;break}return console.log("已发送验证码，请稍等。。。"),e.abrupt("return");case 4:if(!(o=i.default.regExpPhone(u))){e.next=8;break}return wx.showToast({icon:"none",title:o}),e.abrupt("return");case 8:if("onLoad"!==n){e.next=28;break}return e.prev=9,e.next=12,new Promise((function(e){wx.getNetworkType({success:function(t){"none"===t.networkType&&e(!0),e(!1)},fail:function(){e(!1)}})}));case 12:if(!e.sent){e.next=16;break}return wx.showToast({icon:"none",title:"当前无法访问网络"}),e.abrupt("return");case 16:return e.next=18,(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:u},!0);case 18:if(!((a=e.sent)&&11===a.returncode||a&&13===a.returncode)){e.next=21;break}return e.abrupt("return");case 21:return this.setData({show:!0,code_isFocus:!0}),e.abrupt("return");case 25:e.prev=25,e.t0=e.catch(9),console.error(e.t0);case 28:(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:u},!0),this.setData({show:!0});case 30:case"end":return e.stop()}}),e,this,[[9,25]])})));return function(t){return e.apply(this,arguments)}}())}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/check-code/check-code.js'});require("view/calculator/components/check-code/check-code.js");