$gwx58_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_71 || [];
function gz$gwx58_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[6],[[7],[3,'activityInfo']],[3,'pageAndGift']],[3,'key']],[1,'shareGoodsPoi']])
Z([3,'showScanQrcode'])
Z([3,'qrcode-wrap-new'])
Z([3,'qr-code-img'])
Z([3,'https://p0.meituan.net/travelcube/b613e12888084d248153482e33003e501415.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_71=true;
var x=['./shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_71_1()
var fAKB=_v()
_(r,fAKB)
if(_oz(z,0,e,s,gg)){fAKB.wxVkey=1
}
else{fAKB.wxVkey=2
var cBKB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hCKB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cBKB,hCKB)
_(fAKB,cBKB)
}
fAKB.wxXCkey=1
fAKB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.wxml'] = [$gwx58_XC_71, './shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.wxml'];else __wxAppCode__['shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.wxml'] = $gwx58_XC_71( './shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.wxml' );
	;__wxRoute = "shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.js";define("shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../../shangou/constants.js").isMMP;Component({properties:{activityInfo:{type:Object,value:{},observer:function(t){this.createPosterData(t)}},Lxparams:{type:Object,value:{}}},data:{isMMP:e},ready:function(){var t=this.data.activityInfo;this.createPosterData(t),e&&"shareGoodsPoi"!==this.data.activityInfo.pageAndGift.key&&this.onShowScanFriendQrcode()},methods:{onClickScanFriendQrcode:function(){this.triggerEvent("onClickScanFriendQrcode")},onShowScanFriendQrcode:function(){this.triggerEvent("onShowScanFriendQrcode")},createPosterData:function(e){if((e=e||this.data.activityInfo)&&e.couponAmount){var a=e,n=a.curNickName,i=a.curAvatar,r=this.data.posterData;this.setData({posterData:t(t({},r),{},{avator:i||"https://p0.meituan.net/ingee/3a397de3c107d43e0f77aeae1c50ab0c13345.png",posterBg:"https://p1.meituan.net/travelcube/76e8e094ec20dcfbc82a6defb616f805454822.png",nickName:n||"您的好友",shareTitle:"邀请好友得新人红包"})})}},showScanQrcode:function(){this.triggerEvent("showScanQrcode")}}});
},{isPage:false,isComponent:true,currentFile:'shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.js'});require("shangou2/sub-activity-inner/new-user-coupon/components/qrcode/index.js");