$gwx4_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_1 || [];
function gz$gwx4_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'mode']],[1,1]])
Z([3,'callIdentify'])
Z([[7],[3,'popupData']])
Z([[7],[3,'popupShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_1=true;
var x=['./modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_1_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'tms-dialog',['bind:on-confirm',1,'content',1,'show',2],[],e,s,gg)
_(oP,xQ)
}
oP.wxXCkey=1
oP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'] = [$gwx4_XC_1, './modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'];else __wxAppCode__['modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'] = $gwx4_XC_1( './modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml' );
	;__wxRoute = "modules/x/facialrecognize/copy-tms-ui/facial-recognize/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.js";define("modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../../../@babel/runtime/helpers/slicedToArray"),t=(e=require("../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../../@babel/runtime/helpers/asyncToGenerator");var r=getApp({allowDefault:!0}).tms,o=r.createRequest();Component({options:{addGlobalClass:!0},externalClasses:["custom-class"],properties:{pageReady:{type:Boolean,value:!1},data:{type:Object,value:{}}},data:{mode:-1,peopleInfo:{},popupShow:!1,popupData:"",infoValid:!1},methods:{initUserInfo:function(){var e=this;return n(t.default.mark((function a(){var n,i,s,c,l,d,u,p,f,m;return t.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return wx.showLoading({title:"请稍等..."}),a.prev=1,a.next=4,r.getLoginInfo();case 4:return n=a.sent,i=n.openId,a.next=8,Promise.all([o.post("basic/realname/info",{appCode:2,credType:0,mchId:"1800007825",openId:i,reqId:"",reqSource:"sinan-mp"}),o.post("basic/identify/info",{})]);case 8:if(s=a.sent,c=e.formatUserInfos(s),d=(l=c||{}).errCode,u=l.resData,!d){a.next=13;break}return a.abrupt("return",Promise.reject("服务业务出错了"));case 13:p=u.realName,f=u.credId,m=e.checkRealnameInfo(p,f),e.setData({peopleInfo:{name:p,idcard:f},infoValid:m,popupShow:m,popupData:"您的账户中已经存在姓名为".concat(p,"的实名信息，点击下一步去完成身份核实")}),a.next=20;break;case 18:a.prev=18,a.t0=a.catch(1);case 20:wx.hideLoading();case 21:case"end":return a.stop()}}),a,null,[[1,18]])})))()},formatUserInfos:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=a(e,2),n=t[0],r=t[1];if(!n.errCode){var o,i,s=n.resData;if(1===(null==s||null===(o=s.checkResult)||void 0===o?void 0:o.verifyOpenId[0])&&0===(null==s||null===(i=s.checkResult)||void 0===i?void 0:i.verifyRealName))return n}return r},handleChangeName:function(e){this.setData({"peopleInfo.name":e.detail.value})},handleChangeIdcard:function(e){this.setData({"peopleInfo.idcard":e.detail.value})},getComplete:function(){var e=this.data.peopleInfo,a=e.name,t=e.idcard;this.setData({infoValid:this.checkRealnameInfo(a,t)})},checkRealnameInfo:function(e,a){return!(!/^[\u4e00-\u9fa5·]{2,20}$/.test(e)||!/^\d{17}[0-9X]$/.test(a))},callIdentify:function(){var e=this;return n(t.default.mark((function a(){var n,r,o,i;return t.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=e.data.peopleInfo,r=n.name,o=n.idcard,e.checkRealnameInfo(r,o)){a.next=4;break}return 1===e.data.mode?wx.showToast({title:"请输入正确的姓名和身份证号码",icon:"none",duration:2e3}):e.triggerEvent("verify-error",{errMsg:"请输入正确的姓名和身份证号码"}),a.abrupt("return");case 4:return a.prev=4,e.setData({popupShow:!1}),a.next=8,e.handleFacialRecognize(r,o);case 8:i=a.sent,e.triggerEvent("verify-success",{credId:o,realName:r,verifyResult:i.verifyResult}),a.next=15;break;case 12:a.prev=12,a.t0=a.catch(4),e.triggerEvent("verify-error",a.t0);case 15:case"end":return a.stop()}}),a,null,[[4,12]])})))()},handleFacialRecognize:function(e,a){return new Promise((function(t,n){wx.checkIsSupportFacialRecognition({success:function(){wx.startFacialRecognitionVerify({name:e,idCardNumber:a,success:function(e){t(e)},fail:function(e){n(e)}})},fail:function(e){n(e)}})}))}},observers:{pageReady:function(e){e&&(1!==this.data.mode?2===this.data.mode&&this.callIdentify():this.initUserInfo())},data:function(e){if(e){var a=e.mode,t=e.realName,n=e.credId;this.setData({mode:a,peopleInfo:{name:t,idcard:n}})}}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleChangeName",type:"bind:input"},{name:"getComplete",type:"bind:blur"},{name:"handleChangeIdcard",type:"bind:input"},{name:"callIdentify",type:"bind:tap"}],tmsComponentName:"facial-recognize"});
},{isPage:false,isComponent:true,currentFile:'modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.js'});require("modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.js");