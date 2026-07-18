$gwx1_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_19 || [];
function gz$gwx1_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'userinfo-set'])
Z([[2,'||'],[[2,'!'],[[7],[3,'enableGetUserprofile']]],[[7],[3,'canUseGetUserProfile']]])
Z([3,'handleConfirmtap'])
Z([[7],[3,'text']])
Z([[7],[3,'iconPath']])
Z([3,'userMask'])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_19=true;
var x=['./modules/aiquting/components/userinfoset/userinfoset.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_19_1()
var bKE=_v()
_(r,bKE)
if(_oz(z,0,e,s,gg)){bKE.wxVkey=1
var oLE=_n('view')
_rz(z,oLE,'class',1,e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,2,e,s,gg)){xME.wxVkey=1
}
var oNE=_mz(z,'userinfo-mask',['bind:confirmTap',3,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(oLE,oNE)
xME.wxXCkey=1
_(bKE,oLE)
}
bKE.wxXCkey=1
bKE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/userinfoset/userinfoset.wxml'] = [$gwx1_XC_19, './modules/aiquting/components/userinfoset/userinfoset.wxml'];else __wxAppCode__['modules/aiquting/components/userinfoset/userinfoset.wxml'] = $gwx1_XC_19( './modules/aiquting/components/userinfoset/userinfoset.wxml' );
	;__wxRoute = "modules/aiquting/components/userinfoset/userinfoset";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/userinfoset/userinfoset.js";define("modules/aiquting/components/userinfoset/userinfoset.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var a=getApp({allowDefault:!0});Component({properties:{show:{type:Boolean,value:!0},title:{type:String,value:""},text:{type:String,value:""},iconPath:{type:String,value:"./images/default_icon.png"}},data:{enableGetUserprofile:a.globalData.enableGetUserprofile,canUseGetUserProfile:wx.getUserProfile&&!0,userInfo:null},methods:{confirm:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.triggerEvent("close");case 1:case"end":return e.stop()}}),t)})))()},handleGetUserProfile:function(){var n=this;return t(e.default.mark((function t(){var a,o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){wx.getUserProfile({desc:"为向您提供更好的服务",complete:e})}));case 2:if(a=e.sent,o=a.userInfo){e.next=6;break}return e.abrupt("return");case 6:return console.log("handleGetUserProfile userInfo",o),s=o.nickName,i=o.avatarUrl,n.setData({userInfo:{nickName:s,avatarUrl:i}}),n.triggerEvent("close",{nickName:s,avatarUrl:i}),e.next=12,r.default.setUserInfo(s,i);case 12:case"end":return e.stop()}}),t)})))()},handleGetUserInfo:function(n){var a=this;return t(e.default.mark((function t(){var o,s,i,u,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.detail,s=o.errMsg,i=o.userInfo,l=(u=void 0===i?{}:i).nickName,f=u.avatarUrl,!/fail/.test(s)){e.next=4;break}return e.abrupt("return");case 4:return console.log("handleGetUserInfo userInfo",l,f),a.setData({userInfo:{nickName:l,avatarUrl:f}}),a.triggerEvent("close",{nickName:l,avatarUrl:f}),e.next=9,r.default.setUserInfo(l,f);case 9:case"end":return e.stop()}}),t)})))()},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},useDefaultUserInfo:function(){this.triggerEvent("useDefaultUserInfo")},handleConfirmtap:function(r){var n=this;return t(e.default.mark((function t(){var a,o,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=r.detail,o=a.userNickName,s=a.userAvatarUrl,console.log("handleConfirmtap userInfo",a),n.setData({userInfo:{nickName:o,avatarUrl:s}}),n.triggerEvent("close",{nickName:o,avatarUrl:s});case 5:case"end":return e.stop()}}),t)})))()}},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleGetUserProfile",type:"bind:tap"},{name:"handleGetUserInfo",type:"bind:getuserinfo"},{name:"showUserinfoMask",type:"bind:tap"},{name:"useDefaultUserInfo",type:"bind:tap"},{name:"handleConfirmtap",type:"bind:confirmTap"}],tmsComponentName:"userinfoset"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/userinfoset/userinfoset.js'});require("modules/aiquting/components/userinfoset/userinfoset.js");