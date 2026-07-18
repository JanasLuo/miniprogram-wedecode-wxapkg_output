$gwx8_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_18 || [];
function gz$gwx8_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onStudentVerifyAuth'])
Z([3,'onStudentVerifyClose'])
Z([3,'onStudentVerifyReject'])
Z([1,true])
Z([[7],[3,'showStudentVerifyDialog']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_18=true;
var x=['./packages/miniapp-open/verify-student/verify-student.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_18_1()
var eBF=_mz(z,'studentVerify',['bind:auth',0,'bind:close',1,'bind:reject',1,'isQuick',2,'show',3],[],e,s,gg)
_(r,eBF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/miniapp-open/verify-student/verify-student.wxml'] = [$gwx8_XC_18, './packages/miniapp-open/verify-student/verify-student.wxml'];else __wxAppCode__['packages/miniapp-open/verify-student/verify-student.wxml'] = $gwx8_XC_18( './packages/miniapp-open/verify-student/verify-student.wxml' );
	;__wxRoute = "packages/miniapp-open/verify-student/verify-student";__wxRouteBegin = true;__wxAppCurrentFile__="packages/miniapp-open/verify-student/verify-student.js";define("packages/miniapp-open/verify-student/verify-student.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
require("./../../../runtime.js"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[135],{741:function(t,e,n){t.exports=n(742)},742:function(t,e){function n(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(t);e&&(o=o.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,o)}return n}function o(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?n(Object(o),!0).forEach((function(e){r(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):n(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}function r(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}var c="CODE_STORAGE_KEY";Page({data:{showStudentVerifyDialog:!1,isStudent:!1,studentcheckCode:""},onLoad:function(){var t=wx.getStorageSync(c)||"";t&&(this.setData({studentcheckCode:t}),this.checkStudentIdentity()),this.onShowStudentVerifyDialog()},generateXsrf:function(){return Math.random().toString(16).slice(2,10)},onShowStudentVerifyDialog:function(){this.setData({showStudentVerifyDialog:!0})},onStudentVerifyClose:function(){this.data.studentcheckCode&&this.checkStudentIdentity()},onStudentVerifyAuth:function(t){var e=t.detail.wx_studentcheck_code;e&&(this.setData({studentcheckCode:e}),wx.setStorageSync(c,e),this.checkStudentIdentity())},checkStudentIdentity:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(this.data.studentcheckCode){var e="",n="";try{var r=JSON.parse(wx.getStorageSync("_multi_login_info_json_str")),c=r.uid,i=r.uid_key;e=c,n=i}catch(t){console.log("获取登录态参数错误")}var a="",u=wx.getStorageSync("routeProxyCookie");if(u&&wx.getStorageSync("routeProxyCookieExpires")>Date.now())try{var s=u.env_id,d=u.env_name;a=";env_id=".concat(s,";env_name=").concat(d)}catch(t){console.log("获取登录态参数错误")}wx.request(o(o({method:"post",url:"https://docs.qq.com/v2/pay/order/student/certification",data:{authorization_code:this.data.studentcheckCode},header:{cookie:"TOK=".concat(this.generateXsrf(),";uid=").concat(e,";uid_key=").concat(n,";utype=wx").concat(a)}},t),{},{success:function(t){var e;0===(null==t||null===(e=t.data)||void 0===e?void 0:e.retcode)&&wx.redirectTo({url:"/pages/webview/webview?url=https%3A%2F%2Fdocs.qq.com%2Fvip%2Fstudent-act"})}}))}else null==t||t.fail({errMsg:"no student code"})}})}},[[741,0]]]);
},{isPage:true,isComponent:true,currentFile:'packages/miniapp-open/verify-student/verify-student.js'});require("packages/miniapp-open/verify-student/verify-student.js");