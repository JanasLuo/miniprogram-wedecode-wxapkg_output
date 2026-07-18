$gwx_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_37 || [];
function gz$gwx_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'innerShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_37=true;
var x=['./component/app-privacy-setting/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_37_1()
var eNH=_v()
_(r,eNH)
if(_oz(z,0,e,s,gg)){eNH.wxVkey=1
}
eNH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-privacy-setting/index.wxml'] = [$gwx_XC_37, './component/app-privacy-setting/index.wxml'];else __wxAppCode__['component/app-privacy-setting/index.wxml'] = $gwx_XC_37( './component/app-privacy-setting/index.wxml' );
	;__wxRoute = "component/app-privacy-setting/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-privacy-setting/index.js";define("component/app-privacy-setting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{addGlobalClass:!0},properties:{golbalClassName:String},data:{innerShow:!1},lifetimes:{attached:function(){this.handlePrivacySetting()}},disPopUp:function(){getApp().globalData.privacySettingShow=!1,this.setData({innerShow:!1})},methods:{handlePrivacySetting:function(){var t=this;if(getApp().globalData.agreePrivacySetting)this.disPopUp();else if(getApp().globalData.refusePrivacySetting)this.disPopUp();else try{wx.getPrivacySetting?wx.getPrivacySetting({success:function(e){e.needAuthorization?t.popUp():(getApp().globalData.agreePrivacySetting=!0,t.disPopUp())},fail:function(){},complete:function(){}}):getApp().globalData.agreePrivacySetting=!0}catch(t){}},handleDisagree:function(t){getApp().globalData.refusePrivacySetting=!0,this.triggerEvent("disagree"),this.disPopUp()},handleAgree:function(t){getApp().globalData.agreePrivacySetting=!0,this.triggerEvent("agree"),this.disPopUp()},popUp:function(){getApp().globalData.privacySettingShow=!0,this.setData({innerShow:!0})},disPopUp:function(){this.setData({innerShow:!1})},openPrivacyContract:function(){wx.openPrivacyContract({success:function(t){console.log("openPrivacyContract success")},fail:function(t){console.error("openPrivacyContract fail",t)}})},openXieYi:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mobile.app.autohome.com.cn/set_v7.5.0/html/protocols.json"))})},showClick:function(){getApp().globalData.refusePrivacySetting=!1,this.handlePrivacySetting()}}});
},{isPage:false,isComponent:true,currentFile:'component/app-privacy-setting/index.js'});require("component/app-privacy-setting/index.js");