$gwx9_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_1 || [];
function gz$gwx9_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDialog']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_1=true;
var x=['./pages/activity/laborUnion/laborUnion.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_1_1()
var oV=e_[x[0]].j
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(r,oX)
if(_oz(z,1,e,s,gg)){oX.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
cW.wxXCkey=1
oX.wxXCkey=1
oV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/laborUnion/laborUnion.wxml'] = [$gwx9_XC_1, './pages/activity/laborUnion/laborUnion.wxml'];else __wxAppCode__['pages/activity/laborUnion/laborUnion.wxml'] = $gwx9_XC_1( './pages/activity/laborUnion/laborUnion.wxml' );
	;__wxRoute = "pages/activity/laborUnion/laborUnion";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/laborUnion/laborUnion.js";define("pages/activity/laborUnion/laborUnion.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{showDialog:!1,veriCodePending:!1,enableSubmit:!1},mobile:null,onLoad:function(e){this.options=e,t.$user&&t.$user.token&&(this.setData({hasLogin:!0,defaultMobile:t.$user.mobile||""}),this.mobile=t.$user.mobile||""),wx.hideShareMenu&&wx.hideShareMenu({})},onShow:function(){var e=this,o=t.captchaResult;t.captchaResult=null;var i=t.get("tencentVeriCode");if(o&&0===o.ret&&i){var a=o.ticket,n=o.randstr,s={mobile:this.mobile,token:t.$user.token,randStr:n,ticket:a};t.remove("tencentVeriCode"),t.request().post("/market/user/center/mobileVerify.json").send(s).host("api").end().then((function(t){t.body.success?(e.setData({veriCodePending:!0,timeLeft:60}),e.countDown()):e.toast(t.body.errMsg||"发送验证码失败")})).catch((function(t){e.toast("发送验证码失败"),e.reportError(t)}))}},getCoupon:function(){var e=this;this.data.hasLogin?this.showDialog():t.checkLogin({success:function(){e.setData({hasLogin:!0,defaultMobile:t.$user.mobile||""}),e.mobile=t.$user.mobile||"",e.showDialog()}})},getMobile:function(t){var e=t.detail.value;this.mobile=e},inputChange:function(t){t.detail.value?!this.data.enableSubmit&&this.setData({enableSubmit:!0}):this.data.enableSubmit&&this.setData({enableSubmit:!1})},submitForm:function(e){var o=e.detail.value,i=o.mobile,a=o.code;if(/^1[3-9]\d{9}$/.test(i))if(/^\d{4}$/.test(a)){var n="https://m.maoyan.com/laborcoupon/getcoupon?activity_code="+this.options.activity_code+"&openid="+t.$openId+"&appid="+t.appId+"&mobile="+i+"&verifyCode="+a;wx.pageScrollTo({scrollTop:0}),setTimeout((function(){t.goto(n)}),100)}else this.toast("验证码格式错误");else this.toast("手机号格式无效")},toCouponList:function(){wx.navigateTo({url:"/pages/membercard/coupons"})},toActivityRule:function(){t.goto("https://cube.meituan.com/cube/block/7747d6558838/297607/index.html")},showDialog:function(){this.setData({showDialog:!0})},hideDialog:function(){this.setData({showDialog:!1})},toTCaptcha:function(){/^1[3-9]\d{9}$/.test(this.mobile)?this.data.veriCodePending||(t.set("tencentVeriCode",!0),wx.navigateToMiniProgram({appId:"wx5a3a7366fd07e119",path:"/pages/captcha/index",extraData:{appId:"2017906796"}})):this.toast("手机号格式无效")},countDown:function(){var t=this,e=this.data.timeLeft;setTimeout((function(){(e-=1)>0?(t.setData({timeLeft:e}),t.countDown()):t.setData({veriCodePending:!1})}),1e3)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/activity/laborUnion/laborUnion.js'});require("pages/activity/laborUnion/laborUnion.js");