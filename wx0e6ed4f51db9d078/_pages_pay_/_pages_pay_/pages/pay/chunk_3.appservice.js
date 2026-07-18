$gwx37_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_3 || [];
function gz$gwx37_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([[7],[3,'toastShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_3=true;
var x=['./pages/pay/realname/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_3_1()
var cF=_n('nav-bar')
_rz(z,cF,'navbarData',0,e,s,gg)
_(r,cF)
var fE=_v()
_(r,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/realname/index.wxml'] = [$gwx37_XC_3, './pages/pay/realname/index.wxml'];else __wxAppCode__['pages/pay/realname/index.wxml'] = $gwx37_XC_3( './pages/pay/realname/index.wxml' );
	;__wxRoute = "pages/pay/realname/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay/realname/index.js";define("pages/pay/realname/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js"),a=require("../common/util.js"),t=require("../common/models/stores.js").RealNameStore();(0,e.CPage)({pageId:"10650012534",checkPerformance:!0,data:{realNamed:!1,toastTxt:"",toastShow:!1,navbarData:{showCapsule:0,showBack:0,showColor:1}},onLoad:function(e){if(e.data){var t=e.data||{};this.uid=t.uid,this.realNamePath=t.realNamePath}else{var n=e||{};this.uid=n.uid,this.realNamePath=decodeURIComponent(n.realNamePath)}(0,a.sendUbt)({type:"chain",chainName:"realnameGuide_load",a:"realname-onload-data",c:100002,dd:"支付完成后跳转到微信实名认证中间页",extend:JSON.stringify(e)})},callSback:function(){wx.j("oGj");var t=e.cwx.getCurrentPage();try{var n=this.getOpenerEventChannel();n&&n.emit("onRealnameBack",{type:"sback"})}catch(e){try{(0,a.sendUbt)({type:"error",a:"sendChannel",c:100005,d:"实名回调emit catch",dd:e&&e instanceof Error?e.toString():JSON.stringify(e),extend:{eventChannel:this&&"function"==typeof this.getOpenerEventChannel?this.getOpenerEventChannel():"unknown",thisGetOpenerEventChannel:this&&"function"==typeof this.getOpenerEventChannel?this.getOpenerEventChannel.toString():"",currentPageGetOpenerEventChannel:t&&"function"==typeof t.getOpenerEventChannel?t.getOpenerEventChannel.toString():""}})}catch(e){(0,a.sendUbt)({type:"error",a:"sendChannel-catch-error",d:"实名回调emit catch",dd:e&&e instanceof Error?e.toString():JSON.stringify(e)}),console.error(e)}}t.navigateBack({type:"sback"}),(0,a.sendUbt)({type:"chain",chainName:"realnameGuide_success_callback",a:"realname-callSback",c:100002,d:"RealnameAuth:callSbackEnd",dd:"执行服务成功返回函数完成"})},cancelBack:function(){wx.j("7Hw");var e=this.uid,n=t.get()||{};n[e]=+new Date,t.set(n),this.callSback(),(0,a.sendUbt)({type:"chain",chainName:"realnameGuide_cancel_click",isClickTrace:1,a:"pay_wechatrlname_skip",c:100002,d:"pay_wechatrlname_skip",dd:"用户点击了暂不认证按钮"})},goRealNamed:function(){wx.j("kx3"),(0,a.sendUbt)({type:"chain",isClickTrace:1,chainName:"realnameGuide_realname_click",a:"hasRealNameNavigate",c:3003,d:"点击跳转到用户实名引导页"});var n=this,c=e.cwx.getCurrentPage(),r=this.realNamePath,i={pageSource:"ctripwechatmini_payment",returnCallBack:function(e){wx.j("YuN"),t.setAttr("realNamedDatas",e),n.setData({realNamed:!!e.realNamed})}};c.navigateTo({url:r,data:i,callback:function(e){return wx.j("ZHE"),i.returnCallBack(e)},success:function(){wx.j("cJT"),(0,a.sendUbt)({a:"hasRealNameNavigate",c:3003,d:"跳转到用户实名引导页成功"})},fail:function(e){wx.j("Neu"),(0,a.sendUbt)({a:"hasRealNameNavigate-fail",c:3003,d:"跳转到用户实名引导页失败",extend:e})},complete:function(){}})},succeedBack:function(){wx.j("87L");this.callSback(),(0,a.sendUbt)({type:"chain",chainName:"realnameGuide_success_click",isClickTrace:1,a:"realname-succeed-button-back",c:100002,d:"realname-succeed-button-backfunction",dd:"实名认证成功后，用户点击完成按钮返并执行BU传入的sbackCallback函数"})}});
},{isPage:true,isComponent:true,currentFile:'pages/pay/realname/index.js'});require("pages/pay/realname/index.js");