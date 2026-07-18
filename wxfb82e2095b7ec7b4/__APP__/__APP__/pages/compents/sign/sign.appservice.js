$gwx_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_76 || [];
function gz$gwx_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventD'])
Z([3,'sign'])
Z([[7],[3,'signHidden']])
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_76=true;
var x=['./pages/compents/sign/sign.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_76_1()
var eXS=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var bYS=_v()
_(eXS,bYS)
if(_oz(z,3,e,s,gg)){bYS.wxVkey=1
}
bYS.wxXCkey=1
_(r,eXS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/compents/sign/sign.wxml'] = [$gwx_XC_76, './pages/compents/sign/sign.wxml'];else __wxAppCode__['pages/compents/sign/sign.wxml'] = $gwx_XC_76( './pages/compents/sign/sign.wxml' );
	;__wxRoute = "pages/compents/sign/sign";__wxRouteBegin = true;__wxAppCurrentFile__="pages/compents/sign/sign.js";define("pages/compents/sign/sign.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/util.js"),s=require("../../../utils/https.js"),n=getApp();Component({data:{showModal:!0,showBind:!1},properties:{signHidden:{type:Boolean,value:!0},modalMsg:{type:String,value:" "}},methods:{goWebView1:function(){wx.navigateTo({url:"/pages/show-web/show-web?src=html/singup/serviceAgreement.jsp"})},goWebView2:function(){wx.navigateTo({url:"/pages/show-web/show-web?src=html/singup/userRule.jsp"})},getUnionId:function(n){var o=n.detail,t=this;wx.getStorageSync("userInfo");s.requestPost({message:"获取登录信息",url:e.pageInfo.BSurl+e.apiInfo.wxOauthDecodeUserInfo,params:{encryptedData:o.encryptedData,sessionKey:wx.getStorageSync("sessionKey"),iv:o.iv},success:function(e){t.signUp(e.userinfojson.phoneNumber)}})},signUp:function(o){var t=this,a=wx.getStorageSync("unionid");s.requestPost({url:e.pageInfo.BSurl+"sing-up!singUp",params:{username:a,"user.username":o},message:"正在登录",success:function(e){n.globalData.visitor=!1;var s=e.user.nickname;s.length>8&&(s=s.slice(0,8));var o={nickname:s,phone:e.user.mobile,username:e.user.username,accessToken:e.accessToken.accessToken,photo:e.user.photo,userId:e.user.id};wx.setStorageSync("myLocationInfo",o);var a={myLocationInfo:wx.getStorageSync("myLocationInfo"),userInfo:wx.getStorageSync("userInfo")};t.triggerEvent("myevent",a),t.setData({signHidden:!0})},fail:function(e){}})},cancel:function(){this.setData({signHidden:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/compents/sign/sign.js'});require("pages/compents/sign/sign.js");