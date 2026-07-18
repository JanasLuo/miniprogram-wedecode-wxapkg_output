$gwx29_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_6 || [];
function gz$gwx29_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sign'])
Z([[2,'==='],[[6],[[7],[3,'history']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,0]])
Z([3,'sign-result'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_6=true;
var x=['./pages/fansClub/pages/activity/sign.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_6_1()
var lAD=e_[x[0]].j
var aBD=_n('view')
_rz(z,aBD,'class',0,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,1,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,2,e,s,gg)){eDD.wxVkey=1
}
tCD.wxXCkey=1
eDD.wxXCkey=1
_(r,aBD)
var bED=_n('fans-modal')
_rz(z,bED,'modalContentClass',3,e,s,gg)
_(r,bED)
_ic(x[1],e_,x[0],e,s,r,gg);
lAD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/sign.wxml'] = [$gwx29_XC_6, './pages/fansClub/pages/activity/sign.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/sign.wxml'] = $gwx29_XC_6( './pages/fansClub/pages/activity/sign.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/sign";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/sign.js";define("pages/fansClub/pages/activity/sign.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var n=[],s=!0,o=!1,r=void 0;try{for(var i,a=t[Symbol.iterator]();!(s=(i=a.next()).done)&&(n.push(i.value),!e||n.length!==e);s=!0);}catch(t){o=!0,r=t}finally{try{!s&&a.return&&a.return()}finally{if(o)throw r}}return n}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e=getApp(),n=require("../tpl/modal/modal"),s={0:"fail",1:"success"};e.MoviePage({data:{navBar:{title:"签到"},history:[],signResult:{}},onLoad:function(t){this.fanActivityItemId=t.fanActivityItemId},onShow:function(){var t=this.fanActivityItemId;t&&this.fetchData(t)},onScanQrcode:function(t){var e=this;wx.scanCode({success:function(t){var n=t.result;e.submitSign(n)},fail:function(t){t&&"scanCode:fail cancel"===t.errMsg||e.showError("签到码错误")}}),this.collectFormId(t)},submitSign:function(o){var r=this,i=o.split("_"),a=t(i,2),c=a[0],u=a[1];return c&&u?u!==this.fanActivityItemId?void this.showError("非本场次活动签到码"):void e.request().post("/api/planetplus/home/responsible/signIn.json").header({"content-type":"application/x-www-form-urlencoded",token:e.$user&&e.$user.token}).send({signInUserId:c,fanActivityItemId:u}).proxyhost("fansclub").end().then((function(t){var e=t.body,o=e.success,i=e.data,a=e.alertMsg,c=i.phoneNumber,u=i.statusDesc,l=i.status,h=i.seatNum,f=i.userName,d={status:s[l]};o&&"success"===s[l]?(d.title=""+u+h+"人",d.phoneNumber=c,d.userName=f):(d.title="签到失败",d.reason=u),r.setData({signResult:d},(function(){n.showModal({showCancel:!1,confirmText:"确定"})})),a&&r.toast(a)})).catch((function(){r.toast("签到失败")})):void this.showError("签到码错误")},showError:function(t){this.setData({signResult:{title:"签到失败",reason:t,status:"fail"}},(function(){n.showModal({showCancel:!1,confirmText:"确定"})}))},fetchData:function(t){var n=this;e.request().get("/api/planetplus/home/responsible/signInHistory.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).query({fanActivityItemId:t}).proxyhost("fansclub").end().then((function(t){var e=t.body,s=e.success,o=e.data,r=e.alertMsg;s?n.setData({history:o}):r&&n.toast(r)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/sign.js'});require("pages/fansClub/pages/activity/sign.js");