$gwx12_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_1 || [];
function gz$gwx12_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showNullPage']]])
Z([[7],[3,'couponList']])
Z([3,'left-info'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'valueLimitDesc']])
Z([[7],[3,'showNullPage']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_1=true;
var x=['./pages/coupon/coupon-detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_1_1()
var t1=e_[x[0]].j
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var o4=_v()
_(e2,o4)
var x5=function(f7,o6,c8,gg){
var o0=_n('view')
_rz(z,o0,'class',2,f7,o6,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,3,f7,o6,gg)){cAB.wxVkey=1
var oBB=_v()
_(cAB,oBB)
if(_oz(z,4,f7,o6,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
}
else{cAB.wxVkey=2
}
cAB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=2
_2z(z,1,x5,e,s,gg,o4,'item','index','')
}
var b3=_v()
_(r,b3)
if(_oz(z,5,e,s,gg)){b3.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
e2.wxXCkey=1
b3.wxXCkey=1
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/coupon-detail.wxml'] = [$gwx12_XC_1, './pages/coupon/coupon-detail.wxml'];else __wxAppCode__['pages/coupon/coupon-detail.wxml'] = $gwx12_XC_1( './pages/coupon/coupon-detail.wxml' );
	;__wxRoute = "pages/coupon/coupon-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/coupon-detail.js";define("pages/coupon/coupon-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),e={"去兑换":0,"补货中":1,"今日已领完":2,"已达领取上限":3,"积分不足":4,"未开始兑换":5,"已结束兑换":6,"其他":7};t.MoviePage({val_cid:"c_movie_d7khgde6",onLoad:function(n){this.opts=n,wx.hideShareMenu(),t.$user&&t.$user.token?this.initData():t.silentLogin();var o="exchange"!==this.opts.qrjumpscene;this.setData({gift_consume_scores:this.opts.gift_consume_scores,showDisabled:o,disableText:this.opts.detail,buttonState:o?e[this.opts.detail]||7:0})},loginRefresh:function(){this.initData()},silentLoginFail:function(){var e=this;t.checkLogin((function(){e.initData()}))},getCouponRequest:function(){var e=this,n=Object.keys(this.opts||{}).filter((function(t){return"detail"!==t})).map((function(t){return t+"="+encodeURIComponent(e.opts[t])}));return t.request().get("/partner/getCouponDetails.json?"+n.join("&")).header("token",t.$user.token).host("coupon").end().then((function(t){return t.body}))},initData:function(){var t=this;this.loading(!0),this.getCouponRequest().then((function(e){t.loading(!1),e.success?(e.data&&e.data.forEach((function(t){t.value&&(t.smallMoneyFont=String(t.moneyStr).length>=3)})),t.setData({couponList:e.data,showNullPage:!1})):(t.toast(e.errMsg&&e.errMsg.indexOf("结束")>=0?"活动已结束下次赶早哦":"请求失败，请稍后重试"),t.setData({showNullPage:!1}))})).catch((function(e){t.loading(!1),t.reportError(e),e.message&&(e.message.indexOf("timeout")>=0||e.message.indexOf("超时")>=0)?t.setData({showNullPage:!0}):(t.toast("请求失败，请稍后重试"),t.setData({showNullPage:!1}))}))},jumpToGet:function(){var e=this;if(this.data.showDisabled)this.toast(this.data.disableText||"暂时不可领取");else{var n=Object.keys(this.opts||{}).filter((function(t){return"detail"!==t})).map((function(t){return t+"="+encodeURIComponent(e.opts[t])}));t.goto("/pages/coupon/get-coupon?"+n.join("&"))}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/coupon-detail.js'});require("pages/coupon/coupon-detail.js");