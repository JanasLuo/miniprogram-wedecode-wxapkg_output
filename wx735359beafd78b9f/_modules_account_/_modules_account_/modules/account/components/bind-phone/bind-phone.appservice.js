$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'info'])
Z([[7],[3,'logo']])
Z([[7],[3,'title']])
Z([[7],[3,'handBindDisplay']])
Z([1,true])
Z([3,'返回使用微信绑定'])
Z([3,'useWeChat'])
Z([3,'bindPhoneSuccess'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./modules/account/components/bind-phone/bind-phone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
var cF=_mz(z,'comp-hand-bind-phone',['backLinkEnabled',4,'backLinkText',1,'bind:back-pressed',2,'bind:bind-phone-success',3,'logo',4],[],e,s,gg)
_(oB,cF)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/components/bind-phone/bind-phone.wxml'] = [$gwx0_XC_0, './modules/account/components/bind-phone/bind-phone.wxml'];else __wxAppCode__['modules/account/components/bind-phone/bind-phone.wxml'] = $gwx0_XC_0( './modules/account/components/bind-phone/bind-phone.wxml' );
	;__wxRoute = "modules/account/components/bind-phone/bind-phone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/components/bind-phone/bind-phone.js";define("modules/account/components/bind-phone/bind-phone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=t(require("../../logic/UserPhone")),n=t(require("./BindPhoneReporter"));function t(e){return e&&e.__esModule?e:{default:e}}Component({properties:{title:{type:String},desc:{type:String},logo:{type:String}},data:{handBindDisplay:!1},methods:{bindPhoneSuccess:function(){this.triggerEvent("bind-phone-success")},getPhoneNumber:function(t){var i=this,o=t.detail;o.encryptedData?e.default.registerPhone(o.encryptedData,!0,o.iv).then((function(){wx.showToast({title:"绑定手机号成功",duration:2e3}),n.default.report(n.default.actionEvents.WX),i.bindPhoneSuccess()})).catch((function(e){var n=e&&e.errMsg;wx.showToast({title:n||"绑定失败",icon:"none"})})):this.showModel("检测到您未授权获取手机号权限。您还可以手动绑定手机号")},showModel:function(e){var n=this;wx.showModal({content:e,showCancel:!0,cancelText:"不了",confirmText:"手动绑定",success:function(e){e.confirm&&n.handBind()}})},handBind:function(){this.setData({handBindDisplay:!0})},useWeChat:function(){this.setData({handBindDisplay:!1})}},tmsAutoReport:!0,tmsReportEvents:[{name:"getPhoneNumber",type:"bind:getphonenumber"},{name:"handBind",type:"bind:tap"},{name:"bindPhoneSuccess",type:"bind:bind-phone-success"},{name:"useWeChat",type:"bind:back-pressed"}],tmsComponentName:"bind-phone"});
},{isPage:false,isComponent:true,currentFile:'modules/account/components/bind-phone/bind-phone.js'});require("modules/account/components/bind-phone/bind-phone.js");