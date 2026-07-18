$gwx9_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_4 || [];
function gz$gwx9_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasConfig']])
Z([a,[3,'popup_container popup-effect '],[[2,'?:'],[[7],[3,'isShow']],[1,'popup-show'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isHide']],[1,'popup-hide'],[1,'']]])
Z([[7],[3,'isShow']])
Z([3,'tapPopUpImg'])
Z([3,'popup_content_bg'])
Z([a,[3,'background-image:url(\x27'],[[7],[3,'popUpImgUrl']],[3,'\x27); '],[[7],[3,'popImgWidth']],z[1][3],[[7],[3,'popImgHeight']]])
Z([3,'popImageError'])
Z([3,'popImageLoad'])
Z([1,true])
Z(z[5][2])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_4=true;
var x=['./finance-ext/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_4_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',1,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,2,e,s,gg)){x5.wxVkey=1
}
var o6=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
var f7=_mz(z,'image',['binderror',6,'bindload',1,'hidden',2,'src',3],[],e,s,gg)
_(o6,f7)
_(o4,o6)
x5.wxXCkey=1
_(b3,o4)
}
b3.wxXCkey=1
b3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/popup/index.wxml'] = [$gwx9_XC_4, './finance-ext/components/popup/index.wxml'];else __wxAppCode__['finance-ext/components/popup/index.wxml'] = $gwx9_XC_4( './finance-ext/components/popup/index.wxml' );
	;__wxRoute = "finance-ext/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/popup/index.js";define("finance-ext/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/typeof"),a=require("../utils/report.js"),o=t(require("../utils/addVisitTimes.js")),p=require("../utils/mixin.js"),s=require("../utils/utils.js");Component({behaviors:[p.commonMixins],properties:{config:{type:Object,value:{env:"prod",value:[],extraInfo:{},uploadInfo:{}},observer:function(t){this.initConfig(t)}},extraParams:{type:Object,value:{openId:"",appId:""}},reportConfig:{type:Object,value:{viewKey:"showPopUp",clickKey:"clickPopUp",clickCloseBtnKey:"clickCloseBtn"}},commonReportData:{type:Object,value:{}}},data:{hasConfig:!1,popUpStatus:!1,popUpImgUrl:"",isHide:!1,isShow:!1,isTransition:!1,imgLoaded:!1,popImgWidth:"",popImgHeight:""},methods:{initConfig:function(t){var i=this;this.isFirst=!0;var a=!t||!t.value||void 0===t.value||"object"===e(t.value)&&!Object.keys(t.value).length;if(!a){var p=t||{},s=p.value,r=p.env,n=s||{},u=n.visitTimes,h=n.showTimes,d=n.adId,l=n.name,c=n.popUpImgUrl,m=void 0===c?"":c,v=!(s&&s.noTransition&&!0===s.noTransition);if(this.setData({hasConfig:!a,popUpImgUrl:m,isTransition:v}),u<h){var g=this.data.extraParams||{},f=g.openId,U=void 0===f?"":f,I=g.appId,S=void 0===I?"":I;this.triggerEvent("beforeShowPopUp",{name:l}),setTimeout((function(){i.setData({popUpStatus:!0}),i.firstPopReport(),i.updateShowStatus()}),100),(0,o.default)({openId:U,appId:S,adId:d,env:r})}}},updateShowStatus:function(){var t=this.data,i=t.hasConfig,e=t.popUpImgUrl,a=t.popUpStatus,o=t.imgLoaded,p=a&&i&&e&&o;!!p!=!!this.data.isShow&&this.setData({isShow:!!p})},tapMask:function(){this.setData({popUpStatus:!1}),this.updateShowStatus()},tapCloseBtn:function(){var t=this.data.reportConfig.clickCloseBtnKey;this.popUpReport(t),this.tapMask()},tapPopUpImg:function(){var t=this.data,i=t.reportConfig,e=t.config,a=i.clickKey;this.popUpReport(a);var o=e.value,p=o.turnType,r=o.turnUrl,n=o.turnAppId,u=o.name;1!==p&&(this.setData({popUpStatus:!1,isTransition:!1}),this.updateShowStatus(),(0,s.jumpUrl)({turnType:p,turnUrl:this.handleLinkUrl(r),turnAppId:n}),this.triggerEvent("afterClickPopUp",{turnType:p,turnUrl:r,name:u}))},firstPopReport:function(){var t=this.data,i=t.hasConfig,e=t.reportConfig;if(t.popUpStatus&&i){var a=e.viewKey;this.popUpReport(a)}this.isFirst&&(this.isFirst=!this.isFirst)},popUpReport:function(t){if(t){var e=this.data,o=e.config,p=e.commonReportData,s=o.env,r=o.value,n=r.adId,u=r.name,h=i(i({},this.getReportBizParam()),{},{current_comp_activity_id:n});(0,a.onReport)(t,i(i({env:s,adId:n,name:u,popUpName:u,isFirst:this.isFirst},p),{},{biz_param:JSON.stringify(h)}))}},popImageLoad:function(t){var i=t.detail,e=i.width,a=i.height,o=e&&a;this.setData({popImgWidth:o?"width:".concat(e,"rpx;"):"",popImgHeight:o?"height:".concat(a,"rpx;"):"",imgLoaded:!!o}),this.updateShowStatus()},popImageError:function(t){var i=t.detail.errMsg,e=void 0===i?"":i;e&&console.log(e),this.setData({imgLoaded:!1}),this.updateShowStatus()}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/popup/index.js'});require("finance-ext/components/popup/index.js");