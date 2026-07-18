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
Z([[2,'?:'],[[7],[3,'popup']],[1,true],[1,false]])
Z([[2,'?:'],[[7],[3,'popup']],[1,'login-card'],[1,'form-container']])
Z([[6],[[7],[3,'protocolConfig']],[3,'protocolList']])
Z([3,'id'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'protocolConfig']],[3,'protocolList']],[3,'length']],[1,1]]])
Z([[2,'!'],[[7],[3,'popup']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./account/account-ext/components/card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,2,fE,e,s,gg,oD,'item','index','id')
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/components/card/index.wxml'] = [$gwx0_XC_0, './account/account-ext/components/card/index.wxml'];else __wxAppCode__['account/account-ext/components/card/index.wxml'] = $gwx0_XC_0( './account/account-ext/components/card/index.wxml' );
	;__wxRoute = "account/account-ext/components/card/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/components/card/index.js";define("account/account-ext/components/card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../account-core/index.js"),i=require("../../login/index.js");require("../../../npm/vendor.js");var o=t.utils,n=o.wxLogin,a=o.CanceledError,r=o.ReportResultEnum,l=i.extUtils,s=l.EVENT_KEYS,c=l.showModal,d=l.SessionEvent,u=l.METRIC_KEYS,g=l.bids,h=l.cids,m=l.lxCommonOptions,p=i.extConfig,L=p.routeConfig,f=p.entryPageOption,C=p.protocolOption,k=p.customTips,v=e({cid:h.entry},m),x=function(){var t=f.title,i=f.wxLoginText,o=f.mobileLoginText,n=f.imageSrc,a=f.imageMode,r=f.imageStyle;return{title:t,wxLoginText:i,mobileLoginText:o,wxLoginStyle:f.wxLoginStyle,mobileLoginStyle:f.mobileLoginStyle,radioChecked:!1,radioColor:f.radioColor,denyLoginText:f.denyLoginText,denyLoginStyle:f.denyLoginStyle,image:{src:n,mode:a,style:r},protocolConfig:e(e({},C),{},{protocolList:C.protocolList.map((function(t){return e(e({},t),{},{url:encodeURIComponent(t.url)})}))}),showNote:!1,webviewRoute:L.webviewRoute}};Component({properties:{popup:{type:Boolean,value:!0},poiid:{type:String,value:""},specialRiskCode:{type:String,value:"0"}},data:e({mobileLock:!1,wxMobileLock:!1,loginCode:void 0},x()),lifetimes:{attached:function(){this.setData(e(e({},x()),this.data.popup?i.extConfig.cardOption:{}))}},pageLifetimes:{show:function(){!this.data.popup&&t.config.entryPageOption&&t.config.entryPageOption.denyLoginStyle&&t.modules.lx&&t.modules.lx.moduleView(g.denyLoginMV,{},v)}},methods:{onClickRadio:function(){var e=!this.data.radioChecked;this.setData({radioChecked:e}),e&&this.setData({showNote:!1})},lockClick:function(e,t){var i,o=this;1===e?(this.data.wxMobileLock=!0,i=setTimeout((function(){o.data.wxMobileLock=!1,clearTimeout(i),i=null}),t||2e3)):(this.data.mobileLock=!0,i=setTimeout((function(){o.data.mobileLock=!1,clearTimeout(i),i=null}),t||2e3))},getLoginCode:function(){var e=this;this.data.radioChecked?this.data.wxMobileLock||(this.triggerEvent(d.click),this.lockClick(2),n().then((function(t){e.data.loginCode=t})).catch((function(){return null}))):this.setData({showNote:!0})},wxMobileLoginClick:function(e){var o=this;if(!this.data.wxMobileLock){this.lockClick(2);var n=e.detail;if(1400001!==n.errno){if(null==n.iv)return this.triggerEvent(d.refusePhone),void c({content:k.refusePhone});this.triggerEvent(d.allowPhone),i.default.wxMobileLogin(n,this.data.loginCode).then((function(e){o.triggerEvent(s.cardLogin,{status:1,data:e})})).catch((function(e){e.action&&(e=e.error),e instanceof a||c({title:"错误",content:e.msg})}))}else{var l=Date.now();i.default.mobileBindLoginFromEntry().then((function(e){t.modules.monitor.metricReport(u.unpaidWxMobileLogin,Date.now()-l,{success:r.success,apiName:"mobileLoginFromEntry"}),o.triggerEvent(s.cardLogin,{status:1,data:e})})).catch((function(){t.modules.monitor.metricReport(u.unpaidWxMobileLogin,Date.now()-l,{success:r.success,apiName:"mobileLoginFromEntry"})}))}}},mobileLoginClick:function(){var e=this;if(this.data.radioChecked){if(!this.data.mobileLock){this.lockClick(1),this.lockClick(2),this.triggerEvent(d.gotoSMSPageClick);var t={specialRiskCode:this.data.specialRiskCode,poiid:this.data.poiid};i.default.mobileBindLoginFromEntry(t).then((function(t){e.triggerEvent(s.cardLogin,{status:1,data:t})})).catch((function(){return null}))}}else this.setData({showNote:!0})},closeCard:function(){this.triggerEvent(d.closeCard),this.triggerEvent(s.cardLogin,{status:0,error:new a("用户关闭登录卡片")})},denyLogin:function(){t.modules.lx&&t.modules.lx.moduleClick(g.denyLoginMC,{},v),this.triggerEvent(s.cardLogin,{status:0,error:new a("用户主动拒绝登录")})}}});
},{isPage:false,isComponent:true,currentFile:'account/account-ext/components/card/index.js'});require("account/account-ext/components/card/index.js");