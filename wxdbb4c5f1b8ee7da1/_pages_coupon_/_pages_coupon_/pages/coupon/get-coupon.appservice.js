$gwx12_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_4 || [];
function gz$gwx12_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showNullPage']]])
Z([[7],[3,'showNullPage']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_4=true;
var x=['./pages/coupon/get-coupon.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_4_1()
var h1B=e_[x[0]].j
var o2B=_v()
_(r,o2B)
if(_oz(z,0,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(r,c3B)
if(_oz(z,1,e,s,gg)){c3B.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
o2B.wxXCkey=1
c3B.wxXCkey=1
h1B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/get-coupon.wxml'] = [$gwx12_XC_4, './pages/coupon/get-coupon.wxml'];else __wxAppCode__['pages/coupon/get-coupon.wxml'] = $gwx12_XC_4( './pages/coupon/get-coupon.wxml' );
	;__wxRoute = "pages/coupon/get-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/get-coupon.js";define("pages/coupon/get-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e=getApp();e.MoviePage({val_cid:"c_movie_j4vtjlau",data:{otherBanner:"https://p0.meituan.net/scarlett/36e188c249a68ce6efbd3730ab63e8a324800.png"},onLoad:function(t){this.opts=t,wx.hideShareMenu(),e.$user&&e.$user.token?this.initData():e.silentLogin()},onUnload:function(){this.stopInterval()},loginRefresh:function(){this.initData()},silentLoginFail:function(){var t=this;e.checkLogin((function(){t.initData()}))},getCouponRequest:function(){return e.request().post("/partner/wxAssignCoupon.json").send(this.opts).header("token",e.$user.token).host("coupon").end().then((function(t){return t.body}))},initData:function(){var e=this;this.loading(!0),this.getCouponRequest().then((function(n){e.loading(!1),n.success?(e.toast("领券成功！"),n.data.couponList&&n.data.couponList.forEach((function(t){t.value&&(t.moneyStr=t.value/100+"",t.moneyStr.length-t.moneyStr.indexOf(".")>3&&(t.moneyStr=Number(t.moneyStr).toFixed(2)),t.smallMoneyFont=t.moneyStr&&t.moneyStr.length>4)})),e.setData(t({},n.data,{loadComplete:!0,showNullPage:!1}))):(e.toast(n.errMsg&&n.errMsg.indexOf("结束")>=0?"活动已结束下次赶早哦":"券已抢光，下次赶早哦"),e.setData({loadComplete:!0,showNullPage:!1}))})).catch((function(t){e.loading(!1),e.reportError(t),t.message&&(t.message.indexOf("timeout")>=0||t.message.indexOf("超时")>=0)?(e.setData({showNullPage:!0}),e.startInterval()):(e.toast("券已抢光，下次赶早哦"),e.setData({loadComplete:!0,showNullPage:!1}))}))},startInterval:function(){var e=this;this.retryTime=0,this.timer=setInterval((function(){e.retryTime>=5?e.stopInterval():(e.retryTime++,e.getCouponRequest().then((function(n){n.success?(n.data.couponList&&n.data.couponList.forEach((function(t){t.value&&(t.moneyStr=t.value/100+"",t.moneyStr.length-t.moneyStr.indexOf(".")>3&&(t.moneyStr=Number(t.moneyStr).toFixed(2)),t.smallMoneyFont=t.moneyStr&&t.moneyStr.length>4)})),e.setData(t({},n.data,{loadComplete:!0,showNullPage:!1})),e.stopInterval()):(e.toast(n.errMsg&&n.errMsg.indexOf("结束")>=0?"活动已结束下次赶早哦":"券已抢光，下次赶早哦"),e.setData({loadComplete:!0,showNullPage:!1}))})))}),5e3)},stopInterval:function(){this.timer&&clearInterval(this.timer)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/get-coupon.js'});require("pages/coupon/get-coupon.js");