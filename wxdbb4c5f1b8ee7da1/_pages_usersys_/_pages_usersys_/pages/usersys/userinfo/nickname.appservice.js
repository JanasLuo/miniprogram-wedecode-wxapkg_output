$gwx21_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_4 || [];
function gz$gwx21_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_4=true;
var x=['./pages/usersys/userinfo/nickname.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_4_1()
var eTB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
eTB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userinfo/nickname.wxml'] = [$gwx21_XC_4, './pages/usersys/userinfo/nickname.wxml'];else __wxAppCode__['pages/usersys/userinfo/nickname.wxml'] = $gwx21_XC_4( './pages/usersys/userinfo/nickname.wxml' );
	;__wxRoute = "pages/usersys/userinfo/nickname";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userinfo/nickname.js";define("pages/usersys/userinfo/nickname.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},a=getApp(),t=require("../../../scripts/utils").safeGet,i=require("../../../scripts/store"),n=require("./script/_updateUserInfo").updateUserInfo;a.MoviePage({data:{nickName:""},onLoad:function(e){var a=e.nickName,t=void 0===a?"":a;this.oldNickName=t,this.setData({nickName:t})},onInput:function(e){var a=t(e,"detail.value",""),i=0,n="",r=!0,s=!1,o=void 0;try{for(var c,u=a[Symbol.iterator]();!(r=(c=u.next()).done);r=!0){var l=c.value;if(i>=16)break;n+=l,i+=/[\u4E00-\u9FA5\u9FA6-\u9FCB]/g.test(l)?1:.5}}catch(e){s=!0,o=e}finally{try{!r&&u.return&&u.return()}finally{if(s)throw o}}this.setData({nickName:n})},onClearInput:function(){this.setData({nickName:""})},updateNickNameCallback:function(t){var n=this;if(t){var r=(t="string"==typeof t?JSON.parse(t):t).nickName,s=a.getUser(),o=s.wxUserInfo.userInfo;o.nickName=r||o.nickName||defaultValue.nickName;var c=e({},s,{wxUserInfo:e({},o,{userInfo:o})});a.saveUser(c),this.toast("昵称更新成功"),setTimeout((function(){wx.navigateBack(),n.oldNickName!==r&&i.set("isNickName",!0)}),500)}this.loading(!1)},updateNickName:function(a){var i=t(a,"detail.value").nickName,r=this;if(i.trim()){var s={wxUserInfo:{rawData:JSON.stringify({nickName:i})},wxCode:"",callback:r.updateNickNameCallback.bind(r)};wx.login({success:function(a){n.call(r,e({},s,{wxCode:a.code}))},fail:function(){n.call(r,s)},timeout:2e3})}else this.toast("请输入昵称")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userinfo/nickname.js'});require("pages/usersys/userinfo/nickname.js");