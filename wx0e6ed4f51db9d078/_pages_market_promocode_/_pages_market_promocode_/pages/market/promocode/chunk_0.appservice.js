$gwx26_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx26_XC_0 || [];
function gz$gwx26_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'login_box'])
Z([[7],[3,'captchaRefresh']])
Z([[7],[3,'settings1']])
Z([[6],[[7],[3,'errMsg']],[3,'errorShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx26_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx26_XC_0=true;
var x=['./pages/market/promocode/collect/collect.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx26_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'captcha',['refresh',1,'settings',1],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx26_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx26_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/promocode/collect/collect.wxml'] = [$gwx26_XC_0, './pages/market/promocode/collect/collect.wxml'];else __wxAppCode__['pages/market/promocode/collect/collect.wxml'] = $gwx26_XC_0( './pages/market/promocode/collect/collect.wxml' );
	;__wxRoute = "pages/market/promocode/collect/collect";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/promocode/collect/collect.js";define("pages/market/promocode/collect/collect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../cwx/cwx"),a=require("../common/model"),o=e(require("../common/util"));(0,t.CPage)({pageId:o.default.collectPageId(),data:{errMsg:{errorShow:!1,msg:""},btnStatus:{disabled:!0},input:{inputValue:""},captchainputValue:"",captchainputKey:"",captchainputSrc:"",token:"",version:"",rid:"",captchaRefresh:!1,businessSite:"market_couponexchange_miniapp_pic"},bindOutInput:function(e){wx.j("K6H"),this.setData({input:{inputValue:e.detail.value}})},bindKeyInput:function(e){wx.j("6Gj"),this.setData({input:{inputValue:e.detail.value}})},showErrMsg:function(e){wx.j("Jf7"),this.setData({errMsg:{errorShow:!0,msg:e||"失败"}})},refreshCollectCaptchaAction:function(){wx.j("q2k");var e=this,a=.88*wx.getSystemInfoSync().windowWidth;e.setData({settings1:{codeImageType:"embed",appId:"100003972",businessSite:"market_couponexchange_miniapp_pic",dev:"prd"===t.__global.env?"pro":"uat",width:a+"px",height:"40px",margin:"auto",language:t.cwx.util.systemInfo.language,onSelectClose:function(){},resultHandler:function(t){if(wx.j("Qqi"),"success"!=t.checkState&&"hidden"!=t.checkState)return e.showErrMsg("验证错误");e.setData({captchainputValue:!0,token:t.token,version:t.version,rid:t.rid})}}})},collectAction:function(){wx.j("w7h");var e=this;if(e.data.input.inputValue.length>40)e.showErrMsg("优惠代码字符过长");else{e.setData({errMsg:{errorShow:!1,msg:""}}),o.default.showLoading(),e.refreshCollectCaptchaAction(),e.ubtTrace("mkt_promocode_collect_collectclick",{pageid:e.pageId});var i={couponCode:e.data.input.inputValue,platform:"miniapp",openid:t.cwx.cwx_mkt.openid,unionid:t.cwx.cwx_mkt.unionid,token:e.data.token,version:e.data.version,rid:e.data.rid,businessSite:e.data.businessSite};(0,a.CollectCouponForReceiveCenterModel)(i,(function(t){if(wx.j("Ywx"),o.default.hideLoading(),t.isWordsPackage)"0"==t.returnCode?setTimeout((function(){wx.j("hOz"),o.default.showToast("领券成功")}),500):("领券失败",o.default.showModal("领券失败"));else if(t&&0===t.code)setTimeout((function(){wx.j("GKT"),o.default.showToast("领券成功")}),500);else if(t){o.default.showModal("领券失败")}else o.default.showModal("此券好火，队伍好长，冷静一下再来吧~");e.setData({captchaRefresh:!0})}),(function(e){wx.j("Iyo"),o.default.hideLoading(),o.default.showModal("此券好火，队伍好长，冷静一下再来吧~")}),(function(){wx.j("uEo"),e.refreshCollectCaptchaAction(),o.default.hideLoading()}))}},onLoad:function(e){t.cwx.user.isLogin()?this.refreshCollectCaptchaAction():t.cwx.user.login({param:{sourceId:"market",cancelLogin:!0},callback:function(e){wx.j("2Y2"),e&&0==e.ReturnCode&&this.refreshCollectCaptchaAction()}})},onShareAppMessage:function(){return{title:"优惠券兑换",desc:"快来使用活动口令或兑换码，兑换携程优惠券吧！",path:"pages/market/promocode/collect/collect"}}});
},{isPage:true,isComponent:true,currentFile:'pages/market/promocode/collect/collect.js'});require("pages/market/promocode/collect/collect.js");