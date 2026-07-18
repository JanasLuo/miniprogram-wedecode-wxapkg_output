$gwx38_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_0 || [];
function gz$gwx38_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_0=true;
var x=['./pages/questionnaire/result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_0_1()
var oB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/questionnaire/result.wxml'] = [$gwx38_XC_0, './pages/questionnaire/result.wxml'];else __wxAppCode__['pages/questionnaire/result.wxml'] = $gwx38_XC_0( './pages/questionnaire/result.wxml' );
	;__wxRoute = "pages/questionnaire/result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/questionnaire/result.js";define("pages/questionnaire/result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../../scripts/utils");e.MoviePage({onLoad:function(e){this.subscribeQuestionnaire=t.throttle(this.subscribeQuestionnaire.bind(this),3e3);var r=e.title;wx.setNavigationBarTitle({title:r||"问卷"})},backHome:function(){wx.switchTab({url:"/pages/movie/index"})},subscribeQuestionnaire:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(i,s){try{var u=t[i](s),o=u.value}catch(e){return void r(e)}if(!u.done)return Promise.resolve(o).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(o)}("next")}))}}(regeneratorRuntime.mark((function t(){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.requestSubscribeMessage({tplKey:"questionnaire_ticket",biz:"other",scene:"",isShowGuide:!0,isShowReOpenGuide:!0,guideText:"设置提醒，不错过任何优惠"}).catch((function(e){return e}));case 2:if(!(r=t.sent).success){t.next=10;break}if("always"!==r.type||r.oneMoreAccept){t.next=7;break}return e.showSubscribeMessageGuide(1,'请重新开启"卡券币变动提醒"'),t.abrupt("return");case 7:r.oneMoreAccept&&e.toast("订阅成功"),t.next=11;break;case 10:r.errCode&&20004===r.errCode&&e.toast("订阅失败");case 11:case"end":return t.stop()}}),t,e)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/questionnaire/result.js'});require("pages/questionnaire/result.js");