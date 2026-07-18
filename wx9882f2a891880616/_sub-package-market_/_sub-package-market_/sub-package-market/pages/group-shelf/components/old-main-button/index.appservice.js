$gwx3_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_24 || [];
function gz$gwx3_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFeedsLoading']]],[[2,'!'],[[7],[3,'isBannerLoading']]]],[[2,'!'],[[7],[3,'isError']]]])
Z([[7],[3,'showLoginGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_24=true;
var x=['./sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_24_1()
var o4I=_v()
_(r,o4I)
if(_oz(z,0,e,s,gg)){o4I.wxVkey=1
}
var l5I=_v()
_(r,l5I)
if(_oz(z,1,e,s,gg)){l5I.wxVkey=1
}
o4I.wxXCkey=1
l5I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'] = [$gwx3_XC_24, './sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'] = $gwx3_XC_24( './sub-package-market/pages/group-shelf/components/old-main-button/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/old-main-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/old-main-button/index.js";define("sub-package-market/pages/group-shelf/components/old-main-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6413],{Rn43:function(t,e,i){var n=i("3+UJ"),o=i("rjXF");Component({properties:{mainButtonType:{type:String,value:""}},data:{showLoginGuide:!1,mainButtonText:"分享我的宝贝到群货架"},observers:{mainButtonType:function(t){t===o._.UNLOGIN?this.setData({mainButtonText:"登录后可分享闲置到群聊"}):t===o._.NOT_IN_GROUP?this.setData({mainButtonText:"加入附近闲置群"}):this.setData({mainButtonText:"分享我的宝贝到群货架"})}},lifetimes:{attached:function(){this.checkLoginStorage()},ready:function(){this.properties.mainButtonType===o._.UNLOGIN?(0,n.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:0}):this.properties.mainButtonType===o._.SHARE?(0,n.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:1}):(0,n.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:2})}},methods:{checkLoginStorage:function(){var t=this;this.properties.mainButtonType===o._.UNLOGIN&&n.tO.get(n.FQ).then((function(e){if(e)(i=Date.now())-e>=864e5&&(n.tO.set(n.FQ,i),t.setData({showLoginGuide:!0}),t.delayDisappearGuide());else{var i=Date.now();n.tO.set(n.FQ,i),t.setData({showLoginGuide:!0}),t.delayDisappearGuide()}}))},onMainButtonTap:function(){this.properties.mainButtonType===o._.UNLOGIN&&this.data.showLoginGuide&&this.setData({showLoginGuide:!1}),this.triggerEvent("onMainButtonTap",this.properties.mainButtonType)},delayDisappearGuide:function(){var t=this;setTimeout((function(){t.setData({showLoginGuide:!1})}),4500)}}})}},function(t){t.O(0,[9986,2993,7714],(function(){return"Rn43",t(t.s="Rn43")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/old-main-button/index.js'});require("sub-package-market/pages/group-shelf/components/old-main-button/index.js");