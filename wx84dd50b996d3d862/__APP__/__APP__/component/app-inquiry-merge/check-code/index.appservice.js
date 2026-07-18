$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'renderShow']])
Z([3,'popup__content__inputbox'])
Z([[2,'==='],[[7],[3,'codeTimeCount']],[1,60]])
Z([[2,'<'],[[7],[3,'codeTimeCount']],[1,60]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./component/app-inquiry-merge/check-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
var hKD=_n('view')
_rz(z,hKD,'class',1,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,2,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,3,e,s,gg)){cMD.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
_(cJD,hKD)
}
cJD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-inquiry-merge/check-code/index.wxml'] = [$gwx_XC_19, './component/app-inquiry-merge/check-code/index.wxml'];else __wxAppCode__['component/app-inquiry-merge/check-code/index.wxml'] = $gwx_XC_19( './component/app-inquiry-merge/check-code/index.wxml' );
	;__wxRoute = "component/app-inquiry-merge/check-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-inquiry-merge/check-code/index.js";define("component/app-inquiry-merge/check-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),r=i(require("../../../utils/debounce.js")),o=i(require("../../../utils/util.js")),s=require("../../../utils/verify.js");function i(t){return t&&t.__esModule?t:{default:t}}Component({options:{pureDataPattern:/^_/},properties:{safeArea:{type:Boolean,value:!0},zIndex:{type:Number,value:2100},charLength:{type:Number,value:6}},data:{_tabbarHeight:0,_focusStatusBottom:0,_focus2blurTimer:0,_phone:"",_code:"",_lastCode:"",renderShow:!1,contentShow:!1,codeIsFocus:!0,renderCodes:[],codeTimeCount:60},lifetimes:{attached:function(){if(!this.data._tabbarHeight){var t=wx.getSystemInfoSync();this.data._tabbarHeight=t.screenHeight-t.windowHeight}}},methods:{showClick:(0,r.default)((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(t){this.data._phone=t,this.data._code="",this.data._lastCode="",this.getCodeClick(),this.data._focus2blurTimer&&(clearTimeout(this.data._focus2blurTimer),this.data._focus2blurTimer=0);var e=Array(this.data.charLength).fill("");this.setData({renderShow:!0,_code:"",renderCodes:e,renderFocusStatusBottom:this.data._focusStatusBottom,codeIsFocus:!0,contentShow:!0})}else console.warn("请输入手机号")}),300),hideClick:(0,r.default)((function(){this.triggerEvent("close"),this.setData({renderShow:!1,contentShow:!1,codeIsFocus:!1,renderCodes:[]})}),300),cinSubmitInfo:function(t){var e=t.detail.value;this.data._code=e;var r=e.split(""),o=Array(this.data.charLength-r.length).fill("");if(this.setData({renderCodes:[].concat(a(r),a(o))}),6===r.length){if(console.log("输入完毕"),e===this.data._lastCode)return void console.warn("重复输入");this.data._lastCode=e,this.validateCodeClick()}},focusClick:function(t){this.data._focus2blurTimer&&(clearTimeout(this.data._focus2blurTimer),this.data._focus2blurTimer=0);var e=this.data._focusStatusBottom;e||(e=t.detail.height-(this.data.safeArea||this.data._tabbarHeight<=0?0:this.data._tabbarHeight)),this.data._focusStatusBottom=e,this.setData({renderFocusStatusBottom:e})},blurClick:function(t){var e=this;this.data._focus2blurTimer&&(clearTimeout(this.data._focus2blurTimer),this.data._focus2blurTimer=0),this.data._focus2blurTimer=setTimeout((function(){e.setData({renderFocusStatusBottom:0}),clearTimeout(e.data._focus2blurTimer),e.data._focus2blurTimer=0}),1e3)},setFocusClick:function(){this.data._focus2blurTimer&&(clearTimeout(this.data._focus2blurTimer),this.data._focus2blurTimer=0),this.setData({codeIsFocus:!0})},getCodeClick:(0,r.default)((function(){this.getCode()})),getCode:function(){var a=this;return e(t().mark((function e(){var r,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=a.data._phone,!(i=o.default.regExpPhone(r))){t.next=5;break}return wx.showToast({icon:"none",title:i}),t.abrupt("return");case 5:(0,s.smsSendCodeV2)(a,{keyName:"codeTimeCount",mobile:r},!1,!0);case 6:case"end":return t.stop()}}),e)})))()},validateCodeClick:function(){var a=this;return e(t().mark((function e(){var r,o,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=a.data,o=r._phone,i=r._code,t.prev=1,t.next=4,(0,s.smsValidateCodeV2)(o,i);case 4:if(t.sent){t.next=8;break}return wx.showToast({icon:"none",title:"验证码不正确"}),t.abrupt("return");case 8:a.triggerEvent("success"),a.setData({renderShow:!1,contentShow:!1,codeIsFocus:!1,renderCodes:[]}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(1),console.error(t.t0);case 15:case"end":return t.stop()}}),e,null,[[1,12]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'component/app-inquiry-merge/check-code/index.js'});require("component/app-inquiry-merge/check-code/index.js");